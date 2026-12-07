(function(){
const build2=function(api){
 const L=QLab.lab,chal=!!api.challenge,E=L.E,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(api.stage,{alt:'Rutherford gold foil apparatus: alpha source in a lead box, thin gold foil in a vacuum chamber and a glowing zinc sulphide screen'});
 const W=sc.W,H=sc.H,P=sc.portrait,cx=P?252:410,cy=P?236:222,R=P?112:138,sx=P?50:128,bx=sx+30;
 let n=0,pass=0,small=0,back=0,mode='main',busy=false,zoomed=0;
 const TH=QLab.vt3.T,Mt=VT.M,K_=.024,stage=api.stage;
 const X=x=>(x-W/2)*K_,Zc=y=>(y-cy)*K_;
 const gM=VT.group(),gZ=VT.group(),gP=VT.group();gZ.visible=false;const lbM=[],lbZ=[];
 const lab=(arr,fn,t,css)=>{const l=VT.followLabel(fn);l.textContent=t;l.style.cssText+=';font-weight:700;font-size:11px;white-space:nowrap;'+(css||'');arr.push(l);return l};
 const cxw=X(cx),Rw=R*K_;
 // ---- apparatus
 VT.add(new TH.CylinderGeometry(Rw+.3,Rw+.35,.14,48),Mt(0xcfd6e6,.5,.2),cxw,.07,0,gM);
 VT.add(new TH.CylinderGeometry(Rw-.05,Rw-.05,.05,48),Mt(0xeaf7ff,.6),cxw,.16,0,gM);
 VT.add(new TH.CylinderGeometry(Rw,Rw,.9,48,1,true),VT.glassM(.35),cxw,.6,0,gM);
 const scr=VT.add(new TH.TorusGeometry(Rw-.05,.1,10,64),new TH.MeshBasicMaterial({color:0x7be3a0}),cxw,.3,0,gM);scr.rotation.x=Math.PI/2;
 VT.add(new TH.BoxGeometry(.1,.9,1.9),Mt(0xf2c230,.25,.8),cxw,.6,0,gM);
 lab(lbM,()=>new TH.Vector3(cxw,1.3,-Rw-.15),'Vacuum chamber with glowing screen');
 lab(lbM,()=>new TH.Vector3(cxw,.1,1.25),'Gold foil');
 const lx=X(sx-2);
 VT.add(new TH.BoxGeometry(1.55,.9,1.45),Mt(0x7c869b,.5,.3),lx,.45,0,gM);
 VT.add(new TH.BoxGeometry(.4,.15,.22),Mt(0x2b2350,.6),X(sx+36),.45,0,gM);
 lab(lbM,()=>new TH.Vector3(lx,1.35,0),'☢','font-size:26px');
 lab(lbM,()=>new TH.Vector3(lx,.1,1.2),'Alpha source in lead box');
 {const bx0=X(bx+12),len=cxw-bx0,bm=VT.add(new TH.CylinderGeometry(.018,.018,len,6),new TH.MeshBasicMaterial({color:0x2aa5d8,transparent:true,opacity:.45}),(bx0+cxw)/2,.42,0,gM);bm.rotation.z=Math.PI/2}
 // ---- particles
 const act=[];let raf=0;
 const ring=a=>[cx+(R-4)*Math.cos(a),cy-(R-4)*Math.sin(a)];
 const pm=Mt(0x2aa5d8,.3),rm=Mt(0xe5534b,.3);
 function flash(a){const [x,y]=ring(a),c=VT.add(new TH.SphereGeometry(.2,12,10),new TH.MeshBasicMaterial({color:0xc8ffd8,transparent:true}),X(x),.35,Zc(y),gP),t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/1600);c.scale.setScalar(1+k*1.2);c.material.opacity=1-k;if(k<1)requestAnimationFrame(s);else{c.parent&&c.parent.remove(c);c.geometry.dispose()}})()}
 function spawn(kind){const ph=kind==='pass'?(Math.random()-.5)*.08:kind==='small'?(Math.random()<.5?1:-1)*(.2+Math.random()*.5):Math.PI+(Math.random()<.5?1:-1)*(.35+Math.random()*.5);
  const dot=VT.add(new TH.SphereGeometry(.11,10,8),kind==='back'?rm:pm,X(bx+12),.42,Zc(cy),gP);act.push({dot,kind,ph,t0:performance.now(),x:bx+12,y:cy})}
 const V=.62;
 function loop(now){for(let i=act.length-1;i>=0;i--){const p=act[i],d=(now-p.t0)*V,L1=cx-(bx+12);let x,y;
   if(d<0){continue}
   if(d<L1){x=bx+12+d;y=cy}else{const e=d-L1,L2=R-6;if(e>=L2){flash(p.ph);if(p.kind==='pass')pass++;else if(p.kind==='small')small++;else back++;p.dot.parent&&p.dot.parent.remove(p.dot);act.splice(i,1);if(!act.length){stat();coach()}continue}x=cx+e*Math.cos(p.ph);y=cy-e*Math.sin(p.ph)}
   p.dot.position.set(X(x),.42,Zc(y))}
  if(act.length&&stage.isConnected){raf=requestAnimationFrame(loop);}else raf=0}
 sc.fire=async k=>{if(mode!=='main'||busy)return;busy=true;const gap=Math.max(5,Math.min(70,1300/k));
  for(let i=0;i<k;i++){const r=Math.random();spawn(r<.015?'back':r<.06?'small':'pass');n++;stat();if(!raf)raf=requestAnimationFrame(loop);await sc.sleep(gap);if(!stage.isConnected)return}
  await sc.sleep(900);busy=false;stat();coach()};
 function coach(){if(n>=10&&n<60&&back===0)api.coach('info','Look!','Almost all went straight through. The atom is mostly empty space.');
  else if(back>=1&&!coach.b){coach.b=1;api.coach('warn','One bounced back!','Something small and heavy must be in the middle. Keep firing to see how rare it is.')}
  if(!chal&&n>=500&&back>=1){api.award('did');api.ready()}}
 // ---- zoom view: inside one atom
 const zx=P?228:420,zy=P?236:222,R2=P?112:138;let aim=P?34:46,zbusy=false,lastAng=0,tube=null;
 gZ.position.set(X(zx),0,0);
 VT.add(new TH.BoxGeometry((R2*2+96)*K_,.12,(R2*2+36)*K_),Mt(0x10163a,.6),0,.06,0,gZ);
 VT.add(new TH.CylinderGeometry(R2*K_,R2*K_,.04,48),Mt(0x1d2a66,.7),0,.14,0,gZ);
 {const rg=VT.add(new TH.TorusGeometry(R2*K_,.03,6,64),new TH.MeshBasicMaterial({color:0x7a8cff}),0,.17,0,gZ);rg.rotation.x=Math.PI/2}
 const orb=new TH.Group();gZ.add(orb);[0,1,2].forEach(i=>{const a=i*2.094;VT.add(new TH.SphereGeometry(.11,10,8),new TH.MeshBasicMaterial({color:0x6fc3ff}),Math.cos(a)*R2*.82*K_,.3,Math.sin(a)*R2*.82*K_,orb)});
 VT.loop(()=>{if(gZ.visible)orb.rotation.y+=.012});
 VT.add(new TH.SphereGeometry(.42,16,12),new TH.MeshBasicMaterial({color:0xff6b5e,transparent:true,opacity:.22}),0,.3,0,gZ);
 VT.add(new TH.SphereGeometry(.2,16,12),Mt(0xff4d3d,.3),0,.3,0,gZ);
 const dk='background:#10163acc;padding:2px 8px;border-radius:8px;';
 lab(lbZ,()=>new TH.Vector3(X(zx),.5,-R2*K_-.9),'Inside one gold atom (zoomed in a lot)',dk+'color:#fff');
 lab(lbZ,()=>new TH.Vector3(X(zx)+.8,.8,-.2),'nucleus',dk+'color:#ffb3ab');
 lab(lbZ,()=>new TH.Vector3(X(zx),.5,R2*K_+.9),'electrons (tiny) and mostly empty space',dk+'color:#b9c4ff');
 const x0=zx-R2-30,xe=zx+R2+30;
 const aimLn=VT.add(new TH.BoxGeometry((xe-x0)*K_,.03,.03),new TH.MeshBasicMaterial({color:0x2aa5d8}),0,.25,aim*K_,gZ);
 const hand=VT.add(new TH.SphereGeometry(.4,16,12),Mt(0x2aa5d8,.3),(x0-zx)*K_,.3,aim*K_,gZ);
 lab(lbZ,()=>{const v=new TH.Vector3();hand.getWorldPosition(v);v.y+=.5;return v},'α','font-size:15px;color:#fff;'+dk);
 const par=VT.add(new TH.SphereGeometry(.13,12,10),Mt(0xffd23f,.3),0,.3,0,gZ);par.visible=false;
 lbZ.forEach(l=>l.style.display='none');
 function setAim(v){aim=Math.max(-R2*.95,Math.min(R2*.95,v));hand.position.z=aim*K_;aimLn.position.z=aim*K_;const s=api.ctrl.querySelector('#am');if(s)s.value=Math.round(aim)}
 {const w=VT.w;let base=w.draggables||[];Object.defineProperty(w,'draggables',{get:()=>gZ.visible?[...base,hand]:base,set:v=>{base=v},configurable:true});
  const og=w.onGrab,om=w.onMove,od=w.onDrop;let dh=false,mv=false;
  w.onGrab=(hit,e)=>{if(gZ.visible&&hit.object===hand){if(zbusy)return false;dh=true;mv=false;return true}return og?og(hit,e):false};
  w.onMove=(ray,e)=>{if(!dh){om&&om(ray,e);return}gZ.updateMatrixWorld(true);const n=new TH.Vector3(0,1,0).transformDirection(gZ.matrixWorld),p0=gZ.localToWorld(new TH.Vector3(0,.3,0)),R_=ray.ray,dn=R_.direction.dot(n);if(Math.abs(dn)<1e-4)return;const tq=p0.clone().sub(R_.origin).dot(n)/dn,pt=R_.origin.clone().add(R_.direction.clone().multiplyScalar(tq)),lp=gZ.worldToLocal(pt);mv=true;setAim(lp.z/K_)};
  w.dbgHand=()=>w.toScreen(w.local(hand.position.clone().add(gZ.position)));
  w.onDrop=()=>{if(dh){dh=false;if(mv)sc.zoomFire()}else od&&od()}}
 function track(b){const K=375,v0=5;let x=-R2-30,y=b,vx=v0,vy=0,pts=[[zx+x,zy+y]],st=0;
  while(st++<6000){const r2=x*x+y*y+9,r3=r2*Math.sqrt(r2),ax=K*x/r3,ay=K*y/r3;vx+=ax*.5;vy+=ay*.5;x+=vx*.5;y+=vy*.5;if(st%3===0)pts.push([zx+x,zy+y]);if(st>40&&(x*x+y*y>(R2+60)**2))break}
  const ang=Math.abs(Math.atan2(vy,vx))*180/Math.PI;pts.push([zx+x,zy+y]);return{pts,ang}}
 sc.zoomFire=async(b)=>{if(zbusy)return;zbusy=true;if(b!=null)setAim(b);const {pts,ang}=track(aim);
  if(tube){tube.parent&&tube.parent.remove(tube);tube.geometry.dispose();tube=null}
  const sel=pts.filter((p,i)=>i%5===0||i===pts.length-1).map(p=>new TH.Vector3((p[0]-zx)*K_,.3,(p[1]-zy)*K_));
  const crv=new TH.CatmullRomCurve3(sel);tube=VT.add(new TH.TubeGeometry(crv,sel.length*2,.045,5,false),new TH.MeshBasicMaterial({color:0xe5534b}),0,0,0,gZ);const tot=tube.geometry.index.count;tube.geometry.setDrawRange(0,0);par.visible=true;
  const t0=performance.now(),dur=1700;await new Promise(res=>{const f=now=>{const u=Math.max(0,Math.min(1,(now-t0)/dur));tube.geometry.setDrawRange(0,Math.floor(u*tot/30)*30);{const fi=u*(sel.length-1),i0=Math.floor(fi),i1=Math.min(sel.length-1,i0+1),w=fi-i0,A=sel[i0],B=sel[i1];par.position.set(A.x+(B.x-A.x)*w,.3,A.z+(B.z-A.z)*w)}u<1&&stage.isConnected?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
  zoomed++;const a=Math.round(ang);sc.say(a<10?`Bent only ${a}°. Far from the nucleus the particle hardly notices it.`:a>140?`Bent ${a}°! Almost bounced straight back. A direct hit on the nucleus!`:`Bent ${a}°. The closer to the nucleus, the more it turns.`,a>140?'ok':'');L.snd.ok&&L.snd.ok();zbusy=false;lastAng=Math.max(lastAng,a)};
 // ---- views and controls
 function view(m){mode=m;gM.visible=gP.visible=m==='main';gZ.visible=m==='zoom';lbM.forEach(l=>l.style.display=m==='main'?'':'none');lbZ.forEach(l=>l.style.display=m==='zoom'?'':'none');ctrl()}
 sc.view=view;
 function stat(){const q=s=>api.ctrl.querySelector(s);if(!q('#a'))return;q('#a').textContent=n;q('#b').textContent=pass;q('#c').textContent=small;q('#d').textContent=back}
 function ctrl(){
  if(mode==='main')api.ctrl.innerHTML=`<div class="row" style="flex-wrap:wrap"><button class="pri" id="f10">☢️ Fire 10</button><button class="pri" id="f100">☢️ Fire 100</button><button id="zm">🔍 Look inside the atom</button></div><p>Fired: <b id="a"></b> · Straight through: <b id="b"></b> · Bent a little: <b id="c"></b> · Bounced back: <b id="d"></b></p><p style="font-size:12px;color:#55688a">Simplified so you can see the rare events. In the real experiment only about 1 in 8000 bounced back.</p>${chal?'<p><b>The few particles that bounced back show the atom has…</b></p><div class="row" id="ch" style="flex-wrap:wrap"><button data-a="a">A tiny, dense, positive nucleus</button><button data-a="b">A smooth positive jelly</button><button data-a="c">No electrons</button></div>':''}`;
  else api.ctrl.innerHTML=`<p style="margin:0">Drag the blue α up or down and let go to fire (or use the slider). Try aiming right at the nucleus.</p><input type="range" id="am" min="${-Math.round(R2*.95)}" max="${Math.round(R2*.95)}" value="${Math.round(aim)}" style="width:100%"><div class="row" style="flex-wrap:wrap"><button class="pri" id="zf">☢️ Fire this particle</button><button id="zb">↩ Back to the machine</button></div>`;
  const q=s=>api.ctrl.querySelector(s);
  if(mode==='main'){q('#f10').onclick=()=>sc.fire(10);q('#f100').onclick=()=>sc.fire(100);q('#zm').onclick=()=>view('zoom');stat();
   if(chal)q('#ch').querySelectorAll('button').forEach(b=>b.onclick=()=>b.dataset.a==='a'?api.solved():api.nope(b.dataset.a==='b'?'Jelly could not make a fast particle bounce back. Something small and heavy must be in the middle.':'The bounce is about a positive particle meeting something positive and dense. Electrons are very light.'))}
  else{q('#am').oninput=e=>setAim(+e.target.value);q('#zf').onclick=()=>sc.zoomFire();q('#zb').onclick=()=>view('main')}}
 sc.say('Tap FIRE. Alpha particles shoot at the gold foil. Green flashes show where they land.');
 ctrl()};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'Rutherford gold foil apparatus: alpha source in a lead box, thin gold foil in a vacuum chamber and a glowing zinc sulphide screen'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:222,tilt:.6});QLab.vt3.cur=vt;vt.frame(sc0.portrait?26:22,.3);
  const ov={vessel:vt.vessel,tool:vt.tool,burner:vt.burner,puff:vt.puff,flash:vt.flash,deselect:vt.deselect,select:vt.select};
  const s3=new Proxy(sc0,{get:(t,k)=>k in ov?ov[k]:t[k],set:(t,k,v)=>{t[k]=v;return true}});
  const orig=L.scene;L.scene=()=>s3;
  try{build2(api)}finally{L.scene=orig}
  sc0.auto2=vt.auto;sc0.auto=vt.auto;
  w.toolScreen=i=>w.toScreen(w.local(vt.tools[i].g.position));w.vesselScreen=i=>w.toScreen(w.local(vt.vessels[i].g.position.clone().add(new T.Vector3(0,vt.vessels[i].hh*.6,0))));
  w.dbg=()=>({tools:vt.tools.length,vessels:vt.vessels.length,busy:vt.tools.map(t=>t.busy)});
  stage._w3=w;stage._vt=vt;ready();
 }).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
};
QLab.register({
id:'c9_rutherford',code:'9-C2',title:"Rutherford's gold foil: finding the nucleus",grade:9,subject:'Chemistry',emoji:'☢️',
hook:{title:'What is inside an atom? In 1909 scientists fired tiny particles at gold foil to find out.',text:'You will repeat their experiment. What the particles do tells you what the atom looks like inside.'},
prior:'Know that atoms are tiny and that alpha particles are small positively charged particles.',
guess:{q:'If an atom were a smooth ball of positive jelly, what would fast alpha particles do when fired through a thin gold foil?',options:['Mostly bounce straight back','Mostly pass straight through','All stop inside the foil','All turn at right angles'],answer:1,hint:'Smooth jelly is a weak obstacle for a fast particle.',after:'Now fire real particles and compare.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.fire(10),'Fire 10 particles at the gold foil. Almost all go straight through.',1500],[S=>S.fire(190),'Fire 190 more. A few bend a little.',1800],[S=>S.fire(300),'Now and then one bounces right back! That is very rare.',1500],[S=>S.view('zoom'),'Look inside one atom. Most of it is empty space.',1200],[S=>S.zoomFire(2),'Aim at the tiny nucleus. The particle is thrown straight back.',1500]],
why:['<b>Most particles went straight through</b>. So the atom is mostly <b>empty space</b>.','<b>A few bent</b> and a <b>very few bounced back</b>. Something small, heavy and positive must be in the middle to repel them.','That something is the <span class="word">nucleus</span>. It is about 100,000 times smaller than the atom but holds nearly all the mass.','Electrons move around the nucleus in the empty space. This is <b>Rutherford\'s nuclear model</b> (1911).'],
check:[{q:'Most alpha particles passed straight through the foil. What does this show?',options:['Atoms are solid','Atoms are mostly empty space','Gold is liquid','Alpha particles are huge'],answer:1,why:'If atoms were solid, most would be blocked.',hint:'Look at how many went through.'},
 {q:'A few particles bounced back. This shows the nucleus is…',options:['Large and soft','Small, dense and positive','Negative','Empty'],answer:1,why:'Only a tiny dense positive centre could turn a particle round.',hint:'Positive repels positive.'},
 {q:'Where is most of the mass of an atom?',options:['In the empty space','In the electrons','In the nucleus','Spread evenly'],answer:2,why:'The nucleus holds protons and neutrons, which are heavy.',hint:'The dense centre.'}],
challenge:{text:'The rare particles that <b>bounced back</b> show what about the atom?',win:'A tiny, dense, positive nucleus. That was Rutherford\'s big discovery.'},
real:['Nuclear power stations use energy from nuclei.','Smoke detectors contain a source of alpha particles.','Cancer treatment uses radiation from nuclei.'],
words:{Nucleus:'The tiny dense centre of an atom.','Alpha particle':'A fast positive particle, a helium nucleus.',Atom:'The smallest unit of an element.','Empty space':'Most of the volume of an atom.'}
});
})();
