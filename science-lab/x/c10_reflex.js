(function(){
const STEPS_G=[
[0,'Receptor (skin)','The skin of your fingertip has receptors that sense heat and pain. Heat from the pan is the stimulus. The receptors turn it into a tiny electrical signal called a nerve impulse.'],
[1,'Sensory neuron','A sensory neuron carries the impulse from the skin, up the arm and into the spinal cord. In an adult this nerve cell can be nearly a metre long.'],
[2,'Spinal cord (relay and control centre)','Inside the spinal cord a relay neuron passes the signal across to a motor neuron. The spinal cord is the control centre for this reflex, so the signal does not wait for the brain.'],
[3,'Motor neuron','The motor neuron carries the order out of the spinal cord and down the arm to the muscle.'],
[4,'Effector (biceps muscle)','The biceps is the effector. It contracts and bends your elbow, so your hand pulls away from the pan. All this takes a fraction of a second.'],
[5,'Brain','At the same time, other neurons carry the message up the spinal cord to the brain. Only now do you feel the pain and know what happened. The brain can also learn from it, and it can sometimes stop a reflex.']];
const STEPS_C=[
[0,'Detects the heat','This part notices the stimulus and starts the signal.'],
[1,'Carries the signal in','This nerve cell carries the signal from the skin to the spinal cord.'],
[2,'Passes the signal across','This part is the control centre. A relay neuron here passes the signal on without waiting for the brain.'],
[3,'Carries the order out','This nerve cell carries the order from the spinal cord to the muscle.'],
[4,'Makes the response','This part contracts and pulls the hand away.'],
[5,'Feels the pain, afterwards','This part gets the message a moment later and lets you feel the pain.']];
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'Cards of the reflex arc to drag into numbered boxes in the correct order'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const SET=chal?{stim:'💡 STIMULUS: a bright torch shines in your eye',resp:'👁️ RESPONSE: the pupil gets smaller',items:[['Retina','Receptor: detects the light','The retina has light-sensing cells. It is the receptor.'],['Optic nerve','Sensory neuron: carries the signal in','The optic nerve is the sensory neuron that carries the signal inward.'],['Brain stem','Relay: passes the signal across','The brain stem is the relay centre for this reflex.'],['Motor nerve','Motor neuron: carries the order out','The motor nerve carries the order outward to the muscle.'],['Iris muscle','Effector: makes the response','The iris muscle is the effector. It makes the pupil smaller.']]}
  :{stim:'🔥 STIMULUS: a hot pan touches your finger',resp:'🖐️ RESPONSE: your hand jerks away',items:[['Receptor (skin)','Detects heat','Skin receptors detect the heat. This is where every reflex starts.'],['Sensory neuron','Carries the signal in','The sensory neuron carries the message to the spinal cord.'],['Spinal cord','Relay: passes it across','The spinal cord is the relay. It acts without waiting for the brain.'],['Motor neuron','Carries the order out','The motor neuron carries the order out to the muscle.'],['Effector (muscle)','Makes the response','The muscle is the effector. It pulls the hand away.']]};
 const N=5,ord=[2,4,0,3,1],placed=new Array(N).fill(-1);let done=false,errs=0;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const sw=P?172:112,sh=P?44:56,gap=P?8:14,sx=i=>P?18:(W-(N*sw+(N-1)*gap))/2+i*(sw+gap),sy=i=>P?116+i*(sh+gap):168;
 const cw=P?150:108,ch=P?44:52,cX=k=>P?252:(W-(N*cw+(N-1)*12))/2+k*(cw+12),cY=k=>P?116+k*(ch+gap+2):306;
 const gS=E('g',{},sc.gMain),gC=E('g',{},sc.gMain);
 E('text',{x:W/2,y:P?102:100,'text-anchor':'middle','font-family':'Fredoka,system-ui','font-size':P?13:16,'font-weight':900,fill:'#c0281d'},gS).textContent=SET.stim;
 for(let i=0;i<N;i++){E('rect',{x:sx(i),y:sy(i),width:sw,height:sh,rx:10,fill:'#fff',stroke:'#b9a9ee','stroke-width':3,'stroke-dasharray':'6 5'},gS);E('circle',{cx:sx(i)+14,cy:sy(i)+14,r:11,fill:'#7d6bd6'},gS);E('text',{x:sx(i)+14,y:sy(i)+19,'text-anchor':'middle','font-family':'Fredoka,system-ui','font-size':13,'font-weight':900,fill:'#fff'},gS).textContent=i+1}
 E('text',{x:W/2,y:P?416:262,'text-anchor':'middle','font-family':'Fredoka,system-ui','font-size':P?13:16,'font-weight':900,fill:'#237a47'},gS).textContent=SET.resp;
 const slotOf={},cards=[];
 function card(k,ci){const [name,role]=SET.items[ci],g=E('g',{style:'cursor:grab;touch-action:none'},gC);cards[ci]={g,x:cX(k),y:cY(k),k,ci};
  E('rect',{width:cw,height:ch,rx:10,fill:'#ffe9a8',stroke:'#c99a00','stroke-width':3},g);T(g,cw/2,P?19:22,name,{'font-size':P?13:12,'font-weight':900,fill:'#4a3600',class:''});T(g,cw/2,P?35:40,P?'':role.replace(/^[^:]*: ?/,''),{'font-size':10,fill:'#6b5300',class:''});
  g.setAttribute('transform',`translate(${cards[ci].x},${cards[ci].y})`);
  let d=null;g.addEventListener('pointerdown',ev=>{if(done||placed.includes(ci))return;ev.preventDefault();g.setPointerCapture(ev.pointerId);const p=sc.pt(ev);d={ox:p.x-cards[ci].x,oy:p.y-cards[ci].y};gC.appendChild(g)});
  g.addEventListener('pointermove',ev=>{if(!d)return;const p=sc.pt(ev);g.setAttribute('transform',`translate(${p.x-d.ox},${p.y-d.oy})`)});
  const end=ev=>{if(!d)return;const p=sc.pt(ev);d=null;let best=-1,bd=70;for(let i=0;i<N;i++){const dd=Math.hypot(p.x-(sx(i)+sw/2),p.y-(sy(i)+sh/2));if(dd<bd){bd=dd;best=i}}
   if(best<0||placed[best]!==-1){back(ci);return}sc.put(ci,best)};g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end)}
 function back(ci){const c=cards[ci];c.g.setAttribute('transform',`translate(${c.x},${c.y})`)}
 sc.put=(ci,slot)=>{if(done||placed[slot]!==-1||placed.includes(ci))return;const c=cards[ci];
  if(ci===slot){placed[slot]=ci;c.g.setAttribute('transform',`translate(${sx(slot)+(sw-cw)/2},${sy(slot)+(sh-ch)/2})`);c.g.style.cursor='default';L.snd.ok&&L.snd.ok();sc.say('✅ '+SET.items[ci][2],'ok');
   if(placed.every(v=>v>=0)){done=true;api.say&&0;pulse()}}
  else{errs++;back(ci);L.snd.no&&L.snd.no();sc.say('Not there. '+SET.items[ci][1]+'. Which step does that happen at?','warn');if(chal&&errs>=3)api.nope('Think of the signal as a message travelling: it must be detected, travel in, be passed across, travel out, then make something happen.')}};
 async function pulse(){const dot=E('circle',{r:9,fill:'#ff7a00',stroke:'#fff','stroke-width':3},gC);for(let i=0;i<N;i++){const x=sx(i)+sw/2,y=sy(i)+sh/2;dot.setAttribute('cx',x);dot.setAttribute('cy',y);await sc.sleep(380)}dot.remove();sc.say('The signal went through the spinal cord only: a reflex is fast because it skips the brain\'s thinking.'.replace('spinal cord',chal?'brain stem':'spinal cord'),'ok');if(chal)api.solved();else{api.award('did');api.ready()}}
 ord.forEach((ci,k)=>card(k,ci));
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Pupil reflex.</b> Drag each part into the right box in order.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag each card</b> into the numbered box where it belongs.</p>')+'<div class="row"><button id="rs">↺ Start again</button></div>';
 api.ctrl.querySelector('#rs').onclick=()=>{if(done)return;placed.fill(-1);cards.forEach((c,ci)=>{c.g.style.cursor='grab';back(ci)});errs=0;sc.say('Cards back. Start again.')};
 sc.say(chal?'Light hits the eye. What happens first?':'The finger touches the hot pan. What is the first part to notice?')};

