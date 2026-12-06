(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A beaker of water particles with a burner, ice and a thermometer'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const mx=P?170:300,my=P?330:340,bw=P?170:190,bh=P?200:210;
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:0,label:'Water particles'});
 const TH=QLab.vt3.T,K_=.024,hwW=bw/2*K_,PG=VT.group();PG.position.copy(jar.g.position);
 const x0=mx-bw/2+12,x1=mx+bw/2-12,yt=my-bh+16,yb=my-12,pr=8,N=30;
 let Tm=-10,dispT=-10,busy=false;const seen={};
 const cols={solid:'#9fd8f8',liquid:'#2aa5d8',gas:'#7a5cf0'};
 const state=t=>t<0?'solid':t<100?'liquid':'gas';
 const ps=[];for(let i=0;i<N;i++){const hx=mx+((i%5)-2)*pr*2.1,hz=((Math.floor(i/5)%2)-.5)*pr*2.1,hy=yb-pr-Math.floor(i/10)*pr*2.1;const m=VT.add(new TH.SphereGeometry(pr*K_,14,10),VT.M(0x9fd8f8,.25),0,0,0,PG);ps.push({c:m,hx,hy,hz,x:hx,y:hy,z:hz,vx:Math.random()-.5,vy:Math.random()-.5,vz:Math.random()-.5})}
 const thW=VT.group();thW.position.set(jar.g.position.x+hwW+1.5,0,jar.g.position.z);const thh=bh-30,Ht=thh*K_;
 VT.add(new TH.CylinderGeometry(.09,.09,Ht,12),VT.glassM(.5),0,Ht/2+.1,0,thW);VT.add(new TH.SphereGeometry(.17,12,8),VT.M(0xe5484d,.3),0,.1,0,thW);
 const mercM=VT.add(new TH.CylinderGeometry(.045,.045,1,8),VT.M(0xe5484d,.3),0,.1,0,thW);
 const tval=VT.followLabel(()=>new TH.Vector3(thW.position.x,Ht+.7,thW.position.z));tval.style.cssText+=';font-weight:900;color:#2b2350';
 [[0,'0°'],[100,'100°']].forEach(([v,t])=>{const d=VT.followLabel(()=>new TH.Vector3(thW.position.x+.65,.1+(v+20)/150*Ht,thW.position.z));d.textContent=t});
 const stl=VT.followLabel(()=>new TH.Vector3(jar.g.position.x,-.9,jar.g.position.z+hwW+.5));stl.style.cssText+=';font-weight:800;color:#2b2350';
 function readout(){const h=Math.max(.05,(dispT+20)/150*Ht);mercM.scale.y=h;mercM.position.y=.1+h/2;tval.textContent=Math.round(dispT)+' °C';const s=state(dispT);stl.textContent={solid:'Solid ice',liquid:'Liquid water',gas:'Gas: steam'}[s]}
 let raf=0;
 function tick(){if(!stage.isConnected)return;const s=state(dispT),sp=Math.max(.35,(dispT+30)/50),zb=bw/2-14;
  ps.forEach(p=>{let tx,ty,tz;
   if(s==='solid'){tx=p.hx+(Math.random()-.5)*2.4;ty=p.hy+(Math.random()-.5)*2.4;tz=p.hz+(Math.random()-.5)*2.4;p.x+=(tx-p.x)*.35;p.y+=(ty-p.y)*.35;p.z+=(tz-p.z)*.35}
   else if(s==='liquid'){p.vx+=(Math.random()-.5)*.9*sp;p.vy+=(Math.random()-.5)*.9*sp;p.vz+=(Math.random()-.5)*.9*sp;p.vx*=.88;p.vy*=.88;p.vz*=.88;p.x+=p.vx*sp*1.2;p.y+=p.vy*sp*1.2;p.z+=p.vz*sp*1.2;const top=yb-90;if(p.x<x0)p.vx=Math.abs(p.vx);if(p.x>x1)p.vx=-Math.abs(p.vx);if(p.z<-zb)p.vz=Math.abs(p.vz);if(p.z>zb)p.vz=-Math.abs(p.vz);if(p.y>yb)p.vy=-Math.abs(p.vy);if(p.y<top)p.vy=Math.abs(p.vy);p.y+=(yb-30-p.y)*.01}
   else{if(Math.hypot(p.vx,p.vy,p.vz)<2.2){p.vx*=1.6;p.vy*=1.6;p.vz*=1.6;if(Math.hypot(p.vx,p.vy,p.vz)<.5){p.vx=(Math.random()-.5)*4;p.vy=(Math.random()-.5)*4;p.vz=(Math.random()-.5)*4}}p.x+=p.vx*1.4;p.y+=p.vy*1.4;p.z+=p.vz*1.4;if(p.x<x0||p.x>x1)p.vx*=-1;if(p.z<-zb||p.z>zb)p.vz*=-1;if(p.y<yt||p.y>yb)p.vy*=-1;p.x=Math.max(x0,Math.min(x1,p.x));p.z=Math.max(-zb,Math.min(zb,p.z));p.y=Math.max(yt,Math.min(yb,p.y))}
   p.c.position.set((p.x-mx)*K_,(yb-p.y)*K_+.2,p.z*K_);p.c.material.color.set(cols[s])});
  }
 sc.setT=async v=>{if(busy)return;busy=true;Tm=Math.max(-20,Math.min(130,v));const a=dispT,st=performance.now(),dur=Math.min(1600,300+Math.abs(Tm-a)*14);
  await new Promise(res=>{const f=n=>{const k=Math.min(1,(n-st)/dur);dispT=a+(Tm-a)*k;readout();k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
  const s=state(Tm);seen[s]=1;readout();
  const msg={solid:'Solid: particles are packed in a pattern and only jiggle.',liquid:'Liquid: particles touch but slide past each other. That is why water flows.',gas:'Gas: particles are far apart and zoom around. They fill the whole beaker.'}[s];sc.say(msg,'');
  if(!chal&&seen.solid&&seen.liquid&&seen.gas){api.award('did');api.ready()}busy=false};
 sc.heat=d=>sc.setT(Tm+d);
 sc.tea=()=>{if(busy)return;const s=state(Tm);if(s==='liquid'&&Tm>80){L.snd.ok&&L.snd.ok();sc.say('Perfect tea water: liquid and hot.','ok');api.solved()}else{L.snd.no&&L.snd.no();const m=s==='gas'?'At '+Tm+' °C the water is steam, a gas. You need a liquid.':s==='solid'?'At '+Tm+' °C the water is ice, a solid. You need a liquid.':'It is a liquid, but only '+Tm+' °C. Tea needs water hotter than 80 °C.';sc.say(m,'warn');api.nope(m)}};
 sc.tool({x:P?60:560,y:P?492:372,label:'Burner +10°',ly:34,scale:1,m3:['burner'],use:()=>sc.heat(10)});
 sc.tool({x:P?170:660,y:P?492:372,label:'Ice −10°',ly:34,scale:1,m3:['puck','#bfe6ff'],use:()=>sc.heat(-10)});
 if(chal)sc.tool({x:P?290:460,y:P?492:372,label:'Make tea',ly:34,scale:1,m3:['puck','#a0693a'],use:()=>sc.tea()});
 readout();VT.loop(tick);
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px">${chal?'<b>Make the water a liquid hotter than 80 °C, then drag the teabag in.</b>':'<b>Drag the burner or ice onto the beaker</b> to change the temperature.'}</p><div class="row" style="flex-wrap:wrap"><button class="pri" id="hb">🔥 +10 °C</button><button id="ib">🧊 −10 °C</button><button id="h30">🔥 +30 °C</button>${chal?'<button class="pri" id="tb">🍵 Make tea</button>':''}</div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">See solid, liquid and gas to unlock the next step.</p>'}`;
 const q=s=>api.ctrl.querySelector(s);q('#hb').onclick=()=>sc.heat(10);q('#ib').onclick=()=>sc.heat(-10);q('#h30').onclick=()=>sc.heat(30);if(chal)q('#tb').onclick=()=>sc.tea();
 sc.say('Ice at −10 °C. Heat it up and watch the particles.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A beaker of water particles with a burner, ice and a thermometer'});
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
id:'c8_states',code:'8-C1',title:'Particles in a solid, a liquid and a gas',grade:8,subject:'Chemistry',emoji:'🧊',
hook:{title:'Ice, water and steam are the same stuff. Why do they look so different?',text:'Everything around you is made of tiny moving particles. Heating or cooling changes how they move. Let us watch them.'},
prior:'Nothing! You only need to know that ice melts and water boils.',
guess:{q:'What happens to the tiny particles of water when it gets hotter?',options:['They get bigger','They move faster','They stop moving','They disappear'],answer:1,hint:'Think of kids in a classroom: calm when sitting, wild when the bell rings.',after:'Heat the water below and watch.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.setT(-10),'Cold ice: particles packed, just jiggling.',900],[S=>S.setT(40),'Warm it up: ice melts to liquid. The particles slide.',1200],[S=>S.setT(120),'Heat it past 100 °C: a gas. The particles fly apart.',1400]],
why:['In a <b>solid</b>, particles are packed tightly in a fixed pattern. They cannot move around, they only jiggle.','Heat gives particles <b>energy</b>, so they jiggle harder until they break free. That is <span class="word">melting</span>.','In a <b>liquid</b>, particles still touch but slide past each other, so a liquid takes the shape of its container.','In a <b>gas</b>, particles are far apart and move very fast, so a gas spreads out and fills the whole space.'],
check:[{q:'Which state has particles that are far apart and move fastest?',options:['Solid','Liquid','Gas','All the same'],answer:2,why:'In a gas the particles have the most energy and the most space.',hint:'Think about steam spreading in a kitchen.'},
 {q:'Why can you pour water but not ice?',options:['Water particles are smaller','Water particles can slide past each other','Ice particles are hotter','Water has no particles'],answer:1,why:'Liquid particles slide past each other. In ice they are held in place.',hint:'Compare the liquid and solid pictures.'},
 {q:'You heat a liquid. What happens to its particles?',options:['They slow down','They move faster','They stop','They get colder'],answer:1,why:'More heat means more energy, so the particles move faster.',hint:'Move the slider to the right and watch.'}],
challenge:{text:'Set the temperature so the water is still a <b>liquid</b> but hot enough to make tea (<b>above 80 °C</b>).',win:'Just right. Water boils at 100 °C, so you stayed in the liquid zone.'},
real:['Steam from a hot cooker (gas) turns back into water drops on the lid.','Ice cubes melt in a glass of juice as the juice particles pass energy to them.','Wet clothes dry because liquid water slowly becomes a gas, even below 100 °C.'],
words:{Particle:'A tiny piece that matter is made of.',Solid:'Fixed shape. Particles are packed and only jiggle.',Liquid:'Flows. Particles touch but slide.',Gas:'Fills space. Particles are far apart and fast.',Melting:'A solid becoming a liquid.'}
});
})();
