(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A beaker of salt water with a funnel, burner and cold lid, and a collecting beaker'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const mx=P?120:250,my=P?320:340,bw=P?140:160,bh=P?130:140;
 const rx=P?300:560,rw=P?110:120,rh=P?100:110;
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:.55,color:'#cde9f9',label:'Salt water'});
 const rec=sc.vessel({x:rx,y:my,type:'beaker',w:rw,h:rh,level:0,color:'#cde9f9',label:'Collected'});
 const TH=QLab.vt3.T,Mt=VT.M,hwJ=jar.hw*.024,hwR=rec.hw*.024;
 const gD=new TH.Group(),gF=new TH.Group();jar.g.parent.add(gD);jar.g.parent.add(gF);gD.position.copy(jar.g.position);gF.position.copy(jar.g.position);
 const msgL=VT.followLabel(()=>new TH.Vector3(rec.g.position.x,rec.hh+1.6,rec.g.position.z));msgL.style.cssText+=';font-weight:900;color:#c0392b;display:none';
 const lidG=VT.group();lidG.position.copy(jar.g.position);lidG.position.y=jar.hh+.02;jar.g.parent.add(lidG);
 {const lm=VT.add(new TH.SphereGeometry(hwJ+.2,24,10,0,Math.PI*2,0,Math.PI/2),Mt(0xbfe6ff,.2),0,0,0,lidG);lm.material.transparent=true;lm.material.opacity=.55;lm.scale.y=.55;VT.add(new TH.TorusGeometry(hwJ+.2,.05,8,28),Mt(0x2a7fb0,.4),0,0,0,lidG).rotation.x=Math.PI/2;
  VT.add(new TH.SphereGeometry(.12,10,8),Mt(0x2a7fb0,.4),0,hwJ*.55+.1,0,lidG)}
 lidG.visible=false;
 const lidL=VT.followLabel(()=>new TH.Vector3(jar.g.position.x,jar.hh+hwJ*.6+.9,jar.g.position.z));lidL.textContent='cold lid';lidL.style.cssText+=';font-weight:800;color:#2a7fb0;display:none';
 const flame=VT.group();flame.position.set(jar.g.position.x,0,jar.g.position.z+hwJ+.5);jar.g.parent.add(flame);
 VT.add(new TH.CylinderGeometry(.35,.4,.25,14),Mt(0x8a96a8,.4,.5),0,.12,0,flame);
 const fl1=VT.add(new TH.ConeGeometry(.3,.9,12),new TH.MeshBasicMaterial({color:0xff8a1f}),0,.7,0,flame),fl2=VT.add(new TH.ConeGeometry(.16,.55,10),new TH.MeshBasicMaterial({color:0xffe27a}),0,.55,0,flame);flame.visible=false;
 let heat=0,filt=false,lid=false,coll=0,busy=false,fnl=null;const ions=[];
 VT.loop(()=>{const t=performance.now()/600;ions.forEach((o,i)=>{o.c.position.set(o.x+Math.sin(t+i)*.06,o.y+Math.cos(t*1.3+i)*.05,o.z+Math.cos(t+i*2)*.06)});if(flame.visible){fl1.scale.y=1+Math.sin(t*9)*.15;fl2.scale.y=1+Math.cos(t*11)*.2}});
 function draw(){const lvl=.55*(1-heat/10);jar.setLevel(lvl,500);
  while(gD.children.length){const c=gD.children.pop();c.geometry&&c.geometry.dispose()}ions.length=0;
  if(lvl>.04&&heat<10){const top=jar.hh*lvl;for(let i=0;i<14;i++){const c=VT.add(new TH.SphereGeometry(.07,8,6),Mt(0xffffff,.3),0,0,0,gD);ions.push({c,x:((i*37)%100/100-.5)*hwJ*1.4,y:.3+((i*23)%100/100)*Math.max(.2,top-.5),z:((i*53)%100/100-.5)*hwJ*1.3})}}
  const salt=heat>=10?10:heat>7?(heat-7)*3:0,crys=Math.round(salt/10*14);for(let i=0;i<crys;i++){const m=VT.add(new TH.BoxGeometry(.22,.18,.22),Mt(0xffffff,.3),((i*37)%100/100-.5)*hwJ*1.5,.12+Math.floor(i/7)*.19,((i*53)%100/100-.5)*hwJ*1.4,gD);m.rotation.y=i}
  lidG.visible=lid;lidL.style.display=lid?'':'none';
  rec.setLevel(Math.min(.75,coll/10*.6+(filt?.35:0)),600)}
 const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 function steam(){for(let i=0;i<5;i++){const m=VT.add(new TH.SphereGeometry(.16,10,8),Mt(0xffffff,.9),(i-2)*hwJ*.3,0,0,gF);m.material.transparent=true;const y0=jar.hh*(.55*(1-heat/10))+.2,y1=lid?jar.hh+.3:jar.hh+2.2;setTimeout(()=>raf({ms:1500,fn:k=>{m.position.y=y0+(y1-y0)*k;m.material.opacity=.7*(1-k)}}),i*90);setTimeout(()=>{gF.remove(m)},1800)}}
 sc.filter=async()=>{if(busy)return;busy=true;L.snd.whoosh&&L.snd.whoosh();
  fnl=VT.group();fnl.position.set(rec.g.position.x,rec.hh+.1,rec.g.position.z);jar.g.parent.add(fnl);
  {const c=VT.add(new TH.ConeGeometry(.9,.9,24,1,true),Mt(0xf4efe0,.8),0,.65,0,fnl);c.rotation.x=Math.PI;c.material.side=TH.DoubleSide;VT.add(new TH.CylinderGeometry(.08,.08,.3,10),Mt(0xcfd8e6,.3),0,.05,0,fnl)}
  const fl=VT.followLabel(()=>new TH.Vector3(rec.g.position.x,rec.hh+1.7,rec.g.position.z));fl.textContent='filter paper';fl.style.cssText+=';font-weight:800';
  filt=true;jar.setLevel(.08,900);await sc.sleep(1100);draw();
  for(let i=0;i<4;i++){const d=VT.add(new TH.SphereGeometry(.06,8,6),Mt(0xaed6f1,.2),rec.g.position.x+(i-1.5)*.06,rec.hh,rec.g.position.z,jar.g.parent);raf({ms:500,fn:k=>{d.position.y=rec.hh*(1-k*.6)}});setTimeout(()=>jar.g.parent.remove(d),600)}
  msgL.textContent='still salty!';msgL.style.display='';
  sc.say('The salt went right through the paper. Filtering does not work here.','warn');api.coach('warn','Still salty','The salt is dissolved. Its pieces are too small to be caught. Try heating instead.');await sc.sleep(900);jar.g.parent.remove(fnl);fl.style.display='none';msgL.style.display='none';busy=false};
 sc.lid=()=>{if(busy)return;lid=true;L.snd.pop&&L.snd.pop();draw();sc.say('Cold lid on. It will catch the steam.','')};
 sc.heat=async()=>{if(busy)return;if(heat>=10){sc.say('All the water is gone. Salt crystals are left.','');return}busy=true;L.snd.fizz&&L.snd.fizz();
  flame.visible=true;steam();heat++;if(lid)coll=Math.min(10,coll+1);draw();await sc.sleep(1200);flame.visible=false;
  if(heat>=10){L.snd.ok&&L.snd.ok();sc.say('All the water evaporated. White salt crystals are left!'+(lid?' The cold lid caught the steam as pure water.':''),'ok');
   if(!chal&&filt){api.award('did');api.ready()}else if(!chal)api.coach('ok','Salt crystals!','Now also try the filter to see why it does not work here.')}else sc.say(`Heating for ${heat} minute${heat>1?'s':''}. The water is evaporating (${heat*10}%).`);busy=false};
 sc.reset=()=>{if(busy)return;heat=0;filt=false;lid=false;coll=0;draw();sc.say('Fresh salt water. Choose a tool.')};
 sc.check=()=>{if(heat<10){const m='Keep heating until all the water has gone.';sc.say(m,'warn');return api.nope(m)}if(!lid||coll<5){const m='You got the salt, but the steam escaped. Add the cold lid before you heat, to catch the water.';sc.say(m,'warn');return api.nope(m)}L.snd.ok&&L.snd.ok();sc.say('Salt AND clean water. That is how sea water can be made drinkable.','ok');api.solved()};
 const tl=[['filter','Funnel',[(g)=>{const c=VT.add(new (QLab.vt3.T).ConeGeometry(.5,.6,20,1,true),VT.M(0xf4efe0,.8),0,.6,0,g);c.rotation.x=Math.PI;c.material.side=QLab.vt3.T.DoubleSide;VT.add(new (QLab.vt3.T).CylinderGeometry(.06,.06,.3,8),VT.M(0xcfd8e6,.3),0,.15,0,g)}],()=>sc.filter()],['heat','Burner',['burner'],()=>sc.heat()],['lid','Cold lid',['puck','#bfe6ff'],()=>sc.lid()]];
 const use=chal?tl.filter(d=>d[0]!=='filter'):tl;
 use.forEach((d,i)=>sc.tool({x:P?60+i*110:110+i*120,y:P?492:430,label:d[1],ly:34,scale:1,m3:d[2],use:d[3]}));
 if(chal)sc.tool({x:P?60+2*110:110+2*120,y:P?492:430,label:'Check',ly:34,scale:1,m3:['puck','#2e9d5b'],use:()=>sc.check()});
 draw();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px">${chal?'<b>Get the salt AND the water.</b> Put the cold lid on first, heat until dry, then Check.':'<b>Drag a tool onto the beaker.</b> Try the funnel first, then the burner.'}</p><div class="row" style="flex-wrap:wrap">${chal?'':'<button data-t="filter">🧻 Funnel</button>'}<button class="pri" data-t="heat">🔥 Heat 1 minute</button><button data-t="lid">🧊 Cold lid</button><button id="rs">↺ Start again</button>${chal?'<button class="pri" id="ck">✔ Check</button>':''}</div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Try the funnel, then heat until the water is gone.</p>'}`;
 api.ctrl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>sc[b.dataset.t]());api.ctrl.querySelector('#rs').onclick=()=>sc.reset();if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();
 sc.say(chal?'Add the cold lid first, then heat.':'Sea water has salt in it. Can a filter take it out?')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A beaker of salt water with a funnel, burner and cold lid, and a collecting beaker'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?330:300,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:20,1.6);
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
id:'c8_evap',code:'8-C2',title:'Get salt (and water) back from salt water',grade:8,subject:'Chemistry',emoji:'🧂',
hook:{title:'Sea water has salt in it. How do we get the salt out?',text:'Try a filter first. Then try heating. Can you save the water too?'},
prior:'Know that filter paper catches sand from muddy water.',
guess:{q:'You pour salt water through filter paper. What comes out?',options:['Pure water only','Salt water, unchanged','Only salt','Nothing'],answer:1,hint:'The salt is dissolved, so it is in tiny pieces smaller than the holes of the paper.',after:'Test it on the bench.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.filter(),'Filter first. The salt passes right through.',1100],[S=>S.reset(),'Start again. Heat the salt water instead.',700],[S=>S.heat(),'The water evaporates.',900],[S=>{S.heat();S.heat()},'Keep heating.',2600],[S=>{S.heat()},'Salt stays behind as crystals.',1600]],
why:['Salt dissolved in water is in <b>tiny pieces</b>. They are smaller than the holes in filter paper, so filtering cannot separate them.','When you heat the solution the water <b>evaporates</b> (turns to a gas). The salt does not evaporate, so it stays behind as crystals.','If you catch the steam on a cold surface it turns back into water. This is <span class="word">condensation</span>. Doing both together is simple <span class="word">distillation</span>.','Pick the method by looking at what is mixed: filtering for undissolved solids, evaporating for dissolved solids.'],
check:[{q:'Can you filter dissolved salt out of water?',options:['Yes, easily','No, the salt passes through','Only with hot water','Only with sand'],answer:1,why:'Dissolved particles are too small to be caught by the paper.',hint:'You tried this first.'},
 {q:'When salt water is heated until it is dry, what is left?',options:['Water','Salt','Nothing','Steam'],answer:1,why:'The water evaporates and the salt stays.',hint:'Look at the bottom of the dish.'},
 {q:'Steam touching a cold lid turns into water. This is called…',options:['Evaporation','Condensation','Melting','Filtering'],answer:1,why:'Gas turning into liquid is condensation.',hint:'Think of drops on a cold glass.'}],
challenge:{text:'Get <b>both</b> the salt <b>and</b> the water. Add the cold lid first, then heat until the water is all gone.',win:'You made salt AND clean water. That is how sea water can be made drinkable.'},
real:['Salt farms use sunlight to evaporate sea water and collect salt.','Ships and islands make drinking water from sea water by distillation.','Clouds and rain are nature\'s evaporation and condensation.'],
words:{Evaporation:'A liquid turning into a gas.',Condensation:'A gas turning into a liquid.',Distillation:'Evaporate, then condense, to collect the liquid.',Crystal:'A solid with a regular shape.'}
});
})();
