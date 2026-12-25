"""Keep the library page in step with our YouTube channels. Runs from .github/workflows/sync-videos.yml.

    python3 _tools/library/sync.py wow     (story-quest: World of Wonders + Jagruth Bharath)
    python3 _tools/library/sync.py quad    (quad-site: QUAD Academy + OurSchoolHouse)

Adds every new public video, drops only videos that are now private or deleted (unlisted ones stay),
refreshes the game list from game-info.js (wow), then rebuilds the page with build_wow.py / build_quad.py.
The library page is GENERATED: change the builder, not the page, or the sync will refuse to overwrite it.
Standard library only; no API key.
"""
import datetime, json, os, re, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.request
from xml.etree import ElementTree as ET

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
import classify as C  # noqa: E402

SITE = sys.argv[1]
CHANNELS = {
    'wow': [('UCWoU0lHv5QaCD1BiidyE2ng', 'wow', C.WOW), ('UCQHpj5OWL4VXSR9UmMofMQw', 'wow', C.WOW)],
    # QUAD channel only: OurSchoolHouse videos stay in the members area, so they are never added here
    'quad': [('UCHbt889LZLim6aD4bz8XrLA', 'quad', C.QUAD)],
}[SITE]
JAGRUTH = 'UCQHpj5OWL4VXSR9UmMofMQw'
# videos made to sell courses never go on a public page
COURSE = re.compile(r'\bNIOS\b|\bcourses?\b|lesson\s*[0-9E]+\.\d|\((?:67[0-9]|2[01][0-9])\)', re.I)
# from Jagruth Bharath only the scam-alert and AI stories belong here, not the news bulletins
STORY = re.compile(r'mauna|मौना|ಮೌನ|scam|स्कैम|ಮೋಸ|\bAI\b', re.I)
held = []
HEAD = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36',
        'Accept-Language': 'en-IN,en;q=0.9', 'Cookie': 'SOCS=CAI; CONSENT=YES+1'}
VID = re.compile(r'^[A-Za-z0-9_-]{11}$')
notes = []


def get(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers={**HEAD, **(headers or {})})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read().decode('utf-8', 'replace')


def walk(o, out, tokens):
    if isinstance(o, list):
        for x in o:
            walk(x, out, tokens)
        return
    if not isinstance(o, dict):
        return
    if 'videoRenderer' in o:
        v = o['videoRenderer']
        title = ''.join(r.get('text', '') for r in v.get('title', {}).get('runs', [])) or v.get('title', {}).get('simpleText', '')
        if 'upcomingEventData' not in v:
            out.append((v.get('videoId'), title))
        return
    if 'lockupViewModel' in o:
        v = o['lockupViewModel']
        title = v.get('metadata', {}).get('lockupMetadataViewModel', {}).get('title', {}).get('content', '')
        if '"Upcoming"' not in json.dumps(v):
            out.append((v.get('contentId'), title))
        return
    if 'shortsLockupViewModel' in o:
        v = o['shortsLockupViewModel']
        vid = v.get('onTap', {}).get('innertubeCommand', {}).get('reelWatchEndpoint', {}).get('videoId')
        out.append((vid, v.get('overlayMetadata', {}).get('primaryText', {}).get('content', '')))
        return
    if 'continuationItemRenderer' in o:
        t = o['continuationItemRenderer'].get('continuationEndpoint', {}).get('continuationCommand', {}).get('token')
        if t:
            tokens.append(t)
        return
    for x in o.values():
        walk(x, out, tokens)


