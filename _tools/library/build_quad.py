"""QUAD Academy: build /library/ = every piece of educational content from QUAD (CBSE) and OurSchoolHouse (NIOS, homeschooling).
   python3 build_quad.py <quad-site repo> <videos.json>
Uses the site's own page shell (_tools/shell.py). Refresh: update videos.json (public videos only) and rerun."""
import json, sys, os, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib_common import E, CSS, JS, MODAL, video_section, lang_chips, search_box

repo, vfile = sys.argv[1:3]
sys.path.insert(0, os.path.join(repo, '_tools'))
from shell import page  # noqa: E402

D = json.load(open(vfile))
QV, OV = D['quad'], D['osh']
TODAY = datetime.date.today().strftime('%d %b %Y')

QCATS = [('papers', 'Board papers solved in full', '📝'), ('live', 'Full lessons & live revision', '🎥'),
         ('maths', 'Maths · important questions and tricks', '📐'), ('science', 'Science · important questions and tricks', '🔬'), ('more', 'More', '✨')]
OCATS = [('ai', 'AI Assistant course · NIOS 672', '🤖'), ('maths', 'NIOS Maths', '📐'), ('science', 'NIOS Science · Anu\'s Atoms', '🔬'),
         ('english', 'NIOS English', '📖'), ('homeschool', 'Homeschooling with OSH', '🏡'), ('gurukul', 'Gurukul life lessons', '🪷'), ('more', 'More', '✨')]

# (title, link, emoji, colour, one line, tag)
QUAD_TOOLS = [
 ('QUAD Quest', '/quest.html', '🧭', '#ffd21f', 'Every CBSE Class 10 chapter in 4 stages: Learn, Grow, Prepare, Build.', 'CBSE Class 10'),
 ('Every chapter', '/#chapters', '📚', '#139fb3', 'All Maths and Science chapters with their videos and PDFs.', 'CBSE Class 10'),
 ('Board papers, solved', '/#papers', '📝', '#ff6b4f', 'Real CBSE board papers worked through question by question.', 'CBSE Class 10'),
 ('Free PDFs', '/free/', '📄', '#2f9b5c', 'Chapter guides, revision notes, mind maps and mock tests with answer keys.', 'Free download'),
 ('90-Day Board Countdown', '/countdown/', '⏳', '#7b5cff', 'One board-pattern question a day, with the answer the next day.', 'Daily'),
 ('Maths Lab', '/lab/', '🧮', '#ff9f1c', 'Hands-on maths experiments and step-by-step practice.', 'Lab'),
 ('Virtual Science Lab', '/science-lab/', '🧪', '#00a6a6', 'Do the experiments on screen: physics, chemistry and biology.', 'Lab'),
 ('Blog', '/blog/', '✍️', '#0f5258', 'Important board questions, chapter by chapter, with worked answers.', 'Read'),
 ('Board Boost live batches', '/board-boost/', '🚀', '#0f2a2d', 'Live Maths and Science batches with real teachers and mock tests.', 'Live'),
]
OSH_TOOLS = [
 ('NIOS courses', '/academy/', '🎓', '#139fb3', 'OurSchoolHouse courses for NIOS learners, chapter by chapter.', 'NIOS'),
 ('AI Assistant course (672)', '/academy/ai-assistant/', '🤖', '#7b5cff', 'Video lessons on Python, NumPy, pandas and machine learning, with mock tests.', 'NIOS vocational'),
 ('AI Assistant: full guide', '/academy/ai-assistant/guide/', '🗺️', '#5a4fcf', 'Syllabus, eligibility, exam pattern and how to register.', 'Guide'),
 ('Coding Lab', '/osh/coding-lab/', '💻', '#2f9b5c', 'Write Python in the browser, with tasks that check themselves.', 'Free practice'),
 ('Cyber Lab (670)', '/academy/cyber-lab/', '🛡️', '#e63946', 'Safe practice terminal for the NIOS Cyber Security Assistant course.', 'Free practice'),
 ('Science Lab', '/science-lab/', '🧪', '#00a6a6', 'Gamified experiments from Grade 1 upwards, with points and stars.', 'All grades'),
 ('Maths Lab', '/lab/', '🧮', '#ff9f1c', 'Fun maths experiments and practice problems.', 'Lab'),
 ('Vedic Maths Gurukul Games', 'https://worldofwondersstudio.com/vedic-maths/?site=osh', '⚡', '#ff6b4f', 'Six mental-maths tricks, each a game with Ganak and Acharya ji. Classes 6–10.', 'Classes 6–10'),
 ('OurSchoolHouse', 'https://ourschoolhouse.in', '🏡', '#0f5258', 'Homeschooling support with NIOS for Grades 1–12: admissions and guidance.', 'Homeschooling'),
]
SOON = ['OSH Maths Time Machine: Explorer Books, videos and lab as one course',
        'NIOS Maths 211 study guide and workbook',
        'QUAD PYQ answer-book pack for CBSE Class 10']


