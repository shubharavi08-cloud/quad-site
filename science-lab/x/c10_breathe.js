(function(){
const STEPS_G=[[0,'Nose and mouth','Air comes in through the nose or the mouth. The nose is better: tiny hairs and sticky mucus catch dust and germs, and the air is warmed and moistened.'],[1,'Windpipe (trachea)','The windpipe is a tube about 10 to 12 cm long and 2 cm wide. It is kept open by 16 to 20 C-shaped rings of cartilage. Cilia, tiny hairs inside it, sweep mucus and dust upward.'],[2,'Bronchi','At the carina the windpipe splits into two bronchi, one for each lung. The right bronchus is wider, shorter and straighter than the left. Each bronchus keeps dividing into thinner tubes.'],[3,'Lungs and alveoli','The thinnest tubes end in about 480 million tiny air sacs called alveoli. Their walls are one cell thick. Oxygen passes into the blood and carbon dioxide passes out. Breathed-in air has about 21% oxygen; breathed-out air about 16% oxygen and 4% carbon dioxide.'],[4,'Diaphragm','Breathing in: the diaphragm muscle contracts and flattens, and the ribs move up and out, so the chest gets bigger and air rushes in. Breathing out: they relax and the air is pushed out.']];
const STEPS_C=[[0,'Air enters the body','Air comes in here and is filtered, warmed and moistened.'],[1,'A tube kept open by C-shaped rings','This tube carries air down the neck to the chest.'],[2,'The tube splits in two','One branch goes to each lung.'],[3,'Oxygen passes into the blood','Walls only one cell thick let oxygen in and carbon dioxide out.'],[4,'Contracts and flattens to pull air in','This muscle under the lungs does most of the work of breathing in.']];
const build2=function(api){
 const chal=!!api.challenge;
 const A=[["Nose and mouth","Air enters","Air comes in through the nose or mouth."],["Windpipe","Carries air down","The windpipe carries air to the chest."],["Bronchi","Split to each lung","The windpipe splits into two bronchi."],["Alveoli in the lungs","Gas exchange","Oxygen enters the blood in the alveoli."],["Diaphragm","Pulls air in","The diaphragm flattens and air rushes in."]];
 QLab.kit.order(api,chal?{stim:"👃 START: air outside the body",resp:"🫁 END: oxygen is in the blood",items:A.slice(0,4),prompt:"Follow the air. Drag each in order.",first:"Where does air enter?",hint:'Think about what must happen first.',done(){api.solved()},fail(){api.nope('Start from the first event and follow what happens next.')}}
  :{stim:"👃 START: air outside the body",resp:"🫁 END: oxygen passes into the blood",items:A,prompt:'Drag each card into the numbered box in the right order.',first:'Which step comes first?',hint:'Think about what must happen first.',done(sc){api.award('did');api.ready();sc.say('All in order. Well done!','ok')}});
};

const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D body with the nose, windpipe, two lungs and the diaphragm. Drag the air drop in through the nose, down the windpipe into the lungs, and watch the diaphragm.'});
 const P=sc.portrait;
 const STEPS=chal?STEPS_C:STEPS_G;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML=chal?'<p style="margin:0;font-size:14px"><b>Where does each job happen?</b> Drag the air drop to the part that does the job shown at the top. Turn the body by dragging empty space.</p>':'<p style="margin:0;font-size:14px"><b>Drag the air drop</b> in through the nose or mouth, down to the lungs, then see the diaphragm work. Tap <b>Breathe</b> to make the body breathe. Drag empty space to turn it.</p>';
 sc.say('Loading the 3D body…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const M=await QLab.d3.models(T),PA=M.paths,BA=PA.air;
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef3f8 55%,#d9e3ee 100%)'});w.renderer.localClippingEnabled=true;const CUT=[new T.Plane(new T.Vector3(0,0,-1),.2)];
  const P=sc.portrait,pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),A=(g,m)=>{const o=new T.Mesh(g,m);pivot.add(o);return o};
  /* REAL ANATOMY from BodyParts3D (DBCLS, CC BY-SA 2.1 JP). 1 unit = 12.5 cm. */
  const TS=(c,x)=>w.gloss(c,Object.assign({roughness:.45,clearcoat:.4,clearcoatRoughness:.4,side:T.DoubleSide},x||{}));
  const cv=a=>a.map(p=>V(p[0],p[1],p[2]));
  const curve=pts=>{const c=new T.CatmullRomCurve3(pts);c.arcLengthDivisions=1500;return c};
  const part=(n,mat)=>A(M.geo(n),mat);
  const samp=(n,k,f)=>{const g=M.geo(n),a=g.attributes.position,o=[],seen={};for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),key=Math.round(x/k)+','+Math.round(y/k)+','+Math.round(z/k);if(seen[key])continue;seen[key]=1;const v=V(x,y,z);if(!f||f(v))o.push(v)}return o};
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
  /* bones: the rib cage, breastbone and cartilage move together when we breathe */
  const bone=(x)=>TS(0xefe3c8,Object.assign({roughness:.55,clearcoat:.2},x||{}));
  part('skull',bone());part('mandible',bone());part('teethU',TS(0xfffdf6));part('teethL',TS(0xfffdf6));part('spine',bone({clippingPlanes:[]}));part('pelvis',bone());part('clavicles',bone({clippingPlanes:CUT}));
  const cage=new T.Group();pivot.add(cage);
  [['ribs',bone({clippingPlanes:CUT})],['cartilage',TS(0xcfe3e6,{clippingPlanes:CUT})],['sternum',bone({clippingPlanes:CUT})]].forEach(([n,m])=>cage.add(new T.Mesh(M.geo(n),m)));
  /* airway: windpipe and bronchi (the scan includes the bronchial tree), see-through so the air drop shows */
  const trMat=w.glass(0x6fa8ff,.92,{side:T.DoubleSide});const tra=part('trachea',trMat);tra.renderOrder=1;
  /* the throat (simplified tube from the mouth to the windpipe; the scan has no throat tissue) */
  const AIR={mouth:cv(BA.mouth),trach:cv(BA.trach),R:cv(BA.R),L:cv(BA.L)};
  const rt=(pts)=>curve(pts);
  const throat=A(new T.TubeGeometry(curve(AIR.mouth.concat(AIR.trach.slice(0,2))),24,.065,14,false),w.glass(0xf1a3a8,.35,{side:T.DoubleSide}));throat.renderOrder=2;
  /* lungs: pink, see-through, breathing */
  const lungMat=()=>w.glass(0xf29ab0,.5,{side:T.DoubleSide,roughness:.45});
  const lR=part('lungR',lungMat()),lL=part('lungL',lungMat());lR.renderOrder=3;lL.renderOrder=3;
  const lungs=[lR,lL];
  /* diaphragm: red muscle sheet under the lungs, and the heart for orientation */
  const dg=M.geo('diaphragm'),di=dg.index.array,dp=dg.attributes.position,keep=[];for(let i=0;i<di.length;i+=3){const a=di[i],b2=di[i+1],c=di[i+2],cx=(dp.getX(a)+dp.getX(b2)+dp.getX(c))/3,cy=(dp.getY(a)+dp.getY(b2)+dp.getY(c))/3;if(!(Math.abs(cx)<.22&&cy<-.3))keep.push(a,b2,c)}dg.setIndex(keep);dg.computeVertexNormals();
  const dia=A(dg,TS(0xc9505c,{roughness:.5,opacity:.88,transparent:true,clippingPlanes:CUT}));
  part('heart',w.glass(0xe0505c,.5,{side:T.DoubleSide,roughness:.4}));
  const R={mouth:curve(AIR.mouth.concat(AIR.trach.slice(1,2))),trach:curve(AIR.mouth.slice(-1).concat(AIR.trach)),R:curve(AIR.R),L:curve(AIR.L)};
  R.in=curve(AIR.mouth.concat(AIR.trach.slice(1),AIR.R.slice(1)));
  R.out=curve(AIR.R.slice().reverse().concat(AIR.trach.slice().reverse().slice(1),AIR.mouth.slice().reverse().slice(1)));
  const domeTop=samp('diaphragm',.12).reduce((a,v)=>v.y>a.y?v:a,V(0,-9,0));
  const ORG=[
   {name:'Nose and mouth',pts:samp('teethU',.05).concat(samp('teethL',.05),AIR.mouth),enter:AIR.mouth[1]},
   {name:'Windpipe',pts:samp('trachea',.05,v=>v.y>1.97&&Math.abs(v.x)<.2),enter:AIR.trach[2]},
   {name:'Bronchi',pts:samp('trachea',.06,v=>v.y<1.95&&v.y>1.0),enter:AIR.R[3]},
   {name:'Lungs',pts:samp('lungR',.16,v=>v.x<-.3).concat(samp('lungL',.16,v=>v.x>.4)),enter:AIR.R[AIR.R.length-3]},
   {name:'Diaphragm',pts:samp('diaphragm',.12),enter:domeTop.clone().add(V(0,.1,0))}];
  const DECOY=[];
  /* labels and journey card */
  const SIDE=[-1,-1,1,1,-1],AN=[V(0,2.78,.6),V(0,2.1,-.01),V(.12,1.55,-.15),V(.55,.95,.1),V(-.4,-.15,.4)];
  const calls=ORG.map((o,i)=>w.callout(chal?'?':o.name,AN[i],SIDE[i])),labs=calls.map(c=>c.e);
  labs.forEach((e,i)=>{e.style.pointerEvents='auto';e.style.cursor='pointer';e.addEventListener('click',()=>{if(chal||done||busy||!STEPS[cur])return;if(STEPS[cur][0]===i){sc.put(cur,cur)}else{sc.say('Not that one yet. Tap or drag to the glowing part: '+ORG[STEPS[cur][0]].name+'.','bad')}})});
  const card=document.createElement('div');card.className='d3card '+(P?'row':'col');w.wrap.appendChild(card);
  const chips=STEPS.map((s,i)=>{const c=document.createElement('div');c.className='d3chip'+(i===0?' now':'');c.innerHTML=`<b>${i+1}</b><span>${chal?'Job '+(i+1):ORG[s[0]].name}</span>`;card.appendChild(c);return c});
  const rb=document.createElement('button');rb.className='d3btn';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}rb.textContent='Reset view';rb.onclick=()=>{try{w.resetView()}catch(e){}};w.wrap.appendChild(rb);
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else{cb.style.left='108px'}
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #e3d8ff;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.innerHTML='Organs and bones: <b>BodyParts3D</b>, &copy; The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/" target="_blank" rel="noopener">CC Attribution-Share Alike 2.1 Japan</a> (Mitsuhashi et al., Nucleic Acids Res. 2009). The throat tube from mouth to windpipe is a simple drawing; the scan has no throat tissue. Models were simplified for the web.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cb);w.wrap.appendChild(cr);
  /* Breathe button: breathe in / out by hand */
  const bb=document.createElement('button');bb.className='d3btn';bb.textContent='Breathe 🫁';if(P){bb.style.bottom='auto';bb.style.left='auto';bb.style.right='8px';bb.style.top='138px'}else{bb.style.left='190px'}w.wrap.appendChild(bb);
  /* the air drop */
  const ball=new T.Group();w.scene.add(ball);
  const AIRC=0x58c8ff,STALE=0x9b8fb8;
  const bm=w.gloss(AIRC,{roughness:.25,clearcoat:.8,emissive:0x0a3a66});ball.add(new T.Mesh(new T.SphereGeometry(.17,28,22),bm));
  const bglow=new T.Mesh(new T.SphereGeometry(.27,16,12),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthTest:false,depthWrite:false}));bglow.renderOrder=20;ball.add(bglow);
  const halo=new T.Mesh(new T.TorusGeometry(.27,.018,10,40),new T.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.9,depthWrite:false}));ball.add(halo);
  const hit=new T.Mesh(new T.SphereGeometry(.42,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ball.add(hit);w.draggables=[hit];
  const home=P?V(-.75,3.0,.9):V(1.9,2.7,.9);ball.position.copy(home);ball.scale.setScalar(1.35);
  const SHIFT=P?0:1.6,FOC=(v,d)=>{const x=w.local(v);x.x+=SHIFT;w.focus(x,d)};
  w.edgeR=P?8:198;const FD=P?9.2:9.0,FY=P?1.4:1.45,FULL=()=>w.focus(V(SHIFT,FY,0),FD);
  w.resetView=()=>{FULL()};w.focus(V(SHIFT,FY,0),FD,true);
  let cur=0,done=false,errs=0,busy=false,rest={w:home.clone(),loc:null},mb=null;
  const mark=i=>chips[i]&&(chips[i].className='d3chip done');
  const setNow=()=>{chips.forEach((c,i)=>{if(i===cur&&!done)c.className='d3chip now'})};
  /* pulsing marker at the mouth (the first target) */
  const mk=new T.Mesh(new T.SphereGeometry(.12,16,12),new T.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.6,depthWrite:false,depthTest:false}));mk.renderOrder=15;mk.position.copy(AIR.mouth[0]);pivot.add(mk);
  const wallBase=wallO.scale.clone();
  const applyB=b=>{const s=1-.25*b;dia.scale.y=s;dia.position.y=.9*(s-1);lungs.forEach(l=>{l.scale.set(1+.06*b,1+.1*b,1+.07*b);l.position.y=-.21*b});cage.scale.set(1+.035*b,1,1+.05*b);cage.position.y=.05*b;wallO.scale.set(wallBase.x*(1+.035*b),1,wallBase.z*(1+.04*b))};
  let bval=0;
  w.loops.push((dt,t)=>{
   halo.rotation.x=t*1.3;halo.rotation.y=t*.9;halo.visible=!done&&!busy&&!dragging;halo.material.opacity=.55+.4*Math.sin(t*4);
   if(forceB==null){bval=.5*(.5+.5*Math.sin(t*1.1))}else bval=forceB;applyB(bval);
   const tgt=(!chal&&!done&&STEPS[cur])?STEPS[cur][0]:-1;const k=.18+.14*Math.sin(t*5);
   trMat.emissive.setRGB(0,0,0);lungs.forEach(l=>l.material.emissive.setRGB(0,0,0));dia.material.emissive.setRGB(0,0,0);mk.visible=tgt===0;mk.scale.setScalar(1+.35*Math.sin(t*5));
   if(tgt===1||tgt===2)trMat.emissive.setRGB(k*.3,k*.8,k);if(tgt===3)lungs.forEach(l=>l.material.emissive.setRGB(k,k*.5,k*.5));if(tgt===4)dia.material.emissive.setRGB(k,k*.5,k*.1)});
  let forceB=null;
  const breathTo=(v,ms)=>{const a=bval;return w.tween(k=>{forceB=a+(v-a)*k},ms,true)};
  bb.onclick=async()=>{if(busy||dragging)return;const target=bval>.5?0:1;await breathTo(target,1800);if(!busy&&mb===null)mb=1;L.snd.pop&&L.snd.pop()};
  const attach=()=>{if(ball.parent!==pivot)pivot.attach(ball)};
  const moveTo=(v,ms)=>{attach();const a=ball.position.clone();return w.tween(k=>ball.position.lerpVectors(a,v,k),ms)};
  const scaleTo=(s,ms)=>{const a=ball.scale.x;return w.tween(k=>ball.scale.setScalar(a+(s-a)*k),ms)};
  const colorTo=(hex,ms)=>{const a=bm.color.clone(),b=new T.Color(hex);return w.tween(k=>bm.color.lerpColors(a,b,k),ms)};
  const along=(c,ms,t0,t1)=>{attach();t0=t0||0;t1=t1==null?1:t1;return w.tween(k=>ball.position.copy(c.getPointAt(t0+(t1-t0)*k)),ms,true)};
  const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n||18)}catch(e){}};
  const wp=v=>pivot.localToWorld(v.clone());
  const scene_=b=>{w.scene.attach(b)};
  /* every stop has motion, sound, particles, buzz */
  const fx=async o=>{
   buzz(24);
   if(o===0){FOC(V(0,2.5,.2),5.5);forceB=null;await Promise.all([scaleTo(.7,300),along(R.mouth,1500)]);L.snd.whoosh&&L.snd.whoosh();w.burst(wp(AIR.mouth[2]),0xdff3ff,10,{s:.035,v:.4,up:.1,g:-.2,life:1.0})}
   if(o===1){FOC(V(0,2.0,0),5.8);await along(R.trach,1500);L.snd.pop&&L.snd.pop()}
   if(o===2){FOC(V(0,1.5,-.05),6.8);const a=R.R,b2=R.L;await along(a,1500,0,.4);L.snd.pop&&L.snd.pop()}
   if(o===3){FOC(V(0,1.0,-.1),8.5);L.snd.whoosh&&L.snd.whoosh();await along(R.R,2400,.4,1);L.snd.fizz&&L.snd.fizz();const p=wp(ball.position);w.burst(p,0x7fe3ff,12,{s:.04,v:.6,up:.5,g:-.3,life:1.3});w.burst(p,0xff6b6b,8,{s:.035,v:.45,up:.2,g:-.1,life:1.3});await colorTo(STALE,900)}
   if(o===4){FOC(V(0,.7,.1),7.5);await moveTo(ORG[4].enter,500);await breathTo(1,1900);L.snd.pop&&L.snd.pop();await w.wait(300);await moveTo(AIR.R[AIR.R.length-3],600);forceB=forceB;const pr=breathTo(0,2200);await Promise.all([pr,along(R.out,2600)]);L.snd.whoosh&&L.snd.whoosh();w.burst(wp(AIR.mouth[0]),0xc9c3d8,10,{s:.04,v:.5,up:.2,g:-.1,life:1.2});forceB=null}
   buzz(30)};
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-1+Math.random()*3,2+Math.random()*2,.8),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}buzz([40,60,40])};
  real=async(step,slot)=>{
   if(done||busy)return;
   if(step!==cur||slot!==step){errs++;L.snd.no&&L.snd.no();buzz(60);const hint=chal?'Which part does this job? Think: where does air enter, which tube carries it, where does oxygen pass into the blood, and which muscle pulls air in?':'Not there. Follow the air: what comes '+(cur===0?'first':'next')+'?';sc.say(hint,'bad');return}
   busy=true;const o=STEPS[step][0];L.snd.drop&&L.snd.drop();
   await moveTo(ORG[o].enter,400);
   sc.say(STEPS[step][1]+': '+STEPS[step][2],'ok');
   await fx(o);mark(step);if(labs[o]){if(!chal)labs[o].className='d3lab done';else{labs[o].textContent=ORG[o].name;labs[o].className='d3lab done'}}
   rest={w:null,loc:ball.position.clone()};cur++;busy=false;setNow();if(cur<STEPS.length)FULL();
   if(cur>=STEPS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! Air goes in through the nose, down the windpipe and bronchi to the alveoli, where oxygen enters the blood. The diaphragm and ribs make the chest bigger to pull air in.','ok')}}
   else if(!chal){sc.say(STEPS[step][1]+' done. Next: drag the air drop to the '+ORG[STEPS[cur][0]].name.toLowerCase()+'.','ok')}
   else sc.say('Job '+(cur+1)+': '+STEPS[cur][1]+'. Which part does this?')};
  let dragging=false,gs=1;const off=V(0,.55,0);
  w.onGrab=()=>{if(done||busy)return false;dragging=true;gs=ball.scale.x;scene_(ball);ball.scale.setScalar(gs*1.12);L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,ball.position);if(p)ball.position.copy(p.add(off))};
  const back=async()=>{ball.scale.setScalar(gs);const to=rest.loc?wp(rest.loc):rest.w;const a=ball.position.clone();await w.tween(k=>ball.position.lerpVectors(a,to,k),350);if(rest.loc)attach()};
  const pick=sp=>{let bi=-1,bd=1e9,isD=-1,dd=1e9;
   ORG.forEach((o,i)=>o.pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}));
   return{bi,bd,isD,dd}};
  w.pick=pick;w._t={ball,R,pivot,FOC};
  w.onDrop=async()=>{dragging=false;const sp=w.toScreen(ball.position);const th=Math.max(46,Math.min(w.W,w.H)*.09);let{bi,bd,isD,dd}=pick(sp);
   const want=STEPS[cur]?STEPS[cur][0]:-1;if(want>=0&&want!==bi){let m=1e9;ORG[want].pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<m)m=d});if(m<=th*.5){bi=want;bd=m}}
   w.last={bi,bd,th,want,cur,busy,done};
   if(bd>th){await back();return}
   const step=STEPS.findIndex(q=>q[0]===bi);
   if(step<0){await back();sc.say('That is not part of this journey. Try another part.','bad');return}
   if(step===cur){ball.scale.setScalar(gs);await sc.put(step,step)}else{await back();await sc.put(step,step)}};
  sc.say(chal?'Job 1: '+STEPS[0][1]+'. Which part does this?':'Drag the air drop into the nose or mouth.');
  w.ballScreen=()=>w.toScreen(ball.position);w.anchor=i=>w.toScreen(w.local(ORG[i].pts[Math.floor(ORG[i].pts.length/2)]));w.dbg=()=>({cur,busy,done,errs,last:w.last});stage._w3=w;ready()}
};
QLab.register({
id:'c10_breathe',code:'10-B9',title:"Breathing: how air reaches the blood",grade:10,subject:'Biology',emoji:'🫁',
hook:{title:"You breathe about 20,000 times a day. Where does the air go?",text:"Follow one drop of air from your nose to the tiny air sacs in your lungs, and see the muscle that pulls it in."},
prior:"You know that we breathe in oxygen and breathe out carbon dioxide.",
guess:{q:"Which muscle under the lungs does most of the work of breathing in?",options:["Heart","Diaphragm","Stomach wall","Biceps"],answer:1,hint:"It is a dome-shaped sheet below the lungs.",after:"Follow the air to find out."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),"Air enters through the nose or mouth.",900],[S=>S.put(1,1),"The windpipe carries it down, kept open by rings of cartilage.",900],[S=>S.put(2,2),"It splits into two bronchi, one for each lung.",900],[S=>S.put(3,3),"In the alveoli oxygen passes into the blood and carbon dioxide passes out.",900],[S=>S.put(4,4),"The diaphragm flattens and the ribs lift to pull air in.",900]],
why:["Breathing brings oxygen to the blood and removes carbon dioxide. This <span class=\"word\">gas exchange</span> happens in the tiny air sacs called <span class=\"word\">alveoli</span>.","The air path is: nose or mouth, windpipe (trachea), two bronchi, smaller bronchioles, alveoli.","Breathing in: the diaphragm contracts and flattens and the ribs move up and out, so the chest cavity gets bigger and air flows in. Breathing out: they relax and air is pushed out.","Breathed-in air has about 21% oxygen and 0.04% carbon dioxide; breathed-out air has about 16% oxygen and 4% carbon dioxide."],
check:[{q:"Which part keeps the windpipe open?",options:["Rings of cartilage","Bones of the skull","Valves","Cilia only"],answer:0,why:"16 to 20 C-shaped cartilage rings keep the windpipe open.",hint:"They are C-shaped."},
 {q:"Where does oxygen pass into the blood?",options:["Windpipe","Bronchi","Alveoli","Nose"],answer:2,why:"Alveoli have walls one cell thick with tiny blood vessels around them.",hint:"The tiny air sacs."},
 {q:"What happens to the diaphragm when you breathe in?",options:["It relaxes and domes up","It contracts and flattens","It stops moving","It breathes out air"],answer:1,why:"It contracts and flattens, making the chest bigger.",hint:"It pulls downward."},
 {q:"Compared with breathed-in air, breathed-out air has…",options:["more oxygen","less carbon dioxide","less oxygen and more carbon dioxide","the same gases"],answer:2,why:"About 16% oxygen and 4% carbon dioxide, compared with 21% and 0.04%.",hint:"Cells use oxygen and make carbon dioxide."}],
challenge:{text:"Each job below happens in one part of the breathing system. Drag the air drop to the part that does the job.",win:"Nose and mouth let air in, the windpipe carries it, the bronchi split to each lung, the alveoli pass oxygen into the blood and the diaphragm pulls air in."},
real:["A doctor listens to your lungs with a stethoscope to hear air moving.","Asthma narrows the small airways, which makes breathing hard.","Deep breathing and exercise help the diaphragm and chest muscles work well."],
words:{"Trachea":"The windpipe, a tube that carries air to the lungs.","Bronchi":"The two tubes that branch from the windpipe, one to each lung.","Alveoli":"Tiny air sacs where oxygen passes into the blood.","Diaphragm":"The dome-shaped muscle under the lungs that pulls air in.","Cilia":"Tiny hairs that sweep dust and mucus up and out."}
});
})();
