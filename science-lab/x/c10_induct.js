(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A bar magnet moved through a coil joined to a galvanometer'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const cxm=P?210:300,cc=P?290:240,top=P?120:104,bot=P?330:280,MH=70;
 const gxp=P?210:590,gyp=P?440:215,gr=P?56:72;
 let my=top+10,pol=1,turns=30,defl=0,lastY=my,lastT=performance.now(),lastE=0,flags=new Set(),pkF=0,pkS=0,sawD=false,rest=false;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gS=E('g',{},sc.gMain),gMag=E('g',{style:'cursor:grab;touch-action:none'},sc.gMain),gG=E('g',{},sc.gMain);
 const S2=60,phiP=y=>-2*(y-cc)/(S2*S2)*Math.exp(-Math.pow((y-cc)/S2,2));
 function drawS(){gS.innerHTML='';const n=turns===10?4:turns===30?8:12,ch=P?130:150,y0=cc-ch/2;
  const wp=`M${cxm-46} ${y0+8} Q${cxm-80} ${y0+8} ${cxm-80} ${bot+40} ${P?'':''}L${gxp-gr} ${gyp}`;
  E('path',{d:`M${cxm-48} ${y0+ch-4} L${cxm-80} ${y0+ch-4} L${cxm-80} ${gyp} L${gxp-gr} ${gyp}`,fill:'none',stroke:'#1b2a4a','stroke-width':4},gS);
  E('path',{d:`M${cxm+48} ${y0+4} L${cxm+80} ${y0+4} L${cxm+80} ${gyp+(P?30:34)} L${gxp+(P?0:-gr*.0)} ${gyp+gr}`,fill:'none',stroke:'#1b2a4a','stroke-width':4,opacity:P?1:0},gS);
  if(!P)E('path',{d:`M${cxm+48} ${y0+4} L${cxm+80} ${y0+4} L${cxm+80} ${gyp+gr+22} L${gxp} ${gyp+gr+22} L${gxp} ${gyp+gr}`,fill:'none',stroke:'#1b2a4a','stroke-width':4},gS);
  for(let i=0;i<n;i++){const y=y0+8+i*(ch-16)/(n-1);E('ellipse',{cx:cxm,cy:y,rx:48,ry:9,fill:'none',stroke:'#c9772a','stroke-width':4},gS)}
  T(gS,cxm,y0+ch+26,turns+' turns',{'font-size':14,'font-weight':900,fill:'#8a4b10',class:''})}
 function drawMag(){gMag.innerHTML='';const g=E('g',{transform:`translate(${cxm},${my})`},gMag);
  E('rect',{x:-14,y:-MH/2,width:28,height:MH/2,fill:pol>0?'#e5534b':'#2f7fd6',stroke:'#333','stroke-width':3,rx:3},g);E('rect',{x:-14,y:0,width:28,height:MH/2,fill:pol>0?'#2f7fd6':'#e5534b',stroke:'#333','stroke-width':3,rx:3},g);
  T(g,0,-MH/4+6,pol>0?'N':'S',{'font-size':18,'font-weight':900,fill:'#fff',class:''});T(g,0,MH/4+6,pol>0?'S':'N',{'font-size':18,'font-weight':900,fill:'#fff',class:''});
  E('rect',{x:-34,y:-MH/2-12,width:68,height:MH+24,fill:'transparent'},g)}
 function drawG(){gG.innerHTML='';
  E('circle',{cx:gxp,cy:gyp,r:gr,fill:'#fff',stroke:'#1b2a4a','stroke-width':5},gG);
  for(let k=-4;k<=4;k++){const a=(k*10)*Math.PI/180;E('line',{x1:gxp+(gr-14)*Math.sin(a),y1:gyp+8-(gr-14)*Math.cos(a),x2:gxp+(gr-6)*Math.sin(a),y2:gyp+8-(gr-6)*Math.cos(a),stroke:k===0?'#e5534b':'#55688a','stroke-width':k===0?3:2},gG)}
  const a=Math.max(-45,Math.min(45,defl))*Math.PI/180;E('line',{x1:gxp,y1:gyp+8,x2:gxp+(gr-12)*Math.sin(a),y2:gyp+8-(gr-12)*Math.cos(a),stroke:'#e5534b','stroke-width':4,'stroke-linecap':'round'},gG);E('circle',{cx:gxp,cy:gyp+8,r:5,fill:'#1b2a4a'},gG);
  T(gG,gxp,gyp+gr-14,'G',{'font-size':16,'font-weight':900,class:''});T(gG,gxp,gyp+gr+(P?24:44),'Galvanometer',{'font-size':13,'font-weight':800,class:''});
  const c=api.ctrl.querySelector('#fl');if(c){const t=[['in','Magnet in: needle one way'],['out','Magnet out: other way'],['still','Magnet still: zero'],['fast','Faster: bigger swing'],['flip','Flip magnet: reverses']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${flags.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 function setPos(y,t){y=Math.max(top,Math.min(bot,y));const dt=Math.max(1,t-lastT),v=(y-lastY)/dt;
  lastE=pol*(turns/30)*phiP(y)*v*2600;lastY=y;lastT=t;my=y;drawMag();
  const e=Math.abs(lastE);if(v>0&&y<cc){const sp=Math.abs(v);if(sp>.6)pkF=Math.max(pkF,e);else if(sp>.04&&sp<.25)pkS=Math.max(pkS,e)}}
 function loop(){if(!stage.isConnected)return;const now=performance.now();const tg=now-lastT<70?lastE:0;defl+=(tg-defl)*.35;if(Math.abs(defl)<.15)defl=0;
  const d=defl;let ch=false;
  if(d>8&&pol>0&&!flags.has('in')){flags.add('in');ch=true}if(d<-8&&pol>0&&!flags.has('out')){flags.add('out');ch=true}
  if(pol<0&&d<-8&&lastY<cc&&!flags.has('flip')){flags.add('flip');ch=true}
  if(Math.abs(d)>8)sawD=true;if(sawD&&now-lastT>300&&Math.abs(d)<2&&Math.abs(lastY-cc)<70&&!flags.has('still')){flags.add('still');ch=true}
  if(pkF>0&&pkS>0&&pkF>=1.8*pkS&&!flags.has('fast')){flags.add('fast');ch=true}
  if(chal&&d>30&&!rest){rest=true;api.solved()}
  drawG();if(ch&&!chal&&flags.size>=4&&!rest){rest=true;api.award('did');api.ready();sc.say('Changing the magnet\'s field through the coil makes current. This is electromagnetic induction.','ok')}
  requestAnimationFrame(loop)}
 const dragM=gMag;dragM.addEventListener('pointerdown',ev=>{ev.preventDefault();dragM.setPointerCapture(ev.pointerId);dragM.dataset.d=1;dragM.style.cursor='grabbing'});
 dragM.addEventListener('pointermove',ev=>{if(!dragM.dataset.d)return;const p=sc.pt(ev);setPos(p.y,performance.now())});
 const up=()=>{delete dragM.dataset.d;dragM.style.cursor='grab'};dragM.addEventListener('pointerup',up);dragM.addEventListener('pointercancel',up);
 sc.swing=(y0,y1,ms)=>new Promise(res=>{const t0=performance.now();lastY=y0;lastT=t0;my=y0;(function f(){const k=Math.min(1,(performance.now()-t0)/ms);setPos(y0+(y1-y0)*k,performance.now());if(k<1)setTimeout(f,12);else res()})()});
 sc.flip=()=>{pol=-pol;L.snd.pop&&L.snd.pop();drawMag();sc.say('Magnet flipped. Now move it again.')};
 sc.turns=n=>{turns=n;drawS();sc.say(n+' turns in the coil.')};
 sc.top=top;sc.bot=bot;sc.cc=cc;
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Swing the needle right past 30°.</b> Drag the magnet in quickly. Use more turns if you need to.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag the magnet</b> in and out of the coil, slowly and quickly. Tick four things.</p>')+'<div class="row"><button id="fp">🔄 Flip magnet</button>'+[10,30,60].map(n=>`<button data-t="${n}">${n} turns</button>`).join('')+'</div>'+(chal?'':'<div id="fl"></div>');
 api.ctrl.querySelector('#fp').onclick=()=>sc.flip();api.ctrl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>sc.turns(+b.dataset.t));
 drawS();drawMag();drawG();sc.say(chal?'Fast and many turns means a big push.':'Drag the magnet down into the coil.');loop();
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D magnet moving through a coil joined to a galvanometer: needle swings.'});
 const P=sc.portrait;
 const cc=P?290:240,top=P?120:104,bot=P?330:280,MH=70;
 let my=top+10,pol=1,turns=30,defl=0,lastY=my,lastT=performance.now(),lastE=0,flags=new Set(),pkF=0,pkS=0,sawD=false,rest=false;
 const S2=60,phiP=y=>-2*(y-cc)/(S2*S2)*Math.exp(-Math.pow((y-cc)/S2,2));
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=fn=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[fn])await real[fn](...a)}).catch(()=>{});return chain};
 sc.swing=q('swing');sc.flip=q('flip');sc.turns=q('turns');sc.top=top;sc.bot=bot;sc.cc=cc;
 const qq=x=>api.ctrl.querySelector(x);
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Swing the needle right past 30°.</b> Drag the magnet in quickly. Use more turns if you need to.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag the magnet</b> in and out of the coil, slowly and quickly. Tick four things.</p>')+'<div class="row"><button id="fp">🔄 Flip magnet</button>'+[10,30,60].map(n=>`<button data-t="${n}">${n} turns</button>`).join('')+'</div>'+(chal?'':'<div id="fl"></div>');
 qq('#fp').onclick=()=>sc.flip();api.ctrl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>sc.turns(+b.dataset.t));
 function marks(){const c=qq('#fl');if(c){const t=[['in','Magnet in: needle one way'],['out','Magnet out: other way'],['still','Magnet still: zero'],['fast','Faster: bigger swing'],['flip','Flip magnet: reverses']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${flags.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 sc.say('Loading the 3D coil…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.4});
  const KK=P?.026:.03;pivot.rotation.y=-.3;pivot.rotation.x=.12;
  const CX=P?0:-2.8,GX=P?0:3.9,GY=P?-4.6:-.3;
  const coil=new T.Group();coil.position.set(CX,0,0);pivot.add(coil);
  const cEnd=V(0,0,0),cTop=V(0,0,0);let wg=null;
  const lbl=document.createElement('div');lbl.style.cssText='position:absolute;transform:translate(-50%,-50%);font:900 '+(P?13:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#8a4b10;pointer-events:none;z-index:5';w.wrap.appendChild(lbl);
  function buildCoil(){while(coil.children.length){const o=coil.children.pop();o.geometry&&o.geometry.dispose()}
   const n=turns===10?4:turns===30?8:12,ch=P?3.4:4.2;for(let i=0;i<n;i++){const y=-ch/2+i*ch/(n-1);const r=new T.Mesh(new T.TorusGeometry(1.35,.085,8,40),MAT(0xc9772a,.35));r.rotation.x=Math.PI/2;r.position.y=y;coil.add(r)}
   cEnd.set(CX+1.35,-ch/2-.4,0);cTop.set(CX-1.35,ch/2+.4,0);lbl.textContent=turns+' turns';wires()}
  const gal=new T.Group();gal.position.set(GX,GY,0);pivot.add(gal);
  const face=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.4,36),MAT(0xffffff,.5));face.rotation.x=Math.PI/2;gal.add(face);
  const rim=new T.Mesh(new T.TorusGeometry(1.5,.09,8,40),MAT(0x1b2a4a,.4));rim.position.z=.2;gal.add(rim);
  for(let k=-4;k<=4;k++){const a=k*10*Math.PI/180,m=new T.Mesh(new T.BoxGeometry(k===0?.07:.04,.26,.04),MAT(k===0?0xe5534b:0x55688a,.5));m.position.set(Math.sin(a)*1.15,-.1+Math.cos(a)*1.15,.22);m.rotation.z=-a;gal.add(m)}
  const nd=new T.Group();nd.position.set(0,-.1,.28);gal.add(nd);const nb=new T.Mesh(new T.BoxGeometry(.07,1.25,.05),MAT(0xe5534b,.3));nb.position.y=.6;nd.add(nb);const hub=new T.Mesh(new T.SphereGeometry(.12,12,10),MAT(0x1b2a4a,.4));hub.position.z=.05;nd.add(hub);
  const gl=document.createElement('div');gl.style.cssText='position:absolute;transform:translate(-50%,-50%);font:800 '+(P?12:13)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#1b2a4a;pointer-events:none;z-index:5';gl.textContent='Galvanometer';w.wrap.appendChild(gl);
  function wires(){if(wg){wg.forEach(m=>{pivot.remove(m);m.geometry.dispose()})}wg=[];
   const mk=pts=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.045,6,false),MAT(0x1b2a4a,.4));pivot.add(m);wg.push(m)};
   const gL=V(GX-1.5,GY,.1);
   if(P){mk([cEnd.clone(),V(cEnd.x+.6,cEnd.y-.6,0),V(2.1,GY+1.4,0),V(GX+1.5,GY+.4,.1)]);mk([cTop.clone(),V(cTop.x-1.2,cTop.y,0),V(-2.4,0,0),V(-2.4,GY+1,0),V(GX-1.5,GY+.2,.1)])}
   else{mk([cEnd.clone(),V(cEnd.x,GY-2,0),V(GX,GY-2.2,0),V(GX,GY-1.5,.1)]);mk([cTop.clone(),V(cTop.x,cTop.y+.9,0),V(GX-1.8,cTop.y+.9,0),V(GX-1.8,GY,0),gL])}}
  const mag=new T.Group();mag.position.x=CX;pivot.add(mag);
  const mh=MH*KK;const m1=new T.Mesh(new T.BoxGeometry(.9,mh/2,.9),MAT(0xe5534b,.35)),m2=new T.Mesh(new T.BoxGeometry(.9,mh/2,.9),MAT(0x2f7fd6,.35));m1.position.y=mh/4;m2.position.y=-mh/4;mag.add(m1,m2);
  const ht=new T.Mesh(new T.BoxGeometry(1.8,mh+.8,1.8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));ht.userData={k:'m'};mag.add(ht);
  const tN=document.createElement('div'),tS=document.createElement('div');[tN,tS].forEach(e=>{e.style.cssText='position:absolute;transform:translate(-50%,-50%);font:900 '+(P?14:17)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#fff;pointer-events:none;z-index:5;text-shadow:0 1px 3px rgba(0,0,0,.6)';w.wrap.appendChild(e)});
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FY=P?-.2:-.3,FD=P?22:19,FC=V(P?0:.6,FY,0),FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  const wy=y=>(cc-y)*KK;
  function drawMag(){mag.position.y=wy(my);m1.material.color.setHex(pol>0?0xe5534b:0x2f7fd6);m2.material.color.setHex(pol>0?0x2f7fd6:0xe5534b);tN.textContent=pol>0?'N':'S';tS.textContent=pol>0?'S':'N'}
  function setPos(y,t){y=Math.max(top,Math.min(bot,y));const dt=Math.max(1,t-lastT),v=(y-lastY)/dt;
   lastE=pol*(turns/30)*phiP(y)*v*2600;lastY=y;lastT=t;my=y;drawMag();
   const e=Math.abs(lastE);if(v>0&&y<cc){const sp=Math.abs(v);if(sp>.6)pkF=Math.max(pkF,e);else if(sp>.04&&sp<.25)pkS=Math.max(pkS,e)}}
  w.loops.push(()=>{const now=performance.now();const tg=now-lastT<70?lastE:0;defl+=(tg-defl)*.35;if(Math.abs(defl)<.15)defl=0;
   const d=defl;let ch=false;
   if(d>8&&pol>0&&!flags.has('in')){flags.add('in');ch=true}if(d<-8&&pol>0&&!flags.has('out')){flags.add('out');ch=true}
   if(pol<0&&d<-8&&lastY<cc&&!flags.has('flip')){flags.add('flip');ch=true}
   if(Math.abs(d)>8)sawD=true;if(sawD&&now-lastT>300&&Math.abs(d)<2&&Math.abs(lastY-cc)<70&&!flags.has('still')){flags.add('still');ch=true}
   if(pkF>0&&pkS>0&&pkF>=1.8*pkS&&!flags.has('fast')){flags.add('fast');ch=true}
   if(chal&&d>30&&!rest){rest=true;api.solved()}
   nd.rotation.z=-Math.max(-45,Math.min(45,d))*Math.PI/180;
   if(ch){marks();if(!chal&&flags.size>=4&&!rest){rest=true;api.award('did');api.ready();sc.say('Changing the magnet\'s field through the coil makes current. This is electromagnetic induction.','ok')}}
   const S=(v,el,dx,dy)=>{const s=w.toScreen(w.local(v));el.style.left=(s.x+(dx||0))+'px';el.style.top=(s.y+(dy||0))+'px'};
   S(V(CX,-(P?2.8:3.2),0),lbl);S(V(GX,GY-2,0),gl);S(V(CX,mag.position.y+mh/2-.3,.5),tN);S(V(CX,mag.position.y-mh/2+.3,.5),tS)});
  w.draggables=[ht];let gr=false;
  w.onGrab=()=>{gr=true;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{if(!gr)return;const pt=w.planeHit(ray,pivot.localToWorld(V(0,0,0)));if(!pt)return;const lp=pivot.worldToLocal(pt.clone());setPos(cc-lp.y/KK,performance.now())};
  w.onDrop=()=>{gr=false};
  w.ballScreen=()=>w.toScreen(w.local(V(CX,mag.position.y,0)));w.anchor=()=>w.toScreen(w.local(V(CX,wy(cc+10),0)));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({y:Math.round(my),defl:+defl.toFixed(1),flags:[...flags],turns,pol});
  real={swing:(y0,y1,ms)=>new Promise(res=>{const t0=performance.now();lastY=y0;lastT=t0;my=y0;(function f(){const k=Math.min(1,(performance.now()-t0)/ms);setPos(y0+(y1-y0)*k,performance.now());if(k<1)setTimeout(f,12);else res()})()}),
   flip:async()=>{pol=-pol;L.snd.pop&&L.snd.pop();drawMag();sc.say('Magnet flipped. Now move it again.')},
   turns:async n=>{turns=n;buildCoil();sc.say(n+' turns in the coil.')}};
  w.swing=(a,b,c)=>real.swing(a,b,c);stage._w3=w;buildCoil();drawMag();marks();sc.say(chal?'Fast and many turns means a big push.':'Drag the magnet down into the coil.');ready()}
};

QLab.register({
id:'c10_induct',code:'10-P5',title:'Electromagnetic induction: making electricity with a magnet',grade:10,subject:'Physics',emoji:'🧲',
hook:{title:'There is no battery here. Can a magnet make electricity?',text:'A coil of wire is joined only to a meter. Push a magnet in and out. Faraday found that moving a magnet makes current flow.'},
prior:'You know a magnet has a field around it and that electric current flows in a closed wire.',
guess:{q:'A bar magnet is held completely still inside a coil joined to a meter. What does the meter show?',options:['A steady current','No current','The biggest current','The current reverses all the time'],answer:1,hint:'Faraday found it is the CHANGE of the field that matters.',after:'Find out by moving the magnet yourself.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[async S=>{await S.swing(S.top+10,S.cc,300)},'Magnet going in: the needle jumps one way.',1000],[async S=>{await S.swing(S.cc,S.top+10,300)},'Coming out: it jumps the other way.',1000],[S=>S.flip(),'Flip the magnet and the jumps reverse.',900]],
why:['A moving magnet changes the <span class="word">magnetic field</span> through the coil. That change <b>induces</b> a voltage and a current.','No movement, no change, <b>no current</b>, even if the magnet sits inside the coil.','Faster movement, more turns or a stronger magnet make a bigger current. Reversing the motion or the magnet reverses the current.','This is <span class="word">electromagnetic induction</span> (Faraday). Generators in power stations are built on it: spin magnets near coils to make electricity.'],
check:[{q:'A magnet is held still inside a coil. The meter shows…',options:['maximum current','zero','a reversing current','a steady small current'],answer:1,why:'The field through the coil is not changing.',hint:'Change is what matters.'},
 {q:'Which change gives a bigger current?',options:['Slower magnet','Fewer turns','Faster magnet','A weaker magnet'],answer:2,why:'A faster change induces a larger voltage.',hint:'You saw a bigger swing when you moved quickly.'},
 {q:'When you pull the magnet out instead of pushing it in, the current…',options:['is the same way','reverses','becomes zero','doubles'],answer:1,why:'The change in the field is reversed.',hint:'The needle goes the other way.'}],
challenge:{text:'Make the needle swing <b>right past 30°</b>. Think about speed and the number of turns.',win:'A fast push through a coil with many turns gives a large induced current.'},
real:['Power station generators spin magnets inside coils.','A bicycle dynamo lights your lamp when the wheel turns.','Wireless phone chargers also use induction.'],
words:{'Electromagnetic induction':'Making a current by changing the magnetic field through a coil.',Galvanometer:'A meter that detects small currents.',Coil:'Many turns of wire.',Faraday:'The scientist who discovered induction in 1831.'}
});
})();
