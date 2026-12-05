# QUAD Academy by OSH — NIOS Maths 211 build (for any Claude session)

Live preview (hidden, noindex, not linked): https://quadacademy.org/academy/ and /academy/maths-211/
Firebase project: quad-academy-by-osh (Google account quadacademy4@gmail.com), Firestore asia-south1, Google sign-in on.

## Source material (owner shubharavi08@gmail.com Drive)
- g211.tgz (id 1jnGdMh7QJmTmwhuhI5TsuEtBix3i4afn): OSH lesson .docx files, OSH numbering (NOT official numbering)
- Lesson 6 docx id 1pIxD3X-1bYicqv-Qb8WymYeqFdajaKUS; Lesson 14 Quadrilaterals docx id 1nZJK9ceHrO8uY8TH0lVCsTyUaMHGE0t2
- "OSH NIOS Maths 211 - The Complete Guide.pdf" id 1xR6JRO9qRR5ibLGyZ6gjhmtW2a_LGoqb (official 26-lesson order, past-paper analysis 2022–2026)
- Build: put docx files in /home/claude/src/g211/211/, run `python3 build_all.py` (maps OSH files to official NIOS lesson numbers).

## Official NIOS 211 = 26 lessons (nios.ac.in bifurcation). Mapping lives in build_all.py.

## QC findings 4 Dec 2026 (fix before sale)
1. Missing lessons to WRITE from official NIOS book + Complete Guide: 12 Concurrent Lines, 16 Angles in a Circle & Cyclic Quadrilateral, 17 Secants, Tangents, 18 Constructions, 23 Trig Ratios of Special Angles. (OSH "Circles" file partly covers 16/17.)
2. Off-syllabus OSH files (keep only as optional "Extra practice", never as course lessons): Lesson22 TrigIdentities (compound/double angles = NIOS 311), Lesson23 TrigApplications (advanced heights & distances), Lesson25 FactorTheorem.
3. Wrong answer keys: L7 AP Q9 key says B, correct is A (22). Lessons 19, 20, 21 keys need manual check (checker flags). L2 key reasoning text is messy ("x=5? No: ...").
4. Garbled minus signs (U+2222 "∢") in source; builder converts to "−".
5. Geometry lessons (10, 11, 13, 14, 15, 20) have NO diagrams — must add accurate figures.
6. Lesson 24 Data Representation: sections 5–14 merged/thin — expand.
7. Terminal exercises: verify EVERY NIOS terminal exercise question is solved in Section 6, against the official lesson PDF on nios.ac.in.

## Product rules (Shubha, 4 Dec 2026)
- Cover every terminal exercise; extra solved-problem videos; printable worksheets per lesson.
- Maths Lab: after a learner completes a topic, they get ONE free lab practice access for that topic; more access is a paid extra.
- Price ₹999 per subject, Pass Pack ₹3,999; course must not cheapen OSH Premier (60-day fee credit to Premier).
- Large readable text, rich colourful design. Never ship a first draft; quality first.

## QC log — 4 Dec 2026 (session 2): quiz answers hand-checked for all 21 built lessons
- Fixed (in quiz_fixes.json): L2 Q9 messy reasoning; L4 Q3 duplicate options; L5 Q6 unsolvable system replaced, Q9 garbled; L6 Q5 wrong key (A), Q9 wrong key (D); L7 Q6 wrong key (A), Q7 correct answer missing from options, Q9 wrong key (A); L13 Q8 missing context; L14 Q9 garbled + duplicate options.
- Checked correct: L1, L3, L8, L9, L10, L11, L15, L19, L20, L21, L22, L25, L26 (checker flags on 19/20/21 are false positives).
- Still to verify against official NIOS syllabus: L3 quiz includes remainder/factor theorem; L19 includes slope/area of triangle; L25 empirical mode relation.
- L24 has no quiz yet (source thin).

