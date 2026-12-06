(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A seedling with its roots, a lamp that can be moved left, right or above, and a pot that can be turned on its side'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const bx=W/2,by=P?390:320,Lmax=P?110:130;
 let light='top',side=false,g=0,busy=false,day=0,flags=new Set();
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gP=E('g',{},sc.gMain),gL=E('g',{},sc.gMain);
 const LP={left:[P?50:90,P?250:230],right:[W-(P?50:90),P?250:230],top:[bx,P?120:112]};
 function plant(){gP.innerHTML='';
  // soil block
  E('rect',{x:bx-70,y:by,width:140,height:P?70:80,rx:8,fill:'#8a5a3a',stroke:'#5a3a22','stroke-width':3},gP);E('rect',{x:bx-70,y:by,width:140,height:10,fill:'#6b4429'},gP);
  const dark=light==='off';
  const Ls=Lmax*(.35+.65*g)*(dark?1.35:1),col=dark?'#eef0a8':'#3fae4b';
  let phi=0;if(side)phi=90*(1-g);else if(light==='left')phi=-38*g;else if(light==='right')phi=38*g;
  const r=phi*Math.PI/180;
  // shoot: starts vertical (upright) or horizontal (side), curves toward target
  const st=side?Math.PI/2:0;const tip=[bx+Ls*Math.sin(r),by-Ls*Math.cos(r)],ctl=[bx+Ls*.5*Math.sin(st),by-Ls*.5*Math.cos(st)];
  E('path',{d:`M${bx} ${by} Q${ctl[0]} ${ctl[1]} ${tip[0]} ${tip[1]}`,fill:'none',stroke:col,'stroke-width':dark?5:8,'stroke-linecap':'round'},gP);
  const lc=dark?'#f3f5b8':'#4fc25a',lm=Math.min(1,g*1.3);if(!dark&&g>.2){E('ellipse',{cx:tip[0]-12,cy:tip[1]+2,rx:13*lm,ry:6*lm,fill:lc,transform:`rotate(-30 ${tip[0]-12} ${tip[1]+2})`},gP);E('ellipse',{cx:tip[0]+12,cy:tip[1]+2,rx:13*lm,ry:6*lm,fill:lc,transform:`rotate(30 ${tip[0]+12} ${tip[1]+2})`},gP)}
  if(dark&&g>.2)E('circle',{cx:tip[0],cy:tip[1],r:6,fill:'#e8e290'},gP);
  // root
  const Rl=(P?44:52)*(.4+.6*g),rphi=side?-90*(1-g):0,rr=rphi*Math.PI/180,rst=side?-Math.PI/2:0;
  const rt=[bx+Rl*Math.sin(-rr*-1*-1)*(side?1:0)+0,0];
  const ro=[bx+Rl*Math.sin(rr),by+10+Rl*Math.cos(rr)],rc=[bx+Rl*.5*Math.sin(rst),by+10+Rl*.5*Math.cos(rst)];
  E('path',{d:`M${bx} ${by+6} Q${rc[0]} ${rc[1]} ${ro[0]} ${ro[1]}`,fill:'none',stroke:'#f2e3c4','stroke-width':5,'stroke-linecap':'round'},gP);
  [[-.5,.55],[.5,.7]].forEach(([dx,t])=>{const px=bx+(rc[0]-bx)*0,mx=(bx+ro[0])/2,my=(by+ro[1])/2;E('line',{x1:mx,y1:my,x2:mx+dx*18,y2:my+10,stroke:'#f2e3c4','stroke-width':2.5},gP)});
  T(gP,bx,by+(P?60:70),side?'Pot on its side':'Pot upright',{'font-size':12,'font-weight':900,fill:'#f5e6d0',class:''});
  T(gP,bx+(P?96:110),by+(P?30:34),day?'Day '+day:'Day 0',{'font-size':P?13:16,'font-weight':900,fill:'#237a47',class:''})}
 function lamp(){gL.innerHTML='';if(light==='off')return;const p=LP[light];E('circle',{cx:p[0],cy:p[1],r:16,fill:'#fff6b8',stroke:'#e0a800','stroke-width':4},gL);E('rect',{x:p[0]-8,y:p[1]+(light==='top'?14:-24),width:16,height:10,rx:3,fill:'#8a6a3a'},gL);
  for(let k=-2;k<=2;k++){const tx=bx+k*18,ty=by-60+Math.abs(k)*8;E('line',{x1:p[0]+(light==='left'?18:light==='right'?-18:k*6),y1:p[1]+(light==='top'?18:k*6),x2:light==='top'?tx:bx+(light==='left'?-30:30),y2:light==='top'?ty:by-60+k*14,stroke:'#ffd84a','stroke-width':2,opacity:.45,'stroke-dasharray':'6 6'},gL)}
  T(gL,p[0],p[1]+(light==='top'?38:42),'Lamp',{'font-size':12,'font-weight':900,fill:'#8a5a00',class:''})}
 function ctl(){api.ctrl.querySelectorAll('[data-l]').forEach(b=>b.className=b.dataset.l===light?'pri':'');api.ctrl.querySelectorAll('[data-p]').forEach(b=>b.className=(b.dataset.p==='side')===side?'pri':'');const c=api.ctrl.querySelector('#fl');if(c){const t=[['left','Light from left: bends left'],['right','Light from right: bends right'],['dark','No light: tall, pale, weak'],['side','On its side: shoot up, root down']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${flags.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 const reset=()=>{g=0;day=0;plant();lamp();ctl()};
 sc.light=l=>{if(busy)return;light=l;side=false;L.snd.pop&&L.snd.pop();reset();sc.say(l==='off'?'Lamp off: complete darkness.':'Lamp '+l+'. Now grow the seedling.')};
 sc.pot=s=>{if(busy)return;side=s==='side';if(side)light='top';L.snd.pop&&L.snd.pop();reset();sc.say(side?'Pot turned on its side. Grow it and watch both shoot and root.':'Pot upright.')};
 sc.grow=async()=>{if(busy)return;busy=true;sc.say('Growing for 5 days…');for(let i=1;i<=10;i++){g=i/10;day=Math.ceil(i/2);plant();await sc.sleep(260)}busy=false;
  const k=side?'side':light==='left'?'left':light==='right'?'right':light==='off'?'dark':null;
  if(chal){if(light==='right')api.solved();else api.nope(light==='left'?'The shoot bent left, towards the lamp. To bend right the light must come from the right.':'The shoot grew upright. A shoot only bends if light comes from one side.')}
  else{if(k)flags.add(k);ctl();sc.say(light==='left'||light==='right'?'The shoot bent TOWARDS the light: positive phototropism.':light==='off'?'In the dark: tall, pale and weak (etiolated). It is searching for light.':side?'The shoot turned UP and the root turned DOWN: gravity effects (geotropism).':'Light from above: straight up.','ok');if(flags.size===4){api.award('did');api.ready()}}};
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make the shoot bend to the RIGHT.</b> Place the lamp, then grow.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Choose the light</b> (or turn the pot), then grow for 5 days. Tick all four.</p>')+'<div class="row"><button data-l="left">💡 Left</button><button data-l="right">💡 Right</button><button data-l="top">💡 Above</button><button data-l="off">🌑 Off</button></div>'+(chal?'':'<div class="row"><button data-p="up">Pot upright</button><button data-p="side">Pot on its side</button></div>')+'<div class="row"><button class="pri" id="gr">🌱 Grow 5 days</button></div>'+(chal?'':'<div id="fl"></div>');
 api.ctrl.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>sc.light(b.dataset.l));api.ctrl.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>sc.pot(b.dataset.p));api.ctrl.querySelector('#gr').onclick=()=>sc.grow();
 plant();lamp();ctl();sc.say(chal?'Which lamp position bends it right?':'Pick where the light comes from.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D seedling in a pot with a lamp you can drag to the left, right or above; the shoot bends towards the light and the pot can be turned on its side.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.light=q('light');sc.pot=q('pot');sc.grow=q('grow');
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make the shoot bend to the RIGHT.</b> Drag the lamp, then grow.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag the lamp</b> (or use the buttons, or turn the pot), then grow for 5 days. Tick all four.</p>')+'<div class="row"><button data-l="left">💡 Left</button><button data-l="right">💡 Right</button><button data-l="top">💡 Above</button><button data-l="off">🌑 Off</button></div>'+(chal?'':'<div class="row"><button data-p="up">Pot upright</button><button data-p="side">Pot on its side</button></div>')+'<div class="row"><button class="pri" id="gr">🌱 Grow 5 days</button></div>'+(chal?'':'<div id="fl"></div>');
 api.ctrl.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>sc.light(b.dataset.l));api.ctrl.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>sc.pot(b.dataset.p));api.ctrl.querySelector('#gr').onclick=()=>sc.grow();
 sc.say('Loading the 3D seedling…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f1f5ea 55%,#d9e4cf 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.85});
  const SPH=(g,a,b,c,x,y,z,mat)=>{const o=new T.Mesh(new T.SphereGeometry(1,16,12),mat);o.scale.set(a,b,c);o.position.set(x,y,z);g.add(o);return o};
  let light=chal?'top':'top',side=false,g=0,busy=false,day=0;const flags=new Set();
  const LX=P?2.7:4.2,LT=P?3.6:3.9,LY=.9;
  const LP={left:V(-LX,LY,0),right:V(LX,LY,0),top:V(0,LT,0)};
  const CY0=-1.3,CR=1.05,CH=1.3;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.4:8.8,P?4.5:8.9,.15,60),MAT(0xc9bca4,.9));fl.position.set(0,CY0-CH/2-.12,0);pivot.add(fl);
  // pot (cylinder, rotates)
  const potG=G();potG.position.set(0,CY0,0);pivot.add(potG);
  const wall=new T.Mesh(new T.CylinderGeometry(CR,CR*.82,CH,36),MAT(0xc8663a,.8));potG.add(wall);
  const rim=new T.Mesh(new T.CylinderGeometry(CR*1.08,CR*1.08,.18,36),MAT(0xb9582f,.8));rim.position.y=CH/2-.09;potG.add(rim);
  const soil=new T.Mesh(new T.CylinderGeometry(CR*.96,CR*.96,.08,36),MAT(0x5a3a22,.95));soil.position.y=CH/2-.02;potG.add(soil);
  let potA=0;const setPot=a=>{potA=a;potG.rotation.z=-a*Math.PI/2};
  const hold=G();pivot.add(hold);const hm=[MAT(0x3fae4b,.85),MAT(0x4fc25a,.85)];
  const stemM=MAT(0x3fae4b,.8),darkM=MAT(0xeef0a8,.8),rootM=MAT(0xf2e3c4,.9),leafM=MAT(0x4fc25a,.85),leafD=MAT(0xf3f5b8,.85);
  function clear(){while(hold.children.length){const o=hold.children.pop();o.geometry&&o.geometry.dispose()}}
  const tube=(a,b,c,r,m)=>{const ps=[];for(let i=0;i<=8;i++){const t=i/8,u=1-t;ps.push(V(u*u*a.x+2*u*t*b.x+t*t*c.x,u*u*a.y+2*u*t*b.y+t*t*c.y,0))}const cv=new T.CatmullRomCurve3(ps);const me=new T.Mesh(new T.TubeGeometry(cv,24,r,8,false),m);hold.add(me);return me};
  const dark=()=>light==='off';
  function plant(){clear();
   const gg=Math.max(.001,g),dk=dark();
   const Ls=2.6*(.35+.65*gg)*(dk?1.35:1);
   let phi=0;if(side)phi=90*(1-gg);else if(light==='left')phi=-38*gg;else if(light==='right')phi=38*gg;
   const r=phi*Math.PI/180,st=side?Math.PI/2:0;
   const top=side?V(CR*0+.7,CY0,0):V(0,CY0+.7,0),bot=side?V(-.7,CY0,0):V(0,CY0-.7,0);
   // shoot origin slightly inside the soil face
   const O=top.clone();
   const tip=V(O.x+Ls*Math.sin(r),O.y+Ls*Math.cos(r),0),ct=V(O.x+Ls*.5*Math.sin(st),O.y+Ls*.5*Math.cos(st),0);
   tube(O,ct,tip,dk?.05:.09,dk?darkM:stemM);
   if(gg>.2){const lm=Math.min(1,gg*1.3);
    if(!dk){[[-1,-.4],[1,.4]].forEach(([s,rz])=>{const lf=SPH(hold,.5*lm,.12*lm,.28*lm,tip.x+s*.38*lm,tip.y+.03,0,leafM);lf.rotation.z=-rz})}
    else{SPH(hold,.16,.16,.16,tip.x,tip.y,0,MAT(0xe8e290,.8))}}
   // root
   const Rl=1.6*(.4+.6*gg),rphi=side?-90*(1-gg):0,rr=rphi*Math.PI/180,rst=side?-Math.PI/2:0;
   const O2=bot.clone(),ro=V(O2.x+Rl*Math.sin(rr),O2.y-Rl*Math.cos(rr),0),rc=V(O2.x+Rl*.5*Math.sin(rst),O2.y-Rl*.5*Math.cos(rst),0);
   tube(O2,rc,ro,.06,rootM);
   [[-.5,.55],[.5,.75]].forEach(([dx,t])=>{const mx=O2.x+(ro.x-O2.x)*t,my=O2.y+(ro.y-O2.y)*t;tube(V(mx,my,0),V(mx+dx*.25,my-.08,0),V(mx+dx*.55,my-.22,0),.025,rootM)});
   dayEl.textContent='Day '+day}
  // lamp
  const lamp=G();pivot.add(lamp);
  const head=G();lamp.add(head);
  const hood=new T.Mesh(new T.CylinderGeometry(.55,.3,.55,28,1,true),new T.MeshStandardMaterial({color:0xd98f1a,roughness:.55,side:2}));hood.position.y=0;head.add(hood);
  const bulb=new T.Mesh(new T.SphereGeometry(.22,18,14),new T.MeshStandardMaterial({color:0xfff2b0,emissive:0xffd54a,emissiveIntensity:1,roughness:.4}));bulb.position.y=-.2;head.add(bulb);
  const cone=new T.Mesh(new T.CylinderGeometry(.16,.9,1,24,1,true),new T.MeshBasicMaterial({color:0xfff3a0,transparent:true,opacity:.2,depthWrite:false,side:2}));head.add(cone);
  const stem=new T.Mesh(new T.CylinderGeometry(.05,.05,1.2,10),MAT(0x6d5a45));lamp.add(stem);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));lamp.add(hit);w.draggables=[hit];
  let lp=LP.top.clone();
  function aim(){lamp.position.copy(lp);const tg=V(0,CY0+.9,0),d=tg.clone().sub(lp),len=d.length();
   // head's -y axis (bulb side) points at plant: rotate so local -y -> d
   head.quaternion.setFromUnitVectors(V(0,-1,0),d.clone().normalize());
   cone.scale.y=Math.max(.3,len-.6);cone.position.copy(d.clone().normalize().multiplyScalar((len-.6)/2+.45)).sub(V(0,0,0));cone.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize().negate());
   // stem from lamp up/away
   stem.position.copy(V(0,0,0));const away=lp.clone().normalize().multiplyScalar(.6);stem.position.set(away.x,away.y,0);stem.quaternion.setFromUnitVectors(V(0,1,0),away.clone().normalize());
   const on=!dark();bulb.material.emissiveIntensity=on?1:0;bulb.material.color.set(on?0xfff2b0:0x8a8570);cone.visible=on;dim.style.opacity=on?0:.5}
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:3px 12px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const dim=document.createElement('div');dim.style.cssText='position:absolute;inset:0;background:#0b1030;opacity:0;pointer-events:none;z-index:4;transition:opacity .4s';w.wrap.appendChild(dim);
  const dayEl=document.createElement('div');dayEl.style.cssText=css+'#9bd6b4';dayEl.textContent='Day 0';w.wrap.appendChild(dayEl);
  const potL=document.createElement('div');potL.style.cssText=css+'#e3c3ad';w.wrap.appendChild(potL);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?13.5:14,FY=P?.2:.5,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  w.loops.push((dt,t)=>{const s=w.toScreen(w.local(pivot.localToWorld(V(0,CY0-CH/2-.4,0))));potL.style.left=s.x+'px';potL.style.top=s.y+'px';potL.textContent=side?'Pot on its side':'Pot upright';
   const d=w.toScreen(w.local(pivot.localToWorld(V(CR+.9+(P?0:.4),CY0+.3,0))));dayEl.style.left=d.x+'px';dayEl.style.top=d.y+'px'});
  const ctl=()=>{api.ctrl.querySelectorAll('[data-l]').forEach(b=>b.className=b.dataset.l===light?'pri':'');api.ctrl.querySelectorAll('[data-p]').forEach(b=>b.className=(b.dataset.p==='side')===side?'pri':'');const c=api.ctrl.querySelector('#fl');if(c){const t=[['left','Light from left: bends left'],['right','Light from right: bends right'],['dark','No light: tall, pale, weak'],['side','On its side: shoot up, root down']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${flags.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}};
  const snapPos=()=>{const p=light==='off'?LP.top:LP[light];return p.clone()};
  const reset=()=>{g=0;day=0;lp=snapPos();aim();plant();ctl()};
  let dragging=false;
  w.onGrab=()=>{L.snd.pop&&L.snd.pop();if(busy)return false;dragging=true;return true};
  w.onMove=ray=>{const p=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!p)return;const q2=pivot.worldToLocal(p.clone());lp.set(Math.max(-LX-.6,Math.min(LX+.6,q2.x)),Math.max(.2,Math.min(LT+.5,q2.y)),0);aim()};
  w.onDrop=()=>{if(!dragging)return;dragging=false;let best='top',bd=1e9;for(const k of ['left','right','top']){const dd=lp.distanceTo(LP[k]);if(dd<bd){bd=dd;best=k}}
   if(light==='off'||best!==light||side){light=best;side=false;setPot(0)}lp=LP[best].clone();reset();sc.say('Lamp '+best+'. Now grow the seedling.')};
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(lp)));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(LP.right)));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({busy,light,side,g,flags:[...flags],day});
  real={light:async l=>{if(busy)return;light=l;side=false;setPot(0);L.snd.pop&&L.snd.pop();reset();sc.say(l==='off'?'Lamp off: complete darkness.':'Lamp '+l+'. Now grow the seedling.')},
   pot:async s=>{if(busy)return;side=s==='side';if(side)light='top';L.snd.pop&&L.snd.pop();g=0;day=0;lp=snapPos();aim();plant();ctl();const a0=potA,a1=side?1:0;for(let i=1;i<=8;i++){setPot(a0+(a1-a0)*i/8);await w.wait(40)}sc.say(side?'Pot turned on its side. Grow it and watch both shoot and root.':'Pot upright.')},
   grow:async()=>{if(busy)return;busy=true;sc.say('Growing for 5 days…');for(let i=1;i<=10;i++){g=i/10;day=Math.ceil(i/2);plant();await w.wait(260)}busy=false;
    const k=side?'side':light==='left'?'left':light==='right'?'right':light==='off'?'dark':null;
    if(chal){if(light==='right')api.solved();else api.nope(light==='left'?'The shoot bent left, towards the lamp. To bend right the light must come from the right.':'The shoot grew upright. A shoot only bends if light comes from one side.')}
    else{if(k)flags.add(k);ctl();sc.say(light==='left'||light==='right'?'The shoot bent TOWARDS the light: positive phototropism.':light==='off'?'In the dark: tall, pale and weak (etiolated). It is searching for light.':side?'The shoot turned UP and the root turned DOWN: gravity effects (geotropism).':'Light from above: straight up.','ok');if(flags.size===4){api.award('did');api.ready()}}}};
  stage._w3=w;reset();sc.say(chal?'Which lamp position bends it right?':'Drag the lamp, or pick where the light comes from.');ready()}
};

