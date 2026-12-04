import json, pathlib, sys
sys.path.insert(0, '/home/claude/build'); from build_lesson import build
S = '/home/claude/src/g211/211/'; OUT = '/home/claude/quad-site/academy/maths-211'
# official NIOS 211 lesson -> (title, module, source file or None)
M = "Module 1 · Algebra"; C = "Module 2 · Commercial Mathematics"; G = "Module 3 · Geometry"
ME = "Module 4 · Mensuration"; T = "Module 5 · Trigonometry"; ST = "Module 6 · Statistics"
L = {
 1:("Number Systems",M,"NIOS_Math211_Lesson1_NumberSystems (1).docx"),
 2:("Exponents and Radicals",M,"NIOS_Math211_Lesson2_ExponentsRadicals.docx"),
 3:("Algebraic Expressions and Polynomials",M,"NIOS_Math211_Lesson3_AlgebraicExpressions.docx"),
 4:("Special Products and Factorisation",M,"NIOS_Math211_Lesson4_SpecialProducts.docx"),
 5:("Linear Equations",M,"NIOS_Math211_Lesson5_LinearEquations.docx"),
 6:("Quadratic Equations",M,"NIOS_Math211_Lesson6_QuadraticEquations.docx"),
 7:("Arithmetic Progressions",M,"NIOS_Math211_Lesson7_ArithmeticProgressions.docx"),
 8:("Percentage and its Applications",C,"NIOS_Math211_Lesson8_Percentage.docx"),
 9:("Instalment Buying",C,"NIOS_Math211_Lesson9_InstalmentBuying.docx"),
 10:("Lines and Angles",G,"NIOS_Math211_Lesson10_LinesAndAngles.docx"),
 11:("Congruence of Triangles",G,"NIOS_Math211_Lesson11_CongruentTriangles.docx"),
 12:("Concurrent Lines",G,"NIOS_Math211_Lesson12_ConcurrentLines_OSH.docx"),
 13:("Quadrilaterals",G,"NIOS_Math211_Lesson14_Quadrilaterals.docx"),
 14:("Similarity of Triangles",G,"NIOS_Math211_Lesson12_SimilarTriangles.docx"),
 15:("Circles",G,"NIOS_Math211_Lesson13_Circles.docx"),
 16:("Angles in a Circle and Cyclic Quadrilateral",G,"NIOS_Math211_Lesson16_AnglesInCircle_OSH.docx"),
 17:("Secants, Tangents and their Properties",G,"NIOS_Math211_Lesson17_SecantsTangents_OSH.docx"),
 18:("Constructions",G,"NIOS_Math211_Lesson18_Constructions_OSH.docx"),
 19:("Co-ordinate Geometry",G,"NIOS_Math211_Lesson16_CoordinateGeometry.docx"),
 20:("Perimeter and Area of Plane Figures",ME,"NIOS_Math211_Lesson15_Areas.docx"),
 21:("Surface Area and Volume of Solid Figures",ME,"NIOS_Math211_Lesson17_SurfaceAreasVolumes.docx"),
 22:("Introduction to Trigonometry",T,"NIOS_Math211_Lesson18_Trigonometry.docx"),
 23:("Trigonometric Ratios of Some Special Angles",T,"NIOS_Math211_Lesson23_SpecialAngles_OSH.docx"),
 24:("Data and their Representation",ST,"NIOS_Math211_Lesson24_DataRepresentation_full.docx"),
 25:("Measures of Central Tendency",ST,"NIOS_Math211_Lesson19_Statistics.docx"),
 26:("Introduction to Probability",ST,"NIOS_Math211_Lesson20_Probability.docx"),
}
report = {}
for n,(t,m,f) in L.items():
    if not f: report[n] = {"title":t,"module":m,"status":"to write"}; continue
    out, nq, iss = build(S+f, n, t, m, OUT)
    report[n] = {"title":t,"module":m,"status":"built","quiz":nq,"issues":iss}
json.dump(report, open(OUT+'/../maths-211-lessons.json','w'), ensure_ascii=False, indent=1)
for n,r in report.items(): print(n, r['status'], r.get('quiz',''), r['title'], '|', '; '.join(r.get('issues',[]))[:220])
# keep the course index in step with the report: built lessons become links
import re
idx = pathlib.Path(OUT) / 'index.html'; h = idx.read_text()
for n, r in report.items():
    if r['status'] == 'built':
        h = re.sub(r'<div class="les off"><span class="no">%d</span><span class="t">([^<]*)</span><span class="st">Being written</span></div>' % n,
                   r'<a class="les" href="lesson-%02d.html"><span class="no">%d</span><span class="t">\1</span><span class="st" data-n="%d">Open →</span></a>' % (n, n, n), h)
