(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A balance scale with atoms of each element in its two pans'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const EQ=[{r:[['H₂',{H:2}],['O₂',{O:2}]],p:[['H₂O',{H:2,O:1}]]},{r:[['Mg',{Mg:1}],['O₂',{O:2}]],p:[['MgO',{Mg:1,O:1}]]},{r:[['N₂',{N:2}],['H₂',{H:2}]],p:[['NH₃',{N:1,H:3}]]}];
 const CH=[{r:[['CH₄',{C:1,H:4}],['O₂',{O:2}]],p:[['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]]},{r:[['Fe',{Fe:1}],['O₂',{O:2}]],p:[['Fe₂O₃',{Fe:2,O:3}]]}];
 const COL={H:'#6ec6ff',O:'#ff7a7a',Mg:'#b9b9c9',N:'#7a8cff',C:'#555',Fe:'#b4562a'};
 const LST=chal?CH:EQ;let k=0,c=[],lock=false;
 const g=E('g',{},sc.gMain);
 const q=s=>api.ctrl.querySelector(s);
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle',class:''},o||{}),p);e.textContent=t;return e};
 function counts(side,off){const t={};side.forEach((s,i)=>{const cc=c[off+i];for(const a in s[1])t[a]=(t[a]||0)+cc*s[1][a]});return t}
 function pan(p,cx,cy,tot){const els=Object.keys(tot);E('path',{d:`M${cx-62} ${cy} Q${cx} ${cy+34} ${cx+62} ${cy}`,fill:'#e8eefc',stroke:'#5a6a85','stroke-width':3},p);
  let n=0;els.forEach(a=>{for(let i=0;i<tot[a];i++){const col=n%6,row=Math.floor(n/6);E('circle',{cx:cx-45+col*18,cy:cy-9-row*17,r:8,fill:COL[a]||'#999',stroke:'#fff','stroke-width':1.5},p);n++}})}
 function draw(){g.innerHTML='';const e=LST[k],lt=counts(e.r,0),rt=counts(e.p,e.r.length),els=[...new Set([...Object.keys(lt),...Object.keys(rt)])];
  const bal=els.every(a=>(lt[a]||0)===(rt[a]||0));const sum=o=>Object.values(o).reduce((x,y)=>x+y,0);const tilt=bal?0:Math.max(-14,Math.min(14,(sum(rt)-sum(lt))*3));
  const bx=W/2,by=P?190:170,arm=P?125:190;
  E('path',{d:`M${bx} ${by} L${bx-22} ${by+90} L${bx+22} ${by+90} Z`,fill:'#9aa8c4',stroke:'#5a6a85','stroke-width':3},g);E('rect',{x:bx-60,y:by+88,width:120,height:12,rx:5,fill:'#7d8bab'},g);
  const bm=E('g',{transform:`rotate(${tilt} ${bx} ${by})`},g);E('rect',{x:bx-arm,y:by-5,width:arm*2,height:10,rx:5,fill:'#7d8bab',stroke:'#5a6a85','stroke-width':2},bm);
  const ang=tilt*Math.PI/180,lx=bx-arm*Math.cos(ang),ly=by-arm*Math.sin(ang),rx=bx+arm*Math.cos(ang),ry=by+arm*Math.sin(ang);
  [[lx,ly,lt],[rx,ry,rt]].forEach(([x,y,t])=>{E('line',{x1:x,y1:y,x2:x,y2:y+44,stroke:'#5a6a85','stroke-width':2},g);pan(g,x,y+60,t)});
  E('circle',{cx:bx,cy:by,r:7,fill:'#fff',stroke:'#5a6a85','stroke-width':3},g);
  const ft=(side,off)=>side.map((s,i)=>`${c[off+i]>1?c[off+i]:''}${s[0]}`).join(' + ');
  T(g,W/2,P?100:98,`${ft(e.r,0)}  →  ${ft(e.p,e.r.length)}`,{'font-size':P?19:24,'font-weight':800,fill:'#2b2350'});
  const ty=P?H-130:H-110;els.forEach((a,i)=>{const ok=(lt[a]||0)===(rt[a]||0),x=W/2-(els.length-1)*(P?44:60)+i*(P?88:120);E('circle',{cx:x,cy:ty,r:9,fill:COL[a]||'#999'},g);T(g,x+12,ty+5,`${a}: ${lt[a]||0} ${ok?'=':'≠'} ${rt[a]||0}`,{'font-size':P?12:14,'font-weight':800,fill:ok?'#2f9e5b':'#d9534f','text-anchor':'start'})});
  T(g,W/2,H-(P?72:56),bal?'BALANCED ✅':'Not balanced yet',{'font-size':18,'font-weight':900,fill:bal?'#2f9e5b':'#55688a'});
  q('#cf').innerHTML=[...e.r,...e.p].map((s,i)=>`<div class="row" style="align-items:center;margin:3px 0"><b style="min-width:70px">${s[0]}</b><button data-i="${i}" data-d="-1">−</button><b style="min-width:24px;text-align:center">${c[i]}</b><button data-i="${i}" data-d="1">+</button></div>`).join('');
  q('#n').textContent=k+1;q('#cf').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.add(+b.dataset.i,+b.dataset.d));
  if(bal&&!lock){lock=true;L.snd.ok&&L.snd.ok();sc.say('✅ Balanced! Same atoms on both sides.','ok');k++;setTimeout(()=>{lock=false;if(k>=LST.length){k=LST.length-1;chal?api.solved():(api.award('did'),api.ready())}else load()},600)}}
 function load(){const e=LST[k];c=[...e.r,...e.p].map(()=>1);draw();sc.say('Add molecules until the scale levels out.')}
 sc.add=(i,d)=>{if(lock)return;c[i]=Math.max(1,Math.min(9,c[i]+d));L.snd.pop&&L.snd.pop();draw()};
 api.ctrl.innerHTML=`<p style="margin:0 0 4px;font-size:14px">Equation <b id="n"></b> of ${LST.length}. <b>Tap + or −</b> to add molecules (coefficients) until the scale balances.</p><div id="cf"></div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Balance all 3 to unlock the next step.</p>'}`;
 load();
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D balance scale with atoms of each element in its two pans'});
 const P=sc.portrait;
 const EQ=[{r:[['H₂',{H:2}],['O₂',{O:2}]],p:[['H₂O',{H:2,O:1}]]},{r:[['Mg',{Mg:1}],['O₂',{O:2}]],p:[['MgO',{Mg:1,O:1}]]},{r:[['N₂',{N:2}],['H₂',{H:2}]],p:[['NH₃',{N:1,H:3}]]}];
 const CH=[{r:[['CH₄',{C:1,H:4}],['O₂',{O:2}]],p:[['CO₂',{C:1,O:2}],['H₂O',{H:2,O:1}]]},{r:[['Fe',{Fe:1}],['O₂',{O:2}]],p:[['Fe₂O₃',{Fe:2,O:3}]]}];
 const COL={H:0x6ec6ff,O:0xff7a7a,Mg:0xb9b9c9,N:0x7a8cff,C:0x555555,Fe:0xb4562a};
 const LST=chal?CH:EQ;let k=0,c=[],lock=false;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.add=(...a)=>{chain=chain.then(async()=>{await rp;if(real)real.add(...a)}).catch(()=>{});return chain};
 const q=s=>api.ctrl.querySelector(s);
 api.ctrl.innerHTML=`<p style="margin:0 0 4px;font-size:14px">Equation <b id="n"></b> of ${LST.length}. <b>Drag a molecule onto its pan</b> (or use + and −) until the scale balances. Drag to the bin to take one away.</p><div id="cf"></div>${chal?'':'<p class="lockhint" style="margin:6px 0 0;text-align:left">Balance all 3 to unlock the next step.</p>'}`;
 sc.say('Loading the 3D balance…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 function counts(side,off){const t={};side.forEach((s,i)=>{const cc=c[off+i];for(const a in s[1])t[a]=(t[a]||0)+cc*s[1][a]});return t}
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z);pivot.rotation.y=-.25;pivot.rotation.x=.1;
  const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r===undefined?.5:r,metalness:m||0});
  const add=(geo,mat,x,y,z,par)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);(par||pivot).add(o);return o};
  const ARM=P?3.0:3.8,BY=3.4,HANG=1.9;
  add(new T.BoxGeometry(3.2,.35,2),M(0x7d8bab,.4,.4),0,.17,0);add(new T.CylinderGeometry(.14,.22,BY,16),M(0x9aa8c4,.4,.4),0,BY/2,0);
  add(new T.SphereGeometry(.28,18,14),M(0xffffff,.3),0,BY,0);
  const beam=new T.Group();beam.position.set(0,BY,0);pivot.add(beam);add(new T.BoxGeometry(ARM*2,.18,.3),M(0x7d8bab,.35,.5),0,0,0,beam);
  const needle=add(new T.ConeGeometry(.1,.7,10),M(0xd9534f,.5),0,.5,0,beam);
  const mkPan=()=>{const g=new T.Group();pivot.add(g);
   add(new T.CylinderGeometry(1.5,1.2,.18,32),M(0xe8eefc,.35,.3),0,0,0,g);
   [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b])=>{const A=V(a*1.1,.05,b*.9),B=V(0,HANG,0),d=B.clone().sub(A),m=A.clone().add(B).multiplyScalar(.5);const o=add(new T.CylinderGeometry(.018,.018,d.length(),6),M(0x5a6a85,.5),m.x,m.y,m.z,g);o.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize())});
   const at=new T.Group();g.add(at);return{g,at}};
  const PL=mkPan(),PR=mkPan();
  const mkDiv=(css)=>{const d=document.createElement('div');d.style.cssText=css;w.wrap.appendChild(d);return d};
  const base='position:absolute;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:800 '+(P?13:17)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis';
  const top=mkDiv(base+';top:'+(P?'62px':'58px')),bot=mkDiv(base+';bottom:'+(P?'14px':'16px'));
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FC=V(0,BY*.62,0),FD=P?20:15,FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  let tilt=0,tgt=0,bal=false;
  function fill(pn,tot){while(pn.at.children.length){const o=pn.at.children.pop();o.geometry&&o.geometry.dispose()}let n=0;
   Object.keys(tot).forEach(a=>{for(let i=0;i<tot[a];i++){const col=n%5,row=Math.floor(n/5)%4,lay=Math.floor(n/20);add(new T.SphereGeometry(.21,16,12),M(COL[a]||0x999999,.35),(col-2)*.44+(row%2)*.1,.28+lay*.4,(row-1.5)*.4,pn.at);n++}})}
  const ft=(side,off)=>side.map((s,i)=>`${c[off+i]>1?c[off+i]:''}${s[0]}`).join(' + ');
  function draw(){const e=LST[k],lt=counts(e.r,0),rt=counts(e.p,e.r.length),els=[...new Set([...Object.keys(lt),...Object.keys(rt)])];
   bal=els.every(a=>(lt[a]||0)===(rt[a]||0));const sum=o=>Object.values(o).reduce((x,y)=>x+y,0);tgt=bal?0:Math.max(-14,Math.min(14,(sum(rt)-sum(lt))*3));
   fill(PL,lt);fill(PR,rt);
   top.textContent=`${ft(e.r,0)}  →  ${ft(e.p,e.r.length)}`;
   bot.textContent=(bal?'BALANCED ✅  ':'')+els.map(a=>`${a}: ${lt[a]||0} ${(lt[a]||0)===(rt[a]||0)?'=':'≠'} ${rt[a]||0}`).join('   ');bot.style.color=bal?'#2f9e5b':'#2b2350';
   q('#n').textContent=k+1;tokDraw();
   q('#cf').innerHTML=[...e.r,...e.p].map((s,i)=>`<div class="row" style="align-items:center;margin:3px 0"><b style="min-width:70px">${s[0]}</b><button data-i="${i}" data-d="-1">−</button><b style="min-width:24px;text-align:center">${c[i]}</b><button data-i="${i}" data-d="1">+</button></div>`).join('');
   q('#cf').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.add(+b.dataset.i,+b.dataset.d));
   if(bal&&!lock){lock=true;L.snd.ok&&L.snd.ok();sc.say('✅ Balanced! Same atoms on both sides.','ok');k++;setTimeout(()=>{lock=false;if(k>=LST.length){k=LST.length-1;chal?api.solved():(api.award('did'),api.ready())}else load()},1100)}}
  function load(){const e=LST[k];c=[...e.r,...e.p].map(()=>1);buildToks();draw();sc.say('Add molecules until the scale levels out.')}
  w.loops.push((dt)=>{tilt+=(tgt-tilt)*Math.min(1,dt*5);const a=tilt*Math.PI/180;beam.rotation.z=-a;
   // right pan is lower when tilt>0 (more atoms on the right)
   const lx=-ARM*Math.cos(a),ly=BY+ARM*Math.sin(a),rx=ARM*Math.cos(a),ry=BY-ARM*Math.sin(a);
   PL.g.position.set(lx,ly-HANG,0);PR.g.position.set(rx,ry-HANG,0);});
  // ---- drag molecules onto the pans
  const tokG=new T.Group();pivot.add(tokG);let toks=[],labs=[],grab=null,pp=null,moved=false;
  const SPN=P?1.25:1.9,OFF=P?1.6:2.6,TY=.75,TZ=2.4;
  add(new T.CylinderGeometry(.75,.6,.8,20,1,true),M(0x9aa8c4,.5,.2),0,.45,TZ,pivot);
  const binLab=mkDiv('position:absolute;transform:translate(-50%,0);font:800 12px system-ui;color:#55688a;pointer-events:none;z-index:6;white-space:nowrap');binLab.textContent='🗑 take one away';
  function mkTok(s,i,isR,j,n){const g=new T.Group(),els=[];for(const a in s[1])for(let q=0;q<s[1][a];q++)els.push(a);
   els.forEach((a,q)=>{const r=els.length>1?.34:0,an=q/els.length*Math.PI*2;add(new T.SphereGeometry(.27,16,12),M(COL[a]||0x999999,.35),Math.cos(an)*r,Math.sin(an)*r*.0+0,Math.sin(an)*r,g)});
   const hit=add(new T.SphereGeometry(.85,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,0,0,g);hit.userData.tok=i;
   const hx=isR?-(OFF+SPN*(n-1-j)):(OFF+SPN*j);g.position.set(hx,TY,TZ);tokG.add(g);return{g,hit,home:V(hx,TY,TZ),isR,i}}
  function buildToks(){toks.forEach(t=>tokG.remove(t.g));labs.forEach(l=>l.remove());toks=[];labs=[];const e=LST[k],all=[...e.r,...e.p];
   all.forEach((s,i)=>{const isR=i<e.r.length,j=isR?i:i-e.r.length,n=isR?e.r.length:e.p.length;toks.push(mkTok(s,i,isR,j,n));const l=mkDiv('position:absolute;transform:translate(-50%,0);font:800 '+(P?12:14)+'px system-ui;color:#2b2350;background:#fffd;border-radius:8px;padding:0 6px;pointer-events:none;z-index:6;white-space:nowrap');labs.push(l)});
   w.draggables=toks.map(t=>t.hit)}
  function tokDraw(){labs.forEach((l,i)=>{const e=LST[k],s=[...e.r,...e.p][i];l.textContent=s[0]+'  ×'+c[i]})}
  const tokPos=t=>w.toScreen(w.local(t.g.position));
  w.loops.push(()=>{toks.forEach((t,i)=>{const p=w.toScreen(w.local(V(t.g.position.x,t.g.position.y-.6,t.g.position.z)));labs[i].style.left=p.x+'px';labs[i].style.top=p.y+'px'});const bp=w.toScreen(w.local(V(0,-.1,TZ)));binLab.style.left=bp.x+'px';binLab.style.top=bp.y+'px'});
  w.onGrab=(hit)=>{const i=hit.object.userData&&hit.object.userData.tok;if(i==null||lock)return false;grab=toks[i];moved=false;pp=pivot.localToWorld(grab.g.position.clone());grab.g.scale.setScalar(1.15);return true};
  w.onMove=(ray)=>{if(!grab)return;const pt=w.planeHit(ray,pp);if(pt){grab.g.position.copy(pivot.worldToLocal(pt.clone()));moved=true}};
  w.onDrop=()=>{const t=grab;grab=null;if(!t)return;t.g.scale.setScalar(1);const p=t.g.position;let used=false;
   const near=pn=>Math.abs(p.x-pn.g.position.x)<2.3&&p.y>pn.g.position.y-.8&&p.y<pn.g.position.y+3.2;
   if(moved){if(Math.abs(p.x)<1.2&&p.y<1.6&&p.z>1){if(c[t.i]>1){real.add(t.i,-1);used=true}else sc.say('Keep at least one of each molecule.')}
    else if(near(PL)||near(PR)){const left=near(PL)&&(!near(PR)||Math.abs(p.x-PL.g.position.x)<Math.abs(p.x-PR.g.position.x));if(left===t.isR){real.add(t.i,1);used=true}else sc.say(t.isR?'Reactants (starting substances) go in the left pan.':'Products (new substances) go in the right pan.')}}
   const h=t.home,a=p.clone();let u=0;(function f(){u+=.12;t.g.position.lerpVectors(a,h,Math.min(1,u));if(u<1)requestAnimationFrame(f)})()};
  w.anchor=()=>w.toScreen(w.local(V(0,BY,0)));w.ballScreen=w.anchor;w.pick=()=>({bi:0,bd:0});w.dbg=()=>({k,c:[...c],bal,lock,tilt:+tilt.toFixed(1)});w.tokScreen=i=>tokPos(toks[i]);w.panScreen=r=>w.toScreen(w.local((r?PR:PL).g.position.clone().add(V(0,.6,0))));
  real={add:(i,d)=>{if(lock)return;c[i]=Math.max(1,Math.min(9,c[i]+d));L.snd.pop&&L.snd.pop();draw()}};
  stage._w3=w;load();ready()}
};

