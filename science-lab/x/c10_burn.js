(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A burner with an adjustable air hole, a flame, and a cold pan to catch soot'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 let air=chal?0:2,fuel='methane',sootAmt=0,pan=false,busy=false;const seen=new Set();
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const g=E('g',{},sc.gMain);
 const q=x=>api.ctrl.querySelector(x);
 const sooty=()=>chal?true:(fuel==='methane'?air===0:air<2);
 function draw(){g.innerHTML='';const s=sooty(),bx=P?W/2:W/2-60,by=P?330:310,fh=s?(fuel==='kero'?95:80):55,col=s?'#ffc233':'#4aa8ff';
  E('rect',{x:bx-8,y:by-120,width:16,height:120,fill:'#8a929c',stroke:'#5a6a85','stroke-width':2},g);E('rect',{x:bx-30,y:by,width:60,height:14,rx:5,fill:'#6b7690'},g);
  const open=air===2?9:air===1?5:0;E('rect',{x:bx-11,y:by-60,width:22,height:22,rx:3,fill:'#c3ccdd',stroke:'#5a6a85','stroke-width':2},g);E('rect',{x:bx-open/2,y:by-54,width:open,height:10,fill:'#2b2350'},g);
  if(!chal)T(g,bx+44,by-44,['air hole: closed','air hole: half','air hole: open'][air],{'font-size':11,'font-weight':800,'text-anchor':'start',class:''});
  E('path',{d:`M${bx} ${by-120} C${bx-22} ${by-120-fh*.4} ${bx-14} ${by-120-fh*.8} ${bx} ${by-120-fh} C${bx+14} ${by-120-fh*.8} ${bx+22} ${by-120-fh*.4} ${bx} ${by-120}Z`,fill:col,opacity:.92},g);
  E('path',{d:`M${bx} ${by-120} C${bx-9} ${by-120-fh*.3} ${bx-6} ${by-120-fh*.5} ${bx} ${by-120-fh*.6} C${bx+6} ${by-120-fh*.5} ${bx+9} ${by-120-fh*.3} ${bx} ${by-120}Z`,fill:s?'#ff9a1a':'#2b7bd9',opacity:.9},g);
  if(s)for(let i=0;i<4;i++)E('circle',{cx:bx-8+i*5,cy:by-120-fh-10-i*10,r:3+i%2,fill:'#333',opacity:.6-i*.1},g);
  if(pan){const py=by-120-fh-12;E('rect',{x:bx-44,y:py,width:88,height:10,rx:4,fill:'#6b7690',stroke:'#444','stroke-width':2},g);if(sootAmt>0)E('rect',{x:bx-30,y:py+10,width:60*Math.min(1,sootAmt),height:4,rx:2,fill:'#111'},g)}
  T(g,W/2,106,chal?'Yellow, sooty flame':s?'Yellow flame with soot: incomplete combustion':'Blue flame: complete combustion',{'font-size':P?14:17,'font-weight':900,fill:'#2b2350'});
  if(q('#st'))q('#st').textContent=s?'Not enough oxygen: carbon (soot) and poisonous CO form.':'CH₄ + 2O₂ → CO₂ + 2H₂O  (clean, hot)';
  if(!chal){seen.add(s?'y':'b');if(seen.size>=2){api.award('did');api.ready()}}}
 sc.setAir=v=>{air=v;sootAmt=0;L.snd.pop&&L.snd.pop();draw();sc.say(sooty()?'Little air: the flame turns yellow.':'Plenty of air: the flame turns blue.')};
 sc.setFuel=f=>{fuel=f;sootAmt=0;draw()};
 sc.holdPan=async()=>{if(busy)return;busy=true;pan=true;sootAmt=0;draw();for(let i=0;i<8;i++){await sc.sleep(300);if(sooty()){sootAmt=i/7;draw()}}sc.say(sooty()?'Black soot (unburnt carbon) sticks to the cold pan.':'The pan stays clean. All the carbon burned to CO₂.',sooty()?'warn':'ok');await sc.sleep(900);pan=false;draw();busy=false};
 sc.tool({x:P?60:W-180,y:P?492:392,label:'Cold pan',ly:30,scale:.9,draw:g2=>{E('rect',{x:-24,y:-8,width:48,height:12,rx:4,fill:'#6b7690',stroke:'#444','stroke-width':2},g2)},use:()=>sc.holdPan()});
 if(chal){api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag the cold pan onto the flame, then choose the cause:</b></p><div class="row" id="fm" style="flex-wrap:wrap">${['Too much oxygen','Not enough oxygen','Too hot','Water in fuel'].map((x,i)=>`<button data-a="${i}">${x}</button>`).join('')}</div>`;
  q('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='1'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Soot is unburnt carbon: the air supply was too low.')}})}
 else{api.ctrl.innerHTML=`<p style="margin:0 0 4px;font-size:14px"><b>Turn the air hole and pick a fuel</b>, then hold the cold pan over the flame.</p><b>Air hole</b><div class="row" id="ah">${[['Closed',0],['Half',1],['Open',2]].map(([l,v])=>`<button data-v="${v}">${l}</button>`).join('')}</div><b>Fuel</b><div class="row" id="fl" style="flex-wrap:wrap">${[['Methane (gas stove)','methane'],['Candle wax','wax'],['Kerosene','kero']].map(([l,v])=>`<button data-f="${v}">${l}</button>`).join('')}</div><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">See both a blue and a yellow flame to unlock the next step.</p>`;
  q('#ah').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.setAir(+b.dataset.v));q('#fl').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.setFuel(b.dataset.f))}
 draw();sc.say(chal?'Hold the pan over the flame and look.':'Close the air hole and watch the flame.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D Bunsen burner: change the air hole and fuel, hold a cold pan over the flame.'});
 const P=sc.portrait;
 let air=chal?0:2,fuel='methane',sootAmt=0,pan=false,busy=false;const seen=new Set();
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=fn=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[fn])await real[fn](...a)}).catch(()=>{});return chain};
 sc.setAir=q('setAir');sc.setFuel=q('setFuel');sc.holdPan=q('holdPan');
 const qq=x=>api.ctrl.querySelector(x);
 const sooty=()=>chal?true:(fuel==='methane'?air===0:air<2);
 if(chal){api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag the cold pan onto the flame, then choose the cause:</b></p><div class="row" id="fm" style="flex-wrap:wrap">${['Too much oxygen','Not enough oxygen','Too hot','Water in fuel'].map((x,i)=>`<button data-a="${i}">${x}</button>`).join('')}</div>`;
  qq('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='1'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Soot is unburnt carbon: the air supply was too low.')}})}
 else{api.ctrl.innerHTML=`<p style="margin:0 0 4px;font-size:14px"><b>Turn the air hole and pick a fuel</b>, then drag the cold pan over the flame.</p><b>Air hole</b><div class="row" id="ah">${[['Closed',0],['Half',1],['Open',2]].map(([l,v])=>`<button data-v="${v}">${l}</button>`).join('')}</div><b>Fuel</b><div class="row" id="fl" style="flex-wrap:wrap">${[['Methane (gas stove)','methane'],['Candle wax','wax'],['Kerosene','kero']].map(([l,v])=>`<button data-f="${v}">${l}</button>`).join('')}</div><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">See both a blue and a yellow flame to unlock the next step.</p>`;
  qq('#ah').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.setAir(+b.dataset.v));qq('#fl').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.setFuel(b.dataset.f))}
 sc.say('Loading the 3D burner…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#3a3f55 0%,#2a2e40 60%,#1a1d2a 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z);pivot.rotation.y=-.3;pivot.rotation.x=.1;
  const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r===undefined?.5:r,metalness:m||0});
  const add=(geo,mat,x,y,z,par)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);(par||pivot).add(o);return o};
  add(new T.BoxGeometry(12,.3,6),M(0x555a68,.6),0,-.15,0);
  const BY=0;add(new T.CylinderGeometry(1.1,1.3,.3,32),M(0x6b7690,.4,.6),0,BY+.15,0);
  add(new T.CylinderGeometry(.22,.22,3.6,24),M(0x9aa2ae,.35,.7),0,BY+2.1,0);
  const collar=new T.Group();collar.position.set(0,BY+1.0,0);pivot.add(collar);add(new T.CylinderGeometry(.34,.34,.55,28),M(0xc3ccdd,.35,.6),0,0,0,collar);
  const hole=add(new T.BoxGeometry(.2,.28,.12),M(0x10121a,.9),0,0,.33,collar);const hole2=add(new T.BoxGeometry(.2,.28,.12),M(0x10121a,.9),0,0,-.33,collar);
  add(new T.CylinderGeometry(.09,.09,.5,12),M(0x5a6a85,.5,.5),0,BY+.45,.0).rotation.z=Math.PI/2;
  const TOP=BY+3.9;
  const flame=new T.Group();flame.position.set(0,TOP,0);pivot.add(flame);
  const outer=add(new T.ConeGeometry(.34,1,24),new T.MeshStandardMaterial({color:0x4aa8ff,emissive:0x2a78ff,emissiveIntensity:.8,transparent:true,opacity:.78,roughness:.4}),0,.5,0,flame);
  const inner=add(new T.ConeGeometry(.18,1,20),new T.MeshStandardMaterial({color:0x2b7bd9,emissive:0x1a4fd0,emissiveIntensity:.9,transparent:true,opacity:.92,roughness:.4}),0,.3,0,flame);
  const glow=add(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:0,depthWrite:false}),0,.6,0,flame);
  const soot=[];for(let i=0;i<8;i++)soot.push(add(new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:0x111111,transparent:true,opacity:0}),0,0,0));
  // pan
  const panG=new T.Group();pivot.add(panG);const HOME=P?V(1.9,.5,.8):V(3.6,.5,.8);panG.position.copy(HOME);
  add(new T.CylinderGeometry(.9,.8,.12,32),M(0x8a95a8,.35,.6),0,0,0,panG);const handle=add(new T.BoxGeometry(1.4,.07,.14),M(0x6a4a2a,.7),1.5,0,0,panG);
  const sootDisc=add(new T.CylinderGeometry(.55,.55,.02,28),new T.MeshBasicMaterial({color:0x0b0b0b,transparent:true,opacity:0}),0,-.07,0,panG);
  const ht=add(new T.SphereGeometry(1.1,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,0,0,panG);ht.userData={k:'pan'};
  const lbl=document.createElement('div');lbl.style.cssText='position:absolute;transform:translate(-50%,-50%);font:800 12px "OSH Fredoka",system-ui,sans-serif;color:#fff;pointer-events:none;z-index:5;text-shadow:0 1px 3px #000';lbl.textContent='Cold pan';w.wrap.appendChild(lbl);
  const alb=document.createElement('div');alb.style.cssText=lbl.style.cssText;w.wrap.appendChild(alb);
  const pill=document.createElement('div');pill.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis';w.wrap.appendChild(pill);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FC=V(P?.4:.8,3.0,0),FD=P?24:20,FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  let fh=1.6,clock=0,maxSoot=0;
  const fhOf=()=>{const s=sooty();return (s?(fuel==='kero'?95:80):55)*.03};
  function style(){const s=sooty(),col=s?0xffc233:0x4aa8ff,em=s?0xff8a10:0x2a78ff;outer.material.color.setHex(col);outer.material.emissive.setHex(em);inner.material.color.setHex(s?0xff9a1a:0x2b7bd9);inner.material.emissive.setHex(s?0xd05a00:0x1a4fd0);glow.material.opacity=s?.12:.05;glow.material.color.setHex(s?0xffb040:0x6ab8ff);
   const open=air===2?.2:air===1?.1:0;hole.scale.x=hole2.scale.x=Math.max(.05,open/.2);
   alb.textContent=chal?'':['air hole: closed','air hole: half','air hole: open'][air];
   pill.textContent=chal?'Yellow, sooty flame':s?'Yellow flame with soot: incomplete combustion':'Blue flame: complete combustion';
   if(qq('#st'))qq('#st').textContent=s?'Not enough oxygen: carbon (soot) and poisonous CO form.':'CH₄ + 2O₂ → CO₂ + 2H₂O  (clean, hot)';
   if(!chal){seen.add(s?'y':'b');if(seen.size>=2){api.award('did');api.ready()}}}
  w.loops.push((dt)=>{clock+=dt;const tg=fhOf();fh+=(tg-fh)*Math.min(1,dt*6);const fl=1+.05*Math.sin(clock*13)+.03*Math.sin(clock*7.3);outer.scale.set(1,fh*fl,1);outer.position.y=fh*fl/2;inner.scale.set(1,fh*.6*fl,1);inner.position.y=fh*.6*fl/2;glow.scale.setScalar(fh*.45);glow.position.y=fh*.5;
   const s=sooty();soot.forEach((m,i)=>{const ph=((clock*.5)+i/8)%1;m.material.opacity=s?(1-ph)*.55:0;m.position.set(Math.sin(i*2.1+clock)*.25,TOP+fh+.1+ph*1.2,Math.cos(i*1.7)*.2)});
   sootDisc.material.opacity=Math.min(1,sootAmt)*.95;sootDisc.scale.setScalar(.4+Math.min(1,sootAmt)*.8);
   const S=(v,el,dx,dy)=>{const sp=w.toScreen(w.local(v));el.style.left=(sp.x+(dx||0))+'px';el.style.top=(sp.y+(dy||0))+'px'};
   S(panG.position.clone().add(V(0,-.7,0)),lbl);S(V(0,BY+1.0,.7),alb,P?-44:-58,0)});
  w.draggables=[ht];let gr=false,moved=false;
  w.onGrab=()=>{if(busy)return false;gr=true;moved=false;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{if(!gr)return;moved=true;const pt=w.planeHit(ray,pivot.localToWorld(V(0,2,0)));if(!pt)return;const lp=pivot.worldToLocal(pt.clone());panG.position.set(lp.x,lp.y,0)};
  w.onDrop=()=>{w._dr=[gr,+panG.position.x.toFixed(2),+panG.position.y.toFixed(2),moved];if(!gr)return;gr=false;const x=panG.position.x,y=panG.position.y;if(!moved){real.holdPan();return}if(Math.abs(x)<1.5&&y>TOP-.5&&y<TOP+fhOf()+2)real.holdPan();else panG.position.copy(HOME)};
  const holdPos=()=>V(0,TOP+fhOf()+.35,0);
  w.ballScreen=()=>w.toScreen(w.local(panG.position));w.anchor=()=>w.toScreen(w.local(V(0,TOP+1.3,0)));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({dr:w._dr,air,fuel,sooty:sooty(),soot:+sootAmt.toFixed(2),maxSoot:+maxSoot.toFixed(2),busy,seen:[...seen]});
  real={setAir:async v=>{air=v;sootAmt=0;L.snd.pop&&L.snd.pop();style();sc.say(sooty()?'Little air: the flame turns yellow.':'Plenty of air: the flame turns blue.')},
   setFuel:async f=>{fuel=f;sootAmt=0;style()},
   holdPan:async()=>{if(busy)return;busy=true;sootAmt=0;const a=panG.position.clone(),b=holdPos();for(let i=1;i<=6;i++){panG.position.lerpVectors(a,b,i/6);await origSleep(60)}
    for(let i=0;i<8;i++){await origSleep(300);if(sooty()){sootAmt=i/7;maxSoot=Math.max(maxSoot,sootAmt)}}
    sc.say(sooty()?'Black soot (unburnt carbon) sticks to the cold pan.':'The pan stays clean. All the carbon burned to CO₂.',sooty()?'warn':'ok');await origSleep(900);
    const c=panG.position.clone();for(let i=1;i<=6;i++){panG.position.lerpVectors(c,HOME,i/6);await origSleep(50)}sootAmt=0;busy=false}};
  stage._w3=w;style();sc.say(chal?'Hold the pan over the flame and look.':'Close the air hole and watch the flame.');ready()}
};