def tab(channel, name):
    """Every public video on one channel tab: [(id, title)]."""
    page = get(f'https://www.youtube.com/channel/{channel}/{name}?hl=en')
    m = re.search(r'var ytInitialData = (\{.*?\});</script>', page, re.S)
    if not m:
        raise RuntimeError('channel page had no data')
    data = json.loads(m.group(1))
    want = {'videos': 'Videos', 'shorts': 'Shorts', 'streams': 'Live'}[name]
    tabs = data.get('contents', {}).get('twoColumnBrowseResultsRenderer', {}).get('tabs', [])
    sel = next((t['tabRenderer'] for t in tabs if t.get('tabRenderer', {}).get('selected')), None)
    if not sel or sel.get('title') != want:
        return []  # the channel has no such tab
    out, tokens = [], []
    walk(sel.get('content'), out, tokens)
    ver = re.search(r'"INNERTUBE_CLIENT_VERSION":"([^"]+)"', page)
    for _ in range(80):
        if not tokens or not ver:
            break
        token = tokens.pop(0)
        body = {'context': {'client': {'clientName': 'WEB', 'clientVersion': ver.group(1), 'hl': 'en'}}, 'continuation': token}
        r = json.loads(get('https://www.youtube.com/youtubei/v1/browse?prettyPrint=false', json.dumps(body).encode(),
                           {'Content-Type': 'application/json'}))
        walk(r.get('onResponseReceivedActions'), out, tokens)
        time.sleep(0.5)
    return [(i, t) for i, t in out if i and VID.match(i)]


def rss(channel):
    """Fallback: the latest 15 uploads from the channel feed: [(id, title, is_short)]."""
    ns = {'a': 'http://www.w3.org/2005/Atom', 'yt': 'http://www.youtube.com/xml/schemas/2015'}
    root = ET.fromstring(get(f'https://www.youtube.com/feeds/videos.xml?channel_id={channel}'))
    out = []
    for e in root.findall('a:entry', ns):
        link = e.find('a:link', ns)
        out.append((e.find('yt:videoId', ns).text, e.find('a:title', ns).text,
                    link is not None and '/shorts/' in link.get('href', '')))
    return out


def listing(channel):
    """[(id, title, is_short)], complete?"""
    try:
        items = []
        for name in ('videos', 'shorts', 'streams'):
            items += [(i, t, name == 'shorts') for i, t in tab(channel, name)]
        if items:
            return items, True
        notes.append(f'{channel}: channel page listed nothing')
    except Exception as e:  # noqa: BLE001
        notes.append(f'{channel}: full list failed ({type(e).__name__}: {e})')
    try:
        return rss(channel), False
    except Exception as e:  # noqa: BLE001
        notes.append(f'{channel}: feed failed too ({type(e).__name__}: {e})')
        return None, False


def oembed(vid):
    """(http status, title). 200 public or unlisted, 401 embedding off, 403 private, 404 gone."""
    try:
        d = json.loads(get(f'https://www.youtube.com/oembed?url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D{vid}&format=json'))
        return 200, d.get('title')
    except urllib.error.HTTPError as e:
        return e.code, None
    except Exception:  # noqa: BLE001
        return 0, None


def language(title):
    ranges = {'kn': (0x0C80, 0x0CFF), 'hi': (0x0900, 0x097F), 'ta': (0x0B80, 0x0BFF), 'te': (0x0C00, 0x0C7F), 'ml': (0x0D00, 0x0D7F)}
    n = {k: sum(a <= ord(ch) <= b for ch in title) for k, (a, b) in ranges.items()}
    n['hi'] -= title.count('।') + title.count('॥')
    best = max(n, key=n.get)
    if n[best] >= 3:
        return best
    low = title.lower()
    for word, code in (('kannada', 'kn'), ('hindi', 'hi'), ('tamil', 'ta'), ('telugu', 'te'), ('malayalam', 'ml')):
        if word in low:
            return code
    return 'en'


def build(repo_dir, videos_file, games_file):
    if SITE == 'wow':
        cmd = [sys.executable, os.path.join(HERE, 'build_wow.py'), repo_dir, videos_file, games_file]
        page = 'library.html'
    else:
        if repo_dir != ROOT:  # the QUAD builder needs the page shell and writes into _tools/paid
            shutil.copytree(os.path.join(ROOT, '_tools'), os.path.join(repo_dir, '_tools'), dirs_exist_ok=True)
        cmd = [sys.executable, os.path.join(HERE, 'build_quad.py'), repo_dir, videos_file]
        page = os.path.join('library', 'index.html')
    subprocess.run(cmd, check=True)
    return page


