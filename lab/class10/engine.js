/* Class 10 Maths Lab: step by step practice where every step is marked, plus a hands-on board per chapter. */
"use strict";
const M={
 ri:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),
 pk:a=>a[Math.floor(Math.random()*a.length)],
 shuf:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
 gcd:(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a},
 lcm:(a,b)=>a/M.gcd(a,b)*b,
 frac:(n,d)=>{const g=M.gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?M.f(n):M.f(n)+'/'+d},
 f:n=>{n=Math.round(n*100)/100;if(Object.is(n,-0))n=0;return String(n).replace('-','−')},
 sgn:n=>n<0?'− '+M.f(-n):'+ '+M.f(n),
 br:n=>n<0?'('+M.f(n)+')':M.f(n),
 factors:n=>{const out=[];let p=2;while(n>1){while(n%p===0){out.push(p);n/=p}p++}return out},
 pow:n=>{const c={};M.factors(n).forEach(p=>c[p]=(c[p]||0)+1);const S='⁰¹²³⁴⁵⁶⁷⁸⁹';return Object.keys(c).map(p=>p+(c[p]>1?S[c[p]]:'')).join(' × ')},
 /* a pick step: correct answer first, then wrong ones; duplicates removed, order shuffled */
 pick:(q,right,wrong,extra)=>{const o=M.shuf([right].concat([...new Set(wrong)].filter(w=>w!==right)));return Object.assign({q:q,t:'pick',o:o,a:o.indexOf(right)},extra||{})},
 num:(q,a,extra)=>Object.assign({q:q,t:'num',a:a},extra||{})
};
function parseAns(s){s=String(s).replace(/−/g,'-').replace(/\s/g,'');if(!s)return null;
 const m=s.match(/^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/);if(m)return +m[2]?+m[1]/+m[2]:null;
 return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?+s:null}
function isRight(step,v){return step.t==='pick'?v===step.a:(v!==null&&Math.abs(v-step.a)<=(Math.abs(step.a*100-Math.round(step.a*100))<1e-7?1e-6:0.0101))}
function showAns(step){if(step.t==='pick')return step.o[step.a];const a=step.a;if(step.show)return step.show;
 if(Math.abs(a*100-Math.round(a*100))<1e-7)return M.f(a);
 for(let d=2;d<=1000;d++){const n=a*d;if(Math.abs(n-Math.round(n))<1e-7)return M.frac(Math.round(n),d)}return M.f(a)}

/* ---------- drawing helpers ---------- */
const NS='http://www.w3.org/2000/svg';
function E(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function T(p,x,y,s,a){const t=E('text',Object.assign({x:x,y:y,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'#2b2350'},a||{}),p);t.textContent=s;return t}
function svgIn(box,w,h,label){box.innerHTML='';return E('svg',{viewBox:'0 0 '+w+' '+h,class:'bd',role:'img','aria-label':label||'Maths board'},box)}
function dragOn(svg,node,fn){node.style.cursor='grab';node.style.touchAction='none';
 node.addEventListener('pointerdown',ev=>{ev.preventDefault();svg._drag=fn;try{svg.setPointerCapture(ev.pointerId)}catch(e){}});
 if(svg._wired)return;svg._wired=1;svg.style.touchAction='none';
 svg.addEventListener('pointermove',ev=>{if(!svg._drag)return;const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());svg._drag(q.x,q.y)});
 ['pointerup','pointercancel'].forEach(n=>svg.addEventListener(n,()=>{svg._drag=null}))}
function handle(svg,x,y,c,fn){const g=E('g',{},svg);E('circle',{cx:x,cy:y,r:20,fill:'transparent'},g);E('circle',{cx:x,cy:y,r:10,fill:c||'#e8590c',stroke:'#fff','stroke-width':3},g);dragOn(svg,g,fn);return g}
function slider(box,label,min,max,val,fn,fmt){const d=document.createElement('label');d.className='sl';const show=v=>(fmt?fmt(v):M.f(v));
 d.innerHTML='<span>'+label+' <b></b></span><input type="range" min="'+min+'" max="'+max+'" step="1" value="'+val+'">';const b=d.querySelector('b'),i=d.querySelector('input');b.textContent=show(val);
 i.oninput=()=>{b.textContent=show(+i.value);fn(+i.value)};box.appendChild(d);return i}

