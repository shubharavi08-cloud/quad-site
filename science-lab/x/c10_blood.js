(function(){
const build2=function(api){
 const chal=!!api.challenge;
 const A=[["Vena cava","Brings blood back","Veins bring blood with little oxygen back to the heart through the vena cava."],["Right atrium","Collects returning blood","The right atrium receives blood from the body."],["Right ventricle","Pumps to the lungs","The right ventricle pumps blood to the lungs."],["Lungs","Picks up oxygen","In the lungs blood gives out CO₂ and takes in oxygen."],["Left atrium","Receives oxygen-rich blood","The left atrium collects blood from the lungs."],["Left ventricle","Pumps to the body","The thick-walled left ventricle pumps blood round the whole body."]],B=[["Aorta","Biggest artery","The aorta carries oxygen-rich blood out of the heart."],["Arteries","Branch out","Arteries carry blood away from the heart to organs."],["Capillaries","Exchange with cells","Thin capillaries pass oxygen and food to cells and take away CO₂."],["Veins","Blood goes back","Veins carry blood back to the heart."],["Vena cava","Large vein","The vena cava is the big vein entering the right atrium."]];
 QLab.kit.order(api,chal?{stim:"❤️ START: blood leaves the left ventricle",resp:"🔁 END: blood is back at the right atrium",items:B,prompt:"Follow the blood after it leaves the heart. Drag each in order.",first:"Which vessel leaves the left ventricle?",hint:'Think about what must happen first.',done(){api.solved()},fail(){api.nope('Start from the first event and follow what happens next.')}}
  :{stim:"🩸 START: blood returning from the body (low oxygen)",resp:"💪 END: oxygen-rich blood leaves for the body",items:A,prompt:'Drag each card into the numbered box in the right order.',first:'Which step comes first?',hint:'Think about what must happen first.',done(sc){api.award('did');api.ready();sc.say('All in order. Well done!','ok')}});
};

const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D heart, lungs and blood vessels. Drag the blood drop through the heart, the lungs and the body in order.'});
 const P=sc.portrait;
 const STEPS=chal?[[1,'Receives blood from the body','Low-oxygen blood returns here from the whole body.'],[2,'Pumps blood to the lungs','The right ventricle sends blood to the lungs.'],[3,'Blood picks up oxygen','In the lungs blood gives out carbon dioxide and takes in oxygen.'],[4,'Receives oxygen-rich blood','Blood from the lungs collects here.'],[5,'Pumps blood to the whole body','The thick left ventricle pumps blood round the body.']]
  :[[0,'Vena cava','Two big veins, the superior vena cava (from the head and arms) and the inferior vena cava (from the belly and legs), bring blood with little oxygen back to the heart. Blue means low oxygen.'],[1,'Right atrium','The right atrium collects the returning blood. The tricuspid valve then opens into the right ventricle. Valves make blood flow one way only.'],[2,'Right ventricle','The right ventricle pumps blood through the pulmonary valve to the lungs. It pushes at about 25 mmHg, a gentle push, because the lungs are close. A wall (the septum) keeps right and left sides apart.'],[3,'Lungs','The pulmonary artery carries blood to the lungs. It is the one artery that carries low-oxygen blood. In the lungs blood gives out carbon dioxide and takes in oxygen, so it turns bright red.'],[4,'Left atrium','The pulmonary veins bring the oxygen-rich blood to the left atrium. They are the veins that carry oxygen-rich blood. The mitral valve then opens into the left ventricle.'],[5,'Left ventricle','The left ventricle pumps blood through the aortic valve to the whole body at about 120 mmHg. Its wall is much thicker than the right ventricle because it pushes against the whole body.'],[6,'Aorta and body','The aorta, the biggest artery, carries blood to every organ. In the tiny capillaries blood gives out oxygen and food and turns blue again. Veins then bring it back to the right atrium.']];
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML=chal?'<p style="margin:0;font-size:14px"><b>Where does each job happen?</b> Drag the blood drop to the part of the heart or body that does the job shown at the top. Turn the body by dragging empty space.</p>':'<p style="margin:0;font-size:14px"><b>Drag the blood drop</b> into the vena cava, then follow it round the heart, lungs and body. Drag empty space to turn the body.</p>';
 sc.say('Loading the 3D heart…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const M=await QLab.d3.models(T),PA=M.paths,BP=PA.blood;
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef3f8 55%,#d9e3ee 100%)'});w.renderer.localClippingEnabled=true;const CUT=[new T.Plane(new T.Vector3(0,0,-1),.2)];
  const P=sc.portrait,pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),A=(g,m)=>{const o=new T.Mesh(g,m);pivot.add(o);return o};
  /* REAL ANATOMY from BodyParts3D (DBCLS, CC BY-SA 2.1 JP). 1 unit = 12.5 cm. The heart wall is split into its four chambers by the valves (tricuspid, mitral, pulmonary) and the vessels that enter each one. */
  const TS=(c,x)=>w.gloss(c,Object.assign({roughness:.45,clearcoat:.4,clearcoatRoughness:.4,side:T.DoubleSide},x||{}));
  const cv=a=>a.map(p=>V(p[0],p[1],p[2]));
  const curve=pts=>{const c=new T.CatmullRomCurve3(pts);c.arcLengthDivisions=1500;return c};
  const part=(n,mat)=>A(M.geo(n),mat);
  const samp=(n,k,f)=>{const g=M.geo(n),a=g.attributes.position,o=[],seen={};for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),key=Math.round(x/k)+','+Math.round(y/k)+','+Math.round(z/k);if(seen[key])continue;seen[key]=1;const v=V(x,y,z);if(!f||f(v))o.push(v)}return o};
  const hintMats=[[],[],[],[],[],[],[]];
  const ped=A(new T.CylinderGeometry(1.75,1.9,.2,48),w.gloss(0x9fb1c4));ped.position.set(0,-3.5,0);
  const ring=A(new T.TorusGeometry(1.77,.04,12,64),w.gloss(0xffd34d,{metalness:.6,roughness:.25}));ring.rotation.x=Math.PI/2;ring.position.set(0,-3.4,0);
  /* body wall, front opened */
  const SK=PA.skin.filter(r=>r[0]<=2.45),RXM=[[-3.1,1.3],[-2.5,1.38],[-1.5,1.27],[-.5,1.2],[.5,1.25],[1.3,1.35],[1.9,1.22],[2.2,.62],[2.45,.52]];
  const rxAt=y=>{for(let i=1;i<RXM.length;i++)if(y<=RXM[i][0]){const a=RXM[i-1],b=RXM[i],k=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}return RXM[RXM.length-1][1]};
  const NA=40,sp_=[],si_=[];SK.forEach((r,i)=>{const a=SK[Math.max(0,i-1)],b=SK[Math.min(SK.length-1,i+1)],cz=(a[2]+r[2]+b[2])/3,rz=(a[4]+r[4]+b[4])/3;for(let k=0;k<=NA;k++){const t=k/NA*Math.PI*2;sp_.push(Math.sin(t)*rxAt(r[0]),r[0],cz+Math.cos(t)*rz)}});
  for(let i=0;i<SK.length-1;i++)for(let k=0;k<NA;k++){const a=i*(NA+1)+k,b=a+NA+1;si_.push(a,b,a+1,b,b+1,a+1)}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(sp_),3));sg.setIndex(si_);sg.computeVertexNormals();
  const wallO=A(sg,TS(0xf0c4a6,{roughness:.7,clearcoat:.08,clippingPlanes:CUT}));wallO.scale.set(1.03,1,1.03);
  A(sg,TS(0xd98d7c,{roughness:.8,clearcoat:.05,side:T.BackSide,clippingPlanes:CUT}));
  /* bones */
  const bone=(x)=>TS(0xefe3c8,Object.assign({roughness:.55,clearcoat:.2},x||{}));
  part('skull',bone());part('mandible',bone());part('teethU',TS(0xfffdf6));part('teethL',TS(0xfffdf6));part('spine',bone({clippingPlanes:[]}));part('pelvis',bone());
  part('ribs',bone({clippingPlanes:CUT}));part('cartilage',TS(0xcfe3e6,{clippingPlanes:CUT}));part('clavicles',bone({clippingPlanes:CUT}));part('sternum',bone({clippingPlanes:CUT}));
  part('trachea',w.glass(0xaebbd8,.55,{side:T.DoubleSide}));
  /* lungs (see-through so the lung vessels show) */
  const lungMat=()=>w.glass(0xe9a9b6,.2,{side:T.DoubleSide,roughness:.5});
  const lR=part('lungR',lungMat()),lL=part('lungL',lungMat());lR.renderOrder=3;lL.renderOrder=3;
  /* heart: four chambers + vessels. Blue = low oxygen, red = rich in oxygen (textbook colours). */
  const BL=0x3b6bff,BD=0x2646c8,RD=0xe0303f,RL=0xff7b7b;
  const hg=new T.Group();pivot.add(hg);const hc=V(.17,.86,.1);hg.position.copy(hc);
  const ch={};[['RA','heartRA',0x5d8bff],['RV','heartRV',BD],['LA','heartLA',RL],['LV','heartLV',0xd6202a]].forEach(([k,n,c])=>{const g=M.geo(n);g.translate(-hc.x,-hc.y,-hc.z);const mt=TS(c,{roughness:.35,clearcoat:.6});const m=new T.Mesh(g,mt);hg.add(m);ch[k]=m;});
  const vm=(c)=>TS(c,{roughness:.4});
  part('aorta',vm(0xd02d3c));part('svc',vm(BL));part('ivc',vm(BL));part('brachV',vm(BL));part('pulmA',vm(BL));part('pulmV',vm(RD));
  part('carotids',vm(0xd02d3c));part('subclav',vm(0xd02d3c));part('iliacA',vm(0xd02d3c));part('iliacV',vm(BL));
  /* gut capillary bed (where blood gives its oxygen to the body) */
  part('jejunum',TS(0xf59a86,{opacity:1}));part('ileum',TS(0xf59a86));part('colon',TS(0xd98a3d));
  /* routes (centre lines traced from the scan; every point checked to lie inside its vessel) */
  const R={};Object.keys(BP).forEach(k=>R[k]=curve(cv(BP[k])));
  const join=(...ks)=>curve(ks.flatMap((k,i)=>cv(BP[k]).slice(i?1:0)));
  const ORG=[
   {name:'Vena cava',pts:samp('svc',.05).concat(samp('brachV',.06),samp('ivc',.08)),enter:cv(BP.svc)[0]},
   {name:'Right atrium',pts:samp('heartRA',.06),enter:cv(BP.ra)[1]},
   {name:'Right ventricle',pts:samp('heartRV',.06),enter:cv(BP.rv)[1]},
   {name:'Lungs',pts:samp('lungR',.16,v=>v.x<-.3).concat(samp('lungL',.16,v=>v.x>.4)),enter:cv(BP.pa)[2]},
   {name:'Left atrium',pts:samp('heartLA',.06),enter:cv(BP.la)[0]},
   {name:'Left ventricle',pts:samp('heartLV',.06),enter:cv(BP.lv)[0]},
   {name:'Aorta and body',pts:samp('aorta',.08).concat(samp('iliacA',.06),samp('carotids',.06)),enter:cv(BP.asc)[1]}];
  const DECOY=[];
  /* labels and journey card */
  const SIDE=[-1,-1,1,-1,1,1,1],AN=[V(-.12,1.55,.06),V(-.14,.72,.25),V(.28,.78,.5),V(-.75,1.1,.3),V(.42,1.12,-.1),V(.42,.55,.45),V(.07,1.5,.08)];
  const calls=ORG.map((o,i)=>w.callout(chal?'?':o.name,AN[i],SIDE[i])),labs=calls.map(c=>c.e);
  labs.forEach((e,i)=>{e.style.pointerEvents='auto';e.style.cursor='pointer';e.addEventListener('click',()=>{if(chal||done||busy||!STEPS[cur])return;if(STEPS[cur][0]===i){sc.put(cur,cur)}else{sc.say('Not that one yet. Tap or drag to the glowing part: '+ORG[STEPS[cur][0]].name+'.','bad')}})});

  const card=document.createElement('div');card.className='d3card '+(P?'row':'col');w.wrap.appendChild(card);
  const chips=STEPS.map((s,i)=>{const c=document.createElement('div');c.className='d3chip'+(i===0?' now':'');c.innerHTML=`<b>${i+1}</b><span>${chal?'Job '+(i+1):ORG[s[0]].name}</span>`;card.appendChild(c);return c});
  const rb=document.createElement('button');rb.className='d3btn';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}rb.textContent='Reset view';rb.onclick=()=>{try{w.resetView()}catch(e){}};w.wrap.appendChild(rb);
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else{cb.style.left='108px'}
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #e3d8ff;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.innerHTML='Organs, bones and vessels: <b>BodyParts3D</b>, &copy; The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/" target="_blank" rel="noopener">CC Attribution-Share Alike 2.1 Japan</a> (Mitsuhashi et al., Nucleic Acids Res. 2009). The four heart chambers were separated from the scanned heart wall using the valves. Models were simplified for the web. Blue = blood low in oxygen, red = rich in oxygen.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cb);w.wrap.appendChild(cr);
  /* the blood drop */
  const ball=new T.Group();w.scene.add(ball);
  const bm=w.gloss(BL,{roughness:.25,clearcoat:.8,emissive:0x101a55});ball.add(new T.Mesh(new T.SphereGeometry(.17,28,22),bm));
  const bglow=new T.Mesh(new T.SphereGeometry(.27,16,12),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthTest:false,depthWrite:false}));bglow.renderOrder=20;ball.add(bglow);
  const halo=new T.Mesh(new T.TorusGeometry(.27,.018,10,40),new T.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.9,depthWrite:false}));ball.add(halo);
  const hit=new T.Mesh(new T.SphereGeometry(.42,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ball.add(hit);w.draggables=[hit];
  const home=P?V(-.4,2.15,.9):V(2.2,1.9,.9);ball.position.copy(home);ball.scale.setScalar(1.35);
  const SHIFT=P?0:1.6,FOC=(v,d)=>{const x=w.local(v);x.x+=SHIFT;w.focus(x,d)};
  w.edgeR=P?8:198;const FD=P?7.2:8.6,FY=P?.95:.95,FULL=()=>w.focus(V(SHIFT,FY,0),FD);
  w.resetView=()=>{FULL()};w.focus(V(SHIFT,FY,0),FD,true);
  let cur=0,done=false,errs=0,busy=false,rest={w:home.clone(),loc:null};
  const mark=i=>chips[i]&&(chips[i].className='d3chip done');
  const setNow=()=>{chips.forEach((c,i)=>{if(i===cur&&!done)c.className='d3chip now'})};
  let beat=0.9;const bc=new T.Color();
  w.loops.push((dt,t)=>{
   halo.rotation.x=t*1.3;halo.rotation.y=t*.9;halo.visible=!done&&!busy&&!dragging;halo.material.opacity=.55+.4*Math.sin(t*4);
   const ph=(t*beat*Math.PI*2)%(Math.PI*2),s=Math.max(0,Math.sin(ph))**3;hg.scale.setScalar(1+.035*s);
   const tgt=(!chal&&!done&&STEPS[cur])?STEPS[cur][0]:-1;const hl={1:ch.RA,2:ch.RV,4:ch.LA,5:ch.LV};Object.values(ch).forEach(m=>m.material.emissive.setRGB(0,0,0));if(hl[tgt]){const k=.16+.14*Math.sin(t*5);hl[tgt].material.emissive.setRGB(k,k*.8,k*.1)}
   const br=Math.sin(t*1.5);lR.scale.set(1+.012*br,1+.02*br,1+.012*br);lL.scale.set(1+.012*br,1+.02*br,1+.012*br)});
  const attach=()=>{if(ball.parent!==pivot)pivot.attach(ball)};
  const moveTo=(v,ms)=>{attach();const a=ball.position.clone();return w.tween(k=>ball.position.lerpVectors(a,v,k),ms)};
  const scaleTo=(s,ms)=>{const a=ball.scale.x;return w.tween(k=>ball.scale.setScalar(a+(s-a)*k),ms)};
  const colorTo=(hex,ms)=>{const a=bm.color.clone(),b=new T.Color(hex);return w.tween(k=>bm.color.lerpColors(a,b,k),ms)};
  const along=(c,ms,t0,t1)=>{attach();t0=t0||0;t1=t1==null?1:t1;return w.tween(k=>ball.position.copy(c.getPointAt(t0+(t1-t0)*k)),ms,true)};
  const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n||18)}catch(e){}};
  const wp=v=>pivot.localToWorld(v.clone());
  const squeeze=async(m,ms)=>{await w.tween(k=>{const s=Math.sin(k*Math.PI);m.scale.setScalar(1-.1*s)},ms);m.scale.setScalar(1)};
  const scene_=b=>{w.scene.attach(b)};
  /* every stop has motion, sound, particles, buzz */
  const fx=async o=>{
   buzz(24);
   if(o===0){FOC(V(-.1,1.35,.1),6.2);await Promise.all([scaleTo(.6,300),along(R.svc,1500)]);L.snd.whoosh&&L.snd.whoosh()}
   if(o===1){FOC(V(0,.9,.15),5.2);await Promise.all([along(R.ra,1300),squeeze(ch.RA,1300)]);L.snd.pop&&L.snd.pop()}
   if(o===2){FOC(V(.1,.9,.2),5.2);beat=1.6;await Promise.all([along(R.rv,1700),squeeze(ch.RV,1100)]);L.snd.pop&&L.snd.pop()}
   if(o===3){FOC(V(0,1.1,.1),9);beat=.9;L.snd.whoosh&&L.snd.whoosh();await along(R.pa,2200);
    L.snd.fizz&&L.snd.fizz();const p=wp(ball.position);w.burst(p,0x9aa4b5,10,{s:.04,v:.7,up:.6,g:-.4,life:1.2});w.burst(p,0x7fe3ff,10,{s:.04,v:.6,up:.3,g:.3,life:1.2});await colorTo(RD,900)}
   if(o===4){FOC(V(.2,1.0,-.1),6.2);await Promise.all([along(R.pv,1700),scaleTo(.7,300)]);await Promise.all([along(R.la,1000),squeeze(ch.LA,1000)]);L.snd.pop&&L.snd.pop()}
   if(o===5){FOC(V(.3,.8,.1),5.2);beat=1.8;await Promise.all([along(R.lv,1500),squeeze(ch.LV,1100)]);L.snd.pop&&L.snd.pop()}
   if(o===6){FOC(V(.1,.4,-.1),13);beat=.9;L.snd.whoosh&&L.snd.whoosh();await along(R.asc,1600);await along(R.aorta,3400);await along(R.gut,1500);
    L.snd.pop&&L.snd.pop();const p=wp(ball.position);w.burst(p,0x7fe3ff,10,{s:.04,v:.6,up:.2,g:-.3,life:1.2});w.burst(p,0xffd34d,8,{s:.035,v:.5,g:-.2,life:1.2});await colorTo(BL,900);await along(R.gutback,1400);await along(R.ivc,2200);FOC(V(0,.8,.1),8);await along(R.ra,900,0,.6)}
   buzz(30)};
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-1+Math.random()*3,2+Math.random()*2,.8),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}buzz([40,60,40])};
  real=async(step,slot)=>{
   if(done||busy)return;
   if(step!==cur||slot!==step){errs++;L.snd.no&&L.snd.no();buzz(60);const hint=chal?'Which part does this job? Think: which chamber receives, which pumps, and where is oxygen picked up?':'Not there. Follow the blood: what comes '+(cur===0?'first':'next')+'?';sc.say(hint,'bad');return}
   busy=true;const o=STEPS[step][0];L.snd.drop&&L.snd.drop();
   await moveTo(ORG[o].enter,400);
   sc.say(STEPS[step][1]+': '+STEPS[step][2],'ok');
   await fx(o);mark(step);if(labs[o]){if(!chal)labs[o].className='d3lab done';else{labs[o].textContent=ORG[o].name;labs[o].className='d3lab done'}}
   rest={w:null,loc:ball.position.clone()};cur++;busy=false;setNow();if(cur<STEPS.length)FULL();
   if(cur>=STEPS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! The blood passed through the heart twice in one round: that is double circulation.','ok')}}
   else if(!chal){sc.say(STEPS[step][1]+' done. Next: drag the blood drop to the '+ORG[STEPS[cur][0]].name.toLowerCase()+'.','ok')}
   else sc.say('Job '+(cur+1)+': '+STEPS[cur][1]+'. Which part does this?')};
  let dragging=false,gs=1;const off=V(0,.55,0);
  w.onGrab=()=>{if(done||busy)return false;dragging=true;gs=ball.scale.x;scene_(ball);ball.scale.setScalar(gs*1.12);L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,ball.position);if(p)ball.position.copy(p.add(off))};
  const back=async()=>{ball.scale.setScalar(gs);const to=rest.loc?wp(rest.loc):rest.w;const a=ball.position.clone();await w.tween(k=>ball.position.lerpVectors(a,to,k),350);if(rest.loc)attach()};
  const pick=sp=>{let bi=-1,bd=1e9,isD=-1,dd=1e9;
   ORG.forEach((o,i)=>o.pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}));
   DECOY.forEach((o,i)=>o.pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<dd){dd=d;isD=i}}));
   return{bi,bd,isD,dd}};
  w.pick=pick;w._t={ball,R,pivot,FOC};
  w.onDrop=async()=>{dragging=false;const sp=w.toScreen(ball.position);const th=Math.max(46,Math.min(w.W,w.H)*.09);let{bi,bd,isD,dd}=pick(sp);
   /* parts overlap when seen from the front: if the drop touches the part we need now, count it */
   const want=STEPS[cur]?STEPS[cur][0]:-1;if(want>=0&&want!==bi){let m=1e9;ORG[want].pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<m)m=d});if(m<=th*.5){bi=want;bd=m}}
   w.last={bi,bd,th,want,cur,busy,done};if(bd>th&&dd>th){await back();return}
   if(dd+6<bd){await back();sc.say(DECOY[isD].say,'bad');L.snd.no&&L.snd.no();return}
   const step=STEPS.findIndex(q=>q[0]===bi);
   if(step<0){await back();sc.say('That is not part of this journey. Try another part.','bad');return}
   if(step===cur){ball.scale.setScalar(gs);await sc.put(step,step)}else{await back();await sc.put(step,step)}};
  sc.say(chal?'Job 1: '+STEPS[0][1]+'. Which part does this?':'Drag the blood drop into the vena cava.');
  w.ballScreen=()=>w.toScreen(ball.position);w.anchor=i=>w.toScreen(w.local(ORG[i].pts[Math.floor(ORG[i].pts.length/2)]));w.dbg=()=>({cur,busy,done,errs,last:w.last});stage._w3=w;ready()}
};
QLab.register({
id:'c10_blood',code:'10-B8',title:"Double circulation: blood through the heart",grade:10,subject:'Biology',emoji:'🫀',
hook:{title:"Your heart pumps blood round TWO loops. Why does it need two?",text:"One loop goes to the lungs for oxygen. The other carries oxygen to the whole body. Trace the path of one blood drop."},
prior:"You know that the heart pumps blood and that we breathe in oxygen.",
guess:{q:"Blood from the body comes back to which chamber of the heart first?",options:["Left ventricle", "Right atrium", "Left atrium", "Right ventricle"],answer:1,hint:"Deoxygenated blood returns on the right side.",after:"Follow the drop."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),"Veins bring blood with little oxygen back to the heart through the vena cava.",900],[S=>S.put(1,1),"The right atrium receives blood from the body.",900],[S=>S.put(2,2),"The right ventricle pumps blood to the lungs.",900],[S=>S.put(3,3),"In the lungs blood gives out CO₂ and takes in oxygen.",900],[S=>S.put(4,4),"The left atrium collects blood from the lungs.",900],[S=>S.put(5,5),"The thick-walled left ventricle pumps blood round the whole body.",900],[S=>S.put(6,6),"The aorta carries it to every organ, then veins bring it back to the right atrium.",900]],
why:["Humans have <span class=\"word\">double circulation</span>: blood passes through the heart twice in one full round.", "<b>Pulmonary circuit:</b> right ventricle → lungs → left atrium. <b>Systemic circuit:</b> left ventricle → body → right atrium.", "Arteries carry blood <i>away</i> from the heart, veins carry it <i>back</i>, and capillaries are tiny exchange vessels between them.", "The left ventricle has the thickest wall because it pumps blood all the way round the body.", "Two exceptions to remember: the <b>pulmonary artery</b> carries blood with little oxygen (to the lungs), and the <b>pulmonary veins</b> carry oxygen-rich blood (back to the heart)."],
check:[{q:"Which chamber pumps blood to the lungs?",options:["Left atrium", "Right ventricle", "Left ventricle", "Right atrium"],answer:1,why:"The right ventricle sends blood to the lungs.",hint:"Right side = lungs."},
 {q:"Arteries carry blood…",options:["towards the heart", "away from the heart", "only to lungs", "only deoxygenated"],answer:1,why:"Away: A for away.",hint:"A = away."},
 {q:"Where do oxygen and food pass to cells?",options:["Arteries", "Veins", "Capillaries", "Atria"],answer:2,why:"Capillary walls are one cell thick.",hint:"Thinnest vessels."},
 {q:"Which vessel brings oxygen-rich blood from the lungs to the heart?",options:["Pulmonary artery", "Pulmonary vein", "Vena cava", "Aorta"],answer:1,why:"The pulmonary veins are the veins that carry oxygen-rich blood.",hint:"It is a vein, but it carries red blood."},
 {q:"Which valve lies between the left atrium and the left ventricle?",options:["Tricuspid valve", "Pulmonary valve", "Mitral valve", "Aortic valve"],answer:2,why:"The mitral (bicuspid) valve. The tricuspid valve is on the right side.",hint:"Left side, two flaps."}],
challenge:{text:"Each job below happens in one part of the heart or lungs. Drag the blood drop to the part that does the job.",win:"Right atrium receives, right ventricle pumps to the lungs, lungs add oxygen, left atrium receives, left ventricle pumps to the body."},
real:["A doctor listens to the heart with a stethoscope: the lub-dub is the valves closing.", "ECG and pulse checks measure the heart pumping.", "Exercise strengthens the heart muscle."],
words:{"Artery": "A vessel carrying blood away from the heart.", "Vein": "A vessel carrying blood towards the heart.", "Capillary": "A tiny vessel where exchange happens.", "Atrium": "An upper chamber that receives blood.", "Ventricle": "A lower chamber that pumps blood out."}
});
})();
