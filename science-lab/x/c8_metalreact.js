(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:chal?'Five metals to rank from most to least reactive':'A burner and a trough of water with five metal samples to test'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const MET=[['Sodium','Na','#c9d1d9'],['Magnesium','Mg','#dfe4ea'],['Iron','Fe','#9aa4ad'],['Copper','Cu','#d98a4b'],['Gold','Au','#f2c230']];
 const AIR={Sodium:'Tarnishes within seconds. Must be kept in oil.',Magnesium:'Burns with a dazzling white flame and leaves white ash (magnesium oxide).',Iron:'Slowly rusts in moist air. Needs days.',Copper:'Slowly turns dull, then green, over months.',Gold:'No change at all.'};
 const WAT={Sodium:'Fizzes wildly, darts about, can catch fire. VERY violent.',Magnesium:'Almost nothing in cold water. Bubbles slowly in hot water.',Iron:'No reaction in cold water.',Copper:'No reaction.',Gold:'No reaction.'};
const metalDraw=m=>['slab',m[2]];
 if(chal){
  const order=[];const sx=P?[60,150,240,330,330]:[0];
  const slotW=P?64:110,sy=P?120:150;let busy=false;
  const slots=[];for(let i=0;i<5;i++){const x=P?(60+(i%3)*150):(120+i*130),y=P?(i<3?150:260):170;slots.push([x,y])}
  const slotD=document.createElement('div');slotD.style.cssText='position:absolute;pointer-events:none;left:8px;right:8px;top:'+(P?'96px':'100px')+';display:flex;gap:6px;justify-content:center;flex-wrap:wrap';stage.querySelector('.d3wrap').appendChild(slotD);
  const draw=()=>{slotD.innerHTML='';for(let i=0;i<5;i++){const d=document.createElement('div');d.style.cssText='min-width:'+(P?'58px':'96px')+';padding:6px 6px;border-radius:12px;background:rgba(255,255,255,.92);border:3px '+(order[i]?'solid':'dashed')+' #cdb8ff;font:800 '+(P?11:13)+'px Fredoka,system-ui;color:#2b2350;text-align:center';d.innerHTML='<span style="color:#7a5cf0">'+(i+1)+'</span> '+(order[i]||(i===0?'most':i===4?'least':'?'));slotD.appendChild(d)}};
  const tg=sc.vessel({x:W/2,y:P?330:300,type:'beaker',w:150,h:90,level:0,label:'Drop metals here'});tg.g.children.forEach(c=>{if(c!==tg.hit)c.visible=false});
  sc.rank=async n=>{if(busy||order.includes(n))return;order.push(n);L.snd.pop&&L.snd.pop();draw();if(order.length===5){busy=true;await sc.sleep(500);if(order.join()===MET.map(x=>x[0]).join()){L.snd.ok&&L.snd.ok();sc.say('Correct: Sodium, Magnesium, Iron, Copper, Gold.','ok');api.solved()}else{const m='Not quite. The most reactive burns or fizzes fastest; the least reactive shows no change. Start again.';L.snd.no&&L.snd.no();sc.say(m,'warn');api.nope(m);order.length=0;draw()}busy=false}};
  sc.reset=()=>{order.length=0;draw()};
  MET.forEach((m,i)=>sc.tool({x:P?(i<3?70+i*130:135+(i-3)*130):130+i*130,y:P?(i<3?452:520):372,label:m[0],ly:34,scale:1,m3:metalDraw(m),use:()=>sc.rank(m[0])}));
  api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Rank the metals from MOST to LEAST reactive.</b> Drag each metal onto the slots in order.</p><div class="row" style="flex-wrap:wrap">${MET.map(m=>`<button data-r="${m[0]}">${m[0]}</button>`).join('')}<button id="rs">↺ Start again</button></div>`;
  api.ctrl.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>sc.rank(b.dataset.r));api.ctrl.querySelector('#rs').onclick=()=>sc.reset();draw();sc.say('Which metal is most reactive? Put it first.');return}
 // learn: burner dish + water trough
 const by=P?300:285,bx=P?110:210,wx=P?290:520;
 const dish=sc.vessel({x:bx,y:by,type:'beaker',w:P?120:130,h:P?60:70,level:0,label:''});
 const trough=sc.vessel({x:wx,y:by,type:'beaker',w:P?140:190,h:P?110:120,level:.6,color:'#cde9f9',label:'Cold water'});
 const TH=QLab.vt3.T,FXW=VT.group();let piece=null,pl=null;
 const fall=(m,y0,y1,ms)=>VT.w.tween(k=>{m.position.y=y0+(y1-y0)*k},ms);
 const clearFX=()=>{while(FXW.children.length){const c=FXW.children.pop();c.geometry&&c.geometry.dispose()}if(pl){pl.remove();pl=null}};
 const flameG=VT.group();flameG.position.copy(dish.g.position);[[.5,1.2,0xff7a1a,.8],[.32,.8,0xffc93a,.9]].forEach(([r,h,c,o])=>VT.add(new TH.ConeGeometry(r,h,14),new TH.MeshBasicMaterial({color:c,transparent:true,opacity:o}),0,.25+h/2,0,flameG));
 let ft=0;VT.loop(()=>{ft+=.25;flameG.scale.set(1,1+Math.sin(ft)*.08,1)});
 const bl=VT.followLabel(()=>new TH.Vector3(dish.g.position.x,-.8,dish.g.position.z+.9));bl.textContent='Burner: heat in air';
const done={};let busy=false;
 sc.run=async(n,test)=>{if(busy)return;const m=MET.find(x=>x[0]===n);busy=true;clearFX();
  const air=test==='air',base=air?dish:trough,px=base.g.position.x,pz=base.g.position.z,py=air?.45:trough.hh*.95*.6-.15;
  const col=new TH.Color(m[2]);piece=VT.add(new TH.BoxGeometry(.9,.45,.45),VT.M(m[2],.4,.5),px,py+3,pz,FXW);
  pl=VT.followLabel(()=>new TH.Vector3(piece.position.x,piece.position.y+.55,piece.position.z));pl.textContent=m[1];
  fall(piece,py+3,py,700);L.snd.drop&&L.snd.drop();await sc.sleep(800);
  const tint=(c,ms)=>VT.w.tween(k=>piece.material.color.copy(col).lerp(new TH.Color(c),k),ms);
  if(air){
   if(n==='Sodium'){tint('#8a8f96',700);await sc.sleep(900)}
   else if(n==='Magnesium'){L.snd.boom&&L.snd.boom();const f=VT.add(new TH.SphereGeometry(.5,16,12),new TH.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false}),px,py+.4,pz,FXW);VT.w.tween(k=>{f.scale.setScalar(1+k*3);f.material.opacity=.95-.6*k},700);await sc.sleep(900);tint('#f2f2f2',300);await sc.sleep(400)}
   else if(n==='Iron'){tint('#b4562a',1600);await sc.sleep(1700)}
   else if(n==='Copper'){tint('#6fae8f',1600);await sc.sleep(1700)}
   else await sc.sleep(900)}
  else{
   if(n==='Sodium'){L.snd.fizz&&L.snd.fizz();trough.bubbles&&trough.bubbles(1800,14,'#fff');for(let k=0;k<8;k++){const nx=px+(Math.random()-.5)*trough.hw*.024*1.4,nz=pz+(Math.random()-.5)*trough.hw*.024;const x0=piece.position.x,z0=piece.position.z;VT.w.tween(kk=>{piece.position.x=x0+(nx-x0)*kk;piece.position.z=z0+(nz-z0)*kk},250);await sc.sleep(260)}const f=VT.add(new TH.SphereGeometry(.5,16,12),new TH.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.8,depthWrite:false}),piece.position.x,py+.5,piece.position.z,FXW);VT.w.tween(k=>{f.scale.setScalar(1+k*3);f.material.opacity=.8*(1-k)},800);await sc.sleep(800)}
   else if(n==='Magnesium'){trough.bubbles&&trough.bubbles(1200,3,'#fff');await sc.sleep(1300)}
   else await sc.sleep(900)}
  const msg=(air?AIR[n]:WAT[n]);sc.say(`${n}: ${msg}`,'ok');done[n+test]=1;
  if(!chal&&Object.keys(done).length>=8){api.award('did');api.ready()}busy=false};
 const sel={m:'Sodium'};
 MET.forEach((m,i)=>sc.tool({x:P?(i<3?70+i*130:135+(i-3)*130):80+i*80,y:P?(i<3?452:520):372,label:m[0],ly:34,scale:1,m3:metalDraw(m),use:v=>sc.run(m[0],v===trough?'wat':'air')}));
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag a metal onto the flame dish or the water trough.</b></p><div class="row" style="flex-wrap:wrap">${MET.map(m=>`<button data-m="${m[0]}">${m[0]}</button>`).join('')}</div><div class="row"><button class="pri" id="ta">🔥 Heat in air</button><button class="pri" id="tw">💧 Drop in water</button></div><p style="font-size:13px;margin:4px 0 0">⚠️ Virtual only. Never try sodium or magnesium at home.</p><p class="lockhint" style="margin:6px 0 0;text-align:left">Run 8 of the 10 tests to unlock the next step.</p>`;
 api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{sel.m=b.dataset.m;api.ctrl.querySelectorAll('[data-m]').forEach(x=>x.className=x===b?'pri':'');sc.say(sel.m+' selected. Choose a test.')});
 api.ctrl.querySelector('#ta').onclick=()=>sc.run(sel.m,'air');api.ctrl.querySelector('#tw').onclick=()=>sc.run(sel.m,'wat');
 sc.say('Pick a metal and test it in flame or in water.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A burner and a trough of water with five metal samples to test'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?300:285,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:19,1.6);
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
id:'c8_metalreact',code:'8-C3',title:'Metals in air and water: who is most reactive?',grade:8,subject:'Chemistry',emoji:'⚗️',
hook:{title:'Gold stays shiny for ever. Iron rusts. Sodium must be kept in oil. Why?',text:'Metals differ in how eagerly they react. This is a virtual lab, because some of these metals are far too dangerous to try at home.'},
prior:'Know that iron rusts.',
guess:{q:'Which metal reacts the most with air and water?',options:['Gold','Copper','Iron','Sodium'],answer:3,hint:'It is stored under oil to keep it away from air and water.',after:'Test five metals.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.run('Sodium','wat'),'Sodium in water: it fizzes and darts about. Very violent.',500],[S=>S.run('Magnesium','air'),'Magnesium in a flame: a dazzling white light.',500],[S=>S.run('Iron','air'),'Iron only rusts slowly.',500],[S=>S.run('Gold','wat'),'Gold: nothing happens at all.',500]],
why:['Metals differ in how readily they react. This order is the start of the <span class="word">reactivity series</span>.','<b>Sodium</b> reacts violently with water. <b>Magnesium</b> burns brilliantly in air. <b>Iron</b> rusts slowly. <b>Copper</b> tarnishes slowly. <b>Gold</b> hardly reacts at all.','Very reactive metals are stored carefully (sodium under oil). Unreactive metals like gold and platinum stay shiny, which is why they are used in jewellery.','When a metal burns in air it joins with oxygen to make a metal <b>oxide</b>.'],
check:[{q:'Which metal is stored under oil?',options:['Gold','Copper','Sodium','Iron'],answer:2,why:'Sodium reacts with air and water, so oil protects it.',hint:'It was the most violent in water.'},
 {q:'Magnesium burns in air and gives…',options:['A white ash, magnesium oxide','Water','Gold','Smoke only'],answer:0,why:'Magnesium joins with oxygen to make white magnesium oxide.',hint:'You saw the dazzling flame.'},
 {q:'Why is gold used for jewellery that lasts for ever?',options:['It is cheap','It hardly reacts with air or water','It is a gas','It is magnetic'],answer:1,why:'Gold is very unreactive, so it never rusts or tarnishes.',hint:'Gold showed no change.'}],
challenge:{text:'Click the five metals in order from <b>most reactive</b> to <b>least reactive</b>.',win:'Na, Mg, Fe, Cu, Au. You rebuilt the start of the reactivity series.'},
real:['Iron objects are painted or galvanised because iron rusts.','Aluminium foil does not corrode easily because a thin oxide layer protects it.','Gold and silver coins found in old shipwrecks still shine, while iron ones have rusted away.'],
words:{Reactivity:'How eagerly a metal reacts.',Oxide:'A compound of a metal with oxygen.',Tarnish:'A dull layer on a metal surface.','Reactivity series':'Metals listed from most to least reactive.'}
});
})();
