(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A circuit with battery cells, a resistor, an ammeter and a graph of voltage and current'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const R=[10,20,50];let n=1,r=10,pts=[],bad=0;
 const V=()=>n*1.5,I=()=>V()/r;
 const ox=P?44:50,oy=P?130:96,cw=P?332:370,ch=P?130:190;
 const gx0=P?80:510,gx1=P?392:730,gy0=P?425:300,gy1=P?310:130;
 const gX=v=>gx0+v/12*(gx1-gx0),gY=a=>gy0-a/1.25*(gy0-gy1);
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
  const slot=sc.vessel({x:ox+cw/2,y:oy+ch/2+40,type:'beaker',w:cw*.7,h:ch*1.4,level:0,color:'#fff',label:''});slot.g.children.forEach(c=>{if(c!==slot.hit)c.visible=false});
 let t=0;const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const perim=2*(cw+ch);const at=d=>{d=((d%perim)+perim)%perim;if(d<cw)return[ox+d,oy];d-=cw;if(d<ch)return[ox+cw,oy+d];d-=ch;if(d<cw)return[ox+cw-d,oy+ch];d-=cw;return[ox,oy+ch-d]};
  const ovl=document.createElementNS('http://www.w3.org/2000/svg','svg');ovl.setAttribute('viewBox','0 0 '+W+' '+H);ovl.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';stage.querySelector('.d3wrap').appendChild(ovl);const gC=E('g',{},ovl);
 const TH=QLab.vt3.T,Mt=VT.M,K_=.024,WX=x=>(x-W/2)*K_,WY=y=>(oy+ch-y)*K_+.5;
 const CG=VT.group(),DG=VT.group();
 {const wm=Mt(0xb87333,.35,.6),P4=[[ox,oy],[ox+cw,oy],[ox+cw,oy+ch],[ox,oy+ch],[ox,oy]];
  for(let i=0;i<4;i++){const A=new TH.Vector3(WX(P4[i][0]),WY(P4[i][1]),0),B=new TH.Vector3(WX(P4[i+1][0]),WY(P4[i+1][1]),0),d=B.clone().sub(A),Ln=d.length(),c=VT.add(new TH.CylinderGeometry(.07,.07,Ln,10),wm,(A.x+B.x)/2,(A.y+B.y)/2,0,CG);c.quaternion.setFromUnitVectors(new TH.Vector3(0,1,0),d.normalize())}
  const rx0=ox+cw/2,ry0=oy;const rb=VT.add(new TH.BoxGeometry(2.3,.55,.55),Mt(0xf5d9b8,.5),WX(rx0),WY(ry0),0,CG);[-.7,0,.7].forEach((o,k)=>VT.add(new TH.BoxGeometry(.18,.6,.6),Mt([0xb25a00,0x222222,0xe5534b][k],.5),WX(rx0)+o,WY(ry0),0,CG));
  const ax=ox+cw,ay=oy+ch/2;const dm=VT.add(new TH.CylinderGeometry(.95,.95,.3,32),Mt(0xffffff,.4),WX(ax),WY(ay),0,CG);dm.rotation.x=Math.PI/2;
  const rim=VT.add(new TH.TorusGeometry(.95,.06,8,32),Mt(0x1b2a4a,.4),WX(ax),WY(ay),.12,CG);
  for(let k=0;k<=5;k++){const q=(-60+k*24)*Math.PI/180;VT.add(new TH.BoxGeometry(.04,.14,.02),Mt(0x55688a,.5),WX(ax)+.72*Math.sin(q),WY(ay)-.05+.72*Math.cos(q)-.0,.17,CG).rotation.z=-q}
  var needle=new TH.Group();needle.position.set(WX(ax),WY(ay)-.2,.2);CG.add(needle);VT.add(new TH.BoxGeometry(.06,.75,.03),Mt(0xe5534b,.4),0,.37,0,needle);VT.add(new TH.SphereGeometry(.08,8,6),Mt(0x1b2a4a,.4),0,0,0,needle)}
 const mkL=(fn,st)=>{const d=VT.followLabel(fn);d.style.cssText+=';font-weight:900;white-space:nowrap;font-size:'+(P?'13px':'16px')+(st||'');return d};
 const vL=mkL(()=>new TH.Vector3(WX(ox)+1.05,WY(oy+ch/2),0),';color:#b25a00'),rL=mkL(()=>new TH.Vector3(WX(ox+cw/2),WY(oy)+.8,0),';color:#c0281d'),aL=mkL(()=>new TH.Vector3(WX(ox+cw),WY(oy+ch/2)-1.35,0),';color:#4b3fd1'),pl=mkL(()=>new TH.Vector3(WX(ox)-.05,WY(oy+ch/2)+(n*.17+.45),0),';font-size:18px');pl.textContent='+';
 function circ3(a){while(DG.children.length){const c=DG.children.pop();c.geometry&&c.geometry.dispose()}
  const ch_=.42;for(let i=0;i<n;i++){const y=WY(oy+ch/2)+(i-(n-1)/2)*ch_;VT.add(new TH.CylinderGeometry(.46,.46,ch_-.04,18),Mt(0xffb347,.4),WX(ox),y,0,DG);VT.add(new TH.CylinderGeometry(.12,.12,.05,10),Mt(0x1b2a4a,.4,.5),WX(ox),y+ch_/2-.0,0,DG)}
  vL.textContent=V().toFixed(1)+' V';rL.textContent=r+' Ω';aL.textContent=a.toFixed(2)+' A';needle.rotation.z=-(-60+Math.min(1.3,a)/1.25*120)*Math.PI/180}
function draw(){gC.innerHTML='';const a=I();circ3(a);
  E('rect',{x:gx0-34,y:gy1-30,width:gx1-gx0+52,height:gy0-gy1+72,rx:10,fill:'#fff',stroke:'#e1d7ff','stroke-width':2},gC);
  E('line',{x1:gx0,y1:gy0,x2:gx1,y2:gy0,stroke:'#1b2a4a','stroke-width':3},gC);E('line',{x1:gx0,y1:gy0,x2:gx0,y2:gy1-10,stroke:'#1b2a4a','stroke-width':3},gC);
  [0,3,6,9,12].forEach(v=>T(gC,gX(v),gy0+16,v,{'font-size':11,class:''}));
  [0,.5,1].forEach(v=>T(gC,gx0-12,gY(v)+4,v,{'font-size':11,class:''}));
  T(gC,(gx0+gx1)/2,gy0+34,'Voltage (V)',{'font-size':13,'font-weight':800,class:''});T(gC,gx0+(P?30:10),gy1-14,'Current (A)',{'font-size':13,'font-weight':800,class:''});
  const line=pts.filter(p=>p.r===r).sort((x,y)=>x.v-y.v);
  if(line.length>1)E('polyline',{fill:'none',stroke:'#2aa5d8','stroke-width':3,points:line.map(p=>gX(p.v)+','+gY(p.i)).join(' ')},gC);
  pts.forEach(p=>E('circle',{cx:gX(p.v),cy:gY(p.i),r:6,fill:p.r===r?'#e5534b':'#c3cde0'},gC));
  E('circle',{cx:gX(V()),cy:gY(a),r:8,fill:'none',stroke:'#4b3fd1','stroke-width':3,'stroke-dasharray':'3 3'},gC);
  const c=api.ctrl.querySelector('#cnt');if(c)c.textContent='Readings saved: '+pts.length+' (save 4 with different volts)'}
 sc.cell=()=>{if(n>=8){sc.say('That is the most cells this holder takes.','warn');return}n++;L.snd.pop&&L.snd.pop();draw();sc.say('Push '+V().toFixed(1)+' V → current '+I().toFixed(2)+' A.')};
 sc.rm=()=>{if(n<=1)return;n--;draw();sc.say('Push '+V().toFixed(1)+' V → current '+I().toFixed(2)+' A.')};
 sc.res=x=>{r=x;L.snd.pop&&L.snd.pop();draw();sc.say(x+' Ω resistor in. Current '+I().toFixed(2)+' A.')};
 sc.rec=()=>{if(!pts.some(p=>p.v===V()&&p.r===r))pts.push({v:V(),r,i:I()});draw();const same=pts.filter(p=>p.r===r);
  if(same.length>=4&&new Set(same.map(p=>p.v)).size>=4){api.award('did');api.ready();sc.say('A straight line through zero! Current ∝ voltage.','ok')}
  else sc.say('Saved. Add a cell, save again, and watch the dots line up.')};
 sc.check=()=>{const a=I();if(Math.abs(a-.3)<.005)api.solved();else{bad++;api.nope(`Your current is ${a.toFixed(2)} A. You need 0.30 A. ${a>.3?'Too much flow: remove a cell or use a bigger resistor.':'Too little flow: add a cell or use a smaller resistor.'}`)}};
 // tools
 const ty=P?492:472,tx=i=>P?44+i*(P?78:0):W*.14+i*W*.2;
 sc.tool({x:tx(0),y:ty,label:'Cell +1.5V',ly:P?32:34,scale:P?.75:.9,m3:['cell'],use:()=>sc.cell()});
 R.forEach((x,i)=>sc.tool({x:tx(i+1),y:ty,label:x+' Ω',ly:P?32:34,scale:P?.75:.9,m3:[(g)=>{VT.add(new (QLab.vt3.T).BoxGeometry(.9,.4,.4),VT.M(0xf5d9b8,.5),0,.3,0,g);[-.25,0,.25].forEach((o,k)=>VT.add(new (QLab.vt3.T).BoxGeometry(.08,.44,.44),VT.M([0xb25a00,0x222222,0xe5534b][k],.5),o,.3,0,g))}],use:()=>sc.res(x)}));
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>Make the ammeter read exactly 0.30 A.</b> Drag cells or resistors onto the circuit.</p><div class="row"><button id="rmc">− Remove a cell</button><button class="pri" id="ck">Check my answer</button></div>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Drag a cell or a resistor onto the circuit.</b> Then save the reading.</p><div class="row"><button id="rmc">− Remove a cell</button><button class="pri" id="rec">📝 Save this reading</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>';
 api.ctrl.querySelector('#rmc').onclick=()=>sc.rm();
 if(chal)api.ctrl.querySelector('#ck').onclick=()=>sc.check();else api.ctrl.querySelector('#rec').onclick=()=>sc.rec();
 draw();sc.say(chal?'Which cells and resistor give 0.30 A?':'Drag a cell onto the circuit.');
 const flow=[];for(let k=0;k<22;k++){const m=VT.add(new TH.SphereGeometry(.09,8,6),Mt(0x2aa5d8,.3),0,0,.12,CG);flow.push(m)}
 VT.loop(()=>{if(!reduce)t+=Math.max(.6,I()*4);flow.forEach((m,k)=>{const p=at(t+k*perim/22);m.position.set(WX(p[0]),WY(p[1]),.12)})});
};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A circuit with battery cells, a resistor, an ammeter and a graph of voltage and current'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:(sc0.portrait?235:231),tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?38:20.5,(sc0.portrait?-.2:2.7));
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
id:'ohm',code:'10-P3',title:"Ohm's law: volts, ohms and amps",grade:10,subject:'Physics',emoji:'💡',
hook:{title:'Why does a bulb glow brighter with more batteries?',text:'Add one more battery and the bulb shines brighter. Use a thinner wire and it gets dimmer. Today you will find the exact rule behind this.'},
prior:'Nothing! You only need to know that a battery pushes electricity round a wire loop.',
guess:{q:'You double the battery push (voltage) and keep the same resistor. What happens to the current (the flow)?',
 options:['The current becomes half','The current stays the same','The current doubles','The current becomes four times'],answer:2,
 hint:'Think of a water pump: a stronger push moves more water.',after:'Let us test it with real readings.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.cell(),'One more cell: the push goes up.',900],[S=>S.rec(),'Save the reading.',700],[S=>S.cell(),'Another cell: current rises in step.',900],[S=>S.rec(),'Save again.',700],[S=>S.res(50),'A bigger resistor makes the current smaller.',1000]],
why:['Voltage is the <span class="word">push</span> the battery gives. Current is how much electricity <span class="word">flows</span> each second.','When you doubled the push, the current doubled too. The points made a <b>straight line</b> that starts at zero.','A resistor makes flowing harder. A bigger resistor means a smaller current for the same push.','So <b>V = I × R</b>, or current = voltage ÷ resistance. This is <span class="word">Ohm\'s law</span>.'],
check:[{q:'A 6 V battery is joined to a 20 Ω resistor. What is the current?',options:['0.3 A','3.3 A','120 A','26 A'],answer:0,why:'Current = 6 ÷ 20 = 0.3 A.',hint:'Use current = voltage ÷ resistance.'},
 {q:'You keep the battery the same and use a bigger resistor. The current…',options:['gets bigger','gets smaller','stays the same','becomes zero for ever'],answer:1,why:'A bigger resistor makes flow harder, so less current.',hint:'Try it in the experiment: change 10 Ω to 50 Ω.'},
 {q:'Your graph of voltage against current is a straight line through zero. What does that tell you?',options:['Current is proportional to voltage','Current is the same for every voltage','Voltage is zero','The battery is broken'],answer:0,why:'A straight line through zero means doubling one doubles the other.',hint:'Look at the points you recorded.'}],
challenge:{text:'Set the battery and resistor so the ammeter shows exactly <b>0.30 A</b>. There is more than one answer!',win:'You used V = I × R like a real engineer.'},
real:['The <b>fuse</b> in your home protects wires from too much current.','A <b>dimmer switch</b> or a fan regulator changes resistance to change the flow.','Phone chargers are built using Ohm\'s law so that your phone gets the right current.'],
words:{Voltage:'The push from the battery, in volts (V).',Current:'How much electricity flows each second, in amperes (A).',Resistance:'How hard it is for current to flow, in ohms (Ω).','Ohm\'s law':'Voltage = current × resistance.'}
});
})();
