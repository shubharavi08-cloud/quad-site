(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'Two atoms drawn with electron shells; drag an outer electron from the metal to the non-metal'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const D={NaCl:{m:'Na',mv:1,n:'Cl',nv:1,mel:[2,8,1],nel:[2,8,7],mc:'+',nc:'−',f:'NaCl'},MgO:{m:'Mg',mv:2,n:'O',nv:2,mel:[2,8,2],nel:[2,6],mc:'2+',nc:'2−',f:'MgO'},CaCl2:{m:'Ca',mv:2,n:'Cl',nv:1,mel:[2,8,8,2],nel:[2,8,7],mc:'2+',nc:'− (two Cl)',f:'CaCl₂'}};
 let k=chal?'MgO':'NaCl',moved=0;const done=new Set();
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gA=E('g',{},sc.gMain);
 const pt=e=>{const m=sc.svg.getScreenCTM().inverse(),p=sc.svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(m)};
 function q(x){return api.ctrl.querySelector(x)}
 function atom(g,cx,cy,el,sym,extra,col,drag){const r0=P?22:26,dr=P?16:20;el.forEach((c,i)=>{const R=r0+i*dr;E('circle',{cx,cy,r:R,fill:'none',stroke:'#cfdcee','stroke-width':2},g);for(let j=0;j<c;j++){const a=j/c*6.28+i;const ex=cx+R*Math.cos(a),ey=cy+R*Math.sin(a);const out=i===el.length-1;const dot=E('circle',{cx:ex,cy:ey,r:out&&drag?8:6,fill:col,stroke:out&&drag?'#2b2350':'none','stroke-width':2,style:out&&drag?'cursor:grab;touch-action:none':''},g);
   if(out&&drag){let d=false;dot.addEventListener('pointerdown',e=>{dot.setPointerCapture(e.pointerId);d=true});dot.addEventListener('pointermove',e=>{if(!d)return;const p=pt(e);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y)});const end=e=>{if(!d)return;d=false;const p=pt(e);if(Math.abs(p.x-ex)<6&&Math.abs(p.y-ey)<6||p.x>W/2-10)sc.move();else draw()};dot.addEventListener('pointerup',end);dot.addEventListener('pointercancel',end)}}});
  T(g,cx,cy+7,sym+extra,{'font-size':P?16:20,'font-weight':900,fill:'#2b2350',class:''})}
 function draw(){gA.innerHTML='';const d=D[k],mel=[...d.mel];mel[mel.length-1]-=moved;const nel=[...d.nel];nel[nel.length-1]+=moved;if(mel[mel.length-1]===0)mel.pop();
  const full=moved>=d.mv,cy=P?290:240,cx1=P?105:W*.25,cx2=P?315:W*.75;
  atom(gA,cx1,cy,mel,d.m,full?d.mc:'','#2aa5d8',!full&&!chal);atom(gA,cx2,cy,nel,d.n,full?'⁻':'','#e5534b',false);
  T(gA,W/2,cy+6,full?'⚡':'→',{'font-size':36,class:''});
  T(gA,W/2,P?96:98,full?d.f+': ionic compound':(chal?'Magnesium (2,8,2) + chlorine (2,8,7)':moved+' of '+d.mv+' electrons moved'),{'font-size':P?14:18,'font-weight':900,fill:'#2b2350',class:''});
  if(q('#st'))q('#st').textContent=full?`${d.m} became ${d.m}${d.mc} (lost ${d.mv}), ${d.n} became ${d.n}⁻. Opposite charges attract: an ionic bond.`:'Drag an outer electron from the metal across to the non-metal.';
  if(full&&!chal){done.add(k);sc.say(`${d.m} gave away ${d.mv}. Opposite charges attract: an ionic bond.`,'ok');if(done.size>=3){api.award('did');api.ready()}}}
 sc.move=()=>{const d=D[k];if(moved>=d.mv)return;moved++;L.snd.pop&&L.snd.pop();draw()};
 sc.pick=x=>{k=x;moved=0;if(q('#pp'))q('#pp').querySelectorAll('button').forEach(b=>b.className=b.dataset.k===x?'pri':'');draw()};
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>Magnesium (2,8,2) reacts with chlorine (2,8,7). What is the formula?</b></p><div class="row" id="fm" style="flex-wrap:wrap">${['MgCl','MgCl₂','Mg₂Cl','Mg₂Cl₂'].map(x=>`<button data-a="${x}">${x}</button>`).join('')}</div>`:`<p style="margin:0 0 4px;font-size:14px"><b>Pick a compound</b>, then <b>drag an outer electron</b> from the metal to the non-metal.</p><div class="row" id="pp">${Object.keys(D).map(x=>`<button data-k="${x}">${D[x].f}</button>`).join('')}</div><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Complete all 3 to unlock the next step.</p>`;
 if(chal)q('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='MgCl₂'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Mg gives 2 electrons, and each Cl takes only 1. So you need two Cl for every Mg.')}});
 else{q('#pp').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.pick(b.dataset.k));q('#pp button').className='pri'}
 draw();sc.say(chal?'Count the electrons Mg gives and each Cl takes.':'Drag the outer electron of the metal across.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D atoms with electron shells: drag an outer electron from the metal to the non-metal to make ions.'});
 const P=sc.portrait;
 const D={NaCl:{m:'Na',mv:1,n:'Cl',nv:1,mel:[2,8,1],nel:[2,8,7],mc:'+',nc:'−',f:'NaCl'},MgO:{m:'Mg',mv:2,n:'O',nv:2,mel:[2,8,2],nel:[2,6],mc:'2+',nc:'2−',f:'MgO'},CaCl2:{m:'Ca',mv:2,n:'Cl',nv:1,mel:[2,8,8,2],nel:[2,8,7],mc:'2+',nc:'− (two Cl)',f:'CaCl₂'}};
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.move=q('move');sc.pick=q('pick');
 const qq=x=>api.ctrl.querySelector(x);
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>Magnesium (2,8,2) reacts with chlorine (2,8,7). What is the formula?</b></p><div class="row" id="fm" style="flex-wrap:wrap">${['MgCl','MgCl₂','Mg₂Cl','Mg₂Cl₂'].map(x=>`<button data-a="${x}">${x}</button>`).join('')}</div>`:`<p style="margin:0 0 4px;font-size:14px"><b>Pick a compound</b>, then <b>drag an outer electron</b> from the metal to the non-metal.</p><div class="row" id="pp">${Object.keys(D).map(x=>`<button data-k="${x}">${D[x].f}</button>`).join('')}</div><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Complete all 3 to unlock the next step.</p>`;
 if(chal)qq('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='MgCl₂'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Mg gives 2 electrons, and each Cl takes only 1. So you need two Cl for every Mg.')}});
 else{qq('#pp').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.pick(b.dataset.k));qq('#pp button').className='pri'}
 sc.say('Loading the 3D atoms…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.4});
  let k=chal?'MgO':'NaCl',moved=0;const done=new Set();
  const PM=P?V(0,2.1,0):V(-3.6,0,0),PN=P?V(0,-2.1,0):V(3.6,0,0);
  const r0=P?.55:.8,dr=P?.4:.55;
  const mA=G(),nA=G();mA.position.copy(PM);nA.position.copy(PN);pivot.add(mA,nA);
  const rings=[];let outer=[];let hits=[];
  const clearG=g=>{while(g.children.length){const o=g.children.pop();o.geometry&&o.geometry.dispose()}};
  const css='position:absolute;transform:translate(-50%,-50%);font:900 '+(P?15:20)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#fff;pointer-events:none;z-index:5;text-shadow:0 1px 3px rgba(0,0,0,.6)';
  const sM=document.createElement('div'),sN=document.createElement('div');sM.style.cssText=css;sN.style.cssText=css;w.wrap.appendChild(sM);w.wrap.appendChild(sN);
  const bolt=document.createElement('div');bolt.style.cssText='position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:'+(P?30:40)+'px;pointer-events:none;z-index:5';w.wrap.appendChild(bolt);
  const pill=document.createElement('div');pill.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;white-space:nowrap';w.wrap.appendChild(pill);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?15:16,FY=0,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  function shellsOf(g,el,col,drag,glow){const o=[];el.forEach((c,i)=>{const R=r0+i*dr,grp=G();grp.rotation.set(i*.5+.3,i*.8,i*.25);g.add(grp);
    grp.add(new T.Mesh(new T.TorusGeometry(R,.014,6,70),new T.MeshBasicMaterial({color:0xb9c9e6,transparent:true,opacity:.85})));const rot=G();grp.add(rot);rings.push({rot,sp:(i%2?-1:1)*.7/(1+i*.35)});
    for(let j=0;j<c;j++){const a=j/c*6.283,out=i===el.length-1;const em=new T.Mesh(new T.SphereGeometry(out&&drag?.17:.12,14,10),new T.MeshStandardMaterial({color:col,emissive:glow,emissiveIntensity:out&&drag?.9:.4,roughness:.3}));em.position.set(R*Math.cos(a),R*Math.sin(a),0);em.userData={k:'e'};rot.add(em);if(out&&drag){o.push(em);const ht=new T.Mesh(new T.SphereGeometry(.5,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ht.userData={k:'e'};em.add(ht);hits.push(ht)}}});return o}
  function draw(){clearG(mA);clearG(nA);rings.length=0;hits=[];const d=D[k],mel=[...d.mel];mel[mel.length-1]-=moved;const nel=[...d.nel];nel[nel.length-1]+=moved;if(mel[mel.length-1]===0)mel.pop();
   const full=moved>=d.mv;
   mA.add(new T.Mesh(new T.SphereGeometry(P?.36:.46,24,18),MAT(full?0x6fb6e8:0x9bb4d8,.4)));nA.add(new T.Mesh(new T.SphereGeometry(P?.36:.46,24,18),MAT(full?0xf08a84:0xd8a0a0,.4)));
   outer=shellsOf(mA,mel,0x2aa5d8,!full&&!chal,0x1b6f95);shellsOf(nA,nel,0xe5534b,false,0x8f2a24);
   sM.textContent=d.m+(full?d.mc:'');sN.textContent=d.n+(full?'⁻':'');bolt.textContent=full?'⚡':'→';
   pill.textContent=full?d.f+': ionic compound':(chal?'Magnesium (2,8,2) + chlorine (2,8,7)':moved+' of '+d.mv+' electrons moved');
   if(qq('#st'))qq('#st').textContent=full?`${d.m} became ${d.m}${d.mc} (lost ${d.mv}), ${d.n} became ${d.n}⁻. Opposite charges attract: an ionic bond.`:'Drag an outer electron from the metal across to the non-metal.';
   w.draggables=hits;
   if(full&&!chal){done.add(k);sc.say(`${d.m} gave away ${d.mv}. Opposite charges attract: an ionic bond.`,'ok');if(done.size>=3){api.award('did');api.ready()}}}
  w.loops.push((dt)=>{rings.forEach(r=>r.rot.rotation.z+=r.sp*dt*(w.rate===undefined?1:w.rate));const a=w.toScreen(w.local(pivot.localToWorld(PM))),b=w.toScreen(w.local(pivot.localToWorld(PN)));sM.style.left=a.x+'px';sM.style.top=a.y+'px';sN.style.left=b.x+'px';sN.style.top=b.y+'px';const m=w.toScreen(w.local(pivot.localToWorld(PM.clone().add(PN).multiplyScalar(.5))));bolt.style.left=m.x+'px';bolt.style.top=m.y+'px'});
  let gh=null,mv=false;
  w.onGrab=hit=>{w._g=(w._g||0)+1;if(D[k].mv<=moved)return false;L.snd.pop&&L.snd.pop();mv=false;gh=new T.Mesh(new T.SphereGeometry(.17,14,10),new T.MeshStandardMaterial({color:0x2aa5d8,emissive:0x1b6f95,emissiveIntensity:.9}));pivot.add(gh);const p0=hit.object.getWorldPosition(V(0,0,0));gh.position.copy(pivot.worldToLocal(p0));return true};
  w.onMove=ray=>{w._m=(w._m||0)+1;if(!gh)return;mv=true;const p=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));w._p=p?[+p.x.toFixed(2),+p.y.toFixed(2)]:null;if(!p)return;const lp=pivot.worldToLocal(p.clone());w._lp=[+lp.x.toFixed(2),+lp.y.toFixed(2)];gh.position.set(lp.x,lp.y,.3)};
  w.onDrop=()=>{if(!gh)return;const pos=gh.position.clone();w._d=pos.distanceTo(PN);pivot.remove(gh);gh=null;const R=r0+(D[k].nel.length)*dr+.5;if(!mv||pos.distanceTo(PN)<pos.distanceTo(PM)+.5)move()};
  function move(){const d=D[k];if(moved>=d.mv)return;moved++;L.snd.pop&&L.snd.pop();draw()}
  w.ballScreen=()=>w.toScreen(w.local(outer[0].getWorldPosition(V(0,0,0))));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(PN)));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({k,moved,g:w._g,m:w._m,p:w._p,lp:w._lp,d:w._d,done:[...done]});
  real={move:async()=>move(),pick:async x=>{k=x;moved=0;if(qq('#pp'))qq('#pp').querySelectorAll('button').forEach(b=>b.className=b.dataset.k===x?'pri':'');draw()}};
  stage._w3=w;draw();sc.say(chal?'Count the electrons Mg gives and each Cl takes.':'Drag the outer electron of the metal across.');ready()}
};

