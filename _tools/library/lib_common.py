"""Shared parts of the two library pages (World of Wonders + QUAD Academy).
Video cards, Shorts rows, search + language filter, and the play-in-page modal."""
import html, json

LANGS = {'en': 'English', 'kn': 'ಕನ್ನಡ', 'hi': 'हिन्दी', 'ta': 'தமிழ்', 'te': 'తెలుగు', 'ml': 'മലയാളം'}
E = lambda s: html.escape(str(s), quote=True)


def thumb(vid):
    return f"https://i.ytimg.com/vi/{vid}/mqdefault.jpg"


def video_card(v):
    t = E(v['t'])
    attrs = f'data-v="{v["id"]}" data-l="{v["l"]}" data-q="{E(v["t"].lower())}"' + (' data-ne="1"' if v.get('ne') else '')
    cls = 'vc sh' if v['s'] else 'vc'
    return (f'<a class="{cls}" href="https://www.youtube.com/watch?v={v["id"]}" target="_blank" rel="noopener" {attrs}>'
            f'<span class="th"><img loading="lazy" decoding="async" src="{thumb(v["id"])}" alt="" width="320" height="180">'
            f'<i class="pl" aria-hidden="true">▶</i>{"<b class=badge>Short</b>" if v["s"] else ""}</span>'
            f'<span class="vt">{t}</span></a>')


def video_section(key, name, emoji, vids, show=12):
    longs = [v for v in vids if not v['s']]
    shorts = [v for v in vids if v['s']]
    langs = sorted({v['l'] for v in vids}, key=list(LANGS).index)
    out = [f'<section class="vsec" id="v-{key}"><h3><span class="em">{emoji}</span> {E(name)} '
           f'<small>{len(longs)} videos{f" · {len(shorts)} Shorts" if shorts else ""} · {" · ".join(LANGS[l] for l in langs)}</small></h3>']
    if longs:
        out.append(f'<div class="vgrid" data-show="{show}">' + ''.join(video_card(v) for v in longs) + '</div>')
        if len(longs) > show:
            out.append(f'<button class="more" type="button">Show all {len(longs)} videos ▾</button>')
    if shorts:
        out.append('<div class="srow" aria-label="Shorts">' + ''.join(video_card(v) for v in shorts) + '</div>')
    out.append('</section>')
    return '\n'.join(out)


CSS = r"""
.lib-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:16px 0 6px}
.lib-tools input{flex:1 1 260px;min-width:0;font:inherit;font-size:1.05rem;padding:.8rem 1rem;border-radius:14px;border:2px solid var(--lb-line);background:var(--lb-card);color:var(--lb-ink)}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{font:700 .92rem/1 var(--lb-font);padding:.55rem .8rem;border-radius:999px;border:2px solid var(--lb-line);background:var(--lb-card);color:var(--lb-ink);cursor:pointer}
.chip[aria-pressed="true"]{background:var(--lb-accent);color:var(--lb-on-accent);border-color:var(--lb-accent)}
.jump{position:sticky;top:0;z-index:6;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:8px 0;background:var(--lb-bg)}
.jump a{white-space:nowrap;font:700 .9rem/1 var(--lb-font);text-decoration:none;padding:.55rem .85rem;border-radius:12px;background:var(--lb-card);color:var(--lb-ink);border:1px solid var(--lb-line)}
.jump a:hover{background:var(--lb-accent);color:var(--lb-on-accent)}
.vsec{margin:26px 0 8px;scroll-margin-top:64px}
.vsec h3{font:800 1.35rem/1.2 var(--lb-font);margin:0 0 12px;display:flex;flex-wrap:wrap;align-items:baseline;gap:8px}
.vsec h3 small{font:500 .85rem/1.3 var(--lb-body);color:var(--lb-mute)}
.em{font-size:1.4rem}
.vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:14px}
.vgrid:not(.open) .vc:nth-child(n+13){display:none}
.lib-filtering .vgrid .vc:nth-child(n+13){display:flex}
.vc{display:flex;flex-direction:column;gap:8px;text-decoration:none;color:var(--lb-ink);background:var(--lb-card);border:1px solid var(--lb-line);border-radius:14px;padding:8px;min-width:0;transition:transform .12s}
.vc:hover{transform:translateY(-3px)}
.th{position:relative;display:block;border-radius:10px;overflow:hidden;aspect-ratio:16/9;background:#0002}
.th img{width:100%;height:100%;object-fit:cover;display:block}
.pl{position:absolute;inset:auto auto 8px 8px;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#e62117;color:#fff;font-style:normal;font-size:.85rem;box-shadow:0 2px 8px #0006}
.badge{position:absolute;top:8px;right:8px;background:#ff0033;color:#fff;font:700 .7rem/1 var(--lb-body);padding:.3rem .45rem;border-radius:6px}
.vt{font:600 .95rem/1.35 var(--lb-body);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.srow{display:flex;gap:12px;overflow-x:auto;padding:12px 2px 6px;scroll-snap-type:x proximity}
.srow .vc{flex:0 0 150px;scroll-snap-align:start}
.srow .th{aspect-ratio:9/14}
.srow .vt{font-size:.85rem;-webkit-line-clamp:3}
.more{margin:12px 0 0;font:700 .95rem/1 var(--lb-font);padding:.7rem 1rem;border-radius:12px;border:2px solid var(--lb-accent);background:transparent;color:var(--lb-ink);cursor:pointer}
.lib-filtering .more{display:none}
.vc.hide,.vsec.hide,.gsec.hide{display:none!important}
.empty{display:none;padding:24px;text-align:center;color:var(--lb-mute)}
.lib-none .empty{display:block}
.vmodal{position:fixed;inset:0;z-index:50;background:#000c;display:grid;place-items:center;padding:16px}
.vmodal[hidden]{display:none}
.vbox{width:min(960px,100%);background:#000;border-radius:14px;overflow:hidden;box-shadow:0 20px 60px #000a}
.vbox .fr{position:relative;aspect-ratio:16/9}
.vbox.tall .fr{aspect-ratio:9/16;max-height:80vh;margin:auto}
.vbox iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.vbar{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 12px;background:#111;color:#fff}
.vbar a{color:#ffd35a;font-weight:700}
.vbar button{font:700 1rem/1 sans-serif;background:#fff;color:#111;border:0;border-radius:10px;padding:.6rem .9rem;cursor:pointer}
@media (prefers-reduced-motion:reduce){.vc{transition:none}.vc:hover{transform:none}}
"""

