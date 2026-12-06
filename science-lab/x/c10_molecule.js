(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A central atom with open bonding hands; drag hydrogen atoms onto it to build a molecule'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const M={H2O:{n:'Water',c:'O',h:2,f:'H₂O'},CH4:{n:'Methane',c:'C',h:4,f:'CH₄'},NH3:{n:'Ammonia',c:'N',h:3,f:'NH₃'},HCl:{n:'Hydrogen chloride',c:'Cl',h:1,f:'HCl'}};
 let k=chal?'NH3':'H2O',hs=0;const done=new Set();
 const cx=W/2,cy=P?250:225,R=P?85:100;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gM=E('g',{},sc.gMain);
 const tgt=sc.vessel({x:cx,y:cy+110,type:'beaker',w:230,h:230,level:0,color:'#fff',label:''});tgt.g.style.opacity=0;sc.gMain.appendChild(gM);
 function q(x){return api.ctrl.querySelector(x)}
 function draw(){gM.innerHTML='';const d=M[k],full=hs>=d.h;
  for(let i=0;i<d.h;i++){const a=i/d.h*6.28-1.57+(d.h===2?.9:0),x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
   if(i<hs){E('line',{x1:cx,y1:cy,x2:x,y2:y,stroke:'#4b3fd1','stroke-width':6},gM);E('circle',{cx:x,cy:y,r:20,fill:'#ffb347',stroke:'#333','stroke-width':2},gM);T(gM,x,y+5,'H',{'font-weight':900,class:''})}
   else{E('line',{x1:cx,y1:cy,x2:cx+(x-cx)*.6,y2:cy+(y-cy)*.6,stroke:'#cdb8ff','stroke-width':5,'stroke-dasharray':'4 5'},gM);E('circle',{cx:cx+(x-cx)*.75,cy:cy+(y-cy)*.75,r:9,fill:'none',stroke:'#cdb8ff','stroke-width':3,'stroke-dasharray':'3 3'},gM)}}
  E('circle',{cx,cy,r:30,fill:'#2aa5d8',stroke:'#333','stroke-width':2},gM);T(gM,cx,cy+7,d.c,{'font-weight':900,'font-size':20,class:''});
  T(gM,W/2,P?96:98,full?d.n+' '+d.f+' is complete':hs+' of '+d.h+' hydrogens: '+d.c+' has '+d.h+' open hand'+(d.h>1?'s':''),{'font-size':P?13:17,'font-weight':900,fill:full?'#2e9d5b':'#2b2350',class:''});
  if(q('#st'))q('#st').textContent=full?`Every hand is shared with an H. ${d.f}: covalent bonds.`:'Drag a hydrogen atom onto the central atom.';
  if(full&&!chal){done.add(k);if(done.size>=4){api.award('did');api.ready()}}}
 sc.add=()=>{const d=M[k];if(hs>=d.h){sc.say('All the hands are full. No more H fits.','warn');return}hs++;L.snd.pop&&L.snd.pop();draw();if(hs>=d.h)sc.say(`${M[k].f} is complete. Each shared pair is a covalent bond.`,'ok')};
 sc.pick=x=>{k=x;hs=0;if(q('#pp'))q('#pp').querySelectorAll('button').forEach(b=>b.className=b.dataset.k===x?'pri':'');draw()};
 sc.tool({x:P?W/2:W/2,y:P?492:384,label:'Hydrogen atom',ly:P?34:34,scale:1,draw:g=>{E('circle',{r:16,fill:'#ffb347',stroke:'#333','stroke-width':2},g);T(g,0,5,'H',{'font-weight':900,class:''})},use:()=>sc.add()});
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>How many hydrogen atoms bond to one nitrogen atom?</b> (N needs 3 more electrons.) Try dragging H atoms onto N.</p><div class="row" id="fm">${[1,2,3,4].map(x=>`<button data-a="${x}">${x}</button>`).join('')}</div>`:`<p style="margin:0 0 4px;font-size:14px"><b>Pick a molecule</b>, then <b>drag hydrogen atoms</b> onto the central atom.</p><div class="row" id="pp">${Object.keys(M).map(x=>`<button data-k="${x}">${M[x].f}</button>`).join('')}</div><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Build all 4 to unlock the next step.</p>`;
 if(chal)q('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='3'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Nitrogen needs 3 more electrons, so it shares with 3 hydrogens.')}});
 else{q('#pp').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.pick(b.dataset.k));q('#pp button').className='pri'}
 draw();sc.say(chal?'Fill the open hands of nitrogen.':'Fill every open hand with a hydrogen.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D central atom with open bonding sites; drag hydrogen atoms onto it to build a molecule with the true shape.'});
 const P=sc.portrait;
 const M={H2O:{n:'Water',c:'O',h:2,f:'H₂O'},CH4:{n:'Methane',c:'C',h:4,f:'CH₄'},NH3:{n:'Ammonia',c:'N',h:3,f:'NH₃'},HCl:{n:'Hydrogen chloride',c:'Cl',h:1,f:'HCl'}};
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.add=q('add');sc.pick=q('pick');
 const qq=x=>api.ctrl.querySelector(x);
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>How many hydrogen atoms bond to one nitrogen atom?</b> (N needs 3 more electrons.) Try dragging H atoms onto N.</p><div class="row" id="fm">${[1,2,3,4].map(x=>`<button data-a="${x}">${x}</button>`).join('')}</div>`:`<p style="margin:0 0 4px;font-size:14px"><b>Pick a molecule</b>, then <b>drag hydrogen atoms</b> onto the central atom.</p><div class="row" id="pp">${Object.keys(M).map(x=>`<button data-k="${x}">${M[x].f}</button>`).join('')}</div><p id="st" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Build all 4 to unlock the next step.</p>`;
 if(chal)qq('#fm').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='3'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Nitrogen needs 3 more electrons, so it shares with 3 hydrogens.')}});
 else{qq('#pp').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.pick(b.dataset.k));qq('#pp button').className='pri'}
 sc.say('Loading the 3D molecule…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef3fb 55%,#d3dff0 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.5});
  const COL={O:0xd9453a,C:0x3a3d46,N:0x3b6fd8,Cl:0x3fae4b},RAD={O:.66,C:.62,N:.62,Cl:.82};
  const DIR={H2O:[V(.79,-.61,0),V(-.79,-.61,0)],CH4:[V(1,1,1),V(1,-1,-1),V(-1,1,-1),V(-1,-1,1)].map(v=>v.normalize()),
   NH3:[0,1,2].map(i=>{const a=Math.PI/2+i*2.094;return V(.94*Math.cos(a),-.33,.94*Math.sin(a))}),HCl:[V(1,0,0)]};
  let k=chal?'NH3':'H2O',hs=0,busy=false;const done=new Set();
  const BL=1.75,HR=.36;
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.4:8.8,P?4.5:8.9,.15,60),MAT(0xcfd6e6,.9));fl.position.set(0,-2.9,0);pivot.add(fl);
  const mol=G();mol.position.set(0,.4,0);pivot.add(mol);const sites=G(),atoms=G();mol.add(sites,atoms);
  const clearG=g=>{while(g.children.length)g.remove(g.children[0])};
  const mk=(r,col)=>{const m=new T.Mesh(new T.SphereGeometry(r,28,20),MAT(col,.4));return m};
  const bond=(a,b,r)=>{const d=b.clone().sub(a),len=d.length();const o=new T.Mesh(new T.CylinderGeometry(r,r,len,12),MAT(0xcfd3dc,.4));o.position.copy(a.clone().add(b).multiplyScalar(.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
  const hAtoms=[];
  function build(){clearG(sites);clearG(atoms);hAtoms.length=0;const d=M[k],cr=RAD[d.c],bl=BL+(d.c==='Cl'?.25:0);
   atoms.add(mk(cr,COL[d.c]));
   DIR[k].forEach((dv,i)=>{const p=dv.clone().multiplyScalar(bl);
    if(i<hs){const h=mk(HR,0xf4f1ea);h.position.copy(p);atoms.add(h);hAtoms.push(h);atoms.add(bond(V(0,0,0),p,.1))}
    else{const gh=new T.Mesh(new T.SphereGeometry(HR,16,12),new T.MeshBasicMaterial({color:0xb9a6ff,transparent:true,opacity:.35,depthWrite:false}));gh.position.copy(p);sites.add(gh);
     const hb=bond(V(0,0,0),p.clone().multiplyScalar(.6),.04);hb.material=new T.MeshBasicMaterial({color:0xb9a6ff,transparent:true,opacity:.6});sites.add(hb)}});
   if(k==='NH3'||k==='H2O'){const n=k==='NH3'?1:2;for(let i=0;i<n;i++){const lp=new T.Mesh(new T.SphereGeometry(.28,14,10),new T.MeshBasicMaterial({color:0xffd966,transparent:true,opacity:.5,depthWrite:false}));lp.scale.set(.7,1.2,.7);const pos=k==='NH3'?V(0,.95,0):V(i?.55:-.55,.7,i?.4:-.4);lp.position.copy(pos);atoms.add(lp)}}
   const full=hs>=d.h;stat.textContent=full?d.n+' '+d.f+' is complete':hs+' of '+d.h+' hydrogens: '+d.c+' has '+d.h+' open hand'+(d.h>1?'s':'');stat.style.color=full?'#2e9d5b':'#2b2350';
   if(qq('#st'))qq('#st').textContent=full?`Every hand is shared with an H. ${d.f}: covalent bonds.`:'Drag a hydrogen atom onto the central atom.';
   if(full&&!chal){done.add(k);if(done.size>=4){api.award('did');api.ready()}}}
  // tray of hydrogens
  const tray=G();const TX=P?-.9:-3.6,TY=P?-2.6:-2.0;pivot.add(tray);
  const trayH=[];for(let i=0;i<3;i++){const h=mk(HR,0xf4f1ea);h.position.set(TX+i*.95,TY,0);tray.add(h);const ht=new T.Mesh(new T.SphereGeometry(.7,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ht.position.copy(h.position);ht.userData={k:'t'};tray.add(ht);trayH.push(ht)}
  w.draggables=trayH;
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:3px 12px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const stat=document.createElement('div');stat.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;pointer-events:none;z-index:6;white-space:nowrap';w.wrap.appendChild(stat);
  const tl=document.createElement('div');tl.style.cssText=css+'#f0d3a6';tl.textContent='Hydrogen atoms';w.wrap.appendChild(tl);
  const cl=document.createElement('div');cl.style.cssText=css+'#9fb0e8';w.wrap.appendChild(cl);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?12:13,FY=P?-.3:-.2,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  w.loops.push((dt,t)=>{if(!drag)mol.rotation.y+=dt*.35;const s=w.toScreen(w.local(pivot.localToWorld(V(0,-.4-RAD[M[k].c],0))));cl.style.left=s.x+'px';cl.style.top=(s.y+10)+'px';cl.textContent=M[k].c+' atom';
   const t2=w.toScreen(w.local(pivot.localToWorld(V(TX+.95,TY-.85,0))));tl.style.left=t2.x+'px';tl.style.top=t2.y+'px'});
  let drag=null;
  w.onGrab=hit=>{const u=hit&&hit.object&&hit.object.userData;if(!u||u.k!=='t'||busy||hs>=M[k].h){if(hs>=M[k].h)sc.say('All the hands are full. No more H fits.','warn');return false}L.snd.pop&&L.snd.pop();drag=new T.Mesh(new T.SphereGeometry(HR,20,14),MAT(0xf4f1ea,.4));pivot.add(drag);drag.position.copy(hit.object.position);return true};
  w.onMove=ray=>{if(!drag)return;const p=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!p)return;const lp=pivot.worldToLocal(p.clone());drag.position.set(lp.x,lp.y,.3)};
  w.onDrop=()=>{if(!drag)return;const p=drag.position.clone();pivot.remove(drag);drag=null;if(Math.hypot(p.x,p.y-.4)<3)add()};
  function add(){const d=M[k];if(hs>=d.h){sc.say('All the hands are full. No more H fits.','warn');return}hs++;L.snd.pop&&L.snd.pop();build();if(hs>=d.h)sc.say(`${d.f} is complete. Each shared pair is a covalent bond.`,'ok')}
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(trayH[0].position)));w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(0,.4,0))));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({k,hs,done:[...done]});
  real={add:async()=>add(),pick:async x=>{k=x;hs=0;if(qq('#pp'))qq('#pp').querySelectorAll('button').forEach(b=>b.className=b.dataset.k===x?'pri':'');build()}};
  stage._w3=w;build();sc.say(chal?'Fill the open hands of nitrogen.':'Fill every open hand with a hydrogen.');ready()}
};