const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D body with a hand, arm, spinal cord and brain. Drag the glowing signal from the fingertip along the nerve to the spinal cord, back out to the arm muscle, and up to the brain.'});
 const P=sc.portrait;
 const STEPS=chal?STEPS_C:STEPS_G;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML=chal?'<p style="margin:0;font-size:14px"><b>Where does each job happen?</b> Drag the signal to the part that does the job shown at the top. Turn the body by dragging empty space.</p>':'<p style="margin:0;font-size:14px"><b>A hot pan touches the fingertip.</b> Drag the glowing signal to each part, in order. Turn the body by dragging empty space.</p>';
 sc.say('Loading the 3D body…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const M=await QLab.d3.models(T);
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef3f8 55%,#d9e3ee 100%)'});
  const P=sc.portrait,pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),A=(g,m,par)=>{const o=new T.Mesh(g,m);(par||pivot).add(o);return o};
  const TS=(c,x)=>w.gloss(c,Object.assign({roughness:.5,clearcoat:.3,clearcoatRoughness:.4,side:T.DoubleSide},x||{}));
  const curve=pts=>{const c=new T.CatmullRomCurve3(pts);c.arcLengthDivisions=800;return c};
  const bone=x=>TS(0xefe3c8,Object.assign({roughness:.55,clearcoat:.2},x||{}));
  const gx=M.geo;
  const samp=(g,k,f)=>{const a=g.attributes.position,o=[],seen={};for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),key=Math.round(x/k)+','+Math.round(y/k)+','+Math.round(z/k);if(seen[key])continue;seen[key]=1;const v=V(x,y,z);if(!f||f(v))o.push(v)}return o};
  const ped=A(new T.CylinderGeometry(2.0,2.15,.2,48),w.gloss(0x9fb1c4));ped.position.set(0,-3.95,0);
  const ring=A(new T.TorusGeometry(2.02,.04,12,64),w.gloss(0xffd34d,{metalness:.6,roughness:.25}));ring.rotation.x=Math.PI/2;ring.position.set(0,-3.85,0);
  /* body outline (faint torso) */
  const SK=(QLab.d3.skinRows&&QLab.d3.skinRows())||null;
  /* skeleton */
  A(gx('skull'),w.glass(0xefe3c8,.28,{side:T.DoubleSide,roughness:.5}));A(gx('mandible'),bone());
  A(gx('spine'),bone());A(gx('pelvis'),bone());A(gx('clavicles'),bone());
  A(gx('ribs'),bone({transparent:true,opacity:.5}));A(gx('sternum'),bone({transparent:true,opacity:.5}));A(gx('cartilage'),TS(0xcfe3e6,{transparent:true,opacity:.5}));
  A(gx('scapulaR'),bone());A(gx('humerus'),bone());
  const nb=(m,sc)=>{m.depthWrite=true;return m};
  /* forearm group: rotates about the elbow */
  const EP=V(-1.65,-.62,-.33);const fg=new T.Group();fg.position.copy(EP);pivot.add(fg);
  const inF=(g,m)=>{const o=new T.Mesh(g,m);o.position.copy(EP).negate();fg.add(o);return o};
  inF(gx('radius'),bone());inF(gx('ulna'),bone());inF(gx('hand'),TS(0xf0d9b8,{roughness:.5}));
  /* muscles */
  const bg=new T.Group();const BC=V(-1.51,.5,-.19);bg.position.copy(BC);pivot.add(bg);
  const bicM=w.glass(0xd9505c,.72,{side:T.DoubleSide,roughness:.45});const bic=new T.Mesh(gx('biceps'),bicM);bic.position.copy(BC).negate();bg.add(bic);
  const tri=A(gx('triceps'),w.glass(0xe39a9a,.45,{side:T.DoubleSide,roughness:.5}));A(gx('brachialis'),w.glass(0xc96a72,.5,{side:T.DoubleSide,roughness:.5}));
  /* brain: lobes in colour inside the glass skull */
  const lob=(n,c)=>{const m=w.glass(c,.9,{side:T.DoubleSide,roughness:.5});const o=A(gx(n),m);return m};
  const brainMats=[lob('brainF',0xf4a3b5),lob('brainP',0xffcf80),lob('brainT',0x8fc5ff),lob('brainC',0xe7a0e8),lob('cerebellum',0x9be8b6),lob('brainstem',0xffe08a)];
  const hull=A(gx('brainHull'),w.glass(0xf6c4cf,.16,{side:T.DoubleSide}));hull.renderOrder=1;
  /* spinal cord (hand-drawn tube along the spine's canal; the scan has no cord) */
  const CT=M.paths.cord.slice().sort((a,b)=>a[0]-b[0]);
  const czAt=y=>{if(y<=CT[0][0])return CT[0][1];if(y>=CT[CT.length-1][0])return CT[CT.length-1][1];for(let i=1;i<CT.length;i++)if(y<=CT[i][0]){const a=CT[i-1],b=CT[i],k=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}return -.28};
  const cordPts=[];for(let y=2.78;y>=-.15;y-=.2)cordPts.push(V(0,y,czAt(y)));
  const cord=curve(cordPts);
  const cordMat=w.glass(0xfff0b3,.95,{roughness:.4,emissive:0x000000});
  const cordMesh=A(new T.TubeGeometry(cord,60,.05,14,false),cordMat);cordMesh.renderOrder=3;
  /* nerves: blue = sensory (in), orange = motor (out) */
  const cE=y=>czAt(y);
  const fore=(t)=>{const y=-2.45+t*1.8;return V(-1.91+.23*t+.14,y,0-.41*t+.12)};
  const SENS=[V(-2.14,-3.45,.46),V(-2.08,-3.0,.3),V(-1.98,-2.5,.12)].concat([.1,.3,.5,.7,.9,1].map(fore)).concat([V(-1.5,-.4,-.22),V(-1.38,.2,-.33),V(-1.2,.9,-.35),V(-1.1,1.4,-.3),V(-.8,1.7,-.28),V(-.45,1.78,cE(1.78)+.05),V(-.1,1.78,cE(1.78))]);
  const MOT=[V(-.1,1.62,cE(1.62)),V(-.45,1.58,cE(1.62)+.1),V(-.9,1.4,-.12),V(-1.28,1.0,-.1),V(-1.42,.62,-.1),V(-1.5,.5,-.14)];
  const sensC=curve(SENS),motC=curve(MOT);
  const nm=(c,col)=>w.glass(col,.95,{roughness:.35,emissive:0x000000});
  const sMat=nm(0,0x4aa3ff),mMat=nm(0,0xff9a3c);
  /* sensory tube: the part below the elbow moves with the forearm */
  const sUp=curve(SENS.filter(p=>p.y>=-.62).slice(0)),sLo=curve(SENS.filter(p=>p.y<=-.6));
  const sensUp=A(new T.TubeGeometry(sUp,60,.028,10,false),sMat);sensUp.renderOrder=3;
  const sLoM=new T.Mesh(new T.TubeGeometry(sLo,40,.028,10,false),sMat);sLoM.position.copy(EP).negate();sLoM.renderOrder=3;fg.add(sLoM);
  const motM=A(new T.TubeGeometry(motC,50,.028,10,false),mMat);motM.renderOrder=3;
  /* relay neuron: a small glowing link inside the cord */
  const relay=A(new T.TorusGeometry(.045,.012,8,20),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8,depthTest:false}));relay.position.set(-.04,1.7,cE(1.7));relay.renderOrder=6;relay.rotation.y=Math.PI/2;
  /* hot pan: a flame at the fingertip */
  const flameTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='96px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🔥',64,70);return new T.CanvasTexture(c)})();
  const flame=new T.Sprite(new T.SpriteMaterial({map:flameTex,transparent:true,depthTest:false}));flame.scale.set(.55,.55,1);flame.position.copy(V(-2.2,-3.78,.55)).sub(EP);flame.renderOrder=12;fg.add(flame);
  const hotDisc=new T.Mesh(new T.CylinderGeometry(.42,.42,.06,32),w.gloss(0x4a4a52,{metalness:.5,roughness:.4,emissive:0x551100}));hotDisc.position.copy(V(-2.2,-3.88,.5)).sub(EP);fg.add(hotDisc);
  /* ORGANS to drop on */
  const hp=gx('hand').attributes.position;
  const recPts=samp(gx('hand'),.06,v=>v.y<-3.2);
  const ORG=[
   {name:'Receptor (skin)',pts:recPts,enter:V(-2.2,-3.55,.52)},
   {name:'Sensory neuron',pts:sensC.getPoints(36).filter(p=>p.y>-3.3&&p.y<1.7),enter:fore(.5)},
   {name:'Spinal cord',pts:cord.getPoints(40).filter(p=>p.y>1.2&&p.y<2.6),enter:V(0,1.78,cE(1.78))},
   {name:'Motor neuron',pts:motC.getPoints(24).filter(p=>p.y>.55&&p.y<1.5),enter:MOT[3]},
   {name:'Effector (biceps)',pts:samp(gx('biceps'),.1),enter:V(-1.5,.5,-.14)},
   {name:'Brain',pts:samp(gx('brainF'),.12).concat(samp(gx('brainP'),.12),samp(gx('brainT'),.12),samp(gx('cerebellum'),.12)),enter:V(0,3.55,-.12)}];
  const AN=[V(-2.3,-3.5,.5),V(-1.85,-1.8,-.1),V(.15,1.9,cE(1.9)),V(-1.2,1.15,-.12),V(-1.75,.15,-.2),V(.3,3.7,.3)];
  const SIDE=[-1,-1,1,-1,-1,1];
  const calls=ORG.map((o,i)=>w.callout(chal?'?':o.name,AN[i],SIDE[i])),labs=calls.map(c=>c.e);
  labs.forEach((e,i)=>{e.style.pointerEvents='auto';e.style.cursor='pointer';e.addEventListener('click',()=>{if(chal||done||busy||!STEPS[cur])return;if(STEPS[cur][0]===i){sc.put(cur,cur)}else{sc.say('Not that one yet. Tap or drag to the glowing part: '+ORG[STEPS[cur][0]].name+'.','bad')}})});
  const card=document.createElement('div');card.className='d3card '+(P?'row':'col');w.wrap.appendChild(card);
  const chips=STEPS.map((s,i)=>{const c=document.createElement('div');c.className='d3chip'+(i===0?' now':'');c.innerHTML=`<b>${i+1}</b><span>${chal?'Job '+(i+1):ORG[s[0]].name.replace(/ \(.*/,'')}</span>`;card.appendChild(c);return c});
  const btn=(txt,top,left)=>{const b=document.createElement('button');b.className='d3btn';b.textContent=txt;if(P){b.style.bottom='auto';b.style.left='auto';b.style.right='8px';b.style.top=top+'px'}else{b.style.left=left+'px'}w.wrap.appendChild(b);return b};
  const rb=btn('Reset view',70,10);rb.onclick=()=>{try{w.resetView()}catch(e){}};
  const cb=btn('Credits',104,108);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #e3d8ff;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.innerHTML='Bones, arm muscles and brain parts: <b>BodyParts3D</b>, &copy; The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/" target="_blank" rel="noopener">CC Attribution-Share Alike 2.1 Japan</a> (Mitsuhashi et al., 2009). Simplified for the web; one adult male scan. The <b>spinal cord and the nerves are simple drawn tubes</b>, because the scan has no nerve tissue. The brain is made of the scan\'s brain parts; the folds inside are not shown. Sizes are close to real but not exact, and real nerves branch much more.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  /* the signal */
  const ball=new T.Group();w.scene.add(ball);
  const SIG=0xffe04a;
  const bm=w.gloss(SIG,{roughness:.25,clearcoat:.8,emissive:0x8a5a00});ball.add(new T.Mesh(new T.SphereGeometry(.17,28,22),bm));
  const bglow=new T.Mesh(new T.SphereGeometry(.27,16,12),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthTest:false,depthWrite:false}));bglow.renderOrder=20;ball.add(bglow);
  const halo=new T.Mesh(new T.TorusGeometry(.27,.018,10,40),new T.MeshBasicMaterial({color:0xff7a00,transparent:true,opacity:.9,depthWrite:false}));ball.add(halo);
  const hit=new T.Mesh(new T.SphereGeometry(.42,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ball.add(hit);w.draggables=[hit];
  const home=P?V(1.3,-2.9,.9):V(2.6,-1.6,.9);ball.position.copy(home);ball.scale.setScalar(P?2.3:1.35);
  const SHIFT=P?0:1.2,FOC=(v,d)=>{const x=w.local(v);x.x+=P?0:SHIFT*d/9;w.focus(x,d)};
  w.edgeR=P?8:198;const FD=P?20:18.5,FY=.55,FULL=()=>w.focus(V(SHIFT*.5,FY,0),FD);
  w.resetView=()=>{FULL()};w.focus(V(SHIFT*.5,FY,0),FD,true);
  let cur=0,done=false,errs=0,busy=false,rest={w:home.clone(),loc:null};
  const mark=i=>chips[i]&&(chips[i].className='d3chip done');
  const setNow=()=>{chips.forEach((c,i)=>{if(i===cur&&!done)c.className='d3chip now'})};
  const mk=new T.Mesh(new T.SphereGeometry(.1,16,12),new T.MeshBasicMaterial({color:0xff7a00,transparent:true,opacity:.6,depthWrite:false,depthTest:false}));mk.renderOrder=15;mk.position.copy(ORG[0].enter);pivot.add(mk);
  let bend=0;const BEND=-1.1;
  const applyBend=b=>{bend=b;fg.rotation.x=BEND*b;const s=1+.2*b;bg.scale.set(s,1-.1*b,s)};
  const glowers=[[sMat,[.1,.4,1]],[mMat,[1,.5,.1]],[cordMat,[1,.8,.2]],[bicM,[1,.2,.2]]];
  let flash=[0,0,0,0,0,0],flameA=1;
  w.loops.push((dt,t)=>{
   halo.rotation.x=t*1.3;halo.rotation.y=t*.9;halo.visible=!done&&!busy&&!dragging;halo.material.opacity=.55+.4*Math.sin(t*4);
   const tgt=(!chal&&!done&&STEPS[cur])?STEPS[cur][0]:-1;const k=.2+.15*Math.sin(t*5);
   mk.visible=tgt===0;mk.scale.setScalar(1+.35*Math.sin(t*5));
   const em=(m,c,on)=>m.emissive.setRGB(on?c[0]*k:0,on?c[1]*k:0,on?c[2]*k:0);
   em(sMat,[.1,.4,1],tgt===1||flash[1]>0);em(mMat,[1,.5,.1],tgt===3||flash[3]>0);em(cordMat,[1,.8,.2],tgt===2||flash[2]>0);em(bicM,[1,.2,.2],tgt===4||flash[4]>0);
   brainMats.forEach(m=>em(m,[1,.4,.7],tgt===5||flash[5]>0));
   for(let i=0;i<6;i++){if(flash[i]>0)flash[i]-=dt;const pe=(!chal&&!done&&!busy&&!dragging&&STEPS[cur]&&STEPS[cur][0]===i)?'auto':'none';if(labs[i].style.pointerEvents!==pe)labs[i].style.pointerEvents=pe}
   flame.material.opacity=flameA;flame.scale.setScalar((.5+.06*Math.sin(t*9))*(flameA>0?1:0)+.001);hotDisc.visible=flameA>0;
   relay.visible=tgt===2||flash[2]>0;relay.rotation.z=t*2});
  const attach=()=>{if(ball.parent!==pivot)pivot.attach(ball)};
  const moveTo=(v,ms)=>{attach();const a=ball.position.clone();return w.tween(k=>ball.position.lerpVectors(a,v,k),ms)};
  const scaleTo=(s,ms)=>{const a=ball.scale.x;return w.tween(k=>ball.scale.setScalar(a+(s-a)*k),ms)};
  const along=(c,ms,t0,t1)=>{attach();t0=t0||0;t1=t1==null?1:t1;return w.tween(k=>ball.position.copy(c.getPointAt(t0+(t1-t0)*k)),ms,true)};
  const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n||18)}catch(e){}};
  const wp=v=>pivot.localToWorld(v.clone());
  const scene_=b=>{w.scene.attach(b)};
  const bendTo=(b,ms)=>{const a=bend;return w.tween(k=>applyBend(a+(b-a)*k),ms,true)};
  const fx=async o=>{
   buzz(24);
   if(o===0){FOC(V(-2,-3.0,.3),4.2);w.burst(wp(ORG[0].enter),0xff8a1a,12,{s:.04,v:.5,up:.3,g:-.2,life:1.0});L.snd.fizz&&L.snd.fizz();await w.wait(500)}
   if(o===1){FOC(V(-1.6,-1.3,0),6.2);await along(sensC,2400,.02,.98);L.snd.pop&&L.snd.pop()}
   if(o===2){FOC(V(-.3,1.9,-.2),4.4);flash[2]=3;await moveTo(V(-.05,1.7,cE(1.7)),350);w.burst(wp(V(0,1.72,cE(1.72))),0xffd34d,12,{s:.04,v:.5,up:.2,g:-.1,life:1.1});L.snd.pop&&L.snd.pop();await w.wait(700);await moveTo(V(-.1,1.62,cE(1.62)),500)}
   if(o===3){FOC(V(-.9,1.0,-.1),6.4);await along(motC,2000,0,1);L.snd.pop&&L.snd.pop()}
   if(o===4){FOC(V(-1.7,-.5,.2),7.2);flash[4]=3;L.snd.whoosh&&L.snd.whoosh();flameA=1;await bendTo(1,520);flameA=0;w.burst(wp(V(-1.5,.5,-.1)),0xff6b6b,10,{s:.04,v:.4,up:.2,g:-.1,life:1.0});await w.wait(900);}
   if(o===5){FOC(V(0,2.6,-.2),6.8);bendTo(0,1100);flash[5]=3;await along(cord,2600,.55,.0);L.snd.whoosh&&L.snd.whoosh();await moveTo(ORG[5].enter,500);w.burst(wp(ORG[5].enter),0xff8fc7,16,{s:.05,v:.7,up:.4,g:-.3,life:1.3});L.snd.pop&&L.snd.pop();await w.wait(500)}
   buzz(30)};
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-1+Math.random()*3,0+Math.random()*3,.8),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}buzz([40,60,40])};
  real=async(step,slot)=>{
   if(done||busy)return;
   if(step!==cur||slot!==step){errs++;L.snd.no&&L.snd.no();buzz(60);const hint=chal?'Which part does this job? Think of the message travelling: detect, carry in, pass across, carry out, act, and only then feel it.':'Not there. Follow the signal: skin, sensory neuron, spinal cord, motor neuron, muscle, brain.';sc.say(hint,'bad');if(chal&&errs>=3)api.nope('The message is detected, carried in, passed across in the spinal cord, carried out, and the muscle acts. The brain feels it afterwards.');return}
   busy=true;const o=STEPS[step][0];L.snd.drop&&L.snd.drop();
   await moveTo(ORG[o].enter,400);
   sc.say(STEPS[step][1]+': '+STEPS[step][2],'ok');
   await fx(o);mark(step);if(labs[o]){if(!chal)labs[o].className='d3lab done';else{labs[o].textContent=ORG[o].name;labs[o].className='d3lab done'}}
   rest={w:null,loc:ball.position.clone()};cur++;busy=false;setNow();if(cur<STEPS.length)FULL();
   if(cur>=STEPS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! The signal went skin, sensory neuron, spinal cord, motor neuron, muscle, so the hand moved before the brain was told. That shortcut is a reflex arc.','ok')}}
   else if(!chal){sc.say(STEPS[step][1]+' done. Next: drag the signal to the '+ORG[STEPS[cur][0]].name.toLowerCase()+'.','ok')}
   else sc.say('Job '+(cur+1)+': '+STEPS[cur][1]+'. Which part does this?')};
  let dragging=false,gs=1;const off=V(0,.55,0);
  w.onGrab=()=>{if(done||busy)return false;dragging=true;gs=ball.scale.x;scene_(ball);ball.scale.setScalar(gs*1.12);L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,ball.position);if(p)ball.position.copy(p.add(off))};
  const back=async()=>{ball.scale.setScalar(gs);const to=rest.loc?wp(rest.loc):rest.w;const a=ball.position.clone();await w.tween(k=>ball.position.lerpVectors(a,to,k),350);if(rest.loc)attach()};
  const pick=sp=>{let bi=-1,bd=1e9;
   ORG.forEach((o,i)=>o.pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}));
   return{bi,bd}};
  w.pick=pick;w._t={ball,pivot,FOC,fg,applyBend};
  w.onDrop=async()=>{dragging=false;const sp=w.toScreen(ball.position);const th=Math.max(46,Math.min(w.W,w.H)*.09);let{bi,bd}=pick(sp);
   const want=STEPS[cur]?STEPS[cur][0]:-1;if(want>=0&&want!==bi){let m=1e9;ORG[want].pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<m)m=d});if(m<=th*.5){bi=want;bd=m}}
   w.last={bi,bd,th,want,cur,busy,done};
   if(bd>th){await back();return}
   const step=STEPS.findIndex(q=>q[0]===bi);
   if(step<0){await back();return}
   if(step===cur){ball.scale.setScalar(gs);await sc.put(step,step)}else{await back();await sc.put(step,step)}};
  sc.say(chal?'Job 1: '+STEPS[0][1]+'. Which part does this?':'A hot pan touches the fingertip. Drag the glowing signal to the part that notices the heat first.');
  w.ballScreen=()=>w.toScreen(ball.position);w.anchor=i=>w.toScreen(w.local(ORG[i].pts[Math.floor(ORG[i].pts.length/2)]));w.dbg=()=>({cur,busy,done,errs,last:w.last});stage._w3=w;ready()}
};
QLab.register({
id:'c10_reflex',code:'10-B3',title:'Control and coordination: the reflex arc',grade:10,subject:'Biology',emoji:'⚡',
hook:{title:'You touch something hot and pull your hand away before you even feel the pain. How?',text:'A fast shortcut called the reflex arc skips the thinking part. Follow the signal through a real 3D body.'},
prior:'You know that nerves carry messages and that the brain controls the body.',
guess:{q:'You touch a hot pan. Your hand jerks away before you feel pain. The message first reached…',options:['the brain, then the hand','the spinal cord, which sent the order to the hand','the heart','the stomach'],answer:1,hint:'It is a shortcut that saves time.',after:'Follow the signal to see every step.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),'First the receptor in the skin notices the heat.',1000],[S=>S.put(1,1),'The sensory neuron carries the message in.',1000],[S=>S.put(2,2),'The spinal cord passes it straight across.',1000],[S=>S.put(3,3),'The motor neuron carries the order out.',1000],[S=>S.put(4,4),'The muscle pulls the hand away.',1000],[S=>S.put(5,5),'Only then does the brain get the message and you feel the pain.',1000]],
why:['A <span class="word">reflex action</span> is quick, automatic and involuntary. You do not decide to do it.','Path: <b>Stimulus → Receptor → Sensory neuron → Spinal cord (relay) → Motor neuron → Effector → Response</b>. This is the <span class="word">reflex arc</span>.','The signal goes through the spinal cord without waiting for the brain, so it is faster. The brain is told at the same time, and that is when you feel the pain.','Voluntary actions (like writing) involve the brain deciding. Reflexes protect us from danger: blinking, coughing, knee jerk. The brain can sometimes stop a reflex.'],
check:[{q:'Which part carries the message from the receptor to the spinal cord?',options:['Motor neuron','Sensory neuron','Muscle','Skin'],answer:1,why:'Sensory neurons carry messages in.',hint:'Sensory = senses.'},
 {q:'Why is a reflex action fast?',options:['The brain thinks quickly','The signal skips the brain\'s thinking and goes through the spinal cord','Muscles are strong','Nerves are short'],answer:1,why:'The relay in the spinal cord gives a shortcut.',hint:'A shortcut.'},
 {q:'Which is a reflex action?',options:['Writing a letter','Blinking when dust flies at your eye','Riding a bicycle','Doing sums'],answer:1,why:'Blinking is automatic and protective.',hint:'Not decided by you.'},
 {q:'In the hot pan reflex, which part is the effector?',options:['The skin','The spinal cord','The biceps muscle','The brain'],answer:2,why:'The effector is the muscle or gland that makes the response.',hint:'It makes the hand move.'}],
challenge:{text:'Each job below happens in one part of the reflex arc. Drag the signal to the part that does the job.',win:'Receptor, sensory neuron, spinal cord, motor neuron, muscle, and only afterwards the brain.'},
real:['Doctors tap your knee to test if your reflexes and nerves work.','Reflexes help a baby feed and grip from the day it is born.','Pulling your foot off a thorn happens before you feel it.'],
words:{Reflex:'A quick automatic response to a stimulus.',Receptor:'A cell or organ that detects a stimulus.',Neuron:'A nerve cell.',Effector:'A muscle or gland that makes the response.'}
});
})();