QLab.register({
id:'c10_balance',code:'10-C1',title:'Balance the equation',grade:10,subject:'Chemistry',emoji:'⚖️',
hook:{title:'Atoms cannot appear or vanish in a reaction. So the equation must balance.',text:'Change the numbers in front of each formula until both sides have the same atoms.'},
prior:'You know the law of conservation of mass from Grade 9.',
guess:{q:'In H₂ + O₂ → H₂O the left has 2 oxygen atoms and the right has 1. How do we fix it?',options:['Change the small numbers in the formulas','Put a number (coefficient) in front of formulas','Delete an atom','Ignore it'],answer:1,hint:'Never change the small subscripts. They define the substance.',after:'Balance some equations.'},
sols:{eq:[[2,1,2],[2,1,2],[1,3,2]],ch:[[1,2,1,2],[4,3,2]]},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>{S.add(0,1);},'Hydrogen doubles. Oxygen is still uneven.',900],[S=>{S.add(2,1)},'Make 2 water. Now both sides match.',900]],
why:['Atoms are only <b>rearranged</b>, never created or destroyed, so each element must have the <b>same number of atoms on both sides</b>.','Balance using <span class="word">coefficients</span> (the big numbers in front). Never change the small subscripts, because that changes the substance.','Method: count atoms of each element, pick the one that is uneven, fix it, recount, repeat.','2H₂ + O₂ → 2H₂O means 2 molecules of hydrogen react with 1 of oxygen to make 2 of water.'],
check:[{q:'What may you change to balance an equation?',options:['Subscripts','Coefficients','Both','Neither'],answer:1,why:'Coefficients change the amount. Subscripts would change the substance.',hint:'The big numbers.'},
 {q:'Balanced form of Mg + O₂ → MgO is…',options:['Mg + O₂ → 2MgO','2Mg + O₂ → 2MgO','Mg + 2O₂ → MgO','2Mg + 2O₂ → 2MgO'],answer:1,why:'2 Mg and 2 O on each side.',hint:'Count O first.'},
 {q:'Why must equations balance?',options:['To look neat','Atoms are conserved','Water must form','For colour'],answer:1,why:'Mass and atoms are conserved.',hint:'Law of conservation of mass.'}],
challenge:{text:'Two harder equations. Balance <b>both</b>.',win:'CH₄ + 2O₂ → CO₂ + 2H₂O and 4Fe + 3O₂ → 2Fe₂O₃.'},
real:['Engineers use balanced equations to know how much fuel and air an engine needs.','Fertiliser factories balance equations to avoid waste.','Your body balances reactions too, such as in breathing.'],
words:{Coefficient:'The number in front of a formula.',Subscript:'The small number inside a formula.',Balanced:'Same atoms on both sides.',Reactant:'Starting substance.',Product:'New substance made.'}
});
})();