def tool_cards(tools):
    return '<div class="tgrid">' + ''.join(
        f'<a class="gc tc" href="{E(h)}" data-q="{E((t + " " + d + " " + tag).lower())}"' + (' target="_blank" rel="noopener"' if h.startswith('http') else '') +
        f'><span class="ic" style="--c:{c}">{e}</span><b>{E(t)}</b><span>{E(d)}</span><em>{E(tag)}</em></a>' for t, h, e, c, d, tag in tools) + '</div>'


qlong = sum(1 for v in QV if not v['s']); qsh = len(QV) - qlong
olong = sum(1 for v in OV if not v['s']); osh = len(OV) - olong
allv = QV + OV
# give section ids per brand so QUAD maths and OSH maths do not clash
qsec = '\n'.join(video_section('q-' + k, n, e, [v for v in QV if v['c'] == k]) for k, n, e in QCATS if any(v['c'] == k for v in QV))
osec = '\n'.join(video_section('o-' + k, n, e, [v for v in OV if v['c'] == k]) for k, n, e in OCATS if any(v['c'] == k for v in OV))

MEM_QUAD_TOOLS = tool_cards(QUAD_TOOLS)
osh_head = f"""<section id="osh" class="brandsec o">
<div class="bhead"><img src="/osh_logo.png" alt="OurSchoolHouse logo" width="64" height="64"><div><h2>OurSchoolHouse · <span class="t">NIOS &amp; homeschooling</span></h2><p class="sub">Courses, labs and lessons for NIOS learners and homeschooling families.</p></div></div>"""
books = f"""<section id="books" class="brandsec"><h2>📚 Books &amp; free PDFs</h2><div class="tgrid">
<a class="gc tc" href="/free/" data-q="free pdf notes guides"><span class="ic" style="--c:#2f9b5c">📘</span><b>27 complete chapter guides</b><span>Every CBSE Class 10 Maths and Science chapter.</span><em>PDF</em></a>
<a class="gc tc" href="/free/" data-q="revision notes pdf"><span class="ic" style="--c:#139fb3">📝</span><b>27 revision notes</b><span>Quick revision for every chapter.</span><em>PDF</em></a>
<a class="gc tc" href="/free/" data-q="mock tests answer keys"><span class="ic" style="--c:#ff6b4f">⏱️</span><b>Board-pattern mock tests</b><span>Three-hour tests with answer keys.</span><em>PDF</em></a>
</div><div class="soon"><b>Coming soon</b><ul>{''.join(f'<li>{E(s)}</li>' for s in SOON)}</ul></div></section>"""
members_html = f"""<section class="brandsec q"><h2>🎒 QUAD labs, courses &amp; tools</h2>{MEM_QUAD_TOOLS}</section>
{osh_head}{tool_cards(OSH_TOOLS)}
</section>
{books}"""

# Learning games and labs, open to everyone (the game pages themselves need no sign-in)
WOW_SITE = 'https://worldofwondersstudio.com/'
VEDIC = [('Add from the Left', 1), ('Round Up, Take Back', 2), ('The Dot Method', 3), ('All from 9, Last from 10', 4),
         ('Take Too Much, Give Back', 5), ('The Digit-Sum Detective', 6)]
def game_card(name, n):
    href = f'{WOW_SITE}vedic-maths/#t{n}'
    return (f'<a class="gc tc" href="{href}" target="_blank" rel="noopener" data-q="{E("vedic maths game " + name.lower())}">'
            f'<img class="gimg" loading="lazy" decoding="async" src="{WOW_SITE}img/games/vm-t{n}.webp" alt="" width="400" height="225">'
            f'<b>{E(name)}</b><span>Vedic Maths game · Trick {n}</span><em>Classes 6–10</em></a>')
