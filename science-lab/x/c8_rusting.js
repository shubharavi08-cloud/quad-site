(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A rack of five test tubes each holding an iron nail in different conditions, with a calendar to move time on'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const TB=[['A','Dry air',0,0,'#fff'],['B','Boiled water + oil',0,.62,'#cde9f9'],['C','Air + water',1,.62,'#cde9f9'],['D','Salt water',2,.62,'#bfe0ee'],['E','Painted nail',0,.62,'#cde9f9']];
const ty=P?320:290,th=150;
 const vs=TB.map((t,i)=>sc.vessel({x:P?50+i*80:130+i*125,y:ty,type:'tube',w:36,h:th,level:t[3],color:t[4],label:t[0],data:{k:t[0]}}));
let day=0,busy=false;const pick=new Set();
 const TH=QLab.vt3.T,Mt=VT.M,NG=[],tl=[],tagL=[];
 vs.forEach((v,i)=>{const t=TB[i],g=VT.group();g.position.copy(v.g.position);const hwT=.43,hhT=v.hh;
  const nail=VT.add(new TH.CylinderGeometry(.09,.09,2.7,10),Mt(0xa0a5aa,.4,.6),0,1.75,0,g);VT.add(new TH.CylinderGeometry(.2,.2,.08,12),Mt(0xa0a5aa,.4,.6),0,3.12,0,g);
  if(t[0]==='B'){const o=VT.add(new TH.CylinderGeometry(hwT*.92,hwT*.92,.12,18),Mt(0xf1c84b,.4),0,hhT*.95*t[3],0,g);o.material.transparent=true;o.material.opacity=.85}
  let coat=null;if(t[0]==='E'){coat=VT.add(new TH.CylinderGeometry(.14,.14,2.7,10),Mt(0x2aa5d8,.4),0,1.75,0,g);coat.material.transparent=true;coat.material.opacity=.8}
  const rs=new TH.Group();g.add(rs);NG.push({g,nail,rs});
  const d=VT.followLabel(()=>new TH.Vector3(g.position.x,-.9,g.position.z+1.3));d.textContent=['Dry air','No air','Air + water','Salty','Painted'][i];tl.push(d);
  const tg=VT.followLabel(()=>new TH.Vector3(g.position.x,hhT+.7,g.position.z));tg.textContent='R';tg.style.cssText+=';background:#ffd9c8;border-color:#e5484d;color:#c0281d;font-weight:900;display:none';tagL.push(tg)});
 const dayT=VT.title('');
 const rate=t=>t[2]===2?1/5:t[2]===1?1/7:0;
function draw(reveal){TB.forEach((t,i)=>{const v=vs[i],show=!chal||reveal,r=show?Math.min(1,rate(t)*day):0,n=NG[i];
   n.nail.material.color.setRGB((160+r*40)/255,(165-r*95)/255,(170-r*130)/255);
   while(n.rs.children.length){const c=n.rs.children.pop();c.geometry.dispose()}
   if(r>.3)for(let k=0;k<Math.round(r*6);k++)VT.add(new TH.SphereGeometry(.12,8,6),Mt(0x8a3a12,.9),-.1+(k%2)*.2,.7+k*.33,.06,n.rs);
   tagL[i].style.display=(chal&&pick.has(t[0]))?'block':'none'});
  dayT.textContent=chal?'after 7 days':`Day ${Math.round(day*10)/10}`}
 sc.time=async d=>{if(busy)return;busy=true;const a=day,b2=Math.min(7,a+d),st=performance.now(),dur=1400;L.snd.tick&&L.snd.tick();await new Promise(res=>{const f=n=>{const k=Math.min(1,(n-st)/dur);day=a+(b2-a)*k;draw();k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});day=b2;draw();
  if(day>=4){const ru=TB.filter(t=>t[2]&&day>=4).map(t=>t[0]);sc.say(`Rust on tube ${ru.join(' and ')}. Tube D (salty) rusts fastest.`,'ok')}else sc.say('Time passes. Look closely at the nails.');
  if(!chal&&day>=6){api.award('did');api.ready()}busy=false};
 sc.mark=k=>{if(!chal)return;pick.has(k)?pick.delete(k):pick.add(k);L.snd.pop&&L.snd.pop();draw()};
 sc.check=()=>{day=7;draw(true);const ok=['C','D'].every(x=>pick.has(x))&&pick.size===2;if(ok){L.snd.ok&&L.snd.ok();sc.say('Right! Rust needs both air AND water. Salt makes it faster.','ok');api.solved()}else{const m='Rust needs both air AND water. Tubes C and D have both. Dry air, no air, or a paint coat all protect the nail.';L.snd.no&&L.snd.no();sc.say(m,'warn');api.nope(m);day=0;pick.clear();api.ctrl.querySelectorAll('[data-k]').forEach(b=>b.className='');draw(false)}};
 if(chal){
  sc.tool({x:P?60:120,y:P?492:384,label:'Rust tag',ly:30,scale:.9,m3:['puck','#ffb89a'],use:v=>sc.mark(v.data.k)});
  sc.tool({x:P?190:260,y:P?492:384,label:'Check',ly:30,scale:.9,m3:['puck','#2e9d5b'],use:()=>sc.check()})}
 else sc.tool({x:P?60:100,y:P?492:384,label:'+2 days',ly:30,scale:1,m3:['puck','#e5484d'],use:()=>sc.time(2)});
 draw(false);
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>Which nails WILL rust?</b> Tap a tube, or drag the rust tag onto it. Then Check.</p><div class="row" style="flex-wrap:wrap">${TB.map(t=>`<button data-k="${t[0]}">${t[0]}</button>`).join('')}<button class="pri" id="ck">✔ Check</button></div>`:`<p style="margin:0 0 6px;font-size:14px"><b>Drag the calendar onto a tube</b> to move time on. Which nails rust?</p><div class="row"><button class="pri" id="d2">📅 +2 days</button><button id="d7">⏩ To day 7</button></div><p class="lockhint" style="margin:6px 0 0;text-align:left">Let time pass to day 6 or more to unlock the next step.</p>`;
 if(chal){api.ctrl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{sc.mark(b.dataset.k);b.className=pick.has(b.dataset.k)?'pri':''});api.ctrl.querySelector('#ck').onclick=()=>sc.check()}
 else{api.ctrl.querySelector('#d2').onclick=()=>sc.time(2);api.ctrl.querySelector('#d7').onclick=()=>sc.time(7)}
 sc.say(chal?'Which tubes have both air and water?':'Five nails, five conditions. Move time on.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A rack of five test tubes each holding an iron nail in different conditions, with a calendar to move time on'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?320:290,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?28:19,1.6);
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
id:'c8_rusting',code:'8-C5',title:'Rusting tubes: what makes iron rust?',grade:8,subject:'Chemistry',emoji:'🔩',
hook:{title:'Iron gates rust. Why do some rust faster, and can rust be stopped?',text:'Five test tubes each hold an iron nail in different conditions. Let the days pass and see which nails rust.'},
prior:'You have seen a rusty iron object.',
guess:{q:'What does iron need to rust?',options:['Only water','Only air','Both air (oxygen) and water','Neither: it rusts by itself'],answer:2,hint:'Iron in a dry desert rusts very slowly. Iron under water with no air also does not.',after:'Run the tubes and see.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.time(3),'Three days pass. Tube D (salty) starts to rust first.',900],[S=>S.time(4),'A week later, tubes C and D are rusty. A, B and E are clean.',900]],
why:['Iron rusts only when it touches <b>both oxygen (air) and water</b>. Rust is a new substance, so rusting is a chemical change.','Tube A (dry air) and tube B (no air) stay clean. Tube C (air and water) rusts. Tube D rusts <b>faster</b> because salt speeds it up.','Paint blocks air and water from reaching the iron, so tube E stays clean until the paint is scratched.','Rust crumbles and weakens iron. That is why we protect iron with paint, oil, grease or a zinc coat (<span class="word">galvanising</span>).'],
check:[{q:'Which tube rusts the fastest?',options:['Dry air','Salt water with air','Painted nail','Boiled water with oil'],answer:1,why:'Salt makes rusting faster. This is why cars rust quickly near the sea.',hint:'Look at tube D.'},
 {q:'Why did the nail in boiled water with oil stay clean?',options:['Oil is hot','There was no air (oxygen) in it','There was no iron','Boiling kills rust'],answer:1,why:'Boiling removes dissolved air and oil stops more from entering.',hint:'What does iron need besides water?'},
 {q:'How does paint protect iron?',options:['It adds oxygen','It blocks air and water','It makes iron colder','It dissolves rust'],answer:1,why:'Paint stops air and water touching the iron.',hint:'Think of a barrier.'}],
challenge:{text:'Without looking, <b>predict</b> which two tubes will rust. Pick them, then check after 7 days.',win:'Rust needs both air and water. C and D are the ones with both.'},
real:['Bridges and gates are painted so they do not rust.','Iron vessels near the sea rust faster because of salt.','Galvanised iron sheets have a zinc coat to protect them.'],
words:{Rust:'Hydrated iron oxide, the reddish-brown flaky layer on iron.',Galvanising:'Coating iron with zinc.',Corrosion:'Slow damage of metal by air and water.',Oxygen:'The gas in air that makes iron rust.'}
});
})();
