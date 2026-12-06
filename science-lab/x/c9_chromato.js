(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur,TH=QLab.vt3&&QLab.vt3.T,Mt=VT&&VT.M;
 const sc=L.scene(stage,{alt:'A strip of filter paper in a beaker of water with an ink spot, pens and a timer'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const INK={'Black pen A':[['#f5a623',.80],['#d0021b',.60],['#2979ff',.35]],'Black pen B':[['#7ed321',.70],['#2979ff',.40]],'Blue pen':[['#2979ff',.45]],'Red pen':[['#d0021b',.62],['#f5a623',.85]]};
 const pens=Object.keys(INK),penCol={'Black pen A':'#222','Black pen B':'#333','Blue pen':'#2255cc','Red pen':'#cc2222'};
 const mystery='Black pen B';
 const PH=P?125:108;
 let GY=0,WL=0;
 const strip=(g,cx,base,ink,t,pw)=>{while(g.children.length){const c=g.children.pop();c.geometry&&c.geometry.dispose()}
  const K_=.024,Y=y=>(GY-y)*K_,Yb=.06,Yt=Y(base-PH-10),w=pw*K_,hh=Yt-Yb;g.position.set((cx-W/2)*K_,0,0);
  VT.add(new TH.BoxGeometry(w,hh,.04),Mt(0xfaf7ef,.85),0,Yb+hh/2,0,g);
  const Yw=Math.max(WL,t>0?Y(base-t/10*PH):0);if(Yw>Yb+.02){const wm=VT.add(new TH.BoxGeometry(w-.06,Yw-Yb,.05),Mt(0x8ccbf0,.5),0,Yb+(Yw-Yb)/2,.004,g);wm.material.transparent=true;wm.material.opacity=.42}
  VT.add(new TH.BoxGeometry(w,.025,.05),Mt(0x9a8f70,.6),0,Y(base),.002,g);
  if(ink){const dot=Math.max(0,.9-t/6),r=t===0?.2:.12;const d=VT.add(new TH.CylinderGeometry(1,1,.02,24),Mt(0x222222,.6),0,Y(base),.03,g);d.rotation.x=Math.PI/2;d.scale.set(r,1,r);d.material.transparent=true;d.material.opacity=t===0?1:dot;
   if(t>0)ink.forEach((c,i)=>{const e=VT.add(new TH.CylinderGeometry(1,1,.02,24),Mt(c[0],.5),0,Y(base-c[1]*Math.min(t,10)/10*PH),.034,g);e.rotation.x=Math.PI/2;e.scale.set((pw*.2+i*3)*K_,1,6*K_);e.material.transparent=true;e.material.opacity=.9})}};
 if(chal){
  const xs=[W*.2,W*.5,W*.8],pw=P?70:84,base=P?330:300,tgs=[['Black pen A',INK['Black pen A']],['Mystery ink',INK[mystery]],['Black pen B',INK['Black pen B']]];
  GY=base+60;tgs.forEach((t,i)=>{const g=VT.group();strip(g,xs[i],base,t[1],10,pw);const l=VT.followLabel(()=>new TH.Vector3((xs[i]-W/2)*.024,(GY-(base-PH-10))*.024+.55,0));l.textContent=t[0];l.style.cssText+=';font-weight:800;white-space:nowrap;color:'+(i===1?'#7a5cf0':'#2b2350')});
  const tg=sc.vessel({x:xs[1],y:base+30,type:'beaker',w:pw+30,h:PH+40,level:0,label:''});tg.g.children.forEach(c=>{if(c!==tg.hit)c.visible=false});
  sc.answer=async k=>{if(k===mystery){L.snd.ok&&L.snd.ok();sc.say('Yes! Green and blue at the same heights as Black pen B.','ok');api.solved()}else{L.snd.no&&L.snd.no();sc.say('Compare the heights. Pen A has orange, red and blue. The mystery has only green and blue.','warn');api.nope('Black pen A has three dyes, but the mystery ink has just green and blue.')}};
  ['Black pen A','Black pen B'].forEach((k,i)=>sc.tool({x:P?100+i*210:300+i*160,y:P?492:372,label:k,ly:34,scale:1,m3:[(g)=>{const c=penCol[k];VT.add(new TH.CylinderGeometry(.09,.09,.9,10),Mt(c,.4),0,.55,0,g);VT.add(new TH.ConeGeometry(.09,.22,10),Mt(c,.4),0,0,0,g).rotation.x=Math.PI}],use:()=>sc.answer(k)}));
  api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Which pen made the mystery ink?</b> Drag a pen onto the middle strip, or tap.</p><div class="row" id="ch">${['Black pen A','Black pen B'].map(k=>`<button data-a="${k}">${k}</button>`).join('')}</div>`;
  api.ctrl.querySelectorAll('#ch [data-a]').forEach(b=>b.onclick=()=>sc.answer(b.dataset.a));sc.say('Compare the colours and where they stopped.');return}
 const mx=P?210:300,my=P?450:378,bw=P?150:140,bh=P?110:120;
 const base=my-bh*0.4-(P?24:26);
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:.45,label:'Water'});
 const gP=VT.group();GY=my;WL=bh*.45*.024;
 const penL=VT.followLabel(()=>new TH.Vector3(gP.position.x,(GY-(base-PH-10))*.024+.55,0));penL.style.cssText+=';font-weight:800;color:#2b2350;white-space:nowrap';
 {const a=VT.followLabel(()=>new TH.Vector3(gP.position.x+pw*.012+.9,(GY-base)*.024+.18,0));a.textContent='pencil line';a.style.cssText+=';font-size:11px;font-weight:700;color:#6b5f3f';const b=VT.followLabel(()=>new TH.Vector3(gP.position.x+pw*.012+.9,WL,0));b.textContent='water level';b.style.cssText+=';font-size:11px;font-weight:700;color:#2a7fb0'}
 let pen=null,t=0,busy=false;const seen=new Set();
 const pw=P?76:84;
 function redraw(){strip(gP,mx,base,pen?INK[pen]:null,t,pw);penL.textContent=pen?`${pen} ink on the pencil line`:'Pick a pen'}
 sc.pen=k=>{if(busy)return;pen=k;t=0;redraw();L.snd.pop&&L.snd.pop();sc.say(`${k}: one spot of ink on the pencil line. Now let the water climb.`)};
 sc.run=async mins=>{if(busy)return;if(!pen){sc.say('Draw an ink spot first: pick a pen.','warn');return}busy=true;const t0=t,t1=Math.min(10,t+mins);L.snd.fizz&&L.snd.fizz();
  const st=performance.now(),dur=1300;await new Promise(res=>{const f=n=>{const k=Math.min(1,(n-st)/dur);t=t0+(t1-t0)*k;redraw();k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
  t=t1;redraw();
  if(t>=5){const n=INK[pen].length;sc.say(n>1?`${n} different dyes separated. This ink is a mixture.`:'Only one spot. This ink is a single dye.','ok');seen.add(pen);if(seen.size>=2){api.award('did');api.ready()}}else sc.say('The water is climbing and carrying the dyes. Keep going.');
  busy=false};
 pens.forEach((k,i)=>sc.tool({x:P?48+i*98:430+i*80,y:P?516:372,label:k.replace(' pen','').replace('Black ','Blk '),ly:30,scale:.8,m3:[(g)=>{const c=penCol[k];VT.add(new TH.CylinderGeometry(.09,.09,.9,10),Mt(c,.4),0,.55,0,g);VT.add(new TH.ConeGeometry(.09,.22,10),Mt(c,.4),0,0,0,g).rotation.x=Math.PI}],use:()=>sc.pen(k)}));
 sc.tool({x:P?60:170,y:P?530:430,label:'+2 min',ly:34,scale:.9,m3:[(g)=>{VT.add(new TH.ConeGeometry(.28,.45,14),Mt(0xf2d98a,.4),0,.62,0,g);VT.add(new TH.ConeGeometry(.28,.45,14),Mt(0xf2d98a,.4),0,.2,0,g).rotation.x=Math.PI;VT.add(new TH.CylinderGeometry(.3,.3,.05,14),Mt(0x8a6a2a,.5),0,.88,0,g);VT.add(new TH.CylinderGeometry(.3,.3,.05,14),Mt(0x8a6a2a,.5),0,-.04,0,g)}],use:()=>sc.run(2)});
 redraw();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Pick a pen</b> (drag it onto the paper), then drag the <b>timer</b> onto the beaker to let the water climb.</p><div class="row" style="flex-wrap:wrap">${pens.map(k=>`<button data-p="${k}">${k}</button>`).join('')}</div><div class="row"><button class="pri" id="r2">⏳ +2 min</button><button id="r10">⏩ Run to 10</button></div><p class="lockhint" style="margin:6px 0 0;text-align:left">Run 2 different pens for at least 5 minutes to unlock the next step.</p>`;
 api.ctrl.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>sc.pen(b.dataset.p));api.ctrl.querySelector('#r2').onclick=()=>sc.run(2);api.ctrl.querySelector('#r10').onclick=()=>sc.run(10);
 sc.say('Pick a pen to put an ink spot on the paper.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A strip of filter paper in a beaker of water with an ink spot, pens and a timer'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:(api.challenge?(sc0.portrait?360:330):(sc0.portrait?450:378)),tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?21:21,(api.challenge?2.2:2.3));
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
id:'c9_chromato',code:'9-C1',title:'Chromatography: what colours are in black ink?',grade:9,subject:'Chemistry',emoji:'🖍️',
hook:{title:'A black pen mark is a secret mixture of colours.',text:'Dip a strip of paper in water. As the water climbs, the colours in the ink separate.'},
prior:'Know that black ink is a colour.',
guess:{q:'You dip paper with a black ink spot into water. What do you see after some minutes?',options:['The ink stays black','The ink separates into different colours','The ink disappears','The paper turns black'],answer:1,hint:'Some pens are mixtures of dyes.',after:'Run the experiment.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.pen('Black pen A'),'Draw a black ink spot on the pencil line.',800],[S=>S.run(10),'Water climbs the paper. The black splits into orange, red and blue.',900],[S=>S.pen('Blue pen'),'A blue pen is a single dye.',800],[S=>S.run(10),'Only one spot travels. No splitting.',900]],
why:['Black ink is often a <b>mixture of dyes</b>. Water climbs the paper and carries each dye with it.','Each dye travels at a different speed. Dyes that dissolve well and stick weakly travel far. Others stay low.','This separation by speed is called <span class="word">chromatography</span>.','The pattern is like a fingerprint. Two pens with the same dyes give the same pattern.'],
check:[{q:'Why do different colours climb to different heights?',options:['They are different sizes of paper','Each dye moves at its own speed','Water is a mixture','Gravity changes'],answer:1,why:'Each dye dissolves and sticks to the paper differently.',hint:'Think of runners with different speeds.'},
 {q:'A pure single dye on chromatography paper gives…',options:['One spot','Many colours','No spot','A black line'],answer:0,why:'A pure substance gives a single spot.',hint:'Try the blue pen.'},
 {q:'Chromatography is used to…',options:['Make ink','Separate and identify coloured substances','Boil water','Cut paper'],answer:1,why:'It separates parts of a mixture and helps identify them.',hint:'Think of the black pen.'}],
challenge:{text:'A mystery ink is run on paper. <b>Match its pattern</b> to the right pen.',win:'The green and blue pattern matches Black pen B.'},
real:['Police use chromatography to match inks and dyes.','Labs test food colours and drugs by chromatography.','Athletes are tested using related methods.'],
words:{Chromatography:'Separating mixtures by how fast parts move over paper or a gel.',Dye:'A coloured substance.',Solvent:'The liquid that climbs the paper.',Mixture:'Several substances together.'}
});
})();