/* ---------- progress ---------- */
const KEY='quadc10';
const P=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}})();
function savep(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}

/* ---------- step runner ---------- */
function runProblem(box,pr,done){
 let i=0,tries=0,first=0,typed='';
 box.innerHTML='<div class="q"><h3></h3><div class="story"></div><div class="fig"></div></div><ol class="steps"></ol><div class="work"></div>';
 box.querySelector('h3').innerHTML=pr.title;box.querySelector('.story').innerHTML=pr.story||'';
 const fig=box.querySelector('.fig');if(pr.fig){pr.fig(fig)}else fig.remove();
 const list=box.querySelector('.steps'),work=box.querySelector('.work');
 function finishStep(step,shown){const li=document.createElement('li');li.className=shown?'seen':'ok';
  li.innerHTML='<i>'+(shown?'👀':'✓')+'</i><span>'+step.q+' <b>'+showAns(step)+'</b>'+(step.w?'<small>'+step.w+'</small>':'')+'</span>';list.appendChild(li)}
 function next(){i++;tries=0;typed='';if(i<pr.steps.length)return draw();
  work.innerHTML='<div class="done"><b>Solved!</b> You got '+first+' of '+pr.steps.length+' steps right first time.<button type="button" class="go">Next question →</button></div>';
  done(first,pr.steps.length);work.querySelector('.go').onclick=()=>work.dispatchEvent(new CustomEvent('more',{bubbles:true}));work.querySelector('.go').scrollIntoView({block:'nearest'})}
 function draw(){const s=pr.steps[i];
  work.innerHTML='<div class="now"><div class="sn">Step '+(i+1)+' of '+pr.steps.length+'</div><div class="ask">'+s.q+'</div><div class="in"></div><div class="fb" role="status"></div></div>';
  const inb=work.querySelector('.in'),fb=work.querySelector('.fb');
  function mark(v,btn){
   if(isRight(s,v)){if(!tries)first++;finishStep(s,false);return next()}
   tries++;if(btn)btn.classList.add('no');
   const slip=(s.s||[]).find(x=>s.t==='pick'?s.o[v]===x[0]:(v!==null&&Math.abs(v-x[0])<1e-6));
   fb.className='fb bad';fb.innerHTML=(v===null?'Type a number like 12, −3, 2.5 or 3/4.':'<b>Not yet.</b> '+(slip?slip[1]:(s.h||'Check the last step and try again.')));
   if(tries>=2&&!fb.querySelector('.show')){const b=document.createElement('button');b.type='button';b.className='show';b.textContent='Show me this step';b.onclick=()=>{finishStep(s,true);next()};fb.appendChild(b)}
  }
  if(s.t==='pick'){s.o.forEach((o,k)=>{const b=document.createElement('button');b.type='button';b.className='opt';b.innerHTML=o;b.onclick=()=>mark(k,b);inb.appendChild(b)})}
  else{const out=document.createElement('input');out.className='ans';out.setAttribute('inputmode','none');out.setAttribute('aria-label','Your answer');out.placeholder='Your answer';
   out.value=typed;out.oninput=()=>{typed=out.value};out.onkeydown=e=>{if(e.key==='Enter')mark(parseAns(out.value))};
   inb.appendChild(out);const kp=document.createElement('div');kp.className='kp';
   ['7','8','9','⌫','4','5','6','−','1','2','3','/','0','.','Check'].forEach(k=>{const b=document.createElement('button');b.type='button';b.textContent=k;if(k==='Check')b.className='chk';
    b.onclick=()=>{if(k==='Check')return mark(parseAns(out.value));out.value=k==='⌫'?out.value.slice(0,-1):out.value+k;typed=out.value};kp.appendChild(b)});inb.appendChild(kp)}
 }
 draw();
}