JS = r"""
(function(){
var q=document.getElementById('libq'),chips=[].slice.call(document.querySelectorAll('.chip[data-lang]')),lang='all',root=document.body;
function apply(){
  var s=(q&&q.value||'').trim().toLowerCase(),any=false,filt=!!s||lang!=='all';
  root.classList.toggle('lib-filtering',filt);
  document.querySelectorAll('.vc').forEach(function(c){
    var ok=(!s||(c.dataset.q||'').indexOf(s)>-1)&&(lang==='all'||c.dataset.l===lang);
    c.classList.toggle('hide',!ok);
  });
  document.querySelectorAll('.gc').forEach(function(c){
    var ok=!s||(c.dataset.q||'').indexOf(s)>-1; c.classList.toggle('hide',!ok);
  });
  document.querySelectorAll('.vsec,.gsec').forEach(function(sec){
    var vis=sec.querySelector('.vc:not(.hide),.gc:not(.hide)'); sec.classList.toggle('hide',!vis); if(vis) any=true;
  });
  root.classList.toggle('lib-none',!any);
}
if(q) q.addEventListener('input',apply);
chips.forEach(function(c){c.addEventListener('click',function(){lang=c.dataset.lang;chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});apply();});});
document.querySelectorAll('.more').forEach(function(b){var t=b.textContent;b.addEventListener('click',function(){var o=b.previousElementSibling.classList.toggle('open');b.textContent=o?'Show fewer ▴':t;});});
var m=document.getElementById('vmodal'),box=m&&m.querySelector('.vbox'),fr=m&&m.querySelector('.fr'),yt=m&&m.querySelector('.ytlink');
function close(){if(!m)return;m.hidden=true;fr.innerHTML='';}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a.vc');
  if(!a||!m||a.dataset.ne||e.metaKey||e.ctrlKey) return;
  e.preventDefault();
  box.classList.toggle('tall',a.classList.contains('sh'));
  fr.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+a.dataset.v+'?autoplay=1&rel=0" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  yt.href=a.href; m.hidden=false; m.querySelector('button').focus();
});
if(m){m.addEventListener('click',function(e){if(e.target===m)close();});m.querySelector('button').addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}
})();
"""

MODAL = ('<div class="vmodal" id="vmodal" hidden role="dialog" aria-modal="true" aria-label="Video"><div class="vbox">'
         '<div class="fr"></div><div class="vbar"><a class="ytlink" href="#" target="_blank" rel="noopener">Open on YouTube ↗</a>'
         '<button type="button">Close ✕</button></div></div></div>')


def lang_chips(vids):
    present = [l for l in LANGS if any(v['l'] == l for v in vids)]
    return ('<div class="chips" role="group" aria-label="Language"><button class="chip" type="button" data-lang="all" aria-pressed="true">All languages</button>'
            + ''.join(f'<button class="chip" type="button" data-lang="{l}" aria-pressed="false">{LANGS[l]}</button>' for l in present) + '</div>')


def search_box(ph):
    return f'<input id="libq" type="search" placeholder="{E(ph)}" aria-label="Search the library" autocomplete="off">'
