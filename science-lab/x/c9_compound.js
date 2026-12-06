(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;const TH=QLab.vt3&&QLab.vt3.T,Mt=VT&&VT.M;
 const sc=L.scene(stage,{alt:chal?'Sample cards to sort into mixture and compound bins':'A beaker of iron filings and sulphur with a spatula, burner, magnet and acid dropper'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 if(chal){
  const SMP=[{n:'Air',k:'M',w:'Oxygen, nitrogen and other gases, each still itself, just mixed.',pic:'mixA'},{n:'Water',k:'C',w:'Hydrogen and oxygen are joined in a fixed ratio, H₂O.',pic:'h2o'},{n:'Salt water',k:'M',w:'Salt and water are just mixed.',pic:'salty'},{n:'Carbon dioxide',k:'C',w:'Carbon and oxygen are joined, CO₂.',pic:'co2'}];
  const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 let i=0,busy=false;
  const vM=sc.vessel({x:W*.27,y:300,type:'beaker',w:150,h:90,level:0,label:''}),vC=sc.vessel({x:W*.73,y:300,type:'beaker',w:150,h:90,level:0,label:''});
  [vM,vC].forEach((v,j)=>{v.g.children.forEach(c=>{if(c!==v.hit)c.visible=false});const col=j?0xf08a3c:0x2aa5d8,fl=j?0xffe9d6:0xe3f4ff,bw3=3.4,bd=2.2,bh3=1.5;
   VT.add(new TH.BoxGeometry(bw3,.12,bd),Mt(fl,.6),0,.06,0,v.g);[[0,.75,bd/2-.05,bw3,bh3,.1],[0,.75,-bd/2+.05,bw3,bh3,.1],[bw3/2-.05,.75,0,.1,bh3,bd],[-bw3/2+.05,.75,0,.1,bh3,bd]].forEach(q=>{const m=VT.add(new TH.BoxGeometry(q[3],q[4],q[5]),Mt(col,.6),q[0],q[1],q[2],v.g);m.material.transparent=true;m.material.opacity=.55});
   const d=VT.followLabel(()=>new TH.Vector3(v.g.position.x,2.2,v.g.position.z));d.style.cssText+=';font-weight:800;color:#2b2350;font-size:'+(P?'13px':'16px');d.textContent=j?'🧪 Compound':'🥤 Mixture'});
  const s=.0105;let pg=null;
  const atom=(x,y,c,r)=>{const m=VT.add(new TH.SphereGeometry(r*s*1.25,12,10),Mt(c,.35),x*s,.9-y*s,.1,pg);return m};
  const bond=(x1,y1,x2,y2)=>{const dx=(x2-x1)*s,dy=-(y2-y1)*s,len=Math.hypot(dx,dy),m=VT.add(new TH.CylinderGeometry(.025,.025,len,6),Mt(0x555555,.5),(x1+x2)/2*s,.9-(y1+y2)/2*s,.1,pg);m.rotation.z=Math.atan2(dy,dx)-Math.PI/2};
  const SMPpic=p=>{while(pg.children.length){const c=pg.children.pop();c.geometry&&c.geometry.dispose()}const cw=230,chh=150,R=(a,b)=>a+Math.random()*(b-a),x0=-cw/2+14,x1=cw/2-14,y0=-chh/2+34,y1=chh/2-10;
   if(p==='mixA'){for(let k=0;k<26;k++)atom(R(x0,x1),R(y0,y1),[0x2aa5d8,0xe5484d,0x8a96a8][k%3],5.5)}
   else if(p==='salty'){for(let k=0;k<7;k++){const x=R(x0+12,x1-12),y=R(y0+8,y1-8);bond(x,y,x-8,y+8);bond(x,y,x+8,y+8);atom(x,y,0xe5484d,7);atom(x-8,y+8,0xffffff,4.5);atom(x+8,y+8,0xffffff,4.5)}for(let k=0;k<8;k++)atom(R(x0,x1),R(y0,y1),k%2?0x7a5cf0:0x2e9d5b,5)}
   else if(p==='h2o'){for(let k=0;k<9;k++){const x=x0+16+(k%3)*((x1-x0-30)/2),y=y0+12+Math.floor(k/3)*((y1-y0-26)/2);bond(x,y,x-8,y+8);bond(x,y,x+8,y+8);atom(x,y,0xe5484d,7);atom(x-8,y+8,0xffffff,4.5);atom(x+8,y+8,0xffffff,4.5)}}
   else{for(let k=0;k<9;k++){const x=x0+18+(k%3)*((x1-x0-36)/2),y=y0+12+Math.floor(k/3)*((y1-y0-26)/2);bond(x-12,y,x+12,y);atom(x-12,y,0xe5484d,6.5);atom(x,y,0x333333,7.5);atom(x+12,y,0xe5484d,6.5)}}};
  const cardT=sc.tool({x:W/2,y:P?470:470,label:'',ly:30,scale:1.7,m3:[(g)=>{VT.add(new TH.BoxGeometry(2.3,1.5,.08),Mt(0xffffff,.5),0,.9,0,g);VT.add(new TH.BoxGeometry(2.4,1.6,.05),Mt(0xcdb8ff,.6),0,.9,-.04,g);pg=new TH.Group();g.add(pg)}],use:v=>{const k=v===vM?'M':v===vC?'C':null;if(k)sc.sort(k)}});
  const cl=VT.followLabel(()=>new TH.Vector3(cardT.g.position.x,cardT.g.position.y+3.45,cardT.g.position.z+.2));cl.style.cssText+=';white-space:pre;text-align:center;font-weight:800;color:#2b2350;font-size:'+(P?'13px':'15px')+';background:#fff;border-radius:14px;padding:6px 12px;line-height:1.4';
  function show(){if(i>=SMP.length){cardT.g.visible=false;cl.textContent='All sorted!';cl.style.color='#2e9d5b';return}
   cardT.g.visible=true;cl.style.color='#2b2350';cl.textContent=SMP[i].n+'\nDrag the card into a bin';SMPpic(SMP[i].pic)}
  sc.sort=k=>{if(busy||i>=SMP.length)return;const s=SMP[i];
   if(s.k===k){busy=true;L.snd.ok&&L.snd.ok();sc.say('✅ '+s.w,'ok');i++;setTimeout(()=>{show();busy=false;if(i>=SMP.length)api.solved()},450)}
   else{L.snd.no&&L.snd.no();sc.say('Look closely. Are the different atoms joined together in one fixed pattern, or just mixed?','warn');api.nope('Compounds have atoms joined in a repeating pattern. Mixtures have separate bits just mixed together.');show()}};
  show();sc.say('Look at each card. Joined atoms mean compound. Loose bits mean mixture.');return}
 // ---------- learn: bench
 let state='sep',busy=false;const tests=new Set();
 const mx=P?150:250,my=P?280:322,bw=P?170:190,bh=P?110:120;
 const jar=sc.vessel({x:mx,y:my,type:'beaker',w:bw,h:bh,level:0,label:'Test beaker'});
 const raf=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 const jx=jar.g.position.x,jz=jar.g.position.z,hwJ=jar.hw*.024,K_=.024,gF=VT.group();
 let dots=[];
 const labL=VT.followLabel(()=>new TH.Vector3(jx,-.6,jz+hwJ+.6));labL.style.cssText+=';font-weight:800;color:#2b2350;white-space:nowrap;font-size:'+(P?'12px':'13px');
 const flame=VT.group();flame.position.set(jx,0,jz+hwJ+.5);VT.add(new TH.CylinderGeometry(.35,.4,.25,14),Mt(0x8a96a8,.4,.5),0,.12,0,flame);VT.add(new TH.ConeGeometry(.3,.9,12),new TH.MeshBasicMaterial({color:0xff8a1f}),0,.7,0,flame);flame.visible=false;
 const mv=(o,x,y,z,ms)=>{const a=o.x,b=o.y,c0=o.z;o.x=x;o.y=y;o.z=z;raf({ms,fn:k=>o.c.position.set(a+(x-a)*k,b+(y-b)*k,c0+(z-c0)*k)})};
 function setup(){while(gF.children.length)gF.remove(gF.children[0]);dots.forEach(o=>o.c.parent&&o.c.parent.remove(o.c));dots=[];state='sep';
  for(let k=0;k<44;k++){const iron=k<22,x=(iron?-1:1)*(.15+Math.random()*(hwJ*.8)),y=.12+Math.random()*.5,z=(Math.random()-.5)*hwJ*1.3;
   const c=VT.add(new TH.SphereGeometry(.09,8,6),Mt(iron?0x5d6575:0xf2d13a,.4,iron?.5:0),jx+x,y,jz+z,jar.g.parent);dots.push({c,iron,x:jx+x,y,z:jz+z,hx:jx+x,hy:y,hz:jz+z})}
  label()}
 function label(){labL.textContent=state==='sep'?'Two elements: iron (grey) and sulphur (yellow)':state==='mix'?'A mixture: both still visible':'A compound: iron sulphide'}
 const rnd=()=>[jx+(Math.random()-.5)*hwJ*1.6,.12+Math.random()*.5,jz+(Math.random()-.5)*hwJ*1.3];
 const fx={
  async mix(){if(state!=='sep'){sc.say(state==='mix'?'Already mixed.':'It is already a new substance. You cannot un-mix it.','');return}
   L.snd.whoosh&&L.snd.whoosh();for(let r=0;r<3;r++){dots.forEach(o=>{const p=rnd();mv(o,p[0],p[1],p[2],500)});await sc.sleep(550)}
   dots.forEach(o=>{o.hx=o.x;o.hy=o.y;o.hz=o.z});state='mix';label();sc.say('Stirred together. Each part is still its own substance.','ok')},
  async heat(){if(state==='sep'){sc.say('Stir them together first, then heat.','warn');return}if(state==='comp'){sc.say('Already changed. It is a new substance now.','');return}
   flame.visible=true;jar.glow&&jar.glow('#ff4a1c',true);L.snd.fizz&&L.snd.fizz();
   await sc.sleep(1400);dots.forEach(o=>{o.c.material.color.set(0x25252c);mv(o,o.x*.5+jx*.5,.12+Math.random()*.35,o.z,900)});await sc.sleep(1100);
   flame.visible=false;jar.glow&&jar.glow('#ff4a1c',false);state='comp';label();sc.say('A red glow, then a NEW black solid. Iron and sulphur joined: iron sulphide.','ok')},
  async magnet(){if(state==='sep'){sc.say('Iron alone is magnetic, of course. Stir them together first.','');return}
   const mg=new TH.Group();mg.position.set(jx,jar.hh+.7,jz);gF.add(mg);VT.add(new TH.BoxGeometry(.2,.7,.25),Mt(0xdd3333,.4),-.3,0,0,mg);VT.add(new TH.BoxGeometry(.2,.7,.25),Mt(0xdd3333,.4),.3,0,0,mg);VT.add(new TH.BoxGeometry(.8,.2,.25),Mt(0xdd3333,.4),0,.4,0,mg);L.snd.pop&&L.snd.pop();
   if(state==='mix'){const irons=dots.filter(o=>o.iron);const sv=irons.map(o=>[o.x,o.y,o.z]);irons.forEach((o,k)=>{const a=o.x,b=o.y,c0=o.z;mv(o,jx-.3+(k%6)*.12,jar.hh+.2+Math.floor(k/6)*.14,jz,900)});await sc.sleep(1100);sc.say('The magnet lifts the iron out. It is still a mixture.','ok');tests.add('mix');await sc.sleep(900);irons.forEach((o,k)=>mv(o,o.hx,o.hy,o.hz,700));await sc.sleep(800)}
   else{dots.forEach(o=>{o.c.position.x=o.x+(Math.random()-.5)*.15});await sc.sleep(900);dots.forEach(o=>o.c.position.set(o.x,o.y,o.z));sc.say('Nothing sticks. The iron has changed into something new.','ok');tests.add('comp');await sc.sleep(500)}
   while(gF.children.length)gF.remove(gF.children[0]);if(tests.has('mix')&&tests.has('comp')){api.award('did');api.ready()}},
  async acid(){if(state==='sep'){sc.say('Mix them first.','');return}
   const dr=VT.add(new TH.SphereGeometry(.14,10,8),Mt(0x9fd3f2,.2),jx,jar.hh+1.2,jz,gF);raf({ms:700,fn:k=>{dr.position.y=jar.hh+1.2-(jar.hh*.8+1.2)*k}});await sc.sleep(750);gF.remove(dr);
   jar.bubbles&&jar.bubbles(1800,10,'#fff');L.snd.fizz&&L.snd.fizz();await sc.sleep(1800);
   if(state==='mix')sc.say('Fizzing: the iron makes hydrogen gas. Sulphur does nothing.','ok');else{const sl=VT.followLabel(()=>new TH.Vector3(jx,jar.hh+.8,jz));sl.textContent='🤢';sl.style.cssText+=';font-size:28px';sc.say('A new gas with a rotten-egg smell: hydrogen sulphide. A new substance reacts in a new way.','ok');await sc.sleep(1200);sl.style.display='none'}}};
 sc.run=async m=>{if(busy)return;busy=true;try{await fx[m]()}finally{busy=false}};
 sc.reset=()=>{if(busy)return;setup();sc.say('Fresh iron and sulphur. Stir them together first.')};
 const defs=[['mix','Spatula',['spoon','#cfd6e0']],
  ['heat','Burner',['burner']],
  ['magnet','Magnet',['magnet']],
  ['acid','Acid',['dropper']]];
 defs.forEach((d,i)=>sc.tool({x:P?48+i*98:420+i*88,y:P?492:372,label:d[1],ly:P?38:36,scale:.85,m3:d[2],use:v=>sc.run(d[0])}));
 setup();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag a tool onto the beaker</b>, or tap a button.</p><div class="row" style="flex-wrap:wrap"><button class="pri" data-m="mix">🥄 Mix</button><button class="pri" data-m="heat">🔥 Heat</button><button data-m="magnet">🧲 Magnet</button><button data-m="acid">🧪 Acid</button><button id="rs">↺ Start again</button></div><p class="lockhint" style="margin:6px 0 0;text-align:left">Test with the magnet BEFORE and AFTER heating to unlock the next step.</p>`;
 api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>sc.run(b.dataset.m));api.ctrl.querySelector('#rs').onclick=()=>sc.reset();
 sc.say('Grey iron filings and yellow sulphur. Stir them, then test.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'Sample cards to sort into mixture and compound bins, or a beaker of iron and sulphur with tools'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:(api.challenge?300:(sc0.portrait?280:322)),tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:19,1.7);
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
id:'c9_compound',code:'9-C3',title:'Mixture or compound? Iron and sulphur',grade:9,subject:'Chemistry',emoji:'🔶',
hook:{title:'Iron is a magnetic grey metal. Sulphur is a yellow powder. What happens when you heat them together?',text:'Mixing keeps both substances as they are. Heating makes a brand new compound.'},
prior:'Know that elements are made of one kind of atom.',
guess:{q:'Iron filings and sulphur powder are just stirred together. Can a magnet pull the iron out?',options:['Yes, they are only mixed','No, they have joined','Only if heated','No, sulphur is magnetic'],answer:0,hint:'In a mixture each substance keeps its own properties.',after:'Test both the mixture and the heated product.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.run('mix'),'Stir iron and sulphur together. It is only a mixture.',900],[S=>S.run('magnet'),'The magnet pulls the iron out. Both are unchanged.',900],[S=>S.run('heat'),'Now heat it strongly. A black solid forms.',900],[S=>S.run('magnet'),'The magnet cannot pull it out now. It is a new compound.',900]],
why:['In a <span class="word">mixture</span> the substances are just together. Each keeps its <b>own properties</b> and can be separated by physical methods such as a magnet.','In a <span class="word">compound</span> the elements are <b>chemically joined</b> in a fixed ratio. It has <b>new properties</b>, and you cannot separate it by physical methods.','Iron + sulphur (mixed) → magnet separates iron. Iron + sulphur (heated) → iron sulphide, not magnetic.','Water (H₂O) and carbon dioxide (CO₂) are compounds. Air and salt water are mixtures.'],
check:[{q:'Which keeps the properties of its parts?',options:['A compound','A mixture','Both','Neither'],answer:1,why:'In a mixture each part keeps its properties.',hint:'The magnet test.'},
 {q:'Iron sulphide is…',options:['A mixture','A compound','An element','An atom'],answer:1,why:'Iron and sulphur are chemically joined.',hint:'It is not magnetic.'},
 {q:'Which is a compound?',options:['Air','Salt water','Water','Muddy water'],answer:2,why:'Water has hydrogen and oxygen chemically joined.',hint:'A fixed formula H₂O.'}],
challenge:{text:'Sort four samples: <b>mixture or compound</b>?',win:'Air and salt water are mixtures. Water and carbon dioxide are compounds.'},
real:['Table salt (NaCl) is a compound of a dangerous metal and a poisonous gas.','Air is a mixture. Its gases can be separated by cooling.','Rust is a compound of iron and oxygen.'],
words:{Element:'Only one kind of atom.',Compound:'Different elements chemically joined in a fixed ratio.',Mixture:'Substances together, not joined.','Chemical formula':'Shows which elements and how many atoms.'}
});
})();
