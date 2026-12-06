(function(){
const build2=function(api){
 const L=QLab.lab,chal=!!api.challenge,E=L.E,sc=L.scene(api.stage,{alt:'A burette of sodium hydroxide above a flask of acid with indicator, and a pH graph'}),PT=sc.portrait;
 const VA=chal?20:25,CA=chal?0.08:0.10;let V=0,seen=false;
 const pH=v=>{const nA=CA*VA,nB=0.1*v,tot=VA+v;const ex=nA-nB;if(Math.abs(ex)<1e-9)return 7;return ex>0?-Math.log10(ex/tot):14+Math.log10(-ex/tot)};
 const bx=PT?90:300,by0=PT?170:62,bh=PT?170:118,fx=bx,fy=PT?470:352;
 // burette (3D)
 const VT=QLab.vt3&&QLab.vt3.cur,TH=QLab.vt3.T;
 const fl=sc.vessel({x:fx,y:fy,type:'flask',w:PT?130:118,h:PT?110:112,level:.45,color:'#f4f8ff',label:chal?'20 mL HCl':'25 mL HCl'});
 const BG=VT.group(),BH=3.2,BY=fl.hh+1.95;BG.position.copy(fl.g.position);
 VT.add(new TH.CylinderGeometry(.26,.26,BH,20,1,true),VT.glassM(.35),0,BY+BH/2,0,BG);
 const bl=VT.add(new TH.CylinderGeometry(.2,.2,BH-.1,16),VT.M(0x6fb4f5,.3),0,BY+BH/2,0,BG);bl.material.transparent=true;bl.material.opacity=.85;
 for(let i=1;i<10;i++)VT.add(new TH.BoxGeometry(i%5?.1:.18,.02,.02),VT.M(0x5a7fb0,.5),.3,BY+i*BH/10,.22,BG);
 VT.add(new TH.ConeGeometry(.26,.5,16),VT.glassM(.4),0,BY-.2,0,BG).rotation.x=Math.PI;
 VT.add(new TH.CylinderGeometry(.05,.05,.25,8),VT.glassM(.5),0,BY-.5,0,BG);
 VT.add(new TH.BoxGeometry(.12,.1,.5),VT.M(0xb0b8c6,.4,.5),0,BY-.05,0,BG);
 const setBur=v=>{const k=Math.max(.001,1-v/40);bl.scale.y=k;bl.position.y=BY+.05+(BH-.1)*k/2};
 const pill=(txt,off)=>{const d=VT.followLabel(()=>new TH.Vector3(fl.g.position.x+1.3,BY+off,fl.g.position.z));d.textContent=txt;d.style.cssText+=';pointer-events:auto;cursor:pointer;background:#6c4cf0;color:#fff;border-color:#fff;touch-action:none;user-select:none';d.setAttribute('role','button');d.tabIndex=0;return d};
 const fast=pill('💧 Hold: fast',.6),slow=pill('• 1 drop',-.2);
 const lb=VT.followLabel(()=>new TH.Vector3(fl.g.position.x,BY+BH+.5,fl.g.position.z));lb.textContent='0.10 M NaOH';
 const swirl=()=>{fl.shake&&fl.shake()};
 // graph (DOM overlay)
 const gw=PT?170:210,gh=PT?120:130,gdiv=document.createElement('div');gdiv.style.cssText='position:absolute;pointer-events:none;right:8px;'+(PT?'bottom:8px':'top:60px')+';width:'+gw+'px;height:'+gh+'px';
 gdiv.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+gw+'" height="'+gh+'"></svg>';sc.stage3=gdiv;stage.querySelector('.d3wrap').appendChild(gdiv);
 const gp=E('g',{},gdiv.firstChild);
 E('rect',{x:0,y:0,width:gw,height:gh,rx:10,fill:'#fff',opacity:.92,stroke:'#cfd8f0','stroke-width':2},gp);
 E('line',{x1:18,y1:gh-16,x2:gw-8,y2:gh-16,stroke:'#2b2350','stroke-width':2},gp);E('line',{x1:18,y1:10,x2:18,y2:gh-16,stroke:'#2b2350','stroke-width':2},gp);
 const gt=E('text',{x:gw/2+6,y:gh-3,'text-anchor':'middle','font-size':10,'font-weight':800,fill:'#2b2350'},gp);gt.textContent='NaOH added (mL) →';const gy2=E('text',{x:8,y:gh/2,'text-anchor':'middle','font-size':10,'font-weight':800,fill:'#2b2350',transform:`rotate(-90 8 ${gh/2})`},gp);gy2.textContent='pH';
 const pl=E('polyline',{fill:'none',stroke:'#2aa5d8','stroke-width':3,'stroke-linejoin':'round'},gp),dot=E('circle',{r:5,fill:'#e5534b',cx:18,cy:gh-16},gp);
 const rd=E('text',{x:gw-10,y:24,'text-anchor':'end','font-size':12,'font-weight':900,fill:'#2b2350'},gp);
 const X=v=>18+v/40*(gw-30),Y=p=>gh-16-p/14*(gh-30);const pts=[];
 function upd(){const p=pH(V),pink=p>8.3;
  setBur(V);
  fl.setColor(pink?'#ff7fb8':'#f4f8ff',700);fl.setLevel(.45+Math.min(V,40)/40*.25,400);
  pts.length=0;for(let v=0;v<=V+1e-9;v+=.5)pts.push(X(v)+','+Y(pH(v)));pts.push(X(V)+','+Y(p));pl.setAttribute('points',pts.join(' '));dot.setAttribute('cx',X(V));dot.setAttribute('cy',Y(p));
  rd.textContent=`${V.toFixed(1)} mL · pH ${p.toFixed(1)}`;
  if(!chal&&pink&&V<=VA+.2&&!seen){seen=true;sc.say('Pink! The acid is just used up. This is the end point.','ok');L.snd.ok()}
  if(!chal&&seen&&V>=VA){api.award('did');api.ready()}}
 const add=dv=>{V=Math.min(40,Math.round((V+dv)*10)/10);upd()};sc.titrate=add;
const dropAnim=()=>{fl.drop('#bfe0ff')};
 slow.addEventListener('click',()=>{dropAnim();setTimeout(()=>add(.1),400)});
 slow.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();slow.dispatchEvent(new Event('click'))}});
 let iv=null;const stop=()=>{clearInterval(iv);iv=null};
 fast.addEventListener('pointerdown',e=>{e.preventDefault();if(iv)return;iv=setInterval(()=>{if(!fast.isConnected)return stop();dropAnim();add(.5)},180)});
 ['pointerup','pointerleave','pointercancel'].forEach(t=>fast.addEventListener(t,stop));
 fast.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dropAnim();add(1)}});
 sc.say(chal?'Unknown HCl, 20 mL. Add base until the flask just turns pink.':'Hold fast, then single drops. Stop at pink.');
 api.ctrl.innerHTML=`<div class="row"><button id="rs">↺ Restart</button></div>${chal?'<p><b>After you find the end point, what was the HCl concentration?</b></p><div class="row" id="cc">'+['0.05 M','0.08 M','0.10 M','0.16 M'].map(x=>`<button data-a="${x}">${x}</button>`).join('')+'</div>':''}`;
 api.ctrl.querySelector('#rs').onclick=()=>{V=0;seen=false;upd()};
 if(chal)api.ctrl.querySelectorAll('#cc button').forEach(b=>b.onclick=()=>{if(V<15.5)return api.nope('First titrate: add base until the flask just turns pink, then work out the concentration.');b.dataset.a==='0.08 M'?api.solved():api.nope('At the end point moles of acid = moles of base. 0.10 × V(base) = C × 20.')});
 upd()};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A burette of sodium hydroxide above a flask of acid with indicator, and a pH graph'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?470:352,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?26:24,4.2);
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
id:'c10_titration',code:'10-C2',title:'Neutralise it: acid + base titration',grade:10,subject:'Chemistry',emoji:'🧪',
hook:{title:'Add base to acid drop by drop. When does it become neutral?',text:'Phenolphthalein is colourless in acid and turns pink when the acid has just been used up.'},
prior:'You know pH and indicators.',
guess:{q:'When an acid and a base react completely, what do they form?',options:['Another acid','A salt and water','Only water','A gas only'],answer:1,hint:'HCl + NaOH → NaCl + H₂O.',after:'Add base to the acid.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.titrate(20),'Run the base in fast at first.',1200],[S=>S.titrate(4.9),'Slow down near the end point.',1200],[S=>S.titrate(.1),'One drop at a time...',900],[S=>S.titrate(.2),'Pink! The acid is just used up.',1500]],
why:['<span class="word">Neutralisation</span>: acid + base → salt + water. HCl + NaOH → NaCl + H₂O.','At the <b>end point</b> the acid has just been used up, so the solution is neutral (pH 7) and phenolphthalein turns pink with the next drop of base.','The pH curve is steady, then <b>jumps suddenly</b> near the end point. That is why a single drop changes the colour.','At the end point: moles of acid = moles of base, so you can find an unknown concentration.'],
check:[{q:'HCl + NaOH → ?',options:['NaCl + H₂O','NaO + HCl','Na + Cl₂','H₂'],answer:0,why:'A salt and water.',hint:'Neutralisation.'},
 {q:'pH at the exact end point (strong acid + strong base) is…',options:['1','7','10','14'],answer:1,why:'The solution is neutral.',hint:'Watch the meter.'},
 {q:'It takes 25 mL of 0.1 M NaOH for 25 mL HCl. What is the HCl concentration?',options:['0.05 M','0.1 M','0.25 M','1 M'],answer:1,why:'Equal volumes and equal moles gives equal concentration.',hint:'Compare to your experiment.'}],
challenge:{text:'20 mL of HCl of unknown strength needs <b>16 mL</b> of 0.10 M NaOH to turn pink. Titrate it, then find the <b>concentration</b>.',win:'0.10 × 16 = C × 20, so C = 0.08 M.'},
real:['Antacid tablets neutralise extra stomach acid.','Farmers add lime to acidic soil.','Water labs titrate samples to check quality.'],
words:{Neutralisation:'Acid and base reacting to make salt and water.','End point':'The moment the reaction is complete.',Titration:'Adding one solution to another to find a concentration.',Burette:'A tube for adding liquid slowly.'}
});
})();
