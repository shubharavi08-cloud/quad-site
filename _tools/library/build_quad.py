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

body = f"""
<div class="hero1">
<div class="kicker"><span class="pill y">QUAD · CBSE Class 10</span><span class="pill">OurSchoolHouse · NIOS &amp; homeschooling</span></div>
<h1>The <span class="hl">learning library</span></h1>
<p class="lede">Everything we have made for students, in one place: {qlong + olong} lesson videos, {qsh + osh} Shorts, labs, courses, free PDFs and practice games, from QUAD Academy and OurSchoolHouse. All free to open.</p>
<div class="stats"><span><b>{qlong + qsh}</b> QUAD videos</span><span><b>{olong + osh}</b> OSH videos</span><span><b>{len(QUAD_TOOLS) + len(OSH_TOOLS)}</b> courses, labs &amp; tools</span><span><b>27</b> free chapter guides</span></div>
<div class="lib-tools">{search_box('Search a chapter, topic or lesson…')}{lang_chips(allv)}</div>
</div>
<nav class="jump" aria-label="Jump to"><a href="#quad">🎒 QUAD · CBSE</a><a href="#quad-videos">🎬 QUAD videos</a><a href="#osh">🏡 OSH · NIOS</a><a href="#osh-videos">🎬 OSH videos</a><a href="#books">📚 Books &amp; PDFs</a></nav>

<section id="quad" class="brandsec q">
<div class="bhead"><img src="/quad_logo.jpg" alt="QUAD Academy logo" width="64" height="64"><div><h2>QUAD Academy · <span class="t">CBSE Class 10</span></h2><p class="sub">Board-exam preparation for CBSE Class 10 Maths and Science.</p></div></div>
{tool_cards(QUAD_TOOLS)}
<h2 id="quad-videos" class="vh">🎬 QUAD videos</h2>
<p class="sub">Tap a video to play it here. Newest first. <a href="https://www.youtube.com/@QuadAcademyOSH?sub_confirmation=1" target="_blank" rel="noopener">Subscribe to @QuadAcademyOSH</a> for each new one.</p>
{qsec}
</section>

<section id="osh" class="brandsec o">
<div class="bhead"><img src="/osh_logo.png" alt="OurSchoolHouse logo" width="64" height="64"><div><h2>OurSchoolHouse · <span class="t">NIOS &amp; homeschooling</span></h2><p class="sub">Courses, labs and lessons for NIOS learners and homeschooling families, Grades 1–12.</p></div></div>
{tool_cards(OSH_TOOLS)}
<h2 id="osh-videos" class="vh">🎬 OurSchoolHouse videos</h2>
<p class="sub">NIOS lessons, the AI Assistant course and homeschooling answers. <a href="https://www.youtube.com/channel/UCduKhInDqxD1qu-iegXY45A?sub_confirmation=1" target="_blank" rel="noopener">Subscribe to OurSchoolHouse</a>.</p>
{osec}
</section>
<p class="empty">Nothing matches that search. Try a chapter name, like "Trigonometry" or "Acids".</p>

<section id="books" class="brandsec">
<h2>📚 Books &amp; free PDFs</h2>
<div class="tgrid">
<a class="gc tc" href="/free/" data-q="free pdf notes guides mind maps mock tests"><span class="ic" style="--c:#2f9b5c">📘</span><b>27 complete chapter guides</b><span>Every CBSE Class 10 Maths and Science chapter, free to download.</span><em>Free PDF</em></a>
<a class="gc tc" href="/free/" data-q="revision notes pdf"><span class="ic" style="--c:#139fb3">📝</span><b>27 revision notes</b><span>Quick revision for every chapter before the board exam.</span><em>Free PDF</em></a>
<a class="gc tc" href="/free/" data-q="mock tests answer keys"><span class="ic" style="--c:#ff6b4f">⏱️</span><b>Board-pattern mock tests</b><span>Sit them in 3 hours, then mark yourself with the answer keys.</span><em>Free PDF</em></a>
</div>
<div class="soon"><b>Coming soon</b><ul>{''.join(f'<li>{E(s)}</li>' for s in SOON)}</ul></div>
</section>
{MODAL}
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
.soon b{color:var(--chalk-y)} .soon ul{margin:6px 0 0;padding-left:22px}
@media (prefers-reduced-motion:reduce){.tc{transition:none}.tc:hover{transform:none}}
""" + CSS + "</style>"

out = page("Learning Library · QUAD Academy and OurSchoolHouse · All Videos, Courses, Labs and Free PDFs",
           f"Every QUAD Academy (CBSE Class 10) and OurSchoolHouse (NIOS, homeschooling) lesson in one place: {len(allv)} videos, courses, maths, science and coding labs, and free PDFs.",
           body + f'<p class="sub" style="margin-top:20px">Library updated {TODAY}.</p>', active="/library/", og_url="https://quadacademy.org/library/",
           og_image="https://quadacademy.org/quad_logo.jpg",
           extra_head='<link rel="canonical" href="https://quadacademy.org/library/">\n<link rel="preconnect" href="https://i.ytimg.com">\n' + extra_css,
           script=f"<script>{JS}</script>\n")
os.makedirs(os.path.join(repo, 'library'), exist_ok=True)
open(os.path.join(repo, 'library', 'index.html'), 'w').write(out)
print('library/index.html', len(out), 'bytes;', len(QV), 'QUAD +', len(OV), 'OSH videos')
