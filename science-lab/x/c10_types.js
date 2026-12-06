(function(){
const CATS=[["comb","Combination"],["dec","Decomposition"],["dis","Displacement"],["dbl","Double displacement"]],CI={comb:0,dec:1,dis:2,dbl:3};
const A=[["2Mg + O₂ → 2MgO","comb","Two join to make one.","mg"],["CaCO₃ → CaO + CO₂ (heat)","dec","One breaks into two or more.","caco3"],["Fe + CuSO₄ → FeSO₄ + Cu","dis","A more reactive metal pushes out a less reactive one.","fecu"],["Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl","dbl","Two compounds swap partners.","baso4"],["CaO + H₂O → Ca(OH)₂","comb","Two join to make one.","cao"],["Zn + H₂SO₄ → ZnSO₄ + H₂","dis","Zinc replaces hydrogen.","znacid"]];
const B=[["2H₂O → 2H₂ + O₂ (electricity)","dec","One breaks into simpler substances.","electro"],["AgNO₃ + NaCl → AgCl + NaNO₃","dbl","Partners swap and a white solid forms.","agcl"],["2Na + Cl₂ → 2NaCl","comb","Two elements join.","nacl"],["Zn + CuSO₄ → ZnSO₄ + Cu","dis","Zinc is more reactive than copper.","zncu"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[['comb','Combination'],['dec','Decomposition'],['dis','Displacement'],['dbl','Double displacement']];
 const A=[['2Mg + O₂ → 2MgO','comb','Two join to make one.'],['CaCO₃ → CaO + CO₂ (heat)','dec','One breaks into two or more.'],['Fe + CuSO₄ → FeSO₄ + Cu','dis','A more reactive metal pushes out a less reactive one.'],['Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl','dbl','Two compounds swap partners.'],['CaO + H₂O → Ca(OH)₂','comb','Two join to make one.'],['Zn + H₂SO₄ → ZnSO₄ + H₂','dis','Zinc replaces hydrogen.']];
 const B=[['2H₂O → 2H₂ + O₂ (electricity)','dec','One breaks into simpler substances.'],['AgNO₃ + NaCl → AgCl + NaNO₃','dbl','Partners swap and a white solid forms.'],['2Na + Cl₂ → 2NaCl','comb','Two elements join.'],['Zn + CuSO₄ → ZnSO₄ + Cu','dis','Zinc is more reactive than copper.']];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:'Count how many substances are on each side and how they change partners.',done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D picture of a reaction floats in the middle. Drag it onto its type: combination, decomposition, displacement or double displacement.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Four more reactions.':'Which type of reaction?')+'</b> Drag the picture onto its type, or tap a pad name. Count the substances on each side and see how the partners change.</p>';
 sc.say('Loading the 3D reactions…');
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
  const SKIN=0xd9a98a;const FLAT=(g,r,h,x,y,z,col,seg)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,seg||40),typeof col==='object'?col:gs(col));o.position.set(x,y,z);g.add(o);return o};
  const mosq=(g,col,band)=>{const m=MAT(col,.7);E(g,.4,.07,.07,0,0,0,m);E(g,.1,.1,.1,.45,.0,0,m);E(g,.12,.1,.12,.58,0,0,m);CYL(g,.012,.35,.78,-.03,0,MAT(0x222222,.6),Math.PI/2);for(let i=0;i<3;i++){const t=new T.Mesh(new T.TorusGeometry(.075,.012,6,14),MAT(band,.6));t.rotation.y=Math.PI/2;t.position.set(-.18+i*.14,0,0);g.add(t)}for(const z of[1,-1]){E(g,.34,.012,.1,0,.1,z*.14,GLS(0xd8e4ec,.5),0,z*.15);for(let i=0;i<3;i++){TC(g,.012,.01,.32,.2-i*.16,-.14,z*(.1+.04*i),MAT(0x2a2a2a,.7),z*.5,0,0);TC(g,.01,.008,.3,.2-i*.16,-.34,z*(.2+.08*i),MAT(0x2a2a2a,.7),-z*.15,0,0)}}};
  const TUBE=(g,pts,r,mat)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])));const m=new T.Mesh(new T.TubeGeometry(c,20,r,8,false),mat);g.add(m);return m};
  const WT=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o||.6,roughness:.15,depthWrite:false});
  const GL=(o)=>GLS(0xb9ccd6,Math.max(.4,(o||.25)+.2));
  const beaker=(g,x,y,z,r,h)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r*.92,h,32,1,true),new T.MeshPhysicalMaterial({color:0xe6f1f6,transparent:true,opacity:.28,roughness:.05,side:2,depthWrite:false}));m.position.set(x,y,z);g.add(m);const b=new T.Mesh(new T.CylinderGeometry(r*.92,r*.92,.03,32),GL(.35));b.position.set(x,y-h/2,z);g.add(b)};
  const liquid=(g,x,y,z,r,h,col,o)=>{const m=new T.Mesh(new T.CylinderGeometry(r*.94,r*.9,h,32),WT(col,o));m.position.set(x,y,z);g.add(m);return m};
  const bub=(g,x,y,z,n,sp,col)=>{for(let i=0;i<n;i++)E(g,.04,.04,.04,x+Math.sin(i*2.1)*sp,y+i*.1,z+Math.cos(i*1.7)*sp*.5,WT(col||0xf2f8fb,.7))};
  const flame=(g,x,y,z,s)=>{const f=new T.Mesh(new T.ConeGeometry(.09*s,.3*s,14),new T.MeshStandardMaterial({color:0x6fb4ff,emissive:0xff8a2a,emissiveIntensity:.9,transparent:true,opacity:.85,depthWrite:false}));f.position.set(x,y,z);g.add(f)};
  const MK={
   mg(){const g=G();BX(g,0,-.5,0,1.2,.05,.8,MET(0x6a6f74,.5,.6));BX(g,.1,.0,0,.9,.015,.08,MET(0xa7acb0,.3,.8),0,0,.4);E(g,.2,.2,.2,-.3,.12,0,new T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:1.2,roughness:.6}));E(g,.36,.36,.36,-.3,.12,0,new T.MeshBasicMaterial({color:0xfff6c8,transparent:true,opacity:.25,depthWrite:false}));const t=MET(0x555a5e,.5,.7);BX(g,.55,.35,0,.9,.03,.03,t,0,0,-.5);BX(g,.55,.35,.05,.9,.03,.03,t,0,0,-.55);for(let i=0;i<10;i++)E(g,.06+.02*(i%3),.02,.06,.1+Math.cos(i*2.3)*.25,-.46,Math.sin(i*2.3)*.2,MAT(0xf1f1ee,.95));return g},
   caco3(){const g=G();const tb=CYL(g,.15,.7,-.2,.0,0,GL(.3),.55);tb.rotation.z=.55;const ch=G();ch.position.set(-.3,-.1,0);ch.rotation.z=.55;[[0,0,.0],[.04,.1,.0],[-.02,-.1,0]].forEach(p=>BX(ch,p[0],p[1]-.1,p[2],.1,.08,.1,MAT(0xefece4,.95),.3,.2,.1));g.add(ch);BX(g,-.65,-.52,0,.12,.04,.12,MET(0x555a5e,.5,.7));CYL(g,.04,.2,-.65,-.4,0,MET(0x555a5e,.5,.7));flame(g,-.65,-.22,0,1);TUBE(g,[[-.05,.28,0],[.15,.42,0],[.55,.35,0],[.75,.0,0]],.03,GL(.5));const t2=CYL(g,.14,.55,.75,-.18,0,GL(.3));liquid(g,.75,-.32,0,.14,.25,0xe6e8e4,.7);bub(g,.75,-.3,0,3,.04,0xffffff);return g},
   fecu(){const g=G();beaker(g,0,-.1,0,.45,.8);liquid(g,0,-.2,0,.45,.55,0x2f7fd0,.6);const n=G();n.position.set(.05,.15,0);n.rotation.z=.2;CYL(n,.03,.9,0,0,0,MET(0x5d6064,.5,.7));CYL(n,.07,.03,0,.45,0,MET(0x5d6064,.5,.7));CYL(n,.034,.5,0,-.18,0,MET(0xb4693a,.5,.6));g.add(n);for(let i=0;i<6;i++)E(g,.04,.03,.04,-.1+i*.05,-.5,0,MAT(0xb4693a,.9));return g},
   baso4(){const g=G();beaker(g,0,-.2,0,.5,.8);liquid(g,0,-.34,0,.5,.45,0xf2f2ee,.85);liquid(g,0,-.02,0,.5,.14,0xa9c6d6,.5);const t1=CYL(g,.1,.5,-.45,.6,0,GL(.3),0,0,.9);t1.rotation.z=-.9;const t2=CYL(g,.1,.5,.45,.6,0,GL(.3),0,0,.9);t2.rotation.z=.9;for(let i=0;i<4;i++){E(g,.025,.04,.025,-.2+i*.0,.3-i*.1,0,WT(0xf4f8fa,.8));E(g,.025,.04,.025,.2,.3-i*.1,0,WT(0xf4f8fa,.8))}return g},
   cao(){const g=G();beaker(g,0,-.15,0,.5,.8);liquid(g,0,-.25,0,.5,.5,0x9fc3d6,.6);[[-.15,-.4,0],[.1,-.42,.1],[0,-.38,-.1],[.2,-.44,-.1]].forEach((p,i)=>BX(g,p[0],p[1],p[2],.16,.12,.14,MAT(0xf3f1e8,.95),i*.7,i*.4,.2));bub(g,.0,-.1,0,4,.15,0xf2f8fb);for(let i=0;i<3;i++)E(g,.1,.07,.07,-.1+i*.1,.45+i*.1,0,MAT(0xf2f5f7,.9));return g},
   znacid(){const g=G();const tb=CYL(g,.2,.9,0,-.05,0,GL(.28));liquid(g,0,-.25,0,.2,.45,0xa9c6d6,.55);E(g,.07,.05,.07,0,-.46,0,MET(0x9aa4aa,.4,.6));bub(g,0,-.4,0,6,.05,0xf4f8fb);const b=E(g,.2,.24,.2,0,.62,0,MAT(0xd86a4a,.8));CYL(g,.03,.08,0,.42,0,MAT(0xd86a4a,.8));return g},
   electro(){const g=G();beaker(g,0,-.4,0,.62,.6);liquid(g,0,-.5,0,.62,.38,0x8fbcd6,.6);[-.18,.18].forEach((x,i)=>{CYL(g,.12,.6,x,.12,0,GL(.28));liquid(g,x,.0,0,.12,i?.2:.38,0xeaf3f7,.2);CYL(g,.02,.9,x,-.15,0,MET(0x555a5e,.4,.8))});TUBE(g,[[-.18,.35,0],[-.18,.6,0],[.0,.7,0]],.015,MAT(0xc04a3a,.7));TUBE(g,[[.18,.35,0],[.18,.6,0],[.0,.7,0]],.015,MAT(0x2f3a4a,.7));BX(g,0,.75,0,.3,.14,.16,MAT(0x4a6f8a,.6));return g},
   agcl(){const g=G();beaker(g,0,-.2,0,.5,.8);liquid(g,0,-.2,0,.5,.55,0xa9c6d6,.55);for(let i=0;i<14;i++)E(g,.07+.03*(i%3),.06,.07+.03*(i%2),-.25+(i%5)*.12,-.4+((i/5)|0)*.12,-.15+(i%3)*.15,MAT(0xf4f2ec,.95));const d=G();d.position.set(.0,.62,0);CYL(d,.04,.4,0,0,0,GL(.4));E(d,.07,.07,.07,0,.25,0,MAT(0xc04a3a,.8));E(d,.02,.03,.02,0,-.28,0,WT(0xe6eef2,.8));g.add(d);return g},
   nacl(){const g=G();const fl=new T.Mesh(new T.CylinderGeometry(.12,.45,.65,28),GL(.25));fl.position.y=-.15;g.add(fl);CYL(g,.12,.3,0,.3,0,GL(.25));const gas=new T.Mesh(new T.CylinderGeometry(.1,.4,.5,28),new T.MeshStandardMaterial({color:0xcad63a,transparent:true,opacity:.4,roughness:.8,depthWrite:false}));gas.position.y=-.2;g.add(gas);E(g,.07,.07,.07,.0,.12,0,MET(0xb9bdbf,.5,.45));for(let i=0;i<8;i++)BX(g,-.2+(i%4)*.12,-.44,-.1+((i/4)|0)*.18,.06,.06,.06,MAT(0xf4f4f0,.9),i*.3,i*.5,0);return g},
   zncu(){const g=G();beaker(g,0,-.1,0,.45,.8);liquid(g,0,-.2,0,.45,.55,0x5aa0e0,.55);BX(g,.0,.05,0,.18,.8,.025,MET(0xa3adb3,.45,.55),0,0,.1);for(let i=0;i<9;i++)E(g,.05,.025,.04,-.2+(i%5)*.09,-.46+((i/5)|0)*.04,((i%3)-1)*.1,MAT(0x6a3a22,.95));return g}
  };





  const STYLE={};const SM={mg:1.5,caco3:1.3,fecu:1.6,baso4:1.5,cao:1.5,znacid:1.6,electro:1.4,agcl:1.5,nacl:1.5,zncu:1.6};const YROT={};const TILT={};const build=k=>{STY='plain';let m=MK[k]();if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const padCols=[0x5fb36a,0xe07a3a,0xb06ac8,0xc9b48a];
  const PADS=P?[V(-1.5,-.6,.6),V(1.5,-.6,.6),V(-1.5,-2.8,.6),V(1.5,-2.8,.6)]:[V(-5.1,-1.3,.7),V(-1.7,-1.3,.7),V(1.7,-1.3,.7),V(5.1,-1.3,.7)];
  const PR=P?1.15:1.55;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.2:8.4,P?4.3:8.5,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-4.2:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,48),new T.MeshStandardMaterial({color:padCols[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.06,10,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.1,1.2):V(0,1.0,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.9:1.3;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The reaction pictures are simple OSH 3D drawings. Reactions and types checked against NCERT Class 10 Science (Chemical Reactions and Equations).';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?16:17.5,FY=P?-1.3:-.2,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Reaction '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which type of reaction?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model&&model.userData.beat)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that type. Count the substances on each side. Did they join, break apart, or swap partners? Try again.':'Not that type. Combination: many to one. Decomposition: one to many. Displacement: one element replaces another. Double displacement: partners swap.','bad');
    if(chal&&errs>=3)api.nope('Decomposition: electrolysis. Double displacement: AgCl. Combination: NaCl. Displacement: Zn + CuSO₄.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.4+(n%2)*.8,.35]:[-.8+(n%3)*.8,.4];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.2:.28);m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+': '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Combination: Mg + O₂, CaO + H₂O. Decomposition: CaCO₃. Displacement: Fe + CuSO₄, Zn + H₂SO₄. Double displacement: BaSO₄.','ok')}}else setPart()};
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
id:'c10_types',code:'10-C1',title:'Types of reactions: combination, decomposition, displacement',grade:10,subject:'Chemistry',emoji:'🔬',
hook:{title:'Thousands of reactions, but only a few patterns.',text:'Join the patterns. Learn to look at an equation and say which type it is.'},
prior:'You can read a balanced equation.',
guess:{q:'2Mg + O₂ → 2MgO: two substances join to make ONE product. This is a…',options:['Decomposition','Combination reaction','Displacement','Double displacement'],answer:1,hint:'Combine means join.',after:'Sort more reactions.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:['<b>Combination</b>: A + B → AB. Two or more substances make one product.','<b>Decomposition</b>: AB → A + B. One substance breaks into simpler ones, often by heat, light or electricity.','<b>Displacement</b>: A + BC → AC + B. A more reactive element pushes out a less reactive one.','<b>Double displacement</b>: AB + CD → AD + CB. Two compounds swap partners, often forming a solid (precipitate).'],
check:[{q:'CaCO₃ → CaO + CO₂ is a…',options:['Combination','Decomposition','Displacement','Double displacement'],answer:1,why:'One compound breaks into two.',hint:'One on the left.'},
 {q:'Which is a displacement reaction?',options:['Fe + CuSO₄ → FeSO₄ + Cu','2Mg + O₂ → 2MgO','AgNO₃ + NaCl → AgCl + NaNO₃','2H₂O → 2H₂ + O₂'],answer:0,why:'Iron replaces copper.',hint:'A single element pushing another out.'},
 {q:'Which reaction type often forms a precipitate?',options:['Combination','Decomposition','Double displacement','None'],answer:2,why:'Partners swap and an insoluble product can form.',hint:'AgCl was white and solid.'}],
challenge:{text:'Four new reactions. Name the <b>type</b> of each.',win:'You can classify reactions by their pattern.'},
real:['Quicklime plus water (combination) is used to whitewash walls.','Heating limestone (decomposition) makes cement.','Iron displacing copper is how copper is made from blue sulphate solution.'],
words:{Combination:'Two or more join into one.',Decomposition:'One breaks into several.',Displacement:'One element replaces another.',Precipitate:'An insoluble solid formed in a solution.'}
});
})();
