(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur,THREE_=QLab.vt3.T;
 const sc=L.scene(stage,{alt:'A beaker of water with a heating coil, battery cells to add and a thermometer'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const WIRE={Copper:1,Nichrome:4};let wire='Copper',cells=1,pts=[],busy=false,temp=20,seen=new Set();
 const bx=P?210:400,by=P?400:320,bw=P?150:180,bh=P?170:190;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const bk=sc.vessel({x:bx,y:by,type:'beaker',w:bw,h:bh,level:.8,color:'#cfeaff',label:'Water 200 mL'});
 const gC=new THREE_.Group();bk.g.add(gC);const ttl=VT.title(''),tl=VT.followLabel(()=>new THREE_.Vector3(bk.g.position.x+bk.hw*.024*.75,bk.g.position.y+bk.hh*1.25,bk.g.position.z+bk.hw*.024*.2));tl.style.cssText+=';color:#c0281d;font-weight:900';
 const I=()=>cells*.5,Q=t=>Math.round(10*I()*I()*WIRE[wire]*t*2)/10;
 function draw(){const M=VT.M,A=(geo,mat,x,y,z)=>VT.add(geo,mat,x,y,z,gC);while(gC.children.length){const c=gC.children.pop();c.geometry&&c.geometry.dispose()}
  const T_=THREE_,hh=bk.hh,hw=bk.hw*.024,hot=Math.min(1,(temp-20)/40);
  const col=wire==='Copper'?new T_.Color().setRGB((190+40*hot)/255,(119-60*hot)/255,42/255):new T_.Color().setRGB((150+100*hot)/255,(150-110*hot)/255,(150-120*hot)/255);
  const rw=wire==='Copper'?.07:.035,glow=wire==='Copper'?0:hot;
  const cm=M(col.getHex(),.45,.6);if(glow)cm.emissive=new T_.Color(1,.25,.05),cm.emissiveIntensity=glow*1.2;
  const pts3=[];for(let i=0;i<=40;i++){const t=i/40,a=t*Math.PI*6;pts3.push(new T_.Vector3(Math.cos(a)*hw*.45,hh*.12+t*hh*.5,Math.sin(a)*hw*.45))}
  const coil=new T_.Mesh(new T_.TubeGeometry(new T_.CatmullRomCurve3(pts3),90,rw,8,false),cm);gC.add(coil);
  A(new T_.CylinderGeometry(rw,rw,hh*.9,8),cm,hw*.45,hh*.62+hh*.45,0);A(new T_.CylinderGeometry(rw,rw,hh*.4,8),cm,hw*.45,hh*.12+hh*.05,0);
  A(new T_.CylinderGeometry(rw,rw,hh*.3,8),cm,hw*.45,hh*.9,0);
  const lead=M(0x1b2a4a,.5);A(new T_.CylinderGeometry(.03,.03,hw*5,6),lead,-hw*1.25+hw*.45,hh*1.5,0).rotation.z=Math.PI/2;
  for(let i=0;i<cells;i++){A(new T_.CylinderGeometry(.26,.26,.7,16),M(0xffb347,.4),-hw*2.5-.2+i*.62,.35,hw*.9);A(new T_.CylinderGeometry(.1,.1,.1,10),M(0x1b2a4a,.4,.5),-hw*2.5-.2+i*.62,.75,hw*.9)}
  const tx=hw*.75,tg=A(new T_.CylinderGeometry(.07,.07,hh*1.1,10),VT.glassM(.45),tx,hh*.55,hw*.2);const hv=Math.max(.05,Math.min(1,(temp-15)/80))*hh*.95;A(new T_.CylinderGeometry(.04,.04,hv,8),M(0xe5231b,.3),tx,hv/2+hh*.02,hw*.2);A(new T_.SphereGeometry(.12,12,8),M(0xe5231b,.3),tx,hh*.02,hw*.2);
  tl.textContent=temp.toFixed(1)+' °C';ttl.textContent=wire+' wire · '+cells+' cell'+(cells>1?'s':'')+' · current '+I().toFixed(2)+' A';
  const c=api.ctrl.querySelector('#cnt');if(c)c.textContent=pts.length?pts.map(p=>p.w+', '+p.c+' cell'+(p.c>1?'s':'')+': +'+p.dt.toFixed(1)+'°C').join(' · '):'No readings yet.'}
 sc.cell=()=>{if(busy)return;if(cells>=4){sc.say('That is the most cells.','warn');return}cells++;temp=20;L.snd.pop&&L.snd.pop();draw()};
 sc.dropc=()=>{if(busy||cells<=1)return;cells--;temp=20;draw()};
 sc.wire=w=>{if(busy)return;wire=w;temp=20;L.snd.pop&&L.snd.pop();draw();sc.say(w+' wire in the water.')};
 sc.run=async()=>{if(busy)return;busy=true;temp=20;const tot=Q(2);sc.say('Heating for 2 minutes…');for(let i=1;i<=10;i++){temp=20+tot*i/10;draw();bk.bubbles&&i%4===0&&bk.bubbles(500,6,'#fff');await sc.sleep(200)}
  pts=pts.filter(p=>!(p.w===wire&&p.c===cells));pts.push({w:wire,c:cells,dt:tot});busy=false;draw();
  if(chal){if(tot>=12)api.solved();else api.nope(`Only +${tot.toFixed(1)} °C. You need at least +12 °C in 2 minutes. More cells or the thin nichrome wire give more heat.`)}
  else{sc.say('Temperature rose by '+tot.toFixed(1)+' °C. Change the wire or cells and heat again.');const nw=new Set(pts.map(p=>p.w)).size,nc=new Set(pts.map(p=>p.c)).size;if(pts.length>=4&&nw>=2&&nc>=2){api.award('did');api.ready();sc.say('More current or more resistance means more heat: H = I²Rt. Doubling the current gives four times the heat.','ok')}}};
 sc.tool({x:P?60:W*.12,y:P?492:384,label:'Cell +0.5 A',ly:P?32:34,scale:P?.75:.9,m3:['cell'],use:()=>sc.cell()});
 api.ctrl.innerHTML=(chal?'<p style="margin:0 0 6px;font-size:14px"><b>Raise the water temperature by at least 12 °C</b> in one 2-minute run.</p>':'<p style="margin:0 0 4px;font-size:14px"><b>Drag cells</b> in, pick a wire, then heat for 2 minutes. Try both wires and different cells.</p>')+'<div class="row"><button data-w="Copper">Copper wire (thick)</button><button data-w="Nichrome">Nichrome (thin)</button><button id="rmc">− Cell</button><button class="pri" id="ht">🔥 Heat 2 min</button></div>'+(chal?'':'<p id="cnt" style="font-size:13px;color:#55688a;margin:4px 0 0"></p>');
 api.ctrl.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{sc.wire(b.dataset.w);api.ctrl.querySelectorAll('[data-w]').forEach(x=>x.className=x.dataset.w===wire?'pri':'')});api.ctrl.querySelector('[data-w=Copper]').className='pri';
 api.ctrl.querySelector('#rmc').onclick=()=>sc.dropc();api.ctrl.querySelector('#ht').onclick=()=>sc.run();
 draw();sc.say(chal?'What makes a wire hotter?':'Heat the water with the copper wire first.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A beaker of water with a heating coil, battery cells to add and a thermometer'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?420:340,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?24:20,1.6);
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
id:'c10_joule',code:'10-P9',title:'Heating effect of electric current',grade:10,subject:'Physics',emoji:'🔥',
hook:{title:'Why does an electric heater glow red but the cable to it stays cool?',text:'Current makes wires hot. How hot depends on the wire and on the current. Heat water with different wires and cells and measure the temperature rise.'},
prior:'You know that a battery makes current flow, and that a thin wire resists current more than a thick one.',
guess:{q:'The same current flows for the same time through a thin nichrome wire and a thick copper wire. Which gets hotter?',options:['Copper','Nichrome','Both the same','Neither'],answer:1,hint:'Which one resists the current more?',after:'Measure it.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.run(),'Copper wire, one cell: a small rise.',2600],[S=>S.wire('Nichrome'),'Switch to thin nichrome.',800],[S=>S.run(),'Much hotter: higher resistance.',2600],[S=>S.cell(),'Add a cell: more current.',900],[S=>S.run(),'Much more heat again.',2600]],
why:['Moving charges collide with atoms in the wire, so electrical energy becomes <span class="word">heat</span>. This is the <span class="word">heating effect</span> of current (Joule heating).','<b>Joule\'s law: H = I² R t.</b> Heat grows with the <i>square</i> of the current: double the current and the heat is four times.','Heaters, irons and toasters use high-resistance wire (nichrome) so it glows. Connecting cables are thick, low-resistance copper, so they stay cool.','A <span class="word">fuse</span> is a thin wire that melts if too much current flows, protecting the circuit.'],
check:[{q:'The current in a heater is doubled. The heat produced per second becomes…',options:['twice','three times','four times','half'],answer:2,why:'H = I²Rt, so doubling I makes four times the heat.',hint:'I squared.'},
 {q:'Why is the heater element made of nichrome?',options:['It is cheap','It has high resistance and a high melting point','It is a magnet','It does not conduct'],answer:1,why:'High resistance makes lots of heat; the high melting point stops it melting.',hint:'It must get very hot.'},
 {q:'What does a fuse do?',options:['Stores charge','Melts and breaks the circuit when current is too high','Makes current bigger','Measures voltage'],answer:1,why:'It is a safety link.',hint:'Safety.'}],
challenge:{text:'Heat the water by <b>12 °C or more</b> in one 2-minute run.',win:'High resistance wire and more cells give much more heat.'},
real:['Electric kettles, irons, toasters and room heaters.','Fuses and MCBs protect your home wiring.','Bulb filaments glow because of the heating effect.'],
words:{'Heating effect':'Current producing heat in a wire.','Joule\'s law':'H = I² R t.',Resistance:'How hard it is for current to flow (Ω).',Fuse:'A thin wire that melts to protect a circuit.'}
});
})();
