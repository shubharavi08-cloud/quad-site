(function(){
const A=[["Cell wall","pla","A tough wall of cellulose outside the membrane. Plants only.","wall"],["Chloroplast","pla","Contains chlorophyll for photosynthesis. Plants only.","chloro"],["Large central vacuole","pla","A big sap-filled vacuole keeps plant cells firm.","vacuole"],["Nucleus","bot","Controls the cell and holds the genes. In both.","nucleus"],["Mitochondria","bot","Release energy by respiration, in both.","mito"],["Cell membrane","bot","Controls what enters and leaves, in both.","membrane"],["Cytoplasm","bot","The jelly where reactions happen, in both.","cyto"],["Centrioles","ani","Found in animal cells, helping them divide. Higher plants lack them.","centri"]];
const B=[["Ribosomes","bot","Make proteins in all cells.","ribo"],["Golgi apparatus","bot","Packs and sends out proteins and other materials, in both.","golgi"],["Starch grains","pla","Plants store food as starch.","starch"],["Glycogen granules","ani","Animals store food as glycogen.","glyco"],["Endoplasmic reticulum","bot","A network of membranes in both.","er"]];
const CATS=[["ani","Animal cell only"],["pla","Plant cell only"],["bot","Both"]],CI={ani:0,pla:1,bot:2};
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["ani", "Animal cell only"],["pla", "Plant cell only"],["bot", "Both"]];
 const A=[["Cell wall","pla","A tough wall of cellulose outside the membrane. Plants only."],["Chloroplast","pla","Contains chlorophyll for photosynthesis. Plants only."],["Large central vacuole","pla","A big sap-filled vacuole keeps plant cells firm."],["Nucleus","bot","Controls the cell and holds the genes."],["Mitochondria","bot","Release energy by respiration, in both."],["Cell membrane","bot","Controls what enters and leaves, in both."],["Cytoplasm","bot","The jelly where reactions happen, in both."],["Centrioles","ani","Found in animal cells, helping them divide. Higher plants lack them."]];
 const B=[["Ribosomes","bot","Make proteins in all cells."],["Lysosomes","ani","Bags of digestive enzymes, typical of animal cells."],["Starch grains","pla","Plants store food as starch."],["Glycogen granules","ani","Animals store food as glycogen."],["Endoplasmic reticulum","bot","A network of membranes in both."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Think: plants make their own food and need a strong wall. Animals do not.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'Two 3D cells, an animal cell and a plant cell. Drag each cell part to the animal cell, the plant cell, or the Both ring.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Sort five more parts.':'Build both cells.')+'</b> Drag each part into the <b>animal cell</b>, the <b>plant cell</b>, or the <b>Both</b> ring. You can also tap the buttons under the cells. Turn the view by dragging empty space.</p>';
 sc.say('Loading the 3D cells…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f1f0ff 55%,#ddd9f7 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const add=(par,g,m,x,y,z,sx,sy,sz)=>{const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(sx!=null)o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);par.add(o);return o};
  const SP=(r,a,b)=>new T.SphereGeometry(r,a||24,b||18),CY=(r,h,s)=>new T.CylinderGeometry(r,r,h,s||20);
  const gl=(c,o,x)=>w.glass(c,o,Object.assign({side:T.DoubleSide,roughness:.4},x||{})),gs=(c,x)=>w.gloss(c,Object.assign({roughness:.4,clearcoat:.5},x||{}));
  /* organelle models, about 0.5 units across */
  const MK={
   nucleus(){const g=G();add(g,SP(.5),gl(0x8a6cf0,.9));add(g,SP(.17),gs(0x4b2fb5),.13,.08,.2);for(let i=0;i<12;i++){const a=i*2.4,b=Math.acos(1-2*(i+.5)/12);add(g,SP(.05,8,6),gs(0xf0e9ff),.5*Math.sin(b)*Math.cos(a),.5*Math.cos(b),.5*Math.sin(b)*Math.sin(a))}return g},
   mito(){const g=G();add(g,SP(.5,26,18),gl(0xff9a4a,.88),0,0,0,1.5,.8,.8);for(let i=-2;i<=2;i++)add(g,CY(.27,.03,14),gs(0xc9531a),i*.22,0,0,1,1,1).rotation.z=Math.PI/2;return g},
   chloro(){const g=G();add(g,SP(.5,26,18),gl(0x3fbf5a,.85),0,0,0,1.5,.6,1);[[-.3,.0],[.25,.1],[0,-.2]].forEach(p=>{for(let k=0;k<3;k++)add(g,CY(.13,.04,12),gs(0x1f8a3a),p[0],-.08+k*.07,p[1])});return g},
   vacuole(){const g=G();add(g,SP(.5,32,22),gl(0x9fd8ff,.5),0,0,0,1,1,1);add(g,SP(.3,16,12),gl(0xd8f1ff,.35),-.1,.1,.1);return g},
   wall(){const g=G();add(g,new T.BoxGeometry(.95,.95,.14),gs(0x9ccf6a),0,0,0);for(let i=-2;i<=2;i++){add(g,CY(.025,.95,8),gs(0x5b8a2f),i*.17,0,.08);const q=add(g,CY(.025,.95,8),gs(0x5b8a2f),0,i*.17,.1);q.rotation.z=Math.PI/2}return g},
   membrane(){const g=G();const m=new T.Mesh(new T.SphereGeometry(.55,30,20,0,Math.PI*1.2,0,Math.PI*.75),gl(0xff9ec0,.85));m.rotation.set(.3,-.5,0);g.add(m);for(let i=0;i<14;i++){const a=i/14*Math.PI*1.2-.5,b=.2+(i%4)*.18;add(g,SP(.045,8,6),gs(0xff5c93),.57*Math.sin(b)*Math.cos(a),.57*Math.cos(b)-.05,.57*Math.sin(b)*Math.sin(a))}return g},
   cyto(){const g=G();add(g,SP(.5,24,18),gl(0xc7b8ff,.5));for(let i=0;i<9;i++){const a=i*2.1,r=.22+.1*(i%3);add(g,SP(.06,8,6),gs(0xffffff),r*Math.cos(a),(i%3-1)*.15,r*Math.sin(a))}return g},
   centri(){const g=G();const a=add(g,CY(.1,.5,16),gs(0xffd34d),0,0,.15);a.rotation.z=Math.PI/2;const b=add(g,CY(.1,.5,16),gs(0xffb020),0,0,-.15);b.rotation.x=Math.PI/2;for(let i=-1;i<=1;i++){const r=new T.Mesh(new T.TorusGeometry(.105,.018,6,14),gs(0xc98a00));r.position.set(i*.16,0,.15);r.rotation.y=Math.PI/2;g.add(r)}return g},
   ribo(){const g=G();[[0,0,0],[.12,.05,.1],[-.14,.02,.12],[.05,-.1,-.12],[-.1,.12,-.1],[.18,-.06,-.05]].forEach(p=>{add(g,SP(.075,10,8),gs(0x3a4fb0),p[0],p[1],p[2]);add(g,SP(.045,8,6),gs(0x6f86e8),p[0]+.06,p[1]+.05,p[2])});return g},
   golgi(){const g=G();for(let i=0;i<5;i++)add(g,SP(.5,20,10),gl(0xe27ad1,.9),0,-.22+i*.11,0,.75-Math.abs(i-2)*.08,.1,.5);return g},
   starch(){const g=G();[[0,0,0,.17],[.22,.05,.1,.12],[-.18,-.02,.12,.13]].forEach(p=>{add(g,SP(p[3],16,12),gs(0xfff4d6),p[0],p[1],p[2]);add(g,SP(p[3]*.62,12,8),gs(0xe8d9ae),p[0],p[1],p[2])});return g},
   glyco(){const g=G();for(let i=0;i<10;i++){const a=i*2.4,r=.16+.07*(i%3);add(g,SP(.055,8,6),gs(0xff7aa0),r*Math.cos(a),(i%4-1.5)*.08,r*Math.sin(a))}return g},
   er(){const g=G();for(let i=0;i<4;i++)add(g,new T.BoxGeometry(.8,.04,.34),gl(0x8fd0c0,.9),0,-.18+i*.12,0);for(let i=0;i<3;i++)add(g,CY(.03,.6,8),gs(0x5fb0a0),(i-1)*.3,0,0);return g}
  };
  /* scene: two cells, a Both ring, a floor */
  const wm_=(c)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.45,depthWrite:false});
  const ringW=(r,rot,m,par)=>{const t=new T.Mesh(new T.TorusGeometry(r,.012,6,64),m);t.rotation.set(rot[0],rot[1],rot[2]);par.add(t)};
  const sphW=(r,m,par)=>{for(let i=0;i<4;i++)ringW(r,[0,i*Math.PI/4,0],m,par);ringW(r,[Math.PI/2,0,0],m,par);ringW(r*.87,[Math.PI/2,0,0],m,par);};
  const boxW=(x,y,z,m,par)=>{const E=.012;for(const a of[-1,1])for(const b of[-1,1]){add(par,new T.BoxGeometry(x,E*2,E*2),m,0,a*y/2,b*z/2);add(par,new T.BoxGeometry(E*2,y,E*2),m,a*x/2,0,b*z/2);add(par,new T.BoxGeometry(E*2,E*2,z),m,a*x/2,b*y/2,0)}};
  const AC=P?V(0,2.55,0):V(-2.8,.5,0),PC=P?V(0,-.55,0):V(2.8,.5,0),BR=P?V(0,1.05,1.3):V(0,-1.45,.9);
  const fl=add(pivot,new T.CylinderGeometry(P?3.3:5.6,P?3.4:5.7,.15,56),w.gloss(0xcfc8f5));fl.position.set(0,P?-3.1:-2.2,0);
  const aG=G();aG.position.copy(AC);pivot.add(aG);const pG=G();pG.position.copy(PC);pivot.add(pG);
  const shells=[];
  /* animal cell */
  const aWM=wm_(0xb09cf5);sphW(1.5,aWM,aG);
  const aMem=add(aG,SP(1.5,48,32),gl(0xffa8c8,0,{depthWrite:false}));aMem.renderOrder=1;
  const aCy=add(aG,SP(1.42,40,28),gl(0xd8c8ff,0,{depthWrite:false}));
  /* plant cell */
  const PW=3.0,PH=2.3,PD=2.3;
  const pWM=wm_(0x6fb03a);boxW(PW,PH,PD,pWM,pG);
  const pMem=add(pG,new T.BoxGeometry(PW-.12,PH-.12,PD-.12),gl(0xffa8c8,0,{depthWrite:false}));pMem.renderOrder=1;
  const pCy=add(pG,new T.BoxGeometry(PW-.2,PH-.2,PD-.2),gl(0xd8e8c0,0,{depthWrite:false}));
  const pWall=G();pG.add(pWall);const wm=gs(0x6fb03a);
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>{add(pWall,CY(.06,PW+.12,10),wm,0,s[0]*(PH/2+.03),s[1]*(PD/2+.03)).rotation.z=Math.PI/2;add(pWall,CY(.06,PH+.12,10),wm,s[0]*(PW/2+.03),0,s[1]*(PD/2+.03));add(pWall,CY(.06,PD+.12,10),wm,s[0]*(PW/2+.03),s[1]*(PH/2+.03),0).rotation.x=Math.PI/2});
  const pWallGlass=add(pWall,new T.BoxGeometry(PW+.1,PH+.1,PD+.1),gl(0x9ccf6a,0,{depthWrite:false}));pWall.scale.setScalar(.001);
  /* slots */
  const S={
   a:{nucleus:[[-.25,.25,0,.85]],mito:[[.75,-.5,.35,.55,.6],[-.7,-.7,-.2,.5,.2],[.5,.7,-.5,.5,-.4]],er:[[-.55,.0,-.45,.55]],golgi:[[.6,.2,.5,.6]],centri:[[.15,-.15,.9,.6]],ribo:[[.85,.1,-.5,.5],[-.95,-.3,.4,.5],[0,-.95,.0,.5],[-.35,.85,.45,.5]],glyco:[[-.95,.3,-.2,.6],[.1,.98,-.1,.6],[.95,.45,.1,.6]]},
   p:{vacuole:[[.15,0,0,1.9,1.3,1.3]],nucleus:[[-1.0,.5,.3,.7]],chloro:[[-1.0,-.6,.55,.5],[.2,.85,.55,.5],[1.05,.55,.5,.5],[.95,-.6,.3,.5],[-.25,-.85,.5,.5]],mito:[[-.6,.82,-.5,.42,.3],[1.0,-.05,-.65,.42,-.3],[-.2,-.78,-.6,.42,.2]],er:[[-1.0,-.1,-.65,.5]],golgi:[[.6,.85,-.45,.5]],ribo:[[.5,-.55,.9,.42],[-.5,.5,.92,.42],[1.1,.75,-.2,.42]],starch:[[1.05,-.78,.75,.5],[-.45,-.5,.88,.45]]}};
  const inst={};  /* kind -> [{g,s,cell}] */
  const mkInst=(cellKey,par)=>{const o=S[cellKey];for(const k in o)for(const sl of o[k]){const g=MK[k]();g.position.set(sl[0],sl[1],sl[2]);const sx=sl[3],sy=sl.length>5?sl[4]:sl[3],sz=sl.length>5?sl[5]:sl[3];g.userData.t=[sx,sy,sz];if(k==='mito'||k==='er')g.rotation.z=sl[4]||0;g.scale.setScalar(.001);par.add(g);(inst[k]=inst[k]||[]).push({g,cell:cellKey})}};
  mkInst('a',aG);mkInst('p',pG);
  /* part on stage */
  const rest=P?V(0,-1.55,1.5):V(0,.55,1.7);
  const part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(.9,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(.8,.02,8,48),new T.MeshBasicMaterial({color:0xff9a3c,transparent:true,opacity:.9,depthWrite:false}));part.add(halo);
  let model=null;const PS=P?1.35:1.5;
  /* zone ring */
  const ring=add(pivot,new T.TorusGeometry(P?.62:.95,.07,12,48),new T.MeshBasicMaterial({color:0xffb347,transparent:true,opacity:.8}));ring.position.copy(BR);ring.rotation.x=P?0:Math.PI/2;
  const ringFill=add(pivot,new T.CylinderGeometry(P?.6:.93,P?.6:.93,.01,40),new T.MeshBasicMaterial({color:0xffe1a8,transparent:true,opacity:.25,side:T.DoubleSide,depthWrite:false}));ringFill.position.copy(BR);ringFill.rotation.x=P?Math.PI/2:0;
  const ZW=[AC,PC,BR];
  const calls=[w.callout('Animal cell',AC.clone().add(V(0,P?1.5:1.55,0)),-1),w.callout('Plant cell',PC.clone().add(P?V(1.5,-.2,0):V(0,1.3,0)),1),w.callout('Both',BR.clone(),-1)];
  calls.forEach((c,i)=>{c.e.className='d3lab';});
  const pc=w.callout('',V(0,0,0),P?-1:1);pc.e.className='d3lab';
  /* tap buttons */
  calls.forEach((c,i)=>{c.e.style.pointerEvents='auto';c.e.style.cursor='pointer';c.e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)})});
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>{try{FULL()}catch(e){}};
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #e3d8ff;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='The cells and their parts are simple 3D drawings made by OSH, not real microscope pictures. Real cells are 10 to 100 micrometres wide and their parts are not neatly spaced like this. Parts checked against standard textbooks: Lumen Learning (Boundless Biology), NPTEL, NCERT-based notes.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const SHIFT=0,FD=P?15.5:11.5,FY=P?.9:.75,FULL=()=>w.focus(V(0,FY,0),FD);
  w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  let cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=MK[ITEMS[cur][3]]();model.scale.setScalar(PS);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);pc.e.textContent=ITEMS[cur][0];pc.v=null;sc.say((chal?'':'Part '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which cell is it in?')};
  const zs=i=>w.toScreen(w.local(ZW[i]));
  w.loops.push((dt,t)=>{
   halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;
   if(model&&!dragging){model.rotation.y=t*.8}
   const gl2=.15+.15*Math.sin(t*4);ring.material.opacity=.6+.3*Math.sin(t*3)+(hov===2?.3:0);ringFill.material.opacity=.2+(hov===2?.35:0);
   aWM.opacity=hov===0?.95:.4;pWM.opacity=hov===1?.95:.5;
   if(!done&&!busy)part.position.y+=0;
   if(model&&!done){const q=w.toScreen(part.position);pc.e.style.display='';pc.v=pivot.worldToLocal(part.position.clone()).add(V(0,.95,0))}else pc.e.style.display='none';
   if(pc.v&&pc.v.isVector3){}});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-3+Math.random()*6,Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const pop=(o,ms)=>{const t=o.g.userData.t;return w.tween(k=>{const e=k<1?1-Math.pow(1-k,3)*Math.cos(k*9)*.0:1;const s=k<.7?k/.7*1.2:1.2-(k-.7)/.3*.2;o.g.scale.set(t[0]*s,t[1]*s,t[2]*s)},ms||500)};
  const fade=(m,to,ms)=>{const a=m.opacity;return w.tween(k=>{m.opacity=a+(to-a)*k},ms||500)};
  const placeInCell=async(kind,ci)=>{const cells=ci===2?['a','p']:[ci===0?'a':'p'];
   const list=(inst[kind]||[]).filter(o=>cells.includes(o.cell));
   if(kind==='membrane'){await Promise.all(cells.map(c=>fade(c==='a'?aMem.material:pMem.material,.28,600)))}
   else if(kind==='cyto'){await Promise.all(cells.map(c=>fade(c==='a'?aCy.material:pCy.material,.3,600)))}
   else if(kind==='wall'){pWall.scale.setScalar(1);await fade(pWallGlass.material,.22,600)}
   else{const ps=list.map((o,i)=>w.wait(i*120).then(()=>pop(o,520)));await Promise.all(ps)}
   cells.forEach(c=>w.burst(w.local(c==='a'?AC:PC),c==='a'?0xff8fc7:0x8fd36a,10,{s:.04,v:.6,up:.3,g:-.2,life:1.0}))};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;
   const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    const tip=right===1?'This part is only in the plant cell.':right===0?'This part is only in the animal cell.':'Both cells have this part.';
    sc.say(chal?'Not that one. Think about what each cell needs. Try again.':'Not that one. '+it[0]+' – '+(errs%2?'think: plants make their own food and need a strong wall. Animals do not.':'try again, look at what it does.'),'bad');
    if(chal&&errs>=3){api.nope('Parts only in plants: cell wall, chloroplast, large central vacuole, starch. Parts only in animals: centrioles, glycogen. The rest are in both.')}
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const tgt=w.local(ZW[zone]);const wp=w.local(ZW[zone]);const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,wp,k);part.scale.setScalar(1-.6*k)},380);
   part.scale.setScalar(.01);L.snd.pop&&L.snd.pop();
   await placeInCell(it[3],zone);
   sc.say(it[0]+': '+it[2],'ok');await w.wait(700);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();if(model){part.remove(model);model=null}celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('Both cells are built! Plant only: wall, chloroplasts, large vacuole. Animal only: centrioles. Both: nucleus, mitochondria, membrane, cytoplasm.','ok')}}
   else{setPart()}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  w.onGrab=()=>{if(done||busy)return false;dragging=true;L.snd.pop&&L.snd.pop();return true};
  const off=V(0,.0,0);
  w.onMove=ray=>{const p=w.planeHit(ray,part.position);if(p)part.position.copy(p);let bi=-1,bd=1e9;const sp=w.toScreen(part.position);for(let i=0;i<3;i++){const q=zs(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}const th=Math.max(70,Math.min(w.W,w.H)*.24);hov=bd<th?bi:-1};
  const pick=()=>{const sp=w.toScreen(part.position);let bi=-1,bd=1e9;for(let i=0;i<3;i++){const q=zs(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}return{bi,bd}};
  w.onDrop=async()=>{dragging=false;const {bi,bd}=pick();const th=Math.max(70,Math.min(w.W,w.H)*.24);w.last={bi,bd,th,cur};hov=-1;if(bd>th){await back();return}await sc.put(cur,bi)};
  w.pick=pick;w.ballScreen=()=>w.toScreen(part.position);w.anchor=i=>zs(i);w.dbg=()=>({cur,busy,done,errs,last:w.last});w.zoneOf=()=>CI[ITEMS[cur]&&ITEMS[cur][1]];
  stage._w3=w;setPart();ready()}
};
QLab.register({
id:'c10_cell',code:'10-B11',title:"The cell: plant and animal cells",grade:10,subject:'Biology',emoji:'🔬',
hook:{title:"Plants and animals are made of tiny cells. Are the cells alike?",text:"Both have a nucleus and a membrane, but some parts are special. Build a plant cell and an animal cell in 3D."},
prior:"You know that living things are made of cells, too small to see without a microscope.",
guess:{q:"Which part is found in plant cells but NOT in animal cells?",options:["Nucleus","Cell wall","Mitochondria","Cell membrane"],answer:1,hint:"It gives the plant cell a fixed, rectangular shape.",after:"Now build both cells."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,1),'The cell wall is only in plant cells.',900],[S=>S.put(1,1),'Chloroplasts are only in plant cells.',900],[S=>S.put(2,1),'The big vacuole too.',900],[S=>S.put(3,2),'The nucleus is in both.',900]],
why:["All living things are made of <span class=\"word\">cells</span>. Plant and animal cells share a nucleus, cytoplasm, cell membrane, mitochondria and ribosomes.","<b>Only plant cells</b> have a cell wall, chloroplasts and a large central vacuole.","<b>Only animal cells</b> have centrioles and store food as glycogen; plants store starch.","The <b>nucleus</b> is the control centre; <b>mitochondria</b> are the powerhouses; chloroplasts are the food factories."],
check:[{q:"Which part makes food in a plant cell?",options:["Mitochondria","Chloroplast","Nucleus","Vacuole"],answer:1,why:"Chloroplasts do photosynthesis.",hint:"Green."},
 {q:"The control centre of a cell is the…",options:["Ribosome","Nucleus","Membrane","Cell wall"],answer:1,why:"It holds the genes.",hint:"Brain of the cell."},
 {q:"Which is found in BOTH plant and animal cells?",options:["Cell wall","Chloroplast","Mitochondria","Large vacuole"],answer:2,why:"Both release energy by respiration.",hint:"Powerhouse."}],
challenge:{text:"Sort <b>five more cell parts</b>: plant only, animal only or both.",win:"Ribosomes and the Golgi apparatus and ER in both, starch grains plant, glycogen animal."},
real:["A microscope slide of onion peel shows plant cell walls.","Cheek cells show an animal cell without a wall.","Red blood cells have no nucleus when mature."],
words:{"Cell":"The basic unit of life.","Nucleus":"Control centre of the cell.","Chloroplast":"Green part where photosynthesis happens.","Cell wall":"Rigid outer layer of plant cells."}
});
})();