QLab.register({
id:'c10_burn',code:'10-C4',title:'Burn it: carbon compounds and flames',grade:10,subject:'Chemistry',emoji:'🕯️',
hook:{title:'Why does a candle give a yellow sooty flame, but a gas stove burns blue and clean?',text:'Carbon compounds burn in oxygen. How much oxygen gets in decides the flame.'},
prior:'You know combustion and the flame zones.',
guess:{q:'When a carbon compound burns completely in air, the products are…',options:['Carbon and hydrogen','CO₂ and water','Only ash','Oxygen and water'],answer:1,hint:'Hydrocarbon + O₂ → ?',after:'Adjust the air supply.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.setAir(0),'Air hole closed: yellow, sooty flame.',900],[S=>S.holdPan(),'Soot forms on a cold pan: unburnt carbon.',900],[S=>S.setAir(2),'Open the air hole: clean blue flame.',900]],
why:['With plenty of oxygen, carbon compounds burn <b>completely</b>: they give CO₂ and water, with a blue, clean flame.','With too little oxygen they burn <b>incompletely</b>: yellow flame, black soot (carbon) and poisonous carbon monoxide.','Saturated compounds (like methane) burn with a clean flame; unsaturated or large ones give a sooty flame.','Burning is also called <span class="word">combustion</span> and releases heat and light.'],
check:[{q:'A blue flame means…',options:['Incomplete burning','Complete burning','No oxygen','Cold fuel'],answer:1,why:'Plenty of oxygen.',hint:'Gas stove.'},
 {q:'Soot is mainly…',options:['Water','Carbon','Oxygen','Ash of metal'],answer:1,why:'Unburnt carbon particles.',hint:'Black.'},
 {q:'Which poisonous gas forms in incomplete burning?',options:['CO₂','CO','O₂','H₂'],answer:1,why:'Carbon monoxide.',hint:'One oxygen only.'}],
challenge:{text:'A flame is yellow and sooty. What is the <b>cause</b>?',win:'Not enough oxygen: incomplete combustion.'},
real:['Never run a gas heater or sigdi in a closed room: carbon monoxide can kill.','Gas stove burners have air holes for a blue flame.','Cars use catalytic converters to turn CO into CO₂.'],
words:{Combustion:'Burning in oxygen.','Incomplete combustion':'Burning with too little oxygen.',Soot:'Unburnt carbon.','Carbon monoxide':'Poisonous gas, CO.'}
});
})();
