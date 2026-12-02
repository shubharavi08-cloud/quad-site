(function(){
const CATS=[["ren","Renewable"],["non","Non-renewable"]],CI={ren:0,non:1};
const A=[["Solar energy","ren","Sunlight is renewed every day.","solar"],["Wind energy","ren","Wind is always blowing somewhere.","wind"],["Coal","non","Takes millions of years to form.","coal"],["Petrol","non","Made from crude oil, formed over millions of years.","petrol"],["Hydro (flowing water)","ren","Rain refills the rivers.","hydro"],["Natural gas","non","A fossil fuel, limited stock.","gas"],["Biogas from cow dung","ren","Waste keeps being produced.","biogas"],["Uranium","non","Mined, limited supply.","uranium"]];
const B=[["Tidal energy","ren","Tides come twice a day.","tidal"],["Geothermal energy","ren","Heat from inside the Earth.","geo"],["Diesel","non","A fossil fuel from crude oil.","diesel"],["Kerosene","non","Also from crude oil.","kerosene"],["Ocean waves","ren","Wind and sea keep making waves.","waves"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["ren", "Renewable"],["non", "Non-renewable"]];
 const A=[["Solar energy","ren","Sunlight is renewed every day."],["Wind energy","ren","Wind is always blowing somewhere."],["Coal","non","Takes millions of years to form."],["Petrol","non","Made from crude oil, formed over millions of years."],["Hydro (flowing water)","ren","Rain refills the rivers."],["Natural gas","non","A fossil fuel, limited stock."],["Biogas from cow dung","ren","Waste keeps being produced."],["Uranium","non","Mined, limited supply."]];
 const B=[["Tidal energy","ren","Tides come twice a day."],["Geothermal energy","ren","Heat from inside the Earth."],["Diesel","non","A fossil fuel from crude oil."],["Kerosene","non","Also from crude oil."],["Ocean waves","ren","Wind and sea keep making waves."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Ask: will nature make more of it within our lifetime?",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D energy source floats in the middle. Drag it onto the Renewable pad or the Non-renewable pad.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more energy sources.':'Renewable or not?')+'</b> Drag the source onto its pad, or tap a pad name. Ask: will nature make more of it within our lifetime? Turn the view by dragging empty space.</p>';
 sc.say('Loading the 3D energy sources…');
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
  const WAT=(c,o)=>new T.MeshPhysicalMaterial({color:c||0x3d8fd0,transparent:true,opacity:o||.6,roughness:.08,clearcoat:.5,depthWrite:false});
  const MK={
   solar(){const g=G();CYL(g,.05,.9,0,-.45,0,MET(0x9aa0a6));BX(g,0,-.9,0,.7,.05,.5,MET(0x7d848a));const p=G();p.position.y=.1;p.rotation.z=-.5;g.add(p);BX(p,0,0,0,1.8,.06,1.15,MET(0xc2c7cc));BX(p,0,.035,0,1.72,.02,1.07,new T.MeshStandardMaterial({color:0x1a2c63,roughness:.25,metalness:.3}));for(let i=-3;i<=3;i++)BX(p,i*.25,.05,0,.008,.005,1.05,0x8fa6d8);for(let j=-2;j<=2;j++)BX(p,0,.05,j*.21,1.72,.005,.008,0x8fa6d8);return g},
   wind(){const g=G();TC(g,.09,.04,1.9,0,-.05,0,0xf1f1f1);BX(g,.07,.92,0,.34,.17,.17,0xe9e9e9);E(g,.1,.1,.1,.26,.92,0,0xdddddd);const b=G();b.position.set(.28,.92,0);g.add(b);for(let i=0;i<3;i++){const a=i*Math.PI*2/3,m=BX(b,0,.42,0,.015,.84,.1,0xf6f6f6);const h=G();h.add(m);h.rotation.x=a;b.add(h)}g.userData.spin=b;BX(g,0,-1.0,0,.6,.06,.6,0x6b8f4e);return g},
   coal(){const g=G(),m=new T.MeshStandardMaterial({color:0x202023,roughness:.45,metalness:.25});[[0,0,0,.34],[.34,-.04,.1,.26],[-.32,-.05,.08,.27],[.1,.28,-.04,.24],[-.12,-.02,-.3,.25],[.3,-.04,-.28,.22],[-.04,.1,.2,.22]].forEach((p,i)=>{const o=E(g,p[3],p[3]*(.75+.1*(i%3)),p[3]*(.9+.08*(i%2)),p[0],p[1],p[2],m,i,i*.7,i*.3)});return g},
   petrol(){const g=G();BX(g,0,0,0,.6,1.3,.42,0xc7302a);BX(g,0,.4,.215,.46,.3,.01,0x151a1e);BX(g,0,.12,.215,.46,.03,.01,0xf0f0f0);BX(g,0,-.6,0,.7,.1,.5,MET(0x8a8f94));BX(g,0,.68,0,.66,.1,.46,0xf2f2f2);CYL(g,.03,.46,.38,-.15,.0,0x111111,0);BX(g,.42,-.12,.12,.1,.3,.08,MET(0x6f757a),0,0,.3);CYL(g,.02,.5,.4,.12,.22,0x111111,.3);return g},
   hydro(){const g=G();BX(g,0,0,0,1.9,1.0,.4,0xb7b5ae);BX(g,0,.5,0,1.94,.08,.46,0x9d9b94);for(let i=-3;i<=3;i++)BX(g,i*.3,0,.21,.02,.9,.01,0x9d9b94);BX(g,0,-.05,-.7,1.8,.8,1.0,WAT(0x3d8fd0,.55));BX(g,0,-.2,.55,.34,.7,.05,WAT(0x7fc4f0,.75));BX(g,0,-.5,.85,1.8,.05,.7,WAT(0x3d8fd0,.6));BX(g,.7,-.28,.28,.3,.4,.2,0x7d7a75);return g},
   gas(){const g=G(),c=0xc0392b;CYL(g,.3,.9,0,0,0,MET(c,.45));E(g,.3,.18,.3,0,.45,0,MET(c,.45));E(g,.3,.12,.3,0,-.45,0,MET(c,.45));CYL(g,.12,.12,0,.64,0,MET(0xb0b4b8,.3));CYL(g,.045,.15,0,.73,0,MET(0x8a8f94,.3));BX(g,0,.8,0,.28,.04,.05,0x333333);const r=new T.Mesh(new T.TorusGeometry(.21,.02,8,24),MET(0x8a8f94,.4));r.rotation.x=Math.PI/2;r.position.y=.55;g.add(r);BX(g,0,-.55,0,.6,.06,.6,MET(0x6e7378));return g},
   biogas(){const g=G();CYL(g,.62,.55,0,-.35,0,0x8d8d86);E(g,.62,.55,.62,0,-.07,0,0x6f8a55);CYL(g,.05,.4,0,.55,0,MET(0x888e93));E(g,.09,.09,.09,0,.78,0,MET(0xc2c7cc));CYL(g,.07,.5,-.8,-.3,0,0x8d8d86,Math.PI/2.6);E(g,.3,.12,.28,-1.05,-.12,0,0x5a4331);E(g,.2,.09,.2,-1.0,-.05,.12,0x6b4f35);TC(g,.07,.07,.5,.55,.2,0,MET(0x888e93),Math.PI/2.4);return g},
   uranium(){const g=G();for(let i=0;i<3;i++)for(let j=0;j<3;j++)CYL(g,.05,1.5,(i-1)*.14,0,(j-1)*.14,MET(0xb7bcc0,.35));[.65,0,-.65].forEach(y=>BX(g,0,y,0,.5,.045,.5,MET(0x7c8187)));[[.55,-.52,.1],[.65,-.52,-.1],[.58,-.52,0]].forEach(p=>CYL(g,.055,.13,p[0]+0,p[1]-.0,p[2]+.4,0x3a3d40,Math.PI/2));BX(g,0,-.9,0,.55,.06,.55,MET(0x5d6368));return g},
   diesel(){const g=G();BX(g,0,0,0,.6,.75,.28,0xd8a31a);BX(g,.0,.43,0,.58,.06,.26,0xb78510);CYL(g,.06,.14,-.2,.5,0,0xb78510);BX(g,.14,.28,0,.26,.18,.3,0x1b1b1b);BX(g,0,0,.145,.4,.28,.01,0xf0e6c0);return g},
   kerosene(){const g=G();BX(g,0,0,0,.6,.75,.28,0x2f62ab);BX(g,.0,.43,0,.58,.06,.26,0x244b84);CYL(g,.06,.14,-.2,.5,0,0x244b84);BX(g,.14,.28,0,.26,.18,.3,0x1b1b1b);BX(g,0,0,.145,.4,.28,.01,0xe9eef6);return g},
   tidal(){const g=G();BX(g,0,0,0,1.9,1.0,1.0,WAT(0x2f7fc4,.5));BX(g,0,.5,0,1.9,.03,1.0,WAT(0xa8d8f5,.7));CYL(g,.06,1.5,0,.0,0,MET(0x7d848a));BX(g,0,.9,0,.6,.08,.08,MET(0x7d848a));const b=G();b.position.set(.2,-.2,0);g.add(b);E(g,.1,.1,.1,0,0,0,MET(0xcdd2d6));for(let i=0;i<3;i++){const a=i*Math.PI*2/3,h=G();h.add(BX(h,0,.33,0,.1,.66,.015,MET(0xcdd2d6)));h.rotation.x=a;b.add(h)}g.userData.spin=b;return g},
   geo(){const g=G();BX(g,0,-.35,0,1.8,.7,1.0,0x6b4f35);BX(g,0,-.62,.51,1.8,.16,.02,0xd35a1c);E(g,.6,.15,.4,0,-.58,0,new T.MeshStandardMaterial({color:0xe2561b,emissive:0xb02f08,emissiveIntensity:.7,roughness:.6}));CYL(g,.08,1.1,0,.15,0,MET(0xcfd3d6,.35));BX(g,0,.75,0,.28,.1,.28,MET(0x9aa0a6));[[0,1.0,.0,.16],[.12,1.25,.04,.2],[-.08,1.55,-.02,.24]].forEach((p,i)=>{const s=E(g,p[3],p[3],p[3],p[0],p[1],p[2],new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5-.12*i,roughness:1}));s.userData.puff=i});return g},
   waves(){const g=G();BX(g,0,-.1,0,1.9,.7,1.0,WAT(0x2f7fc4,.5));for(let i=0;i<4;i++)E(g,.25,.1,.5,-.7+i*.47,.28,0,WAT(0x9fd2f0,.75));CYL(g,.28,.22,0,.38,0,0xc7302a);CYL(g,.285,.07,0,.38,0,0xf0f0f0);CYL(g,.03,.7,0,.85,0,MET(0x7d848a));E(g,.06,.06,.06,0,1.22,0,0xffd34d);E(g,.12,.05,.12,0,.2,0,0x444a50);return g}
  };

  const STYLE={};const SM={wind:.62,hydro:.8,tidal:.85,waves:.9,geo:.85,biogas:.9};const build=k=>{STY='plain';const m=MK[k]();m.userData.sm=SM[k]||1;return m};
  const padCols=[0x5fbf5a,0x8a8f98];
  const PADS=P?[V(-1.7,-1.0,.6),V(1.7,-1.0,.6)]:[V(-3.4,-1.3,.7),V(3.4,-1.3,.7)];
  const PR=P?1.45:2.2;
  const fl=new T.Mesh(new T.CylinderGeometry(P?3.8:8,P?3.9:8.1,.15,60),w.gloss(0xd4e4d2));fl.position.set(0,P?-3.4:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,48),new T.MeshStandardMaterial({color:padCols[i],roughness:.8}));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.06,10,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.0,1.2):V(0,1.0,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?.85:1.35;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The energy models are simple OSH 3D drawings, not exact machines. Facts checked against NCERT Class 10 Science, the Ministry of New and Renewable Energy and Britannica.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:13.5,FY=P?-.2:-.1,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Source '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Renewable or non-renewable?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model&&model.userData.spin)model.userData.spin.rotation.x+=dt*2.2;if(model)model.traverse(o=>{if(o.userData&&o.userData.puff!=null)o.position.y+=Math.sin(t*2+o.userData.puff)*.002});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that pad. Ask: will nature make more of it within our lifetime? Try again.':'Not that pad. Ask: is it replaced by nature quickly, or does it take millions of years?','bad');
    if(chal&&errs>=3)api.nope('Renewable: tidal, geothermal, waves (nature refills them). Non-renewable: diesel and kerosene (fossil fuels, millions of years).');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.85+(n%3)*.85,-.6+((n/3)|0)*.6]:[-1.4+(n%4)*.93,-.5+((n/4)|0)*.8];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.27:.36);m.position.copy(new T.Vector3(off[0],.32,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+' is '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Renewable: solar, wind, hydro, biogas. Non-renewable: coal, petrol, natural gas, uranium.','ok')}}else setPart()};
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
id:'c10_energysrc',code:'10-P10',title:"Sources of energy: renewable or not?",grade:10,subject:'Physics',emoji:'☀️',
hook:{title:"Coal took millions of years to form. The Sun shines every day. Which will last?",text:"Some energy sources run out. Others are renewed by nature. Sort them."},
prior:"You know that we use fuels, electricity and sunlight.",
guess:{q:"Which of these will NOT run out in human history?",options:["Coal", "Petrol", "Sunlight", "Natural gas"],answer:2,hint:"It is renewed every day.",after:"Sort the sources."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:["<span class=\"word\">Renewable</span> sources are replaced by nature: solar, wind, hydro, tidal, geothermal, biogas.", "<span class=\"word\">Non-renewable</span> sources are limited: coal, petroleum, natural gas (fossil fuels) and uranium.", "Burning fossil fuels releases CO₂, causing global warming and air pollution.", "India aims to raise solar and wind power. Saving energy at home also helps."],
check:[{q:"Which is a fossil fuel?",options:["Wind", "Coal", "Sunlight", "Tide"],answer:1,why:"Coal formed from ancient plants.",hint:"Black rock."},
 {q:"Biogas is made from…",options:["Coal", "Animal and plant waste", "Uranium", "Sunlight"],answer:1,why:"Bacteria break waste down to give methane.",hint:"Gobar gas."},
 {q:"A disadvantage of fossil fuels is that they…",options:["Never run out", "Cause pollution and will run out", "Are free", "Are renewable"],answer:1,why:"Limited and polluting.",hint:"CO₂."}],
challenge:{text:"Sort <b>five more energy sources</b>.",win:"Tidal, geothermal and waves are renewable. Diesel and kerosene are not."},
real:["Rooftop solar panels cut electricity bills.", "Wind farms stand along the coasts of Tamil Nadu and Gujarat.", "Gobar gas plants give cooking fuel in villages."],
words:{"Renewable": "Replaced by nature quickly.", "Non-renewable": "Limited, takes millions of years to form.", "Fossil fuel": "Coal, oil and gas from ancient living things.", "Biogas": "Methane made from waste."}
});
})();