QLab.register({
id:'c10_ionic',code:'10-C3',title:'Ionic bonds: moving electrons',grade:10,subject:'Chemistry',emoji:'🔗',
hook:{title:'Sodium is a violent metal and chlorine is a poisonous gas. Together they make safe table salt. How?',text:'Atoms can give or take electrons to get full outer shells. Watch the electron move.'},
prior:'You can place electrons in shells (2, 8, 8).',
guess:{q:'When sodium (2,8,1) meets chlorine (2,8,7), what happens?',options:['Both share an electron','Sodium gives its outer electron to chlorine','Chlorine gives an electron to sodium','Nothing'],answer:1,hint:'Sodium has 1 spare electron; chlorine needs 1 more.',after:'Watch the transfer.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.move(),'Sodium gives its one outer electron to chlorine.',1000],[S=>S.pick('MgO'),'Now magnesium oxide: magnesium has 2 outer electrons.',900],[S=>{S.move();S.move()},'It gives both to oxygen. Mg²⁺ and O²⁻ attract: MgO.',1100]],
why:['An <span class="word">ionic bond</span> forms when a metal atom <b>gives</b> electrons to a non-metal atom.','The metal becomes a <b>positive ion</b> (Na⁺) and the non-metal a <b>negative ion</b> (Cl⁻). Opposite charges attract strongly.','Both ions end up with a full outer shell, which makes them stable.','Total charge must balance: Mg²⁺ needs two Cl⁻, so the formula is MgCl₂.'],
check:[{q:'Sodium becomes Na⁺ by…',options:['Gaining an electron','Losing an electron','Gaining a proton','Losing a neutron'],answer:1,why:'It loses its outer electron.',hint:'Positive ion.'},
 {q:'What holds Na⁺ and Cl⁻ together?',options:['Shared electrons','Attraction of opposite charges','Gravity','Magnetism'],answer:1,why:'That is the ionic bond.',hint:'Opposite charges.'},
 {q:'Why does calcium chloride have two chlorine atoms?',options:['Ca gives 2 electrons and each Cl takes 1','Cl is bigger','A mistake','Ca takes 2'],answer:0,why:'Charges must balance: Ca²⁺ and 2 Cl⁻.',hint:'Count electrons.'}],
challenge:{text:'Magnesium (2,8,2) reacts with chlorine (2,8,7). What is the <b>formula</b> of the compound?',win:'MgCl₂: one Mg²⁺ and two Cl⁻.'},
real:['Table salt (NaCl) is an ionic compound.','Ionic compounds are hard, brittle and have high melting points.','They conduct electricity when molten or dissolved, not as solids.'],
words:{Ion:'A charged atom.','Ionic bond':'Attraction between positive and negative ions.',Cation:'Positive ion.',Anion:'Negative ion.'}
});
})();
