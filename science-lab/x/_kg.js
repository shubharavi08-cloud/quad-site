/* OSH Kids Game Kit (grades 1-5): colourful drag games with points, streaks, stars. Engines: sort, order, match. */
(function(){
const CSS=`.kg{font-family:Fredoka,"Baloo 2",system-ui,sans-serif;border-radius:20px;padding:10px;min-height:440px;display:flex;flex-direction:column;gap:9px;position:relative;user-select:none;-webkit-user-select:none;overflow:hidden;color:#2b2350}
.kg *{box-sizing:border-box}
.kg-hud{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:space-between}
.kg-chip{background:#fff;border-radius:99px;padding:3px 12px;font-weight:800;font-size:18px;box-shadow:0 3px 0 rgba(0,0,0,.13);white-space:nowrap}
.kg-prog{display:flex;gap:4px;flex-wrap:wrap}.kg-dot{width:13px;height:13px;border-radius:50%;background:#ffffffa0;border:2px solid #fff}.kg-dot.on{background:#2fae6e;border-color:#2fae6e}.kg-dot.bad{background:#ff8a5c;border-color:#ff8a5c}
.kg-msg{background:#fff;border-radius:16px;padding:8px 12px;font-weight:700;font-size:18px;line-height:1.25;min-height:52px;text-align:center;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 0 rgba(0,0,0,.1)}
.kg-msg.ok{background:#dcfbe6}.kg-msg.no{background:#fff0d6}
.kg-play{flex:1;display:flex;flex-direction:column;gap:10px;justify-content:space-around}
.kg-item{touch-action:none;cursor:grab;background:#fff;border:4px solid #fff;border-radius:22px;box-shadow:0 5px 0 rgba(0,0,0,.16);text-align:center;font-weight:800;padding:6px 10px;transition:transform .15s,box-shadow .15s}
.kg-item .e{font-size:58px;line-height:1.05;display:block}.kg-item .t{font-size:19px;display:block}
.kg-item.sel{outline:5px solid #ff4d9d;transform:scale(1.05)}.kg-item.used{opacity:.25;pointer-events:none}
.kg-big{margin:0 auto;min-width:170px;max-width:240px}.kg-big .e{font-size:72px}.kg-big .t{font-size:23px}
.kg-bins{display:grid;gap:8px}.kg-bin{border-radius:20px;border:4px dashed rgba(0,0,0,.28);padding:6px 4px;text-align:center;font-weight:900;font-size:19px;min-height:112px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;transition:transform .12s,background .12s;position:relative;overflow:hidden}
.kg-bin .be{font-size:36px;line-height:1}.kg-bin.hot{transform:scale(1.05);background:#fff!important;border-style:solid}.kg-bin.bad{animation:kgshake .4s}.kg-bin.good{animation:kgjump .5s}.kg-bin.hint{animation:kgpulse .7s 3}
.kg-toks{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;margin-top:auto;min-height:30px}.kg-tok{font-size:24px;line-height:1;display:inline-block}
.kg-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:90px}.kg-tray .kg-item{width:104px}.kg-tray .kg-item .e{font-size:38px}.kg-tray .kg-item .t{font-size:15px}
.kg-tray.sm .kg-item{width:84px;padding:4px}.kg-tray.sm .kg-item .e{font-size:30px}.kg-tray.sm .kg-item .t{font-size:13px}.kg-slots{display:grid;gap:7px}.kg-slot.good .sl{display:none}.kg-slot.good .se{display:none}.kg-slot .fill{flex:1;min-width:0}.kg-slot{background:#ffffffd8;border:4px dashed rgba(0,0,0,.28);border-radius:16px;min-height:62px;display:flex;align-items:center;gap:8px;padding:4px 8px;font-weight:800;font-size:18px;position:relative}
.kg-slot .n{background:#7d6bd6;color:#fff;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:17px;flex:none}.kg-slot .se{font-size:34px;flex:none}.kg-slot .sl{flex:1;line-height:1.15;min-width:0}@media(max-width:540px){.kg-slots[style*='repeat(2'] .kg-slot{padding:3px 5px;font-size:15px;min-height:56px}.kg-slots[style*='repeat(2'] .kg-slot .n{width:24px;height:24px;font-size:14px}.kg-slots[style*='repeat(2'] .kg-slot small{font-size:12px}}.kg-slot .sl small{display:block;font-weight:600;font-size:14px;opacity:.8}
.kg-slot.hot{background:#fff;border-style:solid}.kg-slot.bad{animation:kgshake .4s}.kg-slot.good{background:#dcfbe6;border:4px solid #2fae6e}.kg-slot.hint{animation:kgpulse .7s 3}
.kg-slot .fill{display:flex;align-items:center;gap:6px;background:#fff;border-radius:12px;padding:2px 8px;font-weight:800}.kg-slot .fill .e{font-size:30px}
.kg-ghost{position:fixed;z-index:9999;pointer-events:none;transform:translate(-50%,-50%) scale(1.1) rotate(-4deg);opacity:.95}
.kg-end{position:absolute;inset:0;background:#2b2350d8;display:grid;place-items:center;z-index:20;text-align:center;color:#fff;padding:14px}
.kg-end .box{background:linear-gradient(#fff,#fff1fa);color:#2b2350;border-radius:26px;padding:16px 22px;box-shadow:0 8px 0 #ff9ccf;max-width:340px}
.kg-end h3{margin:0 0 4px;font-size:28px}.kg-end .st{font-size:44px;letter-spacing:4px}.kg-end p{margin:4px 0;font-size:19px;font-weight:700}.kg-end button{font:800 20px Fredoka,system-ui;border:0;border-radius:99px;padding:10px 24px;color:#fff;background:linear-gradient(#ff7ab8,#e2468f);box-shadow:0 4px 0 #b02a6c;cursor:pointer;margin-top:8px}
.kg-pop{position:absolute;left:50%;top:38%;font:900 40px Fredoka,system-ui;color:#ff8a00;text-shadow:0 3px 0 #fff,0 0 12px #ffd27a;pointer-events:none;animation:kgpop 1.1s ease-out forwards;z-index:25}@keyframes kgpop{0%{transform:translate(-50%,10px) scale(.4);opacity:0}25%{transform:translate(-50%,-10px) scale(1.25);opacity:1}100%{transform:translate(-50%,-70px) scale(1);opacity:0}}
.kg-msg span{animation:kgjump .5s}.kg-conf{position:absolute;top:-30px;font-size:26px;pointer-events:none;animation:kgfall 1.6s ease-in forwards;z-index:30}
@keyframes kgshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@keyframes kgjump{0%{transform:scale(1)}40%{transform:scale(1.12) translateY(-6px)}100%{transform:scale(1)}}
@keyframes kgpulse{0%,100%{box-shadow:0 0 0 0 #ff4d9d}50%{box-shadow:0 0 0 9px #ff4d9d66}}
@keyframes kgfall{to{transform:translateY(520px) rotate(360deg);opacity:.2}}
@keyframes kgsink{from{transform:translateY(-40px)}to{transform:translateY(0)}}@keyframes kgbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes kgfly{0%,100%{transform:translate(0,0)}50%{transform:translate(8px,-6px)}}@keyframes kgwalk{0%,100%{transform:translateX(-6px)}50%{transform:translateX(6px)}}
`;
function css(){if(document.getElementById('kgcss'))return;const s=document.createElement('style');s.id='kgcss';s.textContent=CSS;document.head.appendChild(s)}
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const snd=k=>{try{const s=QLab.lab&&QLab.lab.snd;s&&s[k]&&s[k]()}catch(e){}};
const BEST=id=>{try{return +localStorage.getItem('kgbest_'+id)||0}catch(e){return 0}};
const SETBEST=(id,v)=>{try{localStorage.setItem('kgbest_'+id,v)}catch(e){}};
function balanced(items,N,key){const g={};shuf(items).forEach(x=>{(g[x[key]]=g[x[key]]||[]).push(x)});const ks=Object.keys(g),out=[];let i=0;while(out.length<N&&out.length<items.length){const a=g[ks[i%ks.length]];if(a.length)out.push(a.pop());i++}return shuf(out)}

/* shared shell: HUD, message, scoring, end screen, drag */
function shell(api,o){
 css();const chal=!!api.challenge,st=api.stage;st.innerHTML='';
 const root=document.createElement('div');root.className='kg';root.style.background='linear-gradient(160deg,'+(o.theme?o.theme[0]:'#bfe9ff')+','+(o.theme?o.theme[1]:'#e8f9c9')+')';st.appendChild(root);
 root.innerHTML='<div class="kg-hud"><span class="kg-chip" data-k="score">⭐ 0</span><span class="kg-chip" data-k="streak">🔥 0</span><span class="kg-prog" data-k="prog"></span></div><div class="kg-msg" data-k="msg"></div><div class="kg-play" data-k="play"></div>';
 const q=k=>root.querySelector('[data-k="'+k+'"]');
 setTimeout(()=>{try{root.scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}},200);
 const S={root,play:q('play'),chal,score:0,streak:0,best:0,mist:0,total:0,done:0,locked:false,sel:null,
  say(t,c){const m=q('msg');m.className='kg-msg'+(c?' '+c:'');m.innerHTML='<span>'+t+'</span>'},
  hud(){q('score').textContent='⭐ '+S.score;q('streak').textContent='🔥 '+S.streak},
  dots(n){q('prog').innerHTML=Array.from({length:n},(_,i)=>'<i class="kg-dot" data-d="'+i+'"></i>').join('')},
  dot(i,ok){const d=q('prog').querySelector('[data-d="'+i+'"]');if(d)d.className='kg-dot '+(ok?'on':'bad')},
  confetti(){const em=['🎉','⭐','✨','🎈','🌟'];for(let i=0;i<14;i++){const c=document.createElement('span');c.className='kg-conf';c.textContent=em[i%em.length];c.style.left=(Math.random()*92)+'%';c.style.animationDelay=(Math.random()*.4)+'s';root.appendChild(c);setTimeout(()=>c.remove(),2200)}},
  right(idx,first,msg){const pts=first?10:5,bonus=S.streak>=2?5:0;S.streak++;S.score+=pts+bonus;S.hud();snd('ok');
   try{QLab.award&&!chal&&QLab.award('game:'+o.id+':'+pts+':'+idx)}catch(e){}
   {const pp=document.createElement('div');pp.className='kg-pop';pp.textContent='+'+(pts+bonus)+' ⭐';root.appendChild(pp);setTimeout(()=>pp.remove(),1200)}const pr=['Great!','Super!','Wow!','Yes!','Brilliant!','Awesome!','Well done!'];S.say('✅ '+pr[(S.score+idx)%pr.length]+' '+(msg||'')+(bonus?'  🔥 +5 streak bonus!':''),'ok');S.dot(idx,first)},
  wrong(msg){S.streak=0;S.mist++;S.hud();snd('no');S.say('🙂 '+msg,'no');api.nope&&chal&&api.nope(msg)},
  end(){const N=S.total,acc=1-Math.min(1,S.mist/Math.max(1,N)),stars=acc>=.88?3:acc>=.6?2:1;const ok=!chal||S.mist<=2;
   const prev=BEST(o.id);if(S.score>prev)SETBEST(o.id,S.score);S.confetti();
   const e=document.createElement('div');e.className='kg-end';
   e.innerHTML='<div class="box"><h3>'+(chal?(ok?'🏆 Challenge won!':'Almost there!'):'🎉 Great job!')+'</h3><div class="st">'+'⭐'.repeat(stars)+'☆'.repeat(3-stars)+'</div><p>'+S.score+' points</p><p style="font-size:16px">'+(S.score>prev?'🏅 New best score!':'Best: '+Math.max(prev,S.score))+'</p>'+(chal&&!ok?'<p style="font-size:16px">You can make 2 mistakes. Try again!</p>':'')+'<button>'+(chal&&ok?'Done ✔':'Play again ↻')+'</button></div>';
   root.appendChild(e);e.querySelector('button').onclick=()=>{e.remove();if(chal&&ok)return;o._restart()};
   if(chal){if(ok)setTimeout(()=>api.solved&&api.solved(),400)}else{api.award&&api.award('did');api.ready&&api.ready()}},
  /* drag with tap fallback: el is the item element; onDrop(targetEl|null), onTap() */
  drag(el,onDrop,onTap){el.addEventListener('pointerdown',ev=>{if(S.locked||el.classList.contains('used'))return;ev.preventDefault();try{el.setPointerCapture(ev.pointerId)}catch(e){}
    const r=el.getBoundingClientRect(),sx=ev.clientX,sy=ev.clientY;let g=null;
    const mv=e=>{if(!g&&Math.hypot(e.clientX-sx,e.clientY-sy)>7){g=el.cloneNode(true);g.classList.add('kg-ghost');g.style.width=r.width+'px';document.body.appendChild(g);el.style.opacity=.3}
     if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';const t=S.under(e);root.querySelectorAll('.hot').forEach(n=>n.classList.remove('hot'));t&&t.classList.add('hot')}};
    const up=e=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);root.querySelectorAll('.hot').forEach(n=>n.classList.remove('hot'));
     if(g){const t=S.under(e);g.remove();el.style.opacity='';onDrop(t)}else onTap()};
    el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)})},
  under(e){const n=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.closest&&x.closest('[data-drop]')&&root.contains(x));return n?n.closest('[data-drop]'):null}};
 return S}

