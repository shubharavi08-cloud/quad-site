(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge;
 const sc=L.scene(api.stage,{alt:"Interactive experiment: Energy: the swinging pendulum"});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const PR=[{k:"h",label:"Release height",min:0.1,max:1,step:0.05,v:0.5,unit:"m"},{k:"m",label:"Mass",min:1,max:5,step:1,v:2,unit:"kg"}],TARGET=3,TOL=0.12,DEC=2,UNIT="m/s",OL="Speed at the bottom";
 const p={};PR.forEach(q=>p[q.k]=q.v);
 const g=E('g',{},sc.gMain);let tt=1,busy=false,runs=[],seen=new Set();
 const f=p=>(Math.sqrt(2*9.8*p.h));
 const T=(g,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:''},o||{}),g);e.textContent=t;return e};
 const svg=g.ownerSVGElement;let defs=svg.querySelector('defs')||E('defs',{},svg);
 const GR=(id,a,b,h)=>{if(!svg.querySelector('#'+id)){const l=E('linearGradient',{id,x1:0,y1:0,x2:h?1:0,y2:h?0:1},defs);E('stop',{offset:'0%','stop-color':a},l);E('stop',{offset:'100%','stop-color':b},l)}return 'url(#'+id+')'};
 const RG=(id,a,b)=>{if(!svg.querySelector('#'+id)){const l=E('radialGradient',{id,cx:'35%',cy:'30%',r:'70%'},defs);E('stop',{offset:'0%','stop-color':a},l);E('stop',{offset:'100%','stop-color':b},l)}return 'url(#'+id+')'};
 const sh=(x,y,w)=>E('ellipse',{cx:x,cy:y,rx:w,ry:w*.2,fill:'rgba(0,0,0,.25)'},g);
 const wheel=(x,y,r,rot)=>{E('circle',{cx:x,cy:y,r,fill:'#222'},g);E('circle',{cx:x,cy:y,r:r*.58,fill:'#d5dbe3'},g);for(let k=0;k<5;k++){const a=rot+k*1.2566;E('line',{x1:x,y1:y,x2:x+Math.cos(a)*r*.55,y2:y+Math.sin(a)*r*.55,stroke:'#7b8493','stroke-width':2},g)}E('circle',{cx:x,cy:y,r:r*.16,fill:'#555'},g)};
 const cloud=(x,y,s)=>{[[0,0,16],[16,-6,20],[34,0,16],[18,6,16]].forEach(c=>E('circle',{cx:x+c[0]*s,cy:y+c[1]*s,r:c[2]*s,fill:'#fff',opacity:.95},g))};
 function draw(){g.innerHTML='';const out=f(p);const px=W/2-(P?20:40),py=H*.27,Lr=H*.38,fl=H*.82;
E('rect',{x:0,y:0,width:W,height:fl,fill:GR('wallE','#fdf1d8','#f6dca5')},g);E('rect',{x:0,y:fl,width:W,height:H-fl,fill:GR('flE','#c68a4e','#9a6532')},g);
// stand
E('rect',{x:px-86,y:py-8,width:172,height:12,rx:4,fill:'#8a5a2a'},g);E('rect',{x:px-86,y:py-8,width:12,height:fl-py+8,fill:'#7a4d22'},g);E('rect',{x:px+74,y:py-8,width:12,height:fl-py+8,fill:'#7a4d22'},g);E('rect',{x:px-100,y:fl-6,width:200,height:12,rx:4,fill:'#6b4220'},g);
const ang=Math.acos(1-p.h),a=ang*Math.cos(tt*Math.PI/2),bx=px+Lr*Math.sin(a),by=py+Lr*Math.cos(a),r=11+p.m*2.2;
// protractor arc & release marker
E('path',{d:`M${px-Lr*Math.sin(ang)} ${py+Lr*Math.cos(ang)} A${Lr} ${Lr} 0 0 0 ${px+Lr*Math.sin(ang)} ${py+Lr*Math.cos(ang)}`,fill:'none',stroke:'#c9a25f',"stroke-width":2,"stroke-dasharray":'5 5'},g);
const rbx=px-Lr*Math.sin(ang),rby=py+Lr*Math.cos(ang);E('circle',{cx:rbx,cy:rby,r:r,fill:'none',stroke:'#9aa6b5',"stroke-dasharray":'4 4',"stroke-width":2},g);
// height marker
const low=py+Lr;E('line',{x1:px-Lr*Math.sin(ang)-r-12,y1:rby,x2:px-Lr*Math.sin(ang)-r-12,y2:low,stroke:'#3b82f6',"stroke-width":3},g);E('line',{x1:px-Lr*Math.sin(ang)-r-18,y1:rby,x2:px-Lr*Math.sin(ang)-r-6,y2:rby,stroke:'#3b82f6',"stroke-width":3},g);E('line',{x1:px-Lr*Math.sin(ang)-r-18,y1:low,x2:px-Lr*Math.sin(ang)-r-6,y2:low,stroke:'#3b82f6',"stroke-width":3},g);
T(g,px-Lr*Math.sin(ang)-r-40,(rby+low)/2+4,p.h.toFixed(2)+' m',{'font-size':13,'font-weight':900,fill:'#1d4ed8'});
sh(px,fl+10,40+r);
E('line',{x1:px,y1:py,x2:bx,y2:by,stroke:'#4b5563',"stroke-width":3},g);E('circle',{cx:px,cy:py,r:5,fill:'#333'},g);
E('circle',{cx:bx,cy:by,r:r,fill:RG('bobE','#fde7a1','#c47a08'),stroke:'#8a5600',"stroke-width":2},g);E('circle',{cx:bx,cy:by,r:r*.22,fill:'#fff',opacity:.5},g);T(g,bx,by+4,p.m+'kg',{'font-size':10,'font-weight':900,fill:'#4a2e00'});
// energy bars
const hh=Math.min(1,p.h);const tot=p.m*9.8*p.h,pe=p.m*9.8*(1-Math.cos(a)),ke=Math.max(0,tot-pe),mx=5*9.8,sx=W-(P?80:110),by0=H*.68,bh=H*.4;
E('rect',{x:sx-44,y:by0-bh,width:92,height:bh,rx:6,fill:'rgba(255,255,255,.7)',stroke:'#c9a25f'},g);
E('rect',{x:sx-34,y:by0-bh*Math.min(1,pe/mx),width:30,height:Math.max(1,bh*Math.min(1,pe/mx)),rx:3,fill:'#3b82f6'},g);E('rect',{x:sx+4,y:by0-bh*Math.min(1,ke/mx),width:30,height:Math.max(1,bh*Math.min(1,ke/mx)),rx:3,fill:'#e0453a'},g);
T(g,sx-19,by0+16,'PE '+pe.toFixed(1),{'font-size':11,'font-weight':900,fill:'#1d4ed8'});T(g,sx+19,by0+16,'KE '+ke.toFixed(1),{'font-size':11,'font-weight':900,fill:'#b3261e'});T(g,sx,by0-bh-8,'Energy (J)',{'font-size':12,'font-weight':900,fill:'#4a2e00'});
T(g,W/2,H*.95,'Speed at the bottom: '+out.toFixed(2)+' m/s',{'font-size':P?14:16,'font-weight':900,fill:'#17402a'});
}
 function tbl(){const t=api.ctrl.querySelector('#tb');if(t)t.innerHTML=runs.slice(-4).map(r=>'<div>'+r+'</div>').join('')}
 sc.set=(i,v)=>{p[PR[i].k]=v;const s=api.ctrl.querySelector('#s'+i);if(s)s.value=v;const l=api.ctrl.querySelector('#l'+i);if(l)l.textContent=v+' '+PR[i].unit;if(!busy){tt=1;draw()}};
 sc.run=async()=>{if(busy)return;busy=true;const out=f(p);for(let i=0;i<=20;i++){tt=i/20;draw();await sc.sleep(55)}tt=1;draw();busy=false;
  const o=+out.toFixed(DEC);const row=PR.map(q=>q.label+' '+p[q.k]+' '+q.unit).join(', ')+' → '+OL+' '+o+' '+UNIT;runs.push(row);tbl();
  if(chal){if(Math.abs(out-TARGET)<=TOL)api.solved();else api.nope('You got '+o+' '+UNIT+'. '+(out<TARGET?'Too low':'Too high')+', aim for '+TARGET+' '+UNIT+'.')}
  else{seen.add(o);sc.say('From '+p.h.toFixed(2)+' m the speed at the bottom is '+out.toFixed(2)+' m/s. Potential energy turned into kinetic energy.','ok');L.snd.pop&&L.snd.pop();if(seen.size>=3){api.award('did');api.ready()}}};
 api.ctrl.innerHTML='<p style="margin:0 0 4px;font-size:14px">'+(chal?'<b>Challenge:</b> get <b>'+TARGET+' '+UNIT+'</b>. ':'<b>Change the sliders and press Run.</b> Try at least three different runs. ')+'</p>'+PR.map((q,i)=>'<label style="display:block;font-size:14px;margin:2px 0">'+q.label+': <b id="l'+i+'">'+q.v+' '+q.unit+'</b><br><input type="range" id="s'+i+'" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+q.v+'" style="width:100%"></label>').join('')+'<div class="row"><button class="pri" id="go">Run ▶</button></div><div id="tb" style="font-size:12px;margin-top:4px"></div>';
 PR.forEach((q,i)=>api.ctrl.querySelector('#s'+i).oninput=e=>sc.set(i,+e.target.value));
 api.ctrl.querySelector('#go').onclick=()=>sc.run();
 draw();sc.say(chal?'Find the right values, then press Run.':'Pick values and press Run.');
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D ramp: a ball released from a height reaches a speed at the bottom.'});
 const P=sc.portrait;
 const PR=[{k:"h",label:"Release height",min:0.1,max:1,step:0.05,v:0.5,unit:"m"},{k:"m",label:"Mass",min:1,max:5,step:1,v:2,unit:"kg"}],TARGET=3,TOL=0.12,DEC=2,UNIT="m/s",OL="Speed at the bottom";
 const f=p=>(Math.sqrt(2*9.8*p.h));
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
  
  const HS=P?3.2:3.8,TH=Math.PI/6;pivot.rotation.y=-.3;pivot.rotation.x=.15;
  BOX(14,.3,3,0xcfd6e6,0,-.15,0);
  const ramp=BOX(1,.16,1.6,0xb07a40,0,0,0);const post=BOX(.2,1,.2,0x8a5a2a,0,0,0);const stop=BOX(.3,.5,1.6,0x777e8a,4.2,.25,0);
  const ball=SP(1,M(0xd9534f,.45),0,0,0);const trail=[];
  FDd=12.5;FDp=25;FC=V(.3,1.3,0);
  upd=()=>{const h=p.h*HS,l=h/Math.sin(TH),xb=3.6,xt=xb-l*Math.cos(TH);ramp.scale.x=l;ramp.position.set((xb+xt)/2,h/2,0);ramp.rotation.z=-TH;
   post.scale.y=h;post.position.set(xt-.1,h/2,0);const r=.16+.045*p.m;ball.scale.setScalar(r);
   const s=Math.min(1,shown*shown*1.0),d=l*s;const px=xt+d*Math.cos(TH),py=h-d*Math.sin(TH);ball.position.set(px-Math.sin(TH)*(r+.08)*-0.0+Math.sin(TH)*(r+.08)*1,py+Math.cos(TH)*(r+.08),0);ball.rotation.z=-d/r};
  pillTxt=()=>shown>=1?('From '+p.h.toFixed(2)+' m the speed at the bottom is '+f(p).toFixed(2)+' m/s'):('Release height '+p.h.toFixed(2)+' m, mass '+p.m+' kg');

  const FD=P?FDp:FDd,FULL=()=>w.focus(FC,FD);rb.onclick=FULL;w.resetView=FULL;w.focus(FC,FD,true);
  let clock=0;
  w.loops.push((dt)=>{clock+=dt;upd(clock,dt);pill.textContent=pillTxt()});
  function apply(i,v){p[PR[i].k]=v;const s=qq('#s'+i);if(s)s.value=v;const l=qq('#l'+i);if(l)l.textContent=v+' '+PR[i].unit}
    {const hs=[];const hm=()=>new T.MeshStandardMaterial({color:0xffc233,emissive:0xff9a00,emissiveIntensity:.6,roughness:.3});
   function handle(i,posFn,valFn,text){const g=new T.Group();pivot.add(g);const s=new T.Mesh(new T.SphereGeometry(.26,18,14),hm());g.add(s);const ring=new T.Mesh(new T.TorusGeometry(.42,.04,8,28),hm());ring.rotation.x=Math.PI/2;g.add(ring);
    const hit=new T.Mesh(new T.SphereGeometry(.9,8,6),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.userData.hnd=hs.length;g.add(hit);
    const lb=document.createElement('div');lb.style.cssText='position:absolute;transform:translate(-50%,0);font:800 '+(P?11:12)+'px system-ui;color:#2b2350;background:#fff;border:2px solid #ffc233;border-radius:10px;padding:0 7px;pointer-events:none;z-index:6;white-space:nowrap';lb.textContent=text;w.wrap.appendChild(lb);
    hs.push({g,hit,i,posFn,valFn,lb,s})}
   handle(0,()=>{const h=p.h*HS,l=h/Math.sin(TH);return V(3.6-l*Math.cos(TH)-.2,h+.6,0)},lp=>(lp.y-.6)/HS,'drag: release height');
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
    else{seen.add(o);sc.say('From '+p.h.toFixed(2)+' m the speed at the bottom is '+out.toFixed(2)+' m/s. Potential energy turned into kinetic energy.','ok');L.snd.pop&&L.snd.pop();if(seen.size>=3){api.award('did');api.ready()}}}};
  stage._w3=w;sc.say(chal?'Find the right values, then press Run.':'Pick values and press Run.');ready()}
};

