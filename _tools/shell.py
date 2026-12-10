"""Shared page shell (CSS, header, footer) for QUAD pages built by _tools/build_site.py.
Same look as the home page: cream classroom wall, OSH-teal ink, QUAD-yellow highlights, chalkboards, teal footer."""
import html

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800;900'
         '&family=Gochi+Hand&display=swap">')

CSS = r"""
:root{--wall:#f7f2e7;--wall-2:#efe7d6;--stripe:rgba(80,60,20,.025);--ink:#0f3b40;--ink-2:#4d6466;--deep:#0f2a2d;--osh:#0f5258;--gold:#9a6f00;
--yellow:#ffd21f;--teal:#139fb3;--coral:#ff6b4f;--board:#14231d;--wood:#8a5a2e;--chalk:#f4efe2;--chalk-y:#ffcf5a;--card:#fff;--line:#e3d9c4;--mute:#8a8270;
--display:"Rubik","Arial Black",system-ui,sans-serif;--body:"Rubik","Segoe UI",system-ui,sans-serif;--chalkf:"Gochi Hand","Comic Sans MS",cursive;color-scheme:light}
*{box-sizing:border-box}[hidden]{display:none!important}html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0;color:var(--ink);font:400 1.02rem/1.6 var(--body);background:repeating-linear-gradient(0deg,var(--stripe) 0 2px,transparent 2px 6px),linear-gradient(180deg,var(--wall),var(--wall-2));background-color:var(--wall)}
img{max-width:100%}
.wrap{max-width:1120px;margin:0 auto;padding-inline:max(16px,env(safe-area-inset-left,0px)) max(16px,env(safe-area-inset-right,0px))}
a{color:var(--osh)}:focus-visible{outline:3px solid var(--teal);outline-offset:3px}
.bar{position:sticky;top:0;z-index:5;background:rgba(247,242,231,.94);backdrop-filter:blur(6px);border-bottom:2px solid var(--line)}
.bar .wrap{display:flex;align-items:center;gap:14px;padding-block:10px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink)}
.brand img{width:46px;height:46px;border-radius:10px;border:1px solid var(--line);background:#fff}
.brand b{font:900 1.15rem/1 var(--display)}.brand small{display:block;font:500 .72rem/1.3 var(--body);color:var(--ink-2)}
nav{display:flex;flex-wrap:wrap;gap:4px;margin-left:auto}
nav a{font:700 .85rem/1 var(--display);text-transform:uppercase;letter-spacing:.04em;text-decoration:none;color:var(--ink);padding:.6rem .7rem;border-radius:10px}
nav a:hover{background:var(--yellow)}nav a.qlink{background:var(--yellow);color:var(--deep)}
nav a.boostlink{background:var(--osh);color:#fff}nav a.boostlink:hover{background:var(--deep)}
@media (max-width:680px){nav{flex-wrap:nowrap;overflow-x:auto;width:100%;margin-left:0;scrollbar-width:none;padding-bottom:2px}nav a{white-space:nowrap}}
nav a[aria-current="page"]{background:var(--yellow);color:var(--deep);box-shadow:inset 0 -3px 0 var(--osh)}
.pill{display:inline-block;font:800 .82rem/1 var(--display);letter-spacing:.03em;text-transform:uppercase;padding:.55rem .85rem;border-radius:10px;background:var(--osh);color:#fff;text-decoration:none}
.pill.y{background:var(--yellow);color:var(--deep)}.pill.t{background:var(--teal)}.pill.c{background:var(--coral)}
.kicker{display:flex;flex-wrap:wrap;gap:8px}
h1{font:900 clamp(2.1rem,6vw,3.8rem)/1.02 var(--display);text-transform:uppercase;margin:14px 0 0;letter-spacing:-.01em;text-wrap:balance}
h1 .hl{display:inline-block;background:var(--yellow);color:var(--deep);padding:.02em .18em .06em;border-radius:12px;margin-block:.06em}
h1 .t{color:var(--teal)}
.lede{max-width:60ch;color:var(--ink-2);font-size:1.08rem;margin:16px 0 0}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.btn{display:inline-flex;align-items:center;gap:8px;font:800 .95rem/1 var(--display);text-transform:uppercase;letter-spacing:.02em;padding:.95rem 1.2rem;border-radius:14px;text-decoration:none;border:3px solid var(--osh);box-shadow:0 5px 0 var(--osh);transition:transform .12s,box-shadow .12s;color:var(--deep);background:#fff}
.btn.y{background:var(--yellow)}.btn.o{background:var(--osh);color:#fff;box-shadow:0 5px 0 var(--deep);border-color:var(--deep)}
.btn:hover{transform:translateY(2px);box-shadow:0 3px 0 var(--osh)}
@media (prefers-reduced-motion:reduce){.btn{transition:none}.btn:hover{transform:none}}
.board{background:var(--board);border:12px solid var(--wood);border-radius:6px;padding:20px 22px;color:var(--chalk);font-family:var(--chalkf);box-shadow:0 0 0 2px #5e3b1b inset,0 3px 0 #6b4320,0 16px 26px rgba(60,40,10,.28);min-width:0}
.board.tilt{transform:rotate(-1.2deg)}@media (prefers-reduced-motion:reduce){.board.tilt{transform:none}}
.board h3{font:400 1.6rem/1.2 var(--chalkf);margin:0 0 6px;color:var(--chalk-y)}
.board .row{display:flex;justify-content:space-between;gap:14px;font-size:1.3rem;line-height:1.5;border-bottom:1px dashed rgba(244,239,226,.18);padding-block:4px}
.board .row:last-child{border-bottom:0}.board .y{color:var(--chalk-y);font-variant-numeric:tabular-nums;text-align:right}
section{padding-block:44px;border-top:2px solid var(--line);scroll-margin-top:80px}
h2{font:900 clamp(1.5rem,3.6vw,2.2rem)/1.08 var(--display);text-transform:uppercase;margin:0 0 8px;text-wrap:balance}
h2 .t{color:var(--teal)}.sub{color:var(--ink-2);margin:0 0 22px;max-width:64ch}
.hero{display:grid;grid-template-columns:1.2fr .8fr;gap:30px;align-items:center;padding-block:34px 44px}
@media (max-width:860px){.hero{grid-template-columns:1fr}}
.batches{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:18px}
.batch{border-radius:18px;padding:22px;background:var(--card);border:3px solid var(--line);display:grid;gap:12px;align-content:start;min-width:0}
.batch.m{border-color:var(--yellow)}.batch.s{border-color:var(--teal)}
.batch h3{font:900 1.5rem/1.1 var(--display);text-transform:uppercase;margin:0}.batch.m h3{color:var(--gold)}.batch.s h3{color:#0d7383}
.batch p{margin:0}.batch dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 14px}
.batch dt{font:700 .74rem/1.9 var(--display);text-transform:uppercase;letter-spacing:.08em;color:var(--ink-2)}.batch dd{margin:0;font-weight:500}
.gets{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px}
.item{background:var(--card);border:2px solid var(--line);border-radius:16px;padding:18px;min-width:0}
.item .n{display:inline-block;font:900 1.4rem/1 var(--display);color:var(--deep);background:var(--yellow);padding:.35rem .6rem;border-radius:10px;margin-bottom:10px;font-variant-numeric:tabular-nums}
.item:nth-child(3n+2) .n{background:var(--teal);color:#fff}.item:nth-child(3n) .n{background:var(--coral);color:#fff}
.item h4{font:800 1.05rem/1.25 var(--display);margin:0 0 4px}.item p{margin:0;color:var(--ink-2);font-size:.95rem}
details{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:14px 18px}details+details{margin-top:10px}
summary{font-weight:700;cursor:pointer}details p{margin:8px 0 2px;color:var(--ink-2)}
.contact{background:var(--yellow);color:var(--deep);border-radius:22px;padding:26px;display:grid;gap:12px;border:4px solid var(--osh);box-shadow:0 8px 0 var(--osh)}
.contact p{margin:0;max-width:62ch}.contact h2{margin:0}
.small{font-size:.93rem;color:var(--ink-2);margin-top:16px;max-width:68ch}
footer{background:var(--osh);color:#e6f3f3;margin-top:44px;border-top:6px solid var(--teal)}
footer .wrap{padding-block:28px 40px;display:grid;gap:16px}
.family{display:grid;grid-template-columns:1fr auto 1fr;gap:20px;align-items:start;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.18)}
.ent{display:grid;gap:6px;justify-items:start;min-width:0;max-width:360px}.ent.r{justify-self:end;justify-items:end;text-align:right}
.ent b{font:800 1.08rem/1.2 var(--display);color:#fff;margin-top:6px}
.ent .tl{font:700 .76rem/1.35 var(--display);text-transform:uppercase;letter-spacing:.08em;color:var(--yellow)}.ent p{margin:0;font-size:.9rem}
.mark{background:#fff;border-radius:14px;padding:8px;display:inline-flex;height:104px;align-items:center}.mark img{display:block;height:88px;width:auto;border-radius:8px}
.amp{font:900 2.1rem/1 var(--display);color:var(--yellow);align-self:center}
@media (max-width:680px){.family{grid-template-columns:1fr}.ent.r{justify-self:start;justify-items:start;text-align:left}}
footer p.fine{margin:0;font-size:.86rem;opacity:.9}footer a{color:#fff}
/* blog */
.crumbs{font:600 .85rem/1.4 var(--display);color:var(--ink-2);padding-top:22px}.crumbs a{color:var(--ink-2)}
.posthead{padding-block:6px 26px;max-width:860px}
.postmeta{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-top:16px;color:var(--ink-2);font:500 .92rem/1.3 var(--body)}
.postgrid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:40px;align-items:start;padding-bottom:20px}
.postgrid>div{min-width:0}
@media (max-width:920px){.postgrid{grid-template-columns:1fr}}
article.post{background:var(--card);border:2px solid var(--line);border-radius:20px;padding:clamp(18px,4vw,40px);min-width:0;font-size:1.07rem;line-height:1.72}
article.post h2{font-size:clamp(1.3rem,3vw,1.7rem);margin:1.8em 0 .5em;color:var(--deep)}
article.post h2:first-child{margin-top:0}
article.post h3{font:800 1.15rem/1.3 var(--display);margin:1.4em 0 .4em;color:var(--osh)}
article.post p,article.post ul,article.post ol{margin:0 0 1em}article.post li{margin-bottom:.35em}
article.post blockquote{margin:0 0 1.2em;padding:14px 18px;border-left:6px solid var(--yellow);background:#fffbea;border-radius:0 12px 12px 0}
article.post blockquote p{margin:0}
article.post table{border-collapse:collapse;width:100%;margin:0 0 1.2em;font-size:.95em}
article.post th,article.post td{border:1px solid #e5e7eb;padding:8px 10px;text-align:left;vertical-align:top}
article.post thead th{background:#fffbea}
article.post .eq{font:500 1.12rem/1.6 ui-monospace,"SF Mono",Menlo,Consolas,monospace;background:var(--board);color:var(--chalk);border-radius:12px;padding:14px 18px;overflow-x:auto;white-space:nowrap;border:6px solid var(--wood)}
article.post .eq .ar{color:var(--chalk-y)}
article.post strong{color:var(--deep)}
.vframe{aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:var(--board);border:3px solid var(--osh);margin:6px 0 8px}
.vframe iframe{width:100%;height:100%;border:0;display:block}
.vcap{font:600 .9rem/1.35 var(--display);color:var(--ink-2);margin:0 0 26px}
aside.side{display:grid;gap:18px;position:sticky;top:90px}@media (max-width:920px){aside.side{position:static}}
.sbox{background:var(--card);border:3px solid var(--line);border-radius:18px;padding:18px;display:grid;gap:10px}
.sbox.y{background:var(--yellow);border-color:var(--osh);box-shadow:0 6px 0 var(--osh)}
.sbox h3{font:900 1.05rem/1.2 var(--display);text-transform:uppercase;margin:0}.sbox p{margin:0;font-size:.95rem}
.sbox .btn{justify-self:start;font-size:.85rem;padding:.75rem 1rem}
.postlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:18px}
.pcard{display:grid;gap:10px;align-content:start;text-decoration:none;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:18px;padding:12px 12px 18px;transition:border-color .12s,transform .12s}
.pcard:hover{border-color:var(--osh);transform:translateY(-2px)}@media (prefers-reduced-motion:reduce){.pcard{transition:none}.pcard:hover{transform:none}}
.pcard .th{aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--board);position:relative}
.pcard .th img{width:100%;height:100%;object-fit:cover;display:block}
.pcard .th .pill{position:absolute;left:8px;top:8px;font-size:.7rem;padding:.4rem .55rem}
.pcard b{font:800 1.12rem/1.28 var(--display);padding-inline:6px}
.pcard p{margin:0;padding-inline:6px;color:var(--ink-2);font-size:.95rem}
.pcard small{padding-inline:6px;color:var(--mute);font:600 .82rem/1 var(--display);text-transform:uppercase;letter-spacing:.05em}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.chips button{font:800 .82rem/1 var(--display);text-transform:uppercase;letter-spacing:.04em;padding:.62rem .9rem;border-radius:10px;border:2px solid var(--osh);background:#fff;color:var(--deep);cursor:pointer}
.chips button[aria-pressed="true"]{background:var(--osh);color:#fff}
/* masterclass */
.status{font:800 .78rem/1 var(--display);text-transform:uppercase;letter-spacing:.05em;padding:.45rem .65rem;border-radius:8px;justify-self:start;background:var(--wall-2);color:var(--deep)}
.status.soon{background:var(--coral);color:#fff}.status.done{background:var(--line);color:var(--ink-2)}
.steps{counter-reset:s;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:14px;padding:0;margin:0;list-style:none}
.steps li{counter-increment:s;background:var(--card);border:2px solid var(--line);border-radius:16px;padding:18px 18px 18px 64px;position:relative}
.steps li::before{content:counter(s);position:absolute;left:16px;top:16px;width:34px;height:34px;border-radius:10px;background:var(--yellow);color:var(--deep);font:900 1.1rem/34px var(--display);text-align:center}
.steps b{display:block;font:800 1.02rem/1.25 var(--display)}.steps span{color:var(--ink-2);font-size:.95rem}
"""