## Terminal exercises (session 3, 4 Dec)
- FINDING: OSH "Section 6 Terminal Exercise" questions are NOT the NIOS terminal exercises (L7: 6 OSH questions vs 15 official). Every lesson needs the official ones solved.
- Method: official chapter PDFs https://nios.ac.in/media/documents/SecMathcour/Eng/Chapter-N.pdf. nios.ac.in is blocked for shell/WebFetch; open in the built-in browser, load pdf.js from cdn.jsdelivr.net, render pages to canvas and READ AS IMAGES (pdf text scrambles fractions). TE page numbers: L1 p30–33 (answers p36–37), L2 TE@31 ANS@36, L3 TE@20 ANS@24, L4 TE@33 ANS@39, L5 TE@27 ANS@30, L6 TE@12 ANS@13.
- Solutions go in _tools/academy/terminal/lesson-NN.md; builder puts them first in the "NIOS exercises" tab and moves old OSH Section 6 into Practice as "Extra Solved Questions".
- DONE: L1 (15 Q), L2 (21 Q), L3 (16 Q), L4 (10 Q), L5 (10 Q, key all correct), L6 (10 Q; NIOS key errors Q2(i) 8,4→9,−5; Q5(iv) 3/2→−3/2), L7 (15 Q), L10 (12 Q, key correct), L13 (8 Q, key correct), L15 (10 Q, key correct), L19 (7 Q, key correct), L26 (10 Q; key errors Q1(ii) T→F, Q4(ii),(iv) 1→35/36), L25 (18 Q; key errors Q7(b) 21.75→23.52, Q11(b) 24→39, Q16 A→B), L24 (20 Q; key numbering shifted from Q11, Q6 class marks incomplete), L22 (26 Q; Q9 printed identity false, flagged), L21 (20 Q; key mismatches Q5 1.6 edge→15.36/4.096, Q9 thickness misprint 12→1, Q12 r=5.25/346.5, Q18 four cubes→450/500), L20 (44 Q; key errors Q22 removed vs remaining 5.6595, Q11 perimeter 47.8 missing, Q8(iii) unit), L14 (15 Q; Q3(ii) also similar; Q13 printed statement wrong for figure), L11 (9 proofs, no NIOS key; Q3 text ∠ACE vs figure ∠ACB noted), L9 (20 Q; key errors Q6 63.35→73.06, Q14 366→260, Q15 220→214.77, Q16 misprint 331 vs 1331), L8 (35 Q; NIOS key errors Q6 25%→33⅓%, Q19 60% gain→10% loss, Q34 13500→15300). L4 NIOS key errors: Q1(iv) A→C (−6√3); Q1(x) B also not rational; Q2(xi) missing b², −11b; Q5(v) one factor only; Q8(iii) wrong denominator. L3 NIOS errors: Q5(i) key 37/24 should be 61/40; Q5(ii) key 0 should be −130; Q16(ii) question misprint 7x³ for 27x³. L2 notes: NIOS key prints only Q8(i); Q10(iii) counted as surd by NIOS though radicand is irrational. NIOS misprints noted for learners: L7 Q13 (−112 not −12), L1 Q8 key repeats S / omits P.
- Syllabus check vs official NIOS text (4 Dec): L3 has polynomial division but NOT remainder/factor theorem by name (keep as "extra"; NIOS practice paper uses factor idea). L19 official = distance, section formula, centroid only → replaced quiz Q4, Q6, Q8 (slope/area removed). L25 official = mean/median/mode of simple & frequency data only → replaced quiz Q4, Q5, Q6, Q9 (grouped formulas/empirical removed). Lesson notes for L19/L25 still contain off-syllabus parts: mark them "Beyond NIOS" when editing those lessons.

