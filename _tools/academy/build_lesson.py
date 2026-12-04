"""Build one QUAD Academy lesson page (HTML) from an OSH lesson .docx.
Splits the 14 standard sections into tabs, turns Section 8A MCQs into a checked quiz."""
import re, sys, json, html, subprocess, pathlib

def pandoc_html(docx, media_dir=None, prefix=None):
    args = ["pandoc", docx, "-t", "html5", "--wrap=none"]
    if media_dir: args += [f"--extract-media={media_dir}"]
    out = subprocess.run(args, capture_output=True, text=True, check=True, cwd=str(pathlib.Path(media_dir).parent) if media_dir else None).stdout
    if media_dir:  # make image paths relative to the lesson page
        out = re.sub(r'src="[^"]*?media/', f'src="img/{prefix}/', out)
    return out

def pandoc_md(docx):
    return subprocess.run(["pandoc", docx, "-t", "gfm", "--wrap=none"], capture_output=True, text=True, check=True).stdout

SEC_RE = re.compile(r'<p><strong>SECTION\s+(\d+):\s*(.*?)</strong></p>', re.I)
TABS = [  # (tab label, emoji, section numbers)
  ("Start here", "🌟", [0]),
  ("Learn", "📘", [1, 2, 3]),
  ("Examples", "✍️", [4]),
  ("NIOS exercises", "📗", [6, 5]),
  ("Practice", "🏋️", [7, 16, 9, 10]),
  ("Quiz", "🎯", ["quiz"]),
  ("Revise", "⚡", [11, 12]),
  ("Tests", "📝", [13, 14]),
]

def split_sections(h):
    parts = {}; idx = [(m.start(), int(m.group(1)), m.group(2)) for m in SEC_RE.finditer(h)]
    parts[0] = ("Before you begin", h[:idx[0][0]] if idx else h)
    for i, (pos, n, title) in enumerate(idx):
        end = idx[i+1][0] if i+1 < len(idx) else len(h)
        body = h[pos:end]; body = SEC_RE.sub('', body, count=1)
        parts[n] = (title.title(), body)
    return parts

def parse_mcq(md):
    """Return list of {q, opts{A..D}, ans, why} from Section 8A, with validation issues."""
    s = md.split('SECTION 8')[1] if 'SECTION 8' in md else ''
    s = s.split('**B.')[0]
    qs = re.findall(r'^\d+\.\s+(.*?)\s*\(A\)\s*(.*?)\s*\(B\)\s*(.*?)\s*\(C\)\s*(.*?)\s*\(D\)\s*(.*?)\s*$', s, re.M)
    keys = re.findall(r'^\|\s*\d+\s*\|\s*\**([ABCD])\**\s*(?:[—-]\s*(.*?))?\s*\|\s*(.*?)\s*\|\s*$', s, re.M)
    if not keys:  # inline layout: **Answers: 1-C | 2-C | 3-B(50°) ...**
        m = re.search(r'Answers?:?\s*(.*?)\*\*', s)
        if m: keys = [(L, (ex or '').strip('()'), '') for L, ex in re.findall(r'\d+\s*[-–]\s*([ABCD])(\([^)]*\))?', m.group(1))]
    issues = []
    if len(qs) != len(keys): issues.append(f"MCQ count {len(qs)} != key count {len(keys)}")
    out = []
    clean = lambda t: re.sub(r'\\(.)', r'\1', t).strip()
    norm = lambda t: re.sub(r'[\s\\*]', '', t).lower()
    for i, (q, a, b, c, d) in enumerate(qs):
        if i >= len(keys): break
        letter, ktext, why = keys[i]
        opts = dict(zip("ABCD", map(clean, (a, b, c, d))))
        kw = set(re.findall(r'[a-z0-9√π]+', ktext.lower())); ow = set(re.findall(r'[a-z0-9√π]+', opts[letter].lower()))
        if ktext and not (kw <= ow or ow <= kw or norm(ktext) in norm(opts[letter])):
            issues.append(f"Q{i+1}: key '{letter} — {ktext}' does not match option text '{opts[letter]}'")
        out.append({"q": clean(q), "o": opts, "a": letter, "w": clean(why)})
    return out, issues

FIX = lambda t: t.replace('\u2222', '\u2212')
def build(docx, lesson_no, title, module, out_dir):
    media = pathlib.Path(out_dir) / "img" / f"l{lesson_no:02d}"
    h = pandoc_html(str(pathlib.Path(docx).resolve()), str(media), f"l{lesson_no:02d}"); md = pandoc_md(docx)
    if (media / "media").exists():
        import shutil
        for f in (media / "media").iterdir(): shutil.move(str(f), str(media / f.name))
        (media / "media").rmdir()
    h = FIX(h); md = FIX(md)
    parts = split_sections(h)
    quiz, issues = parse_mcq(md)
    fx = json.load(open(pathlib.Path(__file__).with_name('quiz_fixes.json'))).get(str(lesson_no), {})
    for qn, f in fx.items():  # hand-checked corrections (QC log)
        if int(qn) <= len(quiz): quiz[int(qn)-1].update(f)
    issues = [i for i in issues if not any(i.startswith(f'Q{q}:') for q in fx)]
    missing = [n for n in range(1, 15) if n not in parts]
    if missing: issues.append(f"missing sections {missing}")
    term = pathlib.Path('/home/claude/quad-site/_tools/academy/terminal') / f'lesson-{lesson_no:02d}.md'
    if term.exists():  # official NIOS terminal exercise, fully solved, replaces old Section 6
        old6 = parts.get(6)
        parts[6] = ("NIOS Terminal Exercise — Every Question Solved", subprocess.run(["pandoc", str(term), "-t", "html5", "--wrap=none"], capture_output=True, text=True, check=True).stdout)
        if old6: parts[16] = ("Extra Solved Questions", old6[1])
    else:
        issues.append("terminal exercise NOT yet matched to official NIOS")
    tabs = []
    for label, em, nums in TABS:
        if nums == ["quiz"]:
            body = '<div id="quiz"></div>'
        else:
            body = ''.join(f'<h2 class="sec">{html.escape(parts[n][0])}</h2>{parts[n][1]}' for n in nums if n in parts)
        tabs.append((label, em, body))
    tpl = pathlib.Path(__file__).with_name('lesson_template.html').read_text()
    nav = ''.join(f'<button class="tab{" on" if i==0 else ""}" data-t="{i}">{em} {lb}</button>' for i, (lb, em, _) in enumerate(tabs))
    panes = ''.join(f'<section class="pane{" on" if i==0 else ""}" id="p{i}">{b}</section>' for i, (_, _, b) in enumerate(tabs))
    page = (tpl.replace('{{TITLE}}', html.escape(title)).replace('{{NO}}', str(lesson_no))
               .replace('{{MODULE}}', html.escape(module)).replace('{{NAV}}', nav).replace('{{PANES}}', panes)
               .replace('{{QUIZ}}', json.dumps(quiz, ensure_ascii=False)))
    out = pathlib.Path(out_dir) / f"lesson-{lesson_no:02d}.html"
    out.write_text(page)
    return out, len(quiz), issues

if __name__ == "__main__":
    d, n, t, m, o = sys.argv[1:6]
    out, nq, iss = build(d, int(n), t, m, o)
    print(out, "quiz:", nq); print("\n".join("ISSUE: " + x for x in iss) or "no issues")
