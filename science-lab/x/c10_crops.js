(function(){
const CATS=[["kha","Kharif (monsoon)"],["rab","Rabi (winter)"],["zai","Zaid (summer)"]],CI={kha:0,rab:1,zai:2};
const A=[["Rice","kha","Needs heat and lots of water: sown with the monsoon.","rice"],["Maize","kha","A warm rainy-season crop.","maize"],["Cotton","kha","Sown in the rains, harvested in autumn.","cotton"],["Wheat","rab","Sown in cool winter, harvested in spring.","wheat"],["Mustard","rab","Needs cool weather.","mustard"],["Gram (chickpea)","rab","A winter pulse.","gram"],["Watermelon","zai","Grown in the hot dry summer between Rabi and Kharif.","watermelon"],["Cucumber","zai","A summer vegetable.","cucumber"]];
const B=[["Soybean","kha","Sown in June or July.","soybean"],["Barley","rab","A cool-season cereal.","barley"],["Pea","rab","Winter vegetable and pulse.","pea"],["Muskmelon","zai","A summer fruit.","muskmelon"],["Jowar (sorghum)","kha","Sown with the monsoon.","jowar"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["kha", "Kharif (monsoon)"],["rab", "Rabi (winter)"],["zai", "Zaid (summer)"]];
 const A=[["Rice","kha","Needs heat and lots of water: sown with the monsoon."],["Maize","kha","A warm rainy-season crop."],["Cotton","kha","Sown in the rains, harvested in autumn."],["Wheat","rab","Sown in cool winter, harvested in spring."],["Mustard","rab","Needs cool weather."],["Gram (chickpea)","rab","A winter pulse."],["Watermelon","zai","Grown in the hot dry summer between Rabi and Kharif."],["Cucumber","zai","A summer vegetable."]];
 const B=[["Soybean","kha","Sown in June or July."],["Barley","rab","A cool-season cereal."],["Pea","rab","Winter vegetable and pulse."],["Muskmelon","zai","A summer fruit."],["Jowar (sorghum)","kha","Sown with the monsoon."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Think of the season each crop needs: heavy rain, cool weather, or heat.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D crop floats in the middle. Drag it onto the season pad: Kharif (monsoon), Rabi (winter) or Zaid (summer).'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more crops.':'Which season is it sown in?')+'</b> Drag the crop onto its season, or tap a pad name. Think: heavy rain, cool weather or summer heat?</p>';
 sc.say('Loading the 3D crops…');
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
  const MK={
   rice(){const g=G();BX(g,0,-.55,0,1.8,.3,1.1,MAT(0x6b4f35,.95));BX(g,0,-.38,0,1.78,.06,1.08,GLS(0x7fa8c0,.55));for(let i=0;i<22;i++){const x=-.7+(i%8)*.2,z=-.3+((i/8)|0)*.3,lean=.12+(i%3)*.05;blade(g,x,z,.9,lean);if(i%2===0){TUBE(g,[[x+lean*.9,.4,z],[x+lean*1.5,.55,z],[x+lean*2.0,.45,z]],.02,MAT(0xd8b84a,.7));for(let k=0;k<5;k++)E(g,.02,.045,.02,x+lean*(1.4+.1*k),.52-.03*k,z,MAT(0xe2c35a,.6))}}return g},
   maize(){const g=G();SOIL(g,1.4,1.0);TC(g,.045,.03,1.5,0,.25,0,MAT(0x7aa84a,.8));for(let i=0;i<5;i++)leaf(g,0,-.2+i*.28,0,.5,i*1.3,(i%2?.5:-.35));const c=G();c.position.set(.08,.3,0);c.rotation.z=-.25;g.add(c);E(c,.1,.3,.1,0,0,0,MAT(0xdcc060,.6));E(c,.12,.28,.08,0,-.02,.05,MAT(0x8fb35a,.8));for(let i=0;i<8;i++)E(c,.01,.12,.01,.0+(i-4)*.01,.3,0,MAT(0xb89a58,.9));return g},
   cotton(){const g=G();SOIL(g,1.4,1.0);TC(g,.04,.025,1.2,0,.1,0,MAT(0x6a7a3a,.85));for(let i=0;i<6;i++){const a=i*1.05,y=.05+i*.14,x=Math.cos(a)*.3,z=Math.sin(a)*.3;TUBE(g,[[0,y-.05,0],[x*.6,y+.03,z*.6],[x,y,z]],.01,MAT(0x6a7a3a,.85));leaf(g,x*.6,y+.04,z*.6,.18,a,.2);for(let k=0;k<4;k++)E(g,.075,.075,.075,x+Math.cos(k*1.6)*.045,y-.02+(k%2)*.03,z+Math.sin(k*1.6)*.045,MAT(0xf6f3ec,.98));E(g,.07,.05,.07,x,y-.08,z,MAT(0x5a4a2a,.9))}return g},
   wheat(){const g=G();SOIL(g,1.4,1.0);for(let i=0;i<16;i++){const x=-.6+(i%8)*.17,z=-.2+((i/8)|0)*.3,lean=((i%5)-2)*.025;blade(g,x,z,1.1,lean,0xc9aa50);for(let k=0;k<9;k++){E(g,.028,.07,.024,x+lean+(k%2?.025:-.025),.62+k*.065,z,MAT(0xd9b45a,.65));BX(g,x+lean+(k%2?.04:-.04),.7+k*.065,z,.004,.18,.004,MAT(0xcfae60,.7),0,0,(k%2?-.3:.3))}}return g},
   mustard(){const g=G();SOIL(g,1.4,1.0);for(let i=0;i<7;i++){const x=-.5+i*.17,z=-.1+(i%3)*.15,lean=(i%3-1)*.05;blade(g,x,z,1.0,lean,0x6a9a42);for(let k=0;k<12;k++){const a=k*2.4;E(g,.035,.025,.035,x+lean+Math.cos(a)*.07,.45+k*.04,z+Math.sin(a)*.07,MAT(0xf2c81c,.6))}leaf(g,x,.0,z,.22,i,.5)}return g},
   gram(){const g=G();SOIL(g,1.4,1.0);for(let b=0;b<3;b++){const x=-.4+b*.4;blade(g,x,0,.9,(b-1)*.06,0x5f8a3a);for(let i=0;i<5;i++){leaf(g,x+(b-1)*.03,-.1+i*.17,0,.14,i*1.1,.4);E(g,.08,.035,.03,x+.05*(i%2?1:-1),-.05+i*.17,.05,MAT(0xa8b05a,.7))}}return g},
   watermelon(){const g=G();SOIL(g,1.7,1.1);TUBE(g,[[-.8,-.35,.2],[-.4,-.3,.3],[0,-.35,.1],[.5,-.3,.2]],.02,MAT(0x4f7a32,.85));leaf(g,-.5,-.3,.35,.22,.6,.1);leaf(g,.3,-.3,.3,.22,2,.1);const m=E(g,.42,.34,.34,-.2,-.2,0,MAT(0x2f7a3a,.5));for(let i=0;i<6;i++)E(g,.02,.34,.35,-.2-.3+i*.12,-.2,0,MAT(0x1f5a2a,.55));const h=new T.Mesh(new T.SphereGeometry(.33,24,14,0,Math.PI),MAT(0xd8404a,.55));h.scale.set(1.2,1,1);h.position.set(.55,-.22,.25);h.rotation.y=Math.PI/2;g.add(h);E(g,.4,.33,.01,.55,-.22,.25,MAT(0xd8404a,.55));for(let i=0;i<7;i++)E(g,.02,.03,.01,.4+(i%4)*.1,-.22+(i>>2)*.1-.04,.26,MAT(0x1b1b1b,.4));return g},
   cucumber(){const g=G();SOIL(g,1.5,1.0);TUBE(g,[[-.7,-.35,0],[-.3,-.3,.1],[.2,-.35,-.05],[.7,-.3,.05]],.02,MAT(0x4f7a32,.85));leaf(g,-.4,-.28,.12,.25,.4,.1);leaf(g,.3,-.3,.1,.25,2.2,.1);[[-.1,-.32,.25,.15],[.3,-.3,.3,-.2]].forEach(p=>{const c=new T.Mesh(new T.CapsuleGeometry(.075,.4,6,12),MAT(0x3f7a2a,.55));c.rotation.z=Math.PI/2+p[3];c.position.set(p[0],p[1],p[2]);g.add(c)});E(g,.05,.05,.05,.65,-.28,.15,MAT(0xf2d23a,.6));return g},
   soybean(){const g=G();SOIL(g,1.4,1.0);for(let b=0;b<2;b++){const x=-.2+b*.4;blade(g,x,0,.8,(b-.5)*.1,0x5f8a3a);for(let i=0;i<4;i++){leaf(g,x,-.05+i*.18,0,.2,i*1.2+b,.5);for(let k=0;k<3;k++)E(g,.05,.1,.045,x+.07*(k-1),.0+i*.18,.07,MAT(0x8a9a4a,.7),0,0,(k-1)*.3)}}return g},
   barley(){const g=G();SOIL(g,1.4,1.0);for(let i=0;i<14;i++){const x=-.55+(i%7)*.18,z=-.15+((i/7)|0)*.3;blade(g,x,z,1.0,0,0xc9b05a);for(let k=0;k<7;k++){E(g,.022,.08,.02,x+(k%2?.02:-.02),.58+k*.055,z,MAT(0xdcc070,.65));BX(g,x+.0,.8+k*.04,z,.003,.35,.003,MAT(0xd0b868,.7),0,0,(k%2?-.12:.12))}}return g},
   pea(){const g=G();SOIL(g,1.4,1.0);blade(g,-.1,0,.8,.08,0x5f8a3a);leaf(g,-.1,.1,0,.2,.5,.4);leaf(g,-.05,.35,0,.2,2.6,.4);const p=new T.Mesh(new T.CapsuleGeometry(.1,.7,6,12),MAT(0x6aa042,.55));p.rotation.z=Math.PI/2-.1;p.position.set(.4,-.05,.15);g.add(p);const q=new T.Mesh(new T.CapsuleGeometry(.1,.7,6,12),MAT(0x7fb04a,.5));q.rotation.z=Math.PI/2+.1;q.scale.set(1,1,.4);q.position.set(.35,-.3,.25);g.add(q);for(let i=0;i<6;i++)E(g,.07,.07,.07,.12+i*.11,-.3,.27,MAT(0x7fbf4a,.5));return g},
   muskmelon(){const g=G();SOIL(g,1.5,1.0);TUBE(g,[[-.7,-.35,0],[-.3,-.3,.2],[.4,-.35,.1]],.02,MAT(0x4f7a32,.85));leaf(g,-.5,-.3,.2,.25,.5,.1);E(g,.4,.36,.36,.0,-.18,.1,MAT(0xd9b56a,.85));for(let i=0;i<16;i++){const a=i*.39;E(g,.012,.34,.012,Math.cos(a)*.38,-.18,.1+Math.sin(a)*.34,MAT(0xb89a58,.9))}return g},
   jowar(){const g=G();SOIL(g,1.4,1.0);for(let i=0;i<4;i++){const x=-.4+i*.27;TC(g,.03,.02,1.5,x,.2,0,MAT(0x8aaa4a,.85));leaf(g,x,-.2,0,.5,i,.6);leaf(g,x,.1,0,.45,i+2,-.5);E(g,.09,.16,.09,x,1.02,0,MAT(0xb85a3a,.7));for(let k=0;k<14;k++){const a=k*2.4;E(g,.022,.022,.022,x+Math.cos(a)*.07,.95+(k%5)*.07,Math.sin(a)*.07,MAT(0xc86a3a,.6))}}return g}
  };



  const STYLE={};const SM={rice:1.1,maize:1.0,cotton:1.1,wheat:1.0,mustard:1.1,gram:1.15,watermelon:1.4,cucumber:1.7,soybean:1.3,barley:1.0,pea:1.7,muskmelon:1.6,jowar:.9};const build=k=>{STY='plain';const m=MK[k]();m.userData.sm=SM[k]||1;return m};
  const padCols=[0x4f9ad6,0xd9b84a,0xe07a3a];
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
  cr.textContent='The crop pictures are simple OSH 3D drawings. Seasons checked against NCERT and the Ministry of Agriculture crop calendar (Kharif: June to October, Rabi: October to March, Zaid: March to June).';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?15:14.5,FY=P?-.2:-.1,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS*model.userData.sm);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Crop '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which season?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{if(model)model.traverse(o=>{const u=o.userData;if(u&&u.rise!=null){const k=(t*.3+u.rise)%1;o.position.y=u.by+k*u.rh;o.scale.setScalar(.6+k*1.1);o.material.opacity=u.op*(1-k)}});halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that season. Does the crop need heavy rain, cool weather or summer heat? Try again.':'Not that season. Think of the weather the crop needs.','bad');
    if(chal&&errs>=3)api.nope('Kharif: soybean, jowar. Rabi: barley, pea. Zaid: muskmelon.');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=P?[-.38+(n%2)*.76,-.35+((n/2)|0)*.6]:[-.9+(n%3)*.9,-.45+((n/3)|0)*.8];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.2:.3);m.position.copy(new T.Vector3(off[0],.32,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+': '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Kharif: rice, maize, cotton. Rabi: wheat, mustard, gram. Zaid: watermelon, cucumber.','ok')}}else setPart()};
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
id:'c10_crops',code:'10-E2',title:"Food production: crops of the three seasons",grade:10,subject:'Environment',emoji:'🌾',
hook:{title:"Why is wheat sown in winter and rice in the rains?",text:"Indian farmers grow crops by season. Each needs its own temperature and water. Sort the crops."},
prior:"You know that crops are grown by farmers and that rain matters.",
guess:{q:"Rice needs plenty of water. It is sown at the start of the…",options:["Winter", "Monsoon", "Summer only", "Autumn only"],answer:1,hint:"It is a rainy-season crop.",after:"Sort the crops."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
why:["<span class=\"word\">Kharif</span> crops (June to October): rice, maize, cotton, soybean. They need warmth and monsoon water.", "<span class=\"word\">Rabi</span> crops (October to March): wheat, mustard, gram, pea. They need cool weather to grow.", "<span class=\"word\">Zaid</span> crops (March to June): watermelon, cucumber, muskmelon. They grow in the short hot summer.", "Good farming also uses crop rotation, manure and fertilisers, irrigation, and improved seeds to raise food production."],
check:[{q:"Wheat is a…",options:["Kharif crop", "Rabi crop", "Zaid crop", "Not a crop"],answer:1,why:"It grows in the cool season.",hint:"Winter."},
 {q:"Kharif crops are sown with the…",options:["Winter cold", "Monsoon", "Summer heat", "Spring"],answer:1,why:"They depend on the rains.",hint:"Rain."},
 {q:"Which is a summer (Zaid) crop?",options:["Rice", "Wheat", "Watermelon", "Mustard"],answer:2,why:"It grows in the hot dry months.",hint:"Fruit."}],
challenge:{text:"Sort <b>five more crops</b> by their season.",win:"Soybean and jowar: Kharif. Barley and pea: Rabi. Muskmelon: Zaid."},
real:["Farmers follow the monsoon forecast to decide when to sow.", "Pulses in rotation put nitrogen back in the soil.", "Government MSP (minimum support price) covers Kharif and Rabi crops."],
words:{"Kharif": "Crops sown with the monsoon.", "Rabi": "Crops sown in winter.", "Zaid": "Crops grown in summer.", "Crop rotation": "Growing different crops one after another on a field."}
});
})();
