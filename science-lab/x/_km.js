/* OSH Kids Maths Kit (grades 1-5): generated practice rounds with drag answers. Engines: pick, fill, numline, clock. Needs _kg.js */
(function(){
const CSS=`.kg-q{background:#fff;border-radius:20px;padding:10px 12px;text-align:center;font-weight:800;font-size:26px;line-height:1.3;box-shadow:0 4px 0 rgba(0,0,0,.12);min-height:90px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.kg-q .objs{font-size:30px;line-height:1.15;word-break:break-all}.kg-q .grp{display:inline-block;border:3px dashed #7d6bd6;border-radius:14px;padding:2px 8px;margin:3px}.kg-q small{font-size:16px;font-weight:700;opacity:.8}
.kg-ans{margin:0 auto;min-width:130px;min-height:74px;border:4px dashed rgba(0,0,0,.3);border-radius:18px;background:#ffffffd0;display:grid;place-items:center;font-size:40px;font-weight:900;padding:2px 14px}.kg-ans.hot{background:#fff;border-style:solid}.kg-ans.good{background:#dcfbe6;border:4px solid #2fae6e}.kg-ans.bad{animation:kgshake .4s}
.kg-ch{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.kg-ch .kg-item{min-width:84px;padding:8px 14px}.kg-ch .kg-item .e{font-size:38px;display:block}.kg-ch .kg-item .num{font-size:34px;font-weight:900;display:block}.kg-ch .kg-item.hint{animation:kgpulse .7s 3}
.kg-bar{height:26px;border-radius:13px;margin:4px 0;text-align:right;padding-right:8px;font-size:18px;line-height:26px}
.kg-basket{min-height:120px;border:4px dashed rgba(0,0,0,.3);border-radius:20px;background:#ffffffd0;padding:6px;display:flex;flex-wrap:wrap;gap:3px;align-content:flex-start;justify-content:center}.kg-basket.hot{background:#fff;border-style:solid}.kg-basket.bad{animation:kgshake .4s}.kg-basket.good{background:#dcfbe6}
.kg-basket .tk{font-size:32px;line-height:1.05;cursor:pointer;padding:0 1px}.kg-tot{text-align:center;font-weight:900;font-size:24px}
.kg-btns{display:flex;gap:10px;justify-content:center}.kg-btns button{font:800 20px Fredoka,system-ui;border:0;border-radius:99px;padding:8px 20px;color:#fff;background:linear-gradient(#59c98a,#2fae6e);box-shadow:0 4px 0 #1d8250;cursor:pointer}.kg-btns button.alt{background:linear-gradient(#ffb04d,#f08a1c);box-shadow:0 4px 0 #b86412}
.kg-nl{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}.kg-nc{width:46px;height:52px;border-radius:12px;background:#fff;border:3px solid #cfd8ff;display:grid;place-items:center;font-weight:900;font-size:22px;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.12)}.kg-nc.hot{background:#ffe9a8;transform:scale(1.12)}.kg-nc.good{background:#dcfbe6;border-color:#2fae6e}.kg-nc.bad{animation:kgshake .4s}.kg-nc.st{background:#fff3c4}
.kg-clock{touch-action:none;display:block;margin:0 auto;width:min(250px,70vw);height:auto}`;
function css(){if(document.getElementById('kmcss'))return;const s=document.createElement('style');s.id='kmcss';s.textContent=CSS;document.head.appendChild(s)}
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),P=a=>a[R(0,a.length-1)],sh=a=>QLab.kg.shuf(a);
const rep=(e,n)=>Array(n+1).join(e);
function dis(a,min,max,n){const s=new Set([a]);let t=0;while(s.size<(n||4)&&t++<80){let d=a+R(-4,4);if(d<min||d>max||d===a)continue;s.add(d)}let k=min;while(s.size<(n||4)&&k<=max+9){s.add(k++)}return sh([...s].slice(0,n||4))}
const FR=['🍎','🍌','🍇','🍓','🍊','🥭'],TOY=['🧸','🚗','⚽','🪁','🎈','🎲'],ANI=['🐶','🐱','🐰','🐥','🐟','🐢'];
const GEN={
count(p){const e=P(p.em||FR),n=R(p.min||1,p.max||10);return{q:'<div class="objs">'+rep(e,n)+'</div>How many?',a:n,ch:dis(n,0,(p.max||10)+3),w:'There are '+n+'.'}},
add(p){const m=p.max||10,a=R(p.min||0,m),b=R(p.min||0,Math.max(p.min||0,m-a)),e=P(p.em||FR),c=p.cur||'';const o=p.obj?'<div class="objs">'+rep(e,a)+' ➕ '+rep(e,b)+'</div>':'';return{q:o+c+a+' + '+c+b+' = ?',a:c+(a+b),ch:dis(a+b,0,m+4).map(x=>c+x),w:a+' + '+b+' = '+(a+b)}},
sub(p){const m=p.max||10,a=R(Math.min(2,m),m),b=R(0,a),e=P(p.em||FR);const o=p.obj?'<div class="objs">'+rep(e,a)+'</div><small>Take away '+b+'</small>':'';return{q:o+a+' − '+b+' = ?',a:a-b,ch:dis(a-b,0,m+2),w:a+' − '+b+' = '+(a-b)}},
bond(p){const t=p.total||10,a=R(0,t);return{q:'<div class="objs">'+rep('🟡',a)+rep('⚪',t-a)+'</div>'+a+' + ? = '+t,a:t-a,ch:dis(t-a,0,t),w:a+' + '+(t-a)+' = '+t}},
bigger(p){const m=p.max||20,a=R(0,m);let b=R(0,m);if(b===a)b=(a+1)%(m+1);const big=p.dir==='small'?Math.min(a,b):Math.max(a,b);return{q:'Which number is '+(p.dir==='small'?'smaller':'bigger')+'?<div class="objs">'+a+'  or  '+b+'</div>',a:big,ch:sh([a,b]),w:big+' is '+(p.dir==='small'?'smaller':'bigger')+'.'}},
next(p){const m=p.max||20,k=P(['after','before','between']);if(k==='after'){const n=R(0,m-1);return{q:'What comes <b>after</b> '+n+'?',a:n+1,ch:dis(n+1,0,m),w:n+1+' comes after '+n+'.'}}if(k==='before'){const n=R(1,m);return{q:'What comes <b>before</b> '+n+'?',a:n-1,ch:dis(n-1,0,m),w:n-1+' comes before '+n+'.'}}const n=R(1,m-1);return{q:'What comes <b>between</b> '+(n-1<0?0:n-1)+' and '+(n+1)+'?',a:n<1?0:n,ch:dis(n<1?0:n,0,m),w:'Between '+(n-1)+' and '+(n+1)+' is '+n+'.'}},
skip(p){const st=P(p.steps||[2,5,10]),s=R(0,3)*st,a=[0,1,2].map(i=>s+i*st),ans=s+3*st;return{q:'Skip count by '+st+'<div class="objs">'+a.join(', ')+', ?</div>',a:ans,ch:dis(ans,0,ans+2*st).map(x=>x),w:'Add '+st+' each time: '+ans}},
place(p){const t=R(1,p.maxT||9),o=R(0,9);return{q:t+' tens and '+o+' ones<div class="objs">'+rep('🟦',t)+' '+rep('🟨',o)+'</div><small>🟦 = 10 , 🟨 = 1</small>',a:t*10+o,ch:sh([...new Set([t*10+o,o*10+t,t*10,t*10+o+10].filter(x=>x>0))].concat([t*10+o+1]).slice(0,4)),w:t+' tens + '+o+' ones = '+(t*10+o)}},
mul(p){const g=R(2,p.maxg||5),n=R(2,p.maxn||5),e=P(p.em||FR);return{q:g+' groups of '+n+'<div class="objs">'+Array.from({length:g},()=>'<span class="grp">'+rep(e,n)+'</span>').join('')+'</div>',a:g*n,ch:dis(g*n,2,g*n+6),w:g+' × '+n+' = '+(g*n)}},
div(p){const k=R(2,p.maxg||5),each=R(2,p.maxe||5),e=P(p.em||['🍬','🍪','🍎']);return{q:k*each+' '+e+' shared equally among '+k+' friends.<div class="objs">'+rep(e,k*each)+'</div>How many does each get?',a:each,ch:dis(each,1,each+5),w:k*each+' ÷ '+k+' = '+each}},
shape(p){const S=[['⚪','circle'],['🔺','triangle'],['🟥','square'],['⭐','star'],['❤️','heart'],['🔷','diamond']],t=P(S),c=sh(S).slice(0,4);if(!c.includes(t))c[0]=t;return{q:'Find the <b>'+t[1]+'</b>',a:t[0],ch:sh(c.map(x=>x[0])),w:'That is a '+t[1]+'.'}},
solid(p){const O=[['⚽','sphere','a ball'],['🎲','cube','a dice'],['🥫','cylinder','a tin'],['🍦','cone','an ice-cream cone'],['📦','cuboid','a box']],t=P(O),c=sh(O.filter(x=>x!==t)).slice(0,3).map(x=>x[1]).concat(t[1]);return{q:'<div class="objs">'+t[0]+'</div>This looks like '+t[2]+'. Its shape is…',a:t[1],ch:sh(c),w:t[2]+' is a '+t[1]+'.'}},
pattern(p){const E=['🔴','🔵','🟢','🟡','⭐','🌙','🍎','🍌'],L=R(2,p.maxL||3),u=sh(E).slice(0,L),seq=[];for(let i=0;i<L*2+R(1,L-1);i++)seq.push(u[i%L]);const nxt=u[seq.length%L];const ch=sh([...new Set([nxt,...sh(E).filter(x=>x!==nxt).slice(0,3)])]);return{q:'What comes next?<div class="objs">'+seq.join(' ')+' ?</div>',a:nxt,ch,w:'The pattern repeats: '+u.join(' ')}},
coins(p){const V=p.vals||[1,2,5],n=R(2,4),a=Array.from({length:n},()=>P(V)),t=a.reduce((x,y)=>x+y,0);return{q:'<div class="objs">'+a.map(v=>'<span class="grp">₹'+v+'</span>').join(' ')+'</div>How much money in all?',a:'₹'+t,ch:dis(t,1,t+6).map(x=>'₹'+x),w:a.join(' + ')+' = ₹'+t}},
length(p){const w=P(p.words||['longer','shorter','taller']),a=R(2,9);let b=R(2,9);if(b===a)b=a+1;const cols=['#ff7a7a','#6ab4ff'];const big=a>b?0:1,nm=['Red','Blue'];const ans=(w==='shorter')?(a<b?0:1):big;const bar=(l,c)=>'<div class="kg-bar" style="width:'+l*10+'%;background:'+c+'"></div>';return{q:'Which is <b>'+w+'</b>?'+bar(a,cols[0])+bar(b,cols[1]),a:nm[ans],ch:nm,w:nm[ans]+' is '+w+'.'}},
heavy(p){const Pr=[['🐘','🐭'],['🏋️','🎈'],['🚗','🚲'],['🪨','🪶'],['🍉','🍒'],['🐄','🐓']],t=P(Pr),sw=Math.random()<.5,ask=P(['heavier','lighter']);const a=ask==='heavier'?t[0]:t[1];return{q:'Which is <b>'+ask+'</b>?<div class="objs">'+(sw?t[0]+'  or  '+t[1]:t[1]+'  or  '+t[0])+'</div>',a,ch:sh([t[0],t[1]]),w:a+' is '+ask+'.'}},
data(p){const e=sh(FR).slice(0,3),n=e.map(()=>R(1,7)),k=P(['count','most','least']);const tab='<div class="objs" style="font-size:24px;text-align:left">'+e.map((x,i)=>x+' : '+rep('🟦',n[i])).join('<br>')+'</div>';if(k==='count'){const i=R(0,2);return{q:tab+'How many '+e[i]+'?',a:n[i],ch:dis(n[i],0,9),w:e[i]+' has '+n[i]+'.'}}const mx=Math.max(...n),mn=Math.min(...n);if(k==='most'&&n.filter(x=>x===mx).length===1){const i=n.indexOf(mx);return{q:tab+'Which has the <b>most</b>?',a:e[i],ch:e,w:e[i]+' has the most: '+mx+'.'}}if(k==='least'&&n.filter(x=>x===mn).length===1){const i=n.indexOf(mn);return{q:tab+'Which has the <b>least</b>?',a:e[i],ch:e,w:e[i]+' has the least: '+mn+'.'}}const i=R(0,2);return{q:tab+'How many '+e[i]+'?',a:n[i],ch:dis(n[i],0,9),w:e[i]+' has '+n[i]+'.'}},
oddeven(p){const n=R(1,p.max||20);return{q:'Is <b>'+n+'</b> odd or even?<div class="objs">'+rep('🔵',Math.min(n,20))+'</div>',a:n%2?'odd':'even',ch:['odd','even'],w:n+' is '+(n%2?'odd':'even')+'.'}},
facts(p){const f=P(p.facts);const ch=sh(f.ch.slice());return{q:f.q,a:f.a,ch,w:f.w||f.a}}
};
function pick(api,o){
 const K=QLab.kg,S=K.shell(api,o);css();const chal=S.chal;let list,i,tries,cur;
 function start(){const N=chal?10:8;list=[];let g=0;while(list.length<N&&g++<200){const x=GEN[o.gen](o.p||{});if(!list.some(y=>y.q===x.q))list.push(x)}while(list.length<N)list.push(GEN[o.gen](o.p||{}));
  i=0;S.score=0;S.streak=0;S.mist=0;S.total=N;S.hud();S.dots(N);
  S.play.innerHTML='<div class="kg-q" data-k="q"></div><div class="kg-ans" data-drop="ans">?</div><div class="kg-ch" data-k="ch"></div>';show();S.say(o.intro||'Drag the right answer into the box!')}
 function show(){cur=list[i];tries=0;S.locked=false;const q=S.play.querySelector('[data-k="q"]'),a=S.play.querySelector('.kg-ans'),c=S.play.querySelector('[data-k="ch"]');q.innerHTML=cur.q;a.textContent='?';a.className='kg-ans';a.dataset.drop='ans';c.innerHTML='';
  cur.ch.forEach(v=>{const d=document.createElement('div');d.className='kg-item';d.dataset.v=v;const isE=/^[^\w₹]/.test(String(v))&&String(v).length<5;d.innerHTML='<span class="'+(isE?'e':'num')+'">'+v+'</span>';c.appendChild(d);S.drag(d,t=>{if(t)tryAns(v,d)},()=>tryAns(v,d))})}
 function tryAns(v,d){if(S.locked)return;const a=S.play.querySelector('.kg-ans');if(String(v)===String(cur.a)){S.locked=true;a.textContent=v;a.classList.add('good');d.classList.add('used');S.right(i,tries===0,cur.w);i++;setTimeout(()=>{if(i>=list.length)S.end();else show()},1050)}
  else{tries++;a.classList.add('bad');setTimeout(()=>a.classList.remove('bad'),450);S.dot(i,false);d.style.opacity=.35;if(tries>=2){const r=[...S.play.querySelectorAll('.kg-ch .kg-item')].find(x=>x.dataset.v===String(cur.a));r&&r.classList.add('hint');S.wrong('Look at the glowing card.')}else S.wrong(o.hint||'Not quite. Try again!')}}
 o._restart=start;start();
 api.stage._kg={S,ans:()=>String(cur&&cur.a),solve:()=>{const d=[...S.play.querySelectorAll('.kg-ch .kg-item')].find(x=>x.dataset.v===String(cur.a));tryAns(cur.a,d)},get i(){return i}};return S}
function fill(api,o){
 const K=QLab.kg,S=K.shell(api,o);css();const chal=S.chal;let rounds,i,tries,tot,toks;
 function start(){const N=chal?8:6;rounds=[];for(let k=0;k<N;k++){const t=o.targets[(k+R(0,o.targets.length-1))%o.targets.length];rounds.push(t)}rounds=sh(o.targets).concat(sh(o.targets)).slice(0,N);
  i=0;S.score=0;S.streak=0;S.mist=0;S.total=N;S.hud();S.dots(N);
  S.play.innerHTML='<div class="kg-q" data-k="q"></div><div class="kg-basket" data-drop="basket" data-k="bk"></div>'+(o.show?'<div class="kg-tot" data-k="tot"></div>':'')+'<div class="kg-tray" data-k="tray"></div><div class="kg-btns"><button data-k="chk">✔ Check</button><button class="alt" data-k="clr">↺ Clear</button></div>';
  const tray=S.play.querySelector('[data-k="tray"]');o.items.forEach(it=>{const d=document.createElement('div');d.className='kg-item';d.dataset.v=it.v;d.innerHTML='<span class="e">'+it.e+'</span>'+(it.t?'<span class="t">'+it.t+'</span>':'');tray.appendChild(d);S.drag(d,t=>{if(t)add(it)},()=>add(it))});
  S.play.querySelector('[data-k="chk"]').onclick=check;S.play.querySelector('[data-k="clr"]').onclick=()=>{if(!S.locked)clear()};show();S.say(o.intro||'Drag things into the basket. Then press Check!')}
 function clear(){toks=[];tot=0;draw()}
 function draw(){const b=S.play.querySelector('[data-k="bk"]');b.innerHTML='';toks.forEach((x,k)=>{const s=document.createElement('span');s.className='tk';s.textContent=x.e;s.onclick=()=>{if(S.locked)return;tot-=x.v;toks.splice(k,1);draw()};b.appendChild(s)});const t=S.play.querySelector('[data-k="tot"]');if(t)t.textContent=(o.cur||'')+tot+(o.unit?' '+o.unit:'')}
 function show(){const r=rounds[i];tries=0;S.locked=false;S.play.querySelector('[data-k="q"]').innerHTML=r.q;clear()}
 function add(it){if(S.locked)return;toks.push(it);tot+=it.v;draw()}
 function check(){if(S.locked)return;const r=rounds[i],b=S.play.querySelector('[data-k="bk"]');if(tot===r.n){S.locked=true;b.classList.add('good');setTimeout(()=>b.classList.remove('good'),600);S.right(i,tries===0,r.w||('Yes! '+(o.cur||'')+r.n));i++;setTimeout(()=>{if(i>=rounds.length)S.end();else show()},1100)}
  else{tries++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),450);S.dot(i,false);S.wrong(tries>=2?(tot>r.n?'Too many. Take some out.':'Too few. Add more.'):(o.hint||'Count again. Try again!'))}}
 o._restart=start;start();
 api.stage._kg={S,solve:()=>{const r=rounds[i];clear();let need=r.n;[...o.items].sort((a,b)=>b.v-a.v).forEach(it=>{while(need>=it.v){toks.push(it);tot+=it.v;need-=it.v}});draw();check()},get i(){return i}};return S}
