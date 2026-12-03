(function(){
const CATS=[["m","metre (m)"],["kg","kilogram (kg)"],["s","second (s)"],["K","kelvin (K)"]],CI={m:0,kg:1,s:2,K:3};
const A=[["How long a room is","m","Length is measured in metres.","room"],["Mass of a bag of rice","kg","Mass is measured in kilograms. In daily life we say 'weight'.","rice"],["How long a race lasts","s","Time is measured in seconds.","race"],["Temperature of the room","K","Temperature has the unit kelvin.","thermo"],["Distance between two cities","m","Metres; we often use km (1000 m).","cities"],["Mass of a person","kg","Kilograms.","person"],["Time of one heartbeat","s","Seconds.","heart"],["Height of a tree","m","Metres.","tree"]];
const B=[["Width of a notebook","m","Metres (or cm).","notebook"],["Mass of a pencil","kg","Kilograms (about 0.005 kg).","pencil"],["Time of a school period","s","Seconds (2400 s for 40 minutes).","clock"],["Temperature of a melting ice cube","K","273 K.","ice"],["Thickness of a coin","m","Metres (a small fraction).","coin"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["m", "metre (m)"],["kg", "kilogram (kg)"],["s", "second (s)"],["K", "kelvin (K)"]];
 const A=[["How long a room is","m","Length is measured in metres."],["Weight (mass) of a bag of rice","kg","Mass is measured in kilograms."],["How long a race lasts","s","Time is measured in seconds."],["Temperature (SI unit)","K","Temperature has the unit kelvin."],["Distance between two cities","m","Metres; we often use km (1000 m)."],["Mass of a person","kg","Kilograms."],["Time of one heartbeat","s","Seconds."],["Height of a tree","m","Metres."]];
 const B=[["Width of a notebook","m","Metres (or cm)."],["Mass of a pencil","kg","Kilograms (about 0.005 kg)."],["Time of a school period","s","Seconds (2400 s for 40 minutes)."],["Temperature of a melting ice cube","K","273 K."],["Thickness of a coin","m","Metres (a small fraction)."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Length: metre. Mass: kilogram. Time: second. Temperature: kelvin.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D object floats in the middle. Drag it onto the pad with the SI base unit used to measure it: metre, kilogram, second or kelvin.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more measurements.':'Match the SI unit')+'</b> Drag the thing onto the unit used to measure it, or tap a pad name. Length: metre. Mass: kilogram. Time: second. Temperature: kelvin.</p>';
 sc.say('Loading the 3D objects…');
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
  const FLAT=(g,r,h,x,y,z,col,seg)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,seg||40),typeof col==='object'?col:gs(col));o.position.set(x,y,z);g.add(o);return o};
  const MK={
   room(){const g=G();BX(g,0,-.55,0,1.7,.08,1.3,MAT(0xb08a5a,.7));BX(g,0,.05,-.62,1.7,1.2,.06,MAT(0xe8e0d0));BX(g,-.82,.05,0,.06,1.2,1.3,MAT(0xdcd4c4));BX(g,.1,.15,-.585,.55,.5,.02,GLS(0xbfe0f2,.6));BX(g,-.4,-.3,.2,.5,.3,.4,MAT(0x6a4a30,.6));BX(g,.4,-.4,.3,.35,.15,.35,MAT(0x4a6a8a,.9));return g},
   cities(){const g=G();BX(g,0,-.55,0,1.9,.06,.8,MAT(0x7a8a5a,.95));BX(g,0,-.5,0,1.9,.03,.28,MAT(0x2c2c30,.8));for(let i=0;i<6;i++)BX(g,-.8+i*.32,-.48,0,.14,.005,.03,0xf0f0f0);[[-.75,.3],[-.55,.1],[-.8,-.2]].forEach((p,i)=>BX(g,p[0],-.25+i*.04,p[1]+.1,.2,.4+.1*i,.2,MAT([0xcfc7b8,0xa8584a,0xbfc7cf][i],.9)));[[.75,.3],[.6,.2],[.85,-.2]].forEach((p,i)=>BX(g,p[0],-.25+i*.06,p[1]+.1,.2,.4+.14*i,.2,MAT([0xcfc7b8,0xbfc7cf,0xa8584a][i],.9)));return g},
   tree(){const g=G();TC(g,.13,.07,.9,0,-.15,0,MAT(0x5a4331,.95));[[0,.5,0,.5],[.3,.35,.1,.35],[-.3,.38,-.05,.36],[.05,.8,0,.35],[-.1,.45,.3,.3]].forEach((p,i)=>E(g,p[3],p[3]*.85,p[3],p[0],p[1],p[2],MAT([0x3f7a3a,0x4a8a3e,0x356a32][i%3],.95)));BX(g,0,-.62,0,1.2,.06,1.2,MAT(0x6f7a4a,.95));return g},
   rice(){const g=G();E(g,.5,.62,.4,0,-.1,0,MAT(0xdcc89a,.95));E(g,.2,.1,.2,0,.52,0,MAT(0xb89f6a,.9));E(g,.3,.2,.02,0,-.1,.4,MAT(0x2f6a38,.9));for(let i=0;i<50;i++){const a=i*2.4,r=.05+(i%9)*.05;E(g,.03,.012,.012,.1+r*Math.cos(a),-.58,.45+r*Math.sin(a)*.5,MAT(0xf4f0e0,.6),0,a)}return g},
   person(){const g=G();BX(g,0,-.5,0,1.0,.1,.9,MAT(0xe9ecef,.4));BX(g,0,-.44,0,.9,.02,.8,GLS(0x222a33,.85));BX(g,0,-.42,.3,.4,.03,.1,0x111418);[-.2,.2].forEach(x=>E(g,.16,.02,.32,x,-.4,-.05,MAT(0xcbb18a,.8)));return g},
   race(){const g=G();const t=new T.Mesh(new T.TorusGeometry(.62,.2,10,40),MAT(0xb5482e,.9));t.rotation.x=Math.PI/2;t.scale.set(1.25,1,1);t.position.y=-.5;g.add(t);const f=E(g,.75,.02,.46,0,-.5,0,MAT(0x4f8a3a,.95));BX(g,.76,-.4,.0,.04,.01,.38,0xf5f5f5);return g},
   heart(){const g=G(),h=G();g.add(h);const c=new T.MeshStandardMaterial({color:0x9a2a2a,roughness:.55});E(h,.3,.3,.28,-.2,.15,0,c);E(h,.3,.3,.28,.2,.15,0,c);CONE(h,.42,.7,0,-.15,0,c,Math.PI);E(h,.09,.2,.09,-.12,.5,0,MAT(0xc0a090,.7));E(h,.08,.25,.08,.15,.52,0,MAT(0x3a5a8a,.7));g.userData.beat=h;return g},
   thermo(){const g=G();BX(g,0,0,0,.34,1.5,.05,MAT(0xf2f2ee,.6));BX(g,0,.1,.04,.1,1.1,.04,GLS(0xe8f2f8,.5));BX(g,0,-.12,.04,.04,.65,.03,MAT(0xc0392b,.4));E(g,.1,.1,.1,0,-.52,.04,MAT(0xc0392b,.4));for(let i=0;i<10;i++)BX(g,.1,-.3+i*.12,.04,.06,.008,.02,0x333333);return g},
   notebook(){const g=G();BX(g,0,0,0,.9,.1,1.2,MAT(0x2a5fa8,.7));BX(g,.02,.02,0,.86,.1,1.15,MAT(0xf2eee0,.9));for(let i=0;i<8;i++){const r=new T.Mesh(new T.TorusGeometry(.04,.012,6,12),MET(0xa8acb2));r.position.set(-.44,.06,-.5+i*.14);r.rotation.y=Math.PI/2;g.add(r)}BX(g,.05,-.1,.1,.4,.01,.3,MAT(0xf0f0f0,.6));return g},
   pencil(){const g=G();const b=new T.Mesh(new T.CylinderGeometry(.07,.07,1.4,6),MAT(0xe3b020,.5));b.rotation.z=Math.PI/2;g.add(b);const c=new T.Mesh(new T.ConeGeometry(.07,.22,6),MAT(0xe6c79a,.8));c.rotation.z=-Math.PI/2;c.position.x=.81;g.add(c);const t=new T.Mesh(new T.ConeGeometry(.025,.07,6),MAT(0x2b2b2b,.5));t.rotation.z=-Math.PI/2;t.position.x=.95;g.add(t);const m=new T.Mesh(new T.CylinderGeometry(.075,.075,.1,10),MET(0xb8bcc0));m.rotation.z=Math.PI/2;m.position.x=-.75;g.add(m);const e=new T.Mesh(new T.CylinderGeometry(.07,.07,.1,10),MAT(0xd88a90,.8));e.rotation.z=Math.PI/2;e.position.x=-.85;g.add(e);return g},
   clock(){const g=G();const d=FLAT(g,.6,.08,0,0,0,MAT(0xf4f2ea,.5));d.rotation.x=Math.PI/2;const r=new T.Mesh(new T.TorusGeometry(.6,.05,10,40),MAT(0x2f2f33,.5));g.add(r);for(let i=0;i<12;i++){const a=i*Math.PI/6;BX(g,Math.sin(a)*.5,Math.cos(a)*.5,.05,.03,.08,.01,0x222222,0,0,-a)}BX(g,0,.15,.06,.035,.34,.012,0x111111,0,0,-.5);BX(g,.15,0,.07,.28,.025,.012,0x111111,0,0,-.5);BX(g,0,-.1,.075,.01,.4,.01,0xb8261f);return g},
   ice(){const g=G();BX(g,0,-.1,0,.7,.7,.7,new T.MeshPhysicalMaterial({color:0xd8ecf8,transparent:true,opacity:.62,roughness:.1,clearcoat:.7,depthWrite:false}),.2,.5,.1);E(g,.7,.03,.5,0,-.5,0,GLS(0x8fc4e8,.55));for(let i=0;i<4;i++)E(g,.06,.05,.06,-.25+i*.18,-.48,.4,GLS(0x9fd0f0,.7));return g},
   coin(){const g=G();const c=FLAT(g,.5,.07,0,0,0,MET(0xc4c8cc,.3),48);c.rotation.x=Math.PI/2.3;const r=new T.Mesh(new T.TorusGeometry(.5,.035,8,48),MET(0xaeb2b6,.3));r.rotation.x=Math.PI/2.3;g.add(r);const d=FLAT(g,.3,.075,0,0,.0,MET(0xb0b4b8,.45),32);d.rotation.x=Math.PI/2.3;return g}
  };
  const INSTR=[
   ()=>{const g=G();BX(g,0,0,0,1.5,.05,.26,MAT(0xe3c46a,.6));for(let i=0;i<=20;i++)BX(g,-.72+i*.072,.03,.07,.006,.01,i%5===0?.12:.06,0x222222);return g},
   ()=>{const g=G();BX(g,0,0,0,.9,.05,.6,MET(0x8a8f94,.4));CYL(g,.13,.2,-.18,.12,0,MET(0x2f2f33,.5));CYL(g,.07,.04,-.18,.24,0,MET(0x2f2f33,.5));CYL(g,.13,.2,.2,.12,0,MET(0x2f2f33,.5));CYL(g,.07,.04,.2,.24,0,MET(0x2f2f33,.5));return g},
   ()=>{const g=G();FLAT(g,.3,.06,0,.15,0,MAT(0x1c1c20,.4));const f=FLAT(g,.26,.02,0,.185,0,MAT(0xf4f2ea,.4));FLAT(g,.05,.06,0,.25,-.0,MET(0xb8bcc0,.3));BX(g,0,.21,.0,.01,.01,.2,0xb8261f);BX(g,.05,.21,.03,.01,.01,.12,0x111111);CYL(g,.035,.07,0,.18,-.32,MET(0xb8bcc0,.3),0,Math.PI/2);return g},
   ()=>{const g=G();BX(g,0,.05,0,.14,.8,.05,MAT(0xf2f2ee,.6));BX(g,0,.12,.03,.05,.55,.03,MAT(0xc0392b,.4));E(g,.07,.07,.07,0,-.3,.03,MAT(0xc0392b,.4));return g}
  ];



  const STYLE={};const SM={room:.8,cities:.9,tree:.8,notebook:1.3,clock:.9,race:1.2,person:1.3,rice:.9,ice:.9,coin:1.1,heart:.7,pencil:1.5};const TILT={person:.95,notebook:.95,race:.95,cities:.85,room:.45};const build=k=>{STY='plain';let m=MK[k]();if(TILT[k]){const w2=G();m.rotation.x=TILT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const padCols=[0xe3b04a,0x8a8f98,0xd9534f,0x3a86d6];
  const PADS=P?[V(-1.5,-.6,.6),V(1.5,-.6,.6),V(-1.5,-2.8,.6),V(1.5,-2.8,.6)]:[V(-5.1,-1.3,.7),V(-1.7,-1.3,.7),V(1.7,-1.3,.7),V(5.1,-1.3,.7)];
  const PR=P?1.15:1.55;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.2:8.4,P?4.3:8.5,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-4.2:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,48),new T.MeshStandardMaterial({color:padCols[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.06,10,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  pads.forEach((p,i)=>{const m=INSTR[i]();m.position.set(0,.1,-PR*.55);m.scale.setScalar(P?.95:1.25);p.g.add(m)});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.1,1.2):V(0,1.0,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.9:1.3;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The objects and instruments are simple OSH 3D drawings. SI units checked against NCERT Class 10 Science and the BIPM SI brochure.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?16:17.5,FY=P?-1.3:-.2,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Measurement '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which unit?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model&&model.userData.beat)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that unit. What is being measured: length, mass, time or temperature? Try again.':'Not that unit. Ask what is being measured: length, mass, time or temperature.','bad');
    if(chal&&errs>=3)api.nope('Lengths: metre. Mass: kilogram. Time: second. Temperature: kelvin.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.4+(n%2)*.8,.35]:[-.8+(n%3)*.8,.4];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.2:.28);m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+' → '+CATS[zone][1]+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All matched! Length: metre. Mass: kilogram. Time: second. Temperature: kelvin.','ok')}}else setPart()};
  w.onGrab=()=>{if(done||busy)return false;dragging=true;L.snd.pop&&L.snd.pop();return true};
  const near=()=>{const sp=w.toScreen(part.position);let bi=-1,bd=1e9;for(let i=0;i<CATS.length;i++){const q=zs(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}return{bi,bd}};
  const TH=()=>Math.max(60,Math.min(w.W,w.H)*.17);
  w.onMove=ray=>{const p=w.planeHit(ray,part.position);if(p)part.position.copy(p);const r=near();hov=r.bd<TH()?r.bi:-1};
  w.onDrop=async()=>{dragging=false;const r=near();w.last={bi:r.bi,bd:r.bd,th:TH(),cur};hov=-1;if(r.bd>TH()){await back();return}await sc.put(cur,r.bi)};
  w.pick=near;w.ballScreen=()=>w.toScreen(part.position);w.anchor=i=>zs(i);w.dbg=()=>({cur,busy,done,errs,last:w.last});w.zoneOf=()=>CI[ITEMS[cur]&&ITEMS[cur][1]];
  w.showKind=k=>{if(model)part.remove(model);model=build(k);model.scale.setScalar(PS*model.userData.sm);part.add(model);model.rotation.y=-.5};
  stage._w3=w;setPart();ready()}
};
QLab.register({
id:'c10_units',code:'10-P11',title:"Measurement: SI units",grade:10,subject:'Physics',emoji:'📏',
hook:{title:"A pencil is 15 cm. A race takes 12 s. How do scientists everywhere agree on measuring?",text:"They use the SI system. Each kind of quantity has one base unit. Match the measurement to its base unit."},
prior:"You know that we measure length, mass and time.",
guess:{q:"The SI base unit of mass is the…",options:["gram", "kilogram", "tonne", "pound"],answer:1,hint:"It has the prefix kilo already.",after:"Match the units."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:["The <span class=\"word\">SI system</span> is the international way to measure. Seven base units; the first four are metre (length), kilogram (mass), second (time) and kelvin (temperature).", "Prefixes make units bigger or smaller: kilo = 1000, centi = 1/100, milli = 1/1000.", "Measurements need a number and a unit. \"5\" means nothing; \"5 m\" does.", "Always read an instrument at eye level and check for zero error."],
check:[{q:"1 kilometre equals…",options:["10 m", "100 m", "1000 m", "10 000 m"],answer:2,why:"Kilo means 1000.",hint:"Prefix."},
 {q:"The SI unit of time is the…",options:["minute", "second", "hour", "day"],answer:1,why:"The second.",hint:"Base unit."},
 {q:"0 °C is about…",options:["0 K", "100 K", "273 K", "373 K"],answer:2,why:"Add 273 to Celsius.",hint:"Kelvin."}],
challenge:{text:"Match <b>five more measurements</b> to their SI base unit.",win:"Metre for lengths, kilogram for mass, second for time, kelvin for temperature."},
real:["Every country uses SI for science and trade.", "Doctors measure medicine in milligrams, a thousandth of a gram.", "A thermometer in India shows °C, but scientists convert to K."],
words:{"SI unit": "The international standard unit of measurement.", "Base unit": "A unit not made from others (metre, kilogram, second, kelvin).", "Prefix": "A word part that scales a unit (kilo, milli).", "Quantity": "Something that can be measured."}
});
})();
