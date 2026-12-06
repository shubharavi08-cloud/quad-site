(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A flask with a solid and acid, a delivery tube bubbling gas into limewater'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const S={'Baking soda (NaHCO₃)':1,'Washing soda (Na₂CO₃)':1,'Chalk (CaCO₃)':1,'Marble chips':1,'Common salt (NaCl)':0,'Sand':0};
 let s=chal?'Marble chips':null,acid=false,busy=false;const log=new Set();
 const fx=P?120:250,lx=P?320:520,ty=P?330:300;
 const gT=E('g',{},sc.gMain);
 const fl=sc.vessel({x:fx,y:ty,type:'flask',w:130,h:150,level:0,color:'#e8f3fb',label:'Flask'});
 const lw=sc.vessel({x:lx,y:ty,type:'tube',w:44,h:150,level:.6,color:'#dff0fb',label:'Limewater'});
 function draw(){gT.innerHTML='';const top=ty-150,cx=fx;E('path',{d:`M${cx} ${top-4} V${top-34} H${lx} V${ty-70}`,fill:'none',stroke:'#5a6a85','stroke-width':4,'stroke-linecap':'round'},gT);
  if(s){const e=E('text',{x:fx,y:ty+22,'text-anchor':'middle',class:'lkhint','font-size':P?10:12,'font-weight':800},gT);e.textContent=s.split(' (')[0]}
  const st=E('text',{x:W/2,y:P?104:100,'text-anchor':'middle',class:'lkhint','font-size':P?13:16,'font-weight':900,fill:'#2b2350'},gT);st.textContent=chal?'A gas bubbles through limewater':(s?(acid?(S[s]?'Fizz! Gas passes into the limewater':'No gas. Limewater stays clear'):'Now add dilute acid'):'Pick a solid first')}
 sc.solid=k=>{if(busy||chal)return;s=k;acid=false;fl.setLevel(.12);fl.setColor('#f4f1e8');lw.setLevel(.6);lw.setColor('#dff0fb');draw();if(q('#so'))q('#so').querySelectorAll('button').forEach(x=>x.className=x.dataset.k===k?'pri':'');q('#rs').textContent=''};
 sc.acid=async()=>{if(busy)return;if(!s){sc.say('Pick a solid first.','warn');return}busy=true;acid=true;fl.setLevel(.45);fl.setColor('#d9f0ff');L.snd.pop&&L.snd.pop();draw();
  if(S[s]){fl.bubbles&&fl.bubbles(1400,10,'#fff');L.snd.fizz&&L.snd.fizz();await sc.sleep(900);lw.bubbles&&lw.bubbles(1500,8,'#fff');await sc.sleep(900);lw.setColor('#e9e4d8');q('#rs').textContent='Limewater turns milky: the gas is carbon dioxide.';sc.say('Limewater turned milky: CO₂!','ok')}
  else{await sc.sleep(500);q('#rs').textContent='Nothing happens. No gas, limewater stays clear.';sc.say('No gas from this one.')}
  log.add(s);if(!chal){const t=q('#tl');if(t)t.textContent=log.size;if(log.size>=4&&[...log].some(k=>!S[k])){api.award('did');api.ready()}}busy=false};
 sc.tool({x:P?60:W-190,y:P?492:384,label:'Acid dropper',ly:30,scale:.9,draw:g=>{E('rect',{x:-6,y:-24,width:12,height:30,rx:5,fill:'#d9f0ff',stroke:'#2b2350','stroke-width':2},g);E('rect',{x:-9,y:-34,width:18,height:12,rx:6,fill:'#e5484d'},g);E('path',{d:'M0 6 V14',stroke:'#2b2350','stroke-width':2},g)},use:()=>sc.acid()});
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>Drag the acid dropper onto the flask.</b> The gas turned limewater milky. It is…</p><div class="row" id="gs"><button data-a="H">Hydrogen</button><button data-a="O">Oxygen</button><button data-a="C">Carbon dioxide</button></div><p id="rs" style="font-weight:800;margin:4px 0"></p>`:`<p style="margin:0 0 4px;font-size:14px"><b>Pick a solid</b>, then <b>drag the acid dropper onto the flask</b>.</p><div class="row" id="so" style="flex-wrap:wrap">${Object.keys(S).map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div><p id="rs" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Test 4 solids, including one that gives no gas, to unlock the next step. Tested: <span id="tl">0</span></p>`;
 function q(x){return api.ctrl.querySelector(x)}
 if(chal)q('#gs').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='C'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Limewater turning milky is the standard test for carbon dioxide.')}});
 else q('#so').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.solid(b.dataset.k));
 draw();sc.say(chal?'Drop acid on the chips and watch.':'Pick a solid. Then add acid.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D flask with a solid and acid, a delivery tube bubbling gas into limewater.'});
 const P=sc.portrait;
 const S={'Baking soda (NaHCO₃)':1,'Washing soda (Na₂CO₃)':1,'Chalk (CaCO₃)':1,'Marble chips':1,'Common salt (NaCl)':0,'Sand':0};
 let s=chal?'Marble chips':null,acid=false,busy=false;const log=new Set();
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q0=fn=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[fn])await real[fn](...a)}).catch(()=>{});return chain};
 sc.solid=q0('solid');sc.acid=q0('acid');
 const q=x=>api.ctrl.querySelector(x);
 api.ctrl.innerHTML=chal?`<p style="margin:0 0 6px;font-size:14px"><b>Drag the acid dropper onto the flask.</b> The gas turned limewater milky. It is…</p><div class="row" id="gs"><button data-a="H">Hydrogen</button><button data-a="O">Oxygen</button><button data-a="C">Carbon dioxide</button></div><p id="rs" style="font-weight:800;margin:4px 0"></p>`:`<p style="margin:0 0 4px;font-size:14px"><b>Pick a solid</b>, then <b>drag the acid dropper onto the flask</b>.</p><div class="row" id="so" style="flex-wrap:wrap">${Object.keys(S).map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div><p id="rs" style="font-weight:800;margin:4px 0"></p><p class="lockhint" style="margin:0;text-align:left">Try at least four solids, including one that does not fizz.</p>`;
 if(chal)q('#gs').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='C'){L.snd.ok&&L.snd.ok();api.solved()}else{L.snd.no&&L.snd.no();api.nope('Limewater turning milky is the standard test for carbon dioxide.')}});
 else q('#so').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.solid(b.dataset.k));
 sc.say('Loading the 3D flask…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z);pivot.rotation.y=-.3;pivot.rotation.x=.12;
  const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r===undefined?.6:r,metalness:m||0});
  const GL=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.08,depthWrite:false});
  const add=(geo,mat,x,y,z,par)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);(par||pivot).add(o);return o};
  const SX=P?.62:1,FX=-3.1*SX,TX=2.9*SX;
  add(new T.BoxGeometry(14*SX,.3,5),M(0xcfd6e6,.6),0,-.15,0);
  // flask
  const FH=2.6,R0=1.45,R1=.36;const flask=new T.Group();flask.position.set(FX,0,0);pivot.add(flask);
  add(new T.CylinderGeometry(R1,R0,FH,36,1,true),GL(0xe6f1f6,.25),0,FH/2,0,flask);add(new T.CylinderGeometry(R1,R1,.9,24,1,true),GL(0xe6f1f6,.25),0,FH+.45,0,flask);
  add(new T.CylinderGeometry(R0,R0,.05,36),GL(0xe6f1f6,.35),0,.03,0,flask);
  add(new T.CylinderGeometry(.42,.34,.45,20),M(0xd8742c,.7),0,FH+.95,0,flask);
  let liq=null,lvl=0;const rAt=y=>R0-(R0-R1)*y/FH;
  function setLevel(l,col){lvl=l;if(liq){flask.remove(liq);liq.geometry.dispose();liq=null}if(l<=0)return;const hh=l*FH*.62;liq=add(new T.CylinderGeometry(rAt(hh)-.03,R0-.03,hh,32),GL(col||0xd9f0ff,.8),0,hh/2+.04,0,flask)}
  // solid pile
  const pile=new T.Group();flask.add(pile);
  function setSolid(k){while(pile.children.length){const o=pile.children.pop();o.geometry&&o.geometry.dispose()}if(!k)return;const n=k.split(' (')[0];
   if(/Baking|Washing/.test(n)){for(let i=0;i<16;i++){const a=i*2.4,r=(i%5)*.2;add(new T.SphereGeometry(.2,12,8),M(0xf4f4ef,.95),Math.cos(a)*r,.12+(i%3)*.04,Math.sin(a)*r,pile).scale.y=.6}}
   else if(/Chalk/.test(n)){for(let i=0;i<9;i++){const b=add(new T.BoxGeometry(.28,.2,.22),M(0xf2f1ea,.95),Math.cos(i*2.4)*(i%4)*.22,.14+(i>5?.18:0),Math.sin(i*2.4)*(i%3)*.2,pile);b.rotation.set(i*.4,i*.7,i*.3)}}
   else if(/Marble/.test(n)){for(let i=0;i<10;i++){const b=add(new T.BoxGeometry(.3,.22,.26),M(i%3?0xd9dad8:0xa9aaa8,.7),Math.cos(i*2.4)*(i%4)*.22,.14+(i>6?.2:0),Math.sin(i*2.4)*(i%3)*.2,pile);b.rotation.set(i*.5,i*.9,i*.2)}}
   else if(/Common salt/.test(n)){for(let i=0;i<26;i++){const a=i*2.4,r=(i%6)*.15;const b=add(new T.BoxGeometry(.09,.09,.09),M(0xf7f7f4,.5),Math.cos(a)*r,.07+(i%3)*.06,Math.sin(a)*r,pile);b.rotation.set(i,i*2,i*3)}}
   else{for(let i=0;i<30;i++){const a=i*2.4,r=(i%7)*.14;add(new T.SphereGeometry(.09,8,6),M(i%2?0xd7b66e:0xc6a35c,.95),Math.cos(a)*r,.07+(i%3)*.05,Math.sin(a)*r,pile)}}}
  // tube
  const tc=new T.CatmullRomCurve3([V(FX,FH+1.2,0),V(FX,FH+1.9,0),V(FX+.5*SX,FH+2.1,0),V(TX-.5*SX,FH+2.1,0),V(TX,FH+1.9,0),V(TX,2.0,0)]);
  add(new T.TubeGeometry(tc,50,.07,8,false),GL(0xb8c4d0,.8),0,0,0);
  const TH=3.4,TR=.6,tube=new T.Group();tube.position.set(TX,0,0);pivot.add(tube);
  add(new T.CylinderGeometry(TR,TR,TH,28,1,true),GL(0xe6f1f6,.25),0,TH/2,0,tube);add(new T.CylinderGeometry(TR,TR,.05,28),GL(0xe6f1f6,.35),0,.03,0,tube);
  const lime=add(new T.CylinderGeometry(TR-.03,TR-.03,1,28),GL(0xdff0fb,.45),0,0,0,tube);const setLime=l=>{lime.scale.y=l*TH*.75;lime.position.y=l*TH*.75/2+.04};setLime(.6);
  const limeCol=new T.Color(0xdff0fb),milk=new T.Color(0xeeeadc);let milky=0;
  // bubbles
  const bubs=[];const bm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8,depthWrite:false});for(let i=0;i<24;i++){const b=add(new T.SphereGeometry(.07,8,6),bm.clone(),0,-9,0);b.userData={on:false};bubs.push(b)}
  let emitF=0,emitT=0,bi=0;const spawn=(inFlask)=>{const b=bubs[bi++%bubs.length];b.userData={on:true,fl:inFlask,t:0,x:(Math.random()-.5)*.6,z:(Math.random()-.5)*.4,sp:.8+Math.random()*.6};};
  // dropper
  const dr=new T.Group();pivot.add(dr);const HOME=P?V(2.0,1.4,1.2):V(6.0,1.5,1.0);dr.position.copy(HOME);
  const body=add(new T.CylinderGeometry(.14,.1,1.2,14),GL(0xd9f0ff,.6),0,0,0,dr);const bulb=add(new T.SphereGeometry(.2,14,10),M(0xe5484d,.5),0,.75,0,dr);add(new T.ConeGeometry(.1,.2,10),M(0xbdbdbd,.5),0,-.65,0,dr).rotation.z=Math.PI;
  dr.rotation.z=.0;const ht=add(new T.SphereGeometry(.9,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,0,0,dr);ht.userData={k:'dr'};
  const lbl=document.createElement('div');lbl.style.cssText='position:absolute;transform:translate(-50%,-50%);font:800 12px "OSH Fredoka",system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5';lbl.textContent='Acid dropper';w.wrap.appendChild(lbl);
  const l2=document.createElement('div');l2.style.cssText=lbl.style.cssText;w.wrap.appendChild(l2);const l3=document.createElement('div');l3.style.cssText=lbl.style.cssText;l3.textContent='Limewater';w.wrap.appendChild(l3);
  const pill=document.createElement('div');pill.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis';w.wrap.appendChild(pill);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FC=V(P?.4:1.2,2.4,0),FD=P?22:18,FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  function txt(){pill.textContent=chal?'A gas bubbles through limewater':(s?(acid?(S[s]?'Fizz! Gas passes into the limewater':'No gas. Limewater stays clear'):'Now add dilute acid'):'Pick a solid first');l2.textContent=s?s.split(' (')[0]:'Flask'}
  let clock=0;
  w.loops.push((dt)=>{clock+=dt;limeCol.set(0xdff0fb);limeCol.lerp(milk,milky);lime.material.color.copy(limeCol);lime.material.opacity=.45+.4*milky;
   if(emitF>0){emitF-=dt;if(Math.random()<dt*14)spawn(true)}if(emitT>0){emitT-=dt;if(Math.random()<dt*10)spawn(false)}
   bubs.forEach(b=>{const u=b.userData;if(!u.on)return;u.t+=dt*u.sp;if(u.fl){const h0=.15,h1=Math.max(.5,lvl*FH*.62);b.position.set(FX+u.x,h0+u.t*(h1-h0)*1.1,u.z);if(u.t>=.95)u.on=false}else{const h1=lime.scale.y;b.position.set(TX+u.x*.5,.2+u.t*h1,u.z*.5);if(u.t>=.95)u.on=false}b.material.opacity=.8*(1-u.t*.6);if(!u.on)b.position.y=-9});
   const S1=(v,el,dx,dy)=>{const sp=w.toScreen(w.local(v));el.style.left=(sp.x+(dx||0))+'px';el.style.top=(sp.y+(dy||0))+'px'};
   S1(dr.position.clone().add(V(0,-1,0)),lbl);S1(V(FX,-.4,1.4),l2);S1(V(TX,-.4,1.0),l3)});
  w.draggables=[ht];let gr=false,moved=false;
  w.onGrab=()=>{if(busy)return false;gr=true;moved=false;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{if(!gr)return;moved=true;const pt=w.planeHit(ray,pivot.localToWorld(V(0,2,0)));if(!pt)return;const lp=pivot.worldToLocal(pt.clone());dr.position.set(lp.x,lp.y,.6)};
  w.onDrop=()=>{if(!gr)return;gr=false;const x=dr.position.x,y=dr.position.y;if(!moved){real.acid();return}if(Math.abs(x-FX)<2.2*Math.max(SX,.8)&&y>.5&&y<5.5)real.acid();else dr.position.copy(HOME)};
  const hold=()=>V(FX,FH+2.2,.0);
  w.ballScreen=()=>w.toScreen(w.local(dr.position));w.anchor=()=>w.toScreen(w.local(V(FX,3.4,0)));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({s,acid,busy,milky:+milky.toFixed(2),log:[...log],lvl:+lvl.toFixed(2)});
  const msg=t=>{const r=q('#rs');if(r)r.textContent=t};
  real={solid:async k=>{if(busy||chal)return;s=k;acid=false;setSolid(k);setLevel(0);milky=0;setLime(.6);if(q('#so'))q('#so').querySelectorAll('button').forEach(x=>x.className=x.dataset.k===k?'pri':'');msg('');txt()},
   acid:async()=>{if(busy)return;if(!s){sc.say('Pick a solid first.','warn');dr.position.copy(HOME);return}busy=true;acid=true;
    const a=dr.position.clone(),b=hold();for(let i=1;i<=6;i++){dr.position.lerpVectors(a,b,i/6);await origSleep(50)}
    setLevel(.45,0xa9d8f2);L.snd.pop&&L.snd.pop();txt();
    if(S[s]){emitF=2.4;L.snd.fizz&&L.snd.fizz();await origSleep(900);emitT=2.2;await origSleep(900);for(let i=1;i<=10;i++){milky=i/10;await origSleep(80)}msg('Limewater turns milky: the gas is carbon dioxide.');sc.say('Limewater turned milky: CO₂!','ok')}
    else{await origSleep(500);msg('Nothing happens. No gas, limewater stays clear.');sc.say('No gas from this one.')}
    log.add(s);if(!chal){if(log.size>=4&&[...log].some(k=>!S[k])){api.award('did');api.ready()}}
    const c=dr.position.clone();for(let i=1;i<=6;i++){dr.position.lerpVectors(c,HOME,i/6);await origSleep(50)}busy=false}};
  stage._w3=w;if(chal){setSolid(s);setLevel(0)}txt();sc.say(chal?'Drop acid on the chips and watch.':'Pick a solid. Then add acid.');ready()}
};

QLab.register({
id:'c10_gas',code:'10-C2',title:'The baking soda test: which gas fizzes out?',grade:10,subject:'Chemistry',emoji:'🫧',
hook:{title:'Baking soda fizzes in vinegar. What is the gas?',text:'Pass the gas through limewater. If limewater turns milky, you know which gas it is.'},
prior:'Know that baking soda fizzes in vinegar.',
guess:{q:'Limewater turns milky when you pass this gas through it:',options:['Hydrogen','Oxygen','Carbon dioxide','Nitrogen'],answer:2,hint:'It is the test for the gas you breathe out.',after:'Test some solids with acid.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.solid('Chalk (CaCO₃)'),'Chalk in the flask.',700],[S=>S.acid(),'Acid makes it fizz. The gas turns limewater milky: carbon dioxide.',1200],[S=>S.solid('Sand'),'Now sand.',700],[S=>S.acid(),'No fizz and limewater stays clear.',1200]],
why:['<b>Carbonates and hydrogencarbonates</b> react with acids to give <b>carbon dioxide</b>, a salt and water. Example: NaHCO₃ + HCl → NaCl + H₂O + CO₂.','Carbon dioxide turns <span class="word">limewater</span> (calcium hydroxide solution) <b>milky</b> because insoluble calcium carbonate forms.','Salt (NaCl) and sand contain no carbonate, so they give no gas.','So the limewater test, after adding acid, identifies a carbonate.'],
check:[{q:'Which gas turns limewater milky?',options:['O₂','H₂','CO₂','N₂'],answer:2,why:'CO₂ forms insoluble calcium carbonate.',hint:'You made it fizz out of baking soda.'},
 {q:'Which solid gives no gas with acid?',options:['Chalk','Baking soda','Salt','Washing soda'],answer:2,why:'Salt has no carbonate.',hint:'Not a carbonate.'},
 {q:'Baking soda + HCl gives…',options:['Salt, water and CO₂','Only salt','Only water','Hydrogen'],answer:0,why:'NaHCO₃ + HCl → NaCl + H₂O + CO₂.',hint:'Fizz.'}],
challenge:{text:'The gas from baking soda and acid turned limewater milky. <b>Name the gas.</b>',win:'Carbon dioxide.'},
real:['Baking soda makes cakes rise by releasing CO₂ in the heat.','Antacids neutralise acid and give off CO₂, so you burp.','Marble and limestone buildings are damaged by acid rain.'],
words:{Limewater:'Calcium hydroxide solution, used to test for CO₂.',Carbonate:'A salt containing CO₃.',Fizzing:'Bubbles of gas being released.','Test for CO₂':'Turns limewater milky.'}
});
})();
