(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A bar magnet with a draggable compass, marked needle directions and field lines'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const cx=W/2,cy=P?270:225,hl=P?62:75,NX=cx+(chal?hl:-hl),SX=cx+(chal?-hl:hl);
 let cp=[cx+(P?0:130),cy-(P?110:90)],marks=[],lines=false;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gM=E('g',{},sc.gMain),gL=E('g',{},sc.gMain),gK=E('g',{},sc.gMain);
 const B=(x,y)=>{const f=(px,py,q)=>{const dx=x-px,dy=y-py,d=Math.max(8,Math.hypot(dx,dy));return[q*dx/d**3,q*dy/d**3]},a=f(NX,cy,1),b=f(SX,cy,-1);return[a[0]+b[0],a[1]+b[1]]};
 const ang=(x,y)=>{const b=B(x,y);return Math.atan2(b[1],b[0])*180/Math.PI};
 function arrow(g,x,y,a,col,len){const r=a*Math.PI/180,dx=Math.cos(r),dy=Math.sin(r);E('line',{x1:x-dx*len/2,y1:y-dy*len/2,x2:x+dx*len/2,y2:y+dy*len/2,stroke:col,'stroke-width':3,'stroke-linecap':'round'},g);E('polygon',{points:`${x+dx*len/2},${y+dy*len/2} ${x+dx*len/2-dx*7-dy*4},${y+dy*len/2-dy*7+dx*4} ${x+dx*len/2-dx*7+dy*4},${y+dy*len/2-dy*7-dx*4}`,fill:col},g)}
 function drawM(){gM.innerHTML='';const h=P?30:36;
  E('rect',{x:cx-hl,y:cy-h/2,width:hl,height:h,fill:chal?'#c9ccd6':'#e5534b',stroke:'#333','stroke-width':3,rx:4},gM);E('rect',{x:cx,y:cy-h/2,width:hl,height:h,fill:chal?'#c9ccd6':'#2f7fd6',stroke:'#333','stroke-width':3,rx:4},gM);
  if(!chal){T(gM,NX,cy+7,'N',{'font-size':22,'font-weight':900,fill:'#fff',class:''});T(gM,SX,cy+7,'S',{'font-size':22,'font-weight':900,fill:'#fff',class:''})}else T(gM,cx,cy+6,'?   ?',{'font-size':20,'font-weight':900,fill:'#555',class:''})}
 function drawL(){gL.innerHTML='';if(!lines)return;
  for(let k=0;k<12;k++){const a=k/12*2*Math.PI,pts=[];let x=NX+16*Math.cos(a),y=cy+16*Math.sin(a);
   for(let s=0;s<260;s++){pts.push(x+','+y);const b=B(x,y),m=Math.hypot(b[0],b[1]);x+=b[0]/m*6;y+=b[1]/m*6;if(Math.hypot(x-SX,y-cy)<14||x<8||x>W-8||y<68||y>H-90)break}
   E('polyline',{points:pts.join(' '),fill:'none',stroke:'#7d6bd6','stroke-width':2,opacity:.75},gL)}}
 function drawK(){gK.innerHTML='';marks.forEach(m=>arrow(gK,m.x,m.y,m.a,'#2e9d5b',18));
  const a=ang(cp[0],cp[1]);const g=E('g',{transform:`translate(${cp[0]},${cp[1]})`,style:'cursor:grab;touch-action:none'},gK);
  E('circle',{r:22,fill:'#fff',stroke:'#333','stroke-width':3},g);const r=a*Math.PI/180,dx=Math.cos(r),dy=Math.sin(r);
  E('polygon',{points:`${dx*18},${dy*18} ${-dy*4},${dx*4} ${dy*4},${-dx*4}`,fill:'#e5534b'},g);E('polygon',{points:`${-dx*18},${-dy*18} ${-dy*4},${dx*4} ${dy*4},${-dx*4}`,fill:'#9aa3b5'},g);E('circle',{r:3,fill:'#333'},g);
  g.addEventListener('pointerdown',ev=>{ev.preventDefault();g.setPointerCapture(ev.pointerId);g.dataset.d=1;g.style.cursor='grabbing'});
  g.addEventListener('pointermove',ev=>{if(!g.dataset.d)return;const p=sc.pt(ev);sc.put(p.x,p.y)});
  const up=()=>{delete g.dataset.d;g.style.cursor='grab'};g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);
  const c=api.ctrl.querySelector('#cnt');if(c)c.textContent='Marks: '+marks.length+' (need 8 spread around the magnet)'}
 sc.put=(x,y)=>{cp=[Math.max(24,Math.min(W-24,x)),Math.max(80,Math.min(H-100,y))];if(Math.hypot(cp[0]-cx,cp[1]-cy)<hl+8&&Math.abs(cp[1]-cy)<24){cp[1]=cy-(cp[1]<cy?32:-32)}drawK()};
 sc.mark=()=>{if(marks.some(m=>Math.hypot(m.x-cp[0],m.y-cp[1])<22)){sc.say('Move the compass to a new spot first.','warn');return}marks.push({x:cp[0],y:cp[1],a:ang(cp[0],cp[1])});L.snd.pop&&L.snd.pop();drawK();sc.say('Marked. The green arrow shows the field direction there.')};
 sc.lines=()=>{if(marks.length<8){sc.say('Mark at least 8 spots all round the magnet first.','warn');return}lines=true;drawL();L.snd.ok&&L.snd.ok();api.award('did');api.ready();sc.say('Field lines leave the north pole and enter the south pole. Closer lines = stronger field.','ok')};
 sc.clear=()=>{marks=[];lines=false;drawL();drawK()};
 sc.answer=s=>{const nIsRight=NX>cx;if((s==='right')===nIsRight)api.solved();else api.nope('Look at the compass: its red tip points TOWARDS a south pole and AWAY from a north pole. Put the compass near each end and see.')};
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Which end is the NORTH pole?</b> Move the compass near each end and watch the red tip.</p><div class="row"><button data-a="left">Left end</button><button data-a="right">Right end</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the compass</b> around the magnet. Tap Mark to leave an arrow.</p><div class="row"><button class="pri" id="mk">📍 Mark here</button><button id="ln">〰️ Show field lines</button><button id="cl">Clear</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 if(chal)api.ctrl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>sc.answer(b.dataset.a));else{api.ctrl.querySelector('#mk').onclick=()=>sc.mark();api.ctrl.querySelector('#ln').onclick=()=>sc.lines();api.ctrl.querySelector('#cl').onclick=()=>sc.clear()}
 drawM();drawL();drawK();sc.say(chal?'Use the compass to find the north pole.':'Drag the compass near the magnet. Watch the red tip.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D bar magnet with a draggable compass; mark the field direction at many spots and show the field lines.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=f=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[f])await real[f](...a)}).catch(()=>{});return chain};
 sc.mark=q('mark');sc.lines=q('lines');sc.clear=q('clear');sc.answer=q('answer');sc.put=q('put');
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Which end is the NORTH pole?</b> Move the compass near each end and watch the red tip.</p><div class="row"><button data-a="left">Left end</button><button data-a="right">Right end</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag the compass</b> around the magnet. Tap Mark to leave an arrow.</p><div class="row"><button class="pri" id="mk">📍 Mark here</button><button id="ln">〰️ Show field lines</button><button id="cl">Clear</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 if(chal)api.ctrl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>sc.answer(b.dataset.a));else{api.ctrl.querySelector('#mk').onclick=()=>sc.mark();api.ctrl.querySelector('#ln').onclick=()=>sc.lines();api.ctrl.querySelector('#cl').onclick=()=>sc.clear()}
 sc.say('Loading the 3D magnet…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f0f2f8 55%,#d8deec 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.5});
  const hl=P?1.25:1.5,mh=P?.62:.72,NX=chal?hl:-hl,SX=chal?-hl:hl;
  const XL=P?3.0:5.0,YU=P?3.0:2.7,YD=-2.7;
  let cp=[P?0:2.6,P?2.0:1.8],marks=[],lines=false;
  const B=(x,y)=>{const f=(px,q)=>{const dx=x-px,dy=y,d=Math.max(.16,Math.hypot(dx,dy));return[q*dx/d**3,q*dy/d**3]},a=f(NX,1),b=f(SX,-1);return[a[0]+b[0],a[1]+b[1]]};
  const ang=(x,y)=>{const b=B(x,y);return Math.atan2(b[1],b[0])};
  const board=new T.Mesh(new T.BoxGeometry(XL*2+1,YU-YD+1,.16),MAT(0xe9edf6,.9));board.position.set(0,(YU+YD)/2,-.55);pivot.add(board);
  const mag=G();pivot.add(mag);
  const nm=new T.Mesh(new T.BoxGeometry(hl,mh,.6),MAT(chal?0xc9ccd6:0xd9453a,.35)),sm=new T.Mesh(new T.BoxGeometry(hl,mh,.6),MAT(chal?0xc9ccd6:0x2f6fd0,.35));
  nm.position.set(chal?hl/2+0:-hl/2,0,0);sm.position.set(chal?-hl/2:hl/2,0,0);mag.add(nm,sm);
  const css='position:absolute;transform:translate(-50%,-50%);font:900 '+(P?18:24)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#fff;pointer-events:none;z-index:5;text-shadow:0 1px 3px rgba(0,0,0,.5)';
  const lN=document.createElement('div'),lS=document.createElement('div');lN.style.cssText=css;lS.style.cssText=css;lN.textContent=chal?'?':'N';lS.textContent=chal?'?':'S';if(chal){lN.style.color=lS.style.color='#555';lN.style.textShadow=lS.style.textShadow='none'}w.wrap.appendChild(lN);w.wrap.appendChild(lS);
  const lg=G();pivot.add(lg);const mg=G();pivot.add(mg);
  const comp=G();pivot.add(comp);
  const disc=new T.Mesh(new T.CylinderGeometry(.44,.44,.1,32),MAT(0xffffff,.3));disc.rotation.x=Math.PI/2;comp.add(disc);
  const rimC=new T.Mesh(new T.TorusGeometry(.44,.04,8,32),MAT(0x333a4a,.4));comp.add(rimC);
  const needle=G();needle.position.z=.08;comp.add(needle);
  const nr=new T.Mesh(new T.ConeGeometry(.1,.38,12),MAT(0xe5534b,.4));nr.rotation.z=-Math.PI/2;nr.position.x=.19;needle.add(nr);
  const ng=new T.Mesh(new T.ConeGeometry(.1,.38,12),MAT(0x9aa3b5,.4));ng.rotation.z=Math.PI/2;ng.position.x=-.19;needle.add(ng);
  const pin=new T.Mesh(new T.SphereGeometry(.05,10,8),MAT(0x333333));pin.position.z=.02;needle.add(pin);
  const hit=new T.Mesh(new T.SphereGeometry(.7,10,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));comp.add(hit);w.draggables=[hit];
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?15:14.5,FY=0,FULL=()=>w.focus(V(0,FY,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  w.loops.push(()=>{const a=w.toScreen(w.local(pivot.localToWorld(V(NX,0,.35)))),b=w.toScreen(w.local(pivot.localToWorld(V(SX,0,.35))));lN.style.left=a.x+'px';lN.style.top=a.y+'px';lS.style.left=b.x+'px';lS.style.top=b.y+'px'});
  const clearG=g=>{while(g.children.length){const o=g.children.pop();o.geometry&&o.geometry.dispose()}};
  const arrow=(m)=>{const g=G();g.position.set(m.x,m.y,.15);g.rotation.z=m.a;const sh=new T.Mesh(new T.CylinderGeometry(.03,.03,.4,8),MAT(0x2e9d5b,.4));sh.rotation.z=Math.PI/2;g.add(sh);const hd=new T.Mesh(new T.ConeGeometry(.09,.18,10),MAT(0x2e9d5b,.4));hd.rotation.z=-Math.PI/2;hd.position.x=.27;g.add(hd);return g};
  function drawL(){clearG(lg);if(!lines)return;
   for(let k=0;k<12;k++){const a=k/12*2*Math.PI,pts=[];let x=NX+.32*Math.cos(a),y=.32*Math.sin(a);
    for(let s=0;s<260;s++){pts.push(V(x,y,.1));const b=B(x,y),m=Math.hypot(b[0],b[1]);x+=b[0]/m*.12;y+=b[1]/m*.12;if(Math.hypot(x-SX,y)<.28||Math.abs(x)>XL||y>YU||y<YD)break}
    if(pts.length>3){const cv=new T.CatmullRomCurve3(pts.filter((_,i)=>i%3===0||i===pts.length-1));lg.add(new T.Mesh(new T.TubeGeometry(cv,Math.min(120,pts.length),.028,6,false),new T.MeshBasicMaterial({color:0x7d6bd6,transparent:true,opacity:.8})))}}}
  function drawK(){clearG(mg);marks.forEach(m=>mg.add(arrow(m)));comp.position.set(cp[0],cp[1],.3);needle.rotation.z=ang(cp[0],cp[1]);
   const c=api.ctrl.querySelector('#cnt');if(c)c.textContent='Marks: '+marks.length+' (need 8 spread around the magnet)'}
  const put=(x,y)=>{cp=[Math.max(-XL+.4,Math.min(XL-.4,x)),Math.max(YD+.4,Math.min(YU-.4,y))];if(Math.abs(cp[0])<hl+.2&&Math.abs(cp[1])<.6){cp[1]=cp[1]<0?-.8:.8}drawK()};
  w.onGrab=()=>{L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,pivot.localToWorld(V(0,0,.3)));if(!p)return;const lp=pivot.worldToLocal(p.clone());put(lp.x,lp.y)};
  w.onDrop=()=>{};
  w.ballScreen=()=>w.toScreen(w.local(pivot.localToWorld(V(cp[0],cp[1],.3))));w.ptScreen=(x,y)=>w.toScreen(w.local(pivot.localToWorld(V(x,y,.3))));w.pick=()=>({bi:0,bd:0});w.anchor=()=>w.toScreen(w.local(pivot.localToWorld(V(0,0,0))));w.dbg=()=>({marks:marks.length,lines,cp});
  real={put:async(x,y)=>{const cyp=P?270:225;put((x-sc.W/2)*.02,(cyp-y)*.02)},
   mark:async()=>{if(marks.some(m=>Math.hypot(m.x-cp[0],m.y-cp[1])<.45)){sc.say('Move the compass to a new spot first.','warn');return}marks.push({x:cp[0],y:cp[1],a:ang(cp[0],cp[1])});L.snd.pop&&L.snd.pop();drawK();sc.say('Marked. The green arrow shows the field direction there.')},
   lines:async()=>{if(marks.length<8){sc.say('Mark at least 8 spots all round the magnet first.','warn');return}lines=true;drawL();L.snd.ok&&L.snd.ok();api.award('did');api.ready();sc.say('Field lines leave the north pole and enter the south pole. Closer lines = stronger field.','ok')},
   clear:async()=>{marks=[];lines=false;drawL();drawK()},
   answer:async s=>{const nIsRight=NX>0;if((s==='right')===nIsRight)api.solved();else api.nope('Look at the compass: its red tip points TOWARDS a south pole and AWAY from a north pole. Put the compass near each end and see.')}};
  stage._w3=w;drawL();drawK();sc.say(chal?'Use the compass to find the north pole.':'Drag the compass near the magnet. Watch the red tip.');ready()}
};