/* SORT: one big card at a time, drop it in the right bin */
function sort(api,o){
 const S=shell(api,o),chal=S.chal;let list,i,tries;
 const cats=o.cats;
 function start(){const N=chal?Math.min(10,o.items.length):Math.min(8,o.items.length);list=balanced(o.items,N,'c');i=0;tries=0;S.score=0;S.streak=0;S.mist=0;S.total=N;S.hud();S.dots(N);
  S.play.innerHTML='<div data-k="card"></div><div class="kg-bins" style="grid-template-columns:repeat('+cats.length+',1fr)">'+cats.map(c=>'<div class="kg-bin" data-drop="'+c.k+'" style="background:'+(c.col||'#fff')+'"><span class="be">'+c.e+'</span>'+c.t+'<small style="font-weight:600;font-size:13px">'+(c.s||'')+'</small></div>').join('')+'</div>';
  S.play.querySelectorAll('.kg-bin').forEach(b=>b.onclick=()=>{if(S.locked)return;place(b.dataset.drop,b)});
  show();S.say(o.intro||'Drag the picture into the right box!')}
 function show(){const it=list[i];const c=S.play.querySelector('[data-k="card"]');c.innerHTML='<div class="kg-item kg-big"><span class="e">'+it.e+'</span><span class="t">'+it.t+'</span></div>';tries=0;
  S.drag(c.firstChild,t=>{if(t)place(t.dataset.drop,t)},()=>{});}

 function token(b,c,it){let w=b.querySelector('.kg-toks');if(!w){w=document.createElement('div');w.className='kg-toks';b.appendChild(w)}const t=document.createElement('span');t.className='kg-tok';t.textContent=it.e;if(c.anim)t.style.animation=({sink:'kgsink .7s ease-in',float:'kgbob 1.4s infinite',fly:'kgfly 1.2s infinite',walk:'kgwalk 1.2s infinite',swim:'kgbob 1s infinite'})[c.anim]||'';w.appendChild(t)}
 function place(k,b){if(S.locked)return;const it=list[i],c=cats.find(x=>x.k===k);
  if(k===it.c){S.locked=true;b.classList.add('good');setTimeout(()=>b.classList.remove('good'),500);S.right(i,tries===0,it.w);token(b,c,it);i++;setTimeout(()=>{S.locked=false;if(i>=list.length)S.end();else show()},1150)}
  else{tries++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),450);S.dot(i,false);
   if(tries>=2){const rb=S.play.querySelector('[data-drop="'+it.c+'"]');rb&&rb.classList.add('hint');S.wrong((o.hint||'Look again.')+' It goes in “'+cats.find(x=>x.k===it.c).t+'”.')}
   else S.wrong(o.hint||'Not that box. Try again!')}}
 o._restart=start;start();
 api.stage._kg={S,get i(){return i},get cur(){return list[i]},answer:()=>list[i]&&list[i].c,place:k=>place(k,S.play.querySelector('[data-drop="'+k+'"]'))};
 return S}

