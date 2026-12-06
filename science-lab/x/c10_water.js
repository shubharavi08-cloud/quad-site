(function(){
const SRC='';let A3='';
const CATS=[];
const A=[["River intake","Water is pumped in","Water is pumped in from a river or reservoir. It is muddy and unsafe.","intake",0],["Screening","Big objects removed","Screens remove leaves, sticks and plastic.","screen",1],["Alum + settling","Mud clumps and sinks","Alum makes fine mud stick together so it settles. This is sedimentation.","settle",2],["Sand filter","Tiny particles removed","Sand and gravel filters remove the tiny particles left.","sand",3],["Chlorination","Germs killed","A little chlorine kills germs. Always last, on clear water.","chlorine",4],["Storage + pipes","Clean water supplied","Clean water is stored and sent through pipes to homes.","storage",5]];
const B=[["Evaporation","Sun turns water to vapour","Heat from the Sun turns sea water into water vapour.","evap",0],["Condensation","Vapour cools into clouds","Rising vapour cools and forms tiny droplets: clouds.","cond",1],["Precipitation","Rain, snow or hail","Droplets join and fall as rain, snow or hail.","precip",2],["Runoff + collection","Back to rivers and sea","Water flows over the land into rivers and back to the sea.","runoff",3]];
const SH=[[3,0,5,1,4,2],[2,0,3,1]];
const build2=function(api){
 const chal=!!api.challenge;
 const A=[["River intake","Water is pumped in","Water is pumped in from a river or reservoir. It is muddy and unsafe."],["Screening","Big objects removed","Screens remove leaves, sticks and plastic."],["Alum + settling","Mud clumps and sinks","Alum makes fine mud stick together so it settles. This is sedimentation."],["Sand filter","Tiny particles removed","Sand and gravel filters remove the tiny particles left."],["Chlorination","Germs killed","A little chlorine kills germs. Always last, on clear water."],["Storage + pipes","Clean water supplied","Clean water is stored and sent through pipes to homes."]],B=[["Evaporation","Sun turns water to vapour","Heat from the Sun turns sea water into water vapour."],["Condensation","Vapour cools into clouds","Rising vapour cools and forms tiny droplets: clouds."],["Precipitation","Rain, snow or hail","Droplets join and fall as rain, snow or hail."],["Runoff + collection","Back to rivers and sea","Water flows over the land into rivers and back to the sea."]];
 QLab.kit.order(api,chal?{stim:"☁️ START: the Sun warms the sea",resp:"🌧️ END: water returns to the sea",items:B,prompt:"Water cycle: drag each step into order.",first:"What does the Sun do first?",hint:'Think about what must happen first.',done(){api.solved()},fail(){api.nope('Start from the first event and follow what happens next.')}}
  :{stim:"🌊 START: muddy river water",resp:"🚰 END: safe water at your tap",items:A,prompt:'Drag each card into the numbered box in the right order.',first:'Which step comes first?',hint:'Think about what must happen first.',done(sc){api.award('did');api.ready();sc.say('All in order. Well done!','ok')}});
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D picture of one stage floats in the middle. Drag it onto the numbered pad for its place in the order.'});
 const P=sc.portrait,BASE=chal?B:A,ITEMS=SH[chal?1:0].map(i=>BASE[i]),NN=ITEMS.length;const CATS=ITEMS.map((q,i)=>[String(i+1),'Step '+(i+1)]);
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'The water cycle in four steps.':'Put the steps in order')+'</b> Each picture is one step. Drag it onto the right numbered pad (1 is first), or tap a pad name. Think: what must happen first?</p>';
 sc.say('Loading the 3D water scenes…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eaf4fb 55%,#cfe3f0 100%)'});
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
  const WTR=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o||.6,roughness:.15,depthWrite:false});
  const cloud=(g,x,y,z,s,col)=>{const m=MAT(col||0xf3f5f7,.95);[[0,0,.0,.34],[.3,.05,.05,.28],[-.3,-.02,0,.26],[.12,.18,-.05,.26],[-.12,.16,0,.22]].forEach(p=>E(g,p[3]*s,p[3]*s*.8,p[3]*s,x+p[0]*s,y+p[1]*s,z+p[2]*s,m));return g};
  const tank=(g,w,h,d,y)=>{BX(g,0,y,0,w,h,d,GLS(0xe6f1f6,.22));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>BX(g,p[0]*w/2,y,p[1]*d/2,.04,h,.04,MAT(0x8a949b,.5)))};
  const MK={
   intake(){const g=G();BX(g,0,-.45,0,1.7,.3,1.0,WTR(0x8a7a4e,.75));BX(g,0,-.28,0,1.7,.04,1.0,WTR(0xa08e5a,.55));const m=MET(0x7d8890,.4,.7);TUBE(g,[[-.5,-.4,0],[-.5,.25,0],[-.2,.5,0],[.5,.5,0],[.7,.25,0]],.07,m);BX(g,-.5,-.05,0,.3,.28,.3,MAT(0x3f6c8c,.5));CYL(g,.05,.2,.7,.1,0,m);for(let i=0;i<4;i++)E(g,.04,.06,.04,.7,-.05-i*.0,.02,WTR(0x8a7a4e,.8));return g},
   screen(){const g=G();BX(g,0,-.5,0,1.7,.2,.9,WTR(0x7f8f62,.7));const m=MET(0x6f7a82,.45,.7);BX(g,0,.55,0,1.1,.06,.06,m);BX(g,0,-.1,0,1.1,.06,.06,m);BX(g,-.55,.22,0,.06,.7,.06,m);BX(g,.55,.22,0,.06,.7,.06,m);for(let i=0;i<9;i++)CYL(g,.015,.64,-.45+i*.11,.22,0,m);
    [[-.7,.4],[-.65,.2],[-.72,0],[-.62,-.15]].forEach((p,i)=>E(g,.13,.02,.08,p[0],p[1],.1*(i%2),MAT(i%2?0x6a8a3a:0x8a6a2a,.9),0,0,.6*(i-1.5)));CYL(g,.03,.5,-.7,.1,.2,MAT(0x6d4f2c,.9),.5);const bt=CYL(g,.07,.3,-.68,-.25,.15,GLS(0xd8e8f0,.5),.9);return g},
   settle(){const g=G();tank(g,1.2,1.0,.8,0);BX(g,0,-.35,0,1.12,.28,.72,MAT(0x7a5e38,.95));BX(g,0,.12,0,1.14,.68,.74,WTR(0xb9a47a,.35));for(let i=0;i<10;i++)E(g,.05,.04,.05,-.4+(i%5)*.2,-.1+(i%3)*.14,-.2+(i%2)*.3,MAT(0x9a8458,.9));CYL(g,.05,.3,.62,.6,0,MET(0x8a949b,.5,.6));E(g,.05,.05,.05,.62,.45,0,WTR(0xdfe8ee,.8));return g},
   sand(){const g=G();tank(g,1.2,1.3,.8,0);BX(g,0,.45,0,1.14,.3,.72,WTR(0xb4a27c,.45));BX(g,0,.2,0,1.14,.22,.72,MAT(0xe3d2a8,.95));BX(g,0,-.0,0,1.14,.22,.72,MAT(0xcdb88a,.95));for(let i=0;i<18;i++)E(g,.07,.055,.07,-.5+(i%9)*.125,-.28+(i%2)*.1,-.2+((i/9)|0)*.4,MAT(0x8d8f90,.9));BX(g,0,-.5,0,1.14,.12,.72,WTR(0xcfe6f0,.7));CYL(g,.05,.35,.62,-.5,0,MET(0x8a949b,.5,.6),Math.PI/2);return g},
   chlorine(){const g=G();CYL(g,.4,.6,0,-.3,0,GLS(0xe6f1f6,.25));CYL(g,.37,.45,0,-.38,0,WTR(0xcfe6f0,.6));const b=G();b.position.set(0,.55,0);b.rotation.z=2.4;b.position.x=-.2;CYL(b,.14,.4,0,0,0,MAT(0xd9d27a,.6));CYL(b,.07,.14,0,.26,0,MAT(0x3f8a5a,.6));g.add(b);for(let i=0;i<3;i++)E(g,.035,.05,.035,-.02,.1-i*.2,0,WTR(0xd9e6a0,.8));return g},
   storage(){const g=G();const m=MAT(0xb9c0c4,.6);CYL(g,.38,.5,0,.5,0,m);CONE(g,.4,.18,0,.84,0,MAT(0x7d8a94,.6));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>CYL(g,.025,.9,p[0]*.25,-.0,p[1]*.25,MAT(0x6d757b,.6)));BX(g,0,.1,0,.6,.03,.03,MAT(0x6d757b,.6));TUBE(g,[[0,.25,0],[0,-.5,0],[.5,-.5,.1],[.9,-.5,.1]],.04,MET(0x5f7f9a,.5,.5));[[.9,-.55],[.5,-.2]].forEach((p,i)=>{const h=G();h.position.set(p[0],p[1]-.1,.1+i*.05);BX(h,0,0,0,.3,.22,.26,MAT(0xe3d6b8,.9));CONE(h,.24,.16,0,.19,0,MAT(0xb4523a,.9),0,0,Math.PI/4);g.add(h)});return g},
   evap(){const g=G();BX(g,0,-.5,0,1.7,.3,1.0,WTR(0x2f6f9a,.8));const s=E(g,.2,.2,.2,.65,.62,-.1,new T.MeshStandardMaterial({color:0xf4c542,emissive:0xf0a020,emissiveIntensity:.8,roughness:.6}));for(let i=0;i<8;i++){const a=i*Math.PI/4;BX(g,.65+Math.cos(a)*.34,.62+Math.sin(a)*.34,-.1,.12,.025,.025,MAT(0xf4c542,.6),0,0,a)}for(let i=0;i<5;i++){E(g,.07,.1,.05,-.5+i*.18,-.2+.18*(i%3),0,WTR(0xf2f6f8,.5))}return g},
   cond(){const g=G();cloud(g,0,.2,0,1.5);for(let i=0;i<6;i++)E(g,.04,.04,.04,-.4+i*.16,-.2+.1*(i%2),0,WTR(0xf2f6f8,.6));BX(g,0,-.55,0,1.4,.1,.8,WTR(0x2f6f9a,.7));return g},
   precip(){const g=G();cloud(g,0,.35,0,1.5,0x9aa4ac);for(let i=0;i<10;i++){CYL(g,.012,.28,-.45+i*.1,-.1-.1*(i%3),0,WTR(0x9cc7e6,.8))}BX(g,0,-.6,0,1.4,.1,.8,WTR(0x2f6f9a,.7));return g},
   runoff(){const g=G();CONE(g,.7,.9,-.45,-.1,0,MAT(0x5f8f4a,.95));CONE(g,.25,.3,-.45,.45,0,MAT(0xe9edf0,.95));BX(g,.55,-.5,0,1.0,.2,1.0,WTR(0x2f6f9a,.8));TUBE(g,[[-.45,.2,.1],[-.35,-.05,.35],[-.1,-.3,.4],[.2,-.5,.4]],.045,WTR(0x4f9ad0,.85));return g}
  };







  const STYLE={};const SM={intake:1,screen:1,settle:1,sand:.95,chlorine:1.1,storage:.95,evap:1,cond:1.1,precip:1.1,runoff:1};const MESH={},MSZ={rohu:1,frog:1,lizard:1.1,dog:1},MC={};const b64=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};const loadMesh=k=>MC[k]||(MC[k]=(async()=>{const J=await (await fetch(A3+k+'.json')).json();const q=b64(J.p,Int16Array),u=b64(J.uv,Uint16Array),ix=b64(J.i,Uint16Array);const pos=new Float32Array(q.length),uv=new Float32Array(u.length);for(let i=0;i<q.length;i++)pos[i]=q[i]/32767;for(let i=0;i<u.length;i++)uv[i]=u[i]/65535;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeVertexNormals();const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=A3+k+'.jpg'});const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;cv.getContext('2d').drawImage(img,0,0);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4;t.needsUpdate=true;const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,roughness:.88,metalness:0}));const g=new T.Group();m.rotation.y=Math.PI;g.add(m);g.scale.setScalar(MSZ[k]||1);return g})());const TILT={};const build=k=>{STY='plain';let m=MK[k]();if(MESH[k]){const gg=m;loadMesh(MESH[k]).then(src=>{const n=src.clone();while(gg.children.length)gg.remove(gg.children[0]);gg.add(n)}).catch(x=>{try{console.warn('mesh fallback',k,x)}catch(y){}})}if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const padCols=[0xf0a030,0xe5658a,0x7bbf5a,0x5ec8ff,0xb06ac8,0xe07a3a];
  const PADS=NN===6?(P?[V(-1.7,-.6,.6),V(0,-.6,.6),V(1.7,-.6,.6),V(-1.7,-2.7,.6),V(0,-2.7,.6),V(1.7,-2.7,.6)]:[V(-4,-1.1,.7),V(-2.4,-1.1,.7),V(-.8,-1.1,.7),V(.8,-1.1,.7),V(2.4,-1.1,.7),V(4,-1.1,.7)]):(P?[V(-.9,-.6,.6),V(.9,-.6,.6),V(-.9,-2.7,.6),V(.9,-2.7,.6)]:[V(-3.3,-1.3,.7),V(-1.1,-1.3,.7),V(1.1,-1.3,.7),V(3.3,-1.3,.7)]);
  const PR=NN===6?(P?.62:.68):(P?.7:.95);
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
  cr.textContent='The water pictures are simple OSH 3D drawings. Steps checked against NCERT Class 8 and 10 Science and standard municipal water treatment practice.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:(NN===6?12.4:13),FY=P?-.5:(NN===6?-.85:-.7),FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Picture '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. What step is this?')};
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
    if(chal&&errs>=3)api.nope('Order: evaporation, condensation, precipitation, runoff and collection.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=[0,.25];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(NN===6?(P?.36:.52):(P?.4:.5));m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say('✅ '+CATS[zone][1]+': '+it[0]+'. '+it[2],'ok');await w.wait(900);
   placedSet.add(cur);cur=ITEMS.findIndex((q,ii)=>!placedSet.has(ii));busy=false;if(cur<0){cur=ITEMS.length;done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! Intake, screening, alum and settling, sand filter, chlorination, then storage and pipes.','ok')}}else setPart()};
  w.onGrab=()=>{if(done||busy)return false;dragging=true;L.snd.pop&&L.snd.pop();return true};
  const near=()=>{const sp=w.toScreen(part.position);let bi=-1,bd=1e9;for(let i=0;i<NN;i++){const q=zs(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}return{bi,bd}};
  const TH=()=>Math.max(60,Math.min(w.W,w.H)*.17);
  w.onMove=ray=>{const p=w.planeHit(ray,part.position);if(p)part.position.copy(p);const r=near();hov=r.bd<TH()?r.bi:-1};
  w.onDrop=async()=>{dragging=false;const r=near();w.last={bi:r.bi,bd:r.bd,th:TH(),cur};hov=-1;if(r.bd>TH()){await back();return}await sc.put(ITEMS[cur][4],r.bi)};
  w.pick=near;w.ballScreen=()=>w.toScreen(part.position);w.anchor=i=>zs(i);w.dbg=()=>({cur,busy,done,errs,last:w.last});w.zoneOf=()=>(ITEMS[cur]&&ITEMS[cur][4]);
  w.showKind=k=>{if(model)part.remove(model);model=build(k);model.scale.setScalar(PS*model.userData.sm);part.add(model);model.rotation.y=-.5};
  stage._w3=w;setPart();ready()}
};
QLab.register({
id:'c10_water',code:'10-C7',title:"From river to tap: making water safe",grade:10,subject:'Chemistry',emoji:'🚰',
hook:{title:"Muddy river water goes in. Clean tap water comes out. What happens in between?",text:"Cities treat water in a fixed order. Each step removes something. Put the steps in the right order."},
prior:"You know that river water can look muddy and may carry germs.",
guess:{q:"Which is the LAST step in treating drinking water?",options:["Filtering through sand", "Adding chlorine to kill germs", "Letting mud settle", "Removing big leaves"],answer:1,hint:"After the water looks clean, it still needs to be made germ-free.",after:"Build the whole line."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),"Water is pumped in from a river or reservoir. It is muddy and unsafe.",900],[S=>S.put(1,1),"Screens remove leaves, sticks and plastic.",900],[S=>S.put(2,2),"Alum makes fine mud stick together so it settles. This is sedimentation.",900],[S=>S.put(3,3),"Sand and gravel filters remove the tiny particles left.",900],[S=>S.put(4,4),"A little chlorine kills germs. Always last, on clear water.",900],[S=>S.put(5,5),"Clean water is stored and sent through pipes to homes.",900]],
why:["<span class=\"word\">Water treatment</span> follows a fixed order: screening, sedimentation (alum), filtration, chlorination.", "Alum clumps tiny mud so it settles. Sand filters catch what is left. Chlorine kills germs, so it comes last on clear water.", "At home you can boil water or use a candle or UV filter. Boiling kills germs but does not remove chemicals.", "Safe water prevents cholera, typhoid and diarrhoea. Clean water is a basic right."],
check:[{q:"Why is alum added?",options:["To kill germs", "To make mud settle", "To add taste", "To make water hot"],answer:1,why:"It makes fine mud clump together and sink.",hint:"Sedimentation."},
 {q:"Which step kills germs?",options:["Screening", "Settling", "Chlorination", "Sand filter"],answer:2,why:"Chlorine kills bacteria and other germs.",hint:"A chemical."},
 {q:"Why is chlorine added after filtering?",options:["It works best on clear water", "It is cheaper", "It makes mud", "It cools water"],answer:0,why:"Mud and dirt use up the chlorine.",hint:"Clear water first."}],
challenge:{text:"Put the <b>water cycle</b> in order, from the Sun warming the sea to the water flowing back.",win:"Evaporation, condensation, precipitation, then runoff back to the sea."},
real:["Municipal water works in every city follow these steps.", "Alum is used by villagers in many places to clear muddy pond water.", "Water filters at home copy the sand filter and chlorine steps."],
words:{"Sedimentation": "Solid particles settling to the bottom.", "Filtration": "Passing water through a filter to remove particles.", "Chlorination": "Adding chlorine to kill germs.", "Alum": "A chemical that makes tiny particles stick together."}
});
})();
