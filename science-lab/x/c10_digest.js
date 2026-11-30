(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A body outline showing the digestive tube. Drag the rice ball from the mouth through each organ in order.'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const s=P?Math.min((W-20)/300,(H-82)/450):(H-78)/450,ox=P?(W-300*s)/2-18:W*0.34-150*s,oy=P?76:72;
 const g=E('g',{transform:`translate(${ox},${oy}) scale(${s})`},sc.gMain);
 const mk=(t,a,p)=>E(t,a,p||g);
 const STEPS=chal?[[0,'Chewing + saliva','Starch turns to sugar. Teeth and saliva work here.'],[2,'Acid + churning','Stomach acid and pepsin start on protein.'],[3,'Absorption of nutrients','Digested food passes into the blood.'],[4,'Water absorption','The waste firms up here.'],[5,'Egestion','Waste leaves the body.']]
  :[[0,'Mouth','Teeth chew and saliva starts to break starch into sugar.'],[1,'Food pipe','The oesophagus squeezes the food down in waves (peristalsis).'],[2,'Stomach','The stomach churns the food with acid. Protein digestion starts.'],[3,'Small intestine','Bile and enzymes finish digestion. Villi absorb nutrients into the blood, which goes to the liver first, then the heart. In real life it is about 5 metres long, folded up. Here it is shown shorter.'],[4,'Large intestine','The large intestine takes back water and forms the waste. In real life it is about 1.5 metres long.'],[5,'Anus','Waste leaves the body: egestion.']];
 const C=[[150,64],[150,128],[183,218],[150,300],[100,300],[150,408]];
 mk('ellipse',{cx:150,cy:446,rx:92,ry:9,fill:'#000',opacity:.1});
 mk('rect',{x:136,y:84,width:28,height:40,rx:8,fill:'#ffcfa3'});
 mk('path',{d:'M58 126Q150 98 242 126L234 408Q150 438 66 408Z',fill:'#ffe3c8',stroke:'#f0b98a','stroke-width':3});
 mk('circle',{cx:150,cy:48,r:44,fill:'#ffd9b8',stroke:'#f0b98a','stroke-width':3});
 mk('path',{d:'M108 40Q110 8 150 6Q192 8 192 40Q172 22 150 24Q128 22 108 40Z',fill:'#5a3a2a'});
 mk('circle',{cx:133,cy:42,r:4,fill:'#3a2a24'});mk('circle',{cx:167,cy:42,r:4,fill:'#3a2a24'});
 mk('circle',{cx:122,cy:54,r:7,fill:'#ffb3b3',opacity:.55});mk('circle',{cx:178,cy:54,r:7,fill:'#ffb3b3',opacity:.55});
 const jaw=mk('g',{}); mk('ellipse',{cx:150,cy:66,rx:17,ry:9,fill:'#b3243a'},jaw);mk('rect',{x:138,y:58,width:24,height:5,rx:2,fill:'#fff'},jaw);
 mk('path',{d:'M82 172Q120 150 176 176Q170 206 118 212Q84 206 82 172Z',fill:'#a8553a',stroke:'#7c3a26','stroke-width':2});
 mk('ellipse',{cx:152,cy:246,rx:34,ry:8,fill:'#f2d16b',stroke:'#c9a63c','stroke-width':2});
 mk('path',{d:'M110 300Q66 240 106 168',fill:'none',stroke:'#d62839','stroke-width':3,'stroke-dasharray':'4 5'});
 const heart=mk('text',{x:106,y:170,'font-size':26,'text-anchor':'middle'});heart.textContent='❤️';
 const tube=(d,w,col,st)=>mk('path',{d,fill:'none',stroke:st||col,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'});
 const org=[];
 org[1]=tube('M150 80L150 150Q150 172 166 184',14,'#ec7d8e');
 org[4]=tube('M205 340L205 254Q205 246 197 246L103 246Q95 246 95 254L95 340Q95 352 105 352L130 352Q150 352 150 374L150 398',22,'#c98560');
 org[3]=tube('M160 256C128 262 112 274 132 284S190 290 176 302S112 312 132 324S192 330 174 340',15,'#f7b267');
 org[2]=mk('path',{d:'M150 178C190 166 226 190 216 228C208 258 162 264 148 242C142 228 160 224 164 212C168 198 150 196 150 178Z',fill:'#f28a8a',stroke:'#c95a66','stroke-width':3});
 org[0]=jaw;org[5]=mk('circle',{cx:150,cy:408,r:9,fill:'#8a4b36',stroke:'#5e2f20','stroke-width':3});
 for(let i=0;i<8;i++)mk('line',{x1:118+i*9,y1:290+(i%3)*12,x2:118+i*9,y2:283+(i%3)*12,stroke:'#e9852d','stroke-width':2,'stroke-linecap':'round',opacity:.7});
 const lab=[];const nm=['Mouth','Food pipe','Stomach','Small intestine','Large intestine','Anus'],lx=[200,170,226,196,214,170],ly=[62,126,208,300,262,424];
 nm.forEach((n,i)=>{const t=mk('text',{x:252,y:ly[i]+5,'font-size':15,'font-weight':900,'font-family':'Fredoka,system-ui',fill:chal?'#7d6bd6':'#2b2350'});t.textContent=chal?'?':n;const l=mk('line',{x1:C[i][0]+(i==4?-0:0)+(i==4?110:(i==3?40:i==2?36:i==5?10:i==0?22:14)),y1:C[i][1],x2:246,y2:ly[i],stroke:'#b9a9ee','stroke-width':1.6,'stroke-dasharray':'3 3'});lab[i]=t});
 const liv=mk('text',{x:60,y:196,'font-size':12,'font-weight':800,'text-anchor':'middle',fill:'#7c3a26','font-family':'Fredoka,system-ui'});liv.textContent='Liver';
 let tr=null;if(!P){tr=E('g',{},sc.gMain);STEPS.forEach((st,i)=>{const y=96+i*46,x=W-190;E('line',{x1:x+16,y1:y+16,x2:x+16,y2:y+46,stroke:'#cdbff5','stroke-width':3},tr);E('circle',{cx:x+16,cy:y+8,r:14,fill:'#fff',stroke:'#b9a9ee','stroke-width':3,id:'trc'+i},tr);const t=E('text',{x:x+40,y:y+13,'font-size':15,'font-weight':900,'font-family':'Fredoka,system-ui',fill:'#4b3a8c'},tr);t.textContent=chal?'Step '+(i+1):st[1]})}
 const R=mk('g',{style:'cursor:grab;touch-action:none'});const bx0=P?276:268,by0=P?20:22;
 mk('circle',{r:15,fill:'#fff9dd',stroke:'#e2c97a','stroke-width':3},R);[[-6,-4],[5,-6],[0,5]].forEach(q=>mk('ellipse',{cx:q[0],cy:q[1],rx:5,ry:2.4,fill:'#fff',stroke:'#e8dcae','stroke-width':1,transform:`rotate(${q[0]*6} ${q[0]} ${q[1]})`},R));
 const blob=R.firstChild;let pos={x:bx0,y:by0};const place=()=>R.setAttribute('transform',`translate(${pos.x},${pos.y})`);place();
 const tw=(a,b,ms)=>new Promise(r=>{const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/(L.RM?1:ms)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;pos={x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e};place();k<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const pulse=(el,n)=>{try{el.animate([{transform:'scale(1)'},{transform:'scale(1.07)'},{transform:'scale(1)'}],{duration:420,iterations:n||3})}catch(e){}};
 const dot=(x,y,c,r)=>mk('circle',{cx:x,cy:y,r:r||4,fill:c});
 const fx=async(i)=>{
  if(i===0){const k=jaw;for(let n=0;n<4;n++){k.setAttribute('transform','translate(0,3)');await wait(110);k.setAttribute('transform','');await wait(110)}for(let n=0;n<5;n++){const d=dot(150+(n-2)*7,70,'#ffe27a',3);d.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-14px)'}],{duration:700});setTimeout(()=>d.remove(),700)}}
  if(i===1){org[1].setAttribute('stroke','#d2536a');await wait(220);org[1].setAttribute('stroke','#ec7d8e')}
  if(i===2){pulse(org[2],3);blob.setAttribute('fill','#c9a06a');for(let n=0;n<6;n++){const d=dot(168+Math.random()*30,200+Math.random()*30,'#9be8b6',3.5);d.animate([{opacity:.9,transform:'translateY(0)'},{opacity:0,transform:'translateY(-18px)'}],{duration:900});setTimeout(()=>d.remove(),900)}await wait(900)}
  if(i===3){blob.setAttribute('r',9);blob.setAttribute('fill','#a07a4f');const ds=[];for(let n=0;n<8;n++){ds.push(dot(120+n*8,296+(n%3)*10,'#ffd34d',4))}await wait(300);for(const d of ds){d.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${-38+Math.random()*10}px,${-95-Math.random()*20}px)`,opacity:.2}],{duration:1300,fill:'forwards'});}await wait(1300);ds.forEach(d=>d.remove());pulse(heart,3)}
  if(i===4){blob.setAttribute('r',7);blob.setAttribute('fill','#7a4a2e');for(let n=0;n<5;n++){const d=dot(96+Math.random()*8,300,'#6ec6ff',3.5);d.animate([{opacity:1,transform:'translate(0,0)'},{opacity:0,transform:'translate(-26px,6px)'}],{duration:900});setTimeout(()=>d.remove(),900)}await wait(900)}
  if(i===5){await tw(pos,{x:150,y:446},500);blob.setAttribute('fill','#5e2f20')}};
 let cur=0,done=false,errs=0,busy=false;
 const mark=i=>{const c=document.getElementById('trc'+i);if(c)c.setAttribute('fill','#9be8b6')};
 sc.put=async(step,slot)=>{if(done||busy)return;
  if(step!==cur||slot!==step){errs++;L.snd.no&&L.snd.no();const hint=chal?'Which organ does that job? Think where food is chewed, churned, absorbed, dried and pushed out.':'Not there. Follow the tube from the mouth: what comes next after '+(cur?STEPS[cur-1][1].toLowerCase():'the rice enters the mouth')+'?';sc.say(hint,'bad');if(chal&&errs>=3)api.nope('Follow the food: mouth, stomach, small intestine, large intestine, then out.');back();return}
  busy=true;const o=STEPS[step][0],to={x:C[o][0],y:C[o][1]};L.snd.drop&&L.snd.drop();
  org[o]&&org[o].classList&&0;await tw(pos,to,o===1?700:520);sc.say(STEPS[step][1]+': '+STEPS[step][2],'ok');await fx(o);mark(step);if(!chal&&lab[o])lab[o].setAttribute('fill','#237a47');cur++;busy=false;
  if(cur>=STEPS.length){done=true;L.snd.ok&&L.snd.ok();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order. Food travels about 8 to 9 metres from mouth to anus.','ok')}}
  else if(!chal){sc.say(STEPS[step][1]+' done. Next: drag the food to the '+(STEPS[cur][1]).toLowerCase()+'.','ok');setTimeout(()=>{if(!busy&&!done)sc.say(STEPS[step][2],'ok')},0)}};
 const back=()=>{pos={x:bx0,y:by0};if(cur>0)pos={x:C[STEPS[cur-1][0]][0],y:C[STEPS[cur-1][0]][1]};place()};
 let d=null;R.addEventListener('pointerdown',ev=>{if(done||busy)return;ev.preventDefault();R.setPointerCapture(ev.pointerId);const p=sc.pt(ev);d={ox:(p.x-ox)/s-pos.x,oy:(p.y-oy)/s-pos.y}});
 R.addEventListener('pointermove',ev=>{if(!d)return;const p=sc.pt(ev);pos={x:(p.x-ox)/s-d.ox,y:(p.y-oy)/s-d.oy};place()});
 const end=ev=>{if(!d)return;const p=sc.pt(ev),lx=(p.x-ox)/s,ly=(p.y-oy)/s;d=null;let b=-1,bd=44;C.forEach((c,i)=>{const dd=Math.hypot(lx-c[0],ly-c[1]);if(dd<bd){bd=dd;b=i}});
  if(b<0){back();return}const step=STEPS.findIndex(q=>q[0]===b);if(step<0){back();sc.say('That is not part of this journey. Try another organ.','bad');return}sc.put(step,step)};
 R.addEventListener('pointerup',end);R.addEventListener('pointercancel',end);
 api.ctrl.innerHTML=chal?'<p style="margin:0;font-size:14px"><b>Where does each job happen?</b> Drag the rice to the organ that does the job shown at the top.</p>':'<p style="margin:0;font-size:14px"><b>Drag the rice ball</b> into the mouth, then follow the tube all the way down.</p>';
 sc.say(chal?'Job 1: '+STEPS[0][1]+'. Which organ does this?':'Drag the rice ball into the mouth.');
 const sp=sc.put;sc.put=async(a,b)=>{await sp(a,b);if(chal&&!done&&!busy&&cur<STEPS.length)sc.say('Job '+(cur+1)+': '+STEPS[cur][1]+'. Which organ does this?')};

};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A see-through 3D body. Drag the rice ball through the mouth, food pipe, stomach and intestines in order.'});
 const STEPS=chal?[[0,'Chewing + saliva','Starch turns to sugar. Teeth and saliva work here.'],[2,'Acid + churning','Stomach acid and pepsin start on protein.'],[3,'Absorption of nutrients','Digested food passes into the blood.'],[4,'Water absorption','The waste firms up here.'],[5,'Egestion','Waste leaves the body.']]
  :[[0,'Mouth','Teeth chew and saliva starts to break starch into sugar.'],[1,'Food pipe','The oesophagus squeezes the food down in waves (peristalsis).'],[2,'Stomach','The stomach churns the food with acid. Protein digestion starts.'],[3,'Small intestine','Bile and enzymes finish digestion. Villi absorb nutrients into the blood, which goes to the liver first, then the heart. In real life it is about 5 metres long, folded up. Here it is shown shorter.'],[4,'Large intestine','The large intestine takes back water and forms the waste. In real life it is about 1.5 metres long.'],[5,'Anus','Waste leaves the body: egestion.']];
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML=chal?'<p style="margin:0;font-size:14px"><b>Where does each job happen?</b> Drag the rice to the organ that does the job shown at the top. Turn the body by dragging empty space.</p>':'<p style="margin:0;font-size:14px"><b>Drag the rice ball</b> into the mouth, then follow the tube all the way down. Drag empty space to turn the body.</p>';
 sc.say('Loading the 3D body…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const M=await QLab.d3.models(T),PA=M.paths;
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef3f8 55%,#d9e3ee 100%)'});w.renderer.localClippingEnabled=true;const CUT=[new T.Plane(new T.Vector3(0,0,-1),.2)],P=sc.portrait,pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),A=(g,m)=>{const o=new T.Mesh(g,m);pivot.add(o);return o};
  /* REAL ANATOMY. Organs, ribs and spine come from BodyParts3D (DBCLS, CC BY-SA 2.1 JP): meshes made from a real human body scan,
     all in one coordinate system, so size, shape and place are true. 1 unit = 12.5 cm. Gut routes are traced from the scan (centre lines). */
  const TS=(c,x)=>w.gloss(c,Object.assign({roughness:.5,clearcoat:.35,clearcoatRoughness:.45,side:T.DoubleSide},x||{}));
  const tubeMat=(c,op)=>w.glass(c,op||.72,{emissive:0x000000,side:T.DoubleSide,roughness:.45,clearcoatRoughness:.5});
  const hintMats=[[],[],[],[],[],[]];
  const cv=a=>a.map(p=>V(p[0],p[1],p[2]));
  const ell=(sx,sy,sz,mat,px,py,pz)=>{const m=A(new T.SphereGeometry(1,32,24),mat);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);return m};
  const vtube=(pts,r,c,em)=>{const cu=new T.CatmullRomCurve3(pts);A(new T.TubeGeometry(cu,60,r,10,false),TS(c,em));return cu};
  const part=(n,mat)=>A(M.geo(n),mat);
  const cent=(n,mat)=>{const g=M.geo(n);g.computeBoundingBox();const c=new T.Vector3();g.boundingBox.getCenter(c);g.translate(-c.x,-c.y,-c.z);const grp=new T.Group();grp.position.copy(c);pivot.add(grp);const m=new T.Mesh(g,mat);grp.add(m);return {grp,m,c}};
  const samp=(n,k,f)=>{const g=M.geo(n),a=g.attributes.position,o=[],seen={},cell=k;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),key=Math.round(x/cell)+','+Math.round(y/cell)+','+Math.round(z/cell);if(seen[key])continue;seen[key]=1;const v=V(x,y,z);if(!f||f(v))o.push(v)}return o};
  const curve=pts=>{const c=new T.CatmullRomCurve3(pts);c.arcLengthDivisions=1500;return c};
  /* pedestal */
  const ped=A(new T.CylinderGeometry(1.75,1.9,.2,48),w.gloss(0x9fb1c4));ped.position.set(0,-3.5,0);
  const ring=A(new T.TorusGeometry(1.77,.04,12,64),w.gloss(0xffd34d,{metalness:.6,roughness:.25}));ring.rotation.x=Math.PI/2;ring.position.set(0,-3.4,0);
  /* torso skin outline (from the scan), shown as a faint see-through shell */
  const SK=PA.skin.filter(r=>r[0]<=2.45),RXM=[[-3.1,1.3],[-2.5,1.38],[-1.5,1.27],[-.5,1.2],[.5,1.25],[1.3,1.35],[1.9,1.22],[2.2,.62],[2.45,.52]];
  const rxAt=y=>{for(let i=1;i<RXM.length;i++)if(y<=RXM[i][0]){const a=RXM[i-1],b=RXM[i],k=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}return RXM[RXM.length-1][1]};
  const NA=40,sp_=[],si_=[];SK.forEach((r,i)=>{const a=SK[Math.max(0,i-1)],b=SK[Math.min(SK.length-1,i+1)],cz=(a[2]+r[2]+b[2])/3,rz=(a[4]+r[4]+b[4])/3;for(let k=0;k<=NA;k++){const t=k/NA*Math.PI*2;sp_.push(Math.sin(t)*rxAt(r[0]),r[0],cz+Math.cos(t)*rz)}});
  for(let i=0;i<SK.length-1;i++)for(let k=0;k<NA;k++){const a=i*(NA+1)+k,b=a+NA+1;si_.push(a,b,a+1,b,b+1,a+1)}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(sp_),3));sg.setIndex(si_);sg.computeVertexNormals();
  /* body wall: a soft skin-tone torso, front opened like a cutaway model, so the organs sit inside a real body */
  const wallO=A(sg,TS(0xf0c4a6,{roughness:.7,clearcoat:.08,clippingPlanes:CUT}));wallO.scale.set(1.03,1,1.03);
  const wallI=A(sg,TS(0xd98d7c,{roughness:.8,clearcoat:.05,side:T.BackSide,clippingPlanes:CUT}));
  [-1,1].forEach(q=>{const sh=ell(.3,.3,.34,TS(0xf0c4a6,{roughness:.7,clearcoat:.08}),q*1.36,1.58,-.14)});
  /* head */
  const skin=TS(0xd9a584,{roughness:.6,clearcoat:.1});
  
  /* mouth: real teeth and jaw bone, tongue, lips */
  const lipMat=TS(0xe0607a,{roughness:.4});hintMats[0].push(lipMat);
  const tw=TS(0xfffdf6,{roughness:.25,clearcoat:.5}),bn=TS(0xf1e6cc,{roughness:.55,clearcoat:.2});
  part('teethU',tw);const jaw=new T.Group();pivot.add(jaw);jaw.add(new T.Mesh(M.geo('mandible'),bn));jaw.add(new T.Mesh(M.geo('teethL'),tw));
  ell(.16,.05,.24,TS(0xf07f93),0,2.58,.33);
  ell(.21,.05,.1,lipMat,0,2.7,.64);part('skull',TS(0xf1e6cc,{roughness:.55,clearcoat:.2}));part('hyoid',tw);
  /* bones: ribs, spine, breastbone (from the scan) */
  const ivory=TS(0xefe3c8,{roughness:.55,clearcoat:.2,clippingPlanes:CUT});
  part('ribs',ivory);part('cartilage',TS(0xcfe3e6,{roughness:.6,clippingPlanes:CUT}));part('clavicles',ivory);part('spine',TS(0xe9dcc0,{roughness:.6}));part('sternum',ivory);part('pelvis',TS(0xe9dcc0,{roughness:.6,clearcoat:.2}));
  /* lungs, diaphragm, airways */
  const lungMat=()=>w.glass(0xe9a9b6,.22,{side:T.DoubleSide,roughness:.5});
  const lR=cent('lungR',lungMat()),lL=cent('lungL',lungMat());lR.m.renderOrder=3;lL.m.renderOrder=3;
  const dm=part('diaphragm',w.glass(0xe8908f,.1,{side:T.DoubleSide,roughness:.5}));dm.renderOrder=2;
  part('trachea',tubeMat(0xaebbd8,.6));
  /* food pipe: mouth, throat, then the real oesophagus */
  const oes=curve([V(0,2.65,.62),V(0,2.62,.36),V(0,2.5,.08),V(0,2.36,-.07),...cv(PA.oes)]);
  const oesMat=TS(0xff7f98,{roughness:.4,clearcoat:.5});hintMats[1].push(oesMat);part('esophagus',oesMat);
  A(new T.TubeGeometry(curve([V(0,2.65,.62),V(0,2.62,.36),V(0,2.5,.08),V(0,2.3,-.08)]),30,.1,12,false),oesMat);
  /* liver, gall bladder, pancreas, spleen, kidneys: all real */
  part('liver',TS(0xa8412e,{roughness:.4,clearcoat:.6,clippingPlanes:[new T.Plane(new T.Vector3(-1,0,0),.5)]}));(()=>{const g=M.geo('gb');g.computeBoundingBox();const c=new T.Vector3();g.boundingBox.getCenter(c);g.translate(-c.x,-c.y,-c.z);g.scale(1.6,1.6,1.6);g.translate(c.x,c.y-.04,c.z+.05);const m=A(g,TS(0x38b24a,{roughness:.35,clearcoat:.6}));m.renderOrder=7})();part('pancreas',TS(0xf4c978,{roughness:.75,clearcoat:.1}));part('spleen',TS(0x8c3a62));part('kidneyR',TS(0x8c2f3a));part('kidneyL',TS(0x8c2f3a));
  /* stomach (group so it can churn) */
  const smat=TS(0xc4584f,{roughness:.55,clearcoat:.4});hintMats[2].push(smat);
  const st=cent('stomach',smat),stG=st.grp;const stGlow=new T.Mesh(st.m.geometry,new T.MeshBasicMaterial({color:0xb7f5c8,transparent:true,opacity:0,depthWrite:false}));stGlow.scale.setScalar(1.06);stG.add(stGlow);
  const stomC=curve([V(.04,.39,-.08),V(.2,.3,0),V(.4,.15,.12),...cv(PA.stom)]);
  /* small intestine: duodenum then every real loop; large intestine and rectum */
  const siMat=TS(0xf59a86,{roughness:.4,clearcoat:.6});hintMats[3].push(siMat);['duodenum','jejunum','ileum'].forEach(n=>part(n,siMat));
  const si=curve([...cv(PA.duo),...cv(PA.si)]);
  const colMat=TS(0xd98a3d,{roughness:.45,clearcoat:.5});hintMats[4].push(colMat);part('colon',colMat);part('appendix',colMat);
  const recMat=TS(0xc4733a,{roughness:.45});hintMats[5].push(recMat);part('rectum',recMat);
  const colC=curve(cv(PA.col)),recC=curve(cv(PA.rec)),li=curve([...cv(PA.col),...cv(PA.rec)]);const FCOL=colC.getLength()/(colC.getLength()+recC.getLength());
  const anus=A(new T.TorusGeometry(.09,.035,12,24),TS(0x8a4b36));anus.rotation.x=Math.PI/2;anus.position.set(0,-3.0,-.6);hintMats[5].push(anus.material);
  /* heart and big vessels (real) */
  const ht=cent('heart',TS(0xd01f33,{roughness:.35,clearcoat:.7})),heart=ht.grp;
  part('aorta',TS(0xd02d3c,{roughness:.4}));part('svc',TS(0x3b5bdb));part('ivc',TS(0x3b5bdb));part('smv',TS(0x5b6ee1));
  /* nutrient route: gut wall, mesenteric vein, portal vein, liver, vena cava, heart */
  const vessel=curve([V(.1,-.8,.34),V(.05,-.62,.28),V(-.02,-.48,.3),V(-.12,-.3,.22),V(-.25,-.1,.2),V(-.3,.2,.15),V(-.17,.5,.1),V(-.1,.8,.12),V(0,1.0,.15)]);
  vtube(vessel.getPoints(40),.03,0x5b6ee1,{emissive:0x2233aa});
  /* organ hit points (real surface points plus the traced centre lines) */
  const seg=(c,n,a,b)=>Array.from({length:n},(_,i)=>c.getPointAt((a||0)+((b==null?1:b)-(a||0))*i/(n-1)));
  const ORG=[
   {name:'Mouth',pts:[V(0,2.65,.62),V(0,2.7,.66),V(0,2.6,.5),V(.12,2.65,.6),V(-.12,2.65,.6)],enter:V(0,2.65,.64)},
   {name:'Food pipe',pts:seg(oes,20,.0,.8),enter:oes.getPointAt(0)},
   {name:'Stomach',pts:samp('stomach',.13).concat(seg(stomC,8)),enter:stomC.getPointAt(0)},
   {name:'Small intestine',pts:seg(si,80,.05,1).concat(samp('jejunum',.14),samp('ileum',.14)),enter:si.getPointAt(0)},
   {name:'Large intestine',pts:seg(colC,70).concat(samp('colon',.14)),enter:colC.getPointAt(0)},
   {name:'Anus',pts:[V(0,-3,-.6),V(0,-2.85,-.57)],enter:V(0,-2.95,-.57)}];
  const DECOY=[{name:'Liver',pts:samp('liver',.13),say:'That is the liver. It makes bile to help digest fat, but food never passes through it. Follow the tube!'},
   {bonus:4,name:'Gall bladder',pts:samp('gb',.1),say:'That is the gall bladder. It stores bile. Food does not enter it.'},
   {bonus:3,name:'Pancreas',pts:samp('pancreas',.1),say:'That is the pancreas. It sends enzymes into the gut, but food does not pass through it.'},
   {bonus:3,name:'Kidneys',pts:samp('kidneyR',.12).concat(samp('kidneyL',.12)),say:'Those are the kidneys. They clean the blood and make urine. Food never goes there.'},
   {bonus:3,name:'Spleen',pts:samp('spleen',.1),say:'That is the spleen. It cleans the blood. Food never goes there.'},
   {name:'Heart',pts:samp('heart',.12),say:'That is the heart. It pumps blood. Food does not enter it.'},
   {name:'Lungs',pts:samp('lungR',.16,v=>v.x<-.35).concat(samp('lungL',.16,v=>v.x>.5)),say:'Those are the lungs. They are for air, not food.'}];
  /* labels and journey card */
  const SIDE=[-1,-1,1,-1,1,1],AN=[V(0,2.7,.68),V(0,1.9,-.08),V(.42,.38,.3),V(.04,-1.5,.45),(()=>{let b=null;samp('colon',.14).forEach(v=>{if(v.y>-1.6&&v.y<-.95&&(!b||v.x>b.x))b=v});return b?b.clone():V(.9,-1.05,.2)})(),V(0,-3,-.6)];
  const calls=ORG.map((o,i)=>w.callout(chal?'?':o.name,AN[i],SIDE[i])),labs=calls.map(c=>c.e);
  labs.forEach((e,i)=>{e.style.pointerEvents='auto';e.style.cursor='pointer';e.addEventListener('click',()=>{if(chal||done||busy||!STEPS[cur])return;if(STEPS[cur][0]===i){sc.put(cur,cur)}else{sc.say('Not that one yet. Tap or drag to the glowing part: '+ORG[STEPS[cur][0]].name+'.','bad')}})});

  [['Liver',V(-.5,-.1,.5),-1],['Gall bladder',V(-.44,-.4,.5),-1],['Heart',V(.17,.86,.45),1],['Spleen',V(.63,-.14,-.1),1],['Pancreas',V(.03,-.58,.2),1]].forEach(a=>{const c=w.callout(a[0],a[1],a[2]);c.e.style.opacity='.72';c.e.style.fontWeight='700'});
  const card=document.createElement('div');card.className='d3card '+(P?'row':'col');w.wrap.appendChild(card);
  const chips=STEPS.map((s,i)=>{const c=document.createElement('div');c.className='d3chip'+(i===0?' now':'');c.innerHTML=`<b>${i+1}</b><span>${chal?'Job '+(i+1):ORG[s[0]].name}</span>`;card.appendChild(c);return c});
  const rb=document.createElement('button');rb.className='d3btn';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}rb.textContent='Reset view';rb.onclick=()=>{try{w.resetView()}catch(e){}};w.wrap.appendChild(rb);
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else{cb.style.left='108px'}
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #e3d8ff;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.innerHTML='Organs, ribs, spine and teeth: <b>BodyParts3D</b>, &copy; The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/" target="_blank" rel="noopener">CC Attribution-Share Alike 2.1 Japan</a> (Mitsuhashi et al., Nucleic Acids Res. 2009). Models were simplified for the web.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cb);w.wrap.appendChild(cr);
  /* rice ball with a see-through glow so it can always be followed inside the tubes */
  const ball=new T.Group();w.scene.add(ball);
  const bm=w.gloss(0xfffbe6,{roughness:.55,clearcoat:.2,emissive:0x3a3418});const core=new T.Mesh(new T.SphereGeometry(.17,28,22),bm);ball.add(core);
  for(let i=0;i<14;i++){const g=new T.Mesh(new T.SphereGeometry(.035,10,8),w.gloss(0xfffff2,{roughness:.4}));g.scale.set(1,.55,.55);const a=i*2.4,b=Math.acos(1-2*(i+.5)/14);g.position.set(Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)).multiplyScalar(.165);g.lookAt(g.position.clone().multiplyScalar(2));ball.add(g)}
  const bglow=new T.Mesh(new T.SphereGeometry(.27,16,12),new T.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.62,depthTest:false,depthWrite:false}));bglow.renderOrder=20;ball.add(bglow);
  const halo=new T.Mesh(new T.TorusGeometry(.27,.018,10,40),new T.MeshBasicMaterial({color:0xffd34d,transparent:true,opacity:.9,depthWrite:false}));ball.add(halo);
  const hit=new T.Mesh(new T.SphereGeometry(.42,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ball.add(hit);w.draggables=[hit];
  const home=P?V(1.9,3.3,.9):V(2.4,3.0,.9);ball.position.copy(home);ball.scale.setScalar(1.35);
  const SHIFT=P?0:1.6,FOC=(v,d)=>{const x=w.local(v);x.x+=SHIFT;w.focus(x,d)};
  w.edgeR=P?8:198;const FD=P?18.2:15,FY=P?.8:.75,FULL=()=>w.focus(V(SHIFT,FY,0),FD);
  w.resetView=()=>{FULL()};w.focus(V(SHIFT,FY,0),FD,true);
  /* state */
  let cur=0,done=false,errs=0,busy=false,rest={w:home.clone(),loc:null};
  const mark=i=>chips[i]&&(chips[i].className='d3chip done');
  const setNow=()=>{chips.forEach((c,i)=>{if(i===cur&&!done)c.className='d3chip now'})};
  /* per-frame: bob, hint glow, heartbeat, breathing */
  let beat=false;
  w.loops.push((dt,t)=>{
   if(!dragging&&!busy&&!done){ball.position.y+=Math.sin(t*3)*.0016}
   halo.rotation.x=t*1.3;halo.rotation.y=t*.9;halo.visible=!done&&!busy&&!dragging;halo.material.opacity=.55+.4*Math.sin(t*4);
   const tgt=(!chal&&!done&&STEPS[cur])?STEPS[cur][0]:-1;hintMats.forEach((ms,i)=>ms.forEach(m=>{const k=i===tgt?.18+.16*Math.sin(t*5):0;m.emissive.setRGB(k*1,k*.8,k*.15)}));
   heart.scale.setScalar(1+.05*Math.sin(t*(beat?9:3.2)));
   const br=Math.sin(t*1.5);lR.grp.scale.set(1+.02*br,1+.035*br,1+.02*br);lL.grp.scale.set(1+.02*br,1+.035*br,1+.02*br);
   });
  /* motion helpers */
  const attach=()=>{if(ball.parent!==pivot)pivot.attach(ball)};
  const moveTo=(v,ms)=>{attach();const a=ball.position.clone();return w.tween(k=>ball.position.lerpVectors(a,v,k),ms)};
  const scaleTo=(s,ms)=>{const a=ball.scale.x;return w.tween(k=>ball.scale.setScalar(a+(s-a)*k),ms)};
  const colorTo=(hex,ms)=>{const a=bm.color.clone(),b=new T.Color(hex);return w.tween(k=>bm.color.lerpColors(a,b,k),ms)};
  const along=(c,ms,t0,t1)=>{attach();t0=t0||0;t1=t1==null?1:t1;return w.tween(k=>ball.position.copy(c.getPointAt(t0+(t1-t0)*k)),ms,true)};
  const ringAround=(c,ms)=>{const r=new T.Mesh(new T.TorusGeometry(.15,.03,10,24),w.gloss(0xff4f78,{emissive:0x551020}));pivot.add(r);const up=V(0,0,1),tan=new T.Vector3();return w.tween(k=>{c.getPointAt(k,r.position);c.getTangentAt(k,tan);r.quaternion.setFromUnitVectors(up,tan);r.scale.setScalar(1+.25*Math.sin(k*9))},ms,true).then(()=>pivot.remove(r))};
  const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n||18)}catch(e){}};
  const wp=v=>pivot.localToWorld(v.clone());
  /* the 4D part: every stop has motion, sound, particles, buzz */
  const fx=async o=>{
   buzz(24);
   if(o===0){FOC(V(0,2.65,.6),5.4);for(let n=0;n<4;n++){await w.tween(k=>{jaw.position.y=-.09*k},110);L.snd.pop&&L.snd.pop();await w.tween(k=>{jaw.position.y=-.09*(1-k)},110)}
    w.burst(wp(V(0,2.6,.72)),0xfff0b0,14,{s:.03,v:.8,g:-2.2,life:.9});w.burst(wp(V(0,2.6,.72)),0x9fdcff,8,{s:.035,v:.6,g:-1.4});await Promise.all([scaleTo(1.05,300),colorTo(0xffeaa0,300)])}
   if(o===1){FOC(V(0,1.45,0),9.6);await Promise.all([scaleTo(.95,300)]);L.snd.whoosh&&L.snd.whoosh();await Promise.all([along(oes,2200),ringAround(oes,2200)])}
   if(o===2){FOC(V(.45,.1,.2),6.6);await Promise.all([scaleTo(1.0,400)]);L.snd.fizz&&L.snd.fizz();
    for(let n=0;n<3;n++){await w.tween(k=>{const s=Math.sin(k*3.14);stG.scale.set(1+.1*s,1-.08*s,1+.05*s);stGlow.material.opacity=.35*s},380);w.burst(wp(V(.4+Math.random()*.25,.1+Math.random()*.15,.14)),0x9be8b6,6,{s:.035,v:.5,up:1.2,g:.6,life:1});buzz(14)}
    await along(stomC,1500);await colorTo(0xe8c27a,400)}
   if(o===3){FOC(V(0,-1.0,.3),7.6);await scaleTo(.9,300);L.snd.whoosh&&L.snd.whoosh();beat=true;const nut=w.flow(vessel,16,0xffd34d,2800,.055,.05);await along(si,3600);await nut;beat=false;await colorTo(0xd9a860,300)}
   if(o===4){FOC(V(0,-1.5,.2),8.4);await scaleTo(.95,300);await along(li,3800,0,FCOL);L.snd.pop&&L.snd.pop();w.burst(wp(V(.86,-.9,.1)),0x6ec6ff,12,{s:.04,v:.7,sx:.8,up:.2,g:-.3,life:1.4});await colorTo(0xb07a45,300)}
   if(o===5){FOC(V(0,-2.7,0),6.4);await Promise.all([along(li,1100,FCOL,1),scaleTo(.9,300)]);L.snd.drop&&L.snd.drop();scene_(ball);const a=ball.position.clone(),b=V(0,-3.3,-.35);await w.tween(k=>{ball.position.lerpVectors(a,b,k*k)},700);w.burst(ball.position.clone(),0xc9a06a,10,{s:.04,v:.8,g:-3,life:.8})}
   buzz(30)};
  const scene_=b=>{w.scene.attach(b)};
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-1+Math.random()*3,2+Math.random()*2,.8),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}buzz([40,60,40])};
  /* correct or wrong drops */
  real=async(step,slot)=>{
   if(done||busy)return;
   if(step!==cur||slot!==step){errs++;L.snd.no&&L.snd.no();buzz(60);const hint=chal?'Which organ does this job? Think: where is food chewed, churned, absorbed, dried and pushed out?':'Not there. Follow the tube from the mouth: what comes '+(cur===0?'first':'next')+'?';sc.say(hint,'bad');return}
   busy=true;const o=STEPS[step][0];L.snd.drop&&L.snd.drop();
   await moveTo(ORG[o].enter,o===0?380:500);
   const say=STEPS[step][1]+': '+STEPS[step][2];sc.say(say,'ok');
   await fx(o);mark(step);if(labs[o]){if(!chal)labs[o].className='d3lab done';else{labs[o].textContent=ORG[o].name;labs[o].className='d3lab done'}}
   rest={w:null,loc:ball.position.clone()};cur++;busy=false;setNow();if(cur<STEPS.length)FULL();
   if(cur>=STEPS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! Food travels about 8 to 9 metres from mouth to anus.','ok')}}
   else if(!chal){sc.say(STEPS[step][1]+' done. Next: drag the food to the '+STEPS[cur][1].toLowerCase()+'.','ok')}
   else sc.say('Job '+(cur+1)+': '+STEPS[cur][1]+'. Which organ does this?')};
  /* dragging the rice ball */
  let dragging=false,gs=1;const off=V(0,.55,0);
  w.onGrab=()=>{if(done||busy)return false;dragging=true;gs=ball.scale.x;scene_(ball);ball.scale.setScalar(gs*1.12);L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,ball.position);if(p)ball.position.copy(p.add(off))};
  const back=async()=>{ball.scale.setScalar(gs);const to=rest.loc?wp(rest.loc):rest.w;const a=ball.position.clone();await w.tween(k=>ball.position.lerpVectors(a,to,k),350);if(rest.loc)attach()};
  const pick=sp=>{let bi=-1,bd=1e9,isD=-1,dd=1e9;
   ORG.forEach((o,i)=>o.pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}));
   DECOY.forEach((o,i)=>o.pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y)-(o.bonus||0);if(d<dd){dd=d;isD=i}}));
   return{bi,bd,isD,dd}};
  w.pick=pick;w._t={ball,oes,stomC,si,li,colC,pivot,FOC,scaleTo};w._dbg=()=>({org:ORG.map(o=>[o.name,o.pts.length]),dec:DECOY.map(o=>{const mn=[9,9,9],mx=[-9,-9,-9];o.pts.forEach(p=>['x','y','z'].forEach((k,i)=>{mn[i]=Math.min(mn[i],p[k]);mx[i]=Math.max(mx[i],p[k])}));return [o.name,o.pts.length,mn.map(v=>+v.toFixed(2)),mx.map(v=>+v.toFixed(2))]})});
  w.onDrop=async()=>{dragging=false;const sp=w.toScreen(ball.position);const th=Math.max(46,Math.min(w.W,w.H)*.09);let{bi,bd,isD,dd}=pick(sp);
   if(!chal&&STEPS[cur]&&STEPS[cur][0]!==bi){const want=STEPS[cur][0];let m=1e9;ORG[want].pts.forEach(p=>{const q=w.toScreen(w.local(p)),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<m)m=d});if(m<=th*.7&&m<=dd+th*.3){bi=want;bd=m;isD=-1;dd=1e9}}
   if(bd>th&&dd>th){await back();return}
   if(dd+4<bd){await back();sc.say(DECOY[isD].say,'bad');L.snd.no&&L.snd.no();return}
   const step=STEPS.findIndex(q=>q[0]===bi);
   if(step<0){await back();sc.say('That is not part of this journey. Try another organ.','bad');return}
   if(step===cur){ball.scale.setScalar(gs);await sc.put(step,step)}else{await back();await sc.put(step,step)}};
  sc.say(chal?'Job 1: '+STEPS[0][1]+'. Which organ does this?':'Drag the rice ball into the mouth.');
  w.ballScreen=()=>w.toScreen(ball.position);w.anchor=i=>w.toScreen(w.local(ORG[i].pts[Math.floor(ORG[i].pts.length/2)]));stage._w3=w;ready()}
};

QLab.register({
id:'c10_digest',code:'10-B7',title:"Digestion: the journey of food",grade:10,subject:'Biology',emoji:'🍚',
hook:{title:"A bite of rice takes about a day to travel through you. Where does it go?",text:"Food is not used as it is. It is broken down and absorbed on a long tube from mouth to anus. Put the organs in order."},
prior:"You know that we eat food and that it gives us energy.",
guess:{q:"Where is most digested food absorbed into the blood?",options:["Stomach", "Small intestine", "Large intestine", "Mouth"],answer:1,hint:"It is very long and has finger-like villi.",after:"Follow the food."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),"Teeth chew and saliva starts to break down starch to sugar.",900],[S=>S.put(1,1),"The oesophagus pushes the food down by waves of muscle (peristalsis).",900],[S=>S.put(2,2),"The stomach churns the food and acid kills germs. Protein digestion starts.",900],[S=>S.put(3,3),"Bile and enzymes finish digestion. Villi absorb nutrients into the blood.",900],[S=>S.put(4,4),"The large intestine absorbs water and forms the waste (faeces).",900],[S=>S.put(5,5),"Waste leaves the body through the anus.",900]],
why:["The <span class=\"word\">alimentary canal</span> is one long tube: mouth, oesophagus, stomach, small intestine, large intestine, anus.", "Digestion breaks big food molecules into small ones the blood can carry: starch to glucose, protein to amino acids, fat to fatty acids.", "The small intestine is about 6 metres long and covered in <b>villi</b>, giving a huge surface to absorb nutrients.", "The large intestine absorbs water. Fibre (roughage) keeps the food moving."],
check:[{q:"Where does digestion of starch begin?",options:["Stomach", "Mouth", "Small intestine", "Large intestine"],answer:1,why:"Saliva contains amylase.",hint:"Chewing."},
 {q:"Villi are found in the…",options:["Stomach", "Mouth", "Small intestine", "Oesophagus"],answer:2,why:"They increase the surface area for absorption.",hint:"Absorption."},
 {q:"The large intestine mainly…",options:["Digests fat", "Absorbs water", "Makes bile", "Makes acid"],answer:1,why:"It takes water back from the waste.",hint:"Last part."}],
challenge:{text:"Follow the <b>rice</b>: put each process in the order it happens.",win:"Chewing, acid in the stomach, absorption in the small intestine, water absorption, then egestion."},
real:["Chewing food well helps digestion begin.", "Fibre in fruit and vegetables keeps the large intestine healthy.", "Oral rehydration solution works because the intestine absorbs sugar and salt with water."],
words:{"Digestion": "Breaking food into small molecules.", "Absorption": "Nutrients passing into the blood.", "Villi": "Tiny finger-like folds in the small intestine.", "Egestion": "Removal of undigested waste."}
});
})();
