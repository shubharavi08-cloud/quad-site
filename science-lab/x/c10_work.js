(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge;
 const sc=L.scene(api.stage,{alt:"Interactive experiment: Work: force times distance"});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const PR=[{k:"F",label:"Force",min:10,max:200,step:10,v:50,unit:"N"},{k:"d",label:"Distance",min:1,max:10,step:1,v:4,unit:"m"}],TARGET=500,TOL=1,DEC=0,UNIT="J",OL="Work done";
 const p={};PR.forEach(q=>p[q.k]=q.v);
 const g=E('g',{},sc.gMain);let tt=1,busy=false,runs=[],seen=new Set();
 const f=p=>(p.F*p.d);
 const T=(g,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:''},o||{}),g);e.textContent=t;return e};
 const svg=g.ownerSVGElement;let defs=svg.querySelector('defs')||E('defs',{},svg);
 const GR=(id,a,b,h)=>{if(!svg.querySelector('#'+id)){const l=E('linearGradient',{id,x1:0,y1:0,x2:h?1:0,y2:h?0:1},defs);E('stop',{offset:'0%','stop-color':a},l);E('stop',{offset:'100%','stop-color':b},l)}return 'url(#'+id+')'};
 const RG=(id,a,b)=>{if(!svg.querySelector('#'+id)){const l=E('radialGradient',{id,cx:'35%',cy:'30%',r:'70%'},defs);E('stop',{offset:'0%','stop-color':a},l);E('stop',{offset:'100%','stop-color':b},l)}return 'url(#'+id+')'};
 const sh=(x,y,w)=>E('ellipse',{cx:x,cy:y,rx:w,ry:w*.2,fill:'rgba(0,0,0,.25)'},g);
 const wheel=(x,y,r,rot)=>{E('circle',{cx:x,cy:y,r,fill:'#222'},g);E('circle',{cx:x,cy:y,r:r*.58,fill:'#d5dbe3'},g);for(let k=0;k<5;k++){const a=rot+k*1.2566;E('line',{x1:x,y1:y,x2:x+Math.cos(a)*r*.55,y2:y+Math.sin(a)*r*.55,stroke:'#7b8493','stroke-width':2},g)}E('circle',{cx:x,cy:y,r:r*.16,fill:'#555'},g)};
 const cloud=(x,y,s)=>{[[0,0,16],[16,-6,20],[34,0,16],[18,6,16]].forEach(c=>E('circle',{cx:x+c[0]*s,cy:y+c[1]*s,r:c[2]*s,fill:'#fff',opacity:.95},g))};
 function draw(){g.innerHTML='';const out=f(p);const gy=H*.68,x0=70,x1=W-60,d=p.d/10,cx=x0+(x1-x0-100)*d*tt+60;
E('rect',{x:0,y:0,width:W,height:gy,fill:GR('wlW','#d7ecff','#f4faff')},g);E('rect',{x:0,y:gy-10,width:W,height:H-gy+10,fill:GR('flW','#b8bec9','#8c93a0')},g);
for(let k=0;k<10;k++)E('rect',{x:k*(W/10)+8,y:H*.3,width:W/10-16,height:H*.2,rx:4,fill:'#fff',opacity:.4},g);
// ruler on floor
E('rect',{x:x0,y:gy+14,width:x1-x0-40,height:20,fill:'#ffe8a3',stroke:'#b8862b',"stroke-width":2},g);for(let k=0;k<=10;k++){const x=x0+(x1-x0-40)*k/10;E('line',{x1:x,y1:gy+14,x2:x,y2:gy+(k%5?24:30),stroke:'#7a5a1a',"stroke-width":2},g);if(k%2==0)T(g,x,gy+48,k+' m',{'font-size':12,'font-weight':900,fill:'#17402a'})}
// start line + trail
E('line',{x1:x0+60,y1:gy-6,x2:x0+60,y2:gy+36,stroke:'#e0453a',"stroke-width":3,"stroke-dasharray":'4 3'},g);
E('line',{x1:x0+60,y1:gy+4,x2:cx,y2:gy+4,stroke:'#3fae4b',"stroke-width":4,opacity:.7},g);
sh(cx+20,gy+8,50);
// crate
const cs=44+p.F/10;E('rect',{x:cx,y:gy+4-cs,width:cs+10,height:cs,fill:GR('crW','#d9a066','#a86f32'),stroke:'#6a4012',"stroke-width":3},g);E('line',{x1:cx,y1:gy+4-cs,x2:cx+cs+10,y2:gy+4,stroke:'#6a4012',"stroke-width":3},g);E('line',{x1:cx+cs+10,y1:gy+4-cs,x2:cx,y2:gy+4,stroke:'#6a4012',"stroke-width":3},g);
// person
const px=cx-46;E('line',{x1:px+2,y1:gy-36,x2:px-6,y2:gy+6,stroke:'#2b3a67',"stroke-width":9,"stroke-linecap":'round'},g);E('line',{x1:px+8,y1:gy-36,x2:px+22,y2:gy+6,stroke:'#2b3a67',"stroke-width":9,"stroke-linecap":'round'},g);
E('path',{d:`M${px-4} ${gy-38} L${px+16} ${gy-76} L${px+28} ${gy-70} L${px+10} ${gy-34}Z`,fill:'#3fae4b'},g);E('circle',{cx:px+26,cy:gy-88,r:12,fill:'#e8b48a'},g);E('path',{d:`M${px+14} ${gy-92} Q${px+26} ${gy-106} ${px+38} ${gy-92}`,fill:'#2a1a10'},g);
E('line',{x1:px+24,y1:gy-66,x2:cx-2,y2:gy-cs*.5,stroke:'#e8b48a',"stroke-width":7,"stroke-linecap":'round'},g);
if(p.F>120&&tt<1)E('path',{d:`M${px+40} ${gy-98} q3 6 0 9`,stroke:'#58b8ff',"stroke-width":3,fill:'none'},g);
// force arrow
const al=14+p.F*.3,ay=gy-cs-30;E('line',{x1:cx-al,y1:ay,x2:cx+2,y2:ay,stroke:'#e0453a',"stroke-width":7,"stroke-linecap":'round'},g);E('polygon',{points:`${cx},${ay-9} ${cx+14},${ay} ${cx},${ay+9}`,fill:'#e0453a'},g);T(g,cx-al/2,ay-10,p.F+' N',{'font-size':14,'font-weight':900,fill:'#b3261e'});
T(g,W/2,H*.9,'Work = '+p.F+' N × '+p.d+' m = '+out+' J',{'font-size':P?15:17,'font-weight':900,fill:'#17402a'});
}
 function tbl(){const t=api.ctrl.querySelector('#tb');if(t)t.innerHTML=runs.slice(-4).map(r=>'<div>'+r+'</div>').join('')}
 sc.set=(i,v)=>{p[PR[i].k]=v;const s=api.ctrl.querySelector('#s'+i);if(s)s.value=v;const l=api.ctrl.querySelector('#l'+i);if(l)l.textContent=v+' '+PR[i].unit;if(!busy){tt=1;draw()}};
 sc.run=async()=>{if(busy)return;busy=true;const out=f(p);for(let i=0;i<=20;i++){tt=i/20;draw();await sc.sleep(55)}tt=1;draw();busy=false;
  const o=+out.toFixed(DEC);const row=PR.map(q=>q.label+' '+p[q.k]+' '+q.unit).join(', ')+' → '+OL+' '+o+' '+UNIT;runs.push(row);tbl();
  if(chal){if(Math.abs(out-TARGET)<=TOL)api.solved();else api.nope('You got '+o+' '+UNIT+'. '+(out<TARGET?'Too low':'Too high')+', aim for '+TARGET+' '+UNIT+'.')}
  else{seen.add(o);sc.say(p.F+' N × '+p.d+' m = '+out+' J of work.','ok');L.snd.pop&&L.snd.pop();if(seen.size>=3){api.award('did');api.ready()}}};
 api.ctrl.innerHTML='<p style="margin:0 0 4px;font-size:14px">'+(chal?'<b>Challenge:</b> get <b>'+TARGET+' '+UNIT+'</b>. ':'<b>Change the sliders and press Run.</b> Try at least three different runs. ')+'</p>'+PR.map((q,i)=>'<label style="display:block;font-size:14px;margin:2px 0">'+q.label+': <b id="l'+i+'">'+q.v+' '+q.unit+'</b><br><input type="range" id="s'+i+'" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+q.v+'" style="width:100%"></label>').join('')+'<div class="row"><button class="pri" id="go">Run ▶</button></div><div id="tb" style="font-size:12px;margin-top:4px"></div>';
 PR.forEach((q,i)=>api.ctrl.querySelector('#s'+i).oninput=e=>sc.set(i,+e.target.value));
 api.ctrl.querySelector('#go').onclick=()=>sc.run();
 draw();sc.say(chal?'Find the right values, then press Run.':'Pick values and press Run.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D crate pushed along the floor: work = force x distance.'});
 const P=sc.portrait;
 const PR=[{k:"F",label:"Force",min:10,max:200,step:10,v:50,unit:"N"},{k:"d",label:"Distance",min:1,max:10,step:1,v:4,unit:"m"}],TARGET=500,TOL=1,DEC=0,UNIT="J",OL="Work done";
 const f=p=>(p.F*p.d);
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
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#fff 0%,#eef1fa 55%,#d3dbee 100%)'});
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
  BOX(14*SX,.3,3.2,0xcdb590,0,-.15,0);
  for(let k=0;k<=10;k++)BOX(.05,.04,.5,0x6b5a3a,(-5.5+k*1.0)*SX,.02,1.2);
  const cr=new T.Group();pivot.add(cr);BOX(1.2,1.0,1.2,0xb7824a,0,.5,0,cr);BOX(1.24,.08,1.24,0x8a5a2a,0,.1,0,cr);BOX(1.24,.08,1.24,0x8a5a2a,0,.9,0,cr);BOX(.08,1.0,1.24,0x8a5a2a,.0,.5,0,cr);
  const arr=new T.Group();pivot.add(arr);const sh=CY(.1,1,0xe5534b,0,0,0,arr);sh.rotation.z=Math.PI/2;const hd=CO(.24,.5,0xe5534b,0,0,0,arr);hd.rotation.z=-Math.PI/2;
  const flag=BOX(.06,.9,.06,0x333,0,.45,1.4);BOX(.5,.28,.04,0x2e9d5b,.0,.8,1.4,flag);
  FDd=15;FDp=27;FC=V(0,.4,0);
  upd=()=>{const dm=.9*SX,x0=-5*SX,x=x0+p.d*dm*shown;cr.position.set(x,0,0);const len=.3+p.F/200*2.6;sh.scale.y=len;sh.position.set(x-.62-len/2-.05,.5,0);hd.position.set(x-.62-.02,.5,0);flag.position.set(x0+p.d*dm+.8*SX,.45,1.4)};
  pillTxt=()=>shown>=1?(p.F+' N × '+p.d+' m = '+(p.F*p.d)+' J of work'):('Force '+p.F+' N, distance '+p.d+' m  (green flag = finish)');

  const FD=P?FDp:FDd,FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  let clock=0;
  w.loops.push((dt)=>{clock+=dt;upd(clock,dt);pill.textContent=pillTxt()});
  function apply(i,v){p[PR[i].k]=v;const s=qq('#s'+i);if(s)s.value=v;const l=qq('#l'+i);if(l)l.textContent=v+' '+PR[i].unit}
    {const hs=[];const hm=()=>new T.MeshStandardMaterial({color:0xffc233,emissive:0xff9a00,emissiveIntensity:.6,roughness:.3});
   function handle(i,posFn,valFn,text){const g=new T.Group();pivot.add(g);const s=new T.Mesh(new T.SphereGeometry(.26,18,14),hm());g.add(s);const ring=new T.Mesh(new T.TorusGeometry(.42,.04,8,28),hm());ring.rotation.x=Math.PI/2;g.add(ring);
    const hit=new T.Mesh(new T.SphereGeometry(.9,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.userData.hnd=hs.length;g.add(hit);
    const lb=document.createElement('div');lb.style.cssText='position:absolute;transform:translate(-50%,0);font:800 '+(P?11:12)+'px system-ui;color:#2b2350;background:#fff;border:2px solid #ffc233;border-radius:10px;padding:0 7px;pointer-events:none;z-index:6;white-space:nowrap';lb.textContent=text;w.wrap.appendChild(lb);
    hs.push({g,hit,i,posFn,valFn,lb,s})}
   const cx_=()=>-5*SX+p.d*.9*SX*shown;handle(1,()=>V(-5*SX+p.d*.9*SX+.8*SX,1.5,1.4),lp=>(lp.x-.8*SX+5*SX)/(.9*SX),'drag: distance');handle(0,()=>V(cx_()-.1,1.9+(p.F-10)/190*1.6,0),lp=>10+(lp.y-1.9)/1.6*190,'drag up: force');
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
    else{seen.add(o);sc.say(p.F+' N × '+p.d+' m = '+out+' J of work.','ok');L.snd.pop&&L.snd.pop();if(seen.size>=3){api.award('did');api.ready()}}}};
  stage._w3=w;sc.say(chal?'Find the right values, then press Run.':'Pick values and press Run.');ready()}
};