LAB_LINKS = ('/quest.html', '/science-lab/', '/lab/', '/osh/coding-lab/', '/academy/cyber-lab/')
LABS = [t for h in LAB_LINKS for t in QUAD_TOOLS + OSH_TOOLS if t[1] == h][:len(LAB_LINKS) + 2]
LABS = list({t[1]: t for t in LABS}.values())
play = f"""<section id="play" class="brandsec gsec"><h2>🎮 Learning games &amp; labs</h2><p class="sub">Learn by playing. Open to everyone.</p>
<div class="tgrid">{''.join(game_card(n, i) for n, i in VEDIC)}</div>
<h3 class="vh">🧪 Labs and quests</h3>{tool_cards(LABS)}</section>"""
osh_public = f"""<section id="osh-free" class="brandsec o">
<div class="bhead"><img src="/osh_logo.png" alt="OurSchoolHouse logo" width="64" height="64"><div><h2 id="osh-videos">OurSchoolHouse · <span class="t">videos</span></h2><p class="sub">Every NIOS, AI course, Anu's Atoms and homeschooling video. Free to watch.</p></div></div>
{osec}
</section>"""
open(os.path.join(repo,'_tools','paid','worker','src','library-members.js'),'w').write('// GENERATED by _tools/library/build_quad.py. Members-only library content, served only by /api/library after sign-in.\nexport default ' + json.dumps(members_html) + ';\n')

