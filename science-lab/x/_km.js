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
place3(p){const h=R(1,9),t=R(0,9),o=R(0,9),v=h*100+t*10+o;return{q:h+' hundreds, '+t+' tens, '+o+' ones<div class="objs">'+rep('🟥',h)+' '+rep('🟦',t)+' '+rep('🟨',o)+'</div><small>🟥 = 100 , 🟦 = 10 , 🟨 = 1</small>',a:v,ch:sh([...new Set([v,h*100+o*10+t,t*100+h*10+o,v+10,v-10].filter(x=>x>0))].slice(0,4)),w:h+'×100 + '+t+'×10 + '+o+' = '+v}},
frac(p){const d=P(p.den||[2,3,4,5,6,8]),n=R(1,d-1);const bar='<div style="display:flex;gap:3px;justify-content:center">'+Array.from({length:d},(_,i)=>'<span style="width:'+Math.floor(240/d)+'px;height:46px;border-radius:8px;border:3px solid #7d6bd6;background:'+(i<n?'#ff8ab8':'#fff')+'"></span>').join('')+'</div>';const a=n+'/'+d;const ch=[a];while(ch.length<4){const x=R(1,d)+'/'+P([d,d,d+1,Math.max(2,d-1)]);if(!ch.includes(x))ch.push(x)}return{q:bar+'What fraction is coloured?',a,ch:sh(ch),w:n+' of '+d+' equal parts is '+a+'.'}},
table(p){const t=P(p.tables||[2,3,4,5,10]),k=R(1,10);return{q:t+' × '+k+' = ?',a:t*k,ch:dis(t*k,t,t*10+4),w:t+' × '+k+' = '+t*k}},
add3(p){const a=R(100,p.max||600),b=R(20,p.max2||350);return{q:a+' + '+b+' = ?',a:a+b,ch:sh([...new Set([a+b,a+b+10,a+b-10,a+b+100])]),w:a+' + '+b+' = '+(a+b)}},
sub3(p){const a=R(300,p.max||900),b=R(20,a-100);return{q:a+' − '+b+' = ?',a:a-b,ch:sh([...new Set([a-b,a-b+10,a-b-10,a-b+100])]),w:a+' − '+b+' = '+(a-b)}},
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
/* FAMILY: parent + young shown together with an arrow, then spot the differences; a table and an album keep everything on screen */
const FCSS=`.kf-frame{border:4px dashed rgba(0,0,0,.28);border-radius:22px;background:#ffffffc8;padding:6px;position:relative;transition:all .3s}.kf-frame.hot{background:#fff;border-style:solid;border-color:#ff4d9d}.kf-frame.done{border:4px solid #2fae6e;background:#fff}
.kf-frame svg.art{border-radius:16px}.kf-ask{background:#fff;border-radius:16px;padding:8px 10px;text-align:center;font-weight:800;font-size:21px;box-shadow:0 3px 0 rgba(0,0,0,.1)}
.kf-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}.kf-btn{font:800 20px Fredoka,system-ui;border:4px solid #fff;border-radius:18px;background:linear-gradient(#fff,#f2ecff);box-shadow:0 5px 0 rgba(0,0,0,.16);padding:4px 4px 6px;cursor:pointer;color:#2b2350;text-align:center}.kf-btn .ic{display:block;height:64px}.kf-btn .ic svg{height:100%!important;width:auto!important;margin:0 auto}.kf-btn.bad{animation:kgshake .4s;background:#ffe3d6}.kf-btn.good{background:#dcfbe6;border-color:#2fae6e}.kf-btn.hint{animation:kgpulse .7s 3}
.kf-tab{width:100%;border-collapse:separate;border-spacing:0 4px;font-size:17px;font-weight:700}.kf-tab th{font-size:16px;font-weight:900;padding:4px 6px;color:#fff;border-radius:10px}.kf-tab td{background:#fff;padding:5px 7px;border-radius:10px;vertical-align:middle;line-height:1.2}.kf-tab td:first-child{font-weight:900;background:#efe9ff;width:23%}.kf-tab tr.new td{animation:kgjump .6s}
.kf-album{display:grid;gap:8px}.kf-card{background:#fff;border-radius:18px;padding:6px 8px;box-shadow:0 4px 0 rgba(0,0,0,.12)}.kf-card h4{margin:2px 0 4px;font-size:19px;text-align:center}.kf-fin{font:800 22px Fredoka,system-ui;border:0;border-radius:99px;padding:10px 26px;color:#fff;background:linear-gradient(#ff7ab8,#e2468f);box-shadow:0 4px 0 #b02a6c;cursor:pointer;margin:6px auto;display:block}`;
function famscene(pr,both,hl){
 const W=420,H=206,a=QLab.art,p=pr.parent,y=pr.young,px=pr.px||130,yx=pr.yx||305,L=[{n:p.n,x:px,y:H-36,s:p.s||1}];
 if(both)L.push({n:y.n,x:yx,y:H-36,s:y.s||1,f:pr.yf});
 let sv=a.scene([{n:'grass',x:W/2,y:H-28,w:W}].concat(L),W,H);
 const tag=(x,t,c)=>'<g><rect x="'+(x-46)+'" y="'+(H-27)+'" width="92" height="22" rx="11" fill="'+c+'" stroke="#fff" stroke-width="2"/><text x="'+x+'" y="'+(H-11)+'" text-anchor="middle" font-family="Fredoka,system-ui" font-weight="800" font-size="15" fill="#fff">'+t+'</text></g>';
 let ex=tag(px,p.name,'#7d6bd6');
 if(both){ex+=tag(yx,y.name,'#e2468f');const mx=(px+yx)/2,lw=Math.max(110,(pr.rel||'has a baby').length*8.6+26);
  ex+='<g><path d="M'+(px+30)+',46 Q'+mx+',8 '+(yx-30)+',46" fill="none" stroke="#e2468f" stroke-width="6" stroke-linecap="round"/><path d="M'+(yx-30)+',46 l-14,-3 l6,-12z" fill="#e2468f" stroke="#e2468f" stroke-width="4" stroke-linejoin="round"/><rect x="'+(mx-lw/2)+'" y="14" width="'+lw+'" height="26" rx="13" fill="#fff" stroke="#e2468f" stroke-width="3"/><text x="'+mx+'" y="33" text-anchor="middle" font-family="Fredoka,system-ui" font-weight="800" font-size="15" fill="#e2468f">'+(pr.rel||'has a baby')+'</text></g>'}
 else ex+='<g><circle cx="'+yx+'" cy="'+(H-92)+'" r="34" fill="#ffffff90" stroke="#7d6bd6" stroke-width="4" stroke-dasharray="8 7"/><text x="'+yx+'" y="'+(H-80)+'" text-anchor="middle" font-family="Fredoka,system-ui" font-weight="900" font-size="40" fill="#7d6bd6">?</text></g>';
 return sv.replace('</svg>',ex+'</svg>')}
