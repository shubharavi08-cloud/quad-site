(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'Two beakers of clear liquid and four test tools: litmus paper, washing soda, a flame and your nose'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const S={Ethanol:{f:'C₂H₅OH',g:'−OH (alcohol)',litmus:'No change (neutral)',soda:'No fizz',burn:'Burns with a blue flame',smell:'Pleasant spirit smell'},'Ethanoic acid':{f:'CH₃COOH',g:'−COOH (acid)',litmus:'Blue litmus turns red',soda:'Fizzes: CO₂ is released',burn:'Hard to burn',smell:'Sharp vinegar smell'}};
 const names=chal?['Unknown liquid']:Object.keys(S);const key=chal?['Ethanoic acid']:names;
 const ty=P?320:290,gE=E('g',{},sc.gMain),seen=new Set();let busy=false;
 const vs=names.map((n,i)=>sc.vessel({x:chal?W/2:(P?W*(.3+.4*i):W*(.3+.4*i)),y:ty,type:'beaker',w:116,h:130,level:.55,color:chal?'#fff7d6':(n==='Ethanol'?'#e8f3fb':'#fff7d6'),label:n,data:{k:key[i]}}));
 sc.gMain.appendChild(gE);
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 sc.test=async(k,t)=>{if(busy)return;busy=true;const i=key.indexOf(k),v=vs[i],r=S[k][t],x=v.x;VT.clearMarks();
  if(t==='litmus'){VT.mark(v,'paper',{c:k==='Ethanoic acid'?'#e5484d':'#4a78e5'});L.snd.drop&&L.snd.drop()}
  if(t==='soda'){VT.mark(v,'powder',{c:'#ffffff'});if(k==='Ethanoic acid'){v.bubbles&&v.bubbles(1200,10,'#fff');L.snd.fizz&&L.snd.fizz()}}
  if(t==='burn'){VT.mark(v,'flame',{big:k==='Ethanol',c:k==='Ethanol'?'#4aa8ff':'#ffd05a'});L.snd.whoosh&&L.snd.whoosh()}
  if(t==='smell'){VT.mark(v,'emoji',{t:k==='Ethanol'?'🌸':'🤢'})}
  sc.say(r,'ok');if(q('#st'))q('#st').textContent=r;await sc.sleep(900);seen.add(k+t);
  if(!chal&&seen.size>=8){api.award('did');api.ready()}busy=false};
 function q(x){return api.ctrl.querySelector(x)}
 [['Litmus','litmus',['strip','#4a78e5']],['Washing soda','soda',['bottle','#ffffff','#2b7de9']],['Flame','burn',['splint']],['Smell','smell',['puck','#ffd9e8']]].forEach((tt,i)=>sc.tool({x:P?48+i*98:W*.18+i*120,y:P?492:384,label:tt[0],ly:P?34:32,scale:.9,m3:tt[2],use:v=>sc.test(v.data.k,tt[1])}));
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>Drag the tools onto the unknown liquid.</b> It turns blue litmus red and fizzes with washing soda. It is…</p><div class="row" id="fm" style="flex-wrap:wrap">${['Ethanol','Ethanoic acid','Water','Methane'].map(x=>`<button data-a="${x}">${x}</button>`).join('')}</div>`:`<p style="margin:0 0 4px;font-size:14px"><b>Drag each tool onto a beaker.</b> Compare the two liquids.</p><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Run all 4 tests on both liquids to unlock the next step.</p>`;
 if(chal)q('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='Ethanoic acid'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Acids turn blue litmus red and release CO₂ from carbonates.')}});
 VT.title(chal?'Unknown liquid':'Ethanol (C₂H₅OH) and ethanoic acid (CH₃COOH)');
 sc.say('Test both liquids with each tool.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'Two beakers of clear liquid and four test tools: litmus paper, washing soda, a flame and your nose'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?320:290,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?25:17,1.6);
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
id:'c10_ethanol',code:'10-C4',title:'Ethanol and ethanoic acid',grade:10,subject:'Chemistry',emoji:'🧪',
hook:{title:'Vinegar is sour. Spirit is not. Yet they are close cousins made of carbon, hydrogen and oxygen.',text:'Two groups of atoms give ethanol and ethanoic acid their personalities. Test them.'},
prior:'You know carbon compounds burn and form molecules.',
guess:{q:'Which carbon compound is in vinegar?',options:['Ethanol','Ethanoic acid','Methane','Glucose'],answer:1,hint:'It is sour and acidic.',after:'Test both.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.test('Ethanol','litmus'),'Ethanol does not change litmus. It is neutral.',900],[S=>S.test('Ethanoic acid','litmus'),'Ethanoic acid turns blue litmus red. It is an acid.',900],[S=>S.test('Ethanoic acid','soda'),'And it fizzes with washing soda, releasing CO₂.',900]],
why:['<b>Ethanol</b> (C₂H₅OH) has the <b>−OH</b> alcohol group. It is neutral and burns cleanly.','<b>Ethanoic acid</b> (CH₃COOH) has the <b>−COOH</b> group. It is a weak acid: it turns blue litmus red and fizzes with carbonates.','Ethanol + ethanoic acid (with a little acid catalyst) make a sweet-smelling <span class="word">ester</span>.','The functional group decides how a carbon compound behaves.'],
check:[{q:'Which group makes ethanoic acid acidic?',options:['−OH','−COOH','−CH₃','−Cl'],answer:1,why:'The carboxylic acid group.',hint:'It has 2 oxygens.'},
 {q:'What does ethanoic acid do to washing soda?',options:['Nothing','Fizzes','Turns blue','Explodes'],answer:1,why:'It releases CO₂.',hint:'Like HCl.'},
 {q:'Ethanol with litmus gives…',options:['Red','Blue to red','No change','Green'],answer:2,why:'It is neutral.',hint:'Not an acid.'}],
challenge:{text:'A liquid turns blue litmus red and fizzes with sodium carbonate. <b>What is it?</b>',win:'Ethanoic acid: the −COOH group.'},
real:['Vinegar is about 5 to 8 percent ethanoic acid.','Ethanol is used as a solvent and fuel blended in petrol.','Esters give fruits and perfumes their smells.'],
words:{'Functional group':'Part of a molecule that decides its behaviour.',Ester:'Sweet-smelling compound from alcohol + acid.',Alcohol:'Compound with −OH.','Carboxylic acid':'Compound with −COOH.'}
});
})();
