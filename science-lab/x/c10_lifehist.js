(function(){
const SRC=(typeof document!=='undefined'&&document.currentScript&&document.currentScript.src)||(typeof location!=='undefined'?location.href:'');let A3='';try{A3=new URL('a3/',SRC).href}catch(e){}
const CATS=[];
const A=[["Single-celled life","About 3.5 billion years ago","The first life was simple cells in the oceans.","cells",0],["Fish","About 500 million years ago","The first backbones appeared in the sea.","fish",1],["Amphibians","About 370 million years ago","Animals began to move onto land.","frog",2],["Reptiles and dinosaurs","From about 300 million years ago","Dry-skinned animals ruled the land for 150 million years.","lizard",3],["Mammals","About 200 million years ago","Small furry mammals lived among the dinosaurs.","dog",4],["Humans","About 300 000 years ago","Homo sapiens appeared very recently.","human",5]];
const B=[["Bottom layer","Oldest fossils","In undisturbed rock, deeper layers are older.","l0",0],["Middle layer","Younger fossils","Layers laid down later lie above.","l1",1],["Upper layer","Even younger fossils","Newer sediment settles on top.","l2",2],["Top layer","Newest fossils","The top layer is the youngest.","l3",3]];
const SH=[[3,0,5,1,4,2],[2,0,3,1]];
const build2=function(api){
 const chal=!!api.challenge;
 const A=[["Single-celled life","About 3.5 billion years ago","The first life was simple cells in the oceans."],["Fish","About 500 million years ago","The first backbones appeared in the sea."],["Amphibians","About 370 million years ago","Animals began to move onto land."],["Reptiles and dinosaurs","From about 300 million years ago","Dry-skinned animals ruled the land for 150 million years."],["Mammals","About 200 million years ago","Small furry mammals lived among the dinosaurs."],["Humans","About 300 000 years ago","Homo sapiens appeared very recently."]],B=[["Bottom layer","Oldest fossils","In undisturbed rock, deeper layers are older."],["Middle layer","Younger fossils","Layers laid down later lie above."],["Upper layer","Even younger fossils","Newer sediment settles on top."],["Top layer","Newest fossils","The top layer is the youngest."]];
 QLab.kit.order(api,chal?{stim:"🪨 START: a very old rock layer",resp:"🏔️ END: the top, newest layer",items:B,prompt:"Drag the four layers in order, oldest first.",first:"Which layer is oldest?",hint:'Think about what must happen first.',done(){api.solved()},fail(){api.nope('Start from the first event and follow what happens next.')}}
  :{stim:"🌋 START: young Earth, no life",resp:"🧑 END: modern humans",items:A,prompt:'Drag each card into the numbered box in the right order.',first:'Which step comes first?',hint:'Think about what must happen first.',done(sc){api.award('did');api.ready();sc.say('All in order. Well done!','ok')}});
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D picture floats in the middle. Drag it onto the numbered pad for its place in the timeline, oldest first.'});
 const P=sc.portrait,BASE=chal?B:A,ITEMS=SH[chal?1:0].map(i=>BASE[i]),NN=ITEMS.length;const CATS=ITEMS.map((q,i)=>[String(i+1),'Step '+(i+1)]);
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Four rock layers.':'Put life on Earth in order')+'</b> Each picture is one step in time. Drag it onto the right numbered pad (1 is oldest), or tap a pad name. Think: which came first?</p>';
 sc.say('Loading the 3D fossils and animals…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f6efe3 55%,#e6d9c2 100%)'});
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
  const strata=(n)=>{const g=G();const cols=[0x6a5a4c,0x8a7860,0xa6926d,0xc3af88];for(let i=0;i<4;i++){const hi=i===n;const m=new T.MeshStandardMaterial({color:cols[i],roughness:.95,transparent:!hi,opacity:hi?1:.38,depthWrite:hi});BX(g,0,-.84+i*.42,0,1.7,.4,1.0,m)}
   const f=G();f.position.set(0,-.84+n*.42+.2,.52);const fm=MAT(0xe8dcc0,.9);
   if(n===0){for(let k=0;k<3;k++){const t=new T.Mesh(new T.TorusGeometry(.13-.03*k,.035,8,22),fm);t.position.set(0,0,0);t.scale.set(1,1,1);f.add(t)}f.position.x=-.35}
   else if(n===1){E(f,.2,.12,.05,0,0,0,fm);for(let k=-2;k<=2;k++)E(f,.012,.1,.03,k*.07,0,.04,MAT(0xb9aa8a,.9))}
   else if(n===2){E(f,.34,.01,.04,0,0,0,fm);for(let k=-4;k<=4;k++){E(f,.012,.09,.03,k*.07,0,0,fm)}E(f,.09,.09,.05,.36,0,0,fm);f.position.x=-.1}
   else{E(f,.22,.12,.02,0,0,0,MAT(0x7d8a52,.9),0,0,.4);E(f,.2,.01,.02,.0,0,.02,MAT(0x5d6a3a,.9),0,0,.4);f.position.x=.15}
   g.add(f);return g};
  const MK={
   cells(){const g=G();const gl=GLS(0xcfe9d8,.55);[[-.35,.1,.0,.32],[.3,-.1,.05,.28],[.0,.4,-.05,.24]].forEach(p=>{E(g,p[3],p[3],p[3],p[0],p[1],p[2],gl);E(g,p[3]*.55,p[3]*.55,p[3]*.55,p[0],p[1],p[2],MAT(0x7fb08a,.7));for(let i=0;i<5;i++)E(g,.03,.03,.03,p[0]+Math.cos(i*1.3)*p[3]*.3,p[1]+Math.sin(i*1.7)*p[3]*.3,p[2]+p[3]*.5,MAT(0x4f7a5a,.7))});
    [[.55,.5],[-.6,-.35],[.05,-.5]].forEach((p,i)=>{E(g,.2,.06,.06,p[0],p[1],0,MAT(0x9ab27a,.7),0,0,i*.7);});
    for(let i=0;i<7;i++)E(g,.05,.05,.05,-.7+i*.24,-.62+.08*(i%2),.1,GLS(0xbfe3f2,.5));return g},
   fish(){return G()},frog(){return G()},lizard(){return G()},dog(){return G()},
   human(){const g=G(),sk=MAT(0xb98562,.8),cl=MAT(0x6b7f8f,.9),pn=MAT(0x3d4452,.9),hr=MAT(0x1d1612,.9);
    E(g,.2,.2,.2,0,.78,0,sk);E(g,.215,.15,.215,0,.86,-.01,hr);CYL(g,.06,.12,0,.62,0,sk);
    E(g,.27,.36,.18,0,.28,0,cl);CYL(g,.1,.62,-.11,-.38,0,pn);CYL(g,.1,.62,.11,-.38,0,pn);E(g,.11,.05,.15,-.11,-.72,.05,hr);E(g,.11,.05,.15,.11,-.72,.05,hr);
    CYL(g,.07,.5,-.33,.28,0,cl,.12);CYL(g,.07,.5,.33,.28,0,cl,-.12);E(g,.065,.065,.065,-.37,.0,0,sk);E(g,.065,.065,.065,.37,.0,0,sk);
    eye(g,-.07,.8,.19,.05);eye(g,.07,.8,.19,.05);g.position.y=.1;return g},
   l0(){return strata(0)},l1(){return strata(1)},l2(){return strata(2)},l3(){return strata(3)}
  };






  const STYLE={};const SM={cells:1,fish:1,frog:1,lizard:1,dog:1,human:1,l0:.72,l1:.72,l2:.72,l3:.72};const MESH={fish:'rohu',frog:'frog',lizard:'lizard',dog:'dog'},MSZ={rohu:1,frog:1,lizard:1.1,dog:1},MC={};const b64=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};const loadMesh=k=>MC[k]||(MC[k]=(async()=>{const J=await (await fetch(A3+k+'.json')).json();const q=b64(J.p,Int16Array),u=b64(J.uv,Uint16Array),ix=b64(J.i,Uint16Array);const pos=new Float32Array(q.length),uv=new Float32Array(u.length);for(let i=0;i<q.length;i++)pos[i]=q[i]/32767;for(let i=0;i<u.length;i++)uv[i]=u[i]/65535;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeVertexNormals();const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=A3+k+'.jpg'});const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;cv.getContext('2d').drawImage(img,0,0);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4;t.needsUpdate=true;const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,roughness:.88,metalness:0}));const g=new T.Group();m.rotation.y=Math.PI;g.add(m);g.scale.setScalar(MSZ[k]||1);return g})());const TILT={};const build=k=>{STY='plain';let m=MK[k]();if(MESH[k]){const gg=m;loadMesh(MESH[k]).then(src=>{const n=src.clone();while(gg.children.length)gg.remove(gg.children[0]);gg.add(n)}).catch(x=>{try{console.warn('mesh fallback',k,x)}catch(y){}})}if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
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
  cr.textContent='Fish, frog, lizard and mammal are 3D models made from AI-generated photo-real pictures with the open Hunyuan3D-2 model. The cells, human and rock layers are simple OSH 3D drawings. Dates checked against NCERT and the Natural History Museum timeline.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:(NN===6?12.4:13),FY=P?-.5:(NN===6?-.85:-.7),FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Picture '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Where does it go in the timeline?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(false)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy)return;const ix=ITEMS.findIndex(q=>q[4]===step);if(ix<0||placedSet.has(ix))return;if(ix!==cur){if(zone!==step)return;cur=ix;setPart();await w.wait(450)}const it=ITEMS[cur],right=it[4];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that place. Which came earlier? Try again.':'Not that place. Think about what already existed before this.','bad');
    if(chal&&errs>=3)api.nope('Order: bottom layer, middle layer, upper layer, top layer. Oldest is at the bottom.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=[0,.25];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(NN===6?(P?.36:.52):(P?.4:.5));m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say('✅ '+CATS[zone][1]+': '+it[0]+'. '+it[2],'ok');await w.wait(900);
   placedSet.add(cur);cur=ITEMS.findIndex((q,ii)=>!placedSet.has(ii));busy=false;if(cur<0){cur=ITEMS.length;done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All in order! Single cells, fish, amphibians, reptiles, mammals, then humans.','ok')}}else setPart()};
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
id:'c10_lifehist',code:'10-B13',title:"History of life: from first cells to humans",grade:10,subject:'Biology',emoji:'🦴',
hook:{title:"Life on Earth is about 3.5 billion years old. Humans appeared only a moment ago.",text:"Fossils show which groups of living things appeared first. Put them in order, oldest first."},
prior:"You know that fossils are remains of ancient living things.",
guess:{q:"Which appeared FIRST on Earth?",options:["Dinosaurs", "Simple single cells", "Humans", "Flowering plants"],answer:1,hint:"Life began very small, in water.",after:"Build the timeline."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),"The first life was simple cells in the oceans.",900],[S=>S.put(1,1),"The first backbones appeared in the sea.",900],[S=>S.put(2,2),"Animals began to move onto land.",900],[S=>S.put(3,3),"Dry-skinned animals ruled the land for 150 million years.",900],[S=>S.put(4,4),"Small furry mammals lived among the dinosaurs.",900],[S=>S.put(5,5),"Homo sapiens appeared very recently.",900]],
why:["<span class=\"word\">Evolution</span> is the slow change of living things over many generations.", "Fossils in rock layers show the order: single cells, fish, amphibians, reptiles, mammals, humans.", "In undisturbed rock, <b>lower layers are older</b>. This lets scientists date fossils.", "Darwin explained this by natural selection: those best suited to their surroundings survive and pass on their features."],
check:[{q:"Which group came first?",options:["Mammals", "Amphibians", "Fish", "Birds"],answer:2,why:"Fish came before land animals.",hint:"Sea first."},
 {q:"In rock layers the oldest fossils are found…",options:["At the top", "At the bottom", "Anywhere", "Only in sand"],answer:1,why:"Newer layers settle on top.",hint:"Layers."},
 {q:"Fossils are…",options:["Living animals", "Remains or marks of ancient life", "Modern bones", "Rocks that grow"],answer:1,why:"They are preserved in rock.",hint:"Ancient."}],
challenge:{text:"Put <b>four rock layers</b> in order from oldest to youngest.",win:"Oldest at the bottom, newest at the top."},
real:["The Ammonite museum fossils in India show ancient sea life.", "Dinosaur fossils were found in Gujarat and Tamil Nadu.", "Fossil fuel is formed from ancient living things."],
words:{"Evolution": "Slow change of living things over generations.", "Fossil": "Remains or traces of ancient life preserved in rock.", "Natural selection": "Survival of those best suited to their surroundings.", "Species": "A group of living things that can breed together."}
});
})();