idx.write_text(h)
# worksheet links (lesson pages + index section), idempotent
WS = pathlib.Path(OUT) / 'worksheets'
have = sorted(int(p.stem[3:]) for p in WS.glob('ws-*.html')) if WS.exists() else []
for n in have:
    lp = pathlib.Path(OUT) / f'lesson-{n:02d}.html'
    if lp.exists():
        t = lp.read_text()
        if 'worksheets/ws-' not in t:
            t = t.replace('<a href="./">← Maths 211</a>', f'<a href="./">← Maths 211</a> <a href="worksheets/ws-{n:02d}.html" style="margin-left:10px;background:#f2b705;color:#123;padding:3px 10px;border-radius:14px;text-decoration:none;font-weight:700">📝 Worksheet</a>', 1)
            lp.write_text(t)
h = idx.read_text()
h = re.sub(r'<section id="ws">.*?</section>', '', h, flags=re.S)
if have:
    tiles = ''.join(f'<a class="les" href="worksheets/ws-{n:02d}.html"><span class="no">{n}</span><span class="t">{L[n][0]}</span><span class="st">Print →</span></a>' for n in have)
    h = h.replace('</main>', f'<section id="ws"><h2>📝 Printable worksheets</h2><div class="list">{tiles}</div></section></main>', 1)
idx.write_text(h)

# lesson videos (YouTube, click-to-play), idempotent — source: _tools/academy/videos.json
import json
VJ = pathlib.Path('/home/claude/quad-site/_tools/academy/videos.json')
if VJ.exists():
    vids = json.loads(VJ.read_text())
    for n in range(1, 27):
        p = pathlib.Path(OUT) / ('lesson-%02d.html' % n)
        if not p.exists(): continue
        h = re.sub(r'<div class="vids">.*?</div><!--/vids-->', '', p.read_text(), flags=re.S)
        v = vids.get(str(n))
        if v:
            cards = ''.join('<button class="vcard" onclick="this.outerHTML=\'<iframe src=&quot;https://www.youtube-nocookie.com/embed/%s?autoplay=1&amp;rel=0&amp;modestbranding=1&amp;playsinline=1&quot; allow=&quot;autoplay; encrypted-media; fullscreen; picture-in-picture&quot; allowfullscreen></iframe>\'"><img src="https://i.ytimg.com/vi/%s/hqdefault.jpg" alt="" loading="lazy"><span class="play">▶</span><span class="vt">%s</span></button>' % (i, i, t) for i, t in v)
            block = ('<div class="vids"><h2 class="sec">🎬 Watch the lesson (%d videos)</h2><style>.vids .vg{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));margin:8px 0 18px}'
                     '.vcard{display:block;text-decoration:none;position:relative;border:0;padding:0;border-radius:14px;overflow:hidden;background:#000;cursor:pointer;text-align:left}.vcard img{width:100%%;display:block;aspect-ratio:16/9;object-fit:cover;opacity:.9}'
                     '.vcard .play{position:absolute;top:35%%;left:50%%;transform:translate(-50%%,-50%%);background:#e0332f;color:#fff;border-radius:12px;padding:6px 16px;font-size:22px}'
                     '.vcard .vt{display:block;background:#123;color:#fff;padding:8px 10px;font:600 17px/1.3 Rubik,sans-serif}.vids iframe{width:100%%;aspect-ratio:16/9;border:0;border-radius:14px}</style>'
                     '<div class="vg">%s</div></div><!--/vids-->') % (len(v), cards)
            h = h.replace('<section class="pane on" id="p0">', '<section class="pane on" id="p0">' + block, 1)
        p.write_text(h)

