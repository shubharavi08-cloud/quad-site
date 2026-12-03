(function(){
const CATS=[["1","Step 1"],["2","Step 2"],["3","Step 3"],["4","Step 4"],["5","Step 5"]];
const A=[["Pollen from anther","x","Pollen grains are made in the anther.","anther",0],["Pollination","x","A bee or the wind carries pollen to the stigma.","pollination",1],["Pollen tube","x","A tube grows down the style towards the ovule.","tube",2],["Fertilisation","x","The male cell joins the egg in the ovule: fertilisation.","fusion",3],["Seed and fruit","x","The fertilised ovule becomes a seed and the ovary becomes the fruit.","fruit",4]];
const B=[["Seed absorbs water","x","The seed takes in water and swells.","swell",0],["Radicle emerges","x","The root (radicle) breaks out and grows down.","radicle",1],["Plumule grows up","x","The shoot (plumule) grows up towards light.","plumule",2],["Leaves open","x","The first leaves open and turn green.","leaves",3],["Photosynthesis starts","x","Now the seedling makes its own food and the stored food is no longer needed.","photo",4]];
const SH=[3,0,4,1,2];
const build2=function(api){
 const chal=!!api.challenge;
 const A=[["Pollen from anther","Pollen is made","Pollen grains are made in the anther."],["Pollination","Pollen reaches stigma","A bee or the wind carries pollen to the stigma."],["Pollen tube","Grows down the style","A tube grows down the style towards the ovule."],["Fertilisation","Male + female cell fuse","The male cell joins the egg in the ovule: fertilisation."],["Seed and fruit","Ovule → seed, ovary → fruit","The fertilised ovule becomes a seed and the ovary becomes the fruit."]],B=[["Seed absorbs water","Imbibition","The seed takes in water and swells."],["Radicle emerges","First root","The root (radicle) breaks out and grows down."],["Plumule grows up","First shoot","The shoot (plumule) grows up towards light."],["Leaves open","Green leaves","The first leaves open and turn green."],["Photosynthesis starts","Makes own food","Now the seedling makes its own food and the stored food is no longer needed."]];
 QLab.kit.order(api,chal?{stim:"🌰 START: a dry seed in moist soil",resp:"🌱 END: a seedling that makes its own food",items:B,prompt:"Germination: drag each stage in order.",first:"What must the seed take in first?",hint:'Think about what must happen first.',done(){api.solved()},fail(){api.nope('Start from the first event and follow what happens next.')}}
  :{stim:"🐝 START: a bee lands on a flower",resp:"🍎 END: a fruit with seeds",items:A,prompt:'Drag each card into the numbered box in the right order.',first:'Which step comes first?',hint:'Think about what must happen first.',done(sc){api.award('did');api.ready();sc.say('All in order. Well done!','ok')}});
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D picture of one stage floats in the middle. Drag it onto the numbered pad for its place in the order.'});
 const P=sc.portrait,BASE=chal?B:A,ITEMS=SH.map(i=>BASE[i]);
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Germination in five stages.':'Put the stages in order')+'</b> Each picture is one step. Drag it onto the right numbered pad (1 to 5), or tap a pad name. Think: what must happen first?</p>';
 sc.say('Loading the 3D flower…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eefaf0 55%,#d6ecdc 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  let STY='skin';const TX={};
  const mkTex=k=>{if(TX[k])return TX[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const R=Math.random;let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
   g.fillStyle='rgb(225,225,225)';g.fillRect(0,0,256,256);
   if(k==='fur'){for(let i=0;i<5200;i++){const x=rnd()*256,y=rnd()*256,a=1.2+rnd()*.6,l=5+rnd()*7,v=130+rnd()*125|0;g.strokeStyle='rgba('+v+','+v+','+v+',.55)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
   else if(k==='feather'){for(let r=0;r<18;r++)for(let i=-1;i<17;i++){const x=i*16+(r%2)*8,y=r*14,v=185+rnd()*60|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.beginPath();g.ellipse(x+8,y+8,9,10,0,0,Math.PI*2);g.fill();g.strokeStyle='rgba(90,90,90,.55)';g.lineWidth=1.2;g.beginPath();g.arc(x+8,y+4,9,.15,Math.PI-.15);g.stroke();g.strokeStyle='rgba(120,120,120,.35)';g.beginPath();g.moveTo(x+8,y+2);g.lineTo(x+8,y+16);g.stroke()}}
   else if(k==='scale'){for(let r=0;r<22;r++)for(let i=-1;i<22;i++){const x=i*12+(r%2)*6,y=r*11,v=170+rnd()*70|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.beginPath();g.moveTo(x,y+5);g.lineTo(x+6,y);g.lineTo(x+12,y+5);g.lineTo(x+6,y+11);g.closePath();g.fill();g.strokeStyle='rgba(60,60,60,.5)';g.lineWidth=1;g.stroke()}}
   else if(k==='fish'){for(let r=0;r<26;r++)for(let i=-1;i<26;i++){const x=i*10+(r%2)*5,y=r*10,v=200+rnd()*55|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.beginPath();g.arc(x+5,y+4,6.5,0,Math.PI*2);g.fill();g.strokeStyle='rgba(80,80,80,.35)';g.lineWidth=1;g.beginPath();g.arc(x+5,y+4,6.5,-.3,Math.PI+.3);g.stroke()}}
   else if(k==='smooth'){for(let i=0;i<260;i++){const x=rnd()*256,y=rnd()*256,r=6+rnd()*18,v=190+rnd()*50|0;g.fillStyle='rgba('+v+','+v+','+v+',.22)';g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
   else{for(let i=0;i<340;i++){const x=rnd()*256,y=rnd()*256,r=3+rnd()*13,v=150+rnd()*100|0;g.fillStyle='rgba('+v+','+v+','+v+',.38)';g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
   const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.repeat.set(k==='scale'?3:2,2);t.needsUpdate=true;return TX[k]=t};
  const ROUGH={fur:.95,feather:.85,scale:.55,fish:.35,smooth:.5,skin:.6};
  const gs=(c,x)=>{if(typeof c==='object')return c;if(STY==='plain'||c===0xffffff||c===0x111111||c===0x222222||c===0x333333)return new T.MeshStandardMaterial({color:c,roughness:.45});return new T.MeshStandardMaterial(Object.assign({color:c,map:mkTex(STY),roughness:ROUGH[STY]||.7,metalness:STY==='fish'?.15:0},x||{}))};
  const E=(g,a,b,c,x,y,z,col,rz,ry,rx)=>{const o=new T.Mesh(new T.SphereGeometry(1,22,16),typeof col==='object'?col:gs(col));o.scale.set(a,b,c);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const CYL=(g,r,h,x,y,z,col,rz,rx,ry)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,12),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const TC=(g,r1,r2,h,x,y,z,col,rz,rx,ry)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r1,h,14),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const CONE=(g,r,h,x,y,z,col,rz,rx,ry,sz)=>{const o=new T.Mesh(new T.ConeGeometry(r,h,14),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);if(sz)o.scale.z=sz;g.add(o);return o};
  const eye=(g,x,y,z,r,c)=>{r=(r||.05)*.62;const m=new T.MeshStandardMaterial({color:c&&c!==0x111111?c:0x1a1208,roughness:.12,metalness:.1});E(g,r,r,r,x,y,z,m);E(g,r*.28,r*.28,r*.28,x+r*.55,y+r*.45,z+(z>0?r*.5:-r*.5),0xffffff)};
  const eyes=(g,x,y,z,r,c)=>{eye(g,x,y,z,r,c);eye(g,x,y,-z,r,c)};
  const BX=(g,x,y,z,a,b,c,col,rx,ry,rz)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const MET=(c,r)=>new T.MeshStandardMaterial({color:c,metalness:.8,roughness:r||.4});
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.85});
  const GLS=(c,o)=>new T.MeshPhysicalMaterial({color:c||0xdff1fb,transparent:true,opacity:o||.35,roughness:.05,clearcoat:.6,depthWrite:false});
  const SOILB=(g,w,h,d,y)=>BX(g,0,y,0,w,h,d,new T.MeshStandardMaterial({color:0x6b4f35,roughness:.95,transparent:true,opacity:.5,depthWrite:false}));
  const TUBE=(g,pts,r,mat)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])));const m=new T.Mesh(new T.TubeGeometry(c,24,r,8,false),mat);g.add(m);return m};
  const petals=(g,n,len,col,y,tilt)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n,h=G();h.rotation.y=a;h.position.y=y;const p=E(h,len*.45,.03,len*.22,len*.55,0,0,MAT(col,.8),0,0,tilt||.25);g.add(h)}};
  const bee=(g)=>{const bm=MAT(0xe3b020,.7),dk=MAT(0x1c1c1c,.6);E(g,.17,.13,.13,.0,0,0,bm);E(g,.1,.12,.12,-.2,0,0,dk);E(g,.09,.1,.1,.2,.0,0,dk);E(g,.1,.1,.11,.3,0,0,MAT(0x2a2a2a,.6));for(let i=0;i<3;i++){const t=new T.Mesh(new T.TorusGeometry(.12-.01*i,.02,6,14),dk);t.rotation.y=Math.PI/2;t.position.set(-.1+i*.1,0,0);g.add(t)}for(const z of[1,-1])E(g,.17,.015,.08,.0,.15,z*.14,GLS(0xe8f0f4,.6),0,z*.3,z*.2);for(let i=0;i<3;i++)for(const z of[1,-1])TC(g,.01,.008,.16,.08-i*.1,-.13,z*.07,dk,z*.5)};
  const seed=(g,x,y,z,s,col)=>E(g,.2*s,.13*s,.12*s,x,y,z,MAT(col||0xc9a86a,.7));
  const MK={
   anther(){const g=G();petals(g,6,1.0,0xf0a0c0,-.1,.2);E(g,.06,.06,.06,0,0,0,MAT(0x4f8a3a));for(let i=0;i<4;i++){const a=i*Math.PI/2+.4,x=Math.cos(a)*.3,z=Math.sin(a)*.3;TC(g,.015,.012,.55,x,.25,z,MAT(0x9bbf5a,.8));E(g,.06,.12,.06,x,.55,z,MAT(0xe8b923,.6))}for(let i=0;i<22;i++){const a=i*2.4,r=.12+(i%6)*.05;E(g,.022,.022,.022,Math.cos(a)*r,.4+(i%7)*.09,Math.sin(a)*r,MAT(0xf2cf3a,.5))}return g},
   pollination(){const g=G();petals(g,7,1.1,0xf2f2f6,0,.3);CYL(g,.05,.4,0,.18,0,MAT(0x8abf4a,.8));E(g,.08,.08,.08,0,.42,0,MAT(0xd7c24a,.5));for(let i=0;i<5;i++){const a=i*1.26;E(g,.04,.07,.04,Math.cos(a)*.22,.2,Math.sin(a)*.22,MAT(0xe8b923,.6))}const b=G();b.position.set(.28,.58,.0);b.rotation.z=-.3;g.add(b);bee(b);return g},
   tube(){const g=G();const gl=GLS(0xe6efd8,.45);E(g,.3,.28,.3,0,-.4,0,gl);TC(g,.07,.07,.75,0,.08,0,gl);E(g,.13,.1,.13,0,.5,0,MAT(0xdbe36a,.6));for(let i=0;i<3;i++)E(g,.07,.1,.07,-.12+i*.12,-.45,(i%2)*.1-.05,MAT(0x7aa84a,.7));E(g,.055,.055,.055,.06,.6,.0,MAT(0xf2cf3a,.5));TUBE(g,[[0.06,.58,0],[.03,.4,0],[-.02,.1,0],[0,-.15,0],[-.03,-.38,0]],.018,MAT(0xf2cf3a,.5));return g},
   fusion(){const g=G();E(g,.5,.62,.5,0,0,0,GLS(0xcfe8b8,.5));E(g,.25,.3,.25,0,-.05,0,GLS(0xf4f0c8,.55));E(g,.1,.1,.1,0,-.2,0,MAT(0xe8789a,.5));E(g,.06,.06,.06,-.1,0,0,MAT(0xb894e0,.5));E(g,.06,.06,.06,.1,0,0,MAT(0xb894e0,.5));TUBE(g,[[0,.95,0],[.02,.7,0],[0,.45,0],[0,.2,0]],.025,MAT(0xf2cf3a,.5));E(g,.07,.07,.07,0,.12,0,new T.MeshStandardMaterial({color:0xfff2a0,emissive:0xe8c22a,emissiveIntensity:.8,roughness:.5}));E(g,.18,.18,.18,0,-.2,0,new T.MeshStandardMaterial({color:0xffe08a,transparent:true,opacity:.28,emissive:0xe8a82a,emissiveIntensity:.5,depthWrite:false}));return g},
   fruit(){const g=G();E(g,.5,.46,.5,-.35,0,0,MAT(0xb8261f,.55));TC(g,.02,.02,.2,-.35,.5,0,MAT(0x5a3a22,.8),.2);E(g,.12,.03,.07,-.2,.55,0,MAT(0x4f8a3a,.7),0,0,.5);const h=new T.Mesh(new T.SphereGeometry(.5,28,18,0,Math.PI),MAT(0xf2e6b8,.8));h.scale.set(1,.92,1);h.position.set(.55,0,0);h.rotation.y=Math.PI/2;g.add(h);E(g,.5,.46,.01,.55,0,0,MAT(0xf2e6b8,.8));for(let i=0;i<4;i++)E(g,.06,.1,.03,.55+(i-1.5)*.1,.02,.02,MAT(0x4a2e1c,.5));return g},
   swell(){const g=G();SOILB(g,1.5,.5,.9,-.4);seed(g,0,-.1,.3,1.6);for(let i=0;i<5;i++)E(g,.03,.045,.03,-.35+i*.18,-.02+.05*(i%2),.5,GLS(0x9fd0f0,.8));for(let i=0;i<8;i++)E(g,.18,.018,.14,-.7+(i%4)*.46,-.14,-.2+(i>>2)*.3,GLS(0x7a5a3a,.0),0,0,0);return g},
   radicle(){const g=G();SOILB(g,1.5,.8,.9,-.55);seed(g,0,.0,.3,1.6);TUBE(g,[[-.1,-.05,.3],[-.2,-.25,.3],[-.15,-.5,.3],[-.25,-.7,.3]],.03,MAT(0xf2eadb,.7));return g},
   plumule(){const g=G();SOILB(g,1.5,.8,.9,-.55);seed(g,-.1,-.06,.3,1.2);TUBE(g,[[-.18,-.1,.3],[-.25,-.35,.3],[-.2,-.65,.3]],.03,MAT(0xf2eadb,.7));TUBE(g,[[-.05,.05,.3],[0,.3,.3],[.08,.5,.3],[.2,.62,.3]],.035,MAT(0x9fbf5a,.7));E(g,.07,.05,.05,.24,.64,.3,MAT(0x6f9f3a,.7));return g},
   leaves(){const g=G();SOILB(g,1.5,.8,.9,-.55);seed(g,-.05,-.1,.3,1.0);TUBE(g,[[-.12,-.14,.3],[-.2,-.4,.3],[-.15,-.68,.3]],.028,MAT(0xf2eadb,.7));TUBE(g,[[0,.0,.3],[0,.4,.3],[0,.75,.3]],.04,MAT(0x7aa84a,.7));[[.2,.78],[-.2,.76]].forEach((p,i)=>E(g,.22,.03,.12,p[0],p[1],.3,MAT(0x3f8a3a,.7),0,0,i?.4:-.4));return g},
   photo(){const g=G();SOILB(g,1.5,.8,.9,-.55);TUBE(g,[[-.12,-.14,.3],[-.2,-.4,.3],[-.15,-.68,.3]],.028,MAT(0xf2eadb,.7));TUBE(g,[[0,-.1,.3],[0,.5,.3],[0,1.0,.3]],.05,MAT(0x7aa84a,.7));[[.28,.9],[-.28,.85],[.25,.6],[-.25,.55]].forEach((p,i)=>E(g,.3,.03,.16,p[0],p[1],.3,MAT(0x3f8a3a,.7),0,0,(i%2)?.4:-.4));const s=E(g,.2,.2,.2,.85,1.15,.3,new T.MeshStandardMaterial({color:0xffd34d,emissive:0xffb020,emissiveIntensity:.9,roughness:.5}));for(let i=0;i<8;i++){const a=i*Math.PI/4;BX(g,.85+Math.cos(a)*.34,1.15+Math.sin(a)*.34,.3,.1,.02,.02,MAT(0xffd34d,.5),0,0,a)}return g}
  };





  const STYLE={};const SM={anther:.9,pollination:.9,tube:1,fusion:1.1,fruit:.9,swell:1,radicle:1,plumule:1,leaves:1,photo:.8};const TILT={};const build=k=>{STY='plain';let m=MK[k]();if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const padCols=[0xf0a030,0xe5658a,0x7bbf5a,0x5ec8ff,0xb06ac8];
  const PADS=P?[V(-1.7,-.6,.6),V(0,-.6,.6),V(1.7,-.6,.6),V(-.9,-2.7,.6),V(.9,-2.7,.6)]:[V(-4.6,-1.3,.7),V(-2.3,-1.3,.7),V(0,-1.3,.7),V(2.3,-1.3,.7),V(4.6,-1.3,.7)];
  const PR=P?.7:.95;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.2:8.4,P?4.3:8.5,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-4.2:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,48),new T.MeshStandardMaterial({color:padCols[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.06,10,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(ITEMS[cur][4],i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.4,1.2):V(0,1.0,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  const placedSet=new Set();let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.9:1.3;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The flower and seed pictures are simple OSH 3D drawings. Steps checked against NCERT Class 10 Science (How do organisms reproduce?) and Britannica.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:15,FY=P?-.5:-.1,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Picture '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which step comes next?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(false)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy)return;const ix=ITEMS.findIndex(q=>q[4]===step);if(ix<0||placedSet.has(ix))return;if(ix!==cur){if(zone!==step)return;cur=ix;setPart();await w.wait(450)}const it=ITEMS[cur],right=it[4];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that place. What must happen before this step? Try again.':'Not that place. Think about what must already have happened before this step.','bad');
    if(chal&&errs>=3)api.nope('Order: seed absorbs water, root emerges, shoot grows up, leaves open, photosynthesis starts.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=[0,.25];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.4:.42);m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say('✅ '+CATS[zone][1]+': '+it[0]+'. '+it[2],'ok');await w.wait(900);
   placedSet.add(cur);cur=ITEMS.findIndex((q,ii)=>!placedSet.has(ii));busy=false;if(cur<0){cur=ITEMS.length;done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! Pollen made, pollination, pollen tube, fertilisation, seed and fruit.','ok')}}else setPart()};
  w.onGrab=()=>{if(done||busy)return false;dragging=true;L.snd.pop&&L.snd.pop();return true};
  const near=()=>{const sp=w.toScreen(part.position);let bi=-1,bd=1e9;for(let i=0;i<CATS.length;i++){const q=zs(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}return{bi,bd}};
  const TH=()=>Math.max(60,Math.min(w.W,w.H)*.17);
  w.onMove=ray=>{const p=w.planeHit(ray,part.position);if(p)part.position.copy(p);const r=near();hov=r.bd<TH()?r.bi:-1};
  w.onDrop=async()=>{dragging=false;const r=near();w.last={bi:r.bi,bd:r.bd,th:TH(),cur};hov=-1;if(r.bd>TH()){await back();return}await sc.put(ITEMS[cur][4],r.bi)};
  w.pick=near;w.ballScreen=()=>w.toScreen(part.position);w.anchor=i=>zs(i);w.dbg=()=>({cur,busy,done,errs,last:w.last});w.zoneOf=()=>(ITEMS[cur]&&ITEMS[cur][4]);
  w.showKind=k=>{if(model)part.remove(model);model=build(k);model.scale.setScalar(PS*model.userData.sm);part.add(model);model.rotation.y=-.5};
  stage._w3=w;setPart();ready()}
};
QLab.register({
id:'c10_flowerrep',code:'10-B9',title:"Reproduction in flowering plants",grade:10,subject:'Biology',emoji:'🌸',
hook:{title:"A bee visits a flower. Weeks later there is a fruit. What happened in between?",text:"Pollen must reach the right place, a tube must grow, and two cells must join. Put the steps in order."},
prior:"You know that flowers make seeds and fruits.",
guess:{q:"The transfer of pollen from the anther to the stigma is called…",options:["Fertilisation", "Pollination", "Germination", "Photosynthesis"],answer:1,hint:"Poll-ination is moving pollen.",after:"Order the steps."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),"Pollen grains are made in the anther.",900],[S=>S.put(1,1),"A bee or the wind carries pollen to the stigma.",900],[S=>S.put(2,2),"A tube grows down the style towards the ovule.",900],[S=>S.put(3,3),"The male cell joins the egg in the ovule: fertilisation.",900],[S=>S.put(4,4),"The fertilised ovule becomes a seed and the ovary becomes the fruit.",900]],
why:["<span class=\"word\">Pollination</span> is the transfer of pollen from an anther to a stigma, by insects, wind, water or birds.", "A pollen tube grows down the style and carries the male gamete to the ovule. The two gametes fuse: <span class=\"word\">fertilisation</span>.", "The fertilised ovule becomes the <b>seed</b>; the ovary becomes the <b>fruit</b>.", "Germination needs water, air and warmth. Light is not needed until the leaves open."],
check:[{q:"The ovary of a flower becomes the…",options:["Seed", "Fruit", "Stem", "Petal"],answer:1,why:"The ovary ripens into the fruit.",hint:"Apple, mango."},
 {q:"Fertilisation happens in the…",options:["Anther", "Ovule", "Petal", "Stigma"],answer:1,why:"The male gamete joins the egg in the ovule.",hint:"Inside the ovary."},
 {q:"Which is NOT needed for germination?",options:["Water", "Air", "Warmth", "Sunlight"],answer:3,why:"Seeds sprout underground, in the dark.",hint:"Underground."}],
challenge:{text:"Put the stages of <b>seed germination</b> in order.",win:"Water in, root out, shoot up, leaves open, then photosynthesis begins."},
real:["Bees are vital for pollinating mango, apple and many crops.", "Farmers soak seeds before sowing to speed up germination.", "Wind pollinates rice, wheat and maize."],
words:{"Pollination": "Transfer of pollen to a stigma.", "Fertilisation": "Fusion of male and female gametes.", "Germination": "A seed starting to grow.", "Ovule": "Part of the ovary that becomes the seed."}
});
})();
