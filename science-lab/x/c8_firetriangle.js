(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:chal?'A pan of burning oil on a stove with safety tools to choose from':'A campfire with a jar, a water bucket and tongs to put it out'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const fx=P?150:260,fy=P?340:285;
 const TH=QLab.vt3.T,K_=.024;
 let lit=true,logs=true,busy=false,size=1,fan=0;const seen=new Set();
 const tg=sc.vessel({x:fx,y:fy+10,type:'beaker',w:150,h:150,level:0,label:''});tg.g.children.forEach(c=>c.visible=false);
 const SG=VT.group();SG.position.copy(tg.g.position);const SC=new TH.Group(),FXG=new TH.Group(),flameG=new TH.Group();SG.add(SC);SG.add(FXG);SG.add(flameG);
 const fm=(c,o)=>{const m=new TH.MeshBasicMaterial({color:c,transparent:true,opacity:o});return m};
 [[.85,2.1,0xff7a1a,.8],[.6,1.5,0xffc93a,.9],[.32,.9,0xfff6b0,.95]].forEach(([r,h,c,o],i)=>{const m=VT.add(new TH.ConeGeometry(r,h,16),fm(c,o),0,h/2,0,flameG);m.userData.ph=i});
 const lab=VT.followLabel(()=>new TH.Vector3(SG.position.x,3.3,SG.position.z));lab.style.cssText+=';font-weight:800;color:#2b2350';
 const gX={set innerHTML(v){while(FXG.children.length){const c=FXG.children.pop();c.geometry&&c.geometry.dispose()}}};
 const smokeUp=async()=>{for(let i=0;i<4;i++){const m=VT.add(new TH.SphereGeometry(.3,10,8),fm(0xcccccc,.6),-.5+i*.35,1.2,0,FXG);VT.w.tween(k=>{m.position.y=1.2+k*2.6;m.material.opacity=.6*(1-k);m.scale.setScalar(1+k)},1400)}};
 const fall=(m,y0,y1,ms)=>VT.w.tween(k=>{m.position.y=y0+(y1-y0)*k},ms);
 function scene(){while(SC.children.length){const c=SC.children.pop();c.geometry&&c.geometry.dispose()}
  const A=(g,m,x,y,z)=>VT.add(g,m,x,y,z,SC),M=VT.M;
  if(chal){A(new TH.BoxGeometry(4,.3,2.4),M(0x55688a,.5),0,.15,0);A(new TH.CylinderGeometry(1.6,1.25,.7,28),M(0xd8dde6,.4,.6),0,.65,0);A(new TH.CylinderGeometry(1.45,1.45,.05,28),M(0xf1c84b,.3),0,.95,0);lab.textContent='Oil in a pan on the stove';flameG.position.y=.95}
  else{const s=A(new TH.CylinderGeometry(1.9,1.9,.04,24),new TH.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.15}),0,.02,0);if(logs){[[-.7,.3,-.4],[.7,-.3,.4],[0,.1,0]].forEach((l,i)=>{const c=A(new TH.CylinderGeometry(.24,.24,1.9,10),M(0x8a5a2a,.8),l[0],.38+i*.1,l[1]);c.rotation.z=Math.PI/2;c.rotation.y=l[2]});lab.textContent='Campfire: wood (fuel)'}else lab.textContent='';flameG.position.y=.55}}
 const triD=document.createElement('div');triD.style.cssText='position:absolute;pointer-events:none;right:8px;top:'+(P?'100px':'104px')+';background:rgba(255,255,255,.94);border:3px solid #cfc7ff;border-radius:14px;padding:8px 12px;font:800 '+(P?12:14)+'px Fredoka,system-ui;color:#2b2350;text-align:center;line-height:1.5';stage.querySelector('.d3wrap').appendChild(triD);
 function tri(){if(chal){triD.style.display='none';return}const c=k=>seen.has(k)?'<span style="color:#2e9d5b">✔</span>':'';triD.innerHTML='🔥 <b>FIRE needs</b><br>Fuel '+c('f')+'<br>Oxygen '+c('a')+'<br>Heat '+c('h')}
 let tt=0;VT.loop(()=>{tt+=.2;const k=lit?size*(1+Math.sin(tt)*.05):0;flameG.visible=lit;flameG.scale.set(k*(1+Math.sin(tt*1.7)*.04),Math.max(.001,k)*(1+Math.sin(tt*1.3)*.08),k)});
 const out=async(how)=>{lit=false;L.snd.whoosh&&L.snd.whoosh();smokeUp();await sc.sleep(1500);gX.innerHTML=''};
 sc.use=async k=>{if(busy)return;busy=true;
  if(chal){
   if(k==='lid'){const lg=VT.add(new TH.CylinderGeometry(1.7,1.7,.14,28),VT.M(0x8a97a8,.4,.6),0,3.2,0,FXG);fall(lg,3.2,1.15,700);await sc.sleep(900);lit=false;await sc.sleep(700);L.snd.ok&&L.snd.ok();sc.say('The lid cuts off the oxygen. The fire dies and you stay safe.','ok');api.solved()}
   else if(k==='water'){L.snd.boom&&L.snd.boom();size=1.8;const b=VT.add(new TH.SphereGeometry(.6,14,10),fm(0xffa030,.7),0,1.6,0,FXG);VT.w.tween(kk=>{b.scale.setScalar(1+kk*3);b.material.opacity=.7*(1-kk)},1000);await sc.sleep(1100);gX.innerHTML='';size=1.4;const m='Never use water on an oil fire. The burning oil floats and splashes, spreading the fire. Cut off the oxygen instead.';sc.say(m,'warn');api.nope(m)}
   else if(k==='fan'){size=1.9;L.snd.whoosh&&L.snd.whoosh();await sc.sleep(900);const m='Fanning gives the fire more oxygen. It will get bigger!';sc.say(m,'warn');api.nope(m);await sc.sleep(600);size=1}
   else{const m='Carrying a burning pan is dangerous. You could spill burning oil. Cut off the oxygen where it is.';sc.say(m,'warn');api.nope(m)}
   busy=false;return}
  if(!lit){sc.say('The fire is already out. Light it again to try another way.','');busy=false;return}
  if(k==='fuel'){L.snd.pop&&L.snd.pop();logs=false;scene();await sc.sleep(500);await out();seen.add('f');sc.say('Wood removed: no fuel, so the fire dies.','ok')}
  else if(k==='air'){const j=VT.add(new TH.CylinderGeometry(1.3,1.3,3,24,1,true),VT.glassM(.35),0,4.5,0,FXG);j.position.y=4.5;fall(j,4.5,1.5,800);await sc.sleep(900);size=.4;await sc.sleep(900);await out();gX.innerHTML='';seen.add('a');sc.say('A jar covers the fire: no oxygen, so the fire dies.','ok')}
  else if(k==='heat'){for(let i=0;i<9;i++){const d=VT.add(new TH.SphereGeometry(.12,8,6),fm(0x4aa8ff,.9),-.6+(i%3)*.6,4,(Math.floor(i/3)-1)*.5,FXG);setTimeout(()=>fall(d,4,.3,800),i*60)}L.snd.drop&&L.snd.drop();await sc.sleep(1000);await out();seen.add('h');sc.say('Water cools it down: no heat, so the fire dies.','ok')}
  tri();if(!chal&&seen.size>=3){api.award('did');api.ready()}busy=false};
 sc.relight=()=>{if(busy)return;lit=true;logs=true;size=1;gX.innerHTML='';scene();sc.say('Fire lit again. Try another way to put it out.')};
 const defs=chal?[['water','Water',['bottle','#bfe3ff','#4a90e2']],['lid','Pan lid',['puck','#8a97a8']],['fan','Fan',['puck','#f5c542']],['out','Carry out',['puck','#e5534b']]]:[['fuel','Tongs',['splint']],['air','Glass jar',['bottle','#ffffff','#5a7fb0']],['heat','Water',['bottle','#bfe3ff','#4a90e2']]];
 defs.forEach((d,i)=>sc.tool({x:P?60+i*100:(chal?100:110)+i*110,y:P?492:372,label:d[1],ly:34,scale:1,m3:d[2],use:()=>sc.use(d[0])}));
 scene();tri();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px">${chal?'<b>A pan of cooking oil is on fire.</b> Drag the safe tool onto it.':'<b>Put the fire out three different ways.</b> Drag a tool onto the fire.'}</p><div class="row" style="flex-wrap:wrap">${defs.map(d=>`<button data-u="${d[0]}">${d[1]}</button>`).join('')}${chal?'':'<button id="rl">🔥 Light it again</button>'}</div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Take away fuel, oxygen and heat once each to unlock the next step.</p>'}`;
 api.ctrl.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>sc.use(b.dataset.u));if(!chal)api.ctrl.querySelector('#rl').onclick=()=>sc.relight();
 sc.say(chal?'Think: which one is safe for an oil fire?':'A fire needs three things. Take one away.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A campfire with a jar, a water bucket and tongs to put it out'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?340:285,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?24:19,1.6);
  const ov={vessel:vt.vessel,tool:vt.tool,burner:vt.burner,puff:vt.puff,flash:vt.flash,deselect:vt.deselect,select:vt.select};
  const s3=new Proxy(sc0,{get:(t,k)=>k in ov?ov[k]:t[k],set:(t,k,v)=>{t[k]=v;return true}});
  const orig=L.scene;L.scene=()=>s3;
  try{build2(api)}finally{L.scene=orig}
  sc0.auto2=vt.auto;sc0.auto=vt.auto;
  w.toolScreen=i=>w.toScreen(w.local(vt.tools[i].g.position));w.vesselScreen=i=>w.toScreen(w.local(vt.vessels[i].g.position.clone().add(new T.Vector3(0,vt.vessels[i].hh*.6,0))));
  w.dbg=()=>({tools:vt.tools.length,vessels:vt.vessels.length,busy:vt.tools.map(t=>t.busy)});
  stage._w3=w;stage._vt=vt;ready();
 }).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
};
QLab.register({
id:'c8_firetriangle',code:'8-C4',title:'What does fire need?',grade:8,subject:'Chemistry',emoji:'🔥',
hook:{title:'A candle goes out when you cover it with a glass. Why?',text:'Fire needs three things at once. Remove any one and the fire goes out. Switch them on and off to see.'},
prior:'Nothing! You only need to have seen a candle burn.',
guess:{q:'You cover a burning candle with a glass jar. What happens?',options:['It burns brighter','It goes out after some time','Nothing changes','It burns for ever'],answer:1,hint:'Something in the air inside the jar gets used up.',after:'Try it with the switches.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.use('fuel'),'Take the wood away: no fuel, the fire dies.',900],[S=>S.relight(),'Light it again.',600],[S=>S.use('air'),'Cover it with a jar: no oxygen, the fire dies.',900],[S=>S.relight(),'Light it again.',600],[S=>S.use('heat'),'Pour water: it cools and the fire dies.',900]],
why:['Fire needs <b>three things</b>: fuel (something to burn), oxygen (from air) and enough heat. This is the <span class="word">fire triangle</span>.','Remove any one and the fire goes out. Covering with a lid or blanket removes oxygen. Water removes heat. Clearing away the wood removes fuel.','<b>Water is not safe for every fire</b>: not for oil or petrol fires, and not for electrical fires.','To put out a fire quickly, choose the method that removes the right side of the triangle.'],
check:[{q:'Which is NOT needed for a fire?',options:['Fuel','Oxygen','Heat','Water'],answer:3,why:'Water usually puts fire out. The three needs are fuel, oxygen and heat.',hint:'Look at the triangle.'},
 {q:'A fire blanket puts out a fire by…',options:['Adding fuel','Cutting off oxygen','Adding heat','Making it windy'],answer:1,why:'It covers the fire so air cannot reach it.',hint:'Which side of the triangle does a cover remove?'},
 {q:'Which fire must NOT be put out with water?',options:['Paper','Wood','Burning oil','Dry leaves'],answer:2,why:'Water makes burning oil splash and spread.',hint:'Oil floats on water.'}],
challenge:{text:'A pan of cooking oil is on fire. Choose the <b>safe</b> way to put it out.',win:'Cover with a lid. Without oxygen the fire dies, and you stay safe.'},
real:['Fire extinguishers use foam, powder or CO₂ to cut off oxygen.','Firefighters create a gap in forests to remove the fuel.','A campfire dies down if you stop adding wood.'],
words:{Fuel:'Something that can burn.',Oxygen:'The gas in air that fire needs.','Fire triangle':'Fuel, oxygen and heat together.',Combustion:'Burning.'}
});
})();