function family(api,o){
 const K=QLab.kg,S=K.shell(api,o),chal=S.chal;if(!document.getElementById('kfcss')){const s=document.createElement('style');s.id='kfcss';s.textContent=FCSS;document.head.appendChild(s)}
 let pairs,pi,qi,idx,tries,rows,stage;
 const ART=(n,s)=>QLab.art.svg(n,{bg:false,w:200,h:150,s:s||1.3});
 function start(){pairs=o.pairs;pi=0;idx=0;S.score=0;S.streak=0;S.mist=0;S.total=pairs.reduce((a,p)=>a+1+p.diffs.length,0);S.hud();S.dots(S.total);S.play.innerHTML='<div class="kf-album" data-k="alb"></div><div data-k="cur"></div>';next()}
 function next(){if(pi>=pairs.length)return finish();const p=pairs[pi];qi=0;tries=0;rows=[];stage='drop';
  const cur=S.play.querySelector('[data-k="cur"]');
  cur.innerHTML='<div class="kf-frame" data-drop="fam" data-k="fr">'+famscene(p,false)+'</div><div class="kg-tray"><div class="kg-item kg-big" data-k="yc"><span class="e" style="height:84px;display:block">'+ART(p.young.n,p.young.s?p.young.s*1.1:1.3)+'</span><span class="t">'+p.young.name+'</span></div></div>';
  const yc=cur.querySelector('[data-k="yc"]'),fr=cur.querySelector('[data-k="fr"]');
  const go=()=>{if(S.locked||stage!=='drop')return;join()};S.drag(yc,t=>{if(t)go()},()=>go());fr.onclick=go;
  S.say(p.intro||'Drag the '+p.young.name.toLowerCase()+' next to the '+p.parent.name.toLowerCase()+'!')}
 function join(){const p=pairs[pi],cur=S.play.querySelector('[data-k="cur"]'),fr=cur.querySelector('[data-k="fr"]');stage='ask';S.right(idx++,true,'The '+p.young.name+' and the '+p.parent.name+' are together now. Look at the arrow!');
  fr.innerHTML=famscene(p,true);fr.classList.add('done');cur.querySelector('.kg-tray').remove();
  const q=document.createElement('div');q.innerHTML='<div class="kf-ask" data-k="ask"></div><div class="kf-btns" data-k="btns"></div><table class="kf-tab" data-k="tab"><tr><th style="background:#8d8db0">Look at</th><th style="background:#7d6bd6">'+p.parent.name+'</th><th style="background:#e2468f">'+p.young.name+'</th></tr></table>';
  cur.appendChild(q);setTimeout(ask,900)}
 function ask(){const p=pairs[pi],d=p.diffs[qi],cur=S.play.querySelector('[data-k="cur"]');tries=0;S.locked=false;
  cur.querySelector('[data-k="ask"]').textContent=d.q;
  const bt=cur.querySelector('[data-k="btns"]');bt.innerHTML='';[p.parent,p.young].forEach((a,k)=>{const b=document.createElement('button');b.className='kf-btn';b.dataset.k=k;b.innerHTML='<span class="ic">'+ART(a.n,a.s?a.s*1.1:1.3)+'</span>'+a.name;b.onclick=()=>pick(k,b);bt.appendChild(b)});
  try{cur.scrollIntoView({block:'nearest'})}catch(e){}}
 function pick(k,b){if(S.locked||stage!=='ask')return;const p=pairs[pi],d=p.diffs[qi];
  if(k===d.who){S.locked=true;b.classList.add('good');const tb=S.play.querySelector('[data-k="cur"] [data-k="tab"]'),tr=document.createElement('tr');tr.className='new';tr.innerHTML='<td>'+d.feat+'</td><td>'+d.a+'</td><td>'+d.b+'</td>';tb.appendChild(tr);S.right(idx++,tries===0,d.w||(d.feat+': the '+(d.who?p.young:p.parent).name+'.'));qi++;
   setTimeout(()=>{if(qi>=p.diffs.length){pairDone()}else ask()},1200)}
  else{tries++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),450);S.dot(idx,false);if(tries>=2){const g=S.play.querySelector('.kf-btn[data-k="'+d.who+'"]');g&&g.classList.add('hint');S.wrong('Look at the picture again. The glowing one is right.')}else S.wrong('Not that one. Look at the two pictures and try again!')}}
 function pairDone(){const p=pairs[pi],cur=S.play.querySelector('[data-k="cur"]'),alb=S.play.querySelector('[data-k="alb"]');
  const card=document.createElement('div');card.className='kf-card';card.innerHTML='<h4>'+p.parent.name+' ➜ '+p.young.name+'</h4>'+famscene(p,true)+cur.querySelector('.kf-tab').outerHTML;alb.appendChild(card);cur.innerHTML='';
  S.say('⭐ You compared the '+p.parent.name.toLowerCase()+' and the '+p.young.name.toLowerCase()+'. It stays in your album!','ok');pi++;stage='wait';S.locked=true;setTimeout(()=>{S.locked=false;next()},1400)}
 function finish(){stage='fin';S.play.querySelector('[data-k="cur"]').innerHTML='<button class="kf-fin">⭐ Finish</button>';S.say('🎉 Look at your album. Every family and its differences!');S.play.querySelector('.kf-fin').onclick=()=>S.end()}
 o._restart=start;start();
 api.stage._kg={S,solve:()=>{if(stage==='drop')join();else if(stage==='ask'){const d=pairs[pi].diffs[qi];pick(d.who,S.play.querySelector('.kf-btn[data-k="'+d.who+'"]'))}else if(stage==='fin')S.play.querySelector('.kf-fin').click()},get stage(){return stage},get i(){return idx}};return S}


