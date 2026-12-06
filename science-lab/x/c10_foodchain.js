(function(){
const SRC=(typeof document!=='undefined'&&document.currentScript&&document.currentScript.src)||(typeof location!=='undefined'?location.href:'');let A3='';try{A3=new URL('a3/',SRC).href}catch(e){}
const A=[["Grass","Producer","Grass makes its own food by photosynthesis: the producer. Everything starts here.","grass",0],["Grasshopper","Primary consumer","The grasshopper eats grass: a herbivore, the primary consumer.","hopper",1],["Frog","Secondary consumer","The frog eats grasshoppers: secondary consumer.","frog",2],["Snake","Tertiary consumer","The snake eats frogs: tertiary consumer.","snake",3],["Eagle","Top carnivore","The eagle eats snakes: the top carnivore. Only 1 J is left here.","eagle",4]];
const B=[["Algae","Producer","Algae make food by photosynthesis. They are the producers.","algae",0],["Water flea","Primary consumer","The water flea eats algae: a herbivore, primary consumer.","flea",1],["Small fish","Secondary consumer","The small fish eats water fleas: secondary consumer.","sfish",2],["Big fish","Tertiary consumer","The big fish eats small fish: tertiary consumer.","bfish",3],["Fish eagle","Top carnivore","The eagle eats big fish. Very little energy is left up here.","feagle",4]];
const SH=[[3,0,4,2,1],[4,2,0,3,1]];
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'An energy pyramid with five levels to fill by dragging organism cards, with energy values'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const SET=chal?[['🌿 Algae','Producer','Algae make food by photosynthesis. They are the producers.'],['🦐 Water flea','Primary consumer','The water flea eats algae: a herbivore, primary consumer.'],['🐟 Small fish','Secondary consumer','The small fish eats water fleas: secondary consumer.'],['🐠 Big fish','Tertiary consumer','The big fish eats small fish: tertiary consumer.'],['🦅 Fish eagle','Top carnivore','The eagle eats big fish. Very little energy is left up here.']]
  :[['🌾 Grass','Producer','Grass makes its own food by photosynthesis: the producer. Everything starts here.'],['🦗 Grasshopper','Primary consumer','The grasshopper eats grass: a herbivore, the primary consumer.'],['🐸 Frog','Secondary consumer','The frog eats grasshoppers: secondary consumer.'],['🐍 Snake','Tertiary consumer','The snake eats frogs: tertiary consumer.'],['🦅 Eagle','Top carnivore','The eagle eats snakes: the top carnivore. Only 1 J is left here.']];
 const N=5,E0=10000,en=i=>E0/Math.pow(10,i),ord=[3,0,4,2,1],placed=new Array(N).fill(-1);let done=false,errs=0;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const th=P?36:40,tb=P?290:336,tw=i=>(P?330:400)-i*(P?40:40),tx=P?W/2:236,ty=i=>tb-(i+1)*(th+4)+4;
 const cw=P?118:176,ch=P?40:40,cX=k=>P?(k<3?16+k*(cw+10):16+(k-3)*(cw+10)):510,cY=k=>P?(k<3?352:400):100+k*50;
 const gS=E('g',{},sc.gMain),gC=E('g',{},sc.gMain);
 for(let i=0;i<N;i++){const w=tw(i);E('rect',{x:tx-w/2,y:ty(i),width:w,height:th,rx:8,fill:'#fff',stroke:'#b9a9ee','stroke-width':3,'stroke-dasharray':'6 5'},gS);T(gS,tx-w/2+16,ty(i)+th/2+5,i+1,{'font-size':14,'font-weight':900,fill:'#7d6bd6',class:''})}
 T(gS,tx,ty(N-1)-10,'Energy falls ~90% at every step ▲',{'font-size':P?12:14,'font-weight':900,fill:'#c0281d',class:''});
 const cards=[];
 function card(k,ci){const g=E('g',{style:'cursor:grab;touch-action:none'},gC);cards[ci]={g,x:cX(k),y:cY(k)};E('rect',{width:cw,height:ch,rx:10,fill:'#ffe9a8',stroke:'#c99a00','stroke-width':3},g);T(g,cw/2,ch/2+5,SET[ci][0],{'font-size':P?13:15,'font-weight':900,fill:'#4a3600',class:''});g.setAttribute('transform',`translate(${cX(k)},${cY(k)})`);
  let d=null;g.addEventListener('pointerdown',ev=>{if(done||placed.includes(ci))return;ev.preventDefault();g.setPointerCapture(ev.pointerId);const p=sc.pt(ev);d={ox:p.x-cards[ci].x,oy:p.y-cards[ci].y};gC.appendChild(g)});
  g.addEventListener('pointermove',ev=>{if(!d)return;const p=sc.pt(ev);g.setAttribute('transform',`translate(${p.x-d.ox},${p.y-d.oy})`)});
  const end=ev=>{if(!d)return;const p=sc.pt(ev);d=null;let best=-1,bd=60;for(let i=0;i<N;i++){const dd=Math.hypot(p.x-tx,p.y-(ty(i)+th/2));if(dd<bd){bd=dd;best=i}}if(best<0||placed[best]!==-1){back(ci);return}sc.put(ci,best)};g.addEventListener('pointerup',end);g.addEventListener('pointercancel',end)}
 function back(ci){const c=cards[ci];c.g.setAttribute('transform',`translate(${c.x},${c.y})`)}
 sc.put=(ci,slot)=>{if(done||placed[slot]!==-1||placed.includes(ci))return;const c=cards[ci];
  if(ci===slot){placed[slot]=ci;const w=tw(slot);c.g.remove();L.snd.ok&&L.snd.ok();
   E('rect',{x:tx-w/2,y:ty(slot),width:w,height:th,rx:8,fill:'#cdeccf',stroke:'#2e9d5b','stroke-width':3},gS);gS.appendChild(T(gS,tx+w/2-8,ty(slot)+th/2+5,en(slot)+' J',{'font-size':P?13:15,'font-weight':900,fill:'#237a47','text-anchor':'end',class:''}));T(gS,tx-w/2+34,ty(slot)+th/2+5,SET[ci][0],{'font-size':P?13:15,'font-weight':900,fill:'#4a3600','text-anchor':'start',class:''});sc.say('✅ '+SET[ci][2],'ok');
   if(placed.every(v=>v>=0)){done=true;if(chal)api.solved();else{api.award('did');api.ready();sc.say('Each step passes on about 10%. That is why food chains are short and top animals are few.','ok')}}}
  else{errs++;back(ci);L.snd.no&&L.snd.no();sc.say('Not there. Ask: who makes the food, and who eats whom? Producers go at the bottom.','warn');if(chal&&errs>=3)api.nope('Start at the bottom with the one that makes its own food, then follow who eats whom.')}};
 ord.forEach((ci,k)=>card(k,ci));
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Pond food chain.</b> Drag each organism onto its level of the pyramid (bottom is level 1).</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag each animal</b> onto its level. Start at the bottom with the producer.</p>')+'<div class="row"><button id="rs">↺ Cards back</button></div>';
 api.ctrl.querySelector('#rs').onclick=()=>{if(done)return;cards.forEach((c,ci)=>{if(!placed.includes(ci))back(ci)});errs=0};
 sc.say(chal?'Who makes the food in a pond?':'Which one makes its own food?')};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'An energy pyramid with five levels. Drag each 3D organism onto its level, producers at the bottom.'});
 const P=sc.portrait,BASE=chal?B:A,ITEMS=SH[chal?1:0].map(i=>BASE[i]),NN=ITEMS.length;const CATS=['Producer','Primary consumer','Secondary consumer','Tertiary consumer','Top carnivore'].map((n,i)=>[String(i+1),(i+1)+' · '+n]);const EN=i=>(10000/Math.pow(10,i)).toLocaleString('en-US')+' J';
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Pond food chain.':'Build the energy pyramid.')+'</b> Drag each organism onto its level (1 is the bottom), or tap a level name. Ask: who makes the food, and who eats whom?</p>';
 sc.say('Loading the 3D food chain…');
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
   grass(){const g=G();const cols=[0x5f9a3a,0x4d8a30,0x6aa843,0x3f7a2a];E(g,.55,.09,.4,0,-.4,0,MAT(0x5b4630,.95));for(let i=0;i<46;i++){const a=i*2.4,r=.05+((i*37)%100)/100*.38,h=.55+((i*53)%100)/100*.6,c=CONE(g,.035,h,Math.cos(a)*r,-.4+h/2,Math.sin(a)*r*.8,MAT(cols[i%4],.9),Math.cos(a)*.16,Math.sin(a)*.16,0);c.scale.x=1.2}return g},
   hopper(){const g=G(),b=MAT(0x7e9a2e,.8),d=MAT(0x4d5c1a,.85),lg=MAT(0x6d8a28,.8);E(g,.5,.17,.19,0,0,0,b);E(g,.2,.15,.16,.5,.05,0,b);E(g,.17,.1,.14,-.55,-.02,0,d);
    eyes(g,.64,.14,.1,.07);TUBE(g,[[.62,.2,.05],[.8,.45,.1],[.95,.55,.14]],.012,d);TUBE(g,[[.62,.2,-.05],[.8,.45,-.1],[.95,.55,-.14]],.012,d);
    for(const s of[-1,1]){CYL(g,.028,.5,.05,-.18,s*.2,lg,0,0,0).rotation.set(.0,0,-.9);TUBE(g,[[-.05,-.05,s*.19],[-.35,.22,s*.25],[-.7,-.2,s*.27]],.03,lg);CYL(g,.02,.3,.3,-.14,s*.16,lg).rotation.z=-.5;CYL(g,.02,.3,.15,-.12,s*.17,lg).rotation.z=.4}
    E(g,.42,.025,.11,-.05,.16,.1,MAT(0x8fa94a,.85),0,0,.0);E(g,.42,.025,.11,-.05,.16,-.1,MAT(0x8fa94a,.85));g.rotation.y=-.35;g.scale.setScalar(.95);g.position.y=.05;return g},
   algae(){const g=G();const gl=new T.Mesh(new T.CylinderGeometry(.55,.5,1.0,28,1,true),GLS(0xdff1fb,.28));gl.position.y=.0;g.add(gl);const wt=new T.Mesh(new T.CylinderGeometry(.53,.49,.84,28),new T.MeshStandardMaterial({color:0x8fc99a,transparent:true,opacity:.4,roughness:.2,depthWrite:false}));wt.position.y=-.06;g.add(wt);
    const gm=[MAT(0x3f8a3a,.9),MAT(0x57a043,.9),MAT(0x2f7430,.9)];for(let i=0;i<9;i++){const a=i*.7,r=.12+((i*31)%10)/40;TUBE(g,[[Math.cos(a)*r,-.45,Math.sin(a)*r],[Math.cos(a)*r+.08,-.1,Math.sin(a)*r],[Math.cos(a)*r-.05,.2,Math.sin(a)*r+.05],[Math.cos(a)*r+.06,.36,Math.sin(a)*r]],.025,gm[i%3])}
    for(let i=0;i<24;i++){const a=i*1.1,r=.08+((i*17)%10)/30;E(g,.06,.06,.06,Math.cos(a)*r,-.35+((i*13)%10)/16,Math.sin(a)*r,gm[i%3])}return g},
   flea(){const g=G(),sh=new T.MeshStandardMaterial({color:0xf0d2a0,transparent:true,opacity:.55,roughness:.25,depthWrite:false});E(g,.42,.3,.28,0,0,0,sh);E(g,.22,.14,.13,-.05,-.02,0,MAT(0xb5733a,.7));E(g,.14,.18,.16,.38,.04,0,sh);eye(g,.45,.1,.12,.09);eye(g,.45,.1,-.12,.09);
    for(let i=0;i<5;i++)TUBE(g,[[-.1+i*.07,-.22,.0],[-.15+i*.07,-.4,.05],[-.05+i*.07,-.5,.0]],.012,MAT(0xcfae7a,.7));TUBE(g,[[.42,.18,.04],[.6,.4,.1],[.85,.38,.12]],.016,MAT(0xcfae7a,.7));TUBE(g,[[.42,.18,-.04],[.6,.4,-.1],[.85,.38,-.12]],.016,MAT(0xcfae7a,.7));E(g,.1,.02,.02,-.45,.02,0,MAT(0xcfae7a,.7),0,0,.3);g.scale.setScalar(1.15);return g},
   sfish(){return G()},bfish(){return G()},frog(){return G()},snake(){return G()},eagle(){return G()},feagle(){return G()}
  };







  const STYLE={};const SM={grass:1.6,hopper:1.5,algae:1.5,flea:1.4,sfish:.9,bfish:1.35,frog:.75,snake:1.6,eagle:1.5,feagle:1.5};const MESH={sfish:'rohu',bfish:'rohu',frog:'frog',snake:'snake',eagle:'eagle',feagle:'eagle'},MSZ={rohu:1,frog:1,snake:1,eagle:1},MC={};const b64=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};const loadMesh=k=>MC[k]||(MC[k]=(async()=>{const J=await (await fetch(A3+k+'.json')).json();const q=b64(J.p,Int16Array),u=b64(J.uv,Uint16Array),ix=b64(J.i,Uint16Array);const pos=new Float32Array(q.length),uv=new Float32Array(u.length);for(let i=0;i<q.length;i++)pos[i]=q[i]/32767;for(let i=0;i<u.length;i++)uv[i]=u[i]/65535;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeVertexNormals();const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=A3+k+'.jpg'});const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;cv.getContext('2d').drawImage(img,0,0);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4;t.needsUpdate=true;const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,roughness:.88,metalness:0}));const g=new T.Group();m.rotation.y=Math.PI;g.add(m);g.scale.setScalar(MSZ[k]||1);return g})());const TILT={};const build=k=>{STY='plain';let m=MK[k]();if(MESH[k]){const gg=m;loadMesh(MESH[k]).then(src=>{const n=src.clone();while(gg.children.length)gg.remove(gg.children[0]);gg.add(n)}).catch(x=>{try{console.warn('mesh fallback',k,x)}catch(y){}})}if(TILT[k]){const w2=G();m.rotation.x=TILT[k];if(YROT[k])m.rotation.y=YROT[k];w2.add(m);w2.userData.beat=m.userData.beat;m=w2}m.userData.sm=SM[k]||1;return m};
  const PW=P?[3.6,3.0,2.4,1.8,1.2]:[5.0,4.1,3.3,2.5,1.8],PH=P?.5:.6,PD=P?1.0:1.3,PCX=P?0:2.0,PY=i=>P?-3.3+i*.56:-2.1+i*.68;
  const PADS=PW.map((w2,i)=>V(PCX,PY(i),.6));const PR=1;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.2:8.4,P?4.3:8.5,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-3.9:-2.6,0);pivot.add(fl);
  const lvC=[0x2f7d4f,0x3f9460,0x56a878,0x7fbf98,0xa6d4b8],padCols=lvC;
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.BoxGeometry(PW[i],PH,PD),new T.MeshStandardMaterial({color:lvC[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.BoxGeometry(PW[i]+.04,.035,PD+.04),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55}));r.position.y=PH/2+.01;g.add(r);return{g,d,r,n:0}});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(ITEMS[cur][4],i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.5,1.2):V(-3.6,-.1,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  const placedSet=new Set();let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.9:1.3;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='Frog, snake, eagle and fish are 3D models made from AI-generated photo-real pictures with the open Hunyuan3D-2 model. Grass, grasshopper, algae and water flea are simple OSH 3D drawings. The 10% energy rule is from NCERT.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:13,FY=P?-.5:-.6,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Picture '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which level of the pyramid?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(false)model.userData.beat.scale.setScalar(1+.08*Math.max(0,Math.sin(t*6)));if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=q.y+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy)return;const ix=ITEMS.findIndex(q=>q[4]===step);if(ix<0||placedSet.has(ix))return;if(ix!==cur){if(zone!==step)return;cur=ix;setPart();await w.wait(450)}const it=ITEMS[cur],right=it[4];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not there. Producers go at the bottom: who makes the food, and who eats whom?':'Not there. Ask: who makes the food, and who eats whom? Producers go at the bottom.','bad');
    if(chal&&errs>=3)api.nope('Start at the bottom with the one that makes its own food, then follow who eats whom.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=[-(PW[zone]/2-.6),.25];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.26:.4);m.position.copy(new T.Vector3(off[0],.4,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   labs[zone].textContent=CATS[zone][1]+' · '+EN(zone);sc.say('✅ '+it[0]+'. '+it[2]+' Energy here: '+EN(zone)+'.','ok');await w.wait(900);
   placedSet.add(cur);cur=ITEMS.findIndex((q,ii)=>!placedSet.has(ii));busy=false;if(cur<0){cur=ITEMS.length;done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('Each step passes on about 10%. That is why food chains are short and top animals are few.','ok')}}else setPart()};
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
id:'c10_foodchain',code:'10-B4',title:'Food chain and the energy pyramid',grade:10,subject:'Biology',emoji:'🦎',
hook:{title:'Why are there so many grasshoppers but so few eagles?',text:'Energy moves along a food chain, but most of it is lost at every step. Build the chain and watch the energy shrink.'},
prior:'You know that plants make food and animals eat plants or other animals.',
guess:{q:'Grass has 10,000 J of energy. A grasshopper eats it. Roughly how much energy reaches the grasshopper?',options:['10,000 J','5,000 J','1,000 J','100 J'],answer:2,hint:'About one tenth is passed on. The rest is used or lost as heat.',after:'Build the whole pyramid to see it.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),'Grass is the producer: 10,000 J.',1000],[S=>S.put(1,1),'The grasshopper gets about a tenth: 1,000 J.',1000],[S=>S.put(2,2),'The frog gets 100 J.',900],[S=>S.put(3,3),'The snake gets 10 J.',900],[S=>S.put(4,4),'The eagle gets 1 J.',900]],
why:['A <span class="word">food chain</span> shows who eats whom. Each step is a <span class="word">trophic level</span>: producer, primary, secondary, tertiary consumer.','Producers (green plants) trap light energy by photosynthesis. Consumers get energy by eating.','Only about <b>10%</b> of the energy passes to the next level (the 10% law). The rest is used for life processes or lost as heat.','So the pyramid narrows, chains are short (3 to 5 levels) and top carnivores are few.'],
check:[{q:'Which one is the producer in a food chain?',options:['Frog','Grass','Eagle','Grasshopper'],answer:1,why:'Green plants make their own food.',hint:'Photosynthesis.'},
 {q:'If grass has 10,000 J, how much reaches the frog (2 steps up)?',options:['5,000 J','1,000 J','100 J','10 J'],answer:2,why:'10% each step: 10,000 → 1,000 → 100.',hint:'Divide by 10 twice.'},
 {q:'Why are food chains rarely longer than 5 levels?',options:['Animals are lazy','Too little energy is left at the top','There is not enough water','Predators are tired'],answer:1,why:'Energy falls ~90% at each step.',hint:'The pyramid.'}],
challenge:{text:'Build the <b>pond</b> food chain: algae, water flea, small fish, big fish, fish eagle. Place each at its level.',win:'Algae → water flea → small fish → big fish → fish eagle.'},
real:['This is why a vegetarian diet needs less land than a meat diet.','Pesticides build up in top predators (biomagnification).','Conserving top predators like tigers needs large, healthy forests.'],
words:{'Food chain':'A line showing who eats whom.',Producer:'An organism that makes its own food (green plants).',Consumer:'An organism that eats others for energy.','10% law':'Only about one tenth of the energy passes to the next level.'}
});
})();