QLab.register({
id:'c10_magfield',code:'10-P4',title:'Magnetic field lines around a bar magnet',grade:10,subject:'Physics',emoji:'🧲',
hook:{title:'You cannot see a magnet\'s push and pull. A compass can.',text:'Drag a small compass round a bar magnet. The needle shows which way the magnetic field points at every spot. Mark enough spots and the field lines appear.'},
prior:'You know that a magnet has a north pole and a south pole, and that like poles repel.',
guess:{q:'A compass needle is a tiny magnet. Placed near the north pole of a big magnet, its red (north) tip will point…',options:['towards that pole','away from that pole','up','nowhere in particular'],answer:1,hint:'Like poles repel, unlike poles attract. The red tip is a north pole.',after:'Test it with the compass.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(S.W/2-110,S.H*.45-10),'Near the north pole the red tip points away.',1100],[S=>S.mark(),'Mark it.',600],[S=>S.put(S.W/2+110,S.H*.45-10),'Near the south pole the red tip points towards it.',1100],[S=>S.mark(),'Mark it too.',600]],
why:['A magnet has a <span class="word">magnetic field</span> around it. The compass needle lines up with the field.','By agreement, the field points <b>out of the north pole and into the south pole</b>.','<span class="word">Field lines</span> join the poles. They never cross. They are closest together near the poles, where the field is strongest.','The red tip of a compass is its north pole. It is pulled towards a south pole and pushed away from a north pole.'],
check:[{q:'Magnetic field lines outside a magnet go…',options:['from south to north','from north to south','in circles round the middle','nowhere'],answer:1,why:'They leave the north pole and enter the south pole.',hint:'Out of N, into S.'},
 {q:'Where is the field strongest?',options:['Far from the magnet','Near the poles, where lines are closest','At the middle of the magnet','It is equal everywhere'],answer:1,why:'Closely packed lines mean a strong field.',hint:'Look at where the lines bunch up.'},
 {q:'Can two magnetic field lines cross each other?',options:['Yes, often','Never','Only at the poles','Only in water'],answer:1,why:'At a point the field has only one direction, so lines cannot cross.',hint:'One direction per point.'}],
challenge:{text:'The paint has worn off this magnet. Use the compass to find which end is the <b>north</b> pole.',win:'The compass red tip pointed away from that end, so it is the north pole.'},
real:['The Earth is a giant magnet, and compasses follow its field.','MRI scanners and electric motors use strong magnets.','Fridge magnets and speakers use magnetic fields.'],
words:{'Magnetic field':'The space around a magnet where it pulls or pushes.','Field line':'A line showing the direction of the field.','North pole':'The end that points to Earth\'s north when free to turn.',Compass:'A tiny magnet needle that shows field direction.'}
});
})();