NAV = [("/quest.html", "Quest", "qlink"), ("/library/", "Library", ""), ("/science-lab/", "Virtual Lab", ""), ("/#videos", "Videos", ""), ("/#chapters", "Chapters", ""), ("/free/", "Free PDFs", ""), ("/countdown/", "Board Countdown", ""),
       ("/blog/", "Blog", ""), ("/masterclass/", "₹49 Masterclass", ""), ("/board-boost/", "Board Boost · live batches", "boostlink")]


def header(active=""):
    links = "".join(
        f'<a href="{h}"' + (f' class="{c}"' if c else "") + (' aria-current="page"' if h == active else "") + f'>{t}</a>'
        for h, t, c in NAV)
    return f"""<header class="bar">
  <div class="wrap">
    <a class="brand" href="/"><img src="/quad_logo.jpg" alt="QUAD Academy logo"><span><b>QUAD Academy</b><small>Your Student Navigator · by OSH</small></span></a>
    <nav aria-label="Site">{links}</nav>
  </div>
</header>"""


FOOTER = """<footer>
  <div class="wrap">
    <div class="family">
      <div class="ent">
        <span class="mark"><img src="/quad_logo.jpg" alt="QUAD Academy logo" loading="lazy"></span>
        <b>QUAD Academy</b>
        <span class="tl">Learn • Grow • Prepare • Build</span>
        <p>Board-exam preparation for Class 10: free revision on YouTube, live batches and mock tests. <a href="https://www.youtube.com/@QuadAcademyOSH">@QuadAcademyOSH</a> · <a href="https://whatsapp.com/channel/0029Vb9DNhtADTOEAMwyH723">WhatsApp channel</a></p>
      </div>
      <span class="amp" aria-hidden="true">&amp;</span>
      <div class="ent r">
        <span class="mark"><img src="/osh_logo.png" alt="OurSchoolHouse logo" loading="lazy"></span>
        <b>OurSchoolHouse</b>
        <span class="tl">Achieve your goals</span>
        <p>India's homeschooling support portal for Classes 1–12, since 2020. <a href="https://ourschoolhouse.in">ourschoolhouse.in</a></p>
      </div>
    </div>
    <p class="fine">We collect only the parent's contact details and the student's name and school, and use them only for QUAD batches. CBSE question papers are © CBSE; solutions and materials © QUAD Academy. Free to use for personal study.</p>
  </div>
</footer>"""


def page(title, description, body, active="", og_url="", og_image="", extra_head="", script=""):
    t, d = html.escape(title), html.escape(description, quote=True)
    og = (f'<meta property="og:type" content="website">\n<meta property="og:title" content="{t}">\n'
          f'<meta property="og:description" content="{d}">\n'
          + (f'<meta property="og:url" content="{og_url}">\n' if og_url else "")
          + (f'<meta property="og:image" content="{og_image}">\n' if og_image else ""))
    return f"""<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{t}</title>
<meta name="description" content="{d}">
{og}<link rel="icon" href="/quad_logo.jpg">
<link rel="alternate" type="application/rss+xml" title="QUAD Academy Blog" href="/blog/feed.xml">
{FONTS}
<style>{CSS}</style>
{extra_head}<link rel="stylesheet" href="/cursor-quad.css?v=6"></head>
<body>
{header(active)}
<main class="wrap">
{body}
</main>
{FOOTER}
{script}<script src="/hits.js" defer></script>
</body>
</html>
"""
