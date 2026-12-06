(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A lamp that can be dragged near or far from a water plant in a beaker, with bubbles of oxygen'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const bx=P?318:520,by=P?420:340,bw=P?130:170,bh=P?170:190;
 const lx0=P?34:70,lx1=P?202:420,dOf=x=>Math.max(10,Math.round((P?(226-x)/2.4:(bx-bw/2-12-x)/4.2)/5)*5);
 let lampX=chal?lx1-60:lx0+40,co2=false,pts=[],busy=false,count=0;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const rate=d=>Math.round(6000/(d*d)*(co2?1.5:1));
 const bk=sc.vessel({x:bx,y:by,type:'beaker',w:bw,h:bh,level:.85,color:'#d6f0fb',label:co2?'Water + baking soda':'Pond water'});
 const gP=E('g',{},sc.gMain),gB=E('g',{},sc.gMain),gLamp=E('g',{style:'cursor:grab;touch-action:none'},sc.gMain),gI=E('g',{},sc.gMain);
 function plant(){gP.innerHTML='';const base=by-6;[[-24,-.3],[-8,.05],[10,-.1],[26,.25]].forEach(([dx,sl],k)=>{const h=bh*.62-k%2*14;let d=`M${bx+dx} ${base}`;for(let i=1;i<=6;i++)d+=` L${bx+dx+sl*i*14+(i%2?3:-3)} ${base-h/6*i}`;E('path',{d,stroke:'#2f8f3e','stroke-width':4,fill:'none','stroke-linecap':'round'},gP);for(let i=1;i<=6;i++){const x=bx+dx+sl*i*14,y=base-h/6*i;E('ellipse',{cx:x-8,cy:y,rx:9,ry:4,fill:'#4fc25a',transform:`rotate(-25 ${x-8} ${y})`},gP);E('ellipse',{cx:x+8,cy:y-4,rx:9,ry:4,fill:'#3fae4b',transform:`rotate(25 ${x+8} ${y-4})`},gP)}});
  E('rect',{x:bx-bw/2,y:by-bh,width:bw,height:6,fill:'transparent'},gP);sc.gMain.appendChild(gB)}
 function lamp(){gLamp.innerHTML='';const y=P?330:250;
  E('rect',{x:lampX-6,y:y+20,width:12,height:P?60:70,fill:'#7a5a3a'},gLamp);E('rect',{x:lampX-26,y:y+(P?80:90),width:52,height:8,rx:3,fill:'#5b4430'},gLamp);
  E('path',{d:`M${lampX-26} ${y+22} L${lampX-18} ${y-24} L${lampX+18} ${y-24} L${lampX+26} ${y+22}Z`,fill:'#ffb300',stroke:'#7a4b00','stroke-width':3},gLamp);
  const dd=Math.max(0,bx-bw/2-lampX-30);const a=Math.max(.15,Math.min(.8,1-dd/320));E('polygon',{points:`${lampX+26},${y-4} ${bx-bw/2},${by-bh*.8} ${bx-bw/2},${by-bh*.2}`,fill:'#fff3a0',opacity:a*.55},gLamp);
  E('circle',{cx:lampX,cy:y-6,r:14,fill:'#fff6b8',stroke:'#e0a800','stroke-width':3},gLamp);E('rect',{x:lampX-34,y:y-34,width:68,height:140,fill:'transparent'},gLamp);
  T(gLamp,lampX,y+(P?112:122),dOf(lampX)+' cm',{'font-size':15,'font-weight':900,fill:'#8a5a00',class:''})}
 function info(){gI.innerHTML='';const d=dOf(lampX);
  T(gI,bx,P?150:96,'Bubbles per minute: '+rate(d),{'font-size':P?14:17,'font-weight':900,fill:'#237a47',class:''});
  if(!P){const gx0=70,gy0=215,gx1=300,gy1=105;E('rect',{x:gx0-32,y:gy1-26,width:gx1-gx0+52,height:gy0-gy1+58,rx:10,fill:'#fff',stroke:'#e1d7ff','stroke-width':2},gI);E('line',{x1:gx0,y1:gy0,x2:gx1,y2:gy0,stroke:'#1b2a4a','stroke-width':3},gI);E('line',{x1:gx0,y1:gy0,x2:gx0,y2:gy1,stroke:'#1b2a4a','stroke-width':3},gI);
   T(gI,(gx0+gx1)/2,gy0+26,'Lamp distance (cm)',{'font-size':12,'font-weight':800,class:''});T(gI,gx0+40,gy1-10,'Bubbles/min',{'font-size':12,'font-weight':800,class:''});
   const X=d=>gx0+(d-10)/70*(gx1-gx0-10),Y=r=>gy0-Math.min(r,80)/80*(gy0-gy1-10);[10,40,80].forEach(v=>T(gI,X(v),gy0+14,v,{'font-size':10,class:''}));
   const s=pts.slice().sort((a,b)=>a.d-b.d);if(s.length>1)E('polyline',{points:s.map(p=>X(p.d)+','+Y(p.r)).join(' '),fill:'none',stroke:'#2aa5d8','stroke-width':3},gI);s.forEach(p=>E('circle',{cx:X(p.d),cy:Y(p.r),r:5,fill:p.c?'#e5534b':'#2e9d5b'},gI))}
  const c=api.ctrl.querySelector('#cnt');if(c)c.textContent=pts.length?pts.slice().sort((a,b)=>a.d-b.d).map(p=>p.d+' cm: '+p.r).join(' · '):'No counts yet.'}
 let acc=0;function loop(){if(!stage.isConnected)return;const r=rate(dOf(lampX));acc+=r/60/60*16;
  while(acc>=1){acc--;const k=Math.floor(Math.random()*4),x=bx-30+k*20+(Math.random()*8-4),b=E('circle',{cx:x,cy:by-30-Math.random()*60,r:3+Math.random()*2,fill:'#fff',stroke:'#7ac8ee','stroke-width':1.5,opacity:.9},gB);const t0=performance.now();(function f(){const k2=(performance.now()-t0)/1200;if(k2>=1||!b.isConnected){b.remove();return}b.setAttribute('cy',(+b.getAttribute('cy'))-1.4);b.setAttribute('cx',(+b.getAttribute('cx'))+Math.sin(k2*18)*.5);requestAnimationFrame(f)})()}
  requestAnimationFrame(loop)}
 gLamp.addEventListener('pointerdown',ev=>{ev.preventDefault();gLamp.setPointerCapture(ev.pointerId);gLamp.dataset.d=1;gLamp.style.cursor='grabbing'});
 gLamp.addEventListener('pointermove',ev=>{if(!gLamp.dataset.d)return;sc.lamp(sc.pt(ev).x,true)});
 const up=()=>{delete gLamp.dataset.d;gLamp.style.cursor='grab'};gLamp.addEventListener('pointerup',up);gLamp.addEventListener('pointercancel',up);
 sc.lamp=(x,drag)=>{lampX=Math.max(lx0,Math.min(lx1,x));lamp();info()};
 sc.dist=d=>sc.lamp(P?226-d*2.4:bx-bw/2-12-d*4.2);
 sc.count=async()=>{if(busy)return;busy=true;const d=dOf(lampX),r=rate(d);sc.say('Counting bubbles for one minute…');for(let i=0;i<=10;i++){info();gI.querySelector('text')&&(gI.querySelector('text').textContent='Counting… '+Math.round(r*i/10));await sc.sleep(120)}
  pts=pts.filter(p=>!(p.d===d&&p.c===co2));pts.push({d,r,c:co2});busy=false;info();
  if(chal){if(r>=40){api.solved()}else api.nope(`Only ${r} bubbles per minute. You need 40 or more: move the lamp closer${co2?'':' or add baking soda (more CO₂)'}.`)}
  else{const same=pts.filter(p=>p.c===false);if(same.length>=4){api.award('did');api.ready();sc.say('Closer lamp, more light, more bubbles. Photosynthesis speeds up with light.','ok')}else sc.say(r+' bubbles per minute at '+d+' cm. Move the lamp and count again.')}};
 sc.soda=async()=>{if(co2)return;co2=true;bk.bubbles&&bk.bubbles(1200,26,'#fff');L.snd.fizz&&L.snd.fizz();sc.say('Baking soda adds CO₂ to the water. Plants use CO₂ in photosynthesis.');await sc.sleep(400);info()};
 sc.fresh=()=>{co2=false;info();sc.say('Fresh pond water.')};
 sc.tool({x:P?60:W*.88,y:P?492:384,label:'Baking soda',ly:P?32:34,scale:P?.75:.85,draw:g=>{E('rect',{x:-16,y:-18,width:32,height:34,rx:5,fill:'#fff',stroke:'#7d6bd6','stroke-width':3},g);T(g,0,6,'NaHCO₃',{'font-size':9,'font-weight':900,class:''})},use:()=>sc.soda()});
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Get 40 or more bubbles per minute.</b> Drag the lamp (and baking soda if you like), then count.</p><div class="row"><button class="pri" id="ct">🔢 Count bubbles</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the lamp</b> near and far. Tap Count each time (need 4 distances).</p><div class="row"><button class="pri" id="ct">🔢 Count 1 minute</button><button id="fr">Fresh water</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 api.ctrl.querySelector('#ct').onclick=()=>sc.count();const fr=api.ctrl.querySelector('#fr');if(fr)fr.onclick=()=>sc.fresh();
 plant();lamp();info();sc.say(chal?'More light and more CO₂ mean faster food-making.':'Drag the lamp towards the plant.');loop()};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D water plant in a beaker with a lamp you can drag near or far; oxygen bubbles rise from the leaves.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.dist=q('dist');sc.count=q('count');sc.soda=q('soda');sc.fresh=q('fresh');
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Get 40 or more bubbles per minute.</b> Drag the lamp, add baking soda if you like, then count.</p><div class="row"><button class="pri" id="ct">🔢 Count bubbles</button><button id="sd">Baking soda</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the lamp</b> near and far. Tap Count each time (need 4 distances).</p><div class="row"><button class="pri" id="ct">🔢 Count 1 minute</button><button id="sd">Baking soda</button><button id="fr">Fresh water</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 api.ctrl.querySelector('#ct').onclick=()=>sc.count();api.ctrl.querySelector('#sd').onclick=()=>sc.soda();const fr=api.ctrl.querySelector('#fr');if(fr)fr.onclick=()=>sc.fresh();
 sc.say('Loading the 3D pond plant…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eaf4f8 55%,#cfe3ec 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.85});
  const E=(g,a,b,c,x,y,z,col,rz,ry,rx)=>{const o=new T.Mesh(new T.SphereGeometry(1,16,12),typeof col==='object'?col:MAT(col));o.scale.set(a,b,c);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const CY=(g,r1,r2,h,x,y,z,col)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r1,h,28),typeof col==='object'?col:MAT(col));o.position.set(x,y,z);g.add(o);return o};
  const TUBE=(g,pts,r,mat)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])));const m=new T.Mesh(new T.TubeGeometry(c,16,r,6,false),mat);g.add(m);return m};
  const WT=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.15,depthWrite:false});
  // layout
  const BR=P?.8:1.05,BH=P?1.9:2.4,BX=P?.9:1.9,BY=-.55;
  const XMIN=P?-1.9:-4.6,XMAX=P?-.15:.2;
  const dOf=x=>Math.max(10,Math.min(80,Math.round((10+(XMAX-x)/(XMAX-XMIN)*70)/5)*5));
  const xOf=d=>XMAX-(d-10)/70*(XMAX-XMIN);
  let co2=false,pts=[],busy=false,lampX=chal?xOf(60):xOf(40);
  const rate=d=>Math.round(6000/(d*d)*(co2?1.5:1));
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.4:8.8,P?4.5:8.9,.15,60),MAT(0xc9bca4,.9));fl.position.set(0,BY-BH/2-.1,0);pivot.add(fl);
  // bench top slab
  // beaker
  const bk=G();bk.position.set(BX,BY,0);pivot.add(bk);
  const gl=new T.Mesh(new T.CylinderGeometry(BR,BR*.94,BH,36,1,true),new T.MeshPhysicalMaterial({color:0xe6f1f6,transparent:true,opacity:.26,roughness:.05,side:2,depthWrite:false}));bk.add(gl);
  const gb=new T.Mesh(new T.CylinderGeometry(BR*.94,BR*.94,.05,36),new T.MeshStandardMaterial({color:0xb9ccd6,transparent:true,opacity:.7,roughness:.2}));gb.position.y=-BH/2;bk.add(gb);
  const wh=BH*.82;const water=new T.Mesh(new T.CylinderGeometry(BR*.97,BR*.93,wh,36),WT(0xb8dcea,.2));water.position.y=-BH/2+wh/2;bk.add(water);
  const rim=new T.Mesh(new T.TorusGeometry(BR,.03,8,40),new T.MeshStandardMaterial({color:0xcfdde4,roughness:.2}));rim.rotation.x=Math.PI/2;rim.position.y=BH/2;bk.add(rim);
  // plant (pondweed)
  const plant=G();bk.add(plant);E(plant,.22,.1,.2,0,-BH/2+.1,0,0x6b6258);E(plant,.14,.07,.14,.25,-BH/2+.08,.1,0x7a7066);
  const LM=[MAT(0x2c6228,.95),MAT(0x3a7330,.95),MAT(0x245a24,.95)];
  const stems=[[-.32,-.12],[-.08,.06],[.14,-.05],[.34,.1]];
  stems.forEach(([dx,sl],k)=>{const h=wh*(.78-k%2*.14);const pts2=[[dx,-BH/2+.15,0],[dx+sl*.5,-BH/2+.15+h*.4,.04],[dx+sl,-BH/2+.15+h*.75,-.03],[dx+sl*1.2,-BH/2+.15+h,0]];TUBE(plant,pts2,.025,MAT(0x3f7a35,.85));
   const n=13;for(let i=1;i<=n;i++){const t=i/n;const y=-BH/2+.15+h*t;const x=dx+sl*1.2*t;const s=1-t*.45;[[1,.35],[-1,.35],[1,-.9],[-1,-.9]].forEach(([sd,zz],j)=>E(plant,.2*s,.025,.07*s,x+sd*.14*s,y+(j>1?.03:0),zz*.12*(j>1?-1:1)*(j%2?1:-1),LM[(i+j+k)%3],sd*-.4,0,.1))}});
  const lavs=[[-.3,.55],[-.05,.62],[.2,.5],[.36,.6],[-.18,.3],[.1,.35]];
  // bubbles pool
  const bg=G();bk.add(bg);const BN=40,bub=[];const bm=new T.MeshStandardMaterial({color:0xe8f8ff,emissive:0x5aa9c9,emissiveIntensity:.5,transparent:true,opacity:.9,roughness:.1});
  for(let i=0;i<BN;i++){const m=new T.Mesh(new T.SphereGeometry(1,10,8),bm);m.visible=false;bg.add(m);bub.push({m,on:false,y:0,x:0,z:0,s:.05,ph:0})}
  let acc=0;const spawn=()=>{const b=bub.find(o=>!o.on);if(!b)return;const k=Math.floor(Math.random()*4),st=stems[k];b.on=true;b.x=st[0]+st[1]*.8+(Math.random()-.5)*.12;b.z=(Math.random()-.5)*.14;b.y=-BH/2+.5+Math.random()*wh*.5;b.s=.05+Math.random()*.05;b.ph=Math.random()*6;b.m.visible=true};
  // lamp
  const lamp=G();pivot.add(lamp);const LY=BY+BH*.22;
  CY(lamp,.55,.55,.1,0,BY-BH/2+.05,0,0x4c3f33);CY(lamp,.07,.07,1.7,0,BY-BH/2+.9,0,0x6d5a45);
  const head=G();head.position.set(0,BY-BH/2+1.75,0);lamp.add(head);
  const hood=new T.Mesh(new T.CylinderGeometry(.5,.28,.5,28,1,true),new T.MeshStandardMaterial({color:0xd98f1a,roughness:.55,side:2}));hood.rotation.z=-Math.PI/2;hood.position.x=.1;head.add(hood);
  const bulb=new T.Mesh(new T.SphereGeometry(.2,18,14),new T.MeshStandardMaterial({color:0xfff2b0,emissive:0xffd54a,emissiveIntensity:1,roughness:.4}));bulb.position.x=.22;head.add(bulb);
  const cone=G();cone.position.set(.4,0,0);head.add(cone);cone.rotation.z=-Math.PI/2;
  const cm=new T.Mesh(new T.CylinderGeometry(.9,.16,1,24,1,true),new T.MeshBasicMaterial({color:0xfff3a0,transparent:true,opacity:.2,depthWrite:false,side:2}));cm.position.y=.5;cone.add(cm);
  const hit=new T.Mesh(new T.SphereGeometry(P?1.1:1.0,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.set(0,.6,0);lamp.add(hit);w.draggables=[hit];
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?12:10.2,FY=P?-.2:.1,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:3px 12px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const ld=document.createElement('div');ld.style.cssText=css+'#d9a21a';w.wrap.appendChild(ld);
  const pill=document.createElement('div');pill.style.cssText='position:absolute;left:50%;transform:translateX(-50%);'+(P?'top:92px':'top:58px')+';background:rgba(255,255,255,.95);border:3px solid #9bd6b4;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#237a47;pointer-events:none;z-index:6';w.wrap.appendChild(pill);
  const gp=document.createElement('div');gp.style.cssText='position:absolute;'+(P?'left:8px;bottom:8px':'left:12px;top:104px')+';background:rgba(255,255,255,.94);border:3px solid #e1d7ff;border-radius:12px;padding:4px 6px;font:700 11px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6';w.wrap.appendChild(gp);
  const info=(txt)=>{const d=dOf(lampX);pill.textContent=txt||('Bubbles per minute: '+rate(d));
   const gw=P?120:170,gh=P?70:100,X=d=>8+(d-10)/70*(gw-16),Y=r=>gh-14-Math.min(r,80)/80*(gh-26);const s=pts.slice().sort((a,b)=>a.d-b.d);
   let h=`<svg width="${gw}" height="${gh}" style="display:block"><line x1="8" y1="${gh-14}" x2="${gw-4}" y2="${gh-14}" stroke="#1b2a4a" stroke-width="2"/><line x1="8" y1="${gh-14}" x2="8" y2="4" stroke="#1b2a4a" stroke-width="2"/>`;
   if(s.length>1)h+=`<polyline points="${s.map(p=>X(p.d)+','+Y(p.r)).join(' ')}" fill="none" stroke="#2aa5d8" stroke-width="2.5"/>`;
   s.forEach(p=>h+=`<circle cx="${X(p.d)}" cy="${Y(p.r)}" r="4" fill="${p.c?'#e5534b':'#2e9d5b'}"/>`);
   h+=`<text x="${gw/2}" y="${gh-2}" text-anchor="middle" font-size="9" fill="#2b2350">Lamp distance (cm)</text></svg>`;gp.innerHTML=h;
   const c=api.ctrl.querySelector('#cnt');if(c)c.textContent=pts.length?s.map(p=>p.d+' cm: '+p.r).join(' · '):'No counts yet.'};
  const place=()=>{lamp.position.set(lampX,0,0);const dd=dOf(lampX);const len=Math.max(.3,BX-BR-(lampX+.4));cm.scale.y=len;cm.position.y=len/2;cm.material.opacity=Math.max(.06,Math.min(.3,.34-dd/260));bulb.material.emissiveIntensity=.6+Math.max(0,1-dd/80)*.9;ld.textContent=dd+' cm';info()};
  w.loops.push((dt,t)=>{acc+=rate(dOf(lampX))/60*5*dt;while(acc>=1){acc--;spawn()}
   bub.forEach(b=>{if(!b.on)return;b.y+=dt*.75;b.x+=Math.sin(t*6+b.ph)*dt*.04;if(b.y>-BH/2+wh){b.on=false;b.m.visible=false;return}b.m.position.set(b.x,b.y,b.z);b.m.scale.setScalar(b.s)});
   const s=w.toScreen(w.local(pivot.localToWorld(V(lampX,BY-BH/2-.1,0))));ld.style.left=s.x+'px';ld.style.top=(s.y+(P?22:28))+'px'});
  let gx=0;
  w.onGrab=()=>{L.snd.pop&&L.snd.pop();return !busy};
  w.onMove=ray=>{const wp=pivot.localToWorld(V(lampX,BY,0));const p=w.planeHit(ray,wp);if(!p)return;const lp=pivot.worldToLocal(p.clone());lampX=Math.max(XMIN,Math.min(XMAX,lp.x));place()};
  w.onDrop=()=>{};
  const lampHeadScreen=()=>w.toScreen(w.local(pivot.localToWorld(V(lampX,BY-BH/2+2.0,0))));
  w.ballScreen=lampHeadScreen;w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(xOf(15),BY-BH/2+2.0,0))));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({busy,pts,lampX,d:dOf(lampX),co2});
  real={dist:async d=>{lampX=xOf(d);place()},
   count:async()=>{if(busy)return;busy=true;const d=dOf(lampX),r=rate(d);sc.say('Counting bubbles for one minute…');for(let i=0;i<=10;i++){info('Counting… '+Math.round(r*i/10));await w.wait(120)}
    pts=pts.filter(p=>!(p.d===d&&p.c===co2));pts.push({d,r,c:co2});busy=false;info();
    if(chal){if(r>=40)api.solved();else api.nope('Only '+r+' bubbles per minute. You need 40 or more: move the lamp closer'+(co2?'':' or add baking soda (more CO₂)')+'.')}
    else{const same=pts.filter(p=>p.c===false);if(same.length>=4){api.award('did');api.ready();sc.say('Closer lamp, more light, more bubbles. Photosynthesis speeds up with light.','ok')}else sc.say(r+' bubbles per minute at '+d+' cm. Move the lamp and count again.')}},
   soda:async()=>{if(co2)return;co2=true;L.snd.fizz&&L.snd.fizz();sc.say('Baking soda adds CO₂ to the water. Plants use CO₂ in photosynthesis.');for(let i=0;i<10;i++)spawn();water.material.color.set(0xcfe6ee);info()},
   fresh:async()=>{co2=false;water.material.color.set(0xb8dcea);info();sc.say('Fresh pond water.')}};
  stage._w3=w;place();sc.say(chal?'More light and more CO₂ mean faster food-making.':'Drag the lamp towards the plant.');ready()}
};
QLab.register({
id:'c10_photo',code:'10-B1',title:'Photosynthesis: how light makes oxygen',grade:10,subject:'Biology',emoji:'🌿',
hook:{title:'A pond plant under a lamp makes tiny bubbles. What are they?',text:'Green plants make their own food using light. A gas comes out as a by-product. Move the lamp near and far and count the bubbles.'},
prior:'You know that plants are green, need sunlight and water, and that we need oxygen to breathe.',
guess:{q:'A water plant is placed under a bright lamp. The bubbles rising from it are mostly…',options:['carbon dioxide','oxygen','nitrogen','steam'],answer:1,hint:'Plants give us the gas we breathe.',after:'Now find how light changes the number of bubbles.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.dist(60),'Lamp far away: few bubbles.',900],[S=>S.count(),'Count them.',1100],[S=>S.dist(20),'Lamp close: many more.',900],[S=>S.count(),'Count again.',1100]],
why:['<span class="word">Photosynthesis</span>: carbon dioxide + water, using light energy in chlorophyll, makes glucose (food) and oxygen.','The bubbles are <b>oxygen</b>. More light means faster photosynthesis, so more bubbles.','Light intensity falls quickly with distance: halve the distance and the light is four times stronger.','Carbon dioxide and temperature also change the rate. When one thing is short, it limits the whole process.'],
check:[{q:'Which gas do the bubbles contain?',options:['Carbon dioxide','Oxygen','Hydrogen','Nitrogen'],answer:1,why:'Oxygen is released in photosynthesis.',hint:'We breathe it.'},
 {q:'The lamp is moved closer to the plant. The bubbles…',options:['become fewer','stay the same','become more','stop'],answer:2,why:'More light, faster photosynthesis.',hint:'You saw it.'},
 {q:'Adding baking soda to the water increases the rate because it adds…',options:['oxygen','carbon dioxide','nitrogen','heat'],answer:1,why:'CO₂ is a raw material of photosynthesis.',hint:'Fizzy gas.'}],
challenge:{text:'Make the plant give <b>40 or more bubbles per minute</b>. What can you change?',win:'Bright light and extra CO₂ speed up photosynthesis.'},
real:['Farmers grow vegetables in greenhouses with extra light and CO₂.','Aquarium plants are kept near a lamp to give oxygen to fish.','Forests are called the lungs of the planet because of photosynthesis.'],
words:{Photosynthesis:'Making food (glucose) from CO₂ and water using light.',Chlorophyll:'The green substance in leaves that traps light.',Oxygen:'The gas released by plants in the light.',Glucose:'The sugar food made by the plant.'}
});
})();
