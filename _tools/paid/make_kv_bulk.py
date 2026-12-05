#!/usr/bin/env python3
"""Pack Maths 211 lessons for the paid Worker.
usage: make_kv_bulk.py COURSE_DIR COURSE_ID OUT.json
Each lesson-NN.html becomes KV key lesson:<COURSE_ID>:<N>; worksheet ws-NN.html becomes key N+100.
Images, practice.js and the logo are inlined so one request returns a complete page. OUT.json is wrangler 'kv bulk put' format.
Never commit OUT.json (it is the paid content)."""
import sys, re, os, json, base64, mimetypes
d, cid, out = sys.argv[1:4]
read = lambda p: open(p, "rb").read()
def datauri(p):
    mt = mimetypes.guess_type(p)[0] or "application/octet-stream"
    return "data:%s;base64,%s" % (mt, base64.b64encode(read(p)).decode())
def inline(html, base, n):
    def img(m):
        src = m.group(2)
        if src.startswith(("http", "data:")): return m.group(0)
        p = os.path.normpath(os.path.join(base, src))
        if "quad_logo" in src: p = os.path.join(d, "..", "..", "quad_logo.jpg")
        if not os.path.exists(p): raise SystemExit("missing image %s in lesson %s" % (src, n))
        return m.group(1) + datauri(p) + m.group(3)
    html = re.sub(r'(<img[^>]*?src=")([^"]+)(")', img, html)
    html = re.sub(r'<script src="assets/practice.js" defer></script>', lambda m: "<script>" + read(os.path.join(d, "assets/practice.js")).decode() + "</script>", html)
    html = re.sub(r'<link[^>]*manifest[^>]*>', "", html)
    html = re.sub(r'href="worksheets/ws-(\d+)\.html"', lambda m: 'href="#ws-%s" data-ws="%d"' % (m.group(1), int(m.group(1)) + 100), html)
    html = html.replace('href="../"', 'href="#home"')
    return html
items = []
for f in sorted(os.listdir(d)):
    m = re.match(r"lesson-(\d+)\.html$", f)
    if m:
        n = int(m.group(1)); items.append({"key": "lesson:%s:%d" % (cid, n), "value": inline(open(os.path.join(d, f), encoding="utf8").read(), d, n)})
wd = os.path.join(d, "worksheets")
if os.path.isdir(wd):
    for f in sorted(os.listdir(wd)):
        m = re.match(r"ws-(\d+)\.html$", f)
        if m:
            n = int(m.group(1)) + 100; items.append({"key": "lesson:%s:%d" % (cid, n), "value": inline(open(os.path.join(wd, f), encoding="utf8").read(), wd, n)})
json.dump(items, open(out, "w"))
print(len(items), "keys,", sum(len(i["value"]) for i in items) // 1024, "KB")