QLab.register({
id:'c10_work',code:'10-P5',title:"Work: force times distance",grade:10,subject:'Physics',emoji:'📦',
hook:{title:"Pushing a wall with all your might does no work. Why?",text:"In science, work is done only when a force moves something. Push a crate with different forces over different distances."},
prior:"You know that pushing or lifting heavy things is tiring.",
guess:{q:"You push a heavy wall hard but it does not move. The work you do is…",options:["large", "zero", "negative", "infinite"],answer:1,hint:"Work needs movement.",after:"Push the crate."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.run(),"Run with the starting values.",1600],[S=>{S.set(0,105);S.run()},'Change a value and run again.',1800]],
why:["<span class=\"word\">Work</span> = force × distance moved in the direction of the force: W = F × d.", "Work is measured in joules. 1 J is the work done by 1 N moving something 1 m.", "No movement means no work, however hard you push.", "<span class=\"word\">Power</span> is the rate of doing work: P = W ÷ t, in watts."],
check:[{q:"Pushing 20 N over 3 m does…",options:["23 J", "60 J", "6.7 J", "17 J"],answer:1,why:"20 × 3.",hint:"Multiply."},
 {q:"Which does NO work in science?",options:["Pushing a car that moves", "Holding a heavy bag still", "Lifting a book", "Climbing stairs"],answer:1,why:"No distance, no work.",hint:"Standing."},
 {q:"The unit of work is the…",options:["newton", "joule", "watt", "kg"],answer:1,why:"Joule.",hint:"J."}],
challenge:{text:"Do exactly <b>500 J</b> of work. Choose the force and the distance.",win:"Force × distance = 500, for example 100 N × 5 m or 50 N × 10 m."},
real:["A crane does work against gravity lifting loads.", "A lift motor is rated in watts (power).", "A food label gives energy in kilojoules."],
words:{"Work": "Force × distance moved: the energy transferred.", "Joule": "Unit of work and energy.", "Power": "Work done per second.", "Watt": "The unit of power: 1 J per second."}
});
})();
