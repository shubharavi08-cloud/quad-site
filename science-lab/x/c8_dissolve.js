(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A beaker of 100 mL water with a salt spoon, burner, ice and thermometer'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const LIM={20:32,30:46,40:64,50:85,60:110,70:138,80:169};
 const mx=P?150:260,my=P?330:340,bw=P?150:170,bh=P?190:200;
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:.6,label:'100 mL water'});
 const TH=QLab.vt3.T,hwW=bw/2*.024,topY=jar.hh*.95*.6,KG=VT.group();KG.position.copy(jar.g.position);
 const gD=new TH.Group(),gC=new TH.Group();KG.add(gD);KG.add(gC);
 const thW=VT.group();thW.position.set(jar.g.position.x+hwW+1.2,0,jar.g.position.z);
 VT.add(new TH.CylinderGeometry(.09,.09,jar.hh*1.05,12),VT.glassM(.5),0,jar.hh*.55,0,thW);VT.add(new TH.SphereGeometry(.16,12,8),VT.M(0xe5484d,.3),0,.1,0,thW);
 const mercM=VT.add(new TH.CylinderGeometry(.045,.045,1,8),VT.M(0xe5484d,.3),0,.1,0,thW);
 const tval=VT.followLabel(()=>new TH.Vector3(thW.position.x,jar.hh*1.2,thW.position.z));tval.style.cssText+=';color:#2b2350;font-weight:900';
 const info=VT.followLabel(()=>new TH.Vector3(jar.g.position.x,-1.35,jar.g.position.z+hwW+.5));info.style.cssText+=';white-space:pre;text-align:center;color:#4b3fd1;font-weight:800';
 let Tm=20,added=0,warmed=false,tried=new Set(),busy=false;let dots=[];
 function draw(){const lim=LIM[Tm],dis=Math.min(added,lim),bot=added-dis;
  const mh=Math.max(.05,(Tm-10)/80*jar.hh*.95);mercM.scale.y=mh;mercM.position.y=.1+mh/2;tval.textContent=Tm+' °C';
  while(gC.children.length){const c=gC.children.pop();c.geometry.dispose()}
  const nc=Math.min(40,Math.round(bot/2));for(let i=0;i<nc;i++){const m=VT.add(new TH.BoxGeometry(.22,.16,.22),VT.M(0xffffff,.3),((i*37)%100/100-.5)*hwW*1.5,.1+Math.floor(i/10)*.17,((i*53)%100/100-.5)*hwW*1.4,gC);m.rotation.y=i}
  const nd=Math.min(46,Math.round(dis/3));while(dots.length<nd){const c=VT.add(new TH.SphereGeometry(.07,8,6),VT.M(0x7a5cf0,.3),0,0,0,gD),o={c,x:(Math.random()-.5)*hwW*1.5,y:.5+Math.random()*(topY-.7),z:(Math.random()-.5)*hwW*1.5,vx:(Math.random()-.5)*.012,vy:(Math.random()-.5)*.012,vz:(Math.random()-.5)*.012};dots.push(o)}
  while(dots.length>nd){const o=dots.pop();gD.remove(o.c)}
  info.textContent=`Limit at ${Tm} °C: ${lim} g\nAdded ${added} g · dissolved ${dis} g · on bottom ${bot} g`;
  return {lim,dis,bot}}
 function say(){const {bot}=draw();sc.say(bot>0?'Saturated! No more can dissolve. The extra sinks.':added===0?'Clear water.':'Unsaturated: it can still dissolve more.')}
 VT.loop(()=>{dots.forEach(o=>{o.x+=o.vx;o.y+=o.vy;o.z+=o.vz;if(Math.abs(o.x)>hwW*.8)o.vx*=-1;if(Math.abs(o.z)>hwW*.8)o.vz*=-1;if(o.y<.4||o.y>topY-.2)o.vy*=-1;o.c.position.set(o.x,o.y,o.z)})});
 sc.add=async()=>{if(busy||added>=300)return;busy=true;jar.drop('#f4efe0');await sc.sleep(700);
  added+=10;const r=draw();if(r.bot>0)tried.add(Tm);say();if(r.bot>0&&tried.size===1)api.coach('info','Saturated','Now raise the temperature and watch what happens.');busy=false};
 sc.setT=d=>{if(busy)return;const before=draw();Tm=Math.max(20,Math.min(80,Tm+d));const r=draw();say();if(before.bot>0&&r.bot<before.bot&&added>0){warmed=true;L.snd.ok&&L.snd.ok();api.coach('ok','Look at that!','Warm water holds more. Solid from the bottom dissolved.')}
  if(!chal&&tried.size>=1&&warmed){api.award('did');api.ready()}};
 sc.reset=()=>{if(busy)return;added=0;Tm=20;say()};
 sc.check=()=>{const r=draw();let m=null;if(added!==100)m='You have added '+added+' g. You need exactly 100 g in the water.';else if(r.bot>0)m='Some salt is still on the bottom. Warm the water until it all dissolves.';else if(Tm>60)m='It dissolves, but you used too much heat. Try a lower temperature.';
  if(m){L.snd.no&&L.snd.no();sc.say(m,'warn');api.nope(m)}else{L.snd.ok&&L.snd.ok();sc.say('100 g dissolved at '+Tm+' °C. Nothing on the bottom.','ok');api.solved()}};
 sc.tool({x:P?50:470,y:P?492:372,label:'Salt +10 g',ly:34,scale:1,m3:['spoon','#f4efe0'],use:()=>sc.add()});
 sc.tool({x:P?150:570,y:P?492:372,label:'Burner +10°',ly:34,scale:1,m3:['burner'],use:()=>sc.setT(10)});
 sc.tool({x:P?250:670,y:P?492:372,label:'Ice −10°',ly:34,scale:1,m3:['puck','#bfe6ff'],use:()=>sc.setT(-10)});
 if(chal)sc.tool({x:P?350:370,y:P?492:372,label:'Check',ly:34,scale:1,m3:['puck','#2e9d5b'],use:()=>sc.check()});
 draw();say();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px">${chal?'<b>Dissolve exactly 100 g with nothing left on the bottom, at the lowest temperature you can (60 °C or less).</b> Then press Check.':'<b>Drag the salt spoon into the beaker</b> until it is saturated, then <b>warm it</b> with the burner.'}</p><div class="row" style="flex-wrap:wrap"><button class="pri" id="ad">🥄 Salt +10 g</button><button id="hb">🔥 +10 °C</button><button id="ib">🧊 −10 °C</button><button id="rs">↺ Start again</button>${chal?'<button class="pri" id="ck">✔ Check</button>':''}</div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Make it saturated, then warm it so the solid dissolves.</p>'}`;
 const q=s=>api.ctrl.querySelector(s);q('#ad').onclick=()=>sc.add();q('#hb').onclick=()=>sc.setT(10);q('#ib').onclick=()=>sc.setT(-10);q('#rs').onclick=()=>sc.reset();if(chal)q('#ck').onclick=()=>sc.check()};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A beaker of 100 mL water with a salt spoon, burner, ice and thermometer'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?330:340,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:19,1.6);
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
id:'c8_dissolve',code:'8-C2',title:'Dissolve and saturate',grade:8,subject:'Chemistry',emoji:'🥄',
hook:{title:'Can a glass of water hold unlimited sugar or salt?',text:'Stir spoon after spoon into water. At some point the solid stops disappearing. Find out when, and how heat changes it.'},
prior:'Know that sugar disappears when you stir it into tea.',
guess:{q:'You keep adding a white salt to 100 mL of water. What happens?',options:['It always dissolves, no matter how much','It dissolves up to a limit, then the rest sinks','Nothing dissolves','It turns into water'],answer:1,hint:'A glass can only hold so much, like a bag can only hold so many books.',after:'Add spoonfuls and watch the bottom of the beaker.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>{S.add()},'Add a spoon of salt. It dissolves.',900],[S=>{S.add()},'Keep adding.',700],[S=>{S.add()},'And again.',700],[S=>{S.add()},'Soon it cannot dissolve any more. It is saturated. Salt sinks.',900],[S=>S.setT(10),'Now warm the water. The solid on the bottom starts to dissolve.',900],[S=>S.setT(10),'Warm water holds more.',900]],
why:['A <span class="word">solution</span> is a solute (what dissolves) mixed into a solvent (what does the dissolving). Here the salt is the solute and the water is the solvent.','Water can hold only a certain amount of solute at one temperature. When it is full, the solution is <b>saturated</b>.','Extra solid just sinks to the bottom. It is not lost. It is simply not dissolved.','For most solids, <b>hotter water dissolves more</b>. That is why sugar goes into hot tea faster and in larger amounts.'],
check:[{q:'The water holds as much salt as it can, and the rest sinks. The solution is…',options:['Unsaturated','Saturated','Empty','Pure water'],answer:1,why:'Saturated means no more solute can dissolve at that temperature.',hint:'Look at the message below the beaker.'},
 {q:'You warm a saturated solution that has solid on the bottom. What happens?',options:['More solid appears','Some or all of the solid dissolves','Nothing changes','The water disappears'],answer:1,why:'Hot water can hold more of most solids.',hint:'You did this in the experiment.'},
 {q:'In salt water, which one is the solvent?',options:['Salt','Water','Both','Neither'],answer:1,why:'The solvent does the dissolving. Water is the solvent.',hint:'The solvent is usually the larger part.'}],
challenge:{text:'Dissolve exactly <b>100 g</b> of the salt in 100 mL of water, with <b>nothing left on the bottom</b>, using the <b>lowest temperature</b> possible (60 °C or less).',win:'Well done. At 60 °C the water can hold 110 g, so 100 g just fits.'},
real:['Sugar dissolves better in hot tea than in cold lemonade.','Sea water is a solution. Salt farms dry it to get salt.','Fish need oxygen dissolved in water. Warm water holds less dissolved oxygen.'],
words:{Solute:'What dissolves.',Solvent:'What does the dissolving, like water.',Solution:'A solute fully mixed in a solvent.',Saturated:'Holding as much solute as possible.'}
});
})();