function stripscene(c,k,hl){
 const W=420,H=178,a=QLab.art,n=c.stages.length,gap=W/n,L=[];let ex='';
 c.stages.forEach((st,i)=>{const x=gap*(i+.5);
  if(i<k)L.push({n:st.n,x:x,y:H-34,s:st.s||.5});
  else ex+='<g><circle cx="'+x+'" cy="'+(H-78)+'" r="26" fill="#ffffff90" stroke="#7d6bd6" stroke-width="4" stroke-dasharray="7 6"/><text x="'+x+'" y="'+(H-68)+'" text-anchor="middle" font-family="Fredoka,system-ui" font-weight="900" font-size="30" fill="#7d6bd6">'+(i+1)+'</text></g>';
  const col=i<k?'#7d6bd6':'#b4acd8';
  ex+='<g><rect x="'+(x-gap/2+5)+'" y="'+(H-27)+'" width="'+(gap-10)+'" height="22" rx="11" fill="'+col+'" stroke="#fff" stroke-width="2"/><text x="'+x+'" y="'+(H-11)+'" text-anchor="middle" font-family="Fredoka,system-ui" font-weight="800" font-size="'+(gap<100?13:15)+'" fill="#fff">'+(i<k?st.name:'Stage '+(i+1))+'</text></g>';
  if(i<k&&i<n-1&&i+1<k){const ax=x+gap/2;ex+='<g><circle cx="'+ax+'" cy="'+(H-86)+'" r="15" fill="#fff" stroke="#e2468f" stroke-width="3.5"/><path d="M'+(ax-7)+','+(H-86)+' h12 m-5,-6 l6,6 l-6,6" fill="none" stroke="#e2468f" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>'}
 });
 const sv=a.scene([{n:'grass',x:W/2,y:H-28,w:W}].concat(L),W,H);
 return sv.replace('</svg>',ex+'</svg>')}
