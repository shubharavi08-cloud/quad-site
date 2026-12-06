(function(){
const SRC='';let A3='';
const CATS=[];
const A=[["Potassium", "Bursts into flame in water", "Reacts violently with cold water, bursts into flame.", "K", 0], ["Sodium", "Fizzes fast in cold water", "Reacts vigorously with cold water. Stored under oil.", "Na", 1], ["Magnesium", "Burns with a bright white flame", "Burns brightly in air. Reacts slowly with hot water.", "Mg", 2], ["Zinc", "Reacts with dilute acid", "Reacts with dilute acid. Not with cold water.", "Zn", 3], ["Iron", "Reacts slowly with acid, rusts", "Reacts slowly with dilute acid. Rusts.", "Fe", 4], ["Copper", "No reaction with dilute acid", "No reaction with dilute acid. Displaced by zinc and iron.", "Cu", 5], ["Gold", "Shiny and unreactive", "No reaction with air, water or acid.", "Au", 6]];
const B=[["Zinc", "Reacts with acid, giving H₂", "Zinc reacts with acid, giving H₂, so it is above hydrogen.", "Zn", 0], ["Hydrogen", "Acid contains H⁺ ions", "Acid contains H⁺ ions. Metals that displace H₂ are above it.", "H2", 1], ["Copper", "No reaction with dilute acid", "Copper does not displace H₂ from acid, so it is below hydrogen.", "Cu", 2]];
const SH=[[3, 0, 5, 1, 6, 2, 4], [2, 0, 1]];
const build2=function(api){
 const L=QLab.lab,Ek=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'Metal cards to drag into the reactivity ladder, most reactive at the top'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const ED={Potassium:'Reacts violently with cold water, bursts into flame.',Sodium:'Reacts vigorously with cold water. Stored under oil.',Calcium:'Reacts steadily with cold water.',Magnesium:'Burns brightly in air. Reacts slowly with hot water.',Zinc:'Reacts with dilute acid. Not with cold water.',Iron:'Reacts slowly with dilute acid. Rusts.',Copper:'No reaction with dilute acid. Displaced by zinc and iron.',Silver:'No reaction with acid. Displaced by copper.',Gold:'No reaction with air, water or acid.'};
 const want=chal?['Zinc','Hydrogen','Copper']:['Potassium','Sodium','Magnesium','Zinc','Iron','Copper','Gold'];
 const ref=chal?{Zinc:'Zinc reacts with acid, giving H₂, so it is above hydrogen.',Hydrogen:'Acid contains H⁺ ions. Metals that displace H₂ are above it.',Copper:'Copper does not displace H₂ from acid, so it is below hydrogen.'}:ED;
 const N=want.length,order=[...want].reverse();const slot=Array(N).fill(null);
 const sw=P?150:200,sh=P?36:34,sx=P?20:40,sy0=P?116:94,gap=sh+4;
 const T=(p,x,y,t,o)=>{const e=Ek('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gS=Ek('g',{},sc.gMain),gC=Ek('g',{},sc.gMain);
 const COL={Potassium:'#d9c8ff',Sodium:'#ffd9c8',Calcium:'#e0e0e0',Magnesium:'#d6d6d6',Zinc:'#c3cde0',Iron:'#a9a9b5',Copper:'#e0985a',Silver:'#eef0f4',Gold:'#f5cf55',Hydrogen:'#bfe3ff'};
 const pos=k=>{const i=order.indexOf(k),per=P?4:7,r=Math.floor(i/per),c=i%per,cw=P?92:96;return {x:(P?18:W*.52)+(P?c*cw:c*0)+(P?0:0),y:0,i,r,c,cw}};
 const cardPos=k=>{const i=order.indexOf(k);if(P){const per=4,r=Math.floor(i/per),c=i%per;return{x:12+c*98,y:H-(chal?90:150)+r*46}}else{const cols=chal?3:2,r=Math.floor(i/cols),c=i%cols;return{x:W*.56+c*130,y:110+r*52}}};
 function render(){gS.innerHTML='';gC.innerHTML='';
  for(let i=0;i<N;i++){const y=sy0+i*gap;Ek('rect',{x:sx,y,width:sw,height:sh,rx:8,fill:'#f1f5ff',stroke:'#8aa0c8','stroke-dasharray':'5 4'},gS);T(gS,sx+14,y+sh/2+5,(i+1)+'',{'font-size':13,'font-weight':900,fill:'#8aa0c8',class:''});if(i===0)T(gS,sx+sw/2,y-6,'MOST reactive ▼',{'font-size':10,class:'lkhint'});if(i===N-1)T(gS,sx+sw/2,y+sh+14,'LEAST reactive',{'font-size':10})}
  want.forEach(k=>{const si=slot.indexOf(k);let x,y;if(si>=0){x=sx+6;y=sy0+si*gap+3}else{const c=cardPos(k);x=c.x;y=c.y}
   const cw=P?90:120,ch=P?34:40;const g=Ek('g',{transform:`translate(${x},${y})`,style:'cursor:grab;touch-action:none'},gC);
   Ek('rect',{width:si>=0?sw-12:cw,height:si>=0?sh-6:ch,rx:8,fill:COL[k]||'#ddd',stroke:'#2b2350','stroke-width':2},g);T(g,(si>=0?sw-12:cw)/2,(si>=0?sh-6:ch)/2+5,k,{'font-size':P?13:15,'font-weight':800,fill:'#2b2350',class:''});
   let d=null;g.addEventListener('pointerdown',e=>{g.setPointerCapture(e.pointerId);const p=pt(e);d={dx:p.x-x,dy:p.y-y,moved:false};sc.say(ref[k]||'')});
   g.addEventListener('pointermove',e=>{if(!d)return;const p=pt(e);d.moved=true;g.setAttribute('transform',`translate(${p.x-d.dx},${p.y-d.dy})`)});
   const end=e=>{if(!d)return;const p=pt(e),mv=d.moved;d=null;if(!mv){sc.place(k);return}let t=-1;for(let i=0;i<N;i++){const yy=sy0+i*gap;if(p.x>=sx&&p.x<=sx+sw+30&&p.y>=yy-2&&p.y<=yy+gap)t=i}if(t>=0)sc.drop(k,t);else{const si2=slot.indexOf(k);if(si2>=0)slot[si2]=null;render()}};
   g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end)});
  T(gS,P?W/2:W*.76,P?H-8:H-12,chal?'Drag zinc, hydrogen and copper into the ladder':'Drag each metal into the ladder, most reactive on top',{'font-size':P?10:12,'font-weight':800,fill:'#2b2350',class:''})}
 const pt=e=>{const m=sc.svg.getScreenCTM().inverse(),p=sc.svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m)};
 function check(){if(slot.some(x=>x===null))return;const ok=slot.join()===want.join();
  if(ok){L.snd.ok&&L.snd.ok();sc.say('Correct order!','ok');chal?api.solved():(api.award('did'),api.ready())}
  else{L.snd.no&&L.snd.no();const m='Check the evidence: the most reactive reacts with cold water; the least reactive does not react with acid. Try again.';sc.say(m,'warn');chal?api.nope(m):api.coach('warn','Not quite',m);slot.fill(null);render();upd()}}
 function upd(){if(api.ctrl.querySelector('#od'))api.ctrl.querySelector('#od').textContent=slot.filter(Boolean).join(' > ')}
 sc.drop=(k,i)=>{const o=slot.indexOf(k);if(o>=0)slot[o]=null;if(slot[i])slot[o>=0?o:slot.indexOf(null)]=slot[i];slot[i]=k;if(slot.indexOf(null)>=0&&slot.filter(Boolean).length<N&&false)0;render();upd();check()};
 sc.place=k=>{if(slot.includes(k))return;const i=slot.indexOf(null);if(i<0)return;slot[i]=k;L.snd.pop&&L.snd.pop();render();upd();check()};
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>${chal?'Hydrogen is not a metal, but acid reactions place it. Put zinc, hydrogen, copper in order of reactivity.':'Drag the metals into the ladder, MOST to LEAST reactive.'}</b> Tap a card to read its evidence.</p><p id="od" style="font-weight:800;margin:0"></p>`;
 render();sc.say('Tap a metal to read how it behaves. Then rank them.')};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D metal sample floats in the middle. Drag it onto the numbered pad: 1 is the MOST reactive, the last is the LEAST reactive.'});
 const P=sc.portrait,BASE=chal?B:A,ITEMS=SH[chal?1:0].map(i=>BASE[i]),NN=ITEMS.length;const CATS=ITEMS.map((q,i)=>[String(i+1),i===0?'1 Most':i===ITEMS.length-1?(ITEMS.length)+' Least':'#'+(i+1)]);
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Zinc, hydrogen and copper.':'Rank the metals by reactivity')+'</b> Each sample is one metal. Drag it onto the right numbered pad: 1 = MOST reactive (top of the ladder). Think: which reacts fastest with water and acid?</p>';
 sc.say('Loading the 3D metals…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f6f1e8 55%,#e3d9c6 100%)'});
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
  const MT=(c,r,m)=>new T.MeshStandardMaterial({color:c,metalness:m===undefined?.45:m,roughness:r===undefined?.4:r});
  const WTR=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o||.6,roughness:.15,depthWrite:false});
  const helix=(g,r,h,turns,x,y,z,rad,mat,rotz)=>{const pts=[];const n=turns*14;for(let i=0;i<=n;i++){const a=i/14*Math.PI*2;pts.push([Math.cos(a)*r,-h/2+h*i/n,Math.sin(a)*r])}const m=TUBE(g,pts,rad,mat);m.position.set(x,y,z);if(rotz)m.rotation.z=rotz;return m};
  const MK={
   K(){const g=G();CYL(g,.8,.14,0,-.5,0,GLS(0xe6f1f6,.3));CYL(g,.74,.07,0,-.47,0,WTR(0xe8d98a,.55));const m=MT(0xb9bcc2,.6,.25);BX(g,-.25,-.36,.05,.34,.22,.3,m,0,.4,0);BX(g,.22,-.38,-.1,.28,.18,.26,m,0,-.3,0);BX(g,.05,-.38,.3,.2,.14,.2,MT(0xa9acb2,.6,.25),0,.8,0);return g},
   Na(){const g=G();CYL(g,.5,.9,0,-.1,0,GLS(0xe6f1f6,.22));CYL(g,.46,.6,0,-.25,0,WTR(0xe8d98a,.55));const m=MT(0xc2c5ca,.55,.3);BX(g,-.12,-.5,.05,.26,.18,.24,m,0,.5,0);BX(g,.15,-.5,-.08,.22,.16,.2,m,0,-.4,0);CYL(g,.52,.08,0,.45,0,MAT(0x2a6fa8,.6));return g},
   Mg(){const g=G();const m=MT(0xd3d6da,.28,.55);helix(g,.42,.75,4,0,0,0,.035,m);helix(g,.3,.55,3,.0,-.05,0,.03,m);BX(g,.7,-.35,0,.5,.025,.12,m,0,.3,.2);return g},
   Zn(){const g=G();const m=MT(0x8c97a3,.6,.4);for(let i=0;i<14;i++)E(g,.1+(i%3)*.02,.08,.1,-.5+(i%5)*.25,-.45+(i%3)*.1+(i>9?.14:0),-.2+((i/5)|0)*.2,m);BX(g,0,.2,0,.9,.04,.5,MT(0x9aa4af,.45,.5),.25,.3,0);return g},
   Fe(){const g=G();const m=MT(0x5a5d63,.55,.5),rs=MT(0x8a4a28,.85,.1);[[-.4,.1],[0,0],[.4,-.05]].forEach((p,i)=>{const n=G();n.position.set(p[0]*1.2,p[1],i*.1-.1);n.rotation.z=1.57+i*.08;n.rotation.y=i*.25;CYL(n,.045,1.2,0,0,0,m);CYL(n,.12,.05,0,.62,0,m);if(i===1)CYL(n,.048,.3,0,-.25,0,rs);g.add(n)});return g},
   Cu(){const g=G();const m=MT(0xb86a34,.32,.55);helix(g,.45,.7,5,0,.05,0,.045,m);BX(g,0,-.5,0,1.0,.03,.6,MT(0xc07a42,.4,.5),0,.4,0);return g},
   Au(){const g=G();const m=MT(0xe0b53c,.28,.6);BX(g,0,-.25,0,.9,.3,.45,m);BX(g,0,-.07,0,.7,.06,.32,MT(0xeec65a,.25,.6));E(g,.2,.15,.17,-.55,-.4,.45,m);E(g,.14,.11,.12,.5,-.42,.45,MT(0xd2a62f,.35,.55));return g},
   H2(){const g=G();E(g,.5,.62,.5,0,.1,0,new T.MeshStandardMaterial({color:0xcfe9f7,transparent:true,opacity:.55,roughness:.08}));CONE(g,.09,.14,0,-.52,0,MAT(0xd9d9d9,.5),Math.PI);TUBE(g,[[0,-.6,0],[.1,-.85,0],[-.05,-1.0,0]],.012,MAT(0x6a6a6a,.8));for(let i=0;i<4;i++)E(g,.05,.05,.05,.7+(i%2)*.15,-.35+i*.2,0,WTR(0xdff2fb,.7));return g}
  };








  const STYLE={};const SM={K:1,Na:1,Mg:1,Zn:1,Fe:1,Cu:1,Au:1,H2:1};const MESH={},MSZ={rohu:1,frog:1,lizard:1.1,dog:1},MC={};const b64=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};const loadMesh=k=>MC[k]||(MC[k]=(async()=>{const J=await (await fetch(A3+k+'.json')).json();const q=b64(J.p,Int16Array),u=b64(J.uv,Uint16Array),ix=b64(J.i,Uint16Array);const pos=new Float32Array(q.length),uv=new Float32Array(u.length);for(let i=0;i<q.length;i++)pos[i]=q[i]/32767;for(let i=0;i<u.length;i++)uv[i]=u[i]/65535;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeVertexNormals();const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=A3+k+'.jpg'});const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;cv.getContext('2d').drawImage(img,0,0);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4;t.needsUpdate=true;const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,roughness:.88,metalness:0}));const g=new T.Group();m.rotation.y=Math.PI;g.add(m);g.scale.setScalar(MSZ[k]||1);return g})());const TILT={};const build=k=>{STY='plain';let m=MK[k]();if(MESH[k]){const gg=m;loadMesh(MESH[k]).then(src=>{const n=src.clone();while(gg.children.length)gg.remove(gg.children[0]);gg.add(n)}).catch(x=>{try{console.warn('mesh fallback',k,x)}catch(y){}})}if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const padCols=[0xf0a030,0xe5658a,0x7bbf5a,0x5ec8ff,0xb06ac8,0xe07a3a,0xc8b840];
  const PADS=NN===7?(P?[V(-2.4,-.6,.6),V(-.8,-.6,.6),V(.8,-.6,.6),V(2.4,-.6,.6),V(-1.6,-2.7,.6),V(0,-2.7,.6),V(1.6,-2.7,.6)]:[V(-4.8,-1.1,.7),V(-3.2,-1.1,.7),V(-1.6,-1.1,.7),V(0,-1.1,.7),V(1.6,-1.1,.7),V(3.2,-1.1,.7),V(4.8,-1.1,.7)]):(P?[V(-1.7,-1.5,.6),V(0,-1.5,.6),V(1.7,-1.5,.6)]:[V(-2.4,-1.3,.7),V(0,-1.3,.7),V(2.4,-1.3,.7)]);
  const PR=NN===7?(P?.5:.62):(P?.62:.9);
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
  cr.textContent='The metal pictures are simple OSH 3D drawings. Reactivity order checked against NCERT Class 10 Science, Chapter 3.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15.5:(NN===7?14.2:11.5),FY=P?-.5:-.8,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Picture '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Where is it on the ladder?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(false)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy)return;const ix=ITEMS.findIndex(q=>q[4]===step);if(ix<0||placedSet.has(ix))return;if(ix!==cur){if(zone!==step)return;cur=ix;setPart();await w.wait(450)}const it=ITEMS[cur],right=it[4];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that place. Which of these reacts more strongly with water or acid? Try again.':'Not that place. Think about which metal reacts more strongly with water or acid.','bad');
    if(chal&&errs>=3)api.nope('Order: zinc (reacts with acid, makes H₂), then hydrogen, then copper (no reaction).');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=[0,.25];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(NN===7?(P?.3:.42):(P?.4:.5));m.position.copy(new T.Vector3(off[0],.3,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say('✅ '+CATS[zone][1]+': '+it[0]+'. '+it[2],'ok');await w.wait(900);
   placedSet.add(cur);cur=ITEMS.findIndex((q,ii)=>!placedSet.has(ii));busy=false;if(cur<0){cur=ITEMS.length;done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('Correct ladder! Potassium, sodium, magnesium, zinc, iron, copper, gold: most to least reactive.','ok')}}else setPart()};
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
id:'c10_series',code:'10-C3',title:'Build the reactivity series',grade:10,subject:'Chemistry',emoji:'📶',
hook:{title:'Can you rank metals just from the evidence?',text:'Read the evidence card for each metal, then put them in order from most to least reactive.'},
prior:'You tested metals in air, water, acid and salt solutions.',
guess:{q:'Which is the most reactive: gold, iron or potassium?',options:['Gold','Iron','Potassium','All the same'],answer:2,hint:'It reacts violently with cold water.',after:'Build the series.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),'Potassium: bursts into flame in cold water. Top of the ladder.',1000],[S=>S.put(1,1),'Sodium is next: vigorous in water.',900],[S=>S.put(2,2),'Magnesium burns brightly in air.',900]],
why:['The <span class="word">reactivity series</span> ranks metals by how readily they react: K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Ag > Au.','Evidence: reaction with cold water, steam, dilute acid, and displacement of other metals.','Metals <b>above hydrogen</b> displace hydrogen from acids. Those below do not.','The series tells you how to extract a metal: very reactive ones need electrolysis, less reactive ones can be heated with carbon.'],
check:[{q:'Which of these is least reactive?',options:['Zinc','Iron','Copper','Magnesium'],answer:2,why:'Copper is lowest among them.',hint:'It does not react with acid.'},
 {q:'Metals above hydrogen will…',options:['Not react with acid','Displace hydrogen from acid','Be gases','Be non-magnetic'],answer:1,why:'They give off H₂.',hint:'Metal + acid.'},
 {q:'Why is gold found as a pure metal in nature?',options:['It is heavy','It is very unreactive','It is soft','It is yellow'],answer:1,why:'It does not react with air, water or most acids.',hint:'Bottom of the series.'}],
challenge:{text:'Place <b>hydrogen</b> in the series: put zinc, hydrogen and copper in order of reactivity.',win:'Zinc > hydrogen > copper. Metals above hydrogen displace it from acid.'},
real:['Very reactive metals like sodium are extracted by electrolysis.','Iron is extracted by heating its ore with carbon.','Gold and platinum are used in jewellery because they do not react.'],
words:{'Reactivity series':'Metals ranked by reactivity.',Displace:'To push out and replace.',Extraction:'Obtaining a metal from its ore.',Ore:'A rock containing a metal compound.'}
});
})();