body = f"""
<div class="hero1">
<div class="kicker"><span class="pill y">QUAD · CBSE Class 10</span><span class="pill">Members area</span></div>
<h1>The <span class="hl">learning library</span></h1>
<p class="lede">Every lesson video and learning game from QUAD Academy and OurSchoolHouse is free. Courses and PDFs in the members area are for QUAD members.</p>
<div class="stats"><span><b>{qlong + qsh + olong + osh}</b> free videos</span><span><b>{len(VEDIC) + len(LABS)}</b> learning games &amp; labs</span></div>
<div id="memberbar" class="soon" style="margin:14px 0"><b>🔒 Members only</b> — courses and PDFs.
<div style="margin-top:8px"><button id="signin" class="btn" style="cursor:pointer">Sign in with Google</button> <span id="mstatus"></span></div></div>
<div class="lib-tools">{search_box('Search a chapter, topic or lesson…')}{lang_chips(allv)}</div>
</div>
<section id="quad" class="brandsec q">
<div class="bhead"><img src="/quad_logo.jpg" alt="QUAD Academy logo" width="64" height="64"><div><h2>QUAD Academy · <span class="t">CBSE Class 10</span></h2><p class="sub">Board-exam preparation for CBSE Class 10 Maths and Science. Free to watch.</p></div></div>
<h2 id="quad-videos" class="vh">🎬 QUAD videos</h2>
<p class="sub">Tap a video to play it here. <a href="https://www.youtube.com/@QuadAcademyOSH?sub_confirmation=1" target="_blank" rel="noopener">Subscribe to @QuadAcademyOSH</a>.</p>
{qsec}
</section>
{play}
{osh_public}
<section id="members" class="brandsec">
<div class="soon" id="lockbox"><b>🔒 Locked for visitors</b><ul><li>NIOS and OurSchoolHouse courses</li><li>Free chapter guides, notes and mock tests (PDF)</li></ul>Open to QUAD members after sign-in.</div>
</section>
<p class="empty">Nothing matches that search. Try a chapter name, like "Trigonometry" or "Acids".</p>
{MODAL}
"""
auth_js = """<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { firebaseConfig } from "/academy/firebase-config.js";
import { WORKER, deviceId } from "/academy/paid.js";
const auth = getAuth(initializeApp(firebaseConfig)), btn = document.getElementById('signin'), st = document.getElementById('mstatus');
btn.onclick = async () => { if (auth.currentUser) { await signOut(auth); location.reload(); } else { try { await signInWithPopup(auth, new GoogleAuthProvider()); } catch (e) { st.textContent = 'Sign-in was cancelled.'; } } };
onAuthStateChanged(auth, async u => {
  if (!u) { btn.textContent = 'Sign in with Google'; return; }
  btn.textContent = 'Sign out (' + u.email + ')'; st.textContent = 'Checking membership…';
  try {
    const r = await fetch(WORKER + '/api/library', { headers: { authorization: 'Bearer ' + await u.getIdToken(), 'x-device-id': deviceId() } });
    if (r.status === 402) { st.textContent = 'This account has no active membership yet. Members get labs, courses and PDFs.'; return; }
    if (!r.ok) { st.textContent = 'Could not open the members area. Try again later.'; return; }
    document.getElementById('members').innerHTML = await r.text(); st.textContent = 'Members area unlocked ✔';
    document.querySelectorAll('#members .vsec, #members h2.vh').forEach(e => e.remove());  // videos are already shown above
    document.querySelectorAll('#members .more').forEach(b => { const t = b.textContent; b.addEventListener('click', () => { const o = b.previousElementSibling.classList.toggle('open'); b.textContent = o ? 'Show fewer' : t; }); });
  } catch (e) { st.textContent = 'Could not reach the members service.'; }
});
</script>
"""
extra_css = """<style>
:root{--lb-bg:#f7f2e7;--lb-card:#fff;--lb-ink:#0f3b40;--lb-mute:#4d6466;--lb-line:#e3d9c4;--lb-accent:#ffd21f;--lb-on-accent:#0f2a2d;--lb-font:"Rubik","Arial Black",sans-serif;--lb-body:"Rubik","Segoe UI",sans-serif}
.hero1{padding-block:26px 6px}
.jump{position:static}
.stats{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 4px}
.stats span{background:#fff;border:2px solid var(--line);border-radius:14px;padding:.5rem .85rem;font-weight:500}
.stats b{font:900 1.45rem/1 var(--display);color:var(--osh);margin-right:4px}
.brandsec{padding-block:30px}
.brandsec.q{border-top:6px solid var(--yellow)} .brandsec.o{border-top:6px solid var(--teal)}
.bhead{display:flex;gap:14px;align-items:center;margin-bottom:16px}
.bhead img{border-radius:14px;border:2px solid var(--line);background:#fff;object-fit:contain}
.bhead h2{margin:0} .bhead .sub{margin:4px 0 0}
.vh{margin-top:34px}
.tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:14px}
.tc{display:flex;flex-direction:column;gap:6px;text-decoration:none;color:var(--ink);background:#fff;border:2px solid var(--line);border-radius:18px;padding:16px;transition:transform .12s,box-shadow .12s;min-width:0}
.tc:hover{transform:translateY(-3px);box-shadow:0 8px 18px rgba(60,40,10,.14);border-color:var(--yellow)}
.tc .ic{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:1.7rem;background:var(--c);box-shadow:0 4px 0 rgba(0,0,0,.15)}
.tc b{font:800 1.1rem/1.2 var(--display)} .tc span:not(.ic){color:var(--ink-2);font-size:.95rem;line-height:1.4}
.tc em{font-style:normal;font:700 .72rem/1 var(--display);text-transform:uppercase;letter-spacing:.05em;color:var(--gold)}
.soon{margin-top:18px;background:var(--board);color:var(--chalk);border:10px solid var(--wood);border-radius:6px;padding:14px 20px;font-family:var(--chalkf);font-size:1.25rem}
.soon b{color:var(--chalk-y)}
.tc img.gimg{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:12px} .soon ul{margin:6px 0 0;padding-left:22px}
@media (prefers-reduced-motion:reduce){.tc{transition:none}.tc:hover{transform:none}}
""" + CSS + "</style>"

out = page("Learning Library · QUAD Academy and OurSchoolHouse · All Videos, Courses, Labs and Free PDFs",
           f"Every QUAD Academy (CBSE Class 10) and OurSchoolHouse (NIOS, homeschooling) lesson in one place: free videos and learning games; courses and PDFs for members.",
           body + f'<p class="sub" style="margin-top:20px">Library updated {TODAY}.</p>', active="/library/", og_url="https://quadacademy.org/library/",
           og_image="https://quadacademy.org/quad_logo.jpg",
           extra_head='<link rel="canonical" href="https://quadacademy.org/library/">\n<link rel="preconnect" href="https://i.ytimg.com">\n' + extra_css,
           script=f"<script>{JS}</script>\n"+auth_js)
os.makedirs(os.path.join(repo, 'library'), exist_ok=True)
open(os.path.join(repo, 'library', 'index.html'), 'w').write(out)
print('library/index.html', len(out), 'bytes;', len(QV), 'QUAD +', len(OV), 'OSH videos')
