(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A bench with a mixture in a beaker and a funnel, burner, condenser and magnet to separate it'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const J=chal?[{n:'Muddy salt water',p:['sand','salt','water'],st:['filter','evaporate','distil'],say:['Sand is not dissolved, so filter it out first.','Salt is dissolved. Heat to get the salt.','Catch the steam to keep the water.']}]:
 [{n:'Sand + water',p:['sand','water'],st:['filter'],say:['The paper catches the sand. Clear water goes through.']},
  {n:'Salt + water',p:['salt','water'],st:['evaporate'],say:['The water leaves as steam. White salt stays in the dish.']},
  {n:'Water + alcohol',p:['alc','water'],st:['distil'],say:['Alcohol boils first, so it travels to the cold flask. Water stays behind.']},
  {n:'Iron filings + sulphur',p:['iron','sulphur'],st:['magnet'],say:['Only the iron jumps to the magnet.']}];
 let ji=0,si=0,busy=false,wrong=0;
 const mx=P?110:150,my=P?270:330,bw=P?118:130,bh=P?130:140;
 const TH=QLab.vt3.T,Mt=VT.M,K_=.024;
 const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 let dots=[];
 const COL={sand:0xb08a4a,salt:0xffffff,iron:0x5d6575,sulphur:0xf2d13a,alc:0xf4a6c8};
 const wet=j=>j.p.includes('water');
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:wet(J[0])?.62:0,color:J[0].p.includes('alc')?'#f6dbe8':'#bfe3ff',label:''});
 const jx=jar.g.position.x,jz=jar.g.position.z,hwJ=jar.hw*K_,gR=VT.group(),X=((P?290:560)-W/2)*K_;
 const nameL=VT.followLabel(()=>new TH.Vector3(jx,jar.hh+.7,jz));nameL.style.cssText+=';font-weight:800;color:#2b2350;white-space:nowrap';
 const stepL=VT.followLabel(()=>new TH.Vector3(jx,-.6,jz+hwJ+.5));stepL.style.cssText+=';font-weight:800;color:#2b2350;white-space:pre;text-align:center;font-size:'+(P?'11px':'13px');
 const appL=VT.followLabel(()=>new TH.Vector3(X,-.5,jz+1.3));appL.style.cssText+=';font-weight:700;white-space:nowrap;font-size:11px';
 const resL=VT.followLabel(()=>new TH.Vector3(X,3.5,jz));resL.style.cssText+=';font-weight:800;color:#2b2350;white-space:nowrap;font-size:12px';
 const mvTo=(o,x,y,z,ms)=>{const a=o.c.position.x,b=o.c.position.y,c0=o.c.position.z;raf({ms,fn:k=>o.c.position.set(a+(x-a)*k,b+(y-b)*k,c0+(z-c0)*k)});o.x=x;o.y=y;o.z=z};
 const glassBk=(x,r,h)=>{const m=VT.add(new TH.CylinderGeometry(r,r*.9,h,24,1,true),VT.glassM(.35),x,h/2,jz,gR);m.material.side=TH.DoubleSide;VT.add(new TH.TorusGeometry(r,.03,6,24),Mt(0x5a7fb0,.4),x,h,jz,gR).rotation.x=Math.PI/2;return m};
 function draw(){while(gR.children.length){const c=gR.children.pop();c.geometry&&c.geometry.dispose()}dots.forEach(o=>o.c.parent&&o.c.parent.remove(o.c));dots=[];appL.textContent='';resL.textContent='';const j=J[ji];
  jar.setLevel(wet(j)?.62:0,300);jar.setColor(j.p.includes('alc')?'#f6dbe8':'#bfe3ff',300);nameL.textContent=j.n;
  const top=wet(j)?jar.hh*.9*.62:.5;
  const mk=(k,n,y0,y1)=>{for(let i=0;i<n;i++){const c=VT.add(new TH.SphereGeometry(k==='iron'?.065:k==='salt'||k==='alc'?.07:.09,8,6),Mt(COL[k],.4),0,0,0,jar.g.parent);const o={c,k,x:jx+(Math.random()-.5)*hwJ*1.6,y:y0+Math.random()*(y1-y0),z:jz+(Math.random()-.5)*hwJ*1.3};c.position.set(o.x,o.y,o.z);dots.push(o)}};
  if(j.p.includes('sand'))mk('sand',16,.12,.3);
  if(j.p.includes('salt'))mk('salt',16,.35,Math.max(.5,top-.2));
  if(j.p.includes('alc'))mk('alc',14,.35,Math.max(.5,top-.2));
  if(j.p.includes('iron'))mk('iron',20,.12,.5);
  if(j.p.includes('sulphur'))mk('sulphur',20,.12,.5);
  stepL.textContent=`${ji+1} of ${J.length}: ${j.n}`+(J[ji].st.length>1?`\nStep ${si+1} of ${J[ji].st.length}`:'')}
 const fx={
 async filter(j){
  glassBk(X,.95,1.3);const fn=VT.add(new TH.ConeGeometry(1.05,.95,24,1,true),Mt(0xf4efe0,.8),X,1.75,jz,gR);fn.rotation.x=Math.PI;fn.material.side=TH.DoubleSide;VT.add(new TH.CylinderGeometry(.07,.07,.35,8),Mt(0xcfd8e6,.3),X,1.15,jz,gR);
  appL.textContent='Filter paper in funnel';L.snd.whoosh&&L.snd.whoosh();
  dots.filter(d=>d.k==='sand').forEach(d=>mvTo(d,X+(Math.random()-.5)*.8,1.95+Math.random()*.1,jz+(Math.random()-.5)*.5,900));
  jar.setLevel(0);await sc.sleep(1000);
  const lq=VT.add(new TH.CylinderGeometry(.85,.8,.55,20),Mt(0xbfe3ff,.2),X,.32,jz,gR);lq.material.transparent=true;lq.material.opacity=.8;
  dots.filter(d=>d.k!=='sand').forEach(d=>mvTo(d,X+(Math.random()-.5)*.9,.15+Math.random()*.4,jz+(Math.random()-.5)*.5,900));await sc.sleep(900);
  resL.textContent='Sand stays on the paper'},
 async evaporate(j){
  const dish=VT.add(new TH.SphereGeometry(1,22,10,0,Math.PI*2,Math.PI/2,Math.PI/2),Mt(0xd8dde6,.4,.4),X,1.0,jz,gR);dish.scale.set(1.2,.5,1.2);dish.material.side=TH.DoubleSide;
  VT.add(new TH.CylinderGeometry(.45,.5,.8,14),Mt(0x8a96a8,.4,.5),X,.4,jz,gR);const fl=VT.add(new TH.ConeGeometry(.25,.6,10),new TH.MeshBasicMaterial({color:0xff8a1f}),X,.85,jz,gR);
  appL.textContent='Evaporating dish on burner';L.snd.fizz&&L.snd.fizz();
  dots.filter(d=>d.k==='salt'||d.k==='sand').forEach((d,i)=>mvTo(d,X+((i%8)-3.5)*.12,.62+Math.floor(i/8)*.1,jz+(Math.random()-.5)*.3,1100));
  jar.setLevel(0);
  for(let i=0;i<6;i++){const s=VT.add(new TH.SphereGeometry(.15,8,6),Mt(0xffffff,.9),X+(i-2.5)*.18,1.2,jz,gR);s.material.transparent=true;setTimeout(()=>raf({ms:1400,fn:k=>{s.position.y=1.2+k*2;s.material.opacity=.7*(1-k)}}),40+i*100)}
  await sc.sleep(1500);resL.textContent='White salt crystals left'},
 async distil(j){
  const p0=new TH.Vector3(jx+hwJ+.2,jar.hh,jz),p1=new TH.Vector3((jx+X)/2,jar.hh+1.8,jz),p2=new TH.Vector3(X,2.6,jz),cv=new TH.CatmullRomCurve3([p0,p1,p2]);
  VT.add(new TH.TubeGeometry(cv,24,.11,8),Mt(0x7a8aa8,.4,.3),0,0,0,gR);glassBk(X,.9,1.5);
  appL.textContent='Cold receiver';L.snd.fizz&&L.snd.fizz();
  const lq=VT.add(new TH.CylinderGeometry(.82,.76,1,20),Mt(0xbfe3ff,.2),X,0,jz,gR);lq.material.transparent=true;lq.material.opacity=.8;lq.scale.y=.01;raf({ms:1600,fn:k=>{lq.scale.y=.01+k*.6;lq.position.y=.5*lq.scale.y}});
  for(let i=0;i<5;i++){const d=VT.add(new TH.SphereGeometry(.1,8,6),Mt(0x9fd3f2,.2),p0.x,p0.y,jz,gR);setTimeout(()=>raf({ms:1200,fn:k=>{const q=cv.getPoint(k);d.position.copy(q);if(k>=1)d.visible=false}}),100+i*250)}
  jar.setLevel(.1);dots.filter(d=>d.k==='salt'||d.k==='alc').forEach(d=>{d.c.visible=false});await sc.sleep(1700);
  resL.textContent='Pure liquid collected'},
 async magnet(j){
  const mg=new TH.Group();mg.position.set(X,2.3,jz);gR.add(mg);VT.add(new TH.BoxGeometry(.25,.9,.3),Mt(0xdd3333,.4),-.4,0,0,mg);VT.add(new TH.BoxGeometry(.25,.9,.3),Mt(0xdd3333,.4),.4,0,0,mg);VT.add(new TH.BoxGeometry(1.05,.25,.3),Mt(0xdd3333,.4),0,.5,0,mg);
  appL.textContent='Magnet';L.snd.pop&&L.snd.pop();
  dots.filter(d=>d.k==='iron').forEach((d,i)=>mvTo(d,X-.55+(i%6)*.22,1.7+Math.floor(i/6)*.14,jz,1100));await sc.sleep(1300);
  resL.textContent='Iron sticks. Sulphur stays.'}};
 const NAMES={filter:'Filter',evaporate:'Evaporate',distil:'Distil',magnet:'Magnet'};
 sc.apply=async m=>{if(busy)return;const j=J[ji];if(!j)return;
  if(m!==j.st[si]){wrong++;L.snd.no&&L.snd.no();const hints={filter:'Filtering catches undissolved solids. Is anything undissolved here?',evaporate:'Evaporation gets a dissolved solid. Is anything dissolved here?',distil:'Distillation needs liquids with different boiling points.',magnet:'A magnet only attracts magnetic things like iron.'};
   sc.say(`${NAMES[m]} will not work yet. ${hints[m]}`,'warn');if(chal)api.nope(hints[m]);return}
  busy=true;gR.innerHTML=gR.innerHTML;await fx[m](j);L.snd.ok&&L.snd.ok();sc.say(j.say[si],'ok');
  si++;
  if(si>=j.st.length){await sc.sleep(1800);ji++;si=0;
   if(ji>=J.length){sc.say(chal?'Sand, salt and water, all separated!':'All four mixtures separated. You pick the method from what is different.','ok');if(chal)api.solved();else{api.award('did');api.ready()}busy=false;return}
   draw()}
  else{await sc.sleep(500);const keep=gR.innerHTML;draw();}
  busy=false};
 // tools
 const defs=[['filter','🧻 Funnel',[(g)=>{const c=VT.add(new (QLab.vt3.T).ConeGeometry(.5,.6,20,1,true),VT.M(0xf4efe0,.8),0,.6,0,g);c.rotation.x=Math.PI;c.material.side=QLab.vt3.T.DoubleSide;VT.add(new (QLab.vt3.T).CylinderGeometry(.06,.06,.3,8),VT.M(0xcfd8e6,.3),0,.15,0,g)}]],
  ['evaporate','Burner',['burner']],
  ['distil','Condenser',[(g)=>{const t=VT.add(new (QLab.vt3.T).CylinderGeometry(.14,.14,1.1,12),VT.M(0xcde9f9,.2),0,.35,0,g);t.rotation.z=Math.PI/2-.35;t.material.transparent=true;t.material.opacity=.85}]],
  ['magnet','Magnet',['magnet']]];
 const names={filter:'Funnel',evaporate:'Burner',distil:'Condenser',magnet:'Magnet'};
 defs.forEach((d,i)=>{sc.tool({x:P?48+i*98:110+i*100,y:P?492:450,label:names[d[0]],ly:P?38:36,scale:.85,m3:d[2],use:v=>sc.apply(d[0])})});
 draw();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag a tool onto the beaker</b>, or tap a button.</p><div class="row" style="flex-wrap:wrap">${defs.map(d=>`<button data-m="${d[0]}">${d[1]||names[d[0]]}</button>`).join('')}</div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Separate all 4 mixtures to unlock the next step.</p>'}`;
 api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>sc.apply(b.dataset.m));
 sc.say(chal?'Muddy salt water. Which tool first?':'Look at the first mixture. Which tool will separate it?')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A beaker with a mixture and a funnel, burner, condenser and magnet to separate it'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?270:330,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?30:22,1.8);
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
id:'c9_separate',code:'9-C1',title:'Separate the mixture: filter, evaporate, distil',grade:9,subject:'Chemistry',emoji:'🧫',
hook:{title:'Muddy salt water: how do you get clean water and salt from it?',text:'Different mixtures need different methods. Pick the right tool for each job.'},
prior:'You tried filtering and evaporating in Grade 8. Here you choose between methods.',
guess:{q:'To get sand out of sand-and-water, you should…',options:['Evaporate it','Filter it','Distil it','Dissolve it'],answer:1,hint:'Sand does not dissolve. A filter catches big pieces.',after:'Now try harder mixtures.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.apply('filter'),'Sand is not dissolved. The funnel catches it.',900],[S=>S.apply('evaporate'),'Salt is dissolved. Heating drives off the water.',900],[S=>S.apply('distil'),'Two liquids? Use their different boiling points.',900],[S=>S.apply('magnet'),'Iron is magnetic, sulphur is not.',900]],
why:['Pick the method from the <b>property that differs</b> between the parts of the mixture.','<b>Filtration</b> separates an undissolved solid from a liquid. <b>Evaporation</b> gets a dissolved solid. <b>Distillation</b> separates liquids by boiling point. A <b>magnet</b> separates magnetic from non-magnetic.','If one method does not work, ask what is different: size, solubility, boiling point, magnetism.','Many real jobs need two or three methods one after another.'],
check:[{q:'Which separates alcohol from water?',options:['Filtration','Distillation','Magnet','Sieving'],answer:1,why:'Alcohol and water have different boiling points.',hint:'Both are liquids.'},
 {q:'Dissolved salt is separated from water by…',options:['Filtration','A magnet','Evaporation','Sieving'],answer:2,why:'Dissolved salt passes through a filter, so evaporate the water.',hint:'The salt is dissolved.'},
 {q:'Why can a magnet separate iron filings from sulphur?',options:['Iron is magnetic, sulphur is not','Sulphur is heavier','Iron dissolves','Sulphur melts'],answer:0,why:'Only iron is attracted to a magnet.',hint:'Test each with a magnet.'}],
challenge:{text:'Separate <b>muddy salt water</b> into sand, salt and clean water. Choose the methods in the right order: filter, then evaporate, then distil.',win:'Filter first, then remove the water. The steps depend on what is dissolved.'},
real:['Water treatment plants filter muddy river water.','Petrol, diesel and kerosene are separated from crude oil by distillation.','Scrap yards use giant magnets to lift iron.'],
words:{Mixture:'Two or more substances together, not joined chemically.',Filtration:'Separating an undissolved solid from a liquid.',Distillation:'Separating liquids by boiling point.',Residue:'What is left behind on the filter paper.'}
});
})();
