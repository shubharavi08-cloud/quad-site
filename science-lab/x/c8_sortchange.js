(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A card showing a change, to drag into a physical or a chemical bin'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const A=[['Ice melting into water','P','Same substance (water), just a different state.','🧊','💧'],['Paper burning to ash','C','New substances (ash, gases) are made and it cannot be reversed.','📄','🔥'],['An iron nail rusting','C','Rust is a new substance.','🔩','🟤'],['Sugar dissolving in water','P','Sugar is still sugar. Evaporate the water to get it back.','🍬','☕'],['Cooking an egg','C','The egg proteins change. It cannot become raw again.','🥚','🍳'],['Milk turning sour','C','New substances (acids) are made.','🥛','🤢'],['Cutting paper into pieces','P','Only the shape and size changed.','📄','✂️'],['Baking a cake','C','The batter changes into something new. It cannot go back.','🥣','🎂']];
 const B=[['Boiling water into steam','P','Steam is still water.','💧','☁️'],['Lighting a matchstick','C','Burning makes new substances.','🪵','🔥'],['Crushing chalk to powder','P','Smaller pieces of the same chalk.','🧱','⚪'],['Digesting food in the stomach','C','Food is broken down into new substances.','🍚','🧪']];
 const LST=chal?B:A;let i=0,ok=0,wrong=0,busy=false;
 const cw=P?240:300,chh=P?150:140,cx=W/2,cy=P?190:150;
 const binW=P?170:230,binH=P?100:90,by=H-binH-(P?24:20),bxP=W*.27,bxC=W*.73;
 const TH=QLab.vt3.T,Mt=VT.M;
 const vP=sc.vessel({x:bxP,y:300,type:'beaker',w:150,h:90,level:0,label:''}),vC=sc.vessel({x:bxC,y:300,type:'beaker',w:150,h:90,level:0,label:''});
 [vP,vC].forEach((v,j)=>{v.g.children.forEach(c=>{if(c!==v.hit)c.visible=false});const col=j?0xf08a3c:0x2aa5d8,fl=j?0xffe9d6:0xe3f4ff,bw3=3.4,bd=2.2,bh3=1.5;
  VT.add(new TH.BoxGeometry(bw3,.12,bd),Mt(fl,.6),0,.06,0,v.g);[[0,.75,bd/2-.05,bw3,bh3,.1],[0,.75,-bd/2+.05,bw3,bh3,.1],[bw3/2-.05,.75,0,.1,bh3,bd],[-bw3/2+.05,.75,0,.1,bh3,bd]].forEach(q=>{const m=VT.add(new TH.BoxGeometry(q[3],q[4],q[5]),Mt(col,.6),q[0],q[1],q[2],v.g);m.material.transparent=true;m.material.opacity=.55});
  const d=VT.followLabel(()=>new TH.Vector3(v.g.position.x,2.4,v.g.position.z));d.style.cssText+=';white-space:pre;text-align:center;font-weight:800;color:#2b2350;font-size:'+(P?'11px':'14px');d.textContent=(j?'🧪 Chemical change\nnew substance made':'📦 Physical change\nno new substance')});
 const cardT=sc.tool({x:W/2,y:P?470:470,label:'',ly:30,scale:1.3,m3:[(g)=>{VT.add(new TH.BoxGeometry(2.3,1.5,.08),Mt(0xffffff,.5),0,.9,0,g);const b=VT.add(new TH.BoxGeometry(2.4,1.6,.05),Mt(0xcdb8ff,.6),0,.9,-.04,g)}],use:v=>{const k=v===vP?'P':v===vC?'C':null;if(k)sc.sort(k)}});
 const cl=VT.followLabel(()=>new TH.Vector3(cardT.g.position.x,cardT.g.position.y+.95,cardT.g.position.z+.2));cl.style.cssText+=';white-space:pre;text-align:center;font-weight:800;color:#2b2350;font-size:'+(P?'13px':'15px')+';background:#fff;border-radius:14px;padding:8px 12px;line-height:1.5';
 const stL=VT.followLabel(()=>new TH.Vector3(0,-1.3,cardT.g.position.z+1.5));stL.style.cssText+=';font-weight:800;color:#2b2350';
 function status(){stL.textContent=`✅ ${ok} right · ❌ ${wrong} tries · ${Math.min(i+1,LST.length)} of ${LST.length}`}
 function show(){status();if(i>=LST.length){cardT.g.visible=false;cl.textContent='All sorted!';cl.style.color='#2e9d5b';return}
  const c=LST[i];cardT.g.visible=true;cl.style.color='#2b2350';cl.textContent=c[3]+'  ➜  '+c[4]+'\n'+c[0]+'\nIs a NEW substance made?'}
 sc.sort=k=>{if(busy||i>=LST.length)return;const t=LST[i];
  if(t[1]===k){busy=true;ok++;L.snd.ok&&L.snd.ok();sc.say('✅ Right! '+t[2],'ok');i++;setTimeout(()=>{show();busy=false;if(i>=LST.length){if(chal)api.solved();else{api.award('did');api.ready()}}},500)}
  else{wrong++;L.snd.no&&L.snd.no();sc.say('❌ Not quite. Ask: is a new substance made? Try again.','warn');show()}};
 show();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag each card into the right bin</b>, or tap a button.</p><div class="row"><button class="pri" id="p">📦 Physical</button><button class="pri" id="c">🧪 Chemical</button></div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Sort all 8 changes to unlock the next step.</p>'}`;
 api.ctrl.querySelector('#p').onclick=()=>sc.sort('P');api.ctrl.querySelector('#c').onclick=()=>sc.sort('C');
 sc.say('Does a new substance form? Drag the card into a bin.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A card showing a change, to drag into a physical or a chemical bin'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?300:300,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:19,1.6);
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
id:'c8_sortchange',code:'8-C5',title:'Physical or chemical change? Sort them',grade:8,subject:'Chemistry',emoji:'🔀',
hook:{title:'Melting ice and burning paper are both changes. Are they the same kind?',text:'Some changes can be undone and make nothing new. Others make a brand new substance. Sort the changes.'},
prior:'Know that ice melts and paper burns.',
guess:{q:'Which change makes a NEW substance?',options:['Ice melting','Sugar dissolving','Paper burning','Cutting paper'],answer:2,hint:'Can you get the paper back from the ash?',after:'Sort them yourself.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.sort('P'),'Ice melting: still water. Physical change.',900],[S=>S.sort('C'),'Paper burning: ash and gases are new. Chemical change.',900],[S=>S.sort('C'),'Rusting makes new rust. Chemical.',900]],
why:['In a <span class="word">physical change</span> no new substance is made. Only shape, size or state changes. Many can be reversed.','In a <span class="word">chemical change</span> one or more <b>new substances</b> are made. It is usually hard or impossible to reverse.','Clues for a chemical change: a new colour, gas bubbles, light or heat given out, a new smell, or a solid forming.','Ask yourself: <i>is it still the same stuff?</i> If yes, it is physical.'],
check:[{q:'Which is a chemical change?',options:['Folding paper','Melting wax','Rusting of iron','Boiling water'],answer:2,why:'Rust is a new substance.',hint:'Which one makes something new?'},
 {q:'Dissolving sugar in water is…',options:['A chemical change','A physical change','Burning','Rusting'],answer:1,why:'The sugar is still there. You can evaporate the water to get it back.',hint:'Can you taste the sugar?'},
 {q:'Which is a clue that a chemical change has happened?',options:['Same shape','Gas bubbles and a new smell','Smaller pieces','Colder water'],answer:1,why:'Gas, colour change, light, heat and new smells are chemical clues.',hint:'Think of milk turning sour.'}],
challenge:{text:'Four tricky changes. Sort them all <b>correctly</b>.',win:'You sorted them like a chemist.'},
real:['Cooking changes food chemically, so you cannot uncook it.','Freezing water for ice is physical. You can melt it again.','Burning fuel in a vehicle is chemical. It makes new gases.'],
words:{'Physical change':'No new substance is made.','Chemical change':'A new substance is made.',Reversible:'Can be changed back.',Substance:'A kind of matter, like water or sugar.'}
});
})();
