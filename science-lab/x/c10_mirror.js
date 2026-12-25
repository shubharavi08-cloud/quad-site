(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A torch on an arc above a plane mirror, with the normal, incident and reflected rays and angles'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const ox=W/2,oy=P?340:290,R=P?150:170,TG=50;let ang=chal?15:20,pts=[],won=false;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const g=E('g',{},sc.gMain),rad=a=>a*Math.PI/180;
 const pos=(a,r)=>[ox-r*Math.sin(rad(a)),oy-r*Math.cos(rad(a))],posR=(a,r)=>[ox+r*Math.sin(rad(a)),oy-r*Math.cos(rad(a))];
 function draw(){g.innerHTML='';const mw=P?170:200;
  E('rect',{x:ox-mw,y:oy,width:mw*2,height:10,fill:'#bfe3f2',stroke:'#4a6a80','stroke-width':3,rx:3},g);E('rect',{x:ox-mw,y:oy+10,width:mw*2,height:12,fill:'#8a6a4a'},g);
  for(let x=ox-mw+6;x<ox+mw;x+=14)E('line',{x1:x,y1:oy+22,x2:x-8,y2:oy+34,stroke:'#8a6a4a','stroke-width':2},g);
  E('line',{x1:ox,y1:oy,x2:ox,y2:oy-R-14,stroke:'#55688a','stroke-width':2,'stroke-dasharray':'6 5'},g);T(g,ox+4,oy-R-18,'normal',{'font-size':12,'text-anchor':'start',class:''});
  // arc and scale ticks
  E('path',{d:`M${pos(85,R)[0]} ${pos(85,R)[1]} A${R} ${R} 0 0 1 ${posR(85,R)[0]} ${posR(85,R)[1]}`,fill:'none',stroke:'#e1d7ff','stroke-width':3},g);
  for(let a=0;a<=80;a+=10){const p=pos(a,R),q=pos(a,R-8),pr=posR(a,R),qr=posR(a,R-8);E('line',{x1:p[0],y1:p[1],x2:q[0],y2:q[1],stroke:'#7d6bd6','stroke-width':2},g);E('line',{x1:pr[0],y1:pr[1],x2:qr[0],y2:qr[1],stroke:'#7d6bd6','stroke-width':2},g);if(a>0&&a%20===0){T(g,pos(a,R-20)[0],pos(a,R-20)[1]+4,a+'°',{'font-size':11,class:''});T(g,posR(a,R-20)[0],posR(a,R-20)[1]+4,a+'°',{'font-size':11,class:''})}}
  // rays
  const s=pos(ang,R),e=posR(ang,R+10);
  E('line',{x1:s[0],y1:s[1],x2:ox,y2:oy,stroke:'#ffb300','stroke-width':5,'stroke-linecap':'round'},g);
  E('line',{x1:ox,y1:oy,x2:e[0],y2:e[1],stroke:'#ff7a00','stroke-width':5,'stroke-linecap':'round',opacity:.95},g);
  E('circle',{cx:ox,cy:oy,r:5,fill:'#e5534b'},g);
  // angle arcs
  const ar=P?46:56;const a1=pos(ang,ar),a2=posR(ang,ar),a0=[ox,oy-ar];
  E('path',{d:`M${a0[0]} ${a0[1]} A${ar} ${ar} 0 0 0 ${a1[0]} ${a1[1]}`,fill:'none',stroke:'#2aa5d8','stroke-width':3},g);
  E('path',{d:`M${a0[0]} ${a0[1]} A${ar} ${ar} 0 0 1 ${a2[0]} ${a2[1]}`,fill:'none',stroke:'#2e9d5b','stroke-width':3},g);
  T(g,ox-ar-18,oy-ar-6,'i = '+ang+'°',{'font-size':P?13:15,'font-weight':900,fill:'#1f7fa8',class:''});T(g,ox+ar+20,oy-ar-6,'r = '+ang+'°',{'font-size':P?13:15,'font-weight':900,fill:'#237a47',class:''});
  // target in challenge
  if(chal){const t=posR(TG,R-2);E('circle',{cx:t[0],cy:t[1],r:15,fill:won?'#ffe066':'#e8e2f7',stroke:'#7d6bd6','stroke-width':3},g);T(g,t[0],t[1]+7,won?'⭐':'🎯',{'font-size':18,class:''})}
  // torch
  const th=E('g',{transform:`translate(${s[0]},${s[1]}) rotate(${-ang+90-90}) `},g);
  const rot=Math.atan2(oy-s[1],ox-s[0])*180/Math.PI;const tg=E('g',{transform:`translate(${s[0]},${s[1]}) rotate(${rot})`,style:'cursor:grab;touch-action:none'},g);th.remove();
  E('rect',{x:-44,y:-11,width:38,height:22,rx:6,fill:'#e5534b',stroke:'#7a1d17','stroke-width':3},tg);E('polygon',{points:'-6,-15 8,-9 8,9 -6,15',fill:'#ffd966',stroke:'#7a1d17','stroke-width':3},tg);E('circle',{cx:-48,cy:0,r:3,fill:'#fff'},tg);
  E('circle',{cx:-20,cy:0,r:26,fill:'transparent'},tg);
  tg.addEventListener('pointerdown',ev=>{ev.preventDefault();tg.setPointerCapture(ev.pointerId);tg.dataset.d=1;tg.style.cursor='grabbing'});
  tg.addEventListener('pointermove',ev=>{if(!tg.dataset.d)return;const p=sc.pt(ev);let a=Math.atan2(-(p.x-ox),-(p.y-oy))*180/Math.PI;sc.angle(Math.round(Math.max(0,Math.min(80,a))),true)});
  const up=()=>{delete tg.dataset.d;tg.style.cursor='grab'};tg.addEventListener('pointerup',up);tg.addEventListener('pointercancel',up);
  const c=api.ctrl.querySelector('#cnt');if(c)c.textContent=pts.length?'Saved: '+pts.map(p=>p+'°→'+p+'°').join(', '):'No readings yet.'}
 sc.angle=(a,drag)=>{ang=Math.max(0,Math.min(80,a));if(!drag)L.snd.pop&&L.snd.pop();draw()};
 sc.rec=()=>{if(!pts.includes(ang))pts.push(ang);pts.sort((a,b)=>a-b);draw();
  if(pts.length>=4&&pts.some(p=>p<=25)&&pts.some(p=>p>=55)){api.award('did');api.ready();sc.say('Every time, r equals i. That is the law of reflection.','ok')}
  else sc.say('Saved. Move the torch to a very different angle and save again (need 4, small and large).')};
 sc.check=()=>{if(Math.abs(ang-TG)<=2){won=true;draw();L.snd.ok&&L.snd.ok();api.solved()}else api.nope(`The reflected ray leaves at ${ang}°, same as the incident one. The target is on the other side at 50°. ${ang<TG?'Move the torch further from the normal.':'Move the torch closer to the normal.'}`)};
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Light the target.</b> Drag the torch (or use the buttons) so the reflected ray hits it.</p><div class="row"><button id="m5">◀ −5°</button><button id="p5">+5° ▶</button><button class="pri" id="ck">Fire!</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the torch</b> along the arc (or use the buttons). Read both angles, then save.</p><div class="row"><button id="m5">◀ −5°</button><button id="p5">+5° ▶</button><button class="pri" id="rec">📝 Save reading</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 api.ctrl.querySelector('#m5').onclick=()=>sc.angle(ang-5);api.ctrl.querySelector('#p5').onclick=()=>sc.angle(ang+5);
 if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();else api.ctrl.querySelector('#rec').onclick=()=>sc.rec();
 draw();sc.say(chal?'Where must the ray hit the mirror to reach the target?':'Drag the torch. Watch the two angles.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D plane mirror with a torch on a protractor arc; the incident ray, normal and reflected ray show that angle i equals angle r.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.angle=q('angle');sc.rec=q('rec');sc.check=q('check');
 let ang=chal?15:20;
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Light the target.</b> Drag the torch (or use the buttons) so the reflected ray hits it.</p><div class="row"><button id="m5">◀ −5°</button><button id="p5">+5° ▶</button><button class="pri" id="ck">Fire!</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the torch</b> along the arc (or use the buttons). Read both angles, then save.</p><div class="row"><button id="m5">◀ −5°</button><button id="p5">+5° ▶</button><button class="pri" id="rec">📝 Save reading</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 api.ctrl.querySelector('#m5').onclick=()=>sc.angle(-5,true);api.ctrl.querySelector('#p5').onclick=()=>sc.angle(5,true);
 if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();else api.ctrl.querySelector('#rec').onclick=()=>sc.rec();
 sc.say('Loading the 3D mirror…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef3fb 55%,#d3dff0 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.6});
  const R=P?3.0:3.4,TG=50,rad=a=>a*Math.PI/180;let pts=[],won=false;
  const pos=(a,r)=>V(-r*Math.sin(rad(a)),r*Math.cos(rad(a)),0),posR=(a,r)=>V(r*Math.sin(rad(a)),r*Math.cos(rad(a)),0);
  const mw=P?3.4:4.2;
  const mir=new T.Mesh(new T.BoxGeometry(mw*2,.26,1.6),new T.MeshStandardMaterial({color:0xcfe3ee,roughness:.05,metalness:.7}));mir.position.set(0,-.13,0);pivot.add(mir);
  const back=new T.Mesh(new T.BoxGeometry(mw*2,.3,1.6),MAT(0x8a6a4a,.8));back.position.set(0,-.4,0);pivot.add(back);
  // arc and ticks
  const arc=new T.Mesh(new T.TorusGeometry(R,.035,8,90,rad(170)),MAT(0xb9a6ff,.5));arc.rotation.z=rad(5);pivot.add(arc);
  for(let a=0;a<=80;a+=10){[1,-1].forEach(sd=>{const p=posR(a*sd,R-.12),tk=new T.Mesh(new T.BoxGeometry(.04,.22,.04),MAT(0x7d6bd6,.5));tk.position.copy(p);tk.rotation.z=-rad(a*sd);pivot.add(tk)})}
  // normal (dashes)
  for(let y=.15;y<R+.4;y+=.28){const d=new T.Mesh(new T.CylinderGeometry(.02,.02,.14,6),MAT(0x55688a,.5));d.position.set(0,y,0);pivot.add(d)}
  const rays=G();pivot.add(rays);const angs=G();pivot.add(angs);
  const tube=(a,b,col,r)=>{const d=b.clone().sub(a),len=d.length();const o=new T.Mesh(new T.CylinderGeometry(r,r,len,10),new T.MeshBasicMaterial({color:col}));o.position.copy(a.clone().add(b).multiplyScalar(.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());rays.add(o)};
  const torch=G();pivot.add(torch);
  const tb=new T.Mesh(new T.CylinderGeometry(.22,.22,1.0,20),MAT(0xe5534b,.4));tb.position.y=.65;torch.add(tb);const th=new T.Mesh(new T.CylinderGeometry(.34,.22,.3,20),MAT(0x6d1d17,.4));th.position.y=.05;torch.add(th);
  const lensT=new T.Mesh(new T.CylinderGeometry(.3,.3,.04,20),new T.MeshStandardMaterial({color:0xfff3a0,emissive:0xffd84a,emissiveIntensity:1}));lensT.position.y=-.1;torch.add(lensT);
  const hit=new T.Mesh(new T.SphereGeometry(.9,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=.5;torch.add(hit);w.draggables=[hit];
  let tgt=null;if(chal){tgt=new T.Mesh(new T.SphereGeometry(.32,20,14),new T.MeshStandardMaterial({color:0xe8e2f7,roughness:.4}));tgt.position.copy(posR(TG,R-.02));pivot.add(tgt)}
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:3px 12px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const li=document.createElement('div'),lr=document.createElement('div');li.style.cssText=css+'#2aa5d8;color:#1f7fa8';lr.style.cssText=css+'#2e9d5b;color:#237a47';li.className=lr.className='d3tidy';w.wrap.appendChild(li);w.wrap.appendChild(lr);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?15.5:14,FY=P?1.5:1.5,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const clearG=g=>{while(g.children.length){const o=g.children.pop();o.geometry&&o.geometry.dispose()}};
  function draw(){clearG(rays);clearG(angs);const s=pos(ang,R),e=posR(ang,R+.4);
   torch.position.copy(s);torch.rotation.z=rad(ang)*-1+Math.PI*0+rad(0);
   // torch long axis (local +y) should point away from mirror along incident ray reversed: ray from torch to origin; local -y points to origin
   torch.quaternion.setFromUnitVectors(V(0,-1,0),V(0,0,0).sub(s).normalize());
   tube(s,V(0,0,0),0xffb300,.05);tube(V(0,0,0),e,0xff7a00,.05);
   const dot=new T.Mesh(new T.SphereGeometry(.09,12,8),new T.MeshBasicMaterial({color:0xe5534b}));dot.position.set(0,.02,.0);rays.add(dot);
   if(ang>0){const ar=P?1.1:1.3;const a1=new T.Mesh(new T.TorusGeometry(ar,.03,6,40,rad(ang)),new T.MeshBasicMaterial({color:0x2aa5d8}));a1.rotation.z=rad(90);angs.add(a1);
    const a2=new T.Mesh(new T.TorusGeometry(ar,.03,6,40,rad(ang)),new T.MeshBasicMaterial({color:0x2e9d5b}));a2.rotation.z=rad(90-ang);angs.add(a2)}
   if(tgt){tgt.material.color.set(won?0xffe066:0xe8e2f7);tgt.material.emissive.set(won?0xffc400:0x000000)}
   li.textContent='i = '+ang+'°';lr.textContent='r = '+ang+'°';
   const c=api.ctrl.querySelector('#cnt');if(c)c.textContent=pts.length?'Saved: '+pts.map(p=>p+'°→'+p+'°').join(', '):'No readings yet.'}
  w.loops.push(()=>{const ar=(P?1.3:1.6),a=Math.max(ang,12);const sI=w.toScreen(w.local(pivot.localToWorld(pos(a/2,ar+.6)))),sR=w.toScreen(w.local(pivot.localToWorld(posR(a/2,ar+.6))));li.style.left=sI.x+'px';li.style.top=sI.y+'px';lr.style.left=sR.x+'px';lr.style.top=sR.y+'px'});
  const setA=(a,drag)=>{ang=Math.max(0,Math.min(80,a));if(!drag)L.snd.pop&&L.snd.pop();draw()};
  w.onGrab=()=>{L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!p)return;const lp=pivot.worldToLocal(p.clone());setA(Math.round(Math.atan2(-lp.x,lp.y)*180/Math.PI),true)};
  w.onDrop=()=>{};
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(pos(ang,R+.2))));w.arcScreen=a=>w.toScreen(w.local(pivot.localToWorld(pos(a,R+.2))));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(0,0,0))));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({ang,pts,won});
  real={angle:async(a,rel)=>setA(rel?ang+a:a),
   rec:async()=>{if(!pts.includes(ang))pts.push(ang);pts.sort((a,b)=>a-b);draw();if(pts.length>=4&&pts.some(p=>p<=25)&&pts.some(p=>p>=55)){api.award('did');api.ready();sc.say('Every time, r equals i. That is the law of reflection.','ok')}else sc.say('Saved. Move the torch to a very different angle and save again (need 4, small and large).')},
   check:async()=>{if(Math.abs(ang-TG)<=2){won=true;draw();L.snd.ok&&L.snd.ok();api.solved()}else api.nope(`The reflected ray leaves at ${ang}°, same as the incident one. The target is on the other side at 50°. ${ang<TG?'Move the torch further from the normal.':'Move the torch closer to the normal.'}`)}};
  stage._w3=w;draw();sc.say(chal?'Move the torch so the reflected ray lights the target.':'Drag the torch along the arc.');ready()}
};

