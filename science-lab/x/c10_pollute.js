(function(){
const CATS=[["air","Air pollution"],["wat","Water pollution"],["lan","Land pollution"]],CI={air:0,wat:1,lan:2};
const A=[["Smoke from factory chimneys","air","Smoke and gases pollute the air.","chimney"],["Vehicle exhaust","air","Petrol and diesel fumes release CO and soot.","exhaust"],["Oil spill at sea","wat","Oil floats and kills sea life.","oilspill"],["Sewage into a river","wat","Untreated sewage spreads disease and uses up oxygen.","sewage"],["Plastic bags dumped on land","lan","Plastic stays for hundreds of years in soil.","plastic"],["Burning crop stubble","air","Smoke causes haze and breathing trouble.","stubble"],["Overuse of chemical fertilisers","lan","They damage soil and later wash into rivers.","fertiliser"],["Garbage in open dumps","lan","It pollutes soil and attracts disease carriers.","dump"]];
const B=[["Hot water from a power plant","wat","Thermal pollution lowers oxygen in water.","thermal"],["Dust from construction sites","air","Dust is a particle pollutant in air.","dust"],["Pesticides sprayed on soil","lan","They stay in soil and food chains.","pesticide"],["Detergent in a lake","wat","It encourages algae and harms fish.","detergent"],["Gas leaking from old refrigerators (CFCs)","air","CFCs damage the ozone layer.","cfc"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["air", "Air pollution"],["wat", "Water pollution"],["lan", "Land pollution"]];
 const A=[["Smoke from factory chimneys","air","Smoke and gases pollute the air."],["Vehicle exhaust","air","Petrol and diesel fumes release CO and soot."],["Oil spill at sea","wat","Oil floats and kills sea life."],["Sewage into a river","wat","Untreated sewage spreads disease and uses up oxygen."],["Plastic bags dumped on land","lan","Plastic stays for hundreds of years in soil."],["Burning crop stubble","air","Smoke causes haze and breathing trouble."],["Overuse of chemical fertilisers","lan","They damage soil and later wash into rivers."],["Garbage in open dumps","lan","It pollutes soil and attracts disease carriers."]];
 const B=[["Hot water from a power plant","wat","Thermal pollution lowers oxygen in water."],["Dust from construction sites","air","Dust is a particle pollutant in air."],["Pesticides sprayed on soil","lan","They stay in soil and food chains."],["Detergent in a lake","wat","It encourages algae and harms fish."],["Gas leaking from old refrigerators (CFCs)","air","CFCs damage the ozone layer."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Ask where the pollutant ends up first: in the air, in water or on land.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D pollution cause floats in the middle. Drag it onto the Air, Water or Land pad.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more causes.':'Where does the damage start?')+'</b> Drag the cause onto its pad, or tap a pad name. Ask where the pollutant ends up first: in the air, in water or on land. Turn the view by dragging empty space.</p>';
 sc.say('Loading the 3D pollution scenes…');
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
  const WAT=(c,o)=>new T.MeshPhysicalMaterial({color:c||0x3d8fd0,transparent:true,opacity:o||.6,roughness:.08,clearcoat:.5,depthWrite:false});
  const PUFF=(g,x,y,z,r,col,n,h,op)=>{for(let i=0;i<n;i++){const m=new T.MeshStandardMaterial({color:col,transparent:true,opacity:op||.55,roughness:1,depthWrite:false});const s=new T.Mesh(new T.SphereGeometry(r,14,10),m);s.position.set(x,y,z);s.userData.rise=i/n;s.userData.by=y;s.userData.rh=h;s.userData.op=op||.55;g.add(s)}};
  const SOIL=(g,w,d)=>BX(g,0,-.55,0,w,.3,d,MAT(0x6b4f35,.95));
  const SEA=(g,col,w,d)=>BX(g,0,-.5,0,w,.4,d,WAT(col||0x2f7fc4,.6));
  const MK={
   chimney(){const g=G();BX(g,-.35,-.2,0,1.0,.7,.7,MAT(0xa8584a));BX(g,-.35,.2,0,1.04,.08,.74,MAT(0x6f6f72));TC(g,.2,.14,1.5,.35,.25,0,MAT(0x9c4f43));BX(g,.35,1.02,0,.46,.06,.46,MAT(0x2c2c2e));PUFF(g,.35,1.1,0,.2,0x55555a,5,1.4,.6);BX(g,0,-.57,0,1.8,.1,1.0,MAT(0x6f7a62));return g},
   exhaust(){const g=G();BX(g,0,-.2,0,1.3,.34,.55,MET(0x8a96a3,.35));BX(g,-.05,.12,0,.7,.3,.5,MET(0x7e8a97,.3));BX(g,-.05,.12,.26,.6,.2,.01,new T.MeshStandardMaterial({color:0x1d2b38,roughness:.1,metalness:.3}));BX(g,.0,.12,-.26,.6,.2,.01,new T.MeshStandardMaterial({color:0x1d2b38,roughness:.1}));[[.4,.3],[.4,-.3],[-.4,.3],[-.4,-.3]].forEach(p=>CYL(g,.17,.12,p[0],-.4,p[1],MAT(0x1b1b1b,.9),0,Math.PI/2));CYL(g,.035,.25,-.7,-.36,.16,MET(0x555a60),Math.PI/2);PUFF(g,-.92,-.32,.16,.09,0x77777c,5,1.0,.5);BX(g,0,-.55,0,1.6,.06,.9,MAT(0x4b4b4f));return g},
   oilspill(){const g=G();SEA(g,0x2a6aa6,1.9,1.2);E(g,.75,.02,.5,-.1,-.29,0,new T.MeshStandardMaterial({color:0x0c0c10,roughness:.1,metalness:.5}));E(g,.3,.02,.2,.55,-.29,.25,new T.MeshStandardMaterial({color:0x14141a,roughness:.1,metalness:.5}));CYL(g,.17,.3,.35,-.15,-.3,MET(0x2c4f7a,.5),.4);return g},
   sewage(){const g=G();BX(g,.3,-.55,0,1.3,.2,1.1,MAT(0x8e8a80));SEA(g,0x5f6b4a,1.9,1.1).position.set(.15,-.55,0);CYL(g,.2,.7,-.55,.05,0,MAT(0xa5a29a),Math.PI/2);BX(g,-.9,-.1,0,.3,.4,.5,MAT(0x8e8a80));BX(g,-.2,-.35,0,.5,.04,.2,WAT(0x6b5b3a,.8));return g},
   plastic(){const g=G();[[0,0,0,.32,0xf2f2f2],[.3,-.08,.1,.26,0xdde7f2],[-.3,-.08,.05,.27,0xf2e0c8],[.05,.2,-.05,.22,0xe9e9e9],[-.05,-.1,.3,.2,0xcfe0cf],[.22,-.1,-.28,.22,0xe0e0e8]].forEach((p,i)=>{E(g,p[3],p[3]*.55,p[3]*.9,p[0],p[1],p[2],new T.MeshStandardMaterial({color:p[4],transparent:true,opacity:.72,roughness:.35,side:T.DoubleSide}),i*.4,i,i*.3)});BX(g,0,-.4,0,1.2,.06,1.0,MAT(0x6b4f35,.95));return g},
   stubble(){const g=G();SOIL(g,1.8,1.1);for(let i=0;i<40;i++){const x=-.8+(i%10)*.18,z=-.4+((i/10)|0)*.28;CYL(g,.012,.35+.07*(i%3),x,-.28,z,MAT(0xc9a94c,.9))}for(let i=0;i<5;i++){const f=CONE(g,.14,.4+.12*(i%2),-.3+i*.2,-.15,((i%3)-1)*.2,new T.MeshStandardMaterial({color:0xff7a1a,emissive:0xe04a00,emissiveIntensity:.9,transparent:true,opacity:.9,roughness:.6}),0)}PUFF(g,0,.0,0,.2,0x50504f,5,1.3,.6);return g},
   fertiliser(){const g=G();SOIL(g,1.7,1.1);BX(g,-.4,-.15,0,.55,.6,.3,MAT(0xd9c79a,.9));BX(g,-.4,.17,0,.5,.06,.26,MAT(0xcbb888));BX(g,-.4,-.1,.155,.35,.2,.01,MAT(0x2f6a38));for(let i=0;i<60;i++){const a=i*2.4,r=.05+(i%7)*.045;E(g,.025,.025,.025,.35+r*Math.cos(a),-.34+(i%4)*.02,r*Math.sin(a)*.9,MAT(i%3?0xf0f0f0:0xd9d9d0,.6))}return g},
   dump(){const g=G();SOIL(g,1.9,1.2);E(g,.8,.35,.5,0,-.35,0,MAT(0x5a4a38,.95));[[.0,0,.0,.28,.2,.22,0xb8a888],[.35,-.12,.15,.2,.2,.18,0x7a8a5a],[-.35,-.12,.1,.25,.14,.2,0xa04d3a]].forEach((p,i)=>BX(g,p[0],p[1],p[2],p[3],p[4],p[5],MAT(p[6],.8),i,i*.7,.2));for(let i=0;i<6;i++)CYL(g,.05,.2,-.5+i*.2,-.08+.04*(i%2),.2+.05*i,new T.MeshStandardMaterial({color:[0x2e7d4f,0xc9d6dc,0x7a5a2a][i%3],transparent:true,opacity:.8,roughness:.3}),i*.6,i);for(let i=0;i<5;i++)E(g,.09,.04,.07,.1+i*.12,-.04+.02*i,-.2+.08*i,MAT([0xf2f2f2,0x3a7ac2,0xd45a3a][i%3],.4),i,i);return g},
   thermal(){const g=G();const pts=[];for(let i=0;i<=12;i++){const y=i/12,r=.5-.28*Math.sin(Math.PI*y*.9+.2)*.55+.0*y;pts.push(new T.Vector2(r,y*1.3))}const t=new T.Mesh(new T.LatheGeometry(pts,28),MAT(0xcfcfcb,.9));t.position.set(-.3,-.55,0);t.material.side=T.DoubleSide;g.add(t);PUFF(g,-.3,.85,0,.28,0xf2f2f2,5,1.0,.6);BX(g,.0,-.57,0,1.9,.06,1.0,MAT(0x6f7a62));BX(g,.75,-.5,0,.9,.06,.4,WAT(0xe0643a,.8));CYL(g,.1,.5,.4,-.38,0,MAT(0x8e8a80),Math.PI/2);return g},
   dust(){const g=G();[[0,-.4,0,.6,.3],[.4,-.45,.1,.4,.2],[-.45,-.45,-.1,.4,.22]].forEach(p=>E(g,p[3],p[4],p[3]*.8,p[0],p[1],p[2],MAT(0xb89f78,.95)));BX(g,.55,-.35,-.35,.4,.25,.3,MAT(0x8e8a84,.9),0,.5);PUFF(g,0,-.1,0,.28,0xc8b48a,6,1.1,.45);BX(g,0,-.6,0,1.8,.08,1.1,MAT(0x6b5f4a,.95));return g},
   pesticide(){const g=G();SOIL(g,1.8,1.1);for(let i=0;i<12;i++)CYL(g,.012,.25,-.7+i*.13,-.28,(i%3-1)*.25,MAT(0x6b8a3c,.9));CYL(g,.17,.55,-.45,.05,0,MAT(0x2a7a4a,.6));CYL(g,.08,.12,-.45,.4,0,MAT(0x222222,.6));BX(g,-.3,.45,0,.3,.05,.06,MAT(0x222222));const sp=CONE(g,.4,.7,.2,.15,0,new T.MeshStandardMaterial({color:0xcfe9f5,transparent:true,opacity:.28,roughness:.2,depthWrite:false}),Math.PI/2);sp.rotation.z=-Math.PI/2;return g},
   detergent(){const g=G();SEA(g,0x3a86b8,1.9,1.1);CYL(g,.17,.55,-.45,-.05,0,MAT(0x3a7ac2,.4));CYL(g,.09,.12,-.45,.3,0,MAT(0xf2f2f2,.4));for(let i=0;i<30;i++){const a=i*2.3,r=.1+(i%6)*.09;E(g,.07+.03*(i%3),.07+.03*(i%3),.07+.03*(i%3),.35+r*Math.cos(a),-.25+.04*(i%3),r*Math.sin(a)*.7,new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.75,roughness:.2}))}return g},
   cfc(){const g=G();BX(g,0,-.05,0,.7,1.3,.6,MAT(0xeef0f2,.35));BX(g,.0,.28,.305,.68,.015,.01,MAT(0xbfc3c7));BX(g,.28,.55,.33,.04,.35,.04,MET(0xb8bcc0));BX(g,.28,-.05,.33,.04,.6,.04,MET(0xb8bcc0));BX(g,0,-.7,0,.74,.06,.62,MAT(0x6f7378));PUFF(g,-.45,.2,-.2,.14,0xdce8f0,5,.8,.4);return g}
  };


  const STYLE={};const SM={chimney:.8,thermal:.8,stubble:.85,sewage:.85,oilspill:.85,detergent:.85,pesticide:.85,dump:.85,fertiliser:.85,dust:.85,exhaust:.85};const build=k=>{STY='plain';const m=MK[k]();m.userData.sm=SM[k]||1;return m};
  const padCols=[0x9fb3c4,0x4f9ad6,0x9a7b52];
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
  cr.textContent='The scenes are simple OSH 3D drawings, not exact places. Facts checked against NCERT Class 10 Science (Our Environment), CPCB and Britannica.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:14.5,FY=P?-.2:-.1,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Cause '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Air, water or land?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that pad. Where does it end up first: air, water or land? Try again.':'Not that pad. Ask where the pollutant ends up first: air, water or land.','bad');
    if(chal&&errs>=3)api.nope('Water: hot water, detergent. Air: dust, CFCs. Land: pesticides.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.38+(n%2)*.76,-.35+((n/2)|0)*.6]:[-.9+(n%3)*.9,-.45+((n/3)|0)*.8];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.2:.3);m.position.copy(new T.Vector3(off[0],.32,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+': '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Air: smoke, exhaust, stubble. Water: oil, sewage. Land: plastic, fertiliser, garbage. Pollutants move: fertiliser washes into rivers.','ok')}}else setPart()};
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
id:'c10_pollute',code:'10-E1',title:"Pollution: air, water and land",grade:10,subject:'Environment',emoji:'🏭',
hook:{title:"Smoke, sewage and plastic all harm us. Do they harm the same thing?",text:"Pollution can damage air, water or land. Sort each cause to find where it does the damage first."},
prior:"You know that waste and smoke are bad for health.",
guess:{q:"Oil spilling from a ship harms mainly the…",options:["Air", "Water", "Soil only", "Space"],answer:1,hint:"Oil floats on the sea.",after:"Sort the causes."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:["<span class=\"word\">Pollution</span> is the addition of harmful substances to the environment.", "<b>Air:</b> smoke, vehicle fumes, CFCs. <b>Water:</b> sewage, oil, detergents, hot water. <b>Land:</b> plastics, pesticides, garbage.", "Pollutants move: fertiliser from land runs into rivers; smoke falls as acid rain. Everything is connected.", "Reduce, reuse and recycle. Public transport, cleaner fuels, treating sewage and avoiding single-use plastic all help."],
check:[{q:"Which is an air pollutant?",options:["Sewage", "Vehicle exhaust", "Plastic bag", "Oil spill"],answer:1,why:"Exhaust gases go into the air.",hint:"Gases."},
 {q:"Plastic bags mostly cause…",options:["Air pollution", "Water pollution", "Land pollution only", "No pollution"],answer:2,why:"They litter land (and later water too).",hint:"Dumped."},
 {q:"Which helps reduce pollution?",options:["Burning waste", "Using public transport", "Dumping oil", "Using more plastic"],answer:1,why:"Fewer vehicles, less exhaust.",hint:"Share rides."}],
challenge:{text:"Sort <b>five more causes</b> into air, water or land pollution.",win:"Hot water and detergent: water. Dust and CFCs: air. Pesticides: land."},
real:["Cities use CNG buses and metros to cut air pollution.", "Sewage treatment plants clean river water.", "Many states ban single-use plastic bags."],
words:{"Pollution": "Harmful substances added to the environment.", "Pollutant": "The substance that pollutes.", "Ozone layer": "A layer high above that shields us from UV rays.", "Biodegradable": "Able to be broken down by living things."}
});
})();