QLab.register({
id:'c10_tropism',code:'10-B6',title:'Plant movements: bending to light and gravity',grade:10,subject:'Biology',emoji:'🌻',
hook:{title:'Plants have no muscles or nerves. How do they turn towards the Sun?',text:'Plants respond to light and gravity with growth movements called tropisms, controlled by a chemical messenger called auxin. Grow seedlings under different lamps and see.'},
prior:'You know that plants grow upwards towards light and that roots grow into the soil.',
guess:{q:'A seedling grows near a window. Over several days its shoot bends…',options:['away from the window','towards the window','stays exactly straight','downwards'],answer:1,hint:'Plants need light for photosynthesis.',after:'Try different lamp positions.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.light('left'),'Lamp on the left.',800],[S=>S.grow(),'The shoot bends towards the light.',3200],[S=>S.light('off'),'Now complete darkness.',800],[S=>S.grow(),'Tall, pale and weak.',3200],[S=>S.pot('side'),'Pot on its side.',800],[S=>S.grow(),'Shoot turns up, root turns down.',3200]],
why:['A <span class="word">tropism</span> is a growth movement in response to a stimulus. Shoots show <b>positive phototropism</b> (towards light) and <b>negative geotropism</b> (away from gravity).','Roots show <b>positive geotropism</b> (towards gravity), so they grow down into the soil.','The messenger is the plant hormone <span class="word">auxin</span>. Light makes auxin move to the shaded side, where cells elongate more, so the shoot bends towards the light.','Plants kept in the dark grow tall, pale and weak as they search for light. Other hormones: gibberellins (stem growth), cytokinins (cell division), abscisic acid (stops growth).'],
check:[{q:'A shoot bends towards light. This is called…',options:['Geotropism','Positive phototropism','Hydrotropism','Negative phototropism'],answer:1,why:'Photo = light; positive = towards.',hint:'Towards light.'},
 {q:'Which hormone causes the bending?',options:['Insulin','Auxin','Adrenaline','Thyroxine'],answer:1,why:'Auxin moves to the shaded side and makes cells there grow longer.',hint:'Plant hormone.'},
 {q:'A seedling grown in complete darkness looks…',options:['short and dark green','tall, thin and pale','exactly like normal','dead at once'],answer:1,why:'It stretches searching for light (etiolation).',hint:'You saw it.'}],
challenge:{text:'Make the shoot <b>bend to the right</b>. Where must the lamp be?',win:'The shoot bends towards the light, so the lamp must be on the right.'},
real:['Sunflowers track the Sun (heliotropism).','Window plants lean outwards, so we turn pots regularly.','Roots follow gravity, so seeds sprout the right way up whichever way they fall.'],
words:{Tropism:'A growth movement in response to a stimulus.',Phototropism:'Bending towards or away from light.',Geotropism:'Growth response to gravity.',Auxin:'A plant hormone that makes cells grow longer.'}
});
})();