QLab.register({
id:'c10_mirror',code:'10-P1',title:'Reflection of light: the law of reflection',grade:10,subject:'Physics',emoji:'🪞',
hook:{title:'How does a mirror send light back?',text:'A torch beam hits a mirror and bounces away. Does it go anywhere, or is there a rule? Move the torch and measure both angles.'},
prior:'You know that light travels in straight lines and a mirror shows your image.',
guess:{q:'A ray hits a plane mirror at 30° to the normal (the line standing straight out of the mirror). At what angle does it leave?',options:['10°','30°','60°','90°'],answer:1,hint:'Think of a ball bouncing off a wall: it leaves at the same slant.',after:'Test it with real angles.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.angle(30),'30° in…',800],[S=>S.rec(),'…30° out. Save it.',700],[S=>S.angle(60),'Now 60° in…',800],[S=>S.rec(),'…60° out. Always equal.',900]],
why:['The ray that hits the mirror is the <span class="word">incident ray</span>; the one that bounces off is the <span class="word">reflected ray</span>.','Angles are measured from the <b>normal</b>, the line at 90° to the mirror, not from the mirror itself.','<b>Law of reflection:</b> angle of incidence = angle of reflection, and the incident ray, reflected ray and normal lie in the same plane.','A rough surface also obeys the law at every tiny bump, but the rays scatter in many directions. That is why a wall does not show your image.'],
check:[{q:'A ray strikes a mirror with angle of incidence 40°. The angle of reflection is…',options:['20°','40°','50°','80°'],answer:1,why:'The two angles are equal.',hint:'i = r.'},
 {q:'Angles of incidence and reflection are measured from…',options:['the mirror surface','the normal','the ceiling','the torch'],answer:1,why:'The normal is the reference line at 90° to the surface.',hint:'The dashed line.'},
 {q:'A ray hits a mirror along the normal (i = 0°). It…',options:['is absorbed','goes straight back','leaves at 90°','splits in two'],answer:1,why:'r = 0° too, so it retraces its path.',hint:'Try 0° in the experiment.'}],
challenge:{text:'A star target sits on the right. Aim the torch so the <b>reflected</b> ray lights it up.',win:'The target is at 50°, so the torch had to be at 50° on the other side.'},
real:['Periscopes use two mirrors to see over walls.','Car side mirrors and torches use reflection.','Dentists use small mirrors to see behind teeth.'],
words:{'Incident ray':'The ray that hits the surface.','Reflected ray':'The ray that bounces off.',Normal:'A line at 90° to the surface at the point of contact.','Law of reflection':'Angle of incidence equals angle of reflection.'}
});
})();
