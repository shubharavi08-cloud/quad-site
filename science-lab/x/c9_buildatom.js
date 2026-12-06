(function(){
const build2=function(api){
 const L=QLab.lab,chal=!!api.challenge,E=L.E,stage=api.stage;
 const sc=L.scene(stage,{alt:'Atom builder: bins of protons, neutrons and electrons next to an atom you assemble'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const SY=['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
 const NM=['','Hydrogen','Helium','Lithium','Beryllium','Boron','Carbon','Nitrogen','Oxygen','Fluorine','Neon','Sodium','Magnesium','Aluminium','Silicon','Phosphorus','Sulphur','Chlorine','Argon','Potassium','Calcium'];
 let p=1,n=0,e=1,last='',frozen=false;const seen=new Set();
 const cx=P?210:340,cy=P?208:218,RS=P?[34,60,86,110]:[42,70,98,126];
 const gA=E('g',{},sc.gMain),gB=E('g',{},sc.gMain),gC=E('g',{},sc.gMain),gG=E('g',{},sc.gMain);
 const T=(g,x,y,t,o)=>{const el=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);el.textContent=t;return el};
 const COL={p:['#e5534b','#a8302a'],n:['#aeb6c2','#6f7a89'],e:['#2aa5d8','#1b6f95']};
 const shells=z=>{const o=[];let r=z;for(const c of [2,8,8,2]){const t=Math.min(c,r);if(t>0)o.push(t);r-=t}return o};
 function ball(g,x,y,t,r,pop){const c=E('circle',{cx:x,cy:y,r,fill:COL[t][0],stroke:'#fff','stroke-width':1.5,style:'cursor:pointer'+(pop?';transform-box:fill-box;transform-origin:center;animation:qpop .35s':'')},g);c.dataset.t=t;return c}
 function draw(){gA.innerHTML='';const sh=shells(e);
  sh.forEach((c,i)=>{const R=RS[i],grp=E('g',{},gA);E('circle',{cx,cy,r:R,fill:'none',stroke:'#b9c9e6','stroke-width':2,'stroke-dasharray':'3 5'},grp);const rot=E('g',{},grp);
   for(let k=0;k<c;k++){const a=k/c*6.283,b=ball(rot,cx+R*Math.cos(a),cy+R*Math.sin(a),'e',P?5:6,last==='e'&&i===sh.length-1&&k===c-1)}
   E('animateTransform',{attributeName:'transform',type:'rotate',from:`0 ${cx} ${cy}`,to:`${i%2?-360:360} ${cx} ${cy}`,dur:`${14+i*7}s`,repeatCount:'indefinite'},rot)});
  E('circle',{cx,cy,r:(P?12:16)+Math.sqrt(p+n)*(P?4.4:5.8),fill:'#ffd9d4',opacity:.5},gA);
  const k0=P?4.4:5.8;
  // interleave protons and neutrons so the nucleus looks mixed
  const list=[];let pi=0,ni=0;while(pi<p||ni<n){if(pi<p)list.push('p'),pi++;if(ni<n)list.push('n'),ni++}
  list.forEach((t,k)=>{const a=k*2.4,r=Math.sqrt(k)*k0;ball(gA,cx+r*Math.cos(a),cy+r*Math.sin(a),t,P?5:6.2,(last===t&&k>=list.length-2))});
  card()}
 function card(){gC.innerHTML='';const ch=p-e,A=p+n,x=P?210:626,y=P?334:130,w=P?250:200,h=P?92:158;
  E('rect',{x:x-w/2,y:y-(P?0:42),width:w,height:h,rx:16,fill:'#fff',stroke:ch===0?'#2e9d5b':'#e8a21c','stroke-width':3,opacity:.96},gC);
  const ty=P?y+44:y+26;
  T(gC,P?x-60:x,ty,SY[p]||'?',{'font-size':P?44:56,'font-weight':900,fill:'#4b3fd1',class:''});
  if(ch!==0)T(gC,(P?x-60:x)+(P?34:44),ty-(P?22:30),(ch>0?'+':'−')+Math.abs(ch),{'font-size':18,'font-weight':900,fill:'#e5534b',class:''});
  T(gC,P?x+40:x,P?y+30:y+52,NM[p]||'',{'font-size':14,'font-weight':800,fill:'#2b2350',class:''});
  T(gC,P?x+40:x,P?y+50:y+74,`Atomic number ${p}`,{'font-size':12,class:''});T(gC,P?x+40:x,P?y+68:y+92,`Mass number ${A}`,{'font-size':12,class:''});
  T(gC,P?x+40:x,P?y+84:y+110,ch===0?'neutral atom':ch>0?'positive ion':'negative ion',{'font-size':12,'font-weight':800,fill:ch===0?'#2e9d5b':'#e8a21c',class:''});
  api.ctrl.querySelector('#pv')&&(api.ctrl.querySelector('#pv').textContent=p,api.ctrl.querySelector('#nv').textContent=n,api.ctrl.querySelector('#ev').textContent=e,api.ctrl.querySelector('#sh').textContent=shells(e).join(', ')||'none')}
 // ---- bins (tap to add, or drag into the atom, tap a particle in the atom to take it out)
 const binPos=t=>P?{x:{p:70,n:210,e:350}[t],y:496}:{x:70,y:{p:150,n:240,e:330}[t]};
 const bins={p:'Proton +',n:'Neutron',e:'Electron −'};
 Object.keys(bins).forEach(t=>{const q=binPos(t),g=E('g',{style:'cursor:pointer;touch-action:none'},gB);
  E('ellipse',{cx:q.x,cy:q.y+26,rx:40,ry:9,fill:'#000',opacity:.12},g);
  E('path',{d:`M${q.x-36} ${q.y-22}L${q.x-30} ${q.y+24}Q${q.x} ${q.y+32} ${q.x+30} ${q.y+24}L${q.x+36} ${q.y-22}Z`,fill:'#e9f3ff',stroke:'#5a7fb0','stroke-width':3,opacity:.95},g);
  [[-14,8],[2,14],[14,4],[-4,0],[10,16]].forEach(o=>E('circle',{cx:q.x+o[0],cy:q.y+o[1],r:7,fill:COL[t][0],stroke:'#fff','stroke-width':1.5},g));
  E('rect',{x:q.x-46,y:q.y-34,width:92,height:14,rx:7,fill:'#fff',stroke:COL[t][1],'stroke-width':2},g);T(g,q.x,q.y-24,bins[t],{'font-size':11,'font-weight':800,fill:COL[t][1],class:''});
  g.dataset.t=t;
  g.addEventListener('pointerdown',ev=>{ev.preventDefault();if(frozen)return;const s=stage.querySelector('svg'),pt=e=>{const m=s.getScreenCTM().inverse(),z=s.createSVGPoint();z.x=e.clientX;z.y=e.clientY;return z.matrixTransform(m)};const p0=pt(ev);let gh=null;
   const mv=e2=>{const c=pt(e2);if(!gh&&Math.hypot(c.x-p0.x,c.y-p0.y)>8)gh=E('circle',{r:9,fill:COL[t][0],stroke:'#fff','stroke-width':2},gG);if(gh){gh.setAttribute('cx',c.x);gh.setAttribute('cy',c.y)}};
   const up=e3=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);const c=pt(e3);if(!gh)sc.add(t,1);else{gh.remove();if(Math.hypot(c.x-cx,c.y-cy)<RS[3]+30)sc.add(t,1)}};
   addEventListener('pointermove',mv);addEventListener('pointerup',up)})});
 gA.addEventListener('click',ev=>{const t=ev.target.dataset&&ev.target.dataset.t;if(!t||frozen)return;sc.take(t)});
 sc.add=async(t,k=1)=>{for(let i=0;i<k;i++){if(t==='p')p=Math.min(20,p+1);if(t==='n')n=Math.min(25,n+1);if(t==='e')e=Math.min(21,e+1);last=t;draw();L.snd.pop&&L.snd.pop();note();if(k>1)await sc.sleep(230)}};
 sc.take=t=>{if(t==='p')p=Math.max(1,p-1);if(t==='n')n=Math.max(0,n-1);if(t==='e')e=Math.max(0,e-1);last='';draw();note()};
 sc.reset=(P0=1,N0=0,E0=1)=>{p=P0;n=N0;e=E0;last='';draw()};
 function note(){const ch=p-e;if(!chal&&ch===0){seen.add(p);if(seen.size>=3){api.award('did');api.ready()}}}
 api.ctrl.innerHTML=`<p style="margin:0">Tap a jar, or drag a particle into the atom. Tap a particle in the atom to take it out.</p><p>Protons: <b id="pv"></b> · Neutrons: <b id="nv"></b> · Electrons: <b id="ev"></b><br>Electrons in shells: <b id="sh"></b></p><div class="row"><button id="rs">↺ Start again</button></div>${chal?'<button class="pri" id="ck">Check my atom</button>':'<p class="lockhint" style="margin:0;text-align:left">Build 3 different neutral atoms to unlock the next step.</p>'}`;
 api.ctrl.querySelector('#rs').onclick=()=>sc.reset();
 if(chal)api.ctrl.querySelector('#ck').onclick=()=>{if(p!==8)return api.nope('Oxygen has 8 protons. You have '+p+' ('+(NM[p]||'?')+').');if(e!==8)return api.nope('A neutral atom has equal protons and electrons: 8 electrons.');if(n!==8)return api.nope('Mass number 16 means protons + neutrons = 16, so 8 neutrons.');api.solved()};
 sc.say('Start with the hydrogen atom. Add particles from the jars. The element card changes.');
 draw();
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D atom builder: jars of protons, neutrons and electrons; drag them into the atom and watch the element change.'});
 const P=sc.portrait;
 const SY=['','H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca'];
 const NM=['','Hydrogen','Helium','Lithium','Beryllium','Boron','Carbon','Nitrogen','Oxygen','Fluorine','Neon','Sodium','Magnesium','Aluminium','Silicon','Phosphorus','Sulphur','Chlorine','Argon','Potassium','Calcium'];
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.add=q('add');sc.take=q('take');sc.reset=q('reset');
 api.ctrl.innerHTML=`<p style="margin:0">Tap a jar, or drag a particle into the atom. Tap a particle in the atom to take it out.</p><p>Protons: <b id="pv"></b> · Neutrons: <b id="nv"></b> · Electrons: <b id="ev"></b><br>Electrons in shells: <b id="sh"></b></p><div class="row"><button id="rs">↺ Start again</button></div>${chal?'<button class="pri" id="ck">Check my atom</button>':'<p class="lockhint" style="margin:0;text-align:left">Build 3 different neutral atoms to unlock the next step.</p>'}`;
 api.ctrl.querySelector('#rs').onclick=()=>sc.reset();
 let pS=1,nS=0,eS=1;
 if(chal)api.ctrl.querySelector('#ck').onclick=()=>{if(pS!==8)return api.nope('Oxygen has 8 protons. You have '+pS+' ('+(NM[pS]||'?')+').');if(eS!==8)return api.nope('A neutral atom has equal protons and electrons: 8 electrons.');if(nS!==8)return api.nope('Mass number 16 means protons + neutrons = 16, so 8 neutrons.');api.solved()};
 sc.say('Loading the 3D atom…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.4});
  const CO={p:0xe5534b,n:0xaeb6c2,e:0x2aa5d8};
  const AX=P?0:1.1,AY=P?.7:0;const RS=P?[1.0,1.45,1.9,2.35]:[1.6,2.2,2.8,3.4];
  const shells=z=>{const o=[];let r=z;for(const c of [2,8,8,2]){const t=Math.min(c,r);if(t>0)o.push(t);r-=t}return o};
  let p=1,n=0,e=1;const seen=new Set();
  const atom=G();atom.position.set(AX,AY,0);pivot.add(atom);
  const nuc=G(),orb=G();atom.add(nuc,orb);
  const bins=G();pivot.add(bins);
  const binPos={p:P?V(-2.2,-3.3,0):V(-5.3,1.7,0),n:P?V(0,-3.3,0):V(-5.3,0,0),e:P?V(2.2,-3.3,0):V(-5.3,-1.7,0)};
  const binHits=[];
  ['p','n','e'].forEach(t=>{const g=G();g.position.copy(binPos[t]);bins.add(g);
   const jar=new T.Mesh(new T.CylinderGeometry(.62,.5,.9,24,1,true),new T.MeshPhysicalMaterial({color:0xe9f3ff,transparent:true,opacity:.35,roughness:.05,side:2,depthWrite:false}));g.add(jar);
   const bt=new T.Mesh(new T.CylinderGeometry(.5,.5,.05,24),MAT(0xb7c8e0,.3));bt.position.y=-.45;g.add(bt);
   [[-.2,-.3,0],[.2,-.3,.1],[0,-.3,-.25],[-.1,-.05,.1],[.18,-.05,-.1]].forEach(o=>{const s=new T.Mesh(new T.SphereGeometry(t==='e'?.12:.18,14,10),MAT(CO[t],.35));s.position.set(o[0],o[1],o[2]);g.add(s)});
   const h=new T.Mesh(new T.SphereGeometry(.85,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.userData={k:'bin',t};g.add(h);binHits.push(h)});
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:2px 10px;font:700 '+(P?10:12)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const BL={p:['Proton +','#a8302a'],n:['Neutron','#6f7a89'],e:['Electron −','#1b6f95']},bl={};
  ['p','n','e'].forEach(t=>{const d=document.createElement('div');d.style.cssText=css+BL[t][1]+';color:'+BL[t][1];d.textContent=BL[t][0];w.wrap.appendChild(d);bl[t]=d});
  const card=document.createElement('div');card.style.cssText='position:absolute;'+(P?'left:50%;transform:translateX(-50%);bottom:104px;padding:4px 12px;gap:10px;white-space:nowrap;':'right:12px;bottom:12px;padding:8px 14px;gap:12px;')+'background:rgba(255,255,255,.96);border:3px solid #e8a21c;border-radius:16px;display:flex;align-items:center;font-family:"OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6';w.wrap.appendChild(card);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='118px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?15.5:15.5,FY=P?-.2:0,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const clearG=g=>{while(g.children.length){const o=g.children.pop();o.geometry&&o.geometry.dispose()}};
  const fib=(k)=>{const y=1-2*((k*.618034)%1),r=Math.sqrt(Math.max(0,1-y*y)),a=k*2.39996;return V(r*Math.cos(a),y,r*Math.sin(a))};
  const rings=[];
  function draw(){clearG(nuc);clearG(orb);rings.length=0;const hits=[];const sh=shells(e);
   const list=[];let pi=0,ni=0;while(pi<p||ni<n){if(pi<p){list.push('p');pi++}if(ni<n){list.push('n');ni++}}
   const sc2=P?.3:.34;
   list.forEach((t,k)=>{const d=fib(k+1).multiplyScalar(sc2*Math.cbrt(k+.5)*1.55);const m=new T.Mesh(new T.SphereGeometry(P?.17:.2,16,12),MAT(CO[t],.4));m.position.copy(d);m.userData={k:'part',t};nuc.add(m);hits.push(m)});
   sh.forEach((c,i)=>{const R=RS[i],grp=G();grp.rotation.set(i*.6,i*.9,i*.3);orb.add(grp);
    const ring=new T.Mesh(new T.TorusGeometry(R,.014,6,80),new T.MeshBasicMaterial({color:0xb9c9e6,transparent:true,opacity:.8}));grp.add(ring);
    const rot=G();grp.add(rot);rings.push({rot,sp:(i%2?-1:1)*.9/(1+i*.4)});
    for(let j=0;j<c;j++){const a=j/c*6.283;const em=new T.Mesh(new T.SphereGeometry(P?.1:.13,14,10),new T.MeshStandardMaterial({color:CO.e,emissive:0x1b6f95,emissiveIntensity:.5,roughness:.3}));em.position.set(R*Math.cos(a),R*Math.sin(a),0);em.userData={k:'part',t:'e'};rot.add(em);hits.push(em)}});
   w.draggables=binHits.concat(hits);cardUp()}
  function cardUp(){const ch=p-e,A=p+n;
   card.innerHTML=`<div style="font:900 ${P?26:40}px 'OSH Fredoka',system-ui;color:#4b3fd1;line-height:1">${SY[p]||'?'}${ch!==0?`<sup style="font-size:${P?11:14}px;color:#e5534b">${ch>0?'+':'−'}${Math.abs(ch)}</sup>`:''}</div><div style="font-size:${P?11:13}px;font-weight:700;line-height:1.35"><b style="font-size:${P?12:15}px">${NM[p]||''}</b><br>${P?'Z':'Atomic number'} ${p} · ${P?'A':'Mass number'} ${A}<br><span style="color:${ch===0?'#2e9d5b':'#e8a21c'};font-weight:800">${ch===0?'neutral atom':ch>0?'positive ion':'negative ion'}</span></div>`;
   card.style.borderColor=ch===0?'#2e9d5b':'#e8a21c';
   const g=x=>api.ctrl.querySelector(x);if(g('#pv')){g('#pv').textContent=p;g('#nv').textContent=n;g('#ev').textContent=e;g('#sh').textContent=shells(e).join(', ')||'none'}pS=p;nS=n;eS=e}
  w.loops.push((dt,t)=>{rings.forEach(r=>r.rot.rotation.z+=r.sp*dt);nuc.rotation.y+=dt*.3;
   ['p','n','e'].forEach(k=>{const s=w.toScreen(w.local(pivot.localToWorld(binPos[k].clone().add(V(0,-.9,0)))));bl[k].style.left=s.x+'px';bl[k].style.top=s.y+'px'})});
  function note(){const ch=p-e;if(!chal&&ch===0){seen.add(p);if(seen.size>=3){api.award('did');api.ready()}}}
  const addP=(t,k=1)=>{for(let i=0;i<k;i++){if(t==='p')p=Math.min(20,p+1);if(t==='n')n=Math.min(25,n+1);if(t==='e')e=Math.min(21,e+1)}L.snd.pop&&L.snd.pop();draw();note()};
  const takeP=t=>{if(t==='p')p=Math.max(1,p-1);if(t==='n')n=Math.max(0,n-1);if(t==='e')e=Math.max(0,e-1);draw();note()};
  let gh=null,gt=null,moved=false;
  w.onGrab=hit=>{const u=hit&&hit.object&&hit.object.userData;if(!u||!u.k)return false;
   if(u.k==='part'){takeP(u.t);return false}
   gt=u.t;moved=false;gh=new T.Mesh(new T.SphereGeometry(gt==='e'?.14:.2,14,10),MAT(CO[gt],.35));gh.position.copy(binPos[gt]);pivot.add(gh);return true};
  w.onMove=ray=>{if(!gh)return;moved=true;const pt=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!pt)return;const lp=pivot.worldToLocal(pt.clone());gh.position.set(lp.x,lp.y,.4)};
  w.onDrop=()=>{if(!gh)return;const pos=gh.position.clone();pivot.remove(gh);gh=null;const t=gt;gt=null;if(!moved||Math.hypot(pos.x-AX,pos.y-AY)<RS[3]+.9)addP(t,1)};
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(binPos.p)));w.binScreen=t=>w.toScreen(w.local(pivot.localToWorld(binPos[t])));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(AX,AY,0))));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({p,n,e,seen:[...seen]});
  real={add:async(t,k=1)=>{for(let i=0;i<k;i++){addP(t,1);if(k>1)await w.wait(230)}},take:async t=>takeP(t),reset:async(P0=1,N0=0,E0=1)=>{p=P0;n=N0;e=E0;draw()}};
  stage._w3=w;draw();sc.say('Start with the hydrogen atom. Add particles from the jars. The element card changes.');ready()}
};

