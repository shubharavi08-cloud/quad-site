(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A burning candle with three flame zones, a thermometer and a spoon to test them'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const Z={inner:['Dark inner zone',400,'Unburnt wax vapour. Little oxygen, so little burning. Coolest.'],mid:['Yellow middle zone',900,'Partial burning. Tiny soot particles glow yellow.'],outer:['Blue outer zone',1400,'Plenty of oxygen. Complete burning. Hottest.']};
 const cx=P?210:290,dy=P?120:40,dx=cx-380;
 const TH=QLab.vt3.T,Mt=VT.M;
 const tg=sc.vessel({x:cx,y:330,type:'beaker',w:90,h:230,level:0,label:''});tg.g.children.forEach(c=>{if(c!==tg.hit)c.visible=false});
 const CG=VT.group();CG.position.copy(tg.g.position);const YT=2.3;
 VT.add(new TH.CylinderGeometry(.62,.62,YT,24),Mt(0xf4efe0,.6),0,YT/2,0,CG);VT.add(new TH.CylinderGeometry(.03,.03,.3,6),Mt(0x333333,.6),0,YT+.15,0,CG);
 const shadow=VT.add(new TH.CylinderGeometry(1.1,1.1,.02,24),new TH.MeshBasicMaterial({color:0,transparent:true,opacity:.15}),0,.01,0,CG);
 const dropG=(h,w)=>{const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new TH.Vector2(Math.max(.001,w*Math.sin(Math.PI*Math.pow(t,.72))*(1-t*.1)),t*h))}pts[24].x=.001;return new TH.LatheGeometry(pts,24)};
 const FL=new TH.Group();FL.position.y=YT+.2;CG.add(FL);
 const fmt=(c,o)=>new TH.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false});
 const po=VT.add(dropG(2.6,.75),fmt(0x7ab8ff,.45),0,0,0,FL),pm=VT.add(dropG(1.9,.5),fmt(0xffd54a,.85),0,.05,0,FL),pi=VT.add(dropG(1.0,.25),fmt(0x4a3b2a,.95),0,.1,0,FL);
 let ft=0;VT.loop(()=>{ft+=.2;FL.scale.set(1+Math.sin(ft)*.03,1+Math.sin(ft*1.4)*.05,1+Math.sin(ft)*.03)});
 const mkL=(txt,fn,col)=>{const d=VT.followLabel(fn);d.textContent=txt;d.style.cssText+=';font-weight:800;color:'+col;return d};
 [['Outer (blue)','#4b3fd1',2.3],['Middle (yellow)','#b8860b',1.5],['Inner (dark)','#4a3b2a',.6]].forEach(l=>mkL(l[0],()=>new TH.Vector3(CG.position.x+1.7,YT+l[2],CG.position.z),l[1]));
 const FXG=VT.group();let busy=false;const seen=new Set();let last=null;
 stage.addEventListener('pointermove',e=>{last={x:e.clientX,y:e.clientY}},true);
 const zp={inner:[0,.55],mid:[0,1.25],outer:[.55,1.1]},wp=(k,s)=>new TH.Vector3(CG.position.x+(s||1)*zp[k][0]*1,YT+.2+zp[k][1],CG.position.z);
 const zoneNear=()=>{if(!last)return'mid';const r=stage.getBoundingClientRect();let best=null,bd=1e9;for(const k of Object.keys(zp))for(const s of(k==='outer'?[1,-1]:[1])){const p=w3().toScreen(w3().local(wp(k,s)));const d=Math.hypot(r.left+p.x-last.x,r.top+p.y-last.y);if(d<bd){bd=d;best=k}}return bd<130?best:null};
 const w3=()=>stage._w3;
 const clearFX=()=>{while(FXG.children.length){const c=FXG.children.pop()}};
 sc.probe=async(kind,k)=>{if(busy)return;busy=true;clearFX();const P0=wp(k,1);
  const grp=new TH.Group();grp.position.copy(P0);FXG.add(grp);
  if(kind==='gold'){const g=VT.add(new TH.SphereGeometry(.22,14,10),Mt(0xf2c200,.2,.7),0,0,0,grp);
   if(k==='outer'){L.snd.ok&&L.snd.ok();sc.say('The blue outer zone is the hottest. Gold melts there.','ok');await sc.sleep(900);api.solved();busy=false;return}
   const m=k==='inner'?'The dark inner zone is too cool: gold stays solid. Try another zone.':'The yellow zone is not hot enough, and it would blacken the crucible with soot.';L.snd.no&&L.snd.no();sc.say(m,'warn');api.nope(m);busy=false;return}
  if(kind==='spoon'){VT.add(new TH.SphereGeometry(1,12,8),Mt(0xcfd6e0,.3,.6),0,.1,0,grp).scale.set(.4,.12,.3);await sc.sleep(500);
   if(k==='mid'){for(let i=0;i<8;i++)VT.add(new TH.SphereGeometry(.05,6,5),Mt(0x222222,.9),-.2+i*.06,.25+(i%3)*.03,(i%2)*.05,grp);sc.say('Black soot on the spoon! The yellow zone burns incompletely.','ok');seen.add('s')}
   else sc.say(k==='outer'?'No soot here: complete burning.':'Almost no soot here: not much burns in this zone.','ok');
   if(!chal&&seen.size>=3){api.award('did');api.ready()}await sc.sleep(900);busy=false;return}
  VT.add(new TH.CylinderGeometry(.06,.06,1.5,8),VT.glassM(.55),0,.7,0,grp);VT.add(new TH.SphereGeometry(.13,10,8),Mt(0xe5484d,.3),0,-.05,0,grp);
  const tl=mkL(Z[k][1]+' °C',()=>new TH.Vector3(P0.x+.9,P0.y+.9,P0.z),'#b0281d');L.snd.tick&&L.snd.tick();sc.say(Z[k][0]+': '+Z[k][1]+' °C. '+Z[k][2],'ok');seen.add(k);await sc.sleep(1100);tl.remove();
  if(!chal&&seen.size>=3){api.award('did');api.ready()}busy=false};
 const dropUse=kind=>{const k=zoneNear();if(k)sc.probe(kind,k);else sc.say('Drop it right inside the flame.','warn')};
 const items=chal?[['gold',P?100:170,'Gold crucible',['puck','#f2c200']]]:[['therm',P?100:170,'Thermometer',['thermo']],['spoon',P?300:420,'Spoon',['spoon','#cfd6e0']]];
 items.forEach(it=>sc.tool({x:it[1],y:P?490:360,label:it[2],ly:30,scale:1,m3:it[3],use:()=>dropUse(it[0])}));
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px">${chal?'<b>A goldsmith melts gold.</b> Drag the gold crucible into the zone where it should go.':'<b>Drag the thermometer into each zone</b> of the flame. The spoon shows soot.'}</p>${chal?'':'<div class="row" style="flex-wrap:wrap"><button data-z="inner">Inner zone</button><button data-z="mid">Middle zone</button><button data-z="outer">Outer zone</button></div><p class="lockhint" style="margin:6px 0 0;text-align:left">Measure all 3 zones to unlock the next step.</p>'}${chal?'<div class="row" style="flex-wrap:wrap"><button data-z="inner">Inner</button><button data-z="mid">Middle</button><button data-z="outer">Outer</button></div>':''}`;
 api.ctrl.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>sc.probe(chal?'gold':'therm',b.dataset.z));
 sc.say(chal?'Which zone is hot enough to melt gold?':'A candle flame has three zones. Which is hottest?')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A burning candle with three flame zones, a thermometer and a spoon to test them'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?330:330,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?19:13,2.4);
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
id:'c8_flame',code:'8-C4',title:'Zones of a candle flame',grade:8,subject:'Chemistry',emoji:'🕯️',
hook:{title:'A candle flame has three zones. Which is the hottest?',text:'Hold a thermometer in each zone of the flame and find out where goldsmiths put their gold.'},
prior:'You have seen a candle burn.',
guess:{q:'Which part of a candle flame is the hottest?',options:['The dark middle','The yellow middle','The faint blue outer edge','All are equally hot'],answer:2,hint:'It gets the most oxygen from the air.',after:'Probe each zone.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.probe('therm','inner'),'The dark inner zone reads about 400 °C. Coolest.',900],[S=>S.probe('therm','mid'),'The yellow middle zone reads about 900 °C.',900],[S=>S.probe('spoon','mid'),'A spoon here gets black soot. Burning is incomplete.',900],[S=>S.probe('therm','outer'),'The blue outer zone reads about 1400 °C. Hottest!',900]],
why:['A candle flame has <b>three zones</b>. The <b>inner dark zone</b> is unburnt wax vapour and is the coolest.','The <b>middle yellow zone</b> burns partly. Tiny hot soot particles glow yellow.','The <b>outer blue zone</b> gets the most oxygen, burns completely, and is the <b>hottest</b>.','Complete burning gives more heat and no soot. Incomplete burning gives soot and less heat.'],
check:[{q:'Which zone of a flame is the hottest?',options:['Inner dark','Middle yellow','Outer blue','They are the same'],answer:2,why:'The outer zone meets the most oxygen, so it burns completely.',hint:'Look at your thermometer readings.'},
 {q:'Why is the inner zone cooler?',options:['It has little oxygen','It is made of ice','It is far from the wick','It has no wax'],answer:0,why:'Little oxygen reaches the centre, so little burning happens.',hint:'Fire needs oxygen.'},
 {q:'Soot comes from…',options:['Complete burning','Incomplete burning','No burning','Water vapour'],answer:1,why:'When there is not enough oxygen the fuel burns partly and leaves soot.',hint:'The yellow zone makes soot.'}],
challenge:{text:'A goldsmith wants to melt gold <b>fastest</b>. Click the zone of the flame where the gold should be held.',win:'Goldsmiths use the outermost zone, the hottest part.'},
real:['A gas stove flame is blue because the gas burns completely.','Yellow flames and black soot on a vessel mean incomplete burning.','Goldsmiths use the outer zone of the flame, with a blowpipe, to melt metals.'],
words:{Zone:'A part of the flame.','Complete combustion':'Burning with plenty of oxygen.','Incomplete combustion':'Burning with too little oxygen.',Soot:'Fine black carbon particles.'}
});
})();
