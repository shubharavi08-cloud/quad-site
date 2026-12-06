(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur,THREE_=QLab.vt3.T;
 const sc=L.scene(stage,{alt:'An item that corrodes or goes rancid, and protection tools to drag onto it'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const PR=[['Iron gate','rusts (reddish-brown)',['paint','galvanise'],'Paint or zinc stops air and water reaching the iron.'],['Copper vessel','turns green (corrosion)',['lacquer'],'A varnish or lacquer coat keeps air away. Copper is also kept clean and dry.'],['Silver spoon','turns black (tarnish)',['anti-tarnish cloth'],'Silver reacts with sulphur gases in air. Special cloths or sealed bags protect it.'],['Packet of chips','goes rancid',['nitrogen'],'Packets are flushed with nitrogen so no oxygen is left.'],['Cooking oil','goes rancid',['antioxidant'],'Antioxidants such as BHA or vitamin E react with oxygen first.']];
 const METH=[['paint','🖌️','Paint'],['galvanise','⚙️','Zinc'],['lacquer','🧴','Lacquer'],['anti-tarnish cloth','🧽','Cloth'],['nitrogen','💨','N₂ gas'],['antioxidant','🧪','Anti-ox'],['water','💧','Water']];
 const seen=new Set();let k=chal?3:0,done=false,busy=false;
 const gI=E('g',{},sc.gMain);
 const tgt=sc.vessel({x:W/2,y:P?330:300,type:'beaker',w:P?200:240,h:P?160:170,level:0,color:'#fff',label:''});tgt.g.children.forEach(c=>{if(c!==tgt.hit)c.visible=false});const IG=VT.group(),ttl=VT.title('');sc.gMain.appendChild(gI);
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 function q(x){return api.ctrl.querySelector(x)}
 function draw(){const p=PR[k],ok=done;while(IG.children.length){const c=IG.children.pop();c.geometry&&c.geometry.dispose()}VT.clearMarks();
  const dmg=!ok,A=(geo,mat,x,y,z)=>VT.add(geo,mat,x,y,z,IG),B=THREE_.BoxGeometry,Cy=THREE_.CylinderGeometry,Sp=THREE_.SphereGeometry,M=VT.M;
  const rustC=k===0?'#b4562a':k===1?'#3a9d7e':k===2?'#222222':'#c9a227';
  if(k===0){const pc=ok?0x6b7690:0x8a929c,bc=ok?0x2e7d5b:(dmg?0xa8643a:0x8a929c);A(new B(.3,3.4,.3),M(pc,.5,.4),-2.2,1.7,0);A(new B(.3,3.4,.3),M(pc,.5,.4),2.2,1.7,0);A(new B(4.6,.2,.2),M(pc,.5,.4),0,3.2,0);A(new B(4.6,.2,.2),M(pc,.5,.4),0,.4,0);for(let i=0;i<7;i++)A(new B(.16,2.8,.16),M(bc,.6,.4),-1.8+i*.6,1.8,0)}
  else if(k===1){A(new Cy(1.9,1.25,2.4,28),M(ok?0xd8863f:0x7fc9a8,.35,.6),0,1.3,0);A(new Cy(2.05,2.05,.2,28),M(ok?0xd8863f:0x6fb898,.35,.6),0,2.55,0);A(new THREE_.TorusGeometry(.8,.1,8,16,Math.PI),M(0x5a3a1a,.5),0,2.7,0)}
  else if(k===2){const e=A(new Sp(1,24,16),M(ok?0xe6e9ef:0x3a3a42,.25,.7),0,2.4,0);e.scale.set(.95,1.3,.25);const h=A(new Cy(.18,.12,2.2,12),M(ok?0xe6e9ef:0x3a3a42,.25,.7),0,.7,0)}
  else if(k===3){const b=A(new B(3.2,3.6,.8),M(0xffcf4a,.5),0,1.9,0);b.rotation.z=.02;A(new B(3.2,.2,.9),M(0xc9a227,.5),0,3.7,0);A(new B(3.2,.2,.9),M(0xc9a227,.5),0,.1,0)}
  else{A(new Cy(.9,.9,2.6,24),M(ok?0xffe9a3:0xc9a227,.3),0,1.4,0);A(new Cy(.4,.55,.6,16),M(0xe5534b,.5),0,3.0,0)}
  if(dmg&&k<3)for(let i=0;i<9;i++){const s=A(new Sp(.16+(i%3)*.04,8,6),M(rustC,.9),-1.6+(i*.43)%3.2,.8+(i*.37)%2,.2);}
  if(k===3)VT.mark(tgt,'emoji',{t:ok?'💨':'🤢'});
  ttl.textContent=p[0]+(ok?': ✅ protected':': in air it '+p[1]);ttl.style.color=ok?'#2e9d5b':'#c0281d'}
 sc.item=i=>{if(chal||busy)return;k=i;done=false;draw();q('#it').querySelectorAll('button').forEach(x=>x.className=+x.dataset.i===i?'pri':'')};
 sc.protect=m=>{if(busy)return;const p=PR[k];
  if(p[2].includes(m)){done=true;draw();L.snd.ok&&L.snd.ok();sc.say('✅ '+p[3],'ok');seen.add(k);if(chal)api.solved();else if(seen.size>=4){api.award('did');api.ready()}}
  else{L.snd.no&&L.snd.no();const msg=m==='water'?'❌ Water makes most of these worse!':'❌ That does not help this item. Think: what is attacking it?';sc.say(msg,'warn');if(chal)api.nope('That will not stop oxygen from reaching the chips. Think about what you can fill the packet with.')}};
 const n=METH.length;METH.forEach((m,i)=>sc.tool({x:P?36+i*58:W*.1+i*(W*.8/(n-1)),y:P?492:384,label:m[2],ly:P?32:34,scale:P?.7:.85,m3:({paint:['puck','#e5534b'],galvanise:['slab','#9aa4af'],lacquer:['bottle','#caa06b','#7a4a1a'],'anti-tarnish cloth':['slab','#f0e6d0'],nitrogen:['bottle','#9ec8ff','#2b6cb0'],antioxidant:['dropper','#8e5af0'],water:['bottle','#bfe3ff','#4a90e2']})[m[0]],use:()=>sc.protect(m[0])}));
 api.ctrl.innerHTML=`${chal?'<p style="margin:0 0 6px;font-size:14px"><b>Chips go rancid in air. Drag a protection onto the packet.</b></p>':'<p style="margin:0 0 4px;font-size:14px"><b>Pick an item</b>, then <b>drag a protection onto it</b>.</p><div class="row" id="it" style="flex-wrap:wrap">'+PR.map((p,i)=>`<button data-i="${i}">${p[0]}</button>`).join('')+'</div><p class="lockhint" style="margin:6px 0 0;text-align:left">Protect 4 different items to unlock the next step.</p>'}`;
 if(!chal){q('#it').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.item(+b.dataset.i));q('#it button').className='pri'}
 draw();sc.say(chal?'What keeps oxygen away from the chips?':'Pick an item and protect it.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'An item that corrodes or goes rancid, and protection tools to drag onto it'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?330:300,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:21,1.6);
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
id:'c10_oxid',code:'10-C1',title:'Oxidation around us: corrosion and rancidity',grade:10,subject:'Chemistry',emoji:'🧈',
hook:{title:'Rusty iron, green copper, black silver and smelly old oil are all caused by air.',text:'Oxygen slowly attacks many things. Pick the protection that works for each.'},
prior:'You know that iron rusts with air and water.',
guess:{q:'Oil and fat kept for months in air turn smelly and bad (rancid). Why?',options:['They freeze','They are oxidised by oxygen','They dissolve','They lose water only'],answer:1,hint:'Oxygen slowly reacts with fats.',after:'Try protecting each item.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.protect('water'),'Water does not help. It makes rust worse.',900],[S=>S.protect('paint'),'Paint keeps air and water off the iron: protected.',1000],[S=>S.item(3),'Now the packet of chips.',700],[S=>S.protect('nitrogen'),'Nitrogen pushes the oxygen out, so the chips stay fresh.',1000]],
why:['<span class="word">Oxidation</span> is when a substance gains oxygen (or loses electrons). Air slowly oxidises many things.','<b>Corrosion</b> is the slow eating away of metals: iron rusts, copper turns green, silver turns black.','<b>Rancidity</b> is when fats and oils are oxidised and smell and taste bad.','Protection: paint, oil, galvanising (zinc coat), lacquer, airtight packing with nitrogen, and <span class="word">antioxidants</span>.'],
check:[{q:'Chips packets are filled with…',options:['Oxygen','Nitrogen','Carbon dioxide only','Water vapour'],answer:1,why:'Nitrogen is unreactive, so the fat does not turn rancid.',hint:'No oxygen wanted.'},
 {q:'Green coating on copper vessels is…',options:['Rust','Corrosion','Rancidity','Paint'],answer:1,why:'It is copper corroding in air.',hint:'Metals corrode.'},
 {q:'An antioxidant protects food by…',options:['Adding oxygen','Reacting with oxygen first','Freezing it','Adding sugar'],answer:1,why:'It uses up the oxygen before the food does.',hint:'It is a sacrificial guard.'}],
challenge:{text:'Keep a <b>packet of chips</b> from going rancid. Choose the right protection.',win:'Nitrogen flushing: no oxygen, no rancidity.'},
real:['Galvanised roofing sheets last for decades.','Old brass lamps are polished to remove tarnish.','Bakers add antioxidants to extend shelf life.'],
words:{Oxidation:'Gaining oxygen.',Corrosion:'Metal being slowly eaten by air and moisture.',Rancidity:'Fat or oil going bad by oxidation.',Antioxidant:'A substance that stops oxidation.'}
});
})();
