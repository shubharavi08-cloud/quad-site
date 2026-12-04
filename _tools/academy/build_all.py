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