/* PLACE: order (slots 1..N in sequence) or match (slot j wants item j) */
function placeGame(api,o){
 const S=shell(api,o),chal=S.chal,order=o.type==='order';let items,slots,placed,sel,tries;
 function start(){slots=o.slots;items=o.items.map((it,j)=>Object.assign({j},it));placed=new Array(slots.length).fill(-1);tries=0;S.score=0;S.streak=0;S.mist=0;S.total=slots.length;S.sel=null;S.hud();S.dots(slots.length);
  const cols=o.cols||(slots.length>=6?2:1),sm=slots.length>=6;
  S.play.innerHTML='<div class="kg-slots" style="grid-template-columns:repeat('+cols+',minmax(0,1fr))">'+slots.map((s,j)=>'<div class="kg-slot" data-drop="'+j+'">'+(order?'<span class="n">'+(j+1)+'</span>':'')+(s.e?'<span class="se">'+s.e+'</span>':'')+'<span class="sl">'+s.t+(s.s?'<small>'+s.s+'</small>':'')+'</span></div>').join('')+'</div><div class="kg-tray'+(sm?' sm':'')+'" data-k="tray"></div>';
  const tray=S.play.querySelector('[data-k="tray"]');
  shuf(items).forEach(it=>{const d=document.createElement('div');d.className='kg-item';d.dataset.j=it.j;d.innerHTML='<span class="e">'+(it.e||'')+'</span><span class="t">'+it.t+'</span>';tray.appendChild(d);
   S.drag(d,t=>{if(t)attempt(it.j,+t.dataset.drop,d)},()=>{S.play.querySelectorAll('.kg-item.sel').forEach(n=>n.classList.remove('sel'));if(sel===it.j){sel=null}else{sel=it.j;d.classList.add('sel')}})});
  S.play.querySelectorAll('.kg-slot').forEach(sl=>sl.onclick=()=>{if(sel==null||S.locked)return;const d=tray.querySelector('[data-j="'+sel+'"]');const j=sel;sel=null;attempt(j,+sl.dataset.drop,d)});
  sel=null;S.say(o.intro||(order?'Put the cards in the right order. Drag each card to its number!':'Drag each card to its partner!'))}
 function attempt(j,s,d){if(S.locked||placed[s]!==-1||(d&&d.classList.contains('used')))return;const slot=S.play.querySelector('[data-drop="'+s+'"]'),it=items[j];
  const okk=order?(j===s):(it.s===s);
  if(okk){placed[s]=j;d&&d.classList.add('used');slot.classList.add('good');slot.innerHTML+='<span class="fill"><span class="e">'+(it.e||'')+'</span>'+it.t+'</span>';S.right(placed.filter(x=>x>=0).length-1,tries===0,it.w||slots[s].w);tries=0;S.play.querySelectorAll('.kg-item.sel').forEach(n=>n.classList.remove('sel'));
   if(placed.every(x=>x>=0))setTimeout(()=>S.end(),1000)}
  else{tries++;slot.classList.add('bad');setTimeout(()=>slot.classList.remove('bad'),450);
   if(tries>=3){const rs=S.play.querySelector('[data-drop="'+(order?j:it.s)+'"]');rs&&rs.classList.add('hint');S.wrong('Try the glowing box for “'+it.t+'”.')}
   else S.wrong(order?(o.hint||'Not this place. Think about what comes first.'):(o.hint||'Not a pair. Try another box!'))}}
 o._restart=start;start();
 api.stage._kg={S,place:(j,s)=>attempt(j,s,S.play.querySelector('[data-j="'+j+'"]')),items:()=>items,slots:()=>slots,order};
 return S}