QLab.register({
id:'c9_buildatom',code:'9-C2',title:'Build an atom: protons, neutrons, electrons',grade:9,subject:'Chemistry',emoji:'⚛️',
hook:{title:'What makes a gold atom different from an oxygen atom?',text:'Only the number of protons. Build atoms with different numbers and see which element you make.'},
prior:'Know that atoms have a nucleus with electrons around it.',
guess:{q:'What decides which element an atom is?',options:['The number of neutrons','The number of electrons only','The number of protons','The colour of the atom'],answer:2,hint:'The atomic number is the number of protons.',after:'Build some atoms.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.add('p',1),'Add a proton. Now there are 2 protons, so the element changes to helium.',700],[S=>S.add('e',1),'Add an electron to balance the charge. A neutral helium atom.',900],[S=>S.add('n',2),'Add 2 neutrons. Neutrons add mass but do not change the element.',900],[S=>S.add('p',4),'Add 4 more protons. 6 protons make carbon.',700],[S=>S.add('e',4),'Add 4 electrons. The shells fill: 2 in the first, 4 in the second.',1200]],
why:['The <b>number of protons</b> is the <span class="word">atomic number</span>. It decides the element: 1 is hydrogen, 6 is carbon, 8 is oxygen.','A <b>neutral atom</b> has equal protons and electrons. If it loses or gains electrons it becomes an <b>ion</b>.','<span class="word">Mass number</span> = protons + neutrons. Electrons weigh almost nothing.','Electrons fill shells: 2 in the first, 8 in the second, 8 in the third (up to calcium).'],
check:[{q:'An atom has 6 protons. It is…',options:['Hydrogen','Carbon','Oxygen','Helium'],answer:1,why:'6 protons means carbon.',hint:'Atomic number 6.'},
 {q:'A neutral atom has 11 protons. How many electrons?',options:['0','1','11','22'],answer:2,why:'Neutral means equal protons and electrons.',hint:'Positive and negative charges balance.'},
 {q:'Mass number = ?',options:['Protons','Protons + neutrons','Electrons + protons','Neutrons'],answer:1,why:'Mass number counts the particles in the nucleus.',hint:'Electrons are too light to count.'}],
challenge:{text:'Build a <b>neutral oxygen atom</b> with mass number <b>16</b>.',win:'8 protons, 8 neutrons, 8 electrons: oxygen-16.'},
real:['Atomic numbers are the order of the periodic table.','Sodium becomes Na⁺ by losing one electron, as in table salt.','Isotopes differ only in neutrons.'],
words:{Proton:'Positive particle in the nucleus.',Neutron:'Neutral particle in the nucleus.',Electron:'Negative particle around the nucleus.','Atomic number':'Number of protons.','Mass number':'Protons plus neutrons.',Ion:'An atom that has gained or lost electrons.'}
});
})();
