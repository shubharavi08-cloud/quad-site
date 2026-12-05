#!/usr/bin/env python3
"""Make a gated course page from the template.
usage: make_course_app.py COURSE_ID "Title" LESSONS_JSON COUNT PRICE OUT_DIR [free_lessons e.g. 1,2]
LESSONS_JSON = public file next to academy/ with {"1": {"title":..., "module":...}, ...} (titles only, no paid content).
COURSE_ID must be a key in Worker PRICES. Pair with make_kv_bulk.py to load the lessons."""
import sys, os
cid, title, lessons, count, price, out = sys.argv[1:7]
free = sys.argv[7] if len(sys.argv) > 7 else "1"
t = open(os.path.join(os.path.dirname(__file__), "course_app_template.html"), encoding="utf8").read()
sub = "%s lessons and auto-marked practice. %s free." % (count, "Lesson 1 is" if free == "1" else "Lessons " + free + " are")
for k, v in {"TITLE": title, "H1": title, "SUB": sub, "COURSE": cid, "FREE": "[%s]" % free, "PRICE": price, "LESSONS": lessons, "COUNT": count}.items():
    t = t.replace("@@%s@@" % k, v)
os.makedirs(out, exist_ok=True); open(os.path.join(out, "index.html"), "w", encoding="utf8").write(t); print("wrote", out)