def undated(path):
    return re.sub(r'Library updated [^<.·]*(\.|(?=<))', '', open(path, encoding='utf-8').read())


def games_from_info():
    js = ("const fs=require('fs');global.window={};global.document={currentScript:null,addEventListener(){},querySelector(){return null},"
          "documentElement:{lang:'en',classList:{contains(){return false}}},readyState:'complete'};global.location={hash:'',pathname:'/'};"
          "global.localStorage={getItem(){return null}};eval(fs.readFileSync(process.argv[1],'utf8'));process.stdout.write(JSON.stringify(window.WOW_GAMES))")
    return json.loads(subprocess.run(['node', '-e', js, os.path.join(ROOT, 'game-info.js')], check=True, capture_output=True, text=True).stdout)


def main():
    vfile, gfile = os.path.join(HERE, 'videos.json'), os.path.join(HERE, 'games.json')
    data = json.load(open(vfile, encoding='utf-8'))

    # 1. does the committed page still match its builder? (someone may have edited it by hand)
    tmp = tempfile.mkdtemp()
    page = build(tmp, vfile, gfile)
    hand_edited = undated(os.path.join(tmp, page)) != undated(os.path.join(ROOT, page))

    games_changed = False
    if SITE == 'wow':
        games = games_from_info()
        if games != json.load(open(gfile, encoding='utf-8')):
            json.dump(games, open(gfile, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
            games_changed = True

    # 2. read the channels
    lists, complete = {}, True
    for channel, key, rules in CHANNELS:
        items, full = listing(channel)
        complete &= full
        lists[channel] = items or []
    if not any(lists.values()):
        raise SystemExit('Could not read any channel: ' + '; '.join(notes))

    # 3. add new videos, newest first
    added, removed = [], []
    for channel, key, rules in CHANNELS:
        have = {v['id'] for v in data[key]}
        new = []
        for vid, title, short in lists[channel]:
            if vid in have:
                continue
            have.add(vid)
            status, real = oembed(vid)
            if status not in (200, 401):
                notes.append(f'{vid}: not added yet (check said {status})')
                continue
            title = real or title
            if COURSE.search(title):
                held.append(f'{vid} {title}')
                continue
            if channel == JAGRUTH and not STORY.search(title):
                continue
            cat = 'mauna' if channel == JAGRUTH else C.classify(rules, title)
            new.append({'id': vid, 't': title, 'c': cat, 'l': language(title), 's': int(short), 'ne': int(status == 401), 'ch': key})
            time.sleep(0.2)
        data[key][:0] = new
        added += new

    # 4. drop videos that are now private or deleted (never just because they are unlisted)
    if complete:
        public = {i for items in lists.values() for i, _, _ in items}
        for key in dict.fromkeys(c[1] for c in CHANNELS):
            gone = {v['id'] for v in data[key] if v['id'] not in public and oembed(v['id'])[0] in (403, 404)}
            if len(gone) > len(data[key]) * 0.3:
                notes.append(f'{key}: {len(gone)} videos look gone, too many to remove without a person checking')
                continue
            data[key] = [v for v in data[key] if v['id'] not in gone]
            removed += sorted(gone)

    for n in notes:
        print('note:', n)
    print(f'added {len(added)}, removed {len(removed)}, games changed: {games_changed}, full list: {complete}')
    if not (added or removed or games_changed):
        return
    if hand_edited:
        raise SystemExit(f'{page} no longer matches its builder (edited by hand?). Not overwritten. Move the edit into the builder.')

    json.dump(data, open(vfile, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    build(ROOT, vfile, gfile)
    status = {'when': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), 'added': len(added),
              'removed': removed, 'games_changed': games_changed, 'full_list': complete,
              'listed_per_channel': {c: len(v) for c, v in lists.items()}, 'held_course_videos': held[:200], 'notes': notes[:40]}
    json.dump(status, open(os.path.join(HERE, 'sync-status.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
