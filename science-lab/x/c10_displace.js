(function(){
const build2=function(api){
 const chal=!!api.challenge;
 if(chal)return QLab.kit.sorter(api,{items:[['Zn + FeSO₄','y','Zinc is above iron, so it displaces it.'],['Cu + ZnSO₄','n','Copper is below zinc. No reaction.'],['Mg + CuSO₄','y','Magnesium is above copper.'],['Ag + FeSO₄','n','Silver is below iron. No reaction.']],cats:[['y','Reaction'],['n','No reaction']],hint:'Is the metal above the one in the solution in the reactivity series? Mg, Zn, Fe, Cu, Ag.',done:()=>api.solved()});
 const L=QLab.lab,sc=L.scene(api.stage,{alt:'Four beakers of metal salt solutions and five metal strips on a lab bench'}),PT=sc.portrait;
 const RK=['Mg','Zn','Fe','Cu','Ag'],MET={Mg:'#dfe4ea',Zn:'#b8c2cc',Fe:'#8c969f',Cu:'#d98a4b',Ag:'#e6e9ee'},ION={Mg:'#f4f8ff',Zn:'#f4f8ff',Fe:'#cde9c9',Cu:'#58b7ff',Ag:'#f4f8ff'};
 const SOL=[['CuSO₄','Cu'],['FeSO₄','Fe'],['ZnSO₄','Zn'],['AgNO₃','Ag']];
 const OUT={'Fe|Cu':'Copper coats the iron. Blue fades to pale green: FeSO₄ forms.','Zn|Cu':'Copper coats the zinc. Blue fades to colourless.','Mg|Cu':'Fast reaction: copper forms and the blue goes.','Cu|Ag':'Silver crystals grow on the copper. The solution turns blue.'};
 const seen=new Set();
 const pos=i=>PT?{x:i%2?300:120,y:i<2?235:395,h:100}:{x:155+i*150,y:285,h:130};
 const V=SOL.map((s,i)=>{const p=pos(i);return sc.vessel({x:p.x,y:p.y,type:'beaker',w:PT?100:116,h:p.h,level:.6,color:ION[s[1]],label:s[0],data:{s,cur:s[1]}})});
 const reset=()=>{V.forEach(v=>{v.data.cur=v.data.s[1];v.setColor(ION[v.data.s[1]],500);v.sediment('#fff',0)});sc.say('Fresh solutions. Drag a metal strip into a beaker.')};
 RK.forEach((m,i)=>sc.tool({x:PT?45+i*82:130+i*125,y:PT?498:366,label:m,ly:32,draw:g=>{g.innerHTML=`<rect x="-9" y="-34" width="18" height="68" rx="3" fill="${MET[m]}" stroke="#6b7684" stroke-width="2"/><rect x="-5" y="-30" width="4" height="60" rx="2" fill="#fff" opacity=".55"/>`},
  use:async(v)=>{sc.deselect();const cur=v.data.cur;
   if(m===v.data.s[1]&&cur===m){sc.say('Same metal as the solution. Pick a different strip.');L.snd.no();return}
   seen.add(m+v.data.s[1]);
   if(RK.indexOf(m)<RK.indexOf(cur)){await sc.sleep(500);v.data.cur=m;v.setColor(ION[m],1800);v.sediment(MET[cur],.9);v.cloud(MET[cur],.25);if(cur==='Ag'||m==='Mg')v.bubbles(1500,m==='Mg'?30:8,'#ffffff',1);L.snd.ok();
    sc.say('✅ '+(OUT[m+'|'+cur]||`${cur} is pushed out of the solution by ${m}.`),'ok')}
   else{await sc.sleep(700);L.snd.no();sc.say(`❌ No reaction. ${m} is less reactive than ${cur}.`)}
   await sc.sleep(500);if(seen.size>=6){api.award('did');api.ready()}}}));
 sc.say('Drag a metal strip into a beaker. A more reactive metal pushes the other one out.');
 api.ctrl.innerHTML=`<div class="row"><button id="rs">↺ Fresh solutions</button></div><p style="font-size:13px;margin:6px 0 0">Reactivity: Mg > Zn > Fe > Cu > Ag. Try 6 different pairs to unlock the next step.</p>`;
 api.ctrl.querySelector('#rs').onclick=reset};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc=L.scene(stage,{alt:'Four glass beakers of metal salt solutions on a bench and five metal strips in a rack. Drag a strip into a beaker.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 sc.auto=async(ti,vi,cap)=>{if(cap)sc.say(cap);await sc.put(ti,vi)};
 const RK=['Mg','Zn','Fe','Cu','Ag'];
 const SOL=[['CuSO₄','Cu'],['FeSO₄','Fe'],['ZnSO₄','Zn'],['AgNO₃','Ag']];
 const OUT={'Fe|Cu':'Copper coats the iron. Blue fades to pale green: FeSO₄ forms.','Zn|Cu':'Copper coats the zinc. Blue fades to colourless.','Mg|Cu':'Fast reaction: copper forms and the blue goes.','Cu|Ag':'Silver crystals grow on the copper. The solution turns blue.'};
 const seen=new Set();
 api.ctrl.innerHTML='<div class="row"><button id="rs">↺ Fresh solutions</button></div><p style="font-size:13px;margin:6px 0 0">Reactivity: Mg > Zn > Fe > Cu > Ag. Drag a strip into a beaker, or tap a strip then a beaker. Try 6 different pairs to unlock the next step.</p>';
 sc.say('Loading the 3D lab bench…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 20%,#ffffff 0%,#eef3f8 55%,#d5dfe9 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();pivot.rotation.x=.5;
  const MC={Mg:0xd9dcdf,Zn:0xa9b2b9,Fe:0x6d7277,Cu:0xb87333,Ag:0xe3e6ea};
  const metalMat=c=>new T.MeshStandardMaterial({color:c,metalness:.85,roughness:.38});
  const ION={Mg:[0xeef6fb,.28],Zn:[0xeef6fb,.28],Fe:[0xbfe0b0,.55],Cu:[0x3aa6e8,.75],Ag:[0xeef6fb,.28]};
  const DEP={Cu:0xb4663a,Fe:0x5b5f63,Zn:0x8c959c,Ag:0xdfe3e8,Mg:0xd2d5d8};
  /* bench */
  const wood=new T.MeshStandardMaterial({color:0x9a7a55,roughness:.85});
  const bench=new T.Mesh(new T.BoxGeometry(P?6.4:11.6,.35,5),wood);bench.position.set(0,-.55,.6);pivot.add(bench);
  const top=new T.Mesh(new T.BoxGeometry(P?6.2:11.4,.04,4.8),new T.MeshStandardMaterial({color:0xe9edf0,roughness:.5}));top.position.set(0,-.35,.6);pivot.add(top);
  const BY=-.33;
  const BP=P?[V(-2.4,BY,.1),V(-.8,BY,.1),V(.8,BY,.1),V(2.4,BY,.1)]:[V(-3.9,BY,.1),V(-1.3,BY,.1),V(1.3,BY,.1),V(3.9,BY,.1)];
  const BR=P?.62:.95,BH=P?1.6:2.1,BS=P?1:1;
  const beakers=BP.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);
   const glass=new T.Mesh(new T.CylinderGeometry(BR,BR*.96,BH,36,1,true),w.glass(0xdff1fb,.22,{side:T.DoubleSide}));glass.position.y=BH/2;glass.renderOrder=3;g.add(glass);
   const base=new T.Mesh(new T.CylinderGeometry(BR*.96,BR*.96,.06,36),w.glass(0xdff1fb,.4));base.position.y=.03;g.add(base);
   const rim=new T.Mesh(new T.TorusGeometry(BR,.03,8,40),w.glass(0xeaf7ff,.5));rim.rotation.x=Math.PI/2;rim.position.y=BH;g.add(rim);
   const LH=BH*.58,lm=new T.MeshPhysicalMaterial({color:ION[SOL[i][1]][0],transparent:true,opacity:ION[SOL[i][1]][1],roughness:.08,depthWrite:false,clearcoat:.6});
   const liq=new T.Mesh(new T.CylinderGeometry(BR*.9,BR*.88,LH,32),lm);liq.position.y=.07+LH/2;liq.renderOrder=2;g.add(liq);
   const sed=new T.Mesh(new T.CylinderGeometry(BR*.8,BR*.8,.05,24),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}));sed.position.y=.09;sed.scale.set(.001,1,.001);g.add(sed);
   const topY=.07+LH;
   return{g,lm,liq,sed,cur:SOL[i][1],topY,i}});
  /* labels */
  const lab=(txt,col)=>{const e=document.createElement('div');e.textContent=txt;e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid '+col+';border-radius:999px;padding:2px 10px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap';w.wrap.appendChild(e);return e};
  const bl=beakers.map((b,i)=>lab(SOL[i][0],'#9cc7e6'));
  /* strips in a rack */
  const rackY=BY;const SX=P?[-2.4,-1.2,0,1.2,2.4]:[-3.4,-1.7,0,1.7,3.4],SZ=P?2.5:2.6,SS=P?.9:1;
  const rack=new T.Mesh(new T.BoxGeometry(P?5.6:8.6,.25,.7),wood);rack.position.set(0,rackY+.125,SZ);pivot.add(rack);
  const strips=RK.map((m,i)=>{const g=G();w.scene.add(g);const body=new T.Mesh(new T.BoxGeometry(.24,1.4,.05),metalMat(MC[m]));g.add(body);
   const coat=new T.Mesh(new T.BoxGeometry(.3,1.0,.1),new T.MeshStandardMaterial({color:0xb4663a,roughness:.9}));coat.position.y=-.35;coat.visible=false;g.add(coat);
   const hit=new T.Mesh(new T.BoxGeometry(.9,1.6,.6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.userData.si=i;g.add(hit);
   g.scale.setScalar(SS);const rest=w.local(V(SX[i],rackY+.25+.7*SS,SZ));g.position.copy(rest);return{g,body,coat,hit,rest,i}});
  w.draggables=strips.map(s=>s.hit);
  const sl=RK.map((m,i)=>lab(m,'#'+MC[m].toString(16).padStart(6,'0')));
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?16:13.5,FY=-.2,FULL=()=>w.focus(V(0,FY,P?.5:1),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,P?.5:1),FD,true);
  let busy=false,drag=null,hov=-1,sel=-1,last=null;
  const bScreen=i=>w.toScreen(w.local(V(BP[i].x,BP[i].y+BH,BP[i].z)));
  w.loops.push((dt,t)=>{beakers.forEach((b,i)=>{b.g.scale.setScalar(hov===i?1.04:1);const q=bScreen(i);bl[i].style.left=q.x+'px';bl[i].style.top=(q.y-(P?20:26))+'px'});
   strips.forEach((s,i)=>{const q=w.toScreen(w.local(V(SX[i],rackY+.25,SZ)));sl[i].style.left=q.x+'px';sl[i].style.top=(q.y+(P?20:24))+'px';sl[i].style.opacity=sel===i?1:.95;sl[i].style.transform='translate(-50%,-50%) scale('+(sel===i?1.2:1)+')'});
   if(sel>=0&&!drag&&!busy){const s=strips[sel];s.g.position.y=s.rest.y+.12+.05*Math.sin(t*5)}});
  const back=async s=>{const a=s.g.position.clone();await w.tween(k=>s.g.position.lerpVectors(a,s.rest,k),450)};
  const near=()=>{if(!drag)return{bi:-1,bd:1e9};const sp=w.toScreen(drag.g.position);let bi=-1,bd=1e9;for(let i=0;i<4;i++){const q=bScreen(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}return{bi,bd}};
  const TH=()=>Math.max(80,Math.min(w.W,w.H)*.3);
  real=async(si,bi)=>{
   if(busy)return;const s=strips[si],b=beakers[bi],m=RK[si],cur=b.cur;busy=true;sel=-1;
   if(m===cur){L.snd.no&&L.snd.no();sc.say('Same metal as the solution. Pick a different strip.');await back(s);busy=false;return}
   seen.add(m+SOL[bi][1]);
   const bw=w.local(V(BP[bi].x,BP[bi].y+b.topY+1.05*SS,BP[bi].z)),a=s.g.position.clone();
   await w.tween(k=>s.g.position.lerpVectors(a,bw,k),500);
   const bw2=w.local(V(BP[bi].x,BP[bi].y+b.topY+.15*SS,BP[bi].z));await w.tween(k=>s.g.position.lerpVectors(bw,bw2,k),600);
   const surf=w.local(V(BP[bi].x,BP[bi].y+b.topY,BP[bi].z));w.burst(surf,0xffffff,6,{s:.03,v:.4,up:.4,g:-.3,life:.7});
   await w.wait(500);
   if(RK.indexOf(m)<RK.indexOf(cur)){
    L.snd.ok&&L.snd.ok();s.coat.material.color.setHex(DEP[cur]);s.coat.visible=true;s.coat.scale.set(.2,.2,.2);
    const c0=b.lm.color.clone(),c1=new T.Color(ION[m][0]),o0=b.lm.opacity,o1=ION[m][1];b.sed.material.color.setHex(DEP[cur]);const sz0=b.sed.scale.x;
    if(m==='Mg')for(let i=0;i<6;i++)setTimeout(()=>w.burst(w.local(V(BP[bi].x,BP[bi].y+.5,BP[bi].z)),0xffffff,5,{s:.03,v:.5,up:1.2,g:-.1,life:1.3}),i*250);
    await w.tween(k=>{b.lm.color.copy(c0).lerp(c1,k);b.lm.opacity=o0+(o1-o0)*k;s.coat.scale.set(.2+.8*k,.2+.8*k,.2+.8*k);b.sed.scale.set(sz0+(1-sz0)*.7*k+.001,1,sz0+(1-sz0)*.7*k+.001)},1800);
    b.cur=m;sc.say('✅ '+(OUT[m+'|'+cur]||(cur+' is pushed out of the solution by '+m+'.')),'ok');await w.wait(1500);
   }else{await w.wait(500);L.snd.no&&L.snd.no();sc.say('❌ No reaction. '+m+' is less reactive than '+cur+'. The strip stays clean.')}
   const up=w.local(V(BP[bi].x,BP[bi].y+b.topY+1.05*SS,BP[bi].z));await w.tween(k=>s.g.position.lerpVectors(bw2,up,k),500);await back(s);s.coat.visible=false;
   busy=false;if(seen.size>=6){api.award('did');api.ready()}};
  const reset=()=>{if(busy)return;beakers.forEach((b,i)=>{b.cur=SOL[i][1];b.lm.color.setHex(ION[b.cur][0]);b.lm.opacity=ION[b.cur][1];b.sed.scale.set(.001,1,.001)});sc.say('Fresh solutions. Drag a metal strip into a beaker.')};
  api.ctrl.querySelector('#rs').onclick=reset;
  w.onGrab=(hit)=>{if(busy)return false;let o=hit.object;const si=o.userData.si;if(si==null)return false;if(sel>=0&&sel!==si)strips[sel].g.position.copy(strips[sel].rest);drag=strips[si];drag.si=si;sel=-1;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{if(!drag)return;const p=w.planeHit(ray,drag.g.position);if(p)drag.g.position.copy(p);const r=near();hov=r.bd<TH()?r.bi:-1};
  w.onDrop=async()=>{if(!drag)return;const s=drag,r=near();drag=null;hov=-1;last={bi:r.bi,bd:r.bd,th:TH()};if(r.bd>TH()){await back(s);return}await sc.put(s.si,r.bi)};
  /* tap a strip then a beaker (for small phones) */
  stage.addEventListener('click',e=>{});
  bl.forEach((e,i)=>{e.style.pointerEvents='auto';e.style.cursor='pointer';e.addEventListener('click',()=>{if(sel>=0&&!busy)sc.put(sel,i)})});
  sl.forEach((e,i)=>{e.style.pointerEvents='auto';e.style.cursor='pointer';e.addEventListener('click',()=>{if(busy)return;if(sel>=0&&sel!==i)strips[sel].g.position.copy(strips[sel].rest);sel=sel===i?-1:i;if(sel<0)strips[i].g.position.copy(strips[i].rest);else sc.say('Tap a beaker to dip '+RK[i]+' in it.')})});
  w.ballScreen=si=>w.toScreen(strips[si].g.position);w.anchor=i=>bScreen(i);w.dbg=()=>({busy,seen:seen.size,last,cur:beakers.map(b=>b.cur)});w.pick=near;
  if(api.challenge){const pairs=[[1,1,'y'],[3,2,'n'],[0,0,'y'],[4,1,'n']];let pi=0;
   api.ctrl.innerHTML='<div class="row" style="display:none"><button id="rs"></button></div><div id="cq" style="font-weight:800;margin-bottom:6px"></div><p style="font-size:13px;margin:6px 0 0">Reactivity: Mg > Zn > Fe > Cu > Ag. Think first, then drag the strip to your prediction.</p>';
   const pad=(t,col,x)=>{const d=document.createElement('div');d.textContent=t;d.style.cssText='position:absolute;bottom:10px;'+x+':8px;width:'+(P?'42%':'38%')+';height:'+(P?54:64)+'px;border:3px dashed '+col+';border-radius:14px;background:#fffd;display:grid;place-items:center;font:800 '+(P?13:16)+'px system-ui;color:#2b2350;z-index:5;pointer-events:none';w.wrap.appendChild(d);return d};
   const padY=pad('✅ Reaction','#2fae6e','left'),padN=pad('🚫 No reaction','#d9534f','right');
   const qs=()=>{const [si,bi]=pairs[pi];api.ctrl.querySelector('#cq').innerHTML='Pair '+(pi+1)+' of 4: <b>'+RK[si]+'</b> strip in <b>'+SOL[bi][0]+'</b>. Will it react?';sel=si;bl.forEach((e,i)=>e.style.outline=i===bi?'4px solid #ff4d9d':'');sc.say('Predict: will '+RK[si]+' react with '+SOL[bi][0]+'? Drag the '+RK[si]+' strip to a pad.')};
   const og=w.onGrab;w.onGrab=(hit)=>{if(busy||pi>=4)return false;const si=hit.object.userData.si;if(si!==pairs[pi][0]){sc.say('Use the '+RK[pairs[pi][0]]+' strip for this pair.');return false}return og(hit)};
   w.onDrop=async()=>{if(!drag)return;const s=drag;drag=null;hov=-1;const sp=w.toScreen(s.g.position),r=w.wrap.getBoundingClientRect(),inR=d=>{const q=d.getBoundingClientRect();return sp.x+r.left>=q.left&&sp.x+r.left<=q.right&&sp.y+r.top>=q.top&&sp.y+r.top<=q.bottom};
    const ans=inR(padY)?'y':inR(padN)?'n':null;if(!ans){await back(s);return}
    const [ps,pb,pa]=pairs[pi];if(ans!==pa){L.snd.no&&L.snd.no();api.nope&&api.nope('Not quite. Is '+RK[ps]+' above the metal in '+SOL[pb][0]+' in the series?');sc.say('❌ Think again: is '+RK[ps]+' above the metal in '+SOL[pb][0]+'?');await back(s);return}
    await real(ps,pb);pi++;if(pi>=4){bl.forEach(e=>e.style.outline='');sc.say('✅ All four predictions correct!','ok');api.solved&&api.solved()}else qs()};
   w.dbgC=()=>({pi,pads:[padY.getBoundingClientRect().toJSON(),padN.getBoundingClientRect().toJSON()]});qs()}
  stage._w3=w;sc.say('Drag a metal strip into a beaker. A more reactive metal pushes the other one out.');ready()}
};
QLab.register({
id:'c10_displace',code:'10-C3',title:'Metal showdown: displacement reactions',grade:10,subject:'Chemistry',emoji:'🥊',
hook:{title:'Put an iron nail in blue copper sulphate. It turns red-brown. Where did the copper come from?',text:'A more reactive metal can push a less reactive one out of its salt solution. Test the pairs.'},
prior:'You know that some metals are more reactive than others.',
guess:{q:'An iron nail is dipped in blue copper sulphate solution. After a while…',options:['Nothing happens','The nail gets a red-brown copper coating','The solution turns red','The nail dissolves completely'],answer:1,hint:'Iron is more reactive than copper.',after:'Try other pairs.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[2,0,'Iron goes into blue copper sulphate. Copper coats the iron.'],[4,2,'Silver in zinc sulphate: nothing. Silver is less reactive.'],[0,1,'Magnesium pushes iron out of iron sulphate.']],
why:['A more reactive metal <b>displaces</b> a less reactive metal from its salt solution: Fe + CuSO₄ → FeSO₄ + Cu.','If the metal strip is less reactive than the metal in the solution, <b>nothing happens</b>.','From your tests: Mg > Zn > Fe > Cu > Ag. This is part of the <span class="word">reactivity series</span>.','Displacement reactions are used to extract and recover metals.'],
check:[{q:'Will copper displace iron from FeSO₄?',options:['Yes','No, copper is less reactive','Only when hot','Only in acid'],answer:1,why:'Copper is below iron.',hint:'Series: Mg, Zn, Fe, Cu, Ag.'},
 {q:'Iron nail in CuSO₄ becomes coated with…',options:['Zinc','Copper','Silver','Rust only'],answer:1,why:'Iron displaces copper.',hint:'Red-brown.'},
 {q:'Which metal displaces all the others in your list?',options:['Ag','Cu','Fe','Mg'],answer:3,why:'Magnesium is the most reactive.',hint:'Top of the series.'}],
challenge:{text:'Predict: will each pair <b>react or not</b>?',win:'You can predict displacement from the reactivity series.'},
real:['Copper is recovered from waste solutions using scrap iron.','Zinc galvanising protects iron because zinc is more reactive.','Thermit welding uses aluminium to displace iron.'],
words:{Displacement:'A more reactive element replaces a less reactive one in a compound.','Reactivity series':'Metals ranked by reactivity.',Salt:'Compound of metal and non-metal parts.',Solution:'Mixture of solute in solvent.'}
});

})();
