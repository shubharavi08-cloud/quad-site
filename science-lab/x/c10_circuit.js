(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A battery with bulbs wired in series or in parallel, with an ammeter'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const ox=P?50:120,oy=P?150:120,cw=P?320:520,ch=P?240:200;
 let n=chal?3:2,mode='series',off=[],seen=new Set();const MAX=4;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gC=E('g',{},sc.gMain);const slot=sc.vessel({x:ox+cw/2,y:oy+ch+30,type:'beaker',w:cw*.9,h:ch+60,level:0,color:'#fff',label:''});slot.g.style.opacity=0;sc.gMain.appendChild(gC);
 const lit=()=>{const o=Array.from({length:n},(_,i)=>off.includes(i));if(mode==='series')return o.some(x=>x)?[]:Array.from({length:n},(_,i)=>1/n);return o.map(x=>x?0:1)};
 function bulb(x,y,b,i){const gg=E('g',{style:'cursor:pointer'},gC);gg.addEventListener('click',()=>sc.toggle(i));
  if(b>0){E('circle',{cx:x,cy:y,r:34*(.6+.4*b),fill:'#fff59d',opacity:.35*b+.15},gg)}
  E('circle',{cx:x,cy:y,r:18,fill:b>0?`rgb(255,${Math.round(235-60*(1-b))},${Math.round(120-80*b)})`:off.includes(i)?'none':'#e9edf3',stroke:off.includes(i)?'#aab':'#555','stroke-width':3,'stroke-dasharray':off.includes(i)?'4 3':''},gg);
  if(!off.includes(i)){E('path',{d:`M${x-7} ${y+6} L${x-4} ${y-4} L${x} ${y+4} L${x+4} ${y-4} L${x+7} ${y+6}`,fill:'none',stroke:b>0?'#e07b00':'#888','stroke-width':2},gg);E('rect',{x:x-9,y:y+16,width:18,height:9,rx:2,fill:'#777'},gg)}
  else T(gg,x,y+5,'✕',{'font-size':16,fill:'#c0281d',class:''});E('rect',{x:x-24,y:y-24,width:48,height:54,fill:'transparent'},gg)}
 function draw(){gC.innerHTML='';const br=lit(),tot=mode==='series'?(br.length?1/n:0):br.reduce((a,b)=>a+b,0);
  const w=(d)=>E('path',{d,fill:'none',stroke:'#1b2a4a','stroke-width':4,'stroke-linejoin':'round'},gC);
  if(mode==='series'){w(`M${ox} ${oy} H${ox+cw} V${oy+ch} H${ox} Z`);for(let i=0;i<n;i++)bulb(ox+cw*(i+1)/(n+1),oy,br.length?br[i]:0,i)}
  else{w(`M${ox} ${oy} H${ox+cw} M${ox} ${oy+ch} H${ox+cw} M${ox} ${oy} V${oy+ch} M${ox+cw} ${oy} V${oy+ch}`);for(let i=0;i<n;i++){const x=ox+cw*(i+1)/(n+1);w(`M${x} ${oy} V${oy+ch}`);E('rect',{x:x-24,y:oy+ch/2-22,width:48,height:46,fill:'#fff6e0'},gC);bulb(x,oy+ch/2,br[i],i)}}
  // battery
  E('rect',{x:ox-14,y:oy+ch/2-22,width:28,height:44,fill:'#fffaf0'},gC);E('rect',{x:ox-14,y:oy+ch/2-22,width:28,height:44,rx:5,fill:'#ffb347',stroke:'#1b2a4a','stroke-width':3},gC);T(gC,ox,oy+ch/2+6,'6V',{'font-size':14,'font-weight':900,class:''});
  // ammeter
  const ax=ox+cw,ay=oy+ch/2;E('circle',{cx:ax,cy:ay,r:24,fill:'#fff',stroke:'#1b2a4a','stroke-width':4},gC);T(gC,ax,ay-2,'A',{'font-size':13,'font-weight':900,class:''});T(gC,ax,ay+14,tot.toFixed(2),{'font-size':12,'font-weight':900,fill:'#4b3fd1',class:''});
  T(gC,P?W/2:ox+cw/2,P?126:oy-14,mode==='series'?'SERIES: one path':'PARALLEL: separate branches',{'font-size':P?14:17,'font-weight':900,fill:'#4b3fd1',class:''});
  api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.className=b.dataset.m===mode?'pri':'');
  const c=api.ctrl.querySelector('#fl');if(c){const t=[['ds','Series: more bulbs → dimmer'],['dp','Parallel: more bulbs → same brightness'],['os','Series: remove one → all out'],['op','Parallel: remove one → others stay']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${seen.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 function flag(k){if(chal||seen.has(k))return;seen.add(k);if(seen.size===4){api.award('did');api.ready();sc.say('Series: one path, one break stops all. Parallel: each bulb on its own branch, like house wiring.','ok')}}
 sc.add=()=>{if(n>=MAX){sc.say('That is enough bulbs for this board.','warn');return}n++;L.snd.pop&&L.snd.pop();draw();if(n>=3||true)flag(mode==='series'?'ds':'dp');sc.say(mode==='series'?'More bulbs in series share the push: all get dimmer. Current drops.':'Each branch gets the full 6 V: brightness unchanged. Total current rises.')};
 sc.rm=()=>{if(n<=1)return;n--;off=off.filter(i=>i<n);draw()};
 sc.toggle=i=>{if(i>=n)return;off.includes(i)?off=off.filter(x=>x!==i):off.push(i);L.snd.pop&&L.snd.pop();draw();if(off.includes(i))flag(mode==='series'?'os':'op');sc.say(off.includes(i)?(mode==='series'?'Circuit broken: every bulb goes out.':'Only that branch is broken: the others stay lit.'):'Bulb screwed back in.')};
 sc.mode=m=>{mode=m;off=[];L.snd.pop&&L.snd.pop();draw();sc.say(m==='series'?'Series: bulbs one after another.':'Parallel: each bulb on its own branch.')};
 sc.check=()=>{if(mode==='parallel'&&n===3)api.solved();else api.nope(mode!=='parallel'?'In series, one failed bulb breaks the only path and all go out. Switch to parallel.':'You need exactly three bulbs. Add or remove.')};
 sc.tool({x:P?60:W*.12,y:P?492:384,label:'Bulb',ly:P?32:34,scale:P?.8:.95,draw:g=>{E('circle',{cx:0,cy:-4,r:15,fill:'#fff59d',stroke:'#555','stroke-width':3},g);E('rect',{x:-8,y:10,width:16,height:9,rx:2,fill:'#777'},g)},use:()=>sc.add()});
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Wire 3 bulbs</b> so that if one burns out the other two stay lit (like home wiring).</p><div class="row"><button data-m="series">Series</button><button data-m="parallel">Parallel</button><button id="rmb">− Bulb</button><button class="pri" id="ck">Test one bulb failing</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag a bulb</b> in to add it. <b>Tap a bulb</b> to unscrew it. Switch wiring below.</p><div class="row"><button data-m="series">Series</button><button data-m="parallel">Parallel</button><button id="rmb">− Bulb</button></div><div id="fl"></div>';
 api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>sc.mode(b.dataset.m));api.ctrl.querySelector('#rmb').onclick=()=>sc.rm();if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();
 draw();sc.say(chal?'Which wiring keeps the others lit?':'Two bulbs in series. Drag another bulb in.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D circuit board with a battery, an ammeter and bulbs you can add by dragging, unscrew by tapping, and wire in series or parallel.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.add=q('add');sc.rm=q('rm');sc.toggle=q('toggle');sc.mode=q('mode');sc.check=q('check');
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Wire 3 bulbs</b> so that if one burns out the other two stay lit (like home wiring).</p><div class="row"><button data-m="series">Series</button><button data-m="parallel">Parallel</button><button id="rmb">− Bulb</button><button class="pri" id="ck">Test one bulb failing</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag a bulb</b> onto the board to add it. <b>Tap a bulb</b> to unscrew it. Switch wiring below.</p><div class="row"><button data-m="series">Series</button><button data-m="parallel">Parallel</button><button id="rmb">− Bulb</button></div><div id="fl"></div>';
 api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>sc.mode(b.dataset.m));api.ctrl.querySelector('#rmb').onclick=()=>sc.rm();if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();
 sc.say('Loading the 3D circuit…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1f8 55%,#d5dcee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.7});
  const MAX=4;let n=chal?3:2,mode='series',off=[];const seen=new Set();
  const HX=P?2.0:3.5,HY=P?1.5:1.25;
  const board=new T.Mesh(new T.BoxGeometry(HX*2+1.6,.2,HY*2+1.6),MAT(0x2f6f5a,.8));board.position.set(0,-.2,-.0);board.rotation.x=0;
  // board is seen from the front: make it a thin panel behind the circuit
  const panel=new T.Mesh(new T.BoxGeometry(HX*2+1.8,HY*2+1.9,.16),MAT(0xdfe7f5,.9));panel.position.set(0,0,-.55);pivot.add(panel);
  const rimP=new T.Mesh(new T.BoxGeometry(HX*2+2.0,HY*2+2.1,.1),MAT(0xb7c3de,.8));rimP.position.set(0,0,-.65);pivot.add(rimP);
  const cir=G();pivot.add(cir);const dots=G();pivot.add(dots);
  const wireM=MAT(0x2b3a5c,.5),copper=MAT(0xc98a3c,.45);
  const seg=(g,a,b,r,m)=>{const d=b.clone().sub(a),len=d.length();if(len<.001)return;const o=new T.Mesh(new T.CylinderGeometry(r,r,len,10),m||wireM);o.position.copy(a.clone().add(b).multiplyScalar(.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());g.add(o);return o};
  const poly=(g,pts,r)=>{for(let i=0;i<pts.length-1;i++)seg(g,pts[i],pts[i+1],r||.07);pts.forEach(p=>{const s=new T.Mesh(new T.SphereGeometry(r||.07,10,8),wireM);s.position.copy(p);g.add(s)})};
  const lit=()=>{const o=Array.from({length:n},(_,i)=>off.includes(i));if(mode==='series')return o.some(x=>x)?[]:Array.from({length:n},()=>1/n);return o.map(x=>x?0:1)};
  const xs=()=>Array.from({length:n},(_,i)=>-HX+2*HX*(i+1)/(n+1));
  let paths=[],bulbs=[],hits=[];
  function bulb(x,y,b,i,isOff){const g=G();g.position.set(x,y,0);cir.add(g);
   const base=new T.Mesh(new T.CylinderGeometry(.24,.28,.34,18),MAT(0x8a8f99,.35));base.position.y=-.38;g.add(base);
   const sock=new T.Mesh(new T.CylinderGeometry(.34,.34,.2,18),MAT(0x3b4256,.7));sock.position.y=-.62;g.add(sock);
   const bg=G();bg.position.y=isOff?.55:0;bg.rotation.z=isOff?.45:0;g.add(bg);
   const glass=new T.Mesh(new T.SphereGeometry(.44,22,16),new T.MeshStandardMaterial({color:b>0?0xffe58a:0xe9edf3,emissive:b>0?0xffc933:0x000000,emissiveIntensity:b>0?.15+1.2*b:0,transparent:true,opacity:b>0?.95:.55,roughness:.12}));glass.position.y=.12;bg.add(glass);
   if(b>0){const halo=new T.Mesh(new T.SphereGeometry(.44+.35*b,16,12),new T.MeshBasicMaterial({color:0xfff09a,transparent:true,opacity:.28*b,depthWrite:false}));halo.position.y=.12;bg.add(halo)}
   const fil=new T.Mesh(new T.TorusGeometry(.1,.018,6,14),new T.MeshStandardMaterial({color:b>0?0xff9a1a:0x777777,emissive:b>0?0xff8a00:0,emissiveIntensity:b>0?1:0}));fil.position.y=.1;bg.add(fil);
   const stem=new T.Mesh(new T.CylinderGeometry(.02,.02,.3,6),MAT(0x777));stem.position.y=-.08;bg.add(stem);
   const hit=new T.Mesh(new T.SphereGeometry(.75,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=0;hit.userData={k:'b',i};g.add(hit);hits.push(hit);bulbs[i]=g;return g}
  function draw(){while(cir.children.length)cir.remove(cir.children[0]);hits=[];bulbs=[];paths=[];
   const br=lit(),X=xs(),tot=mode==='series'?(br.length?1/n:0):br.reduce((a,b)=>a+b,0);
   // battery at left centre, ammeter at right centre
   const bat=G();bat.position.set(-HX,0,0);cir.add(bat);
   const bb=new T.Mesh(new T.CylinderGeometry(.42,.42,1.2,24),MAT(0xf2a93b,.5));bat.add(bb);const bt=new T.Mesh(new T.CylinderGeometry(.18,.18,.2,16),MAT(0xb8bcc6,.3));bt.position.y=.7;bat.add(bt);
   const strip=new T.Mesh(new T.CylinderGeometry(.425,.425,.3,24),MAT(0x2b3a5c,.5));strip.position.y=-.2;bat.add(strip);
   const am=G();am.position.set(HX,0,0);cir.add(am);const ad=new T.Mesh(new T.CylinderGeometry(.62,.62,.28,32),MAT(0xffffff,.4));ad.rotation.x=Math.PI/2;am.add(ad);const ar=new T.Mesh(new T.TorusGeometry(.62,.07,10,36),MAT(0x2b3a5c,.4));am.add(ar);
   const TOP=HY,BOT=-HY,B0=V(-HX,.6,0),B1=V(-HX,-.6,0),A0=V(HX,.62,0),A1=V(HX,-.62,0);
   if(mode==='series'){
    const pts=[B0,V(-HX,TOP,0)];poly(cir,[B0,V(-HX,TOP,0),V(X[0]-.45,TOP,0)]);
    for(let i=0;i<n;i++){bulb(X[i],TOP,br.length?br[i]:0,i,off.includes(i));const nx=i<n-1?X[i+1]-.45:HX;poly(cir,[V(X[i]+.45,TOP,0),V(nx,TOP,0)])}
    poly(cir,[V(HX,TOP,0),A0]);poly(cir,[A1,V(HX,BOT,0),V(-HX,BOT,0),B1]);
    paths.push({pts:[B0,V(-HX,TOP,0),V(HX,TOP,0),A0,A1,V(HX,BOT,0),V(-HX,BOT,0),B1,B0],on:br.length>0,k:1})}
   else{
    poly(cir,[B0,V(-HX,TOP,0),V(HX,TOP,0),A0]);poly(cir,[A1,V(HX,BOT,0),V(-HX,BOT,0),B1]);
    for(let i=0;i<n;i++){const x=X[i];poly(cir,[V(x,TOP,0),V(x,.5,0)]);poly(cir,[V(x,-.8,0),V(x,BOT,0)]);bulb(x,0,br[i],i,off.includes(i));
     paths.push({pts:[B0,V(-HX,TOP,0),V(x,TOP,0),V(x,-.8,0),V(x,BOT,0),V(-HX,BOT,0),B1,B0],on:br[i]>0,k:1,x})}}
   amLab.textContent='A '+tot.toFixed(2);modeLab.textContent=mode==='series'?'SERIES: one path':'PARALLEL: separate branches';
   api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.className=b.dataset.m===mode?'pri':'');
   const c=api.ctrl.querySelector('#fl');if(c){const t=[['ds','Series: more bulbs → dimmer'],['dp','Parallel: more bulbs → same brightness'],['os','Series: remove one → all out'],['op','Parallel: remove one → others stay']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${seen.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}
   w.draggables=[trayHit].concat(hits)}
  // tray bulb (draggable source)
  const tray=G();const TX=P?-1.5:-4.9,TY=P?-3.35:-2.5;tray.position.set(TX,TY,0);pivot.add(tray);
  const tb=new T.Mesh(new T.SphereGeometry(.4,18,14),new T.MeshStandardMaterial({color:0xfff59d,emissive:0xffe066,emissiveIntensity:.25,roughness:.15}));tb.position.y=.12;tray.add(tb);const tbs=new T.Mesh(new T.CylinderGeometry(.22,.26,.3,16),MAT(0x8a8f99,.35));tbs.position.y=-.35;tray.add(tbs);
  const trayHit=new T.Mesh(new T.SphereGeometry(.8,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trayHit.userData={k:'t'};tray.add(trayHit);
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:3px 12px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const amLab=document.createElement('div');amLab.style.cssText=css+'#9fb0e8';w.wrap.appendChild(amLab);
  const modeLab=document.createElement('div');modeLab.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#4b3fd1;pointer-events:none;z-index:6';w.wrap.appendChild(modeLab);
  const bl=document.createElement('div');bl.style.cssText=css+'#e8d9a6';bl.textContent='Bulb';w.wrap.appendChild(bl);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?15.5:14.5,FY=P?-.9:-.35,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  // electrons
  const NE=60,el=[];const em=new T.MeshStandardMaterial({color:0x4b3fd1,emissive:0x4b3fd1,emissiveIntensity:.6});
  for(let i=0;i<NE;i++){const m=new T.Mesh(new T.SphereGeometry(.07,8,6),em);m.visible=false;dots.add(m);el.push({m,u:Math.random()})}
  const place=(pts,u)=>{let tl=0;const ls=[];for(let i=0;i<pts.length-1;i++){const l=pts[i].distanceTo(pts[i+1]);ls.push(l);tl+=l}let d=u*tl;for(let i=0;i<ls.length;i++){if(d<=ls[i])return pts[i].clone().lerp(pts[i+1],d/ls[i]);d-=ls[i]}return pts[pts.length-1].clone()};
  w.loops.push((dt,t)=>{const act=paths.filter(p=>p.on);let k=0;const per=act.length?Math.floor(NE/act.length):0;
   act.forEach(p=>{for(let j=0;j<per&&k<NE;j++,k++){const e=el[k];e.u=(e.u+dt*.16*(mode==='series'?1/Math.max(1,n)+.4:1))%1;e.m.position.copy(place(p.pts,(j/per+e.u)%1));e.m.position.z=.12;e.m.visible=true}});
   for(;k<NE;k++)el[k].m.visible=false;
   const a=w.toScreen(w.local(pivot.localToWorld(V(HX,-1.05,0))));amLab.style.left=a.x+'px';amLab.style.top=a.y+'px';
   const bp=w.toScreen(w.local(pivot.localToWorld(V(TX,TY-.95,0))));bl.style.left=bp.x+'px';bl.style.top=bp.y+'px'});
  // interaction
  let drag=null,gh=null;
  w.onGrab=hit=>{const u=hit&&hit.object&&hit.object.userData;if(!u||!u.k)return false;if(u.k==='t'){L.snd.pop&&L.snd.pop();gh=G();const g0=new T.Mesh(new T.SphereGeometry(.4,16,12),new T.MeshStandardMaterial({color:0xfff59d,emissive:0xffe066,emissiveIntensity:.5}));gh.add(g0);gh.position.copy(tray.position);pivot.add(gh);drag='t';return true}
   if(u.k==='b'){toggle(u.i);return false}return false};
  w.onMove=ray=>{if(drag!=='t'||!gh)return;const p=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!p)return;const lp=pivot.worldToLocal(p.clone());gh.position.set(lp.x,lp.y,.2)};
  w.onDrop=()=>{if(drag!=='t')return;drag=null;const y=gh?gh.position.y:-9,x=gh?gh.position.x:0;if(gh){pivot.remove(gh);gh=null}if(y>-HY-.9&&Math.abs(x)<HX+1)add()};
  function flag(k){if(chal||seen.has(k))return;seen.add(k);if(seen.size===4){api.award('did');api.ready();sc.say('Series: one path, one break stops all. Parallel: each bulb on its own branch, like house wiring.','ok')}}
  function add(){if(n>=MAX){sc.say('That is enough bulbs for this board.','warn');return}n++;L.snd.pop&&L.snd.pop();draw();flag(mode==='series'?'ds':'dp');sc.say(mode==='series'?'More bulbs in series share the push: all get dimmer. Current drops.':'Each branch gets the full 6 V: brightness unchanged. Total current rises.')}
  function toggle(i){if(i>=n)return;off.includes(i)?off=off.filter(x=>x!==i):off.push(i);L.snd.pop&&L.snd.pop();draw();if(off.includes(i))flag(mode==='series'?'os':'op');draw();sc.say(off.includes(i)?(mode==='series'?'Circuit broken: every bulb goes out.':'Only that branch is broken: the others stay lit.'):'Bulb screwed back in.')}
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(tray.position)));w.bulbScreen=i=>w.toScreen(w.local(pivot.localToWorld(bulbs[i].position)));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(0,0,0))));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({n,mode,off,seen:[...seen],tot:amLab.textContent});
  real={add:async()=>add(),rm:async()=>{if(n<=1)return;n--;off=off.filter(i=>i<n);draw()},toggle:async i=>toggle(i),
   mode:async m=>{mode=m;off=[];L.snd.pop&&L.snd.pop();draw();sc.say(m==='series'?'Series: bulbs one after another.':'Parallel: each bulb on its own branch.')},
   check:async()=>{if(mode==='parallel'&&n===3)api.solved();else api.nope(mode!=='parallel'?'In series, one failed bulb breaks the only path and all go out. Switch to parallel.':'You need exactly three bulbs. Add or remove.')}};
  stage._w3=w;draw();sc.say(chal?'Which wiring keeps the others lit?':'Two bulbs in series. Drag another bulb onto the board.');ready()}
};

QLab.register({
id:'c10_circuit',code:'10-P7',title:'Bulbs in series and in parallel',grade:10,subject:'Physics',emoji:'💡',
hook:{title:'Why does one dead bulb in old fairy lights switch off the whole string?',text:'Bulbs can be joined one after another (series) or on separate branches (parallel). Add bulbs, unscrew them, and see what happens in each.'},
prior:'You know a battery, bulb and wire in a loop make a complete circuit.',
guess:{q:'Three bulbs are joined one after another (series). One bulb is unscrewed. The other two…',options:['stay lit','go out','get brighter','flicker'],answer:1,hint:'The current has only one path.',after:'Test series and parallel.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.add(),'A third bulb in series: all dimmer.',1100],[S=>S.toggle(0),'Unscrew one: all go out.',1100],[S=>S.toggle(0),'Screw it back.',700],[S=>S.mode('parallel'),'Now parallel.',900],[S=>S.toggle(0),'Unscrew one: the rest stay lit.',1100]],
why:['<span class="word">Series</span>: one path. Same current through every bulb. Voltage is shared, so more bulbs means dimmer bulbs. One break stops everything.','<span class="word">Parallel</span>: several paths. Each bulb gets the full battery voltage and stays equally bright. Total current is the sum of the branch currents.','Houses are wired in parallel so each appliance works on its own and gets the full 230 V.','Old fairy lights were in series: one dead bulb turned off the whole string.'],
check:[{q:'Bulbs in series. One fails. The others…',options:['stay lit','go out','get brighter','flicker'],answer:1,why:'The circuit is broken; there is one path only.',hint:'One path.'},
 {q:'Why are house appliances connected in parallel?',options:['It is cheaper','Each works independently on full voltage','They use less power','Wires are shorter'],answer:1,why:'Each branch gets full voltage and can be switched alone.',hint:'Switch the fan without turning off the light.'},
 {q:'Adding more identical bulbs in series makes each bulb…',options:['brighter','dimmer','the same','explode'],answer:1,why:'The battery push is shared among more bulbs.',hint:'You saw it.'}],
challenge:{text:'Wire <b>3 bulbs</b> so that if one burns out, the other two stay lit.',win:'Parallel wiring: each bulb has its own branch.'},
real:['Home wiring is parallel.','Festival string lights often have bulbs that bypass a dead one.','Power strips are parallel.'],
words:{Series:'Components one after another on a single path.',Parallel:'Components on separate branches from the same two points.',Current:'The flow of electric charge (A).','Open circuit':'A circuit with a break, so no current flows.'}
});
})();