QLab.register({
id:'c10_energy',code:'10-P4',title:"Energy: the swinging pendulum",grade:10,subject:'Physics',emoji:'⚖️',
hook:{title:"A swing is fastest at the bottom and stops at the top. Where does the energy go?",text:"Lift the bob higher to give it more potential energy. It changes into kinetic energy as it swings down."},
prior:"You know that moving things have energy and that lifted things can fall.",
guess:{q:"At the lowest point of a swing, the bob has the most…",options:["potential energy", "kinetic energy", "mass", "weight"],answer:1,hint:"It is moving fastest there.",after:"Release it from different heights."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.run(),"Run with the starting values.",1600],[S=>{S.set(0,0.55);S.run()},'Change a value and run again.',1800]],
why:["<span class=\"word\">Potential energy</span> (PE) = m × g × h. A higher bob stores more.", "<span class=\"word\">Kinetic energy</span> (KE) = ½ m v². At the bottom all PE has become KE.", "Energy is never lost: it changes form. This is the <b>law of conservation of energy</b>.", "Mass does not change the speed at the bottom (v = √(2gh)), but it changes the energy."],
check:[{q:"At the top of the swing the bob has mostly…",options:["kinetic energy", "potential energy", "sound", "none"],answer:1,why:"Highest and slowest.",hint:"Stored."},
 {q:"Energy changes from one form to another but its total…",options:["is lost", "stays the same", "doubles", "vanishes"],answer:1,why:"Conservation.",hint:"Constant."},
 {q:"The unit of energy is the…",options:["newton", "watt", "joule", "pascal"],answer:2,why:"J.",hint:"After Joule."}],
challenge:{text:"Release the bob so that it passes the bottom at <b>3 m/s</b>. How high must it start?",win:"v = √(2gh), so h = v² ÷ 2g ≈ 0.46 m."},
real:["Roller coasters convert height into speed.", "Hydro dams turn the potential energy of water into electricity.", "A swing needs a push each time because some energy becomes heat."],
words:{"Potential energy": "Energy stored because of position or height.", "Kinetic energy": "Energy of motion.", "Joule": "The unit of energy (J).", "Conservation of energy": "Energy cannot be created or destroyed."}
});
})();
