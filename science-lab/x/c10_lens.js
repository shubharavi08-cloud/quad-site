(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A convex lens with a draggable object arrow, three rays and the image formed'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const lx=W/2,ay=P?300:235,f=P?50:80,oh=P?34:46,umin=Math.round(f*.35/5)*5,umax=P?190:340;
 let u=chal?2*f:umax-20;const seen=new Set();let won=false;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const g=E('g',{},sc.gMain);const X=x=>lx+x,Y=y=>ay-y;
 const cm=px=>(px/10).toFixed(px%10?1:0);
 function draw(){g.innerHTML='';
  E('line',{x1:10,y1:ay,x2:W-10,y2:ay,stroke:'#55688a','stroke-width':2},g);
  [[-2*f,'2F'],[-f,'F'],[f,'F'],[2*f,'2F']].forEach(([x,t])=>{E('line',{x1:X(x),y1:ay-7,x2:X(x),y2:ay+7,stroke:'#7d6bd6','stroke-width':3},g);T(g,X(x),ay+24,t,{'font-size':13,'font-weight':900,fill:'#5b4bc4',class:''})});
  E('path',{d:`M${lx} ${ay-(P?100:120)} Q${lx+20} ${ay} ${lx} ${ay+(P?100:120)} Q${lx-20} ${ay} ${lx} ${ay-(P?100:120)}Z`,fill:'#bfe9f5',opacity:.9,stroke:'#2a7fa5','stroke-width':3},g);
  const inf=Math.abs(u-f)<4;let v=inf?1e9:1/(1/f-1/u),virt=v<0,hi=-oh*v/u;
  const top=[-u,oh];
  // ray1: parallel then through F'
  const yl1=oh;const ext=W;const s1=(0-f)/(yl1===0?1:yl1);
  const pt1=x=>{const k=(x-0)/(f-0);return yl1+(0-yl1)*k};
  E('line',{x1:X(-u),y1:Y(oh),x2:X(0),y2:Y(oh),stroke:'#ff7a00','stroke-width':3},g);
  const xe=lx>W/2?W:W;const xr=(W-lx-12);E('line',{x1:X(0),y1:Y(oh),x2:X(xr),y2:Y(pt1(xr)),stroke:'#ff7a00','stroke-width':3},g);
  // ray2: through centre
  const sl=-oh/u;E('line',{x1:X(-u),y1:Y(oh),x2:X(xr),y2:Y(sl*xr),stroke:'#2e9d5b','stroke-width':3},g);
  // ray3: through F on object side (only if u>f)
  if(u>f+4){const yl=oh*(0+f)/(-u+f)*-1;const y3=oh*f/(u-f);E('line',{x1:X(-u),y1:Y(oh),x2:X(0),y2:Y(y3),stroke:'#2aa5d8','stroke-width':3},g);E('line',{x1:X(0),y1:Y(y3),x2:X(xr),y2:Y(y3),stroke:'#2aa5d8','stroke-width':3},g)}
  if(!inf){if(virt){E('line',{x1:X(0),y1:Y(oh),x2:X(v),y2:Y(hi),stroke:'#ff7a00','stroke-width':2,'stroke-dasharray':'5 4'},g);E('line',{x1:X(0),y1:Y(0),x2:X(v),y2:Y(hi),stroke:'#2e9d5b','stroke-width':2,'stroke-dasharray':'5 4'},g)}
   const ix=Math.max(-lx+14,Math.min(W-lx-14,v)),iy=hi*(ix/v);E('line',{x1:X(ix),y1:Y(0),x2:X(ix),y2:Y(iy),stroke:'#c0281d','stroke-width':6,'stroke-linecap':'round',opacity:virt?.55:1,'stroke-dasharray':virt?'6 4':''},g);E('polygon',{points:`${X(ix)},${Y(iy)} ${X(ix)-6},${Y(iy)+(iy>0?9:-9)} ${X(ix)+6},${Y(iy)+(iy>0?9:-9)}`,fill:'#c0281d',opacity:virt?.55:1},g)}
  // object
  const og=E('g',{style:'cursor:grab;touch-action:none'},g);E('line',{x1:X(-u),y1:Y(0),x2:X(-u),y2:Y(oh),stroke:'#1b6fd6','stroke-width':6,'stroke-linecap':'round'},og);E('polygon',{points:`${X(-u)},${Y(oh)-2} ${X(-u)-6},${Y(oh)+9} ${X(-u)+6},${Y(oh)+9}`,fill:'#1b6fd6'},og);E('rect',{x:X(-u)-16,y:Y(oh)-14,width:32,height:oh+34,fill:'transparent'},og);
  og.addEventListener('pointerdown',ev=>{ev.preventDefault();og.setPointerCapture(ev.pointerId);og.dataset.d=1});
  og.addEventListener('pointermove',ev=>{if(!og.dataset.d)return;sc.obj(-(sc.pt(ev).x-lx),true)});
  const up=()=>{delete og.dataset.d};og.addEventListener('pointerup',up);og.addEventListener('pointercancel',up);
  const m=inf?'–':Math.abs(v/u).toFixed(1);
  const kind=inf?'no image: rays come out parallel':virt?'Virtual · upright · magnified':(u>2*f+5?'Real · inverted · smaller':Math.abs(u-2*f)<=5?'Real · inverted · same size':'Real · inverted · magnified');
  T(g,W/2,P?96:98,`u = ${cm(u)} cm   v = ${inf?'∞':cm(Math.abs(Math.round(v)))+(virt?' (same side)':'')}   size ×${m}`,{'font-size':P?12:15,'font-weight':900,fill:'#1b2a4a',class:''});
  T(g,W/2,P?118:122,kind,{'font-size':P?13:16,'font-weight':900,fill:virt?'#8a5a00':'#237a47',class:''});
  const c=api.ctrl.querySelector('#fl');if(c){const t=[['far','Beyond 2F: small, inverted'],['two','At 2F: same size'],['mid','Between F and 2F: big, inverted'],['near','Inside F: big, upright, virtual']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${seen.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 function note(){const r=u>2*f+5?'far':Math.abs(u-2*f)<=5?'two':u>f+4?'mid':u<f-4?'near':null;if(r&&!seen.has(r)&&!chal){seen.add(r);if(seen.size===4){api.award('did');api.ready();sc.say('All four cases found. Inside F the lens works as a magnifying glass.','ok')}}}
 sc.obj=(x,drag)=>{u=Math.max(umin,Math.min(umax,Math.round(x/5)*5));if(!drag)L.snd.pop&&L.snd.pop();note();draw()};
 sc.check=()=>{if(u<f-4){won=true;api.solved()}else api.nope(`Now the image is ${u>f+4?'real and upside down':'at infinity'}. For a magnifying glass the object must be closer to the lens than its focal point F. Slide it in.`)};
 sc.f=f;sc.W2=W;
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make a magnifying glass:</b> an upright, bigger, virtual image.</p><div class="row"><button id="mn">◀ Nearer lens</button><button id="mf">Farther ▶</button><button class="pri" id="ck">Check</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the blue arrow</b> (or use buttons). Find all four cases.</p><div class="row"><button id="mn">◀ Nearer lens</button><button id="mf">Farther ▶</button></div><div id="fl"></div>';
 api.ctrl.querySelector('#mn').onclick=()=>sc.obj(u-10);api.ctrl.querySelector('#mf').onclick=()=>sc.obj(u+10);if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();
 draw();note();sc.say(chal?'Where must the object be for a magnifying glass?':'Drag the object towards the lens.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D optical bench: a convex lens, a candle you can drag, three rays and the image it forms.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 const f=P?50:80,K=P?.02:.016,umin=Math.round(f*.35/5)*5,umax=P?190:340;
 sc.f=f;sc.obj=q('obj');sc.check=q('check');
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make a magnifying glass:</b> an upright, bigger, virtual image.</p><div class="row"><button id="mn">◀ Nearer lens</button><button id="mf">Farther ▶</button><button class="pri" id="ck">Check</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the candle</b> (or use buttons). Find all four cases.</p><div class="row"><button id="mn">◀ Nearer lens</button><button id="mf">Farther ▶</button></div><div id="fl"></div>';
 let uCur=chal?2*f:umax-20;
 api.ctrl.querySelector('#mn').onclick=()=>sc.obj(uCur-10);api.ctrl.querySelector('#mf').onclick=()=>sc.obj(uCur+10);if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();
 sc.say('Loading the 3D lens bench…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f3f1ea 55%,#ddd8c8 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.6});
  const oh=P?34:46,HL=P?2.0:1.9,XE=P?4.1:5.9;let u=uCur;const seen=new Set();
  const cm=px=>(px/10).toFixed(px%10?1:0);
  // bench
  const rail=new T.Mesh(new T.BoxGeometry(XE*2+.8,.18,.7),MAT(0x8a6a44,.7));rail.position.set(0,-.55,0);pivot.add(rail);
  const axis=new T.Mesh(new T.CylinderGeometry(.018,.018,XE*2,6),MAT(0x55688a,.5));axis.rotation.z=Math.PI/2;pivot.add(axis);
  [-2*f,-f,f,2*f].forEach(x=>{const m=new T.Mesh(new T.CylinderGeometry(.05,.05,.3,10),MAT(0x7d6bd6,.5));m.position.set(x*K,-.3,0);pivot.add(m)});
  // lens
  const lens=G();pivot.add(lens);
  const gl=new T.Mesh(new T.SphereGeometry(1,40,28),new T.MeshPhysicalMaterial({color:0xcfeaf3,transparent:true,opacity:.55,roughness:.05,depthWrite:false}));gl.scale.set(.22,HL,HL*.5);lens.add(gl);
  const ring=new T.Mesh(new T.TorusGeometry(HL*.5,.04,8,40),MAT(0x2a5f7a,.5));ring.scale.set(1,1,1);ring.rotation.y=Math.PI/2;ring.scale.y=HL/(HL*.5)*1;lens.add(ring);
  const stand=new T.Mesh(new T.BoxGeometry(.18,.55,.18),MAT(0x3b4256,.6));stand.position.y=-HL-.1;lens.add(stand);
  // candle (object) and image
  const candle=(ghost)=>{const g=G();const wax=new T.Mesh(new T.CylinderGeometry(.11,.11,oh*K*.78,16),ghost?new T.MeshBasicMaterial({color:0xff8a4a,transparent:true,opacity:.45,depthWrite:false}):MAT(0xf4ead0,.8));wax.position.y=oh*K*.39;g.add(wax);
   const fl=new T.Mesh(new T.SphereGeometry(1,14,10),ghost?new T.MeshBasicMaterial({color:0xff6a3a,transparent:true,opacity:.55,depthWrite:false}):new T.MeshStandardMaterial({color:0xffc24a,emissive:0xffa000,emissiveIntensity:1,roughness:.4}));fl.scale.set(.1,oh*K*.26,.1);fl.position.y=oh*K*.9;g.add(fl);return g};
  const obj=candle(false);pivot.add(obj);const img=candle(true);pivot.add(img);
  const hit=new T.Mesh(new T.BoxGeometry(.7,oh*K+.5,.7),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=oh*K/2;obj.add(hit);w.draggables=[hit];
  const rays=G();pivot.add(rays);
  const tube=(a,b,col,r,op)=>{const d=b.clone().sub(a),len=d.length();if(len<.01)return;const o=new T.Mesh(new T.CylinderGeometry(r,r,len,6),new T.MeshBasicMaterial({color:col,transparent:op<1,opacity:op}));o.position.copy(a.clone().add(b).multiplyScalar(.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());rays.add(o)};
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:2px 8px;font:700 '+(P?10:12)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#5b4bc4;pointer-events:none;z-index:5;white-space:nowrap;border:2px solid #cfc7ff';
  const pill=document.createElement('div');pill.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'58px':'54px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:14px;padding:4px 14px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#1b2a4a;pointer-events:none;z-index:6;text-align:center;white-space:nowrap';w.wrap.appendChild(pill);
  const marks=[[-2*f,'2F'],[-f,'F'],[f,'F'],[2*f,'2F']].map(([x,t])=>{const d=document.createElement('div');d.style.cssText=css;d.textContent=t;w.wrap.appendChild(d);return {x,d}});
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='110px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?15.5:17,FY=P?-.2:-.1,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  w.loops.push(()=>{marks.forEach(m=>{const s=w.toScreen(w.local(pivot.localToWorld(V(m.x*K,-.85,0))));m.d.style.left=s.x+'px';m.d.style.top=s.y+'px'})});
  function draw(){while(rays.children.length)rays.remove(rays.children[0]);
   const inf=Math.abs(u-f)<4,v=inf?1e9:1/(1/f-1/u),virt=v<0,hi=-oh*v/u,Ou=u*K,H0=oh*K;
   obj.position.set(-Ou,0,0);
   const xr=XE-.2;
   // ray1
   tube(V(-Ou,H0,0),V(0,H0,0),0xff7a00,.025,1);const k1=(xr/K)/f;tube(V(0,H0,0),V(xr,H0+(0-H0)*(xr/(f*K)),0),0xff7a00,.025,1);
   // ray2
   const sl=-oh/u;tube(V(-Ou,H0,0),V(xr,sl*(xr/K)*K,0),0x2e9d5b,.025,1);
   // ray3
   if(u>f+4){const y3=oh*f/(u-f)*K;tube(V(-Ou,H0,0),V(0,y3,0),0x2aa5d8,.025,1);tube(V(0,y3,0),V(xr,y3,0),0x2aa5d8,.025,1)}
   if(!inf){const ix=Math.max(-XE+.4,Math.min(XE-.4,v*K)),sc2=Math.abs(v)*K>XE-.4?(XE-.4)/(Math.abs(v)*K):1,hs=hi/oh*sc2;
    if(virt){tube(V(0,H0,0),V(v*K,hi*K,0),0xff7a00,.014,.4);tube(V(0,0,0),V(v*K,hi*K,0),0x2e9d5b,.014,.4)}
    img.visible=true;img.position.set(ix,0,0);img.scale.set(Math.abs(hs),hs,Math.abs(hs));img.children.forEach(c=>{c.material.opacity=virt?.35:.6})}
   else img.visible=false;
   const m=inf?'–':Math.abs(v/u).toFixed(1);
   const kind=inf?'no image: rays come out parallel':virt?'Virtual · upright · magnified':(u>2*f+5?'Real · inverted · smaller':Math.abs(u-2*f)<=5?'Real · inverted · same size':'Real · inverted · magnified');
   pill.innerHTML=`u = ${cm(u)} cm &nbsp; v = ${inf?'∞':cm(Math.abs(Math.round(v)))+(virt?' (same side)':'')} &nbsp; size ×${m}<br><span style="color:${virt?'#8a5a00':'#237a47'}">${kind}</span>`;
   const c=api.ctrl.querySelector('#fl');if(c){const t=[['far','Beyond 2F: small, inverted'],['two','At 2F: same size'],['mid','Between F and 2F: big, inverted'],['near','Inside F: big, upright, virtual']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${seen.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
  function note(){const r=u>2*f+5?'far':Math.abs(u-2*f)<=5?'two':u>f+4?'mid':u<f-4?'near':null;if(r&&!seen.has(r)&&!chal){seen.add(r);if(seen.size===4){api.award('did');api.ready();sc.say('All four cases found. Inside F the lens works as a magnifying glass.','ok')}}}
  const setU=(x,drag)=>{u=Math.max(umin,Math.min(umax,Math.round(x/5)*5));uCur=u;if(!drag)L.snd.pop&&L.snd.pop();note();draw()};
  let drg=false;w.onGrab=()=>{drg=true;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!p)return;const lp=pivot.worldToLocal(p.clone());setU(-lp.x/K,true)};
  w.onDrop=()=>{drg=false};
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(V(-u*K,oh*K*.5,0))));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(-f*1.0*K,oh*K*.5,0))));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({u,seen:[...seen]});
  real={obj:async x=>setU(x),check:async()=>{if(u<f-4)api.solved();else api.nope(`Now the image is ${u>f+4?'real and upside down':'at infinity'}. For a magnifying glass the object must be closer to the lens than its focal point F. Slide it in.`)}};
  stage._w3=w;draw();note();sc.say(chal?'Where must the object be for a magnifying glass?':'Drag the candle towards the lens.');ready()}
};

QLab.register({
id:'c10_lens',code:'10-P6',title:'Image formation by a convex lens',grade:10,subject:'Physics',emoji:'🔎',
hook:{title:'A magnifying glass makes things big. A camera lens makes them small and upside down. Same lens?',text:'Slide an object towards a convex lens and watch where the image forms, how big it is and which way up.'},
prior:'You know that light bends (refracts) when it enters glass, and that a lens is a curved piece of glass.',
guess:{q:'An object is placed very close to a convex lens, inside its focal length. The image you see is…',options:['small and upside down','the same size','big and upright (a magnifying glass)','there is no image'],answer:2,hint:'This is how a magnifying glass works.',after:'Slide the object and watch all four cases.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.obj(S.f*3),'Far away: small upside-down image.',1100],[S=>S.obj(S.f*2),'At 2F: same size.',1100],[S=>S.obj(S.f*1.5),'Between F and 2F: bigger.',1100],[S=>S.obj(S.f*.6),'Inside F: upright and magnified.',1100]],
why:['A <span class="word">convex lens</span> is thicker in the middle. It bends parallel rays so they meet at the <span class="word">focal point</span> F.','Three easy rays: one parallel to the axis then through F, one through the centre straight, one through F then parallel.','Object beyond 2F: small, real, inverted. At 2F: same size. Between F and 2F: bigger, real, inverted. Inside F: upright, bigger, <b>virtual</b> (rays only seem to meet).','Lens formula: 1/v − 1/u = 1/f. Magnification m = v/u.'],
check:[{q:'Object beyond 2F of a convex lens gives an image that is…',options:['virtual, upright, big','real, inverted, small','real, upright, big','no image'],answer:1,why:'It forms between F and 2F, small and inverted.',hint:'A camera.'},
 {q:'A magnifying glass works with the object…',options:['at 2F','beyond 2F','inside F','at infinity'],answer:2,why:'Inside F the image is virtual, upright and bigger.',hint:'Very close to the lens.'},
 {q:'A real image can be…',options:['seen only by looking through the lens','caught on a screen','never be inverted','always upright'],answer:1,why:'Light actually meets there, so a screen shows it.',hint:'Cinema projector.'}],
challenge:{text:'Place the object so the lens works like a <b>magnifying glass</b> (upright, bigger image).',win:'Inside the focal length, the image is virtual, upright and magnified.'},
real:['Cameras and projectors use convex lenses.','Spectacles for long sight use convex lenses.','The lens in your eye focuses light on the retina.'],
words:{'Convex lens':'A lens thicker in the middle that brings rays together.','Focal point':'The point where parallel rays meet after the lens (F).','Real image':'An image formed where light actually meets; it can be caught on a screen.','Virtual image':'An image that only seems to be there; it cannot be caught on a screen.'}
});
})();
