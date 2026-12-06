(function(){
const CATS=[["met","Metal"],["non","Non-metal"],["mtl","Metalloid"]],CI={met:0,non:1,mtl:2};
const A=[["Sodium","met","Soft, shiny metal, conducts electricity. Kept under oil.","sodium"],["Iron","met","Strong, magnetic metal.","iron"],["Sulphur","non","Yellow, brittle solid; does not conduct.","sulphur"],["Oxygen","non","A gas that supports burning.","oxygen"],["Silicon","mtl","Looks metallic but is brittle; a semiconductor.","silicon"],["Copper","met","Good conductor, used in wires.","copper"],["Carbon","non","Non-metal (graphite is an unusual conducting form).","carbon"],["Boron","mtl","A metalloid with some metal and some non-metal properties.","boron"]];
const B=[["Aluminium","met","A light metal.","aluminium"],["Neon","non","A noble gas.","neon"],["Germanium","mtl","A semiconductor like silicon.","germanium"],["Chlorine","non","A yellow-green gas.","chlorine"],["Zinc","met","A bluish-white metal.","zinc"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["met", "Metal"],["non", "Non-metal"],["mtl", "Metalloid"]];
 const A=[["Sodium","met","Soft, shiny metal, conducts electricity."],["Iron","met","Strong, magnetic metal."],["Sulphur","non","Yellow, brittle solid; does not conduct."],["Oxygen","non","A gas that supports burning."],["Silicon","mtl","Looks metallic but is brittle; a semiconductor."],["Copper","met","Good conductor, used in wires."],["Carbon","non","Non-metal (graphite is an unusual conducting form)."],["Boron","mtl","A metalloid with some metal and some non-metal properties."]];
 const B=[["Aluminium","met","A light metal."],["Neon","non","A noble gas."],["Germanium","mtl","A semiconductor like silicon."],["Chlorine","non","A yellow-green gas."],["Zinc","met","A bluish-white metal."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Metals are shiny and conduct. Non-metals are dull and brittle. Metalloids lie in between.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D sample of an element floats in the middle. Drag it onto the Metal, Non-metal or Metalloid pad.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more elements.':'Which type is it?')+'</b> Drag the sample onto its type, or tap a pad name. Metals are shiny and conduct. Non-metals are dull and brittle. Metalloids lie in between.</p>';
 sc.say('Loading the 3D elements…');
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
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.85});
  const GLS=(c,o)=>new T.MeshPhysicalMaterial({color:c||0xdff1fb,transparent:true,opacity:o||.35,roughness:.05,clearcoat:.6,depthWrite:false});
  const GR=[0x5a8f3a,0x4f8a3a,0x6a9a42];
  const SOIL=(g,w,d)=>BX(g,0,-.55,0,w,.3,d,MAT(0x6b4f35,.95));
  const TUBE=(g,pts,r,mat)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])));const m=new T.Mesh(new T.TubeGeometry(c,18,r,7,false),mat);g.add(m);return m};
  const blade=(g,x,z,h,lean,col)=>{TUBE(g,[[x,-.4,z],[x+lean*.4,-.4+h*.5,z],[x+lean,-.4+h,z]],.012,MAT(col||0x6a9a42,.8))};
  const leaf=(g,x,y,z,len,ry,rz,col)=>{const h=G();h.position.set(x,y,z);h.rotation.set(0,ry||0,rz||0);E(h,len,.012,len*.18,len,0,0,MAT(col||0x4f8a3a,.8));g.add(h)};
  const MET=(c,r,m)=>new T.MeshStandardMaterial({color:c,metalness:m==null?.65:m,roughness:r||.4});
  const lump=(g,x,y,z,s,col,rx,ry,rz,sq)=>{const m=BX(g,x,y,z,s,s*(sq||.7),s*.85,col,rx||0,ry||0,rz||0);return m};
  const MK={
   sodium(){const g=G();const jr=GLS(0xe9f3f7,.28);CYL(g,.42,.5,0,-.15,0,jr);CYL(g,.4,.34,0,-.23,0,GLS(0xe0b84a,.62));CYL(g,.43,.06,0,.14,0,MAT(0x8a8f94,.5));lump(g,0,-.2,0,.36,MET(0x8e9396,.55,.4),.3,.5,.1);lump(g,.16,-.28,.1,.2,MET(0x9a9fa2,.55,.4),.1,.9,.3);return g},
   iron(){const g=G(),m=MET(0x5d6064,.5,.7);BX(g,0,-.3,0,1.0,.12,.28,m);BX(g,0,-.19,.02,.9,.1,.22,m);for(let i=0;i<3;i++){const n=G();n.position.set(-.3+i*.3,.0,.35-i*.02);n.rotation.z=Math.PI/2+.12*i;n.rotation.y=.2*i;CYL(n,.03,.6,0,0,0,m);CYL(n,.09,.03,0,.3,0,m);g.add(n)}return g},
   sulphur(){const g=G(),c=MAT(0xe3d23c,.8);[[0,-.1,0,.42,.3,.2,.5],[.35,-.18,.1,.28,.8,.1,.2],[-.32,-.2,.15,.3,.2,.6,.1],[.08,.1,-.05,.24,.9,.4,.7],[-.15,-.02,-.2,.22,.4,.3,.9]].forEach(p=>BX(g,p[0],p[1],p[2],p[3],p[3]*.8,p[3]*.9,c,p[4],p[5],p[6]));return g},
   oxygen(){const g=G();CYL(g,.28,1.0,0,-.1,0,MAT(0x2c343b,.5));E(g,.28,.2,.28,0,.42,0,MAT(0xe9ecee,.5));CYL(g,.07,.2,0,.62,0,MET(0xb8923a,.4,.8));BX(g,.1,.7,0,.22,.06,.06,MET(0xb8923a,.4,.8));CYL(g,.3,.06,0,-.62,0,MAT(0x1d2328,.6));return g},
   silicon(){const g=G();const w=new T.Mesh(new T.CylinderGeometry(.62,.62,.05,48),MET(0x59627a,.28,.55));w.position.set(0,-.1,0);g.add(w);w.rotation.x=1.15;[[-.2,.05],[.1,.1],[-.1,-.15],[.2,-.12],[0,.0]].forEach((p,i)=>{BX(g,p[0],-.04+p[1]*.3,.1+p[1]*.3,.16,.16,.02,MET(0x8d97b0,.25,.7),1.15)});const ch=G();ch.position.set(.55,-.3,.4);BX(ch,0,0,0,.34,.05,.34,MAT(0x1e2127,.5));for(let i=0;i<4;i++){BX(ch,-.18,.0,-.12+i*.08,.1,.015,.03,MET(0xbfc3c7,.3,.8));BX(ch,.18,.0,-.12+i*.08,.1,.015,.03,MET(0xbfc3c7,.3,.8))}g.add(ch);return g},
   copper(){const g=G(),m=MET(0xb4693a,.38,.75);for(let i=0;i<7;i++){const t=new T.Mesh(new T.TorusGeometry(.42,.045,10,36),m);t.rotation.x=Math.PI/2;t.position.y=-.28+i*.09;g.add(t)}TUBE(g,[[.42,.34,0],[.7,.4,.1],[.9,.2,.3],[1.0,-.1,.4]],.04,m);TUBE(g,[[-.42,-.28,0],[-.7,-.3,.2],[-.9,-.32,.4]],.04,m);return g},
   carbon(){const g=G(),c=MAT(0x202022,.95);[[0,-.12,0,.4,.2,.3,.1],[.38,-.2,.1,.3,.7,.1,.4],[-.34,-.18,.12,.28,.3,.8,.2],[.1,.12,-.02,.26,.5,.2,.6]].forEach(p=>BX(g,p[0],p[1],p[2],p[3],p[3]*.75,p[3]*.9,c,p[4],p[5],p[6]));const pe=G();pe.position.set(0,-.34,.5);pe.rotation.set(0,.4,Math.PI/2.4);CYL(pe,.035,.9,0,0,0,MAT(0xd9b13a,.7));CONE(pe,.035,.12,0,-.5,0,MAT(0xd9b98a,.7));CONE(pe,.015,.05,0,-.58,0,MAT(0x2a2a2c,.6));g.add(pe);return g},
   boron(){const g=G(),c=MET(0x3b302b,.35,.25);[[0,-.05,0,.34,.3,.6,.2],[.3,-.12,.1,.24,.9,.2,.7],[-.28,-.14,.05,.22,.4,.3,.1],[.05,.14,.08,.2,.1,.5,.9],[-.05,-.2,.3,.18,.7,.4,.3]].forEach(p=>BX(g,p[0],p[1],p[2],p[3],p[3]*.9,p[3]*.8,c,p[4],p[5],p[6]));return g},
   aluminium(){const g=G(),m=MET(0xcfd3d6,.32,.8);const r=CYL(g,.3,.95,0,-.1,0,m);r.rotation.z=Math.PI/2;const h=CYL(g,.12,.96,0,-.1,0,MAT(0x2a2a2c,.8));h.rotation.z=Math.PI/2;const sh=BX(g,.15,-.4,.55,.9,.012,.6,m,-.35);return g},
   neon(){const g=G();const gl=new T.MeshStandardMaterial({color:0xff7a3a,emissive:0xff4a1a,emissiveIntensity:1.1,roughness:.3});TUBE(g,[[-.7,-.2,0],[-.3,.15,0],[.1,-.2,0],[.5,.15,0],[.8,-.1,0]],.075,gl);CYL(g,.1,.12,-.72,-.22,0,MAT(0x2a2a2c,.6),Math.PI/3);CYL(g,.1,.12,.82,-.12,0,MAT(0x2a2a2c,.6),-Math.PI/3);E(g,.9,.5,.2,0,0,-.1,new T.MeshBasicMaterial({color:0xff8a4a,transparent:true,opacity:.12,depthWrite:false}));return g},
   germanium(){const g=G(),c=MET(0x9da3a6,.3,.7);[[0,-.05,0,.4,.3,.5,.2],[.35,-.14,.12,.28,.7,.2,.6],[-.3,-.12,.08,.26,.4,.8,.1],[.04,.14,-.05,.22,.2,.4,.9]].forEach(p=>BX(g,p[0],p[1],p[2],p[3],p[3]*.8,p[3]*.9,c,p[4],p[5],p[6]));return g},
   chlorine(){const g=G();const gl=GLS(0xeaf4f6,.26);const c=new T.Mesh(new T.CylinderGeometry(.12,.45,.6,24),gl);c.position.y=-.15;g.add(c);CYL(g,.12,.34,0,.3,0,gl);const fl=new T.Mesh(new T.CylinderGeometry(.1,.38,.5,24),new T.MeshStandardMaterial({color:0xcad63a,transparent:true,opacity:.55,roughness:.8,depthWrite:false}));fl.position.y=-.17;g.add(fl);for(let i=0;i<6;i++)E(g,.05,.05,.05,-.1+i*.06,.1+i*.1,0,new T.MeshStandardMaterial({color:0xd7e04a,transparent:true,opacity:.35,depthWrite:false}));CYL(g,.13,.05,0,.5,0,MAT(0x8a8f94,.5));return g},
   zinc(){const g=G(),c=MET(0xa3adb3,.45,.55);BX(g,-.3,-.3,.1,.7,.05,.5,c,0,.3);for(let i=0;i<22;i++){const a=i*2.4,r=.1+(i%5)*.07;E(g,.07+.02*(i%3),.05,.07,Math.cos(a)*r+.3,-.18+(i%4)*.03,Math.sin(a)*r,c)}return g}
  };




  const STYLE={};const SM={sodium:1.2,iron:1.1,sulphur:1.3,oxygen:1.0,silicon:1.1,copper:1.1,carbon:1.3,boron:1.4,aluminium:1.2,neon:1.1,germanium:1.4,chlorine:1.2,zinc:1.3};const build=k=>{STY='plain';const m=MK[k]();m.userData.sm=SM[k]||1;return m};
  const padCols=[0x6fa0d6,0xe0a040,0x7bbf5a];
  const PADS=P?[V(-1.9,-1.0,.6),V(0,-1.0,.6),V(1.9,-1.0,.6)]:[V(-4.4,-1.3,.7),V(0,-1.3,.7),V(4.4,-1.3,.7)];
  const PR=P?.95:1.9;
  const fl=new T.Mesh(new T.CylinderGeometry(P?3.8:8,P?3.9:8.1,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-3.4:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,48),new T.MeshStandardMaterial({color:padCols[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.06,10,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.0,1.2):V(0,1.0,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.85:1.3;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The element samples are simple OSH 3D drawings. Types checked against NCERT Class 10 Science and the IUPAC periodic table (metalloids: boron, silicon, germanium).';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:14.5,FY=P?-.2:-.1,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Element '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Metal, non-metal or metalloid?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that type. Is it shiny and a good conductor, dull and brittle, or in between? Try again.':'Not that type. Metals shine and conduct; non-metals are dull and brittle; metalloids are in between.','bad');
    if(chal&&errs>=3)api.nope('Metals: aluminium, zinc. Non-metals: neon, chlorine. Metalloid: germanium.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.38+(n%2)*.76,-.35+((n/2)|0)*.6]:[-.9+(n%3)*.9,-.45+((n/3)|0)*.8];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.2:.3);m.position.copy(new T.Vector3(off[0],.32,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+': '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Metals: sodium, iron, copper. Non-metals: sulphur, oxygen, carbon. Metalloids: silicon, boron.','ok')}}else setPart()};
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
id:'c10_ptsort',code:'10-C8',title:"Periodic table: metals, non-metals and metalloids",grade:10,subject:'Chemistry',emoji:'🧪',
hook:{title:"The periodic table has more than a hundred elements. Is there a quick way to know their type?",text:"Elements fall into three types by their properties. Sort them and see the pattern."},
prior:"You know that elements are arranged in a periodic table.",
guess:{q:"Which element is a non-metal?",options:["Iron", "Sodium", "Sulphur", "Copper"],answer:2,hint:"Non-metals are usually dull and brittle.",after:"Sort the elements."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:["<b>Metals</b> are shiny, malleable, ductile and conduct heat and electricity. They are on the left and centre of the table.", "<b>Non-metals</b> are dull, brittle and poor conductors. They are on the right (and hydrogen).", "<b>Metalloids</b> (boron, silicon, germanium, arsenic, antimony) sit along the staircase line and have mixed properties. Silicon chips use them.", "<span class=\"word\">Periodic law:</span> properties repeat in a pattern as atomic number rises, so the table groups similar elements in columns."],
check:[{q:"Which is a metalloid?",options:["Copper", "Silicon", "Oxygen", "Sodium"],answer:1,why:"Silicon is a semiconductor.",hint:"Computer chips."},
 {q:"Which type conducts electricity best?",options:["Non-metals", "Metals", "Noble gases", "Insulators"],answer:1,why:"Free electrons carry current.",hint:"Wires."},
 {q:"Elements in the same column of the table have…",options:["Similar properties", "The same mass", "No relation", "Different families"],answer:0,why:"The column number is the group.",hint:"A family."}],
challenge:{text:"Sort <b>five more elements</b>.",win:"Aluminium and zinc are metals, neon and chlorine non-metals, germanium a metalloid."},
real:["Silicon and germanium make computer chips.", "Copper wires carry electricity in your home.", "Neon lights glow because of a noble gas."],
words:{"Metal": "A shiny element that conducts and can be hammered.", "Non-metal": "A dull, brittle element, a poor conductor.", "Metalloid": "An element with mixed metal and non-metal properties.", "Periodic table": "A chart of elements in order of atomic number."}
});
})();