function stages(api,o){
 const K=QLab.kg,S=K.shell(api,o);if(!document.getElementById('kfcss')){const s=document.createElement('style');s.id='kfcss';s.textContent=FCSS;document.head.appendChild(s)}
 let ci,k,qi,idx,tries,stage,order;
 const ART=(n,s)=>QLab.art.svg(n,{bg:false,w:200,h:150,s:s||1});
 const sh=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
 function start(){ci=0;idx=0;S.score=0;S.streak=0;S.mist=0;S.total=o.cycles.reduce((a,c)=>a+c.stages.length+c.stages.length-1,0);S.hud();S.dots(S.total);S.play.innerHTML='<div class="kf-album" data-k="alb"></div><div data-k="cur"></div>';next()}
 const cur=()=>S.play.querySelector('[data-k="cur"]');
 function next(){if(ci>=o.cycles.length)return finish();const c=o.cycles[ci];k=0;qi=0;tries=0;stage='order';order=sh(c.stages.map((_,i)=>i));if(order.join()===c.stages.map((_,i)=>i).join())order.reverse();
  cur().innerHTML='<div class="kf-ask" data-k="ask"></div><div class="kf-frame" data-k="fr"></div><div class="kf-btns" data-k="btns" style="grid-template-columns:'+(c.stages.length>3?'1fr 1fr':'1fr 1fr 1fr')+'"></div><table class="kf-tab" data-k="tab" style="display:none"><tr><th style="background:#8d8db0">Step</th><th style="background:#7d6bd6" colspan="2">What changed?</th></tr></table>';
  draw();S.say(c.intro||'Put the pictures in order. Tap what comes first!')}
 function draw(){const c=o.cycles[ci],q=cur();q.querySelector('[data-k="fr"]').innerHTML=stripscene(c,k);
  q.querySelector('[data-k="ask"]').textContent=k===0?'What comes FIRST in '+c.title+'?':'What comes NEXT?';
  const bt=q.querySelector('[data-k="btns"]');bt.innerHTML='';
  order.filter(i=>i>=k).forEach(i=>{const st=c.stages[i],b=document.createElement('button');b.className='kf-btn';b.dataset.k=i;b.innerHTML='<span class="ic">'+ART(st.n,st.s?st.s*1.8:1.1)+'</span>'+st.name;b.onclick=()=>place(i,b);bt.appendChild(b)})}
 function place(i,b){if(S.locked||stage!=='order')return;const c=o.cycles[ci];
  if(i===k){S.locked=true;b.classList.add('good');S.right(idx++,tries===0,c.stages[i].note||(c.stages[i].name+' is stage '+(k+1)+'.'));k++;tries=0;
   setTimeout(()=>{S.locked=false;if(k>=c.stages.length){stage='ask';cur().querySelector('[data-k="fr"]').innerHTML=stripscene(c,k);cur().querySelector('[data-k="fr"]').classList.add('done');cur().querySelector('[data-k="tab"]').style.display='';qi=0;S.say('The whole life cycle! Now find what changed at each step.');setTimeout(ask,700)}else draw()},900)}
  else{tries++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),450);S.dot(idx,false);if(tries>=2){const g=S.play.querySelector('.kf-btn[data-k="'+k+'"]');g&&g.classList.add('hint');S.wrong('Think: what must come first? The glowing one is next.')}else S.wrong('Not yet. Which picture comes next in the life cycle?')}}
 function ask(){const c=o.cycles[ci],d=c.changes[qi];tries=0;S.locked=false;const q=cur();
  q.querySelector('[data-k="ask"]').textContent=d.q;const bt=q.querySelector('[data-k="btns"]');bt.style.gridTemplateColumns='1fr';bt.innerHTML='';
  sh(d.opts.map((t,j)=>j)).forEach(j=>{const b=document.createElement('button');b.className='kf-btn';b.dataset.k=j;b.style.fontSize='19px';b.style.padding='10px 8px';b.textContent=d.opts[j];b.onclick=()=>pick(j,b);bt.appendChild(b)})}
 function pick(j,b){if(S.locked||stage!=='ask')return;const c=o.cycles[ci],d=c.changes[qi];
  if(j===d.a){S.locked=true;b.classList.add('good');const tb=cur().querySelector('[data-k="tab"]'),tr=document.createElement('tr');tr.className='new';tr.innerHTML='<td>'+c.stages[qi].name+' ➜ '+c.stages[qi+1].name+'</td><td colspan="2">'+d.opts[d.a]+'</td>';tb.appendChild(tr);S.right(idx++,tries===0,d.w||d.opts[d.a]);qi++;
   setTimeout(()=>{if(qi>=c.changes.length)cycleDone();else ask()},1200)}
  else{tries++;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),450);S.dot(idx,false);if(tries>=2){const g=S.play.querySelector('.kf-btn[data-k="'+d.a+'"]');g&&g.classList.add('hint');S.wrong('Look at the two pictures again. The glowing answer is right.')}else S.wrong('Not that one. Look at the two pictures and try again!')}}
 function cycleDone(){const c=o.cycles[ci],q=cur(),alb=S.play.querySelector('[data-k="alb"]');
  const card=document.createElement('div');card.className='kf-card';card.innerHTML='<h4>'+c.title+'</h4>'+stripscene(c,c.stages.length)+q.querySelector('.kf-tab').outerHTML;alb.appendChild(card);q.innerHTML='';
  S.say('⭐ You learned the '+c.title+'. It stays in your album!','ok');ci++;stage='wait';S.locked=true;setTimeout(()=>{S.locked=false;next()},1400)}
 function finish(){stage='fin';cur().innerHTML='<button class="kf-fin">⭐ Finish</button>';S.say('🎉 Look at your album. Every life cycle and what changes!');S.play.querySelector('.kf-fin').onclick=()=>S.end()}
 o._restart=start;start();
 api.stage._kg={S,solve:()=>{const c=o.cycles[ci];if(stage==='order')place(k,S.play.querySelector('.kf-btn[data-k="'+k+'"]'));else if(stage==='ask')pick(c.changes[qi].a,S.play.querySelector('.kf-btn[data-k="'+c.changes[qi].a+'"]'));else if(stage==='fin')S.play.querySelector('.kf-fin').click()},get stage(){return stage},get i(){return idx}};return S}

const E={pick,fill,numline,clock,family,stages};
QLab.km={has:t=>!!E[t],run:(api,o)=>E[o.type](api,o),GEN};
})();
