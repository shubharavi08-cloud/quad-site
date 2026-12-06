(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A simple circuit with a battery, a bulb and a gap where you place objects to test them'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const M0=[['copper wire','🟠',1],['iron nail','🔩',1],['aluminium foil','🪙',1],['steel spoon','🥄',1],['pencil lead (graphite)','✏️',1],['plastic ruler','📏',0],['rubber eraser','🧽',0],['dry wood','🪵',0],['glass','🥃',0],['cloth','🧵',0]];
 const M=chal?M0.filter(m=>['copper wire','pencil lead (graphite)','glass','iron nail','plastic ruler'].includes(m[0])):M0;
 const cx=W/2,xl=P?50:100,xr=W-(P?50:100),yt=P?135:135,yb=P?310:275,gw=P?60:70;
 const TH=QLab.vt3.T,WY=y=>(yb+10-y)*.024,WX=x=>(x-W/2)*.024;
 const pts=[[cx-gw,yb],[xl,yb],[xl,yt],[xr,yt],[xr,yb],[cx+gw,yb]];
 const CG=VT.group(),wm=VT.M(0xb87333,.35,.6);
 const seg3=(a,b,r,m)=>{const A=new TH.Vector3(WX(a[0]),WY(a[1]),0),B=new TH.Vector3(WX(b[0]),WY(b[1]),0),d=B.clone().sub(A),L=d.length(),c=VT.add(new TH.CylinderGeometry(r,r,L,10),m,(A.x+B.x)/2,(A.y+B.y)/2,0,CG);c.quaternion.setFromUnitVectors(new TH.Vector3(0,1,0),d.normalize())};
 for(let i=0;i<pts.length-1;i++)seg3(pts[i],pts[i+1],.07,wm);
 for(const p of [[cx-gw,yb],[cx+gw,yb]]){VT.add(new TH.CylinderGeometry(.16,.16,.3,12),VT.M(0x8a96a8,.4,.5),WX(p[0]),WY(p[1]),0,CG)}
 const gapM=VT.add(new TH.BoxGeometry(gw*2*.024-.9,.9,.9),VT.M(0x8aa0c8,.6),WX(cx),WY(yb)+.2,0,CG);gapM.material.transparent=true;gapM.material.opacity=.14;gapM.material.depthWrite=false;
 const by=WY((yt+yb)/2);VT.add(new TH.CylinderGeometry(.42,.42,1.45,20),VT.M(0xffb347,.4),WX(xl),by,0,CG);VT.add(new TH.CylinderGeometry(.16,.16,.18,10),VT.M(0x1b2a4a,.4,.5),WX(xl),by+.8,0,CG);
 const mkL=(txt,fn,st)=>{const d=VT.followLabel(fn);d.textContent=txt;if(st)d.style.cssText+=st;return d};
 mkL('battery',()=>new TH.Vector3(WX(xl),by-1.1,0));mkL('test gap',()=>new TH.Vector3(WX(cx),WY(yb)-.7,0));
 const bulbM=new TH.MeshStandardMaterial({color:0xe9edf5,roughness:.15,transparent:true,opacity:.92,emissive:0x000000});const bulbMesh=VT.add(new TH.SphereGeometry(.77,24,18),bulbM,WX(cx),WY(yt)+.3,0,CG);
 VT.add(new TH.CylinderGeometry(.3,.3,.35,12),VT.M(0x8a96a8,.4,.5),WX(cx),WY(yt)-.35,0,CG);
 const glowM=new TH.MeshBasicMaterial({color:0xffd84a,transparent:true,opacity:0,depthWrite:false});VT.add(new TH.SphereGeometry(1.25,16,12),glowM,WX(cx),WY(yt)+.3,0,CG);
 const bulb={setAttribute:(k,c)=>{const on=c!=='#e9edf5';bulbM.color.set(on?0xffe14d:0xe9edf5);bulbM.emissive.set(on?0xffb300:0x000000);bulbM.emissiveIntensity=on?1.1:0}},rays={setAttribute:(k,v)=>{glowM.opacity=v?.38:0}};
 const OG=VT.group(),cnt=mkL('',()=>new TH.Vector3(WX(xr)-.2,WY(yt)+.8,0),';font-weight:800');
 const objModel=(g,n,small)=>{const A=(geo,col,x,y,z,mm)=>{const m=VT.add(geo,mm||VT.M(col,.4,.5),x,y,z,g);return m},C=TH.CylinderGeometry,B=TH.BoxGeometry;
  if(n==='copper wire'){const t=A(new TH.TorusGeometry(.35,.05,8,20),0xb87333,0,0,0);t.rotation.x=.4}
  else if(n==='iron nail'){A(new C(.06,.06,1.1,8),0x6b7280,0,0,0);A(new C(.17,.17,.06,10),0x6b7280,0,.55,0)}
  else if(n==='aluminium foil'){const f=A(new B(.8,.04,.8),0xd7dce3,0,0,0);f.rotation.z=.3;f.rotation.x=.2}
  else if(n==='steel spoon'){A(new C(.04,.04,1.0,8),0xb8c2d6,0,.1,0);const b=A(new TH.SphereGeometry(1,12,8),0xb8c2d6,0,-.45,0);b.scale.set(.22,.1,.16)}
  else if(n.startsWith('pencil')){A(new C(.07,.07,1.1,8),0x2b2b2b,0,0,0);A(new C(.03,.07,.2,8),0xf1c38a,0,-.6,0)}
  else if(n==='plastic ruler')A(new B(.14,1.1,.03),0x4aa3e8,0,0,0);
  else if(n==='rubber eraser')A(new B(.5,.3,.25),0xf08aa8,0,0,0);
  else if(n==='dry wood')A(new B(.4,.9,.2),0xb8864b,0,0,0);
  else if(n==='glass')A(new C(.26,.2,.7,16),0xffffff,0,0,0,VT.glassM(.5));
  else A(new B(.7,.05,.6),0xd96b6b,0,0,0);
  if(small)g.scale.setScalar(.8)};
 const clearObj=()=>{while(OG.children.length)OG.remove(OG.children[0])};
 const placeObj=n=>{clearObj();const g=new TH.Group();g.position.set(WX(cx),WY(yb)+.35,0);g.scale.setScalar(1.15);OG.add(g);objModel(g,n)};
 const tg=sc.vessel({x:cx,y:yb+10,type:'beaker',w:gw*2,h:50,level:0,label:''});tg.g.children.forEach(c=>c.visible=false);

 // current dots
 const loop=[...pts,pts[0]],seg=[];let tot=0;for(let i=0;i<loop.length-1;i++){const d=Math.hypot(loop[i+1][0]-loop[i][0],loop[i+1][1]-loop[i][1]);seg.push(d);tot+=d}
 const at=u=>{let d=(u%1)*tot;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const k=d/seg[i];return[loop[i][0]+(loop[i+1][0]-loop[i][0])*k,loop[i][1]+(loop[i+1][1]-loop[i][1])*k]}d-=seg[i]}return loop[0]};
 const flow=[];for(let i=0;i<16;i++){const m=VT.add(new TH.SphereGeometry(.09,8,6),VT.M(0xffd84a,.3),0,0,0,CG);m.visible=false;flow.push(m)}
 let on=false,u0=0,cur=null,busy=false;const log={};
 VT.loop(()=>{if(on){u0=(u0+.004)%1}flow.forEach((c,i)=>{const p=at(u0+i/16);c.position.set(WX(p[0]),WY(p[1]),.1);c.visible=on})});
 sc.test=async i=>{if(busy)return;busy=true;const m=M.find(x=>x[0]===i)||M[i];cur=m;clearObj();
  placeObj(m[0]);on=false;bulb.setAttribute('fill','#e9edf5');rays.setAttribute('opacity',0);L.snd.drop&&L.snd.drop();await sc.sleep(500);
  if(m[2]){on=true;bulb.setAttribute('fill','#ffe14d');rays.setAttribute('opacity',1);L.snd.ok&&L.snd.ok();sc.say(`✅ ${m[0]}: the bulb glows. It conducts.`,'ok')}else{L.snd.no&&L.snd.no();sc.say(`❌ ${m[0]}: the bulb stays off. It is an insulator.`,'warn')}
  log[m[0]]=m[2];cnt.textContent=`Tested ${Object.keys(log).length} of ${M.length}`;
  if(!chal&&Object.keys(log).length>=8&&new Set(Object.values(log)).size===2){api.award('did');api.ready()}busy=false};
 sc.answer=k=>{if(k==='pencil lead (graphite)'){L.snd.ok&&L.snd.ok();sc.say('Graphite, a non-metal that conducts.','ok');api.solved()}else{const m=k==='glass'?'Glass is a non-metal, but it did not light the bulb. Test it.':'That is a metal. Look for a non-metal that lights the bulb.';L.snd.no&&L.snd.no();sc.say(m,'warn');api.nope(m)}};
 const row=P?5:M.length;M.forEach((m,i)=>sc.tool({x:P?44+(i%row)*80:(chal?150+i*110:60+i*70),y:P?(i<row?440:512):374,label:m[0].split(' ')[0],ly:30,scale:.75,m3:[(g)=>objModel(g,m[0],true)],use:()=>sc.test(m[0])}));
 api.ctrl.innerHTML=`<p style="margin:0 0 6px;font-size:14px"><b>Drag an object into the gap.</b> Does the bulb glow?</p><div class="row" style="flex-wrap:wrap">${M.map((m,i)=>`<button data-i="${m[0]}">${m[1]} ${m[0].split(' (')[0]}</button>`).join('')}</div>${chal?'<p style="margin:6px 0 2px"><b>Which is NOT a metal but still conducts?</b></p><div class="row" id="ans" style="flex-wrap:wrap">'+['copper wire','pencil lead (graphite)','glass','iron nail'].map(x=>`<button class="pri" data-a="${x}">${x}</button>`).join('')+'</div>':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Test 8 objects, some that conduct and some that do not.</p>'}`;
 api.ctrl.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>sc.test(b.dataset.i));if(chal)api.ctrl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>sc.answer(b.dataset.a));
 sc.say('Put an object in the gap and see if the bulb lights.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A simple circuit with a battery, a bulb and a gap where you place objects to test them'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?310:275,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?26:20,2.3);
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
id:'c8_conduct',code:'8-C3',title:'Conductors and insulators',grade:8,subject:'Chemistry',emoji:'🔌',
hook:{title:'Why are wires made of metal but covered in plastic?',text:'Place different objects in a simple circuit. If the bulb glows, electricity can flow through the object.'},
prior:'Know that a bulb lights when a circuit is complete.',
guess:{q:'Which of these will let electricity flow through it?',options:['A plastic ruler','An iron nail','A rubber eraser','A dry wooden stick'],answer:1,hint:'Wires inside your home are made of copper.',after:'Test them in the circuit.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.test('copper wire'),'Copper wire in the gap: the bulb glows. A conductor.',900],[S=>S.test('plastic ruler'),'Plastic ruler: the bulb stays off. An insulator.',900],[S=>S.test('pencil lead (graphite)'),'Pencil lead is not a metal, but the bulb glows. Graphite conducts!',900]],
why:['A <span class="word">conductor</span> lets electricity pass through. <b>Metals</b> such as copper, iron and aluminium are good conductors.','An <span class="word">insulator</span> does not let electricity pass. Plastic, rubber, wood, glass and cloth are insulators.','Most non-metals are insulators, but <b>graphite</b> (pencil lead) is a non-metal that <b>does conduct</b>.','That is why wires have a metal core to carry current and a plastic coat to keep us safe.'],
check:[{q:'Which of these is an insulator?',options:['Copper wire','Aluminium foil','Rubber eraser','Iron nail'],answer:2,why:'Rubber does not let electricity pass.',hint:'The bulb stayed off.'},
 {q:'Why are electric wires covered in plastic?',options:['To look nice','Plastic is an insulator, so it keeps us safe','Plastic carries the current','To make them heavier'],answer:1,why:'The plastic coat stops current from leaking into us.',hint:'Think about what an insulator does.'},
 {q:'Pencil lead is a non-metal. Does it conduct?',options:['No, never','Yes, graphite conducts','Only when hot','Only when wet'],answer:1,why:'Graphite is the well-known non-metal that conducts.',hint:'You tested it.'}],
challenge:{text:'Find the object that is <b>not a metal</b> but still lights the bulb. Test the objects, then choose.',win:'Graphite, the pencil lead, is a non-metal conductor.'},
real:['Electricians use screwdrivers with plastic handles.','Cooking pans are metal (conducts heat) with wooden or plastic handles.','Electric poles have glass or ceramic discs to stop current flowing into the pole.'],
words:{Conductor:'Lets electricity pass.',Insulator:'Does not let electricity pass.',Circuit:'A complete path for current.',Graphite:'A form of carbon that conducts.'}
});
})();
