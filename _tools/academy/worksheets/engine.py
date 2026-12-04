import html, pathlib, json
OUT = pathlib.Path('/home/claude/quad-site/academy/maths-211/worksheets'); OUT.mkdir(parents=True, exist_ok=True)
CSS = """
@page{size:A4;margin:14mm}
body{font-family:Inter,Segoe UI,Arial,sans-serif;color:#1d2a3a;margin:0;background:#f6f1e7;font-size:19px;line-height:1.45}
.sheet{max-width:820px;margin:0 auto;background:#fff;padding:26px 30px}
header{display:flex;align-items:center;gap:14px;border-bottom:4px solid #f2b705;padding-bottom:10px}
header img{width:58px;height:58px;border-radius:10px}
h1{font-size:25px;margin:0;color:#123}
.sub{font-size:16px;color:#556}
.who{display:flex;gap:18px;margin:14px 0 6px;font-size:17px}.who span{flex:1;border-bottom:1.5px solid #999;padding-bottom:3px}
h2{font-size:20px;margin:20px 0 6px;padding:6px 12px;border-radius:8px;color:#fff}
h2.e{background:#2e8b57}h2.m{background:#1f4e9c}h2.h{background:#b5462b}
ol{padding-left:28px;margin:6px 0}li{margin:0 0 16px}
li .sp{height:46px;border-bottom:1px dashed #bbb;margin-top:6px}
.key{page-break-before:always;break-before:page}
.key li{margin-bottom:8px}.key b{color:#0b5}
.bar{display:flex;gap:10px;justify-content:flex-end;margin-bottom:8px}
.bar a,.bar button{font:inherit;font-size:16px;padding:6px 14px;border-radius:20px;border:0;background:#123;color:#fff;text-decoration:none;cursor:pointer}
@media print{body{background:#fff}.bar{display:none}.sheet{padding:0}}
"""
def render(n, title, qs):
    """qs: list of (level, question_html, answer_html) with level in e/m/h"""
    lv = {'e': 'Warm-up (easy)', 'm': 'Practice (medium)', 'h': 'Challenge (hard)'}
    body, key, i = [], [], 0
    for L in 'emh':
        items = [q for q in qs if q[0] == L]
        if not items: continue
        body.append(f'<h2 class="{L}">{lv[L]}</h2><ol start="{i+1}">')
        for _, q, a in items:
            i += 1; body.append(f'<li>{q}<div class="sp"></div></li>'); key.append(f'<li><b>{a}</b></li>')
        body.append('</ol>')
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Worksheet {n} · {html.escape(title)} · QUAD Academy</title><style>{CSS}</style></head><body><div class="sheet">
<div class="bar"><a href="../lesson-{n:02d}.html">← Lesson {n}</a><button onclick="print()">🖨️ Print / Save PDF</button></div>
<header><img src="../../../quad_logo.jpg" alt="QUAD"><div><h1>Worksheet · Lesson {n}: {html.escape(title)}</h1><div class="sub">NIOS Mathematics (211) · QUAD Academy by OSH · {i} questions</div></div></header>
<div class="who"><span>Name:</span><span>Date:</span><span>Score: &nbsp;&nbsp;&nbsp;/ {i}</span></div>
{''.join(body)}
<section class="key"><header><img src="../../../quad_logo.jpg" alt="QUAD"><div><h1>Answer key · Worksheet {n}</h1><div class="sub">Check your work after you finish. Every answer was checked by computer.</div></div></header><ol>{''.join(key)}</ol></section>
</div></body></html>"""
    (OUT / f'ws-{n:02d}.html').write_text(page)
    return i