function numline(api,o){
 const K=QLab.kg,S=K.shell(api,o);css();const chal=S.chal,M=o.max||10;let list,i,tries,cur;
 function mk(){const k=P(o.modes||['go','add']);if(k==='add'){const s=R(0,M-1),j=R(1,Math.min(o.jump||5,M-s));return{k,s,a:s+j,q:'The frog is on <b>'+s+'</b>. Jump <b>'+j+'</b> steps forward. Where does it land?',w:s+' + '+j+' = '+(s+j)}}if(k==='back'){const s=R(1,M),j=R(1,Math.min(o.jump||5,s));return{k,s,a:s-j,q:'The frog is on <b>'+s+'</b>. Jump <b>'+j+'</b> steps back. Where does it land?',w:s+' − '+j+' = '+(s-j)}}const a=R(0,M);return{k:'go',s:0,a,q:'Drag the frog to <b>'+a+'</b>.',w:'That is '+a+'.'}}
 function start(){const N=chal?10:8;list=[];while(list.length<N){const x=mk();if(!list.some(y=>y.q===x.q))list.push(x)}i=0;S.score=0;S.streak=0;S.mist=0;S.total=N;S.hud();S.dots(N);
  S.play.innerHTML='<div class="kg-q" data-k="q"></div><div class="kg-nl" data-k="nl"></div><div class="kg-tray"><div class="kg-item" data-k="frog"><span class="e">🐸</span><span class="t">Frog</span></div></div>';
  const nl=S.play.querySelector('[data-k="nl"]');for(let n=0;n<=M;n++){const c=document.createElement('div');c.className='kg-nc';c.dataset.drop=n;c.dataset.n=n;c.textContent=n;c.onclick=()=>go(n,c);nl.appendChild(c)}
  const fr=S.play.querySelector('[data-k="frog"]');S.drag(fr,t=>{if(t)go(+t.dataset.n,t)},()=>{});show();S.say(o.intro||'Drag the frog to the right number!')}
 function show(){cur=list[i];tries=0;S.locked=false;S.play.querySelector('[data-k="q"]').innerHTML=cur.q;S.play.querySelectorAll('.kg-nc').forEach(c=>{c.className='kg-nc'+(+c.dataset.n===cur.s&&cur.k!=='go'?' st':'')})}
 function go(n,c){if(S.locked)return;if(n===cur.a){S.locked=true;c.classList.add('good');S.right(i,tries===0,cur.w);i++;setTimeout(()=>{if(i>=list.length)S.end();else show()},1050)}else{tries++;c.classList.add('bad');setTimeout(()=>c.classList.remove('bad'),450);S.dot(i,false);if(tries>=2){const r=S.play.querySelector('.kg-nc[data-n="'+cur.a+'"]');r&&r.classList.add('hot');S.wrong('Look at the glowing number.')}else S.wrong('Count the jumps again.')}}
 o._restart=start;start();
 api.stage._kg={S,solve:()=>go(cur.a,S.play.querySelector('.kg-nc[data-n="'+cur.a+'"]')),get i(){return i}};return S}
