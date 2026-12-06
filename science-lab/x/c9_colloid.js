(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A beaker of liquid on the bench with a torch, a timer and sample bottles'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const M={'Sugar water':['solution',0,0,'#e8f3fb'],'Salt water':['solution',0,0,'#e8f3fb'],'Muddy water':['suspension',1,1,'#cdb68a'],'Chalk water':['suspension',1,1,'#ece8de'],'Milk':['colloid',1,0,'#fbf8f0'],'Fog / smoke':['colloid',1,0,'#e9edf3'],'Starch water':['colloid',1,0,'#f3f1ea']};
 if(chal)M['Mystery liquid']=['colloid',1,0,'#f6f3ea'];
 const names=chal?['Mystery liquid']:Object.keys(M);
 const mx=P?210:330,my=P?310:330,bw=P?130:140,bh=P?150:150;
 const TH=QLab.vt3.T,Mt=VT.M,K_=.024;
 let cur=chal?'Mystery liquid':null;
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:cur?.62:0,color:cur?M[cur][3]:'#e8f3fb',label:''});
 const hwJ=jar.hw*K_,gD=VT.group(),gB=VT.group();
 let beamOn=false,waited=false,busy=false;const tested=new Set();let dots=[];
 const tx=P?50:90,ty=my,beamH=bh*.55*K_,sx=(tx-W/2)*K_+.9,jx=jar.g.position.x,jz=jar.g.position.z,wallX=((P?W-10:W-60)-W/2)*K_;
 const nameL=VT.followLabel(()=>new TH.Vector3(jx,jar.hh+.7,jz));nameL.style.cssText+=';font-weight:800;color:#2b2350';
 const infoL=VT.followLabel(()=>new TH.Vector3(jx,-1.3,jz+1.3));infoL.style.cssText+=';font-weight:800;color:#2b2350;font-size:'+(P?'10px':'12px');
 const hg=VT.followLabel(()=>new TH.Vector3(jx,jar.hh+1.6,jz));hg.textContent='⏳';hg.style.cssText+=';font-size:26px;display:none';
 const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 VT.loop(()=>{const t=performance.now()/500;dots.forEach((o,i)=>{const j=o.sus?0:1;o.c.position.set(o.x+Math.sin(t+i)*.05*j,o.y+Math.cos(t*1.2+i)*.04*j,o.z+Math.cos(t+i*2)*.05*j)})});
 const clearB=()=>{while(gB.children.length){const c=gB.children.pop();c.geometry&&c.geometry.dispose()}};
 function setup(){while(gD.children.length){const c=gD.children.pop();c.geometry&&c.geometry.dispose()}dots=[];clearB();beamOn=false;waited=false;
  const m=cur?M[cur]:null;jar.setLevel(cur?.62:0,300);jar.setColor(m?m[3]:'#e8f3fb',300);nameL.textContent=cur||'Pick a sample';
  if(m){const top=jar.hh*.9*.62,sus=m[0]==='suspension',n=sus?14:m[0]==='colloid'?34:0;for(let i=0;i<n;i++){const c=VT.add(new TH.SphereGeometry(sus?.1:.055,8,6),Mt(sus?0x8a6b36:0xffffff,.5),jx,0,jz,jar.g.parent);dots.push({c,sus,x:jx+(Math.random()-.5)*hwJ*1.4,y:.3+Math.random()*Math.max(.3,top-.5),z:jz+(Math.random()-.5)*hwJ*1.3})}}
  info()}
 function info(){const lines=[...tested].map(n=>`${n}: ${M[n][0]}`);infoL.textContent=(!chal&&lines.length)?'Sorted: '+lines.slice(-3).join(' · '):''}
 sc.pick=n=>{if(busy)return;cur=n;dots.forEach(o=>{o.c.parent&&o.c.parent.remove(o.c)});setup();L.snd.pop&&L.snd.pop();sc.say(`${n} in the beaker. Shine the torch through it, then wait.`)};
 sc.torch=async()=>{if(busy)return;if(!cur){sc.say('Pick a sample first.','warn');return}busy=true;clearB();beamOn=true;const m=M[cur];L.snd.whoosh&&L.snd.whoosh();
  const seg=(x0,x1,r,col,op)=>{const q=VT.add(new TH.CylinderGeometry(r,r,x1-x0,14),new TH.MeshBasicMaterial({color:col,transparent:true,opacity:op}),(x0+x1)/2,beamH,jz,gB);q.rotation.z=Math.PI/2;return q};
  const bx0=jx-hwJ,bx1=jx+hwJ;seg(sx,bx0,.1,0xffe97a,.5);
  if(m[1]&&!(m[0]==='suspension'&&waited)){seg(bx0,bx1,.17,0xfff2a0,.85);dots.forEach(o=>{o.c.material.color.set(0xfff7b0);setTimeout(()=>o.c.material.color.set(o.sus?0x8a6b36:0xffffff),1500)})}
  else{seg(bx0,bx1,.1,0xffe97a,.18);seg(bx1,wallX,.1,0xffe97a,.4);VT.add(new TH.SphereGeometry(.22,12,10),new TH.MeshBasicMaterial({color:0xffe97a}),wallX,beamH,jz,gB)}
  await sc.sleep(900);
  sc.say(m[1]?'You can see the beam inside it. The particles scatter the light.':'The beam goes straight through. You cannot see it in the liquid.','ok');
  if(waited||true)check();busy=false};
 sc.wait=async()=>{if(busy)return;if(!cur){sc.say('Pick a sample first.','warn');return}busy=true;waited=true;const m=M[cur];
  hg.style.display='';L.snd.tick&&L.snd.tick();
  if(m[2]){dots.forEach(o=>{const y0=o.y,y1=.2+Math.random()*.2;raf({ms:2200,fn:k=>{o.y=y0+(y1-y0)*k}})})}
  await sc.sleep(2300);hg.style.display='none';
  sc.say(m[2]?'After 10 minutes the mud has settled to the bottom. Big particles settle.':'10 minutes later: nothing settled.','ok');check();busy=false};
 function check(){if(!cur)return;if(beamOn&&waited){tested.add(cur);info();if(!chal&&tested.size>=5&&new Set([...tested].map(n=>M[n][0])).size===3){api.award('did');api.ready()}}}
 sc.guess=k=>{if(busy)return;if(!(beamOn&&waited)){sc.say('Do both tests first: torch, then wait.','warn');api.nope('Shine the torch AND wait 10 minutes before you decide.');return}
  if(k==='colloid'){L.snd.ok&&L.snd.ok();sc.say('A colloid: it scatters the beam but does not settle.','ok');api.solved()}
  else{L.snd.no&&L.snd.no();sc.say('Not quite. The beam is visible, so not a solution. It does not settle, so not a suspension.','warn');api.nope('The beam is visible, so it is not a solution. It does not settle, so it is not a suspension. Which kind is left?')}};
 // tools
 sc.tool({x:tx,y:ty,label:'Torch',ly:34,scale:1,m3:[(g)=>{VT.add(new TH.CylinderGeometry(.07,.07,beamH,10),Mt(0x6b7788,.5),0,beamH/2,0,g);VT.add(new TH.BoxGeometry(.9,.34,.34),Mt(0x4a5568,.5),.05,beamH,0,g);const l=VT.add(new TH.ConeGeometry(.28,.3,14),Mt(0xffd84a,.4),.62,beamH,0,g);l.rotation.z=-Math.PI/2}],use:()=>sc.torch()});
 sc.tool({x:P?W-50:150,y:P?my+170:405,label:'10 min',ly:34,scale:1,m3:[(g)=>{VT.add(new TH.ConeGeometry(.28,.45,14),Mt(0xf2d98a,.4),0,.62,0,g);VT.add(new TH.ConeGeometry(.28,.45,14),Mt(0xf2d98a,.4),0,.2,0,g).rotation.x=Math.PI;VT.add(new TH.CylinderGeometry(.3,.3,.05,14),Mt(0x8a6a2a,.5),0,.88,0,g);VT.add(new TH.CylinderGeometry(.3,.3,.05,14),Mt(0x8a6a2a,.5),0,-.04,0,g)}],use:()=>sc.wait()});
 if(chal){['solution','suspension','colloid'].forEach((k,i)=>sc.tool({x:P?60+i*150:330+i*130,y:P?492:372,label:k[0].toUpperCase()+k.slice(1),ly:34,scale:.9,m3:['puck','#9d86f5'],use:()=>sc.guess(k)}))}
 else names.forEach((n,i)=>sc.tool({x:P?(i<4?44+i*88:80+(i-4)*110):230+i*72,y:P?(i<4?440:512):440,label:n.split(' ')[0],ly:30,scale:.7,m3:['bottle',M[n][3],'#7a5cf0'],use:()=>sc.pick(n)}));
 setup();
 api.ctrl.innerHTML=(chal?`<p style="margin:0 0 6px;font-size:14px"><b>A cloudy liquid shows a visible beam and does not settle.</b> Do both tests, then drag the right kind onto the beaker.</p><div class="row" style="flex-wrap:wrap"><button class="pri" id="bt">🔦 Torch</button><button class="pri" id="bw">⏳ Wait 10 min</button></div><div class="row" style="flex-wrap:wrap" id="kd">${['solution','suspension','colloid'].map(k=>`<button data-k="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>`:`<p style="margin:0 0 6px;font-size:14px"><b>Pick a bottle</b>, shine the <b>torch</b>, then <b>wait</b>. Sort 5 samples to unlock the next step.</p><div class="row" style="flex-wrap:wrap" id="mx">${names.map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div><div class="row"><button class="pri" id="bt">🔦 Torch</button><button class="pri" id="bw">⏳ Wait 10 min</button></div>`);
 api.ctrl.querySelector('#bt').onclick=()=>sc.torch();api.ctrl.querySelector('#bw').onclick=()=>sc.wait();
 if(chal)api.ctrl.querySelectorAll('#kd [data-k]').forEach(b=>b.onclick=()=>sc.guess(b.dataset.k));else api.ctrl.querySelectorAll('#mx [data-n]').forEach(b=>b.onclick=()=>sc.pick(b.dataset.n));
 sc.say(chal?'Shine the torch, then wait, then decide.':'Pick a sample bottle for the beaker.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A beaker of liquid on the bench with a torch, a timer and sample bottles'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?310:330,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:20,2.0);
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
id:'c9_colloid',code:'9-C1',title:'Solution, suspension or colloid? Shine a torch',grade:9,subject:'Chemistry',emoji:'🔦',
hook:{title:'Why does a torch beam show up in milk but not in sugar water?',text:'Mixtures come in three kinds. A beam of light and a few minutes of waiting will tell them apart.'},
prior:'Know that sugar dissolves and sand does not.',
guess:{q:'You shine a torch through milk. What do you see?',options:['The beam passes with no trace','The beam is clearly visible inside the milk','The milk turns clear','The torch goes off'],answer:1,hint:'Think of a torch in a dusty room or foggy air.',after:'Test the mixtures.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.pick('Sugar water'),'Sugar water first.',600],[S=>S.torch(),'The beam passes straight through. A solution.',800],[S=>S.wait(),'Nothing settles.',500],[S=>S.pick('Milk'),'Now milk.',600],[S=>S.torch(),'The beam shows up inside the milk. The particles scatter light.',800],[S=>S.wait(),'But it does not settle. A colloid.',500]],
why:['In a <b>solution</b> the particles are tiny. They do not scatter light and never settle (sugar water).','In a <b>suspension</b> the particles are big. They scatter light and <b>settle</b> when left alone (muddy water).','In a <b>colloid</b> the particles are in between. They scatter light but do <b>not</b> settle (milk, fog).','Light scattering by tiny particles is the <span class="word">Tyndall effect</span>.'],
check:[{q:'Which mixture settles if left alone?',options:['Sugar water','Milk','Muddy water','Fog'],answer:2,why:'Muddy water is a suspension, so the mud settles.',hint:'Wait 10 minutes.'},
 {q:'The Tyndall effect is…',options:['Mixtures settling','Light scattered by particles','Colour change','Boiling'],answer:1,why:'Particles scatter a beam so you can see it.',hint:'The beam in milk.'},
 {q:'Which is a colloid?',options:['Salt water','Milk','Muddy water','Pure water'],answer:1,why:'Milk scatters light but does not settle.',hint:'Compare milk with muddy water.'}],
challenge:{text:'A cloudy liquid shows a visible beam and <b>does not settle</b> after 10 minutes. What kind of mixture is it?',win:'A colloid: it scatters light but never settles.'},
real:['Sunbeams through mist or dusty air show the Tyndall effect.','Milk, butter, jelly and fog are colloids.','Medicines are shaken: they are suspensions that settle.'],
words:{Solution:'Tiny particles. Clear. No scattering.',Suspension:'Big particles. Settles.',Colloid:'Medium particles. Scatters light. Does not settle.','Tyndall effect':'Light scattered by particles in a mixture.'}
});
})();
