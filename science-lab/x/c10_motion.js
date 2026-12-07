(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge;
 const sc=L.scene(api.stage,{alt:"Interactive experiment: Motion: speed, distance and time"});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const PR=[{k:"v",label:"Speed",min:2,max:20,step:1,v:8,unit:"m/s"},{k:"t",label:"Time",min:1,max:10,step:1,v:4,unit:"s"}],TARGET=60,TOL=1,DEC=0,UNIT="m",OL="Distance";
 const p={};PR.forEach(q=>p[q.k]=q.v);
 const g=E('g',{},sc.gMain);let tt=1,busy=false,runs=[],seen=new Set();
 const f=p=>(p.v*p.t);
 const T=(g,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:''},o||{}),g);e.textContent=t;return e};
 const svg=g.ownerSVGElement;let defs=svg.querySelector('defs')||E('defs',{},svg);
 const GR=(id,a,b,h)=>{if(!svg.querySelector('#'+id)){const l=E('linearGradient',{id,x1:0,y1:0,x2:h?1:0,y2:h?0:1},defs);E('stop',{offset:'0%','stop-color':a},l);E('stop',{offset:'100%','stop-color':b},l)}return 'url(#'+id+')'};
 const RG=(id,a,b)=>{if(!svg.querySelector('#'+id)){const l=E('radialGradient',{id,cx:'35%',cy:'30%',r:'70%'},defs);E('stop',{offset:'0%','stop-color':a},l);E('stop',{offset:'100%','stop-color':b},l)}return 'url(#'+id+')'};
 const sh=(x,y,w)=>E('ellipse',{cx:x,cy:y,rx:w,ry:w*.2,fill:'rgba(0,0,0,.25)'},g);
 const wheel=(x,y,r,rot)=>{E('circle',{cx:x,cy:y,r,fill:'#222'},g);E('circle',{cx:x,cy:y,r:r*.58,fill:'#d5dbe3'},g);for(let k=0;k<5;k++){const a=rot+k*1.2566;E('line',{x1:x,y1:y,x2:x+Math.cos(a)*r*.55,y2:y+Math.sin(a)*r*.55,stroke:'#7b8493','stroke-width':2},g)}E('circle',{cx:x,cy:y,r:r*.16,fill:'#555'},g)};
 const cloud=(x,y,s)=>{[[0,0,16],[16,-6,20],[34,0,16],[18,6,16]].forEach(c=>E('circle',{cx:x+c[0]*s,cy:y+c[1]*s,r:c[2]*s,fill:'#fff',opacity:.95},g))};
 function draw(){g.innerHTML='';const out=f(p);const gy=H*.64,x0=44,x1=W-44,S=out>0?Math.min(out,200)/200:0;
E('rect',{x:0,y:0,width:W,height:gy,fill:GR('skyM','#7cc8ff','#eaf8ff')},g);
E('circle',{cx:W-58,cy:H*.3,r:26,fill:'#ffd84a'},g);E('circle',{cx:W-58,cy:H*.3,r:34,fill:'#ffd84a',opacity:.3},g);
cloud(W*.18,H*.33,.9);cloud(W*.56,H*.27,.7);
E('path',{d:`M0 ${gy} L0 ${gy-26} Q${W*.2} ${gy-80} ${W*.42} ${gy-30} T${W*.8} ${gy-40} T${W} ${gy-24} V${gy}Z`,fill:'#7fc873'},g);
[[.08,1],[.3,.8],[.52,1.1],[.78,.9],[.93,1]].forEach(([a,s])=>{E('rect',{x:W*a-3,y:gy-26*s,width:6,height:22*s,fill:'#7a4a22'},g);E('circle',{cx:W*a,cy:gy-34*s,r:15*s,fill:'#3f9a4b'},g);E('circle',{cx:W*a-6*s,cy:gy-30*s,r:10*s,fill:'#4fb25a'},g)});
E('rect',{x:0,y:gy,width:W,height:H-gy,fill:GR('grS','#6cc36a','#4aa955')},g);
const ry=gy+14,rh=54;E('rect',{x:0,y:ry,width:W,height:rh,fill:GR('rdM','#5a606c','#3f444e')},g);E('rect',{x:0,y:ry,width:W,height:3,fill:'#fff'},g);E('rect',{x:0,y:ry+rh-3,width:W,height:3,fill:'#fff'},g);
for(let k=0;k<22;k++)E('rect',{x:k*(W/22)+4,y:ry+rh/2-2,width:W/22-14,height:4,fill:'#ffe066'},g);
for(let k=0;k<=10;k++){const x=x0+k*(x1-x0)/10;E('rect',{x:x-2,y:ry+rh+4,width:4,height:12,fill:'#fff'},g);if(k%2==0)T(g,x,ry+rh+34,k*20+' m',{'font-size':13,'font-weight':900,fill:'#17402a'})}
const cx=x0+(x1-x0)*S*tt,yb=ry+rh/2+10;
sh(cx,yb+16,44);
if(tt<1&&tt>0)for(let k=0;k<4;k++)E('line',{x1:cx-46-k*8,y1:yb-18+k*6,x2:cx-46-k*8-(14+p.v),y2:yb-18+k*6,stroke:'#fff',opacity:.7,'stroke-width':3,'stroke-linecap':'round'},g);
E('rect',{x:cx-40,y:yb-24,width:80,height:22,rx:9,fill:GR('carB','#ff6a5b','#c62d22')},g);
E('path',{d:`M${cx-22} ${yb-24} L${cx-12} ${yb-42} L${cx+14} ${yb-42} L${cx+28} ${yb-24}Z`,fill:'#e0453a'},g);
E('path',{d:`M${cx-16} ${yb-26} L${cx-9} ${yb-39} L${cx-1} ${yb-39} L${cx-1} ${yb-26}Z`,fill:'#bfe6ff'},g);
E('path',{d:`M${cx+2} ${yb-26} L${cx+2} ${yb-39} L${cx+12} ${yb-39} L${cx+23} ${yb-26}Z`,fill:'#bfe6ff'},g);
E('circle',{cx:cx+36,cy:yb-14,r:4,fill:'#fff59a'},g);E('rect',{x:cx-41,y:yb-16,width:5,height:6,fill:'#ffb3a8'},g);
wheel(cx-22,yb,9,cx/9);wheel(cx+22,yb,9,cx/9);
// stopwatch
const sx=P?54:70,sy=H*.3;E('circle',{cx:sx,cy:sy,r:30,fill:'#f4f6fa',stroke:'#334',"stroke-width":4},g);E('rect',{x:sx-5,y:sy-40,width:10,height:8,rx:2,fill:'#334'},g);
for(let k=0;k<12;k++){const a=k*Math.PI/6;E('line',{x1:sx+Math.sin(a)*24,y1:sy-Math.cos(a)*24,x2:sx+Math.sin(a)*28,y2:sy-Math.cos(a)*28,stroke:'#334'},g)}
const ta=(p.t*tt)/10*2*Math.PI;E('line',{x1:sx,y1:sy,x2:sx+Math.sin(ta)*22,y2:sy-Math.cos(ta)*22,stroke:'#e0453a',"stroke-width":3,"stroke-linecap":'round'},g);T(g,sx,sy+46,(p.t*tt).toFixed(1)+' s',{'font-size':15,'font-weight':900,fill:'#17402a'});
T(g,W/2,H*.975,'Speed '+p.v+' m/s × '+p.t+' s = '+out+' m',{'font-size':P?15:17,'font-weight':900,fill:'#17402a'});
}
 function tbl(){const t=api.ctrl.querySelector('#tb');if(t)t.innerHTML=runs.slice(-4).map(r=>'<div>'+r+'</div>').join('')}
 sc.set=(i,v)=>{p[PR[i].k]=v;const s=api.ctrl.querySelector('#s'+i);if(s)s.value=v;const l=api.ctrl.querySelector('#l'+i);if(l)l.textContent=v+' '+PR[i].unit;if(!busy){tt=1;draw()}};
 sc.run=async()=>{if(busy)return;busy=true;const out=f(p);for(let i=0;i<=20;i++){tt=i/20;draw();await sc.sleep(55)}tt=1;draw();busy=false;
  const o=+out.toFixed(DEC);const row=PR.map(q=>q.label+' '+p[q.k]+' '+q.unit).join(', ')+' → '+OL+' '+o+' '+UNIT;runs.push(row);tbl();
  if(chal){if(Math.abs(out-TARGET)<=TOL)api.solved();else api.nope('You got '+o+' '+UNIT+'. '+(out<TARGET?'Too low':'Too high')+', aim for '+TARGET+' '+UNIT+'.')}
  else{seen.add(o);sc.say('Speed '+p.v+' m/s × '+p.t+' s = '+out+' m. Distance = speed × time.','ok');L.snd.pop&&L.snd.pop();if(seen.size>=3){api.award('did');api.ready()}}};
 api.ctrl.innerHTML='<p style="margin:0 0 4px;font-size:14px">'+(chal?'<b>Challenge:</b> get <b>'+TARGET+' '+UNIT+'</b>. ':'<b>Change the sliders and press Run.</b> Try at least three different runs. ')+'</p>'+PR.map((q,i)=>'<label style="display:block;font-size:14px;margin:2px 0">'+q.label+': <b id="l'+i+'">'+q.v+' '+q.unit+'</b><br><input type="range" id="s'+i+'" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+q.v+'" style="width:100%"></label>').join('')+'<div class="row"><button class="pri" id="go">Run ▶</button></div><div id="tb" style="font-size:12px;margin-top:4px"></div>';
 PR.forEach((q,i)=>api.ctrl.querySelector('#s'+i).oninput=e=>sc.set(i,+e.target.value));
 api.ctrl.querySelector('#go').onclick=()=>sc.run();
 draw();sc.say(chal?'Find the right values, then press Run.':'Pick values and press Run.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D road: a car moves at a constant speed; distance = speed x time.'});
 const P=sc.portrait;
 const PR=[{k:"v",label:"Speed",min:2,max:20,step:1,v:8,unit:"m/s"},{k:"t",label:"Time",min:1,max:10,step:1,v:4,unit:"s"}],TARGET=60,TOL=1,DEC=0,UNIT="m",OL="Distance";
 const f=p=>(p.v*p.t);
 const p={};PR.forEach(q=>p[q.k]=q.v);
 let tt=1,busy=false,runs=[],seen=new Set(),shown=0;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=fn=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[fn])await real[fn](...a)}).catch(()=>{});return chain};
 sc.set=q('set');sc.run=q('run');
 const qq=x=>api.ctrl.querySelector(x);
 function tbl(){const t=qq('#tb');if(t)t.innerHTML=runs.slice(-4).map(r=>'<div>'+r+'</div>').join('')}
 api.ctrl.innerHTML='<p style="margin:0 0 4px;font-size:14px">'+(chal?'<b>Challenge:</b> get <b>'+TARGET+' '+UNIT+'</b>. ':'<b>Drag the glowing handles (or use the sliders), then press Run.</b> Try at least three different runs. ')+'</p>'+PR.map((q,i)=>'<label style="display:block;font-size:14px;margin:2px 0">'+q.label+': <b id="l'+i+'">'+q.v+' '+q.unit+'</b><br><input type="range" id="s'+i+'" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+q.v+'" style="width:100%"></label>').join('')+'<div class="row"><button class="pri" id="go">Run ▶</button></div><div id="tb" style="font-size:12px;margin-top:4px"></div>';
 PR.forEach((q,i)=>qq('#s'+i).oninput=e=>sc.set(i,+e.target.value));
 qq('#go').onclick=()=>sc.run();
 sc.say('Loading the 3D scene…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#e7f3ff 0%,#cfe6f8 60%,#bcd8ee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z);
  const M=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r===undefined?.6:r,metalness:m||0});
  const TR=(c,o)=>new T.MeshStandardMaterial({color:c,transparent:true,opacity:o,roughness:.1,depthWrite:false});
  const add=(geo,mat,x,y,z,par)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);(par||pivot).add(o);return o};
  const BOX=(a,b,c,col,x,y,z,par)=>add(new T.BoxGeometry(a,b,c),typeof col==='object'?col:M(col),x,y,z,par);
  const CY=(r,h,col,x,y,z,par,seg)=>add(new T.CylinderGeometry(r,r,h,seg||24),typeof col==='object'?col:M(col),x,y,z,par);
  const SP=(r,col,x,y,z,par)=>add(new T.SphereGeometry(r,24,18),typeof col==='object'?col:M(col,.5),x,y,z,par);
  const CO=(r,h,col,x,y,z,par)=>add(new T.ConeGeometry(r,h,16),typeof col==='object'?col:M(col),x,y,z,par);
  const pill=document.createElement('div');pill.style.cssText='position:absolute;left:50%;transform:translateX(-50%);top:'+(P?'62px':'58px')+';background:rgba(255,255,255,.95);border:3px solid #cfc7ff;border-radius:999px;padding:4px 14px;font:700 '+(P?12:15)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis';w.wrap.appendChild(pill);
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  let upd=()=>{},pillTxt=()=>'',FDd=17,FDp=20,FC=V(0,0,0);
  
  const SX=P?.5:1;pivot.rotation.y=-.3;pivot.rotation.x=.2;
  BOX(16*SX,.2,3.2,0x4a4f57,0,-.1,0);BOX(16*SX,.22,.5,0x7bb35a,0,-.12,-2.0);BOX(16*SX,.22,.5,0x7bb35a,0,-.12,2.0);
  for(let k=0;k<12;k++)BOX(.5*SX,.03,.12,0xf2f2f2,(-7.4+k*1.35)*SX,.02,0);
  for(let k=0;k<=10;k++){BOX(.05,.7,.05,0x333,(-7.5+k*1.5)*SX,.35,1.9);BOX(.28,.16,.03,0xe5534b,(-7.5+k*1.5)*SX,.7,1.9)}
  const car=new T.Group();pivot.add(car);BOX(1.5,.35,.8,0x2f7fd6,0,.45,0,car);BOX(.8,.3,.7,0x9bc4ea,-.1,.78,0,car);const wh=[];[-.5,.5].forEach(x=>[-.4,.4].forEach(z=>{const c=CY(.2,.14,0x222,x,.25,z,car);c.rotation.x=Math.PI/2;wh.push(c)}));
  FDd=15;FDp=27;FC=V(0,.4,0);
  upd=()=>{const d=p.v*p.t*shown,x=-7*SX+d*(14*SX)/200;car.position.set(x,0,0);wh.forEach(c=>c.rotation.y=-x/.2)};
  pillTxt=()=>'Speed '+p.v+' m/s × time '+(p.t*shown).toFixed(1)+' s = '+Math.round(p.v*p.t*shown)+' m';

  const FD=P?FDp:FDd,FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  let clock=0;
  w.loops.push((dt)=>{clock+=dt;upd(clock,dt);pill.textContent=pillTxt()});
  function apply(i,v){p[PR[i].k]=v;const s=qq('#s'+i);if(s)s.value=v;const l=qq('#l'+i);if(l)l.textContent=v+' '+PR[i].unit}
    {const hs=[];const hm=()=>new T.MeshStandardMaterial({color:0xffc233,emissive:0xff9a00,emissiveIntensity:.6,roughness:.3});
   function handle(i,posFn,valFn,text){const g=new T.Group();pivot.add(g);const s=new T.Mesh(new T.SphereGeometry(.26,18,14),hm());g.add(s);const ring=new T.Mesh(new T.TorusGeometry(.42,.04,8,28),hm());ring.rotation.x=Math.PI/2;g.add(ring);
    const hit=new T.Mesh(new T.SphereGeometry(.9,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.userData.hnd=hs.length;g.add(hit);
    const lb=document.createElement('div');lb.style.cssText='position:absolute;transform:translate(-50%,0);font:800 '+(P?11:12)+'px system-ui;color:#2b2350;background:#fff;border:2px solid #ffc233;border-radius:10px;padding:0 7px;pointer-events:none;z-index:6;white-space:nowrap';lb.textContent=text;w.wrap.appendChild(lb);
    hs.push({g,hit,i,posFn,valFn,lb,s})}
   handle(0,()=>V(car.position.x+.9+p.v*.25,1.2,0),lp=>(lp.x-car.position.x-.9)/.25,'drag: speed');handle(1,()=>V(-7*SX+p.v*p.t*(14*SX)/200,2.5,-1.9),lp=>((lp.x+7*SX)*200/(14*SX))/p.v,'drag: time');
   w.loops.push(()=>{hs.forEach(h=>{const p0=h.posFn();h.g.position.copy(p0);h.s.scale.setScalar(1+.1*Math.sin(clock*4));const sp=w.toScreen(w.local(V(p0.x,p0.y+.6,p0.z)));h.lb.style.left=sp.x+'px';h.lb.style.top=(sp.y-20)+'px'})});
   let gr=null,pp=null,mv=false;w.draggables=hs.map(h=>h.hit);
   w.onGrab=(hit)=>{const k=hit.object.userData&&hit.object.userData.hnd;if(k==null||busy)return false;gr=hs[k];pp=pivot.localToWorld(gr.g.position.clone());L.snd.pop&&L.snd.pop();return true};
   w.onMove=(ray)=>{if(!gr)return;const pt=w.planeHit(ray,pp);if(!pt)return;const lp=pivot.worldToLocal(pt.clone());let v=gr.valFn(lp);const q=PR[gr.i];v=Math.round(v/q.step)*q.step;v=+Math.max(q.min,Math.min(q.max,v)).toFixed(3);if(v!==p[q.k])real.set(gr.i,v)};
   w.onDrop=()=>{gr=null};
   w.hndScreen=i=>w.toScreen(w.local(hs[i].g.position.clone()));}
  w.ballScreen=()=>({x:0,y:0});w.anchor=()=>({x:0,y:0});w.pick=()=>({bi:0,bd:0});w.dbg=()=>({p:Object.assign({},p),runs:runs.length,shown,busy});
  real={set:async(i,v)=>{apply(i,v);if(!busy)shown=0},
   run:async()=>{if(busy)return;busy=true;const out=f(p);for(let i=0;i<=24;i++){shown=i/24;tt=shown;await origSleep(60)}shown=1;tt=1;busy=false;
    const o=+out.toFixed(DEC);runs.push(PR.map(q=>q.label+' '+p[q.k]+' '+q.unit).join(', ')+' → '+OL+' '+o+' '+UNIT);tbl();
    if(chal){if(Math.abs(out-TARGET)<=TOL)api.solved();else api.nope('You got '+o+' '+UNIT+'. '+(out<TARGET?'Too low':'Too high')+', aim for '+TARGET+' '+UNIT+'.')}
    else{seen.add(o);sc.say('Speed '+p.v+' m/s × '+p.t+' s = '+out+' m. Distance = speed × time.','ok');L.snd.pop&&L.snd.pop();if(seen.size>=3){api.award('did');api.ready()}}}};
  stage._w3=w;sc.say(chal?'Find the right values, then press Run.':'Pick values and press Run.');ready()}
};

