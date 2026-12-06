(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'Two beakers, one of water and one of cooking oil, with jars of substances to try'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const WS={sugar:[1,'#fff'],salt:[1,'#fff'],sand:[0,'#d9b86a'],chalk:[0,'#f3f3ee'],'baking soda':[1,'#fff'],vinegar:[1,'#f0e6c8'],'copper sulphate':[1,'#2a7fff'],ghee:[0,'#f5d96b'],'mustard oil':[0,'#e8b82a']};
 const OS={ghee:1,'mustard oil':1};
 const list=chal?['sugar','sand','copper sulphate','chalk','ghee']:Object.keys(WS);
 const by=P?300:310,bw=P?140:150,bh=P?130:140,mx1=P?110:200,mx2=P?290:440;
 const jW=sc.vessel({x:mx1,y:by,type:'beaker',w:bw,h:bh,level:.6,color:'#cde9f9',label:'Water'});
 const jO=sc.vessel({x:mx2,y:by,type:'beaker',w:bw,h:bh,level:.6,color:'#f5e29a',label:'Cooking oil'});
 const log={};let busy=false;
 const TH=QLab.vt3.T,GD=VT.group();let drops=[];
 const tabL=VT.followLabel(()=>new TH.Vector3((jW.g.position.x+jO.g.position.x)/2,-1.0,jW.g.position.z+.9));tabL.style.cssText+=';font-weight:800;color:#2b2350;white-space:pre';if(P)tabL.style.display='none';

 const dissolves=(it,sv)=>sv==='water'?WS[it][0]:(OS[it]?1:0);
 const clearOne=sv=>{drops=drops.filter(o=>{if(o.sv===sv){GD.remove(o.m);o.m.geometry.dispose();return false}return true});(sv==='water'?jW:jO).setColor(sv==='water'?'#cde9f9':'#f5e29a',300)};
 function table(){const ks=Object.keys(log);tabL.textContent=ks.length?ks.slice(-4).map(k=>(log[k]?'✅ ':'❌ ')+k).join('  '):'Drag a jar onto a beaker'}
 sc.test=async(it,sv)=>{if(busy)return;if(chal&&sv==='oil')sv='water';busy=true;clearOne(sv);const v=sv==='water'?jW:jO,hwW=bw/2*.024,topY=v.hh*.95*.6,d=dissolves(it,sv),px=v.g.position.x,pz=v.g.position.z;
  const n=10,els=[];for(let i=0;i<n;i++){const m=VT.add(new TH.SphereGeometry(.14,10,8),VT.M(WS[it][1],.5),px+(Math.random()-.5)*hwW,topY+2.2+Math.random()*.8,pz+(Math.random()-.5)*hwW,GD);const o={m,sv,x:m.position.x,z:m.position.z};els.push(o);drops.push(o);const yb=.2+Math.random()*.08;setTimeout(()=>VT.w.tween(k=>{m.position.y=(topY+2.4)+(yb-(topY+2.4))*k*k},900),i*50)}
  L.snd.drop&&L.snd.drop();await sc.sleep(1200);v.shake&&v.shake();await sc.sleep(1000);
  if(d){els.forEach(o=>{o.m.material.transparent=true;VT.w.tween(k=>{o.m.material.opacity=1-k},1200)});if(WS[it][1]==='#2a7fff'&&sv==='water')v.setColor('#8ec9ff',1200);await sc.sleep(1300);els.forEach(o=>{GD.remove(o.m);drops=drops.filter(q=>q!==o)});sc.say(`✅ ${it} dissolves in ${sv}. It is soluble.`,'ok')}
  else{if(it==='ghee'||it==='mustard oil'){els.forEach((o,i)=>{const y0=o.m.position.y;VT.w.tween(k=>{o.m.position.y=y0+(topY+.05-y0)*k},1000)});await sc.sleep(1100)}sc.say(`❌ ${it} does not dissolve in ${sv}. It is insoluble.`,'warn')}
  log[it+' in '+sv]=!!d;table();
  if(chal){if(it==='copper sulphate'&&sv==='water'){L.snd.ok&&L.snd.ok();api.solved()}else api.nope('Not yet. Which substance gives a clear blue liquid? Try each and look at the beaker.')}
  else if(Object.keys(log).length>=7&&new Set(Object.values(log)).size===2){api.award('did');api.ready()}
  busy=false};
 sc.clear=()=>{if(busy)return;drops.forEach(o=>GD.remove(o.m));drops=[];jW.setColor('#cde9f9',200);jO.setColor('#f5e29a',200);sc.say('Both beakers are clean.')};
 const half=Math.ceil(list.length/2);
 list.forEach((it,i)=>{const row=P?(i<5?0:1):0,col=P?(i<5?i:i-5):i;sc.tool({x:P?44+col*80:96+col*72,y:P?(row?545:470):440,label:it.split(' ')[0],ly:30,scale:.72,m3:['bottle',WS[it][1],'#7a5cf0'],use:v=>sc.test(it,v===jO?'oil':'water')})});
 table();
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px">${chal?'<b>Find the substance that gives a clear blue liquid in water.</b> Drag a jar onto the beaker.':'<b>Drag a jar onto the water or the oil beaker.</b> Does it dissolve?'}</p><div class="row" style="flex-wrap:wrap">${list.map(x=>`<button data-i="${x}">${x}</button>`).join('')}</div><div class="row"><button id="wo">Test in 💧 water</button>${chal?'':'<button id="oo">Test in 🫒 oil</button>'}<button id="cl">Clean beakers</button></div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Test 7 mixtures, including some that dissolve and some that do not.</p>'}`;
 let sel=list[0];const q=s=>api.ctrl.querySelector(s);api.ctrl.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=b.dataset.i;api.ctrl.querySelectorAll('[data-i]').forEach(x=>x.className=x===b?'pri':'');sc.say(`${sel} selected. Press a test button or drag the jar.`)});
 q('#wo').onclick=()=>sc.test(sel,'water');if(!chal)q('#oo').onclick=()=>sc.test(sel,'oil');q('#cl').onclick=()=>sc.clear();
 sc.say(chal?'Which jar turns the water blue?':'Drag a jar onto a beaker, then watch.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'Two beakers, one of water and one of cooking oil, with jars of substances to try'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?300:310,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?26:20,1.6);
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
id:'c8_solubility',code:'8-C2',title:'Does it dissolve? The solubility tester',grade:8,subject:'Chemistry',emoji:'🧪',
hook:{title:'Sugar disappears in water. Does sand? Does oil?',text:'Test different things in water and in oil, and sort them into soluble and insoluble.'},
prior:'Know what stirring a spoon of sugar into water looks like.',
guess:{q:'Which of these will dissolve in water?',options:['Sand','Chalk powder','Sugar','Cooking oil'],answer:2,hint:'You stir this into tea.',after:'Test them all yourself.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.test('sugar','water'),'Sugar in water: it vanishes. It dissolves.',500],[S=>S.test('sand','water'),'Sand in water: it just sinks. It does not dissolve.',500],[S=>S.test('ghee','water'),'Ghee floats on water. Not soluble.',500],[S=>S.test('ghee','oil'),'But ghee dissolves in oil! The solvent matters.',500]],
why:['A substance that dissolves is <b>soluble</b>. One that does not is <b>insoluble</b>.','Sugar, salt, baking soda, vinegar and copper sulphate dissolve in water. Sand, chalk and oils do not.','Solubility depends on <b>both</b> the substance and the solvent. Ghee and oil dissolve in oil but not in water.','A rule of thumb: <i>like dissolves like</i>. Water mixes with water-loving things, oil with oil-like things.'],
check:[{q:'Sand is stirred into water. We say sand is…',options:['Soluble','Insoluble','Saturated','A solvent'],answer:1,why:'It does not dissolve, so it is insoluble.',hint:'Did the sand disappear?'},
 {q:'Which pair mixes completely?',options:['Oil and water','Ghee and cooking oil','Sand and water','Chalk and water'],answer:1,why:'Ghee is oil-like, so it dissolves in oil.',hint:'Test ghee in the oil.'},
 {q:'Copper sulphate dissolves in water to make…',options:['A clear colourless liquid','A blue solution','A white powder','A gas'],answer:1,why:'Copper sulphate gives a blue solution.',hint:'Look at the colour of the beaker.'}],
challenge:{text:'Make a <b>clear blue solution</b>. Choose the right substance and solvent, then stir.',win:'Copper sulphate dissolves in water to make a bright blue solution.'},
real:['Salt and sugar dissolve in water, so you can cook with them.','Oil paint is cleaned with turpentine, not water, because oil does not dissolve in water.','Medicines are made as syrups or tablets that dissolve in your body.'],
words:{Soluble:'Can dissolve.',Insoluble:'Cannot dissolve.',Solute:'The thing that dissolves.',Solvent:'The liquid that dissolves it.'}
});
})();