/* converts "art:name" tokens in emoji fields into drawings (works for any kit engine) */
function artWatch(root){if(!root||root._aw||!QLab.art)return;root._aw=1;
 if(!document.getElementById('kawcss')){const c=document.createElement('style');c.id='kawcss';c.textContent='.artic svg{width:100%!important;height:100%!important;display:block}.kg-tok .artic{vertical-align:middle}';document.head.appendChild(c)}
 const sz=el=>el.closest('.kg-big')?150:el.classList.contains('kg-tok')?46:el.closest('.kg-tray')?88:el.closest('.kg-slot')?70:96;
 const fix=()=>{root.querySelectorAll('.e,.se,.be,.kg-tok,.sl,.ic').forEach(el=>{if(el.children.length)return;const t=(el.textContent||'').trim();if(/^art:\w+$/.test(t)&&QLab.art.has(t.slice(4))){el.innerHTML=QLab.art.tok(t,sz(el));el.style.fontSize='0'}})};
 new MutationObserver(fix).observe(root,{childList:true,subtree:true,characterData:true});fix()}
QLab.kg={shell,shuf,run(api,o){try{artWatch(api.stage||document.body)}catch(e){}if(QLab.km&&QLab.km.has(o.type))return QLab.km.run(api,o);return o.type==='sort'?sort(api,o):placeGame(api,o)}};
})();