QLab.register({
id:'c10_motion',code:'10-P1',title:"Motion: speed, distance and time",grade:10,subject:'Physics',emoji:'🚗',
hook:{title:"A car goes 60 km in one hour. How far in half an hour?",text:"Speed tells how fast something moves. Change the speed and the time and watch how far the car goes."},
prior:"You know that faster things cover more distance.",
guess:{q:"A car moves at 10 m/s for 4 s. How far does it go?",options:["14 m", "40 m", "2.5 m", "4 m"],answer:1,hint:"distance = speed × time.",after:"Try your own speeds and times."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.run(),"Run with the starting values.",1600],[S=>{S.set(0,11);S.run()},'Change a value and run again.',1800]],
why:["<span class=\"word\">Speed</span> = distance ÷ time. So <b>distance = speed × time</b>.", "Speed in SI is measured in metres per second (m/s). 36 km/h is the same as 10 m/s.", "Doubling the time doubles the distance if the speed is the same.", "A distance-time graph of steady speed is a straight line sloping up."],
check:[{q:"A bus goes 90 km in 3 h. Its speed is…",options:["20 km/h", "30 km/h", "270 km/h", "93 km/h"],answer:1,why:"90 ÷ 3 = 30.",hint:"Divide."},
 {q:"At 5 m/s, how far in 6 s?",options:["11 m", "30 m", "1.2 m", "5 m"],answer:1,why:"Distance = speed × time.",hint:"Multiply."},
 {q:"The SI unit of speed is…",options:["km/h", "m/s", "m", "s"],answer:1,why:"Metres per second.",hint:"Metre over second."}],
challenge:{text:"Make the car travel <b>exactly 60 m</b>. Choose a speed and a time.",win:"Any pair with speed × time = 60 m works, such as 10 m/s for 6 s or 12 m/s for 5 s."},
real:["Road signs show speed in km/h.", "Athletes are timed over a fixed distance to find speed.", "Trains and flights are planned using distance ÷ speed."],
words:{"Speed": "How fast something moves: distance ÷ time.", "Distance": "How far something has moved.", "Velocity": "Speed in a given direction.", "Uniform motion": "Moving at a steady speed in a straight line."}
});
})();