- GUARD (added after L9 Q7 slip): for every "simplifies to" line, put the final answer back into that line with Python before publishing.
- Quiz-key warnings for L19 Q9 and L20 Q1,Q3,Q4,Q7,Q8 checked by hand on 4 Dec: all keys correct (the warning reads the working text, not the option). False positives.
- L21 quiz Q10 warning checked 4 Dec: key 4× is correct (false positive).
- L12 Concurrent Lines WRITTEN 4 Dec from official NIOS Chapter-12 (source: _tools/academy/written/l12/lesson12.md + figs.py → docx in /home/claude/src/g211/211/). All numbers checked; 5 accurate diagrams; phone render tested. build_all.py now also updates the course index.
- L24 sections 5–14 WRITTEN 4 Dec (official intext CYP 24.1–24.5 solved; NIOS key errors: CYP24.2 Q5 counts 230–250=6, 270–290=1, total 28; CYP24.3 Q2 146 not 140). Pie chart/ogive marked extra. Source _tools/academy/written/l24/.
- L16 Angles in a Circle WRITTEN 4 Dec (official CYP 16.1–16.2 + TE solved; NIOS key correct). Source _tools/academy/written/l16/.
- L17 Secants & Tangents WRITTEN 4 Dec. NIOS issues: CYP17.2 Q1 4.3→4.5; TE Q4 figure 30° vs lengths; TE Q6 misprint ∠ABC→∠BAC.
- L23 Special Angles WRITTEN 4 Dec. NIOS key errors: CYP23.1 Q1(iii) printed expr = 4−2√2 not 0; TE Q1(iii) 10/33 not 40/121; TE Q8 866 m not 433 m.
- L18 Constructions WRITTEN 4 Dec (check-values computed for every construction). ALL 26 LESSONS BUILT; all 26 pages tested (no broken images, no JS errors, 10-question quiz each).
- WORKSHEETS: engine + ws_1_6.py in _tools/academy/worksheets/ (answers computed by sympy). ws-01..06 BUILT & TESTED (phone + A4 PDF: 2 question pages + key page). Links on lesson pages + index section.
- ws-07..12 BUILT & TESTED 4 Dec.
- ws-13..19 BUILT & TESTED 4 Dec.
- ws-20..26 BUILT & TESTED 4 Dec — all 26 worksheets done.
- Lesson videos (YouTube OSH channel) added to L1, L2, L5, L22 — 4 Dec.
- Practice tab: answers hidden until Submit; auto-mark (exact/numeric, in order; ≈ ±0.06) else self-mark; score saved per lesson. 417 questions, 26 lessons. TESTED 11 cases, 0 false marks — 4 Dec.
- Maths typesetting (KaTeX: stacked fractions, full-bar roots, powers) SAMPLE on L1 + L23, 0 render errors — 4 Dec. Roll out to all after sample check.

## Paid lock for Maths 211 (5 Dec 2026, built on branch maths-211-gate, NOT live, NOT merged)
- `_tools/paid/make_kv_bulk.py academy/maths-211 nios-maths-211 OUT.json` packs 26 lessons + 26 worksheets (keys lesson:nios-maths-211:1..26 and 101..126, images and practice.js inlined; tested: no broken local images, no JS errors). OUT.json is paid content: never commit it.
- `academy/maths-211-app/index.html` is the gated page (sign in, lesson list, lesson 1 free, pay ₹999 inside, other lessons via Worker /api/lesson, device limit and watermark come from the Worker). Same pattern as ai-assistant/course.
- To go live (needs the Worker deployed with KV): `wrangler kv bulk put OUT.json --binding KV`, test with one paid and one unpaid test account, then replace the public academy/maths-211 pages and point the catalogue tile `page` to maths-211-app/. Do these only after the test-mode payment passes (Gate 3).
- ID MISMATCH settled: the tile keeps id `nios10-maths` but now has `page:"maths-211-app/"` (like the AI tile), so buying always happens inside the gated page with the Worker id `nios-maths-211`.
- Reusable for Science 212 / English 202: `_tools/paid/make_course_app.py nios-science-212 "NIOS Science 212" science-212-lessons.json 32 999 academy/science-212-app` then `make_kv_bulk.py` on the built lesson pages. Worker PRICES already has nios-science-212 and nios-english-202.
- The public academy/maths-211 pages are still open to anyone until the switch above.

## Worker change on branch maths-211-gate (5 Dec): lesson-open count for the refund rule
`noteOpened` logs each distinct paid lesson a learner opens (KV key `opened:<uid>:<course>`, one write per NEW lesson only, so KV free-plan writes stay low). 6/6 worker tests pass. It takes effect only after the Worker is redeployed (`wrangler deploy` in _tools/paid/worker). Refund policy draft: playbook section 13 (awaiting Shubha's yes).

## Status check (5 Dec 2026)
- Science 212 and English 202: no lesson pages exist in the repo (main or branch). Generate gated pages with `_tools/paid/make_course_app.py` once the subject chat delivers them.
- AI course: VIDEOS map is read from Worker KV lesson 2 (JSON of lesson key to 11-character YouTube id). Needs the 46 videos hosted Unlisted first.
