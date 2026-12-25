/* QLab.d3: shared real-3D kit (three.js, bundled locally in /vendor). Lazy: only 3D experiments load it.
   world(T,stage,sc,opts) -> camera that glides to a focus, drag-to-turn, particles, labels, tween helpers. */
(function(){
const Q=QLab;
const BASE=(document.currentScript&&document.currentScript.src)||location.href;
let TP=null;
const ok=()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}};
const load=()=>TP||(TP=import(new URL('../vendor/three.min.js',BASE).href));
const css=()=>{if(document.getElementById('d3css'))return;const s=document.createElement('style');s.id='d3css';s.textContent=`
.d3lab{position:absolute;transform:translate(-50%,-50%);background:rgba(255,255,255,.93);border:2px solid #d9ccff;border-radius:11px;padding:1px 8px;font:800 12px/1.25 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;white-space:nowrap;box-shadow:0 2px 0 #d9ccff;transition:background .3s,border-color .3s,color .3s}
.d3lab.done{background:#e6fbee;border-color:#8fe0ac;color:#1f6a3d}
.d3card{position:absolute;display:flex;gap:6px;pointer-events:none;font:800 12px/1.2 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350}
.d3card.row{left:8px;right:8px;bottom:8px;flex-wrap:wrap;justify-content:center}
.d3card.col{right:12px;top:78px;flex-direction:column;width:176px;background:rgba(255,255,255,.88);border:3px solid #e3d8ff;border-radius:18px;padding:8px 10px;box-shadow:0 4px 0 #e3d8ff}
.d3chip{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.92);border:2px solid #e3d8ff;border-radius:999px;padding:2px 9px 2px 3px}
.d3card.col .d3chip{background:none;border:0;padding:1px 0}
.d3card.row .d3chip:not(.now) span{display:none}.d3card.row .d3chip:not(.now){padding:2px}.d3chip b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#efe8ff;color:#5b3fd0;font-size:11px}
.d3chip.now b{background:#ffd34d;color:#5a3a00;box-shadow:0 0 0 3px #fff2b3}
.d3chip.done b{background:#9be8b6;color:#14532d}
.d3btn{position:absolute;left:10px;bottom:10px;pointer-events:auto;border:0;border-radius:999px;background:#fff;color:#5b3fd0;font:800 12px "OSH Fredoka",ui-rounded,system-ui,sans-serif;padding:5px 11px;box-shadow:0 3px 0 #e3d8ff;cursor:pointer}
`;document.head.appendChild(s)};
/* Keep name tags readable: no tag sits on another tag, a panel or a button, and none runs off the stage. */
function tidy(wrap){
 const stage=wrap.closest('.labstage')||wrap,S=stage.getBoundingClientRect();if(!S.width)return;
 const seen=e=>{for(let n=e;n&&n!==stage;n=n.parentElement){const c=getComputedStyle(n);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.15)return false}return true};
 const hit=(a,b)=>a.l<b.r-1&&a.r>b.l+1&&a.t<b.b-1&&a.b>b.t+1;
 const box=r=>({l:r.left,t:r.top,r:r.right,b:r.bottom});
 const panels=[...stage.querySelectorAll('div,button')].filter(e=>{if(e.matches('.d3lab,.d3tidy,.d3btn')||e.querySelector('canvas,.d3lab,.d3tidy,div,button'))return false;
   return e.textContent.trim()&&seen(e)&&getComputedStyle(e.closest('[style*="absolute"],.labsay')||e).position==='absolute'}).concat(
   [...stage.querySelectorAll('div')].filter(e=>!e.matches('.d3lab,.d3tidy')&&!e.querySelector('canvas,.d3lab,.d3tidy')&&getComputedStyle(e).position==='absolute'&&e.textContent.trim()&&seen(e)))
   .map(e=>box(e.getBoundingClientRect())).filter(r=>r.r-r.l>8&&r.b-r.t>8&&r.b-r.t<S.height*.6);
 const fixed=panels.slice();
 stage.querySelectorAll('svg rect').forEach(c=>{const r=c.getBoundingClientRect();if(r.width>90&&r.height>40&&r.height<S.height*.5&&seen(c))fixed.push(box(r))});
 const labs=[...stage.querySelectorAll('.d3lab,.d3tidy')].filter(seen);
 stage.querySelectorAll('button.d3btn').forEach(btn=>{if(!seen(btn))return;
   let r=box(btn.getBoundingClientRect());
   if(fixed.some(f=>hit(r,f))){const w=r.r-r.l,h=r.b-r.t,tries=[];
     for(const y of [S.bottom-h-10,S.bottom-h-50,S.bottom-h-90])for(const x of [S.right-w-8,S.left+8])tries.push({l:x,t:y,r:x+w,b:y+h});
     const to=tries.find(t=>!fixed.some(f=>hit(t,f))&&!labs.some(l=>hit(t,box(l.getBoundingClientRect()))));
     if(to){btn.style.bottom='auto';btn.style.right='auto';btn.style.left=(to.l-S.left)+'px';btn.style.top=(to.t-S.top)+'px';r=to}}
   fixed.push(r)});
 const items=labs.map(e=>{const r=e.getBoundingClientRect(),dx=e._dx||0,dy=e._dy||0;return{e,l:r.left-dx,t:r.top-dy,r:r.right-dx,b:r.bottom-dy}}).filter(i=>i.r>i.l);
 items.sort((a,b)=>a.t-b.t||a.l-b.l);
 for(const it of items){const w=it.r-it.l,h=it.b-it.t;
  const x=Math.max(S.left+3,Math.min(it.l,S.right-w-3));
  const free=y=>{const c={l:x,t:y,r:x+w,b:y+h};return !fixed.some(f=>hit(c,f))};
  let y=it.t;
  if(!free(y)){const ys=fixed.filter(f=>f.l<x+w&&f.r>x).flatMap(f=>[f.b+1,f.t-h-1]).filter(v=>v>=S.top+2&&v+h<=S.bottom-2&&free(v));
    if(ys.length)y=ys.sort((a,b)=>Math.abs(a-it.t)-Math.abs(b-it.t))[0]}
  const dx=Math.round(x-it.l),dy=Math.round(y-it.t);
  if(dx!==(it.e._dx||0)){it.e._dx=dx;it.e.style.marginLeft=dx?dx+'px':''}
  if(dy!==(it.e._dy||0)){it.e._dy=dy;it.e.style.marginTop=dy?dy+'px':''}
  fixed.push({l:x,t:y,r:x+w,b:y+h})}
}
function world(T,stage,sc,o){
 o=o||{};css();
 const P=sc.portrait,origSleep=sc.sleep;
 const wrap=document.createElement('div');wrap.className='d3wrap';
 wrap.style.cssText=`position:relative;width:100%;aspect-ratio:${P?'3/4.15':'16/10.9'};background:${o.bg||'radial-gradient(120% 90% at 50% 20%,#ffffff 0%,#f1e8ff 45%,#ffe3f1 80%,#ffedc8 100%)'};touch-action:none;line-height:1.2;user-select:none;-webkit-user-select:none;overflow:hidden`;
 const CD=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M5 27 L8 29 L22 15 L19 12 Z' fill='%23eaf6ff' stroke='%235b3fd0' stroke-width='1.6' stroke-linejoin='round'/%3E%3Cpath d='M3.5 30 L5 27 L8 29 Z' fill='%235b3fd0'/%3E%3Crect x='17' y='6' width='11' height='7' rx='3.5' transform='rotate%2845 22.5 9.5%29' fill='%23ff6fae' stroke='%235b3fd0' stroke-width='1.6'/%3E%3Crect x='14' y='11' width='8' height='4' rx='1.5' transform='rotate%2845 18 13%29' fill='%23ffd34d' stroke='%235b3fd0' stroke-width='1.4'/%3E%3Cpath d='M3 22 q2 -3 3 0 a1.6 1.6 0 1 1 -3 0z' fill='%235cc3f5'/%3E%3C/svg%3E") 3 29,grab`,CG=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M5 27 L8 29 L22 15 L19 12 Z' fill='%23eaf6ff' stroke='%235b3fd0' stroke-width='1.6' stroke-linejoin='round'/%3E%3Cpath d='M3.5 30 L5 27 L8 29 Z' fill='%235b3fd0'/%3E%3Crect x='17' y='6' width='11' height='7' rx='3.5' transform='rotate%2845 22.5 9.5%29' fill='%23e0303f' stroke='%235b3fd0' stroke-width='1.6'/%3E%3Crect x='14' y='11' width='8' height='4' rx='1.5' transform='rotate%2845 18 13%29' fill='%23ffd34d' stroke='%235b3fd0' stroke-width='1.4'/%3E%3Cpath d='M3.5 24 q2 -3 3 0 a1.6 1.6 0 1 1 -3 0z' fill='%235cc3f5'/%3E%3C/svg%3E") 3 29,grabbing`;
 const canvas=document.createElement('canvas');canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none';canvas.style.cursor=CD;
 wrap.appendChild(canvas);
 const lay=document.createElement('div');lay.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';wrap.appendChild(lay);
 const say=stage.querySelector('.labsay');stage.insertBefore(wrap,say);sc.svg.style.display='none';
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,100),pivot=new T.Group();scene.add(pivot);
 scene.add(new T.HemisphereLight(0xffffff,0xffd6ea,1.5));
 const key=new T.DirectionalLight(0xffffff,2.6);key.position.set(3,6,7);scene.add(key);
 const rim=new T.DirectionalLight(0xc9a8ff,1.4);rim.position.set(-5,2,-4);scene.add(rim);
 const fill=new T.PointLight(0xffe0c0,18,22,1.6);fill.position.set(-3,1,5);scene.add(fill);
 const ct=new T.Vector3(),tt=new T.Vector3();let cd=9,td=9;
 let yaw=0,yawV=0,t0=performance.now(),last=t0,run=true,W=1,H=1;
 const RM=Q.lab&&Q.lab.RM;
 const W3={T,scene,cam,pivot,renderer,canvas,wrap,lay,sc,loops:[],parts:[],RM};
 W3.focus=(v,d,snap)=>{tt.copy(v);td=d;if(snap){ct.copy(v);cd=d}};
 const resize=()=>{W=wrap.clientWidth||300;H=wrap.clientHeight||300;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();W3.W=W;W3.H=H};
 try{new ResizeObserver(resize).observe(wrap)}catch(e){addEventListener('resize',resize)}
 W3.resize=resize;
 /* pointer: grab a draggable, otherwise turn the model */
 const ray=new T.Raycaster(),ndc=new T.Vector2(),plane=new T.Plane(),tmp=new T.Vector3();
 const setRay=e=>{const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ndc,cam);return ray};
 W3.draggables=[];W3.onGrab=null;W3.onMove=null;W3.onDrop=null;
 let mode=null,lx=0;
 canvas.addEventListener('pointerdown',e=>{
  setRay(e);const hit=W3.draggables.length?ray.intersectObjects(W3.draggables,true)[0]:null;
  try{canvas.setPointerCapture(e.pointerId)}catch(x){}
  if(hit&&W3.onGrab&&W3.onGrab(hit,e)!==false){mode='drag';e.preventDefault();canvas.style.cursor=CG;return}
  mode='turn';lx=e.clientX;yawV=0});
 canvas.addEventListener('pointermove',e=>{
  if(mode==='drag'){setRay(e);W3.onMove&&W3.onMove(ray,e)}
  else if(mode==='turn'){const dx=e.clientX-lx;lx=e.clientX;yaw=Math.max(-.9,Math.min(.9,yaw+dx*.008));yawV=dx*.008}});
 const up=e=>{if(mode==='drag'){W3.onDrop&&W3.onDrop(e)}mode=null;canvas.style.cursor=CD};
 canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 /* drag plane that faces the camera through a world point */
 W3.planeHit=(rayObj,point)=>{cam.getWorldDirection(tmp);plane.setFromNormalAndCoplanarPoint(tmp,point);const out=new T.Vector3();return rayObj.ray.intersectPlane(plane,out)?out:null};
 W3.toScreen=v=>{const p=v.clone().project(cam);return{x:(p.x+1)/2*W,y:(1-p.y)/2*H}};
 W3.local=v=>pivot.localToWorld(v.clone());
 /* tween: eased, test-mode aware (tests replace sc.sleep with a fast one) */
 const quick=()=>sc.sleep!==origSleep;
 const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 W3.tween=(fn,ms,lin)=>new Promise(res=>{const d=(quick()||RM)?1:ms,s=performance.now();const step={f:()=>{const k=Math.min(1,(performance.now()-s)/d);fn(lin?k:ease(k));if(k>=1){const i=W3.loops.indexOf(step.f);if(i>=0)W3.loops.splice(i,1);res()}}};W3.loops.push(step.f)});
 W3.wait=ms=>sc.sleep(ms);
 /* materials */
 W3.gloss=(c,x)=>new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.32,metalness:0,clearcoat:.85,clearcoatRoughness:.22,emissive:0x000000},x||{}));
 W3.glass=(c,op,x)=>new T.MeshPhysicalMaterial(Object.assign({color:c,transparent:true,opacity:op,roughness:.12,clearcoat:1,clearcoatRoughness:.1,depthWrite:false,emissive:0x000000},x||{}));
 /* tube with changing radius (bumps for villi or colon pouches) */
 W3.tube=(curve,r,bump,segs,rad,mat)=>{segs=segs||120;rad=rad||14;const g=new T.TubeGeometry(curve,segs,r,rad,false),pa=g.attributes.position,c=new T.Vector3(),v=new T.Vector3();
  if(bump)for(let i=0;i<=segs;i++){curve.getPointAt(i/segs,c);const f=1+bump(i/segs);for(let j=0;j<=rad;j++){const k=i*(rad+1)+j;v.fromBufferAttribute(pa,k).sub(c).multiplyScalar(f).add(c);pa.setXYZ(k,v.x,v.y,v.z)}}
  g.computeVertexNormals();return new T.Mesh(g,mat)};
 /* particles */
 const pg=new T.SphereGeometry(1,8,6);
 W3.burst=(pos,color,n,x)=>{x=x||{};for(let i=0;i<n;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color,transparent:true,opacity:1,depthWrite:false}));m.position.copy(pos);m.scale.setScalar((x.s||.04)*(.6+Math.random()*.8));const a=Math.random()*6.283,sp=(x.v||1)*(.4+Math.random());
   W3.parts.push({m,v:new T.Vector3(Math.cos(a)*sp*(x.sx==null?1:x.sx),(x.up==null?.6:x.up)*sp+Math.random()*.4,Math.sin(a)*sp*.6),life:(x.life||1)*(.7+Math.random()*.6),age:0,g:x.g==null?-1.4:x.g});scene.add(m)}};
 W3.flow=(curve,n,color,ms,r,wob)=>new Promise(res=>{let left=n;const ms2=(quick()||RM)?1:ms,s0=performance.now();
  for(let i=0;i<n;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false}));m.scale.setScalar(r||.05);scene.add(m);const dl=i*(ms2*.5/n),off=(Math.random()-.5)*(wob||0);let done=false;
   const f=()=>{if(done)return;const k=(performance.now()-s0-dl)/ms2;if(k<0)return;const kk=Math.min(1,k);curve.getPointAt(kk,m.position);m.position.x+=off*Math.sin(kk*9);m.position.applyMatrix4(pivot.matrixWorld);m.material.opacity=kk<.1?kk*10:kk>.9?(1-kk)*10:1;
    if(kk>=1){done=true;scene.remove(m);m.material.dispose();const j=W3.loops.indexOf(f);if(j>=0)W3.loops.splice(j,1);if(--left===0)res()}};W3.loops.push(f)}});
 /* labels (HTML over the canvas: always crisp) */
 W3.label=(txt)=>{const d=document.createElement('div');d.className='d3lab';d.textContent=txt;lay.appendChild(d);return d};
 const NS='http://www.w3.org/2000/svg',lsv=document.createElementNS(NS,'svg');lsv.setAttribute('style','position:absolute;inset:0;width:100%;height:100%;pointer-events:none');lay.insertBefore(lsv,lay.firstChild);
 /* callout: pill pinned to the left or right edge with a thin line to the organ */
 W3.callout=(txt,v,side)=>{const e=W3.label(txt),ln=document.createElementNS(NS,'line'),dot=document.createElementNS(NS,'circle');ln.setAttribute('stroke','#b49cf5');ln.setAttribute('stroke-width','1.6');ln.setAttribute('opacity','.75');dot.setAttribute('r','3.2');dot.setAttribute('fill','#7c5cf0');lsv.appendChild(ln);lsv.appendChild(dot);e.style.transform=side<0?'translate(0,-50%)':'translate(-100%,-50%)';const o={e,v,side,ln,dot};(W3.calls=W3.calls||[]).push(o);return o};
 W3.updateCalls=()=>{(W3.calls||[]).forEach(o=>{const p=W3.toScreen(pivot.localToWorld(o.v.clone())),ex=o.side<0?8:W-(W3.edgeR||8),w=o.e.offsetWidth;o.e.style.left=ex+'px';o.e.style.top=p.y+'px';const x1=o.side<0?ex+w:ex-w;o.ln.setAttribute('x1',x1);o.ln.setAttribute('y1',p.y+(o.e._dy||0));o.ln.setAttribute('x2',p.x);o.ln.setAttribute('y2',p.y);o.dot.setAttribute('cx',p.x);o.dot.setAttribute('cy',p.y)})};
 W3.place=(el,v,dx,dy)=>{const p=W3.toScreen(v);el.style.left=(p.x+(dx||0))+'px';el.style.top=(p.y+(dy||0))+'px'};
 let tidyN=0;
 /* main loop */
 const frame=now=>{
  if(!run)return;if(!wrap.isConnected){run=false;try{renderer.dispose()}catch(e){}return}
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;W3.t=t;
  if(mode!=="turn"){yaw+=yawV;yawV*=.9}
  pivot.rotation.y=(RM||o.noSway?0:Math.sin(t*.5)*.08)+yaw;
  ct.lerp(tt,.07);cd+=(td-cd)*.07;cam.position.set(ct.x,ct.y+cd*.07,ct.z+cd);cam.lookAt(ct);
  for(const f of W3.loops.slice())f(dt,t);if(W3.updateCalls)W3.updateCalls();if(!(tidyN++%3))tidy(wrap);
  for(let i=W3.parts.length-1;i>=0;i--){const p=W3.parts[i];p.age+=dt;p.m.position.addScaledVector(p.v,dt);p.v.y+=p.g*dt;p.m.material.opacity=Math.max(0,1-p.age/p.life);if(p.age>=p.life){scene.remove(p.m);p.m.material.dispose();W3.parts.splice(i,1)}}
  renderer.render(scene,cam);requestAnimationFrame(frame)};
 resize();requestAnimationFrame(frame);
 W3.stop=()=>{run=false};
 return W3}
let MP=null;
const models=T=>MP||(MP=Promise.all([fetch(new URL('../vendor/body.json',BASE).href).then(r=>r.json()),fetch(new URL('../vendor/body.bin',BASE).href).then(r=>r.arrayBuffer()),fetch(new URL('../vendor/body_paths.json',BASE).href).then(r=>r.json())]).then(([m,b,p])=>({paths:p,has:n=>!!m[n],geo:n=>{const d=m[n],g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(b.slice(d.vo,d.vo+d.vn*12)),3));g.setIndex(new T.BufferAttribute(new Uint16Array(b.slice(d.fo,d.fo+d.fn*6)),1));g.computeVertexNormals();return g}})));
Q.d3={ok,load,world,models};
})();