function clock(api,o){
 const K=QLab.kg,S=K.shell(api,o);css();const chal=S.chal;let list,i,tries,cur,hang,mang;
 const NS='http://www.w3.org/2000/svg';
 function mk(){const mode=o.mode||'hour';const h=R(1,12);if(mode==='hour')return{h,m:0,mode,q:'Set the clock to <b>'+h+' o’clock</b>. Drag the short hand!',w:h+' o’clock: the short hand points to '+h+'.'};if(mode==='half')return{h,m:30,mode:'min',q:'Make it <b>half past '+h+'</b>. Drag the long hand!',w:'Half past '+h+': the long hand points to 6.'};const m=P(o.mins||[0,15,30,45]);return{h,m,mode:'min',q:'Make the time <b>'+h+':'+(m<10?'0':'')+m+'</b>. Drag the long hand!',w:h+':'+(m<10?'0':'')+m}}
 function start(){const N=chal?8:6;list=[];while(list.length<N){const x=mk();if(!list.some(y=>y.q===x.q))list.push(x)}i=0;S.score=0;S.streak=0;S.mist=0;S.total=N;S.hud();S.dots(N);
  S.play.innerHTML='<div class="kg-q" data-k="q"></div><svg class="kg-clock" viewBox="0 0 240 240" data-k="svg"></svg>';show();S.say(o.intro||'Move the hand with your finger!')}
 function draw(){const svg=S.play.querySelector('[data-k="svg"]');let g='<circle cx="120" cy="120" r="112" fill="#fff" stroke="#7d6bd6" stroke-width="8"/>';for(let n=1;n<=12;n++){const a=n*30*Math.PI/180;g+='<text x="'+(120+88*Math.sin(a))+'" y="'+(120-88*Math.cos(a)+8)+'" text-anchor="middle" font-size="24" font-weight="800" fill="#2b2350">'+n+'</text>'}
  const hh=cur.mode==='hour'?hang:(cur.h%12)*30+cur.m*.5,mm=cur.mode==='hour'?0:mang;
  g+='<line x1="120" y1="120" x2="'+(120+52*Math.sin(hh*Math.PI/180))+'" y2="'+(120-52*Math.cos(hh*Math.PI/180))+'" stroke="'+(cur.mode==='hour'?'#e2468f':'#2b2350')+'" stroke-width="10" stroke-linecap="round"/>';
  g+='<line x1="120" y1="120" x2="'+(120+78*Math.sin(mm*Math.PI/180))+'" y2="'+(120-78*Math.cos(mm*Math.PI/180))+'" stroke="'+(cur.mode==='min'?'#e2468f':'#2b2350')+'" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="120" r="8" fill="#2b2350"/>';svg.innerHTML=g}
 function show(){cur=list[i];tries=0;S.locked=false;hang=0;mang=0;S.play.querySelector('[data-k="q"]').innerHTML=cur.q;draw();const svg=S.play.querySelector('[data-k="svg"]');let on=false;
  const ang=e=>{const r=svg.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);return(Math.atan2(x,-y)*180/Math.PI+360)%360};
  svg.onpointerdown=e=>{if(S.locked)return;on=true;try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();mv(e)};svg.onpointermove=e=>{if(on)mv(e)};svg.onpointerup=e=>{if(!on)return;on=false;fin()};svg.onpointercancel=()=>{on=false};
  function mv(e){const a=ang(e);if(cur.mode==='hour')hang=a;else mang=a;draw()}
  function fin(){set(cur.mode==='hour'?Math.round(hang/30)%12:(Math.round(mang/30)%12)*5)}
  cur._set=set;function set(v){if(S.locked)return;if(cur.mode==='hour'){hang=v*30;draw();judge(v===(cur.h%12))}else{mang=(v/5)*30;draw();judge(v===cur.m%60)}}}
 function judge(ok){if(ok){S.locked=true;S.right(i,tries===0,cur.w);i++;setTimeout(()=>{if(i>=list.length)S.end();else show()},1150)}else{tries++;S.dot(i,false);if(tries>=2)S.wrong('The short hand tells the hour. The long hand tells the minutes.');else S.wrong('Not yet. Move the hand and try again!')}}
 o._restart=start;start();
 api.stage._kg={S,solve:()=>cur._set(cur.mode==='hour'?cur.h%12:cur.m%60),get i(){return i}};return S}
const E={pick,fill,numline,clock};
QLab.km={has:t=>!!E[t],run:(api,o)=>E[o.type](api,o),GEN};
})();
