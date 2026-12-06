/* OSH Science Lab: 3D glassware + tools shim (same API shape as the 2D sc.vessel / sc.tool) */
(function(){
const Q=QLab;
Q.vt3=function(T,w,sc,cfg){
 Q.vt3.T=T;
 cfg=cfg||{};
 const K=cfg.K||.024,W2=sc.W,P=sc.portrait,pivot=w.pivot,snd=sc.snd||{};
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const ROW=cfg.row==null?Math.round(sc.H*.7):cfg.row;
 const X=x=>(x-W2/2)*K,Z=y=>y>ROW?(y-ROW)*K*1.1:0,HY=y=>Math.max(0,(ROW-y)*K);
 const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r==null?.55:r,metalness:m||0});
 const glassM=(o)=>w.glass(0xe6f4fb,o||.2,{side:2});
 const add=(geo,mat,x,y,z,par)=>{const o=new T.Mesh(geo,mat);o.position.set(x||0,y||0,z||0);(par||pivot).add(o);return o};
 const hitM=()=>new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
 const out={vessels:[],tools:[],K,X,Z,HY};
 const vessels=out.vessels,tools=out.tools;let sel=null,grabbed=null,moved=false,sx=0,sy=0,planePt=null;
 /* bench */
 if(cfg.table!==false){const tw=W2*K+4;
  add(new T.BoxGeometry(tw,.3,P?9:8),M(0xe6b574,.7),0,-.15,P?1.5:1);add(new T.BoxGeometry(tw,.05,P?9:8),M(0xf3cf9a,.8),0,.01,P?1.5:1);
  add(new T.BoxGeometry(tw+2,6,.3),M(0xe6edfb,.9),0,3,-3.4)}
 /* tiny helpers */
 const sphereG=new T.SphereGeometry(1,10,8);
 const ringFx=(par,x,y,z,c)=>{const m=add(new T.TorusGeometry(.2,.03,6,24),new T.MeshBasicMaterial({color:c||'#fff',transparent:true,opacity:.9,depthWrite:false}),x,y,z,par);m.rotation.x=Math.PI/2;w.tween(k=>{m.scale.setScalar(1+k*3);m.material.opacity=.9*(1-k)},600).then(()=>{par.remove(m);m.material.dispose();m.geometry.dispose()})};
 /* ---------- vessel ---------- */
 out.vessel=function(o){
  const type=o.type||'beaker',pw=o.w||(type==='tube'?36:type==='bottle'?84:type==='flask'?130:116),ph=o.h||(type==='tube'?150:type==='bottle'?120:type==='flask'?150:140);
  const hw=pw*K/2,hh=ph*K,nw=type==='flask'?hw*.36:type==='bottle'?pw*.26*K:hw;
  const g=new T.Group();g.position.set(X(o.x),0,Z(o.y));pivot.add(g);
  const R=y=>{
   if(type==='tube'){if(y<hw){const a=Math.acos(Math.max(-1,1-y/hw));return Math.max(.001,hw*Math.sin(a))}return hw}
   if(type==='flask'){const k=y/hh;return k<.52?hw+(nw-hw)*(k/.52):nw}
   if(type==='bottle'){const k=y/hh;return k<.68?hw:k<.9?hw+(nw-hw)*((k-.68)/.22):nw}
   return y<.16?hw*(.85+.15*(y/.16)):hw};
  const prof=(top,s)=>{const pts=[new T.Vector2(.001,0)],n=Math.max(2,Math.ceil(top/hh*16));for(let i=0;i<=n;i++){const y=top*i/n;pts.push(new T.Vector2(Math.max(.002,R(y)*s),y))}return pts};
  add(new T.LatheGeometry(prof(hh,1),36),glassM(.2),0,0,0,g);
  if(type==='bottle')add(new T.CylinderGeometry(nw*1.08,nw*1.08,.34,18),M(o.cap||'#6c4cf0',.5),0,hh+.14,0,g);
  else{const rim=add(new T.TorusGeometry(R(hh),.03,6,28),M(0xb9d3ec,.3),0,hh,0,g);rim.rotation.x=Math.PI/2}
  if(type==='bottle'){add(new T.CylinderGeometry(hw+.01,hw+.01,hh*.3,24,1,true),M(0xffffff,.8),0,hh*.34,0,g)}
  const Ytop=type==='bottle'?hh*.62:hh*.95;
  let level=o.level==null?.6:o.level,cur=level;
  const tint=c=>{const h={};c.getHSL(h);if(h.l>.86){c.setHSL(h.h||.57,Math.max(h.s,.55),.74)}return c};
  const baseC=tint(new T.Color(o.color||'#bfe3ff')),cloudC=new T.Color('#fff');let cloudA=0;
  const lm=new T.MeshPhysicalMaterial({color:baseC,transparent:true,opacity:.7,roughness:.12,clearcoat:.5,depthWrite:false});
  const liq=add(new T.BufferGeometry(),lm,0,0,0,g);
  const paint=()=>{lm.color.copy(baseC).lerp(cloudC,cloudA*.85);lm.opacity=.7+.28*cloudA};
  const rebuild=l=>{const y=Ytop*l;liq.visible=y>.02;if(!liq.visible)return;const old=liq.geometry;liq.geometry=new T.LatheGeometry(prof(y,.93),32);old.dispose()};
  rebuild(cur);paint();
  const sed=add(new T.CylinderGeometry(hw*.8,hw*.8,1,20),M('#d9c9a8',.9),0,.02,0,g);sed.scale.y=.001;
  const glow=add(new T.CylinderGeometry(hw*1.4,hw*1.4,.04,28),new T.MeshBasicMaterial({color:'#ff7a33',transparent:true,opacity:0,depthWrite:false}),0,.03,0,g);
  const hit=add(new T.CylinderGeometry(hw*1.3,hw*1.3,hh*1.2,14),hitM(),0,hh*.55,0,g);
  /* label */
  let lab=null;if(o.label){lab=document.createElement('div');lab.className='d3lab';lab.style.whiteSpace='pre';if(P)lab.style.fontSize='10px';lab.textContent=String(o.label).replace(/\\n/g,'\n');w.lay.appendChild(lab)}
  const bubs=[];let bubUntil=0,bubNext=0,bubGap=40,bubC='#fff';
  const surf=()=>Ytop*cur;
  const Vo={g,type,x:o.x,y:o.y,w:pw,h:ph,hw:pw/2,hh,id:o.id,data:o.data||{},color:o.color||'#bfe3ff',hit,
   get level(){return level},
   setLevel(l,ms){const a=cur;level=Math.max(0,Math.min(1,l));const b=level;return w.tween(k=>{cur=a+(b-a)*k;rebuild(cur)},ms||900)},
   setColor(c,ms){Vo.color=c;const a=baseC.clone(),b=tint(new T.Color(c));return w.tween(k=>{baseC.copy(a).lerp(b,k);paint()},ms||1200)},
   cloud(c,op){cloudC.set(c||'#fff');const a=cloudA,b=op==null?.7:op;return w.tween(k=>{cloudA=a+(b-a)*k;paint()},1400)},
   sediment(c,a){sed.material.color.set(c||'#d9c9a8');const f=a==null?1:a,s0=sed.scale.y;return w.tween(k=>{sed.scale.y=Math.max(.001,(s0+(hh*.1*f-s0)*k));sed.position.y=sed.scale.y/2},1600)},
   bubbles(ms,n,c){if(w.RM)return;bubUntil=performance.now()+(ms||1800);bubGap=Math.max(25,(ms||1800)/(n||40));bubC=c||'#fff';bubNext=0},
   foam(c,ms){const fs=[];for(let i=0;i<12;i++){const m=add(sphereG,new T.MeshBasicMaterial({color:c||'#fff',transparent:true,opacity:.95,depthWrite:false}),(Math.random()-.5)*hw*1.4,Ytop+.05,(Math.random()-.5)*hw*1.4,g);m.scale.setScalar(.05);fs.push([m,.12+Math.random()*.12,Math.random()*.5])}
    w.tween(k=>{fs.forEach(([m,r,d])=>{m.scale.setScalar(.03+r*k);m.position.y=Ytop+.05+k*(.2+d)})},700).then(()=>setTimeout(()=>w.tween(k=>fs.forEach(([m])=>m.material.opacity=.95*(1-k)),900).then(()=>fs.forEach(([m])=>{g.remove(m);m.material.dispose()})),ms||1800))},
   drop(c,cb){const y0=hh+1.8,y1=surf()+.05,m=add(new T.SphereGeometry(.12,10,8),new T.MeshBasicMaterial({color:c||'#fff'}),0,y0,0,g);m.scale.set(.8,1.3,.8);snd.drop&&snd.drop();
    w.tween(k=>{m.position.y=y0+(y1-y0)*k*k},520).then(()=>{g.remove(m);ringFx(g,0,surf()+.04,0,c);cb&&cb()})},
   stream(c,ms){const y0=hh+2.2,y1=surf(),m=add(new T.CylinderGeometry(.07,.07,Math.max(.4,y0-y1),8),new T.MeshBasicMaterial({color:c||'#fff',transparent:true,opacity:.85}),0,(y0+y1)/2,0,g);snd.whoosh&&snd.whoosh();
    w.tween(k=>{m.scale.y=Math.max(.01,k)},300).then(()=>setTimeout(()=>w.tween(k=>{m.material.opacity=.85*(1-k)},300).then(()=>{g.remove(m);m.material.dispose()}),ms||700))},
   glow(c,on){glow.material.color.set(c||'#ff7a33');const a=glow.material.opacity,b=on?.55:0;return w.tween(k=>{glow.material.opacity=a+(b-a)*k},800)},
   shake(){return w.tween(k=>{g.rotation.z=Math.sin(k*Math.PI*4)*.06*(1-k*.5)},360)},
   surfaceY:()=>surf(),
   rect(){const a=w.toScreen(w.local(g.position)),b=w.toScreen(w.local(g.position.clone().add(V(0,hh,0))));const hwp=Math.abs(w.toScreen(w.local(g.position.clone().add(V(hw,0,0)))).x-a.x);return{left:a.x-hwp,right:a.x+hwp,top:b.y,bottom:a.y,width:hwp*2,height:a.y-b.y}}};
  hit.userData={vessel:Vo};
  /* per-frame: bubbles + label */
  w.loops.push((dt)=>{
   const now=performance.now();if(now<bubUntil&&now>=bubNext){bubNext=now+bubGap;const r=.05+Math.random()*.07,m=add(sphereG,new T.MeshBasicMaterial({color:bubC,transparent:true,opacity:.8,depthWrite:false}),(Math.random()-.5)*hw*1.2,.12,(Math.random()-.5)*hw*1.2,g);m.scale.setScalar(r);bubs.push({m,v:1.1+Math.random()*.9})}
   for(let i=bubs.length-1;i>=0;i--){const b=bubs[i];b.m.position.y+=b.v*dt;b.m.position.x+=Math.sin(b.m.position.y*9)*.004;if(b.m.position.y>=surf()||!liq.visible){g.remove(b.m);b.m.material.dispose();bubs.splice(i,1)}}
   if(lab){const p=w.toScreen(w.local(g.position.clone().add(V(0,-.15,hw+.5))));lab.style.left=p.x+'px';lab.style.top=p.y+'px'}});
  vessels.push(Vo);refresh();return Vo};
 /* ---------- tool models ---------- */
 const MODELS={
  dropper(g,c){c=c||'#3b82f6';add(new T.CylinderGeometry(.07,.05,1.0,12),glassM(.5),0,0,0,g);add(new T.CylinderGeometry(.045,.045,.5,10),M(c,.4),0,-.15,0,g);const b=add(sphereG,M('#e24a6b',.6),0,.62,0,g);b.scale.set(.13,.19,.13);add(new T.ConeGeometry(.05,.18,10),M(c,.4),0,-.59,0,g).rotation.z=Math.PI},
  strip(g,c){add(new T.BoxGeometry(.22,1.1,.03),M('#ffffff',.7),0,0,0,g);add(new T.BoxGeometry(.22,.42,.035),M(c||'#e5534b',.7),0,-.34,0,g)},
  bottle(g,c,cap){add(new T.CylinderGeometry(.3,.3,.7,20),w.glass(c||'#d8ecff',.6,{side:2}),0,0,0,g);add(new T.CylinderGeometry(.16,.2,.2,16),M(cap||'#6c4cf0',.5),0,.45,0,g);add(new T.CylinderGeometry(.31,.31,.28,20,1,true),M('#ffffff',.8),0,0,0,g)},
  spoon(g,c){add(new T.CylinderGeometry(.04,.04,1.1,8),M('#b8c2d6',.35,.6),0,.15,0,g);const b=add(sphereG,M('#b8c2d6',.35,.6),0,-.45,0,g);b.scale.set(.28,.09,.2);const p=add(sphereG,M(c||'#e8e0c8',.9),0,-.38,0,g);p.scale.set(.2,.1,.15)},
  magnet(g){const t=add(new T.TorusGeometry(.3,.1,10,20,Math.PI),M('#e24a4a',.4,.3),0,.1,0,g);add(new T.BoxGeometry(.2,.26,.2),M('#dfe6f2',.4,.5),-.3,-.12,0,g);add(new T.BoxGeometry(.2,.26,.2),M('#dfe6f2',.4,.5),.3,-.12,0,g)},
  bulb(g,on){const b=add(sphereG,new T.MeshStandardMaterial({color:on?'#fff3a0':'#f1f4fa',emissive:on?'#ffd24a':'#000',emissiveIntensity:on?1:0,transparent:true,opacity:.85,roughness:.15}),0,.2,0,g);b.scale.setScalar(.34);add(new T.CylinderGeometry(.12,.14,.3,12),M('#9aa8c4',.4,.5),0,-.15,0,g)},
  splint(g){add(new T.CylinderGeometry(.04,.04,1.2,8),M('#caa06b',.8),0,0,0,g);add(sphereG,M('#ff7a33',.6),0,.62,0,g).scale.setScalar(.09);add(new T.ConeGeometry(.08,.26,10),new T.MeshBasicMaterial({color:'#ffb02e'}),0,.8,0,g)},
  thermo(g){add(new T.CylinderGeometry(.07,.07,1.3,12),w.glass('#fff',.55,{side:2}),0,.1,0,g);add(sphereG,M('#e24a4a',.4),0,-.6,0,g).scale.setScalar(.13);add(new T.CylinderGeometry(.03,.03,.9,8),M('#e24a4a',.4),0,-.15,0,g)},
  burner(g){add(new T.CylinderGeometry(.34,.38,.1,16),M('#8a94a6',.5,.4),0,-.5,0,g);add(new T.CylinderGeometry(.08,.08,.8,10),M('#b8c2d6',.4,.5),0,-.1,0,g);add(new T.ConeGeometry(.12,.36,10),new T.MeshBasicMaterial({color:'#ff9f1c'}),0,.45,0,g);add(new T.ConeGeometry(.06,.2,8),new T.MeshBasicMaterial({color:'#ffe27a'}),0,.4,0,g)},
  cell(g){add(new T.CylinderGeometry(.26,.26,.7,16),M('#ffb347',.4),0,0,0,g);add(new T.CylinderGeometry(.1,.1,.1,10),M('#1b2a4a',.4,.5),0,.4,0,g)},
  puck(g,c){add(new T.CylinderGeometry(.42,.42,.22,24),M(c||'#8a5cf0',.5),0,0,0,g)},
  wire(g,c){add(new T.TorusGeometry(.28,.04,8,20),M(c||'#b87333',.35,.6),0,0,0,g)},
  slab(g,c){add(new T.BoxGeometry(.7,.14,.3),M(c||'#a9b4c0',.3,.6),0,0,0,g)}
 };
 out.MODELS=MODELS;
 /* ---------- tool ---------- */
 let tFirst=null;
 out.tool=function(o){
  const g=new T.Group(),inner=new T.Group();g.add(inner);pivot.add(g);
  const home=V(X(o.x),.6*(o.lift||1),Math.max(Math.max(0,...vessels.map(v=>v.g.position.z))+1.8,Math.max(0,...vessels.map(v=>v.g.position.z))+2.5+(o.y-(tFirst==null?(tFirst=o.y):tFirst))*K*1.2));g.position.copy(home);
  let spec=null,html='';const fakeG={set innerHTML(s){html=String(s)},get innerHTML(){return html}};const D=new Proxy({},{get:(t,k)=>(gg,...a)=>{spec=[k,...a]}});
  try{o.draw&&o.draw(fakeG,D)}catch(e){}
  const build=(s)=>{while(inner.children.length){const c=inner.children.pop();c.geometry&&c.geometry.dispose()}
   const sz=o.size||1;inner.scale.setScalar(sz);
   if(o.m3){const a=Array.isArray(o.m3)?o.m3:[o.m3];const f=typeof a[0]==='function'?a[0]:MODELS[a[0]];f&&(typeof a[0]==='function'?a[0](inner,add,T):f(inner,...a.slice(1)));return}
   if(s&&MODELS[s[0]]){MODELS[s[0]](inner,...s.slice(1));return}
   const m=html.match(/fill="(#[0-9a-fA-F]{3,6})"/);MODELS.puck(inner,m?m[1]:'#8a5cf0')};
  build(spec);
  const sh=add(new T.CylinderGeometry(.35,.35,.01,20),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.14}),home.x,.02,home.z);
  let lab=null;if(o.label){lab=document.createElement('div');lab.className='d3lab';lab.textContent=o.label;if(P)lab.style.fontSize='10px';w.lay.appendChild(lab)}
  const hit=add(new T.SphereGeometry(.85*(o.size||1),10,8),hitM(),0,0,0,g);
  const Tl={g,inner,id:o.id,x:o.x,y:o.y,data:o.data||{},home3:home,hit,lab,use:v=>o.use&&o.use(v,Tl),
   redraw(f){html='';spec=null;try{f(fakeG,D)}catch(e){}build(spec)},home(){return[o.x,o.y]},place(){},
   curX(){return Tl.x},curY(){return Tl.y}};
  hit.userData={tool:Tl};
  w.loops.push(()=>{if(lab){const p=w.toScreen(w.local(g.position.clone().add(V(0,-.75*(o.size||1),0))));lab.style.left=p.x+'px';lab.style.top=p.y+'px'}sh.position.x=g.position.x;sh.position.z=g.position.z;sh.position.y=.02;sh.material.opacity=Math.max(.04,.16-Math.max(0,g.position.y-.6)*.05)});
  tools.push(Tl);refresh();return Tl};
 /* ---------- interaction ---------- */
 function refresh(){w.draggables=[...tools.map(t=>t.hit),...vessels.map(v=>v.hit)]}
 const tweenPos=(t,to,ms)=>{const a=t.g.position.clone();return w.tween(k=>t.g.position.lerpVectors(a,to,k),ms)};
 const hover=v=>V(v.g.position.x,v.hh+1.1,v.g.position.z);
 function nearest(t){const p=w.toScreen(w.local(t.g.position));let best=null,bd=1e9;
  vessels.forEach(v=>{const a=w.toScreen(w.local(v.g.position)),b=w.toScreen(w.local(v.g.position.clone().add(V(0,v.hh,0)))),c=w.toScreen(w.local(v.g.position.clone().add(V(v.hw*K*1,0,0))));
   const hwp=Math.abs(c.x-a.x)+4,d=Math.abs(p.x-a.x);if(d<hwp*1.5+26&&p.y<a.y+60&&p.y>b.y-170&&d<bd){bd=d;best=v}});return best}
 async function runUse(t,v){t.busy=true;try{await tweenPos(t,hover(v),260);const r=t.use(v);if(r&&r.then)await r;else await sc.sleep(500)}catch(e){try{console.warn(e)}catch(x){}}await tweenPos(t,t.home3,360);t.busy=false}
 const lift=t=>{t.g.position.y=Math.max(t.g.position.y,.9)};
 out.select=t=>{out.deselect();sel=t;t.inner.scale.multiplyScalar(1.18)};
 out.deselect=()=>{if(sel){sel.inner.scale.multiplyScalar(1/1.18);sel=null}};
 w.onGrab=(hit,e)=>{const u=hit.object.userData;
  if(u.tool){if(u.tool.busy)return false;grabbed=u.tool;moved=false;sx=e.clientX;sy=e.clientY;planePt=pivot.localToWorld(grabbed.g.position.clone());lift(grabbed);return true}
  if(u.vessel&&sel){const t=sel;out.deselect();runUse(t,u.vessel);return false}
  return false};
 w.onMove=(ray,e)=>{if(!grabbed)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>6)moved=true;if(!moved)return;
  const pt=w.planeHit(ray,planePt);if(pt)grabbed.g.position.copy(pivot.worldToLocal(pt.clone()));
  const v=nearest(grabbed);vessels.forEach(x=>x.g.scale.setScalar(x===v?1.05:1))};
 w.onDrop=()=>{const t=grabbed;grabbed=null;if(!t)return;vessels.forEach(x=>x.g.scale.setScalar(1));
  if(!moved){tweenPos(t,t.home3,260);out.select(t);return}
  const v=nearest(t);if(v&&t.use)runUse(t,v);else tweenPos(t,t.home3,260)};
 out.auto=async(ti,vi,cap)=>{const t=tools[ti],v=vessels[vi];if(!t||!v)return;if(cap)sc.say(cap);t.busy=true;await tweenPos(t,hover(v),800);try{await t.use(v)}catch(e){}await tweenPos(t,t.home3,500);t.busy=false;await sc.sleep(500)};
 /* ---------- effects at 2D coords ---------- */
 const at=(x,y)=>V(X(x),HY(y)+.1,Z(y)*0);
 out.at=at;
 out.puff=(x,y,c,n,up)=>{n=n||8;const p0=at(x,y);for(let i=0;i<n;i++){const m=add(sphereG,new T.MeshBasicMaterial({color:c||'#fff',transparent:true,opacity:0,depthWrite:false}),p0.x+(Math.random()-.5)*.4,p0.y,p0.z+(Math.random()-.5)*.3);const r=.15+Math.random()*.2,dx=(Math.random()-.5)*1.2,dh=((up||90)+Math.random()*40)*K,d0=i*.13;
   let t0=null;const f=(dt)=>{if(t0==null)t0=0;t0+=dt;const k=(t0-d0)/1.6;if(k<0)return;const kk=Math.min(1,k);m.position.set(p0.x+dx*kk,p0.y+dh*kk,p0.z);m.scale.setScalar(r*(.4+1.4*kk));m.material.opacity=kk<.3?kk/.3*.55:.55*(1-(kk-.3)/.7);if(kk>=1){pivot.remove(m);m.material.dispose();const j=w.loops.indexOf(f);if(j>=0)w.loops.splice(j,1)}};w.loops.push(f)}};
 out.flash=(x,y,c,r)=>{w.burst(pivot.localToWorld(at(x,y)),c||'#ffc233',14,{s:.07,v:1.8,up:.3,g:-1,life:.7})};
 out.burner=(x,y)=>{const g=new T.Group();g.position.set(X(x),0,Z(y));pivot.add(g);
  add(new T.CylinderGeometry(.95,1.05,.22,24),M('#6b7a99',.5,.4),0,.11,0,g);add(new T.CylinderGeometry(.2,.2,1.9,14),M('#9aa8c4',.4,.5),0,1.1,0,g);add(new T.CylinderGeometry(.26,.26,.26,14),M('#cf4f4f',.5),0,.85,0,g);add(new T.CylinderGeometry(.24,.24,.22,14),M('#6b7a99',.5,.4),0,2.1,0,g);
  const fl=new T.Group();fl.position.y=2.2;g.add(fl);fl.visible=false;
  const o1=add(new T.ConeGeometry(.3,1.5,16),new T.MeshBasicMaterial({color:'#4aa8ff',transparent:true,opacity:.7,depthWrite:false}),0,.75,0,fl),o2=add(new T.ConeGeometry(.2,1.0,14),new T.MeshBasicMaterial({color:'#ffb02e',transparent:true,opacity:.95}),0,.5,0,fl),o3=add(new T.ConeGeometry(.1,.55,12),new T.MeshBasicMaterial({color:'#fff4b0'}),0,.3,0,fl);
  w.loops.push((dt,t)=>{if(fl.visible){const f=1+Math.sin(t*22)*.05+Math.sin(t*37)*.04;fl.scale.set(1,f,1)}});
  const B={g,x,y,top3:V(X(x),3.8,Z(y)),on(c){fl.visible=true;if(c)o1.material.color.set(c);snd.whoosh&&snd.whoosh()},off(){fl.visible=false}};out.burner.last=B;return B};

 /* ---------- temporary props on a vessel ---------- */
 const marks=[];
 out.clearMarks=()=>{marks.splice(0).forEach(m=>{if(m.dom)m.dom.remove();else if(m.parent)m.parent.remove(m)})};
 out.mark=(v,kind,o)=>{o=o||{};const g=new T.Group();v.g.add(g);marks.push(g);
  if(kind==='paper'){g.position.set(0,v.hh*.62,0);g.rotation.z=.08;add(new T.BoxGeometry(.22,1.5,.03),M('#fff',.7),0,0,0,g);add(new T.BoxGeometry(.22,.7,.035),M(o.c||'#e5534b',.7),0,-.4,0,g);w.tween(k=>{g.position.y=v.hh*1.6-k*v.hh*.95},500)}
  else if(kind==='flame'){const big=o.big!==false;g.position.set(0,v.hh+.15,0);const c1=add(new T.ConeGeometry(big?.34:.2,big?1.3:.5,14),new T.MeshBasicMaterial({color:o.c||'#4aa8ff',transparent:true,opacity:.85}),0,big?.65:.25,0,g);add(new T.ConeGeometry(big?.18:.11,big?.8:.3,12),new T.MeshBasicMaterial({color:'#fff4b0'}),0,big?.4:.15,0,g);w.loops.push((function f(dt,t){if(!g.parent){const j=w.loops.indexOf(f);if(j>=0)w.loops.splice(j,1);return}g.scale.y=1+Math.sin(t*24)*.07})); }
  else if(kind==='metal'){g.position.set(0,v.hh*.34,0);g.rotation.z=.12;add(new T.BoxGeometry(.3,.75,.07),M(o.c||'#a9b4c0',.3,.6),0,0,0,g);w.tween(k=>{g.position.y=v.hh*.9-k*v.hh*.56},500)}
  else if(kind==='chip'){g.position.set(v.hw*K*1+.45,v.hh*.95-((o.k||1)-1)*.5,0);add(sphereG,M(o.c||'#fff',.4),0,0,0,g).scale.setScalar(.17)}
  else if(kind==='lather'){g.position.y=v.surfaceY();for(let i=0;i<14;i++){const a=i*2.4,r=Math.sqrt(i/14)*v.hw*K*.8,b=add(sphereG,new T.MeshStandardMaterial({color:'#ffffff',roughness:.3,transparent:true,opacity:.95}),Math.cos(a)*r,.08+(i%3)*.06,Math.sin(a)*r,g);b.scale.setScalar(.2+(i%4)*.04)}}
  else if(kind==='scum'){g.position.y=v.surfaceY();add(new T.CylinderGeometry(v.hw*K*.9,v.hw*K*.9,.08,24),M(o.c||'#b9b2a0',.9),0,.03,0,g)}
  else if(kind==='powder'){g.position.set(0,v.hh+1.4,0);for(let i=0;i<9;i++){const b=add(sphereG,M(o.c||'#ffffff',.9),(Math.random()-.5)*.3,Math.random()*.2,(Math.random()-.5)*.3,g);b.scale.setScalar(.07)}w.tween(k=>{g.position.y=v.hh+1.4-k*(v.hh+1.4-v.surfaceY()-.2)},600)}
  else if(kind==='emoji'){g.dom=null;const d=document.createElement('div');d.textContent=o.t||'';d.style.cssText='position:absolute;transform:translate(-50%,-50%);font-size:40px;pointer-events:none;z-index:7';w.lay.appendChild(d);const m={dom:d};marks.push(m);marks.pop();marks.push(m);g.userData.dom=d;
   const f=()=>{if(!d.isConnected){const j=w.loops.indexOf(f);if(j>=0)w.loops.splice(j,1);return}const p=w.toScreen(w.local(v.g.position.clone().add(V(0,v.hh+.9,0))));d.style.left=p.x+'px';d.style.top=p.y+'px'};w.loops.push(f)}
  return g};
 out.phBar=(Pp)=>{const cols=['#d62828','#e5534b','#f27c3c','#f5a623','#f2d84a','#9ad04f','#3fa34d','#2f9e8f','#2a7fd1','#3b5bdb','#4c3fd1','#5a2fb8','#6a1fa0','#5b1486'],sw=Pp?.74:.92,y=Pp?6.4:4.9;
  cols.forEach((c,i)=>add(new T.BoxGeometry(sw*.96,.5,.12),new T.MeshBasicMaterial({color:c}),(i-6.5)*sw,y,-3.1));
  [0,3,6,9,13].forEach(i=>{const d=document.createElement('div');d.className='d3lab';d.textContent=i+1;w.lay.appendChild(d);w.loops.push(()=>{const p=w.toScreen(w.local(V((i-6.5)*sw,y-.55,-3.1)));d.style.left=p.x+'px';d.style.top=p.y+'px'})});
  const t=document.createElement('div');t.className='d3lab';t.textContent=Pp?'acid ◀ pH ▶ base':'Universal indicator colours: acid ◀ pH ▶ base';w.lay.appendChild(t);w.loops.push(()=>{const p=w.toScreen(w.local(V(0,y+.6,-3.1)));t.style.left=p.x+'px';t.style.top=p.y+'px'})};
 out.w=w;out.loop=fn=>w.loops.push(fn);
 out.group=()=>{const g=new T.Group();pivot.add(g);return g};out.M=M;out.add=add;out.glassM=glassM;
 out.followLabel=(getPos)=>{const d=document.createElement('div');d.className='d3lab';w.lay.appendChild(d);w.loops.push(()=>{const p=w.toScreen(w.local(getPos()));d.style.left=p.x+'px';d.style.top=p.y+'px'});return d};
 out.title=txt=>{const d=document.createElement('div');d.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:800 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis';d.textContent=txt;w.wrap.appendChild(d);return d};
 /* camera + reset button */
 out.frame=(fd,yc)=>{const FD=fd||(P?27:22),Y=yc==null?1.6:yc;pivot.rotation.x=cfg.tilt==null?.22:cfg.tilt;const zc=cfg.zc==null?1.2:cfg.zc,FULL=()=>w.focus(V(0,Y,zc),FD);w.resetView=FULL;FULL();w.focus(V(0,Y,zc),FD,true);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';rb.onclick=FULL;w.wrap.appendChild(rb);return FULL};
 return out};
})();
