(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A rod carrying current between magnet poles, moving up or down'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const cx=W/2,cy=P?300:235,rg=P?70:80;
 let on=false,Iv=1,Bv=1,pos=0,tgt=0,flags=new Set(),won=false;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const g=E('g',{},sc.gMain);
 function draw(){g.innerHTML='';const mw=P?80:110,mh=P?190:200,mx1=P?20:110,mx2=W-(P?20:110)-mw,my=cy-mh/2;
  const left=Bv>0?['#e5534b','N']:['#2f7fd6','S'],right=Bv>0?['#2f7fd6','S']:['#e5534b','N'];
  E('rect',{x:mx1,y:my,width:mw,height:mh,rx:8,fill:left[0],stroke:'#333','stroke-width':3},g);T(g,mx1+mw/2,cy+9,left[1],{'font-size':32,'font-weight':900,fill:'#fff',class:''});
  E('rect',{x:mx2,y:my,width:mw,height:mh,rx:8,fill:right[0],stroke:'#333','stroke-width':3},g);T(g,mx2+mw/2,cy+9,right[1],{'font-size':32,'font-weight':900,fill:'#fff',class:''});
  for(let k=-2;k<=2;k++){const y=cy+k*38,a=mx1+mw+8,b=mx2-8,dir=Bv;E('line',{x1:a,y1:y,x2:b,y2:y,stroke:'#7d6bd6','stroke-width':2,opacity:.55},g);const ax=dir>0?b:a;E('polygon',{points:`${ax},${y} ${ax-dir*10},${y-5} ${ax-dir*10},${y+5}`,fill:'#7d6bd6',opacity:.7},g)}
  T(g,cx,cy-rg-54-(P?0:0),Bv>0?'Field: N → S':'Field: S → N (flipped)',{'font-size':P?12:14,'font-weight':800,fill:'#5b4bc4',class:''});
  const y=cy+pos;E('line',{x1:cx,y1:cy-rg-20,x2:cx,y2:cy+rg+20,stroke:'#cfd6e6','stroke-width':2,'stroke-dasharray':'5 5'},g);
  E('circle',{cx:cx,cy:y,r:20,fill:on?'#ffc94a':'#d9dde6',stroke:'#555','stroke-width':4},g);
  if(Iv>0){E('circle',{cx:cx,cy:y,r:5,fill:'#222'},g)}else{E('line',{x1:cx-8,y1:y-8,x2:cx+8,y2:y+8,stroke:'#222','stroke-width':4},g);E('line',{x1:cx-8,y1:y+8,x2:cx+8,y2:y-8,stroke:'#222','stroke-width':4},g)}
  T(g,cx-30,y+5,P?(Iv>0?'I ●':'I ✕'):(Iv>0?'current out ●':'current in ✕'),{'font-size':P?12:13,'font-weight':900,fill:'#8a5a00','text-anchor':'end',class:''});
  if(on){const d=Iv*Bv>0?-1:1;E('line',{x1:cx+36,y1:y,x2:cx+36,y2:y+d*44,stroke:'#2e9d5b','stroke-width':6,'stroke-linecap':'round'},g);E('polygon',{points:`${cx+36},${y+d*54} ${cx+28},${y+d*40} ${cx+44},${y+d*40}`,fill:'#2e9d5b'},g);T(g,cx+(P?62:70),y+d*30,'Force',{'font-size':13,'font-weight':900,fill:'#237a47',class:''})}
  api.ctrl.querySelector('#sw')&&(api.ctrl.querySelector('#sw').textContent=on?'⏻ Switch OFF':'⏻ Switch ON');
  const c=api.ctrl.querySelector('#fl');if(c){const t=[['b','Current out, field N→S: rod moves up'],['r','Reverse current: moves down'],['f','Flip magnet: moves down'],['bo','Reverse both: up again']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${flags.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 function step(){if(!stage.isConnected)return;pos+=(tgt-pos)*.12;if(Math.abs(tgt-pos)<.5)pos=tgt;draw();
  if(chal&&!won&&on&&pos>rg-8){won=true;api.solved()}requestAnimationFrame(step)}
 function note(){if(!on)return;const k=Iv>0&&Bv>0?'b':Iv<0&&Bv>0?'r':Iv>0&&Bv<0?'f':'bo';if(!chal&&!flags.has(k)){flags.add(k);if(flags.size===4){api.award('did');api.ready();sc.say('Force direction depends on BOTH the current and the field. Reverse one and it reverses; reverse both and it stays. (Fleming\'s left-hand rule)','ok')}}}
 const aim=()=>{tgt=on?(Iv*Bv>0?-rg:rg):0;note()};
 sc.on=v=>{on=v===undefined?!on:!!v;L.snd.pop&&L.snd.pop();aim();sc.say(on?'Current ON: the rod feels a force.':'Current OFF: no force, the rod returns.')};
 sc.rev=()=>{Iv=-Iv;L.snd.pop&&L.snd.pop();aim();sc.say('Current reversed.')};
 sc.flip=()=>{Bv=-Bv;L.snd.pop&&L.snd.pop();aim();sc.say('Magnet turned round.')};
 sc.rg=rg;
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make the rod move DOWN.</b> Change one thing, then switch on.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Switch on</b>, then <b>reverse the current</b> or <b>flip the magnet</b>. Tick all four.</p>')+'<div class="row"><button class="pri" id="sw">⏻ Switch ON</button><button id="rv">↔ Reverse current</button><button id="fm2">🔄 Flip magnet</button></div>'+(chal?'':'<div id="fl"></div>');
 api.ctrl.querySelector('#sw').onclick=()=>sc.on();api.ctrl.querySelector('#rv').onclick=()=>sc.rev();api.ctrl.querySelector('#fm2').onclick=()=>sc.flip();
 draw();sc.say(chal?'Which one change makes it move down?':'Switch the current on.');step();
};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D rod carrying current between magnet poles, pushed up or down.'});
 const P=sc.portrait;let on=false,Iv=1,Bv=1,flags=new Set(),won=false;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 const q=fn=>(...a)=>{chain=chain.then(async()=>{await rp;if(real&&real[fn])await real[fn](...a)}).catch(()=>{});return chain};
 sc.on=q('on');sc.rev=q('rev');sc.flip=q('flip');
 const qq=x=>api.ctrl.querySelector(x);
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make the rod move DOWN.</b> Change one thing, then switch on.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Switch on</b>, then <b>reverse the current</b> or <b>flip the magnet</b> (tap a magnet too). Tick all four.</p>')+'<div class="row"><button class="pri" id="sw">⏻ Switch ON</button><button id="rv">↔ Reverse current</button><button id="fm2">🔄 Flip magnet</button></div>'+(chal?'':'<div id="fl"></div>');
 qq('#sw').onclick=()=>sc.on();qq('#rv').onclick=()=>sc.rev();qq('#fm2').onclick=()=>sc.flip();
 sc.say('Loading the 3D motor…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 function marks(){qq('#sw')&&(qq('#sw').textContent=on?'⏻ Switch OFF':'⏻ Switch ON');const c=qq('#fl');if(c){const t=[['b','Current out, field N→S: rod moves up'],['r','Reverse current: moves down'],['f','Flip magnet: moves down'],['bo','Reverse both: up again']];c.innerHTML=t.map(x=>`<span style="display:inline-block;margin:2px 8px 2px 0;font-size:13px">${flags.has(x[0])?'✅':'⬜'} ${x[1]}</span>`).join('')}}
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.45});
  const RG=P?1.7:2,MX=P?2.9:3.9;pivot.rotation.y=-.38;pivot.rotation.x=.2;
  const mk=(x,col)=>{const m=new T.Mesh(new T.BoxGeometry(2.2,P?5:4.6,2.6),MAT(col,.4));m.position.set(x,0,0);m.userData={k:'mag'};pivot.add(m);return m};
  const mL=mk(-MX,0xe5534b),mR=mk(MX,0x2f7fd6);
  const lab=()=>{const a=document.createElement('div');a.style.cssText='position:absolute;transform:translate(-50%,-50%);font:900 '+(P?24:32)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#fff;pointer-events:none;z-index:5;text-shadow:0 2px 4px rgba(0,0,0,.5)';w.wrap.appendChild(a);return a};
  const tL=lab(),tR=lab();
  // field lines
  const fl=new T.Group();pivot.add(fl);let fArrows=[];
  for(let k=-2;k<=2;k++){const y=k*.9,x0=-MX+1.2,x1=MX-1.2;const ln=new T.Mesh(new T.CylinderGeometry(.03,.03,x1-x0-.5,6),MAT(0x7d6bd6,.3));ln.rotation.z=Math.PI/2;ln.position.set(0,y,.9);fl.add(ln);const cn=new T.Mesh(new T.ConeGeometry(.13,.3,10),MAT(0x7d6bd6,.3));cn.position.set(0,y,.9);cn.userData={y};fl.add(cn);fArrows.push(cn)}
  // rod + guides
  const rod=new T.Group();pivot.add(rod);
  const rm=new T.Mesh(new T.CylinderGeometry(.4,.4,2.8,24),MAT(0xd9dde6,.25));rm.rotation.x=Math.PI/2;rm.userData={k:'rod'};rod.add(rm);
  const capM=MAT(0xffc94a,.3);const dot=new T.Mesh(new T.SphereGeometry(.14,14,10),MAT(0x222222,.4));dot.position.z=1.42;rod.add(dot);
  const xg=new T.Group();xg.position.z=1.42;rod.add(xg);[1,-1].forEach(s=>{const b=new T.Mesh(new T.BoxGeometry(.5,.07,.07),MAT(0x222222,.4));b.rotation.z=s*Math.PI/4;xg.add(b)});
  const ring=new T.Mesh(new T.TorusGeometry(.4,.04,8,30),capM);ring.position.z=1.4;ring.scale.set(1.15,1.15,1);rod.add(ring);
  [-1.4,1.4].forEach(z=>{const gd=new T.Mesh(new T.CylinderGeometry(.03,.03,RG*2+1.2,6),MAT(0xb7bfd3,.3));gd.position.set(0,0,z);pivot.add(gd)});
  // force arrow
  const fa=new T.Group();pivot.add(fa);const fs=new T.Mesh(new T.CylinderGeometry(.1,.1,1.2,12),MAT(0x2e9d5b,.3));fa.add(fs);const fh=new T.Mesh(new T.ConeGeometry(.25,.5,14),MAT(0x2e9d5b,.3));fh.position.y=.85;fa.add(fh);fa.position.x=1.1;fa.visible=false;
  const css='position:absolute;transform:translate(-50%,-50%);pointer-events:none;z-index:5;white-space:nowrap;font:900 '+(P?12:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif';
  const tI=document.createElement('div'),tF=document.createElement('div'),tB=document.createElement('div');tI.style.cssText=css+';color:#8a5a00';tF.style.cssText=css+';color:#237a47';tB.style.cssText=css+';color:#5b4bc4';[tI,tF,tB].forEach(x=>w.wrap.appendChild(x));
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='96px'}else rb.style.left='10px';w.wrap.appendChild(rb);
  const FD=P?19:17,FULL=()=>w.focus(V(0,0,0),FD);rb.onclick=FULL;w.resetView=FULL;w.focus(V(0,0,0),FD,true);
  let y=0,tgt=0;
  const rev=()=>Iv*Bv>0;
  function style(){const L1=Bv>0?[0xe5534b,'N']:[0x2f7fd6,'S'],R1=Bv>0?[0x2f7fd6,'S']:[0xe5534b,'N'];mL.material.color.setHex(L1[0]);mR.material.color.setHex(R1[0]);tL.textContent=L1[1];tR.textContent=R1[1];
   fArrows.forEach(c=>{c.rotation.z=Bv>0?-Math.PI/2:Math.PI/2;c.position.x=Bv>0?(MX-1.2)/2-.3:-(MX-1.2)/2+.3});
   dot.visible=Iv>0;xg.visible=Iv<0;ring.material.color.setHex(on?0xffc94a:0xd9dde6);
   tB.textContent=Bv>0?'Field: N → S':'Field: S → N (flipped)';tI.textContent=P?(Iv>0?'I ●':'I ✕'):(Iv>0?'current out ●':'current in ✕');marks()}
  const aim=()=>{tgt=on?(rev()?RG:-RG):0;
   if(on&&!chal){const k=Iv>0&&Bv>0?'b':Iv<0&&Bv>0?'r':Iv>0&&Bv<0?'f':'bo';if(!flags.has(k)){flags.add(k);if(flags.size===4){api.award('did');api.ready();sc.say('Force direction depends on BOTH the current and the field. Reverse one and it reverses; reverse both and it stays. (Fleming\'s left-hand rule)','ok')}}}
   style()};
  w.loops.push((dt)=>{y+=(tgt-y)*Math.min(1,dt*6);if(Math.abs(tgt-y)<.01)y=tgt;rod.position.y=y;fa.visible=on;if(on){const d=rev()?1:-1;fa.position.y=y+d*.9;fa.rotation.z=d>0?0:Math.PI;}
   if(chal&&!won&&on&&y<-RG*.95){won=true;api.solved()}
   const S=(v,el,dx,dy)=>{const s=w.toScreen(w.local(v));el.style.left=(s.x+(dx||0))+'px';el.style.top=(s.y+(dy||0))+'px'};
   S(V(-MX,0,1.4),tL);S(V(MX,0,1.4),tR);S(V(0,y,1.5),tI,P?-46:-72,-26);S(V(1.2,y+(rev()?1.5:-1.5),0),tF,P?38:34,0);S(V(0,3.3,0),tB);tF.textContent=on?'Force':'';
   S(V(0,3.3,0),tB)});
  w.draggables=[mL,mR,rm];
  w.onGrab=hit=>{const k=hit.object.userData.k;if(k==='mag'){real.flip()}else if(k==='rod'){real.on()}return false};
  w.ballScreen=()=>w.toScreen(w.local(V(0,y,0)));w.anchor=()=>w.toScreen(w.local(V(-MX,1.4,1.4)));w.pick=()=>({bi:0,bd:0});w.dbg=()=>({on,Iv,Bv,y:+y.toFixed(2),tgt,flags:flags.size});
  real={on:async v=>{on=v===undefined?!on:!!v;L.snd.pop&&L.snd.pop();aim();sc.say(on?'Current ON: the rod feels a force.':'Current OFF: no force, the rod returns.')},
   rev:async()=>{Iv=-Iv;L.snd.pop&&L.snd.pop();aim();sc.say('Current reversed.')},
   flip:async()=>{Bv=-Bv;L.snd.pop&&L.snd.pop();aim();sc.say('Magnet turned round.')}};
  stage._w3=w;style();sc.say(chal?'Which one change makes it move down?':'Switch the current on.');ready()}
};

QLab.register({
id:'c10_motor',code:'10-P8',title:'Force on a current in a magnetic field (motor effect)',grade:10,subject:'Physics',emoji:'🧲',
hook:{title:'An electric fan has no engine, only magnets and wires. How does it spin?',text:'A wire carrying current in a magnetic field feels a push. Switch the current on and see which way the rod moves, then change the current and magnet.'},
prior:'You know that current creates a magnetic field and that magnets attract or repel each other.',
guess:{q:'A current-carrying rod sits between the poles of a magnet. When you switch the current on, the rod…',options:['does not move','feels a force and moves','heats up and melts','becomes a magnet only'],answer:1,hint:'This is what turns the motor in a fan.',after:'Now change the current and the magnet.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.on(),'Current on: the rod is pushed up.',1300],[S=>S.rev(),'Reverse the current: pushed down.',1300],[S=>S.flip(),'Flip the magnet as well: up again.',1300]],
why:['A wire carrying current in a magnetic field feels a force. This is the <span class="word">motor effect</span>.','The force is greatest when the current is at right angles to the field.','<b>Fleming\'s left-hand rule:</b> first finger = Field, second finger = Current, thumb = Motion (force). All at right angles.','Reverse the current OR the field and the force reverses. Reverse both and it stays. This is how electric motors keep turning.'],
check:[{q:'The current is reversed but the magnet is left alone. The force…',options:['reverses','stays the same','doubles','vanishes'],answer:0,why:'Force depends on both directions; one reversal flips it.',hint:'Think about the rod moving.'},
 {q:'Which hand rule predicts the force direction?',options:['Right-hand grip rule','Fleming\'s left-hand rule','Fleming\'s right-hand rule','Lenz\'s rule'],answer:1,why:'Left hand for motors (motor effect).',hint:'FBI: Field, current (I), thrust.'},
 {q:'Which device uses the motor effect?',options:['Electric fan','Torch','Solar cell','Candle'],answer:0,why:'The motor in a fan spins because of the force on coils.',hint:'Spins when plugged in.'}],
challenge:{text:'Make the rod move <b>down</b> when the current is on. What must change from the start?',win:'Changing either the current or the field (not both) reverses the force.'},
real:['Fans, mixers, washing machines and trains use electric motors.','Loudspeakers move a cone using this force.','Electric cars are driven by motors.'],
words:{'Motor effect':'A force on a current-carrying wire in a magnetic field.','Fleming\'s left-hand rule':'Field, Current, Motion at right angles using the left hand.',Force:'A push or pull.',Motor:'A device that turns electrical energy into movement.'}
});
})();
