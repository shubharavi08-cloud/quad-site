(function(){
const CATS=[["bac","Bacteria"],["vir","Virus"],["pro","Protozoa"],["fun","Fungi"]],CI={bac:0,vir:1,pro:2,fun:3};
const A=[["Cholera","bac","Caused by a bacterium in dirty water.","cholera"],["Typhoid","bac","A bacterium spread by dirty food and water.","typhoid"],["Tuberculosis","bac","A bacterium that infects the lungs.","lungs"],["Influenza (flu)","vir","A virus spread by droplets.","flu"],["Polio","vir","A virus prevented by vaccines.","polio"],["Dengue","vir","A virus spread by the Aedes mosquito.","dengue"],["Malaria","pro","A protozoan (Plasmodium) spread by the Anopheles mosquito.","malaria"],["Ringworm","fun","A fungus on the skin. Not a worm!","ringworm"]];
const B=[["Measles","vir","A virus prevented by the MMR vaccine.","measles"],["Amoebic dysentery","pro","Caused by the protozoan Entamoeba, from unsafe water.","tap"],["Athlete's foot","fun","A fungus between the toes.","foot"],["Tetanus","bac","A bacterium entering through a deep wound.","nail"],["COVID-19","vir","A coronavirus, spread by droplets.","mask"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["bac", "Bacteria"],["vir", "Virus"],["pro", "Protozoa"],["fun", "Fungi"]];
 const A=[["Cholera","bac","Caused by a bacterium in dirty water."],["Typhoid","bac","A bacterium spread by dirty food and water."],["Tuberculosis","bac","A bacterium that infects the lungs."],["Influenza (flu)","vir","A virus spread by droplets."],["Polio","vir","A virus prevented by vaccines."],["Dengue","vir","A virus spread by the Aedes mosquito."],["Malaria","pro","A protozoan (Plasmodium) spread by the Anopheles mosquito."],["Ringworm","fun","A fungus on the skin. Not a worm!"]];
 const B=[["Measles","vir","A virus prevented by the MMR vaccine."],["Amoebic dysentery","pro","Caused by the protozoan Entamoeba."],["Athlete's foot","fun","A fungus between the toes."],["Tetanus","bac","A bacterium entering through a deep wound."],["COVID-19","vir","A coronavirus."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Recall: antibiotics kill bacteria. Mosquito-borne malaria is a protozoan. Ringworm is a fungus.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D picture of a disease floats in the middle. Drag it onto the pad of the germ that causes it: bacteria, virus, protozoa or fungi.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more diseases.':'Which germ causes it?')+'</b> Drag the disease onto its germ, or tap a pad name. Antibiotics kill bacteria. Malaria is a protozoan. Ringworm is a fungus.</p>';
 sc.say('Loading the 3D diseases…');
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
  const MK={
   cholera(){const g=G();const gl=new T.Mesh(new T.CylinderGeometry(.38,.32,.85,28,1,true),GLS(0xe8f2f8,.3));gl.material.side=T.DoubleSide;gl.position.y=0;g.add(gl);CYL(g,.33,.55,0,-.1,0,new T.MeshStandardMaterial({color:0x8a7a52,transparent:true,opacity:.85,roughness:.3}));FLAT(g,.3,.04,0,-.4,0,GLS(0xe8f2f8,.5));for(let i=0;i<14;i++){const a=i*2.4;E(g,.015,.015,.015,.2*Math.cos(a),-.3+(i%5)*.1,.2*Math.sin(a),MAT(0x3a2f1c,.9))}return g},
   typhoid(){const g=G();FLAT(g,.7,.05,0,-.4,0,MAT(0xe9e6dc,.3));E(g,.4,.18,.35,-.05,-.28,0,MAT(0xd9b46a,.95));for(let i=0;i<8;i++)E(g,.05,.05,.05,-.3+i*.08,-.12,(i%3-1)*.12,MAT([0xc0392b,0x4f8a3a,0xe0a030][i%3],.9));const f=G();f.position.set(.3,.05,.2);g.add(f);E(f,.07,.05,.05,0,0,0,MAT(0x1b1b1b,.5));E(f,.05,.05,.05,.07,0,0,MAT(0x1b1b1b,.5));for(const z of[1,-1])E(f,.1,.01,.045,-.01,.05,z*.05,GLS(0xcfe0e8,.5),0,z*.4);return g},
   lungs(){const g=G(),c=MAT(0xc98a86,.7);E(g,.3,.55,.22,-.28,0,0,c);E(g,.3,.55,.22,.28,0,0,c);E(g,.1,.1,.1,0,-.15,0,MAT(0xb27a76,.7));TC(g,.06,.06,.5,0,.5,0,MAT(0xdcd0c4,.5));TC(g,.05,.05,.35,-.15,.28,0,MAT(0xdcd0c4,.5),-.7);TC(g,.05,.05,.35,.15,.28,0,MAT(0xdcd0c4,.5),.7);return g},
   flu(){const g=G();E(g,.38,.12,.3,-.1,-.4,0,MAT(0xf4f4f2,.95),0,.3);E(g,.25,.1,.2,.1,-.3,.05,MAT(0xeeeeea,.95),.4,.6);for(let i=0;i<26;i++){const k=i/26;E(g,.025+.02*(i%3),.025+.02*(i%3),.025+.02*(i%3),.2+k*.85,.15+Math.sin(i*1.7)*.2*k,Math.cos(i*2.3)*.25*k,GLS(0xe8f4fa,.65))}return g},
   polio(){const g=G();CYL(g,.2,.5,0,-.2,0,GLS(0xf2f2ee,.8));CYL(g,.09,.12,0,.1,0,MAT(0x3a86d6,.5));CONE(g,.07,.25,0,.28,0,MAT(0xf4f4f2,.4),Math.PI);E(g,.045,.07,.045,0,-.02,0,GLS(0xcfe8f5,.85));BX(g,0,-.06,.2,.22,.2,.01,MAT(0xe53935,.5));return g},
   dengue(){const g=G();mosq(g,0x1d1d20,0xf2f2f2);return g},
   malaria(){const g=G(),h=G();h.rotation.z=.55;g.add(h);mosq(h,0x6a5a48,0x4a3a2a);return g},
   ringworm(){const g=G();const a=new T.Mesh(new T.CylinderGeometry(.28,.24,1.3,24),MAT(SKIN,.7));a.rotation.z=Math.PI/2;g.add(a);const r=new T.Mesh(new T.TorusGeometry(.17,.03,8,28),MAT(0xc0584a,.8));r.position.set(0,.27,0);r.rotation.x=Math.PI/2;g.add(r);E(g,.12,.012,.12,0,.275,0,MAT(0xd8a088,.8));return g},
   measles(){const g=G();const a=new T.Mesh(new T.CylinderGeometry(.28,.24,1.3,24),MAT(SKIN,.7));a.rotation.z=Math.PI/2;g.add(a);for(let i=0;i<26;i++){const x=-.55+(i%9)*.14,an=1.1+((i*37)%10)*.1;E(g,.022,.012,.022,x,Math.sin(an)*.265,Math.cos(an)*.265,MAT(0xb8403a,.8))}return g},
   tap(){const g=G();CYL(g,.07,.7,-.3,-.1,0,MET(0xb8bcc0,.25));TC(g,.07,.07,.5,-.05,.3,0,MET(0xb8bcc0,.25),Math.PI/2);CYL(g,.07,.2,.15,.18,0,MET(0xb8bcc0,.25));BX(g,-.3,.38,0,.28,.05,.06,MET(0xc0392b,.4));E(g,.045,.07,.045,.15,-.05,0,GLS(0xcfe8f5,.8));BX(g,.12,-.55,0,.7,.06,.5,MAT(0x8e8a80));E(g,.28,.02,.2,.15,-.5,0,GLS(0x8fb8d8,.6));return g},
   foot(){const g=G();E(g,.55,.13,.24,0,0,0,MAT(SKIN,.7));E(g,.28,.12,.2,-.35,.01,0,MAT(SKIN,.7));for(let i=0;i<5;i++)E(g,.09-.01*i,.075,.08,.62+.0*i,.0,-.18+i*.09,MAT(SKIN,.7));for(let i=0;i<4;i++)E(g,.03,.02,.025,.62,.045,-.13+i*.09,MAT(0xefe9de,.9));E(g,.12,.02,.07,.52,.12,0,MAT(0xefe9de,.95));return g},
   nail(){const g=G();BX(g,0,-.4,0,1.5,.14,.7,MAT(0x8a6a44,.95));const n=G();n.rotation.z=-.3;n.position.set(.1,-.05,0);g.add(n);TC(n,.05,.012,.9,0,0,0,MET(0x8a4a2a,.85),0,0);const h=new T.Mesh(new T.CylinderGeometry(.14,.14,.05,16),MET(0x8a4a2a,.85));h.position.y=.47;n.add(h);for(let i=0;i<8;i++)E(n,.035,.02,.035,0,-.35+i*.1,0,MAT(0x6a3418,.95));return g},
   mask(){const g=G();E(g,.6,.34,.12,0,0,0,MAT(0x86bddb,.9));for(let i=-2;i<=2;i++)BX(g,0,i*.1,.1,1.0,.012,.02,MAT(0x6aa4c8,.9));for(const s of[1,-1]){const t=new T.Mesh(new T.TorusGeometry(.22,.014,6,18),MAT(0xf2f2f2,.8));t.position.set(s*.7,0,-.05);t.rotation.y=Math.PI/2;g.add(t)}for(let i=0;i<14;i++)E(g,.025,.025,.025,.1+i*.06,.0+Math.sin(i*1.7)*.08,.3+i*.05,GLS(0xe8f4fa,.65));return g}
  };
  const PATH=[
   ()=>{const g=G();[[-.35,0,.1,.3],[.0,.05,-.15,.35],[.4,0,.12,.3],[.15,.02,.35,.3]].forEach((p,i)=>{const c=new T.Mesh(new T.CapsuleGeometry(.07,p[3],6,12),new T.MeshStandardMaterial({color:0x6fae7a,roughness:.5,transparent:true,opacity:.92}));c.rotation.z=Math.PI/2;c.rotation.y=i*.7;c.position.set(p[0],.1+p[1],p[2]);g.add(c)});[[-.1,.0,.45],[.55,0,-.15],[-.55,0,-.2]].forEach(p=>E(g,.09,.09,.09,p[0],.1,p[2],MAT(0x7bbd86,.5)));return g},
   ()=>{const g=G();E(g,.2,.2,.2,0,.2,0,MAT(0xb0b0b8,.5));for(let i=0;i<30;i++){const a=Math.acos(1-2*(i+.5)/30),b=Math.PI*(1+Math.sqrt(5))*i;const d=new T.Vector3(Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b));const s=new T.Mesh(new T.ConeGeometry(.035,.16,8),MAT(0xc4452e,.6));s.position.set(d.x*.26,.2+d.y*.26,d.z*.26);s.quaternion.setFromUnitVectors(V(0,1,0),d);g.add(s)}return g},
   ()=>{const g=G();E(g,.45,.1,.38,0,.1,0,new T.MeshStandardMaterial({color:0xcfa6d6,transparent:true,opacity:.85,roughness:.5}));[[.4,.0,.15,.2],[-.35,.02,.25,.18],[.1,0,-.4,.18],[-.35,0,-.2,.15]].forEach(p=>E(g,p[3],.07,p[3]*.7,p[0],.1,p[2],new T.MeshStandardMaterial({color:0xcfa6d6,transparent:true,opacity:.8,roughness:.5})));E(g,.1,.07,.1,.03,.17,0,MAT(0x6a3a7a,.6));return g},
   ()=>{const g=G();for(let i=0;i<9;i++){const a=i*.7,r=.15+i*.06,x=Math.cos(a)*r*1.4,z=Math.sin(a)*r*.9;const t=new T.Mesh(new T.TubeGeometry(new T.LineCurve3(V(0,.08,0),V(x,.1,z)),4,.018,6),MAT(0xe9e0cc,.8));g.add(t);E(g,.05,.05,.05,x,.1,z,MAT(0xd9c8a0,.7))}E(g,.07,.07,.07,0,.1,0,MAT(0xd9c8a0,.7));return g}
  ];




  const STYLE={};const SM={cholera:1,typhoid:1,lungs:1,flu:.8,polio:1.1,dengue:1.3,malaria:1.3,ringworm:1,measles:1,tap:.9,foot:1.1,nail:1,mask:.9};const YROT={};const TILT={ringworm:.5,measles:.5,foot:.6,nail:.5,typhoid:.5};const build=k=>{STY='plain';let m=MK[k]();if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const padCols=[0x5fb36a,0xe07a3a,0xb06ac8,0xc9b48a];
  const PADS=P?[V(-1.5,-.6,.6),V(1.5,-.6,.6),V(-1.5,-2.8,.6),V(1.5,-2.8,.6)]:[V(-5.1,-1.3,.7),V(-1.7,-1.3,.7),V(1.7,-1.3,.7),V(5.1,-1.3,.7)];
  const PR=P?1.15:1.55;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.2:8.4,P?4.3:8.5,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-4.2:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,48),new T.MeshStandardMaterial({color:padCols[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.06,10,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  pads.forEach((p,i)=>{const m=PATH[i]();m.position.set(0,.1,-PR*.55);m.scale.setScalar(P?1.0:1.35);p.g.add(m)});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.1,1.2):V(0,1.0,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.9:1.3;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The disease pictures and germs are simple OSH 3D drawings, not to scale (real germs are microscopic). Facts checked against NCERT Class 9 and 10 Science, WHO and Britannica.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?16:17.5,FY=P?-1.3:-.2,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Disease '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which germ?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model&&model.userData.beat)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that germ. Does an antibiotic cure it? Is a mosquito or a vaccine involved? Try again.':'Not that germ. Recall: antibiotics kill bacteria; malaria is a protozoan; ringworm is a fungus.','bad');
    if(chal&&errs>=3)api.nope('Measles and COVID-19: viruses. Amoebic dysentery: protozoan. Athlete\'s foot: fungus. Tetanus: bacterium.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.4+(n%2)*.8,.35]:[-.8+(n%3)*.8,.4];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.2:.28);m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+': '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Bacteria: cholera, typhoid, TB. Virus: flu, polio, dengue. Protozoa: malaria. Fungi: ringworm.','ok')}}else setPart()};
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
id:'c10_disease',code:'10-B12',title:"Health: what causes disease?",grade:10,subject:'Biology',emoji:'🦠',
hook:{title:"Why can antibiotics cure typhoid but not a cold?",text:"Different diseases are caused by different germs. Match each disease with its cause."},
prior:"You know that germs can make us ill and that doctors give medicines.",
guess:{q:"Antibiotics work against…",options:["Viruses", "Bacteria", "Both equally", "Nothing"],answer:1,hint:"They do not work against colds or flu.",after:"Sort the diseases."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:["Disease-causing organisms (<span class=\"word\">pathogens</span>) include bacteria, viruses, protozoa and fungi.", "<b>Bacteria:</b> cholera, typhoid, TB, tetanus. <b>Virus:</b> flu, polio, dengue, measles. <b>Protozoa:</b> malaria. <b>Fungi:</b> ringworm.", "Antibiotics kill bacteria but not viruses. <b>Vaccines</b> teach the body to defeat a pathogen before it makes you ill.", "Prevention: clean water, hygiene, good food, mosquito control, vaccination and rest."],
check:[{q:"Malaria is caused by a…",options:["Bacterium", "Virus", "Protozoan", "Fungus"],answer:2,why:"Plasmodium is a protozoan carried by Anopheles.",hint:"Mosquito."},
 {q:"A vaccine…",options:["Cures all diseases", "Prepares the body to fight a germ", "Kills mosquitoes", "Is an antibiotic"],answer:1,why:"It trains the immune system.",hint:"Prevention."},
 {q:"Antibiotics do NOT work on…",options:["Typhoid", "Cholera", "Flu", "TB"],answer:2,why:"Flu is a virus.",hint:"Virus."}],
challenge:{text:"Sort <b>five more diseases</b> by their cause.",win:"Measles and COVID-19 viruses, amoebic dysentery protozoan, athlete's foot fungus, tetanus bacterium."},
real:["Polio has almost vanished in India because of vaccines.", "Washing hands with soap stops the spread of many diseases.", "Draining stagnant water stops mosquito breeding."],
words:{"Pathogen": "A germ that causes disease.", "Vaccine": "A preparation that gives immunity.", "Antibiotic": "A medicine that kills bacteria.", "Immunity": "The body's ability to fight disease."}
});
})();