QLab.register({
id:'c10_molecule',code:'10-C4',title:'Molecule builder: covalent bonds',grade:10,subject:'Chemistry',emoji:'🧩',
hook:{title:'Water, methane, carbon dioxide: no metals, no charges. How do their atoms hold together?',text:'Non-metal atoms can share electrons. Build molecules by giving each atom the bonds it needs.'},
prior:'You know ionic bonds move electrons.',
guess:{q:'In a covalent bond, the atoms…',options:['Give electrons away completely','Share electrons','Swap protons','Lose neutrons'],answer:1,hint:'Non-metals with non-metals.',after:'Build some molecules.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.add(),'Oxygen has 2 open hands. First hydrogen bonds.',900],[S=>S.add(),'Second hydrogen: water, H₂O, is complete.',1000],[S=>S.pick('CH4'),'Carbon has 4 open hands.',800]],
why:['A <span class="word">covalent bond</span> is a pair of electrons <b>shared</b> between two non-metal atoms.','Each atom shares until its outer shell is full. Carbon needs 4, nitrogen 3, oxygen 2, hydrogen 1.','So carbon bonds to 4 hydrogens (CH₄), nitrogen to 3 (NH₃), oxygen to 2 (H₂O).','Covalent compounds are made of small <b>molecules</b>. They usually have low melting points and do not conduct electricity.'],
check:[{q:'Covalent bonds form between…',options:['Two metals','A metal and non-metal','Two non-metals','Noble gases'],answer:2,why:'Non-metals share electrons.',hint:'No metal needed.'},
 {q:'How many hydrogens bond to carbon in methane?',options:['1','2','3','4'],answer:3,why:'Carbon needs 4 bonds.',hint:'CH?'},
 {q:'Why does oxygen bond to two hydrogens in water?',options:['It needs 2 more electrons','It has 2 protons','It is heavy','It is a gas'],answer:0,why:'It shares 2 electrons.',hint:'Outer shell has 6.'}],
challenge:{text:'How many hydrogen atoms bond to <b>one nitrogen</b>?',win:'Three: NH₃, ammonia.'},
real:['Water, sugar and plastics are all covalent compounds.','Methane is the main gas in cooking gas (LPG is related).','Ammonia is used to make fertilisers.'],
words:{'Covalent bond':'A shared pair of electrons.',Molecule:'A group of atoms bonded together.',Valency:'How many bonds an atom forms.',Shell:'Energy level of electrons.'}
});
})();
