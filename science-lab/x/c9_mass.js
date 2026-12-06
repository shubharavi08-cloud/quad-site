(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;const TH=QLab.vt3&&QLab.vt3.T,Mt=VT&&VT.M;
 const sc=L.scene(stage,{alt:chal?'A two-pan balance with carbon and oxygen on one side and weights to choose for the other':'A flask of vinegar on a digital balance with baking soda and a balloon to try'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const wDraw={
  g20:g=>{E('rect',{x:-16,y:-12,width:32,height:24,rx:5,fill:'#c9ced8',stroke:'#5a6a85','stroke-width':2.5},g);T(g,0,5,'20 g',{'font-size':12,'font-weight':800,fill:'#2b2350',class:''})},
  g32:g=>{E('rect',{x:-18,y:-14,width:36,height:28,rx:5,fill:'#c9ced8',stroke:'#5a6a85','stroke-width':2.5},g);T(g,0,5,'32 g',{'font-size':12,'font-weight':800,fill:'#2b2350',class:''})},
  g44:g=>{E('rect',{x:-20,y:-16,width:40,height:32,rx:5,fill:'#c9ced8',stroke:'#5a6a85','stroke-width':2.5},g);T(g,0,5,'44 g',{'font-size':12,'font-weight':800,fill:'#2b2350',class:''})},
  g12:g=>{E('rect',{x:-14,y:-11,width:28,height:22,rx:5,fill:'#c9ced8',stroke:'#5a6a85','stroke-width':2.5},g);T(g,0,5,'12 g',{'font-size':12,'font-weight':800,fill:'#2b2350',class:''})}};
 if(chal){
  const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 const px=W/2,py=P?170:150,arm=P?130:170,LW=44;let right=0,busy=false;
 const K_=.024,AW=arm*K_,HB=3.1,st=VT.group();
 VT.add(new TH.BoxGeometry(2.6,.2,1.5),Mt(0x55688a,.5),0,.1,0,st);VT.add(new TH.CylinderGeometry(.1,.1,HB,12),Mt(0x8a97a8,.4,.5),0,HB/2,0,st);VT.add(new TH.SphereGeometry(.18,12,8),Mt(0x4a5568,.5),0,HB,0,st);
 const beam=VT.add(new TH.BoxGeometry(AW*2,.16,.22),Mt(0x9aa6bb,.4,.5),0,HB,0,st);
 const mkPan=()=>{const g=new TH.Group();st.add(g);VT.add(new TH.CylinderGeometry(.03,.03,1.5,6),Mt(0x4a5568,.5),0,.75,0,g);VT.add(new TH.CylinderGeometry(1.1,.95,.12,24),Mt(0xdfe6f5,.4,.3),0,0,0,g);return g};
 const gL=mkPan(),gRr=mkPan();
 VT.add(new TH.BoxGeometry(.6,.5,.6),Mt(0x2b2b30,.5),-.4,.37,0,gL);{const o=VT.add(new TH.SphereGeometry(.4,14,10),Mt(0x7fc4f0,.2),.45,.46,0,gL);o.material.transparent=true;o.material.opacity=.8}
 const lbl=(g,t)=>{const l=VT.followLabel(()=>new TH.Vector3(g.position.x,g.position.y-.4,1.4));l.textContent=t;l.style.cssText+=';font-weight:800;color:#2b2350;white-space:nowrap';return l};
 lbl(gL,'12 g carbon + 32 g oxygen');lbl(gRr,'CO₂ made');
 const slot=new TH.Group();gRr.add(slot);const wl=VT.followLabel(()=>new TH.Vector3(gRr.position.x,gRr.position.y+1.1,0));wl.style.cssText+=';font-weight:800;color:#2b2350;display:none';
 let angC=0;
 const pans=ang=>{const r=ang*Math.PI/180,dy=Math.sin(r)*AW,dx=Math.cos(r)*AW;beam.rotation.z=-r;gL.position.set(-dx,HB+dy-1.5,0);gRr.position.set(dx,HB-dy-1.5,0);angC=ang};
 pans(0);
 const tgt=sc.vessel({x:px+arm,y:py+(P?64:60),type:'beaker',w:130,h:190,level:0,label:''});tgt.g.children.forEach(c=>{if(c!==tgt.hit)c.visible=false});
 const place=v=>{right=v;while(slot.children.length){const c=slot.children.pop();c.geometry&&c.geometry.dispose()}wl.style.display=v?'':'none';if(v){VT.add(new TH.BoxGeometry(.8,.35,.6),Mt(0xc9ced8,.4,.5),0,.25,0,slot);wl.textContent=v+' g'}
  const ang=Math.max(-14,Math.min(14,(right-LW)/LW*14));const a0=angC;raf({ms:700,fn:k=>pans(a0+(ang-a0)*k)});return ang};
 sc.weigh=async v=>{if(busy)return;busy=true;const ang=place(v);L.snd.tick&&L.snd.tick();await sc.sleep(900);
   if(v===LW){L.snd.ok&&L.snd.ok();sc.say('Balanced! 12 + 32 = 44 g. Mass is not lost.','ok');api.solved()}
   else{L.snd.no&&L.snd.no();const m=ang>0?'This side is heavier. The atoms are only rearranged, so the totals must match.':'This side is lighter. No atoms are lost in a reaction.';sc.say(m,'warn');api.nope('Mass before = mass after. Add 12 g + 32 g.');await sc.sleep(900);place(0)}busy=false};
  [20,32,44,12].forEach((v,i)=>sc.tool({x:P?48+i*98:130+i*90,y:P?492:372,label:v+' g',ly:34,scale:1,m3:['puck','#c9ced8'],use:()=>sc.weigh(v)}));
  api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>12 g of carbon burns with 32 g of oxygen in a sealed vessel. Drag the right weight onto the CO₂ pan to balance.</b></p><div class="row" style="flex-wrap:wrap">${[20,32,44,12].map(v=>`<button data-w="${v}">${v} g</button>`).join('')}</div>`;
  api.ctrl.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>sc.weigh(+b.dataset.w));
  sc.say('Which weight will balance the carbon dioxide pan?');return}
 // ---------- learn: digital balance + flask
 const mx=P?150:240,my=P?300:340;let sealed=false,done=false,busy=false;const runs=new Set();let mass=120.0;
 const jar=sc.vessel({x:mx,y:my-8,type:'flask',w:P?120:130,h:P?135:150,level:.3,color:'#f7efc4',label:'Vinegar'});
 const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 {const bb=VT.group();bb.position.set(jar.g.position.x,0,jar.g.position.z);VT.add(new TH.BoxGeometry(4.8,.16,3.2),Mt(0x55688a,.5,.3),0,0,0,bb);VT.add(new TH.CylinderGeometry(1.7,1.7,.06,32),Mt(0xc9d1e0,.3,.6),0,.1,0,bb);
  const bl=VT.followLabel(()=>new TH.Vector3(jar.g.position.x,-.35,jar.g.position.z+1.7));bl.textContent='BALANCE';bl.style.cssText+=';font-weight:900;color:#2b2350'}
 const jx=jar.g.position.x,jz=jar.g.position.z,gF=VT.group();
 const pdiv=document.createElement('div');pdiv.style.cssText='position:absolute;pointer-events:none;right:8px;top:'+(P?'56px':'92px')+';width:'+(P?'170px':'220px')+';font-weight:800;color:#2b2350;text-align:center';
 pdiv.innerHTML='<div style="background:#13204d;border-radius:14px;padding:6px 10px;border:3px solid #4a5568"><div style="font-size:10px;color:#9fb0d8">mass on balance</div><div id="rd" style="font-size:'+(P?26:34)+'px;font-weight:900;color:#7bffb0">120.0 g</div></div><div id="nt" style="margin-top:6px;font-size:13px;background:#fffd;border-radius:10px;padding:4px">Before mixing</div>';
 stage.querySelector('.d3wrap').appendChild(pdiv);const rd=pdiv.querySelector('#rd'),note=pdiv.querySelector('#nt');
 const set=(m,txt)=>{mass=m;rd.textContent=m.toFixed(1)+' g';if(txt)note.textContent=txt};
 let ball=null;
 sc.seal=()=>{if(busy||done||sealed)return;sealed=true;ball=VT.group();ball.position.set(jx,jar.hh+.05,jz);VT.add(new TH.CylinderGeometry(.14,.18,.25,12),Mt(0xe5484d,.4),0,.1,0,ball);const bm=VT.add(new TH.SphereGeometry(1,16,12),Mt(0xe5484d,.25),0,.5,0,ball);ball.bm=bm;bm.scale.set(.3,.38,.3);bm.position.y=.35;L.snd.pop&&L.snd.pop();sc.say('Balloon fitted. Nothing can escape now.','');note.textContent='Sealed flask'};
 sc.react=async()=>{if(busy||done)return;busy=true;done=true;L.snd.fizz&&L.snd.fizz();
  const sp=VT.add(new TH.SphereGeometry(.2,10,8),Mt(0xffffff,.5),jx,jar.hh+1.4,jz,gF);raf({ms:700,fn:k=>{sp.position.y=jar.hh+1.4-(jar.hh*.7+1.4)*k}});await sc.sleep(750);gF.remove(sp);
  jar.bubbles&&jar.bubbles(2600,12,'#fff');jar.setColor&&jar.setColor('#e9f6ff',1200);
  if(sealed){for(let i=1;i<=10;i++){if(ball){const r=.3+i*.075;ball.bm.scale.set(r,r*1.25,r);ball.bm.position.y=.3+r*1.1}await sc.sleep(220)}
   await sc.sleep(500);set(120.0,'Sealed: mass unchanged');sc.say('120.0 g before and 120.0 g after. The gas is in the balloon, so nothing was lost.','ok');runs.add('s')}
  else{const puffs=[];for(let i=0;i<8;i++){const c=VT.add(new TH.SphereGeometry(.17,10,8),Mt(0xffffff,.9),jx+(i-4)*.06,jar.hh,jz,gF);c.material.transparent=true;puffs.push(c);setTimeout(()=>raf({ms:1400,fn:k=>{c.position.y=jar.hh+k*2.2;c.position.x=jx+(i-4)*.06+(i-4)*.12*k;c.material.opacity=.7*(1-k)}}),60+i*180)}
   for(let k=0;k<9;k++){set(120-1.8*(k+1)/9);await sc.sleep(240)}await sc.sleep(500);set(118.2,'Open: mass dropped');puffs.forEach(c=>gF.remove(c));sc.say('The mass dropped to 118.2 g. The carbon dioxide gas escaped into the air. The atoms did not vanish.','ok');runs.add('o')}
  if(runs.size===2){api.award('did');api.ready()}busy=false};
 sc.reset=()=>{if(busy)return;done=false;sealed=false;if(ball){ball.parent&&ball.parent.remove(ball)}ball=null;jar.setColor&&jar.setColor('#f7efc4',800);set(120.0,'Before mixing');sc.say('Fresh flask. Try the other way: with or without the balloon.')};
 const defs=[['react','Baking soda',['bottle','#ffffff','#7a5cf0'],()=>sc.react()],
 ['seal','Balloon',[(g)=>{VT.add(new TH.SphereGeometry(.3,14,10),Mt(0xe5484d,.25),0,.55,0,g).scale.y=1.3;VT.add(new TH.CylinderGeometry(.03,.03,.3,6),Mt(0xa02020,.4),0,.15,0,g)}],()=>sc.seal()]];
 defs.forEach((d,i)=>sc.tool({x:P?60+i*110:450+i*110,y:P?492:372,label:d[0]==='react'?'Baking soda':'Balloon',ly:34,scale:1,m3:d[2],use:d[3]}));
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag the baking soda into the flask.</b> First try it open, then again with the balloon fitted.</p><div class="row" style="flex-wrap:wrap"><button class="pri" id="bs">🥄 Add baking soda</button><button id="bl">🎈 Fit balloon</button><button id="rs">↺ Start again</button></div><p class="lockhint" style="margin:6px 0 0;text-align:left">Do it open AND sealed to unlock the next step.</p>`;
 api.ctrl.querySelector('#bs').onclick=()=>sc.react();api.ctrl.querySelector('#bl').onclick=()=>sc.seal();api.ctrl.querySelector('#rs').onclick=()=>sc.reset();
 sc.say('Weigh the flask. Then add baking soda to the vinegar.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A flask of vinegar on a digital balance with baking soda and a balloon to try, or a two-pan balance'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:(api.challenge?(sc0.portrait?234:210):(sc0.portrait?292:332)),tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?26:22,(api.challenge?2.2:1.9));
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
id:'c9_mass',code:'9-C3',title:'Law of conservation of mass: weigh the reaction',grade:9,subject:'Chemistry',emoji:'⚖️',
hook:{title:'When something burns or fizzes, does matter vanish?',text:'Weigh a reaction before and after. Try it in a sealed flask and in an open one.'},
prior:'Know that baking soda fizzes in vinegar.',
guess:{q:'Baking soda and vinegar are mixed in a SEALED flask on a balance. The total mass will…',options:['Increase','Decrease','Stay the same','Become zero'],answer:2,hint:'Nothing can escape from a sealed flask.',after:'Weigh it.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.react(),'Open flask: the gas escapes and the mass drops.',1200],[S=>S.reset(),'Start again. This time seal it.',600],[S=>S.seal(),'Fit a balloon over the mouth.',700],[S=>S.react(),'The balloon catches the gas. The mass stays the same.',1200]],
why:['The <span class="word">law of conservation of mass</span>: in a chemical reaction, mass is <b>neither created nor destroyed</b>. Total mass before = total mass after.','In the open flask the mass seemed to drop. But the carbon dioxide gas escaped into the air. If you could weigh it, the total would be the same.','Atoms are only <b>rearranged</b> in a reaction. None disappears.','Example: 12 g carbon + 32 g oxygen → 44 g carbon dioxide.'],
check:[{q:'In a sealed flask, the mass after a reaction is…',options:['Less','More','The same','Zero'],answer:2,why:'Nothing escaped, so the mass is conserved.',hint:'You saw 120.0 g before and after.'},
 {q:'Why did the open flask lose mass?',options:['Matter was destroyed','A gas escaped','The balance broke','Water evaporated only'],answer:1,why:'The carbon dioxide gas left the flask.',hint:'Look at the bubbles.'},
 {q:'10 g of A reacts completely with 6 g of B. Mass of products?',options:['4 g','6 g','10 g','16 g'],answer:3,why:'Total mass is conserved: 10 + 6 = 16 g.',hint:'Add reactants.'}],
challenge:{text:'12 g of carbon burns with 32 g of oxygen in a sealed vessel. What is the <b>mass of carbon dioxide</b> formed?',win:'12 + 32 = 44 g. Mass is conserved.'},
real:['Cooks weigh a closed pan to check for evaporation losses.','A burning candle seems to lose mass, but the gases go into the air.','Chemical equations must balance because atoms are conserved.'],
words:{Reactant:'A substance that reacts.',Product:'A substance that is made.',Conservation:'Staying the same in total.','Sealed system':'Nothing can enter or leave.'}
});
})();