# practice pane: hide answers until submit + auto/self marking (idempotent: only transforms untouched panes)
import html as _html
PCSS = ('<style>.pq{margin:6px 0 16px}.pq textarea{width:100%;min-height:64px;font:18px/1.4 Rubik,sans-serif;padding:8px;border:2px solid #cfd8dc;border-radius:10px;box-sizing:border-box}'
        '.pq button{font:600 16px Rubik,sans-serif;border:0;border-radius:18px;padding:6px 14px;margin:6px 6px 0 0;cursor:pointer}.pq .psub{background:#139fb3;color:#fff}.pq .py{background:#2e8b57;color:#fff}.pq .pn{background:#b5462b;color:#fff}'
        '.pq .pres{font-size:17px;margin-top:6px}.pq .ok{color:#2e8b57;font-weight:700}.pq .no{color:#b5462b;font-weight:700}.pq .pans{background:#eef8f3;border-left:5px solid #2e8b57;padding:8px 10px;border-radius:8px;margin-top:6px;font-size:17px}'
        '.pscore{position:sticky;top:0;z-index:5;background:#fff8e1;border:2px solid #f2b705;border-radius:12px;padding:8px 12px;margin:8px 0;font:600 18px Rubik,sans-serif}.pscore .preset{background:#123;color:#fff;border:0;border-radius:14px;padding:3px 10px;margin-left:6px;font-size:14px}</style>')
def _box(ans_html):
    plain = _html.unescape(re.sub(r'<[^>]+>', '', ans_html)).strip()
    return ('<div class="pq" data-ans="%s"><textarea placeholder="Write your final answer here"></textarea><button class="psub">Submit</button>'
            '<div class="pres"></div><div class="pans" hidden><b>Answer:</b> %s</div></div>') % (_html.escape(plain, quote=True), ans_html.strip())
for n in range(1, 27):
    p = pathlib.Path(OUT) / ('lesson-%02d.html' % n)
    if not p.exists(): continue
    h = p.read_text()
    m = re.search(r'(<section class="pane" id="p4">)(.*?)(</section>)', h, re.S)
    if not m or 'class="pq"' in m.group(2): continue
    s = m.group(2)
    # format A: per-question answer table
    s, ka = re.subn(r'<table>\s*<colgroup>\s*<col style="width: 6%" />\s*<col style="width: 93%" />\s*</colgroup>\s*<tbody>\s*<tr class="odd">\s*<td><strong>✓</strong></td>\s*<td><strong>Answer:</strong>(.*?)</td>\s*</tr>\s*</tbody>\s*</table>',
                    lambda mm: _box(mm.group(1)), s, flags=re.S)
    s = re.sub(r'(?:<p>\s*(?:&nbsp;| | )?\s*</p>\s*){2,}', '', s)   # drop empty workout lines on screen
    # format B: <ol> questions + one "Answers:" paragraph
    kb = 0
    mb = re.search(r'<ol type="1">(.*?)</ol>\s*<p><strong>(?:Answers:|Check values:)</strong>(.*?)</p>', s, re.S)
    if mb:
        txt = ' ' + mb.group(2); amap = {}; pos = 0; k = 1
        while True:   # sequential "1) … 2) …" so that "(2, 1)" inside an answer is never read as a number
            st = txt.find(' %d) ' % k, pos)
            if st < 0: break
            nx = txt.find(' %d) ' % (k + 1), st + 3)
            amap[k] = txt[st + len(' %d) ' % k): nx if nx > 0 else len(txt)].strip(); pos = st + 1; k += 1
        items = re.findall(r'<li>(.*?)</li>', mb.group(1), re.S)
        lis = ''.join('<li>%s%s</li>' % (q, _box(amap.get(k + 1, '')) if amap.get(k + 1) else '') for k, q in enumerate(items))
        kb = len(items)
        s = s[:mb.start()] + '<ol type="1">' + lis + '</ol>' + s[mb.end():]
    if ka or kb:
        s = PCSS + s + '<script src="assets/practice.js" defer></script>'
        h = h[:m.start()] + m.group(1) + s + m.group(3) + h[m.end():]
        p.write_text(h)

# proper maths typesetting (KaTeX) — SAMPLE lessons first; widen MATH_LESSONS after approval
from mathify import mathify, KATEX
MATH_LESSONS = list(range(1, 27))
for n in MATH_LESSONS:
    p = pathlib.Path(OUT) / ('lesson-%02d.html' % n)
    h = p.read_text()
    if 'katex.min.css' in h: continue
    b0 = h.find('<body'); b1 = h.find('>', b0) + 1
    h = h[:b1] + mathify(h[b1:])
    p.write_text(h.replace('</head>', KATEX + '</head>', 1))