/* ---------- pages ---------- */
const CH=[];
function chapter(c){CH.push(c)}
const OLD=[{n:2,title:'Polynomials',img:'poly',href:'../',blurb:'Zero Dragger and Tile Builder experiments.'},{n:3,title:'Pair of Linear Equations',img:'lin',href:'../',blurb:'Lines Lab: make two lines cross, run parallel or match.'}];
const app=()=>document.getElementById('app');
function stars(id){const s=P[id];return s?s.solved+' solved · '+s.stars+' ⭐':'Start'}
function hub(){
 const cards=CH.concat(OLD).sort((a,b)=>a.n-b.n);
 app().innerHTML='<header class="top"><nav><a href="/lab/">Experiments</a><a href="/science-lab/">Science Lab</a><a href="/maths-mela/">Maths Mela</a></nav></header>'+
 '<div class="hero"><img src="img/owl.webp" alt=""><div><h1>Class 10 Maths, <span>all 14 chapters</span></h1><p>Play with the idea, then solve it one step at a time. Every step is checked as you go.</p></div></div>'+
 '<div class="cards">'+cards.map(c=>'<a class="card k'+(c.n%6)+'" href="'+(c.href||'#/c/'+c.id)+'"><img src="img/'+c.img+'.webp" alt=""><em>Chapter '+c.n+'</em><b>'+c.title+'</b><span>'+c.blurb+'</span><i>'+(c.href?'Open experiments':stars(c.id))+'</i></a>').join('')+'</div>'+
 '<footer>OurSchoolHouse Maths Lab · Free. No ads. Your stars are saved only on your own device.</footer>';
}
function open(c){
 app().innerHTML='<header class="top"><a class="back" href="#/">← All chapters</a><span class="score" id="score"></span></header>'+
 '<div class="hero sm k'+(c.n%6)+'"><img src="img/'+c.img+'.webp" alt=""><div><em>Chapter '+c.n+'</em><h1>'+c.title+'</h1></div></div>'+
 (c.video?'<div class="vid"><button type="button">▶ Watch the QUAD lesson first</button></div>':'')+
 '<div class="tabs"><button type="button" data-t="play" class="on">1 · Play with it</button><button type="button" data-t="do">2 · Solve step by step</button></div><section id="stage"></section>'+
 '<footer>OurSchoolHouse Maths Lab · Free. No ads. Your stars are saved only on your own device.</footer>';
 const score=()=>{const s=P[c.id]||{solved:0,stars:0};document.getElementById('score').textContent='⭐ '+s.stars+' · '+s.solved+' solved'};score();
 const v=app().querySelector('.vid button');if(v)v.onclick=()=>{v.parentNode.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+c.video+'?rel=0&playsinline=1&autoplay=1" title="QUAD lesson: '+c.title+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="yt" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+c.video+'">Video not playing? Open it on YouTube</a>'};
 const stage=document.getElementById('stage');let n=0;
 function question(){stage.innerHTML='<div class="kinds">'+c.sets.map((s,k)=>'<button type="button" class="'+(k===n%c.sets.length?'on':'')+'" data-k="'+k+'">'+s[0]+'</button>').join('')+'</div><div class="pr"></div>';
  stage.querySelectorAll('.kinds button').forEach(b=>b.onclick=()=>{n=+b.dataset.k;question()});
  runProblem(stage.querySelector('.pr'),c.sets[n%c.sets.length][1](),(first,all)=>{const s=P[c.id]=P[c.id]||{solved:0,stars:0};s.solved++;s.stars+=first===all?3:(first>=all/2?2:1);savep();score()})}
 stage.addEventListener('more',()=>{n++;question();stage.scrollIntoView({block:'start'})});
 function play(){stage.innerHTML='<div class="say"></div><div class="board"></div><div class="ctl"></div><div class="read"></div><button type="button" class="go">Now solve it step by step →</button>';
  c.play({say:stage.querySelector('.say'),board:stage.querySelector('.board'),ctl:stage.querySelector('.ctl'),read:stage.querySelector('.read')});
  stage.querySelector('.go').onclick=()=>tab('do')}
 function tab(t){app().querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));t==='play'?play():question()}
 app().querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
 play();
}
function route(){const m=location.hash.match(/^#\/c\/(\w+)/),c=m&&CH.find(x=>x.id===m[1]);c?open(c):hub();window.scrollTo(0,0)}
addEventListener('hashchange',route);
