(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A flask with a balloon on top. Sugar, yeast and warm or cold water are dragged in. A limewater cup tests the gas.'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const fx=P?200:330,fy=P?430:330,fh=P?150:160,fw=P?130:150;
 let st={sugar:false,yeast:false,water:null},size=0,busy=false,tested=new Set(),lime=false,gas=false;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const fk=sc.vessel({x:fx,y:fy,type:'flask',w:fw,h:fh,level:.0,color:'#fff4cf',label:''});
 const gB=E('g',{},sc.gMain),gI=E('g',{},sc.gMain);
 function balloon(){gB.innerHTML='';const ry=14+size*26,rx=11+size*22,cy=fy-fh-6-ry,ny=fy-fh;
  E('rect',{x:fx-10,y:ny-12,width:20,height:14,rx:3,fill:'#e5534b'},gB);E('ellipse',{cx:fx,cy:cy,rx:rx,ry:ry,fill:'#ff7a9a',stroke:'#b02050','stroke-width':3,opacity:.95},gB);E('ellipse',{cx:fx-rx*.35,cy:cy-ry*.35,rx:rx*.18,ry:ry*.25,fill:'#fff',opacity:.5},gB)}
 function info(){gI.innerHTML='';const x0=P?20:50,y0=P?100:110;
  const items=[['Sugar',st.sugar],['Yeast',st.yeast],['Water',st.water||false]];
  items.forEach((it,i)=>{T(gI,x0+(P?i*128:0)+(P?60:0),P?114:y0+i*28,(it[1]?'✅ ':'⬜ ')+it[0]+(it[0]==='Water'&&st.water?': '+st.water:''),{'font-size':P?13:15,'font-weight':900,fill:it[1]?'#237a47':'#55688a','text-anchor':P?'middle':'start',class:''})});
  // limewater cup
  const lx=P?340:600,ly=P?330:300;E('path',{d:`M${lx-34} ${ly-70} L${lx-30} ${ly} H${lx+30} L${lx+34} ${ly-70}Z`,fill:lime?'#f0f0e8':'#e8f6ff',stroke:'#4a6a80','stroke-width':3,opacity:.95},gI);T(gI,lx,ly+20,'Limewater',{'font-size':13,'font-weight':900,class:''});
  const c=api.ctrl.querySelector('#fl');if(c){const t=[['ok','Yeast + sugar + warm: inflates'],['cold','Cold water: slow'],['nos','No sugar: nothing'],['noy','No yeast: nothing']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${tested.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 const redraw=()=>{fk.setColor&&fk.setColor(st.yeast&&st.sugar?'#f1d9a0':st.sugar||st.yeast?'#f9ecc4':'#e8f6ff');fk.setLevel&&fk.setLevel(st.water?(st.sugar||st.yeast?.55:.5):0);balloon();info()};
 sc.add=k=>{if(busy)return;L.snd.drop&&L.snd.drop();if(k==='sugar')st.sugar=true;else if(k==='yeast')st.yeast=true;else{st.water=k}size=0;gas=false;lime=false;redraw();sc.say({sugar:'Sugar is the food for the yeast.',yeast:'Yeast cells added: living fungus.',warm:'Warm water (about 35 °C).',cold:'Cold water (about 5 °C).'}[k])};
 sc.empty=()=>{if(busy)return;st={sugar:false,yeast:false,water:null};size=0;gas=false;lime=false;redraw();sc.say('Flask emptied.')};
 sc.run=async()=>{if(busy)return;if(!st.water){sc.say('Add water first, so the yeast can wake up.','warn');return}busy=true;const rate=st.sugar&&st.yeast?(st.water==='warm'?1:.22):0;sc.say('Waiting 30 minutes…');
  for(let i=0;i<10;i++){size=Math.min(1,size+rate/10);if(rate)fk.bubbles&&fk.bubbles(500,8,'#fff');balloon();await sc.sleep(300)}
  gas=rate>0;busy=false;sc.say(rate===0?(!st.sugar?'No sugar: the yeast has no food. Balloon flat.':'No yeast: nothing alive to respire. Balloon flat.'):(rate>.5?'The balloon inflated! The yeast respired the sugar and gave out CO₂.':'Only a little: cold slows the yeast down.'),rate>0?'ok':'warn');
  const k=rate>.5?'ok':rate>0?'cold':!st.sugar?'nos':'noy';if(!chal){tested.add(k);info();if(tested.size===4){api.award('did');api.ready()}}
  else if(rate>.5&&size>=.99)api.solved();else if(chal)api.nope('The balloon stayed small or flat. Yeast needs food (sugar), itself, and warmth to respire fast.')};
 sc.lime=()=>{if(busy)return;if(gas){lime=true;L.snd.ok&&L.snd.ok();info();sc.say('Limewater turns milky: the gas is carbon dioxide.','ok')}else sc.say('No gas was made, so limewater stays clear.','warn')};
 const tl=[['sugar','Sugar','🍬'],['yeast','Yeast','🟤'],['warm','Warm water','♨️'],['cold','Cold water','🧊']];
 tl.forEach((t,i)=>sc.tool({x:P?44+i*100:W*.14+i*W*.16,y:P?492:384,label:t[1],ly:P?32:34,scale:P?.75:.9,draw:g=>T(g,0,10,t[2],{'font-size':28,class:''}),use:()=>sc.add(t[0])}));
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Fully inflate the balloon.</b> Choose what goes in the flask, then start.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag ingredients</b> into the flask, then start. Try the four cases.</p>')+'<div class="row"><button class="pri" id="go2">▶ Start (30 min)</button><button id="lw">🧪 Limewater test</button><button id="em">Empty flask</button></div>'+(chal?'':'<div id="fl"></div>');
 api.ctrl.querySelector('#go2').onclick=()=>sc.run();api.ctrl.querySelector('#lw').onclick=()=>sc.lime();api.ctrl.querySelector('#em').onclick=()=>sc.empty();
 redraw();sc.say(chal?'Yeast needs three things.':'Drag sugar, yeast and warm water into the flask.')};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D flask with a balloon on top. Drag sugar, yeast and warm or cold water into the flask, start, and watch the balloon. A limewater cup tests the gas.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.add=q('add');sc.run=q('run');sc.lime=q('lime');sc.empty=q('empty');
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Fully inflate the balloon.</b> Drag what you need into the flask, then start.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag ingredients</b> into the flask, then start. Try the four cases.</p>')+'<div class="row"><button class="pri" id="go2">▶ Start (30 min)</button><button id="lw">🧪 Limewater test</button><button id="em">Empty flask</button></div>'+(chal?'':'<div id="fl"></div>');
 api.ctrl.querySelector('#go2').onclick=()=>sc.run();api.ctrl.querySelector('#lw').onclick=()=>sc.lime();api.ctrl.querySelector('#em').onclick=()=>sc.empty();
 sc.say('Loading the 3D yeast flask…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f6f0e4 55%,#e6dcc6 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.85});
  const E=(g,a,b,c,x,y,z,col,rz,ry,rx)=>{const o=new T.Mesh(new T.SphereGeometry(1,18,14),typeof col==='object'?col:MAT(col));o.scale.set(a,b,c);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const CY=(g,r1,r2,h,x,y,z,col)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r1,h,28),typeof col==='object'?col:MAT(col));o.position.set(x,y,z);g.add(o);return o};
  const BX=(g,x,y,z,a,b,c,col)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),typeof col==='object'?col:MAT(col));o.position.set(x,y,z);g.add(o);return o};
  const WT=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.15,depthWrite:false});
  const GLS=new T.MeshPhysicalMaterial({color:0xe6f1f6,transparent:true,opacity:.26,roughness:.05,side:2,depthWrite:false});
  let st={sugar:false,yeast:false,water:null},size=0,busy=false,tested=new Set(),lime=false,gas=false;
  const FPOS=P?V(-.55,-1.5,0):V(1.7,-1.2,0),FS=P?.85:1,LPOS=P?V(1.85,-.95,0):V(4.5,-1.2,0);
  const HOME=P?{sugar:V(-1.75,-3.0,0),yeast:V(-.6,-3.0,0),warm:V(.6,-3.0,0),cold:V(1.75,-3.0,0)}:{sugar:V(-5.3,-1.2,.3),yeast:V(-3.8,-1.2,.3),warm:V(-2.3,-1.2,.3),cold:V(-.8,-1.2,.3)};
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.4:9,P?4.5:9.1,.15,60),MAT(0xcdbfa4,.9));fl.position.set(0,P?-3.7:-1.35,0);pivot.add(fl);
  // flask
  const fk=G();fk.position.copy(FPOS);fk.scale.setScalar(FS);pivot.add(fk);
  const BH=1.9,R0=1.0,R1=.3,NH=.75;
  const body=new T.Mesh(new T.CylinderGeometry(R1,R0,BH,36,1,true),GLS);body.position.y=BH/2;fk.add(body);
  const neck=new T.Mesh(new T.CylinderGeometry(R1,R1,NH,28,1,true),GLS);neck.position.y=BH+NH/2;fk.add(neck);
  const fb=new T.Mesh(new T.CylinderGeometry(R0,R0,.04,36),new T.MeshStandardMaterial({color:0xb9ccd6,transparent:true,opacity:.7}));fb.position.y=.02;fk.add(fb);
  const rim=new T.Mesh(new T.TorusGeometry(R1,.03,8,28),new T.MeshStandardMaterial({color:0xcfdde4,roughness:.2}));rim.rotation.x=Math.PI/2;rim.position.y=BH+NH;fk.add(rim);
  let liq=null;const setLiquid=(lv,col,op)=>{if(liq){fk.remove(liq);liq.geometry.dispose()}liq=null;if(lv<=0)return;const h=BH*lv,r=R0-(R0-R1)*(h/BH);liq=new T.Mesh(new T.CylinderGeometry(r,R0*.97,h,32),WT(col,op));liq.position.y=h/2+.02;fk.add(liq)};
  const bal=new T.Mesh(new T.SphereGeometry(1,28,20),new T.MeshStandardMaterial({color:0xe05a7e,roughness:.5}));fk.add(bal);
  const band=new T.Mesh(new T.TorusGeometry(R1+.02,.05,8,24),MAT(0xb0304f,.6));band.rotation.x=Math.PI/2;band.position.y=BH+NH-.1;fk.add(band);
  const setBal=s=>{const r=.2+s*.85;bal.scale.set(r*.95,r*1.08,r*.95);bal.position.y=BH+NH+r*.95-.05};
  // bubbles
  const bg=G();fk.add(bg);const bub=[];const bm=new T.MeshStandardMaterial({color:0xfff7dc,transparent:true,opacity:.85,roughness:.2});
  for(let i=0;i<24;i++){const m=new T.Mesh(new T.SphereGeometry(1,8,6),bm);m.visible=false;bg.add(m);bub.push({m,on:false,x:0,y:0,z:0,s:.05})}
  let bAcc=0,bRate=0;const spawn=()=>{const b=bub.find(o=>!o.on);if(!b||!liq)return;const hh=liq.geometry.parameters.height;b.on=true;const a=Math.random()*6.28,rr=Math.random()*.5;b.x=Math.cos(a)*rr;b.z=Math.sin(a)*rr;b.y=.1;b.s=.04+Math.random()*.04;b.top=hh;b.m.visible=true};
  // limewater cup
  const lc=G();lc.position.copy(LPOS);pivot.add(lc);const LS=P?.8:1;lc.scale.setScalar(LS);
  const cup=new T.Mesh(new T.CylinderGeometry(.62,.5,1.2,28,1,true),GLS);cup.position.y=.6;lc.add(cup);const cb=new T.Mesh(new T.CylinderGeometry(.5,.5,.04,28),new T.MeshStandardMaterial({color:0xb9ccd6,transparent:true,opacity:.7}));cb.position.y=.02;lc.add(cb);
  const lw=new T.Mesh(new T.CylinderGeometry(.58,.5,.8,28),WT(0xcfe9f3,.3));lw.position.y=.42;lc.add(lw);
  // items
  const IT={};const mk=(k,build)=>{const g=G();build(g);g.position.copy(HOME[k]);g.scale.setScalar(P?.8:1);pivot.add(g);const hit=new T.Mesh(new T.SphereGeometry(.75,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.y=.5;hit.userData.k=k;g.add(hit);IT[k]=g;g.userData.hit=hit;return g};
  mk('sugar',g=>{CY(g,.45,.45,.9,0,.45,0,0xf2eee4);CY(g,.4,.4,.14,0,.97,0,0xc8c2b4);const lb=BX(g,0,.45,.46,.5,.4,.02,0xffffff);E(g,.05,.05,.05,-.12,.5,.5,0xd9d1c0);E(g,.05,.05,.05,.1,.42,.5,0xd9d1c0);E(g,.05,.05,.05,0,.52,.5,0xd9d1c0)});
  mk('yeast',g=>{BX(g,0,.45,0,.8,.9,.2,0xb98a4e);BX(g,0,.89,0,.8,.1,.12,0x9a6f38);BX(g,0,.45,.11,.55,.3,.02,0xf3e3b5);E(g,.14,.1,.02,0,.45,.13,0x8a5a2a)});
  mk('warm',g=>{const b=new T.Mesh(new T.CylinderGeometry(.5,.42,.9,28,1,true),GLS);b.position.y=.45;g.add(b);const wl=new T.Mesh(new T.CylinderGeometry(.48,.42,.7,28),WT(0xf2b79a,.55));wl.position.y=.37;g.add(wl);for(let i=0;i<3;i++)E(g,.06,.18,.06,-.15+i*.15,1.1+i*.08,0,WT(0xffffff,.35))});
  mk('cold',g=>{const b=new T.Mesh(new T.CylinderGeometry(.5,.42,.9,28,1,true),GLS);b.position.y=.45;g.add(b);const wl=new T.Mesh(new T.CylinderGeometry(.48,.42,.7,28),WT(0x9fd0ee,.55));wl.position.y=.37;g.add(wl);[[-.15,.7,0],[.12,.74,.1],[0,.62,-.12]].forEach(p=>BX(g,p[0],p[1],p[2],.22,.22,.22,WT(0xeaf6fc,.8)))});
  w.draggables=Object.values(IT).map(g=>g.userData.hit);
  const names={sugar:'Sugar',yeast:'Yeast',warm:'Warm water',cold:'Cold water'};
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:2px 10px;font:700 '+(P?10:13)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid #e1d7ff';
  const lab={};Object.keys(names).forEach(k=>{const d=document.createElement('div');d.style.cssText=css;d.textContent=names[k];d.className='d3tidy';w.wrap.appendChild(d);lab[k]=d});
  const lL=document.createElement('div');lL.style.cssText=css;lL.textContent='Limewater';lL.className='d3tidy';w.wrap.appendChild(lL);
  const pq=document.createElement('div');pq.style.cssText='position:absolute;left:10px;top:'+(P?'96px':'60px')+';background:rgba(255,255,255,.94);border:3px solid #e1d7ff;border-radius:12px;padding:5px 9px;font:700 '+(P?11:13)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;line-height:1.5';w.wrap.appendChild(pq);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?13.5:14,FY=P?-.7:.2,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const info=()=>{const it=[['Sugar',st.sugar],['Yeast',st.yeast],['Water',st.water]];pq.innerHTML=it.map(i=>(i[1]?'✅ ':'⬜ ')+i[0]+(i[0]==='Water'&&st.water?': '+st.water:'')).join('<br>');
   const c=api.ctrl.querySelector('#fl');if(c){const t=[['ok','Yeast + sugar + warm: inflates'],['cold','Cold water: slow'],['nos','No sugar: nothing'],['noy','No yeast: nothing']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${tested.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}};
  const redraw=()=>{const ys=st.yeast&&st.sugar;setLiquid(st.water?(st.sugar||st.yeast?.58:.5):0,ys?0xd9bf86:st.sugar||st.yeast?0xe9dcb4:0xb8dcea,ys?.7:.4);setBal(size);lw.material.color.set(lime?0xf4f4ee:0xcfe9f3);lw.material.opacity=lime?.92:.3;info()};
  const sp=g=>w.toScreen(w.local(pivot.localToWorld(g.clone())));
  w.loops.push((dt,t)=>{bAcc+=bRate*dt;while(bAcc>=1){bAcc--;spawn()}
   bub.forEach(b=>{if(!b.on)return;b.y+=dt*.8;if(b.y>b.top){b.on=false;b.m.visible=false;return}b.m.position.set(b.x,b.y,b.z);b.m.scale.setScalar(b.s)});
   Object.keys(IT).forEach(k=>{const s=sp(IT[k].position.clone().add(V(0,-.35,0)));lab[k].style.left=s.x+'px';lab[k].style.top=(s.y+(P?10:14))+'px'});
   const s=sp(LPOS.clone().add(V(0,-.35,0)));lL.style.left=s.x+'px';lL.style.top=(s.y+(P?10:14))+'px'});
  // drag
  let cur=null;const flC=()=>sp(FPOS.clone().add(V(0,BH*FS*.5,0)));
  const TH=()=>Math.max(80,Math.min(w.W,w.H)*.22);
  const nearF=()=>{const a=sp(cur.position.clone().add(V(0,.5,0))),b=flC();return Math.hypot(a.x-b.x,a.y-b.y)};
  w.onGrab=hit=>{if(busy)return false;const k=hit.object&&hit.object.userData&&hit.object.userData.k;if(!k)return false;cur=IT[k];cur.userData.k=k;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{if(!cur)return;const wp=pivot.localToWorld(cur.position.clone());const p=w.planeHit(ray,wp);if(!p)return;cur.position.copy(pivot.worldToLocal(p.clone()))};
  w.onDrop=async()=>{if(!cur)return;const g=cur,k=g.userData.k;cur=null;const ok=g.position.clone();const hm=HOME[k];
   if(nearF.call&&(()=>{const a=sp(g.position.clone().add(V(0,.5,0))),b=flC();return Math.hypot(a.x-b.x,a.y-b.y)<TH()})()){const tg=FPOS.clone().add(V(0,BH*FS+1.3,0));await w.tween(q=>g.position.lerpVectors(ok,tg,q),350);doAdd(k);const b=g.position.clone();await w.tween(q=>g.position.lerpVectors(b,hm,q),450)}
   else await w.tween(q=>g.position.lerpVectors(ok,hm,q),350)};
  const msg={sugar:'Sugar is the food for the yeast.',yeast:'Yeast cells added: living fungus.',warm:'Warm water (about 35 °C).',cold:'Cold water (about 5 °C).'};
  const doAdd=k=>{if(busy)return;L.snd.drop&&L.snd.drop();if(k==='sugar')st.sugar=true;else if(k==='yeast')st.yeast=true;else st.water=k;size=0;gas=false;lime=false;bRate=0;redraw();sc.say(msg[k]);if(liq)w.burst&&w.burst(FPOS.clone().add(V(0,BH*FS*.4,0)),k==='warm'?0xf2b79a:k==='cold'?0x9fd0ee:0xf0e4c0,8,{s:.05,v:.5,up:.4,g:-.4,life:.8})};
  real={add:async k=>doAdd(k),empty:async()=>{if(busy)return;st={sugar:false,yeast:false,water:null};size=0;gas=false;lime=false;bRate=0;redraw();sc.say('Flask emptied.')},
   run:async()=>{if(busy)return;if(!st.water){sc.say('Add water first, so the yeast can wake up.','warn');return}busy=true;const rate=st.sugar&&st.yeast?(st.water==='warm'?1:.22):0;sc.say('Waiting 30 minutes…');bRate=rate*5;
    for(let i=0;i<10;i++){size=Math.min(1,size+rate/10);setBal(size);await w.wait(300)}
    bRate=0;gas=rate>0;busy=false;sc.say(rate===0?(!st.sugar?'No sugar: the yeast has no food. Balloon flat.':'No yeast: nothing alive to respire. Balloon flat.'):(rate>.5?'The balloon inflated! The yeast respired the sugar and gave out CO₂.':'Only a little: cold slows the yeast down.'),rate>0?'ok':'warn');
    const k=rate>.5?'ok':rate>0?'cold':!st.sugar?'nos':'noy';if(!chal){tested.add(k);info();if(tested.size===4){api.award('did');api.ready()}}
    else if(rate>.5&&size>=.99)api.solved();else api.nope('The balloon stayed small or flat. Yeast needs food (sugar), itself, and warmth to respire fast.')},
   lime:async()=>{if(busy)return;if(gas){lime=true;L.snd.ok&&L.snd.ok();redraw();sc.say('Limewater turns milky: the gas is carbon dioxide.','ok')}else sc.say('No gas was made, so limewater stays clear.','warn')}};
  w.ballScreen=k=>sp(IT[k||'sugar'].position.clone().add(V(0,.5,0)));w.anchor=()=>flC();w.pick=()=>({bi:0,bd:0});w.dbg=()=>({busy,st,size,tested:[...tested]});
  stage._w3=w;redraw();sc.say(chal?'Yeast needs three things.':'Drag sugar, yeast and warm water into the flask.');ready()}
};
QLab.register({
id:'c10_respire',code:'10-B5',title:'Respiration: yeast breathes out carbon dioxide',grade:10,subject:'Biology',emoji:'🎈',
hook:{title:'Bakers add yeast to dough and it rises. Why?',text:'Yeast is a tiny living fungus. It respires without oxygen (anaerobic respiration) and gives off a gas. A balloon on the flask catches it.'},
prior:'You know that living things need food and that respiration releases energy from food.',
guess:{q:'Yeast is mixed with sugar and warm water in a flask with a balloon on top. What will the balloon do?',options:['Stay flat','Inflate','Shrink','Burst at once'],answer:1,hint:'Yeast eats the sugar and gives off a gas.',after:'Try different mixtures.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.add('sugar'),'Sugar for food.',700],[S=>S.add('yeast'),'Add yeast.',700],[S=>S.add('warm'),'Warm water.',700],[S=>S.run(),'Start: the balloon inflates.',3600],[S=>S.lime(),'Limewater turns milky: CO₂.',1100]],
why:['<span class="word">Respiration</span> releases energy from food inside living cells. Yeast does it <b>without oxygen</b>: this is <span class="word">anaerobic respiration</span> (fermentation).','Yeast: glucose → ethanol + carbon dioxide + a little energy.','The CO₂ inflates the balloon and turns limewater milky. Warmth speeds up the enzymes; cold slows them.','In bread, the CO₂ bubbles make dough rise. In people, aerobic respiration uses oxygen: glucose + O₂ → CO₂ + water + lots of energy.'],
check:[{q:'The gas that inflates the balloon is…',options:['oxygen','carbon dioxide','hydrogen','nitrogen'],answer:1,why:'It turns limewater milky: CO₂.',hint:'Limewater test.'},
 {q:'Why did the cold flask inflate slowly?',options:['Cold makes more gas','Enzymes work slowly in the cold','Cold water is heavy','Yeast died at once'],answer:1,why:'Low temperature slows the chemical reactions.',hint:'Think enzymes.'},
 {q:'Yeast respiring without oxygen is called…',options:['Aerobic respiration','Anaerobic respiration (fermentation)','Photosynthesis','Digestion'],answer:1,why:'No oxygen is needed.',hint:'An- means without.'}],
challenge:{text:'Make the balloon <b>fully inflate</b>. Choose the ingredients wisely.',win:'Sugar, yeast and warm water give fast respiration and a full balloon.'},
real:['Bread, idli and dosa batter rise because of fermenting microbes.','Brewing and making curd also use microbial respiration.','Our muscles use anaerobic respiration in a sprint, making lactic acid.'],
words:{Respiration:'Releasing energy from food in cells.',Fermentation:'Anaerobic respiration by yeast: sugar → alcohol + CO₂.',Anaerobic:'Without oxygen.',Limewater:'A clear liquid that turns milky with CO₂.'}
});
})();
