(function(){
const build2=function(api){
 const L=QLab.lab,chal=!!api.challenge,E=L.E,stage=api.stage,VT=QLab.vt3&&QLab.vt3.cur;
 const sc=L.scene(stage,{alt:'A jar of atoms with different masses, a scoop and a weighing scale'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 const D={Chlorine:{z:17,sym:'Cl',iso:[[35,75],[37,25]]},Carbon:{z:6,sym:'C',iso:[[12,99],[13,1]]},Boron:{z:5,sym:'B',iso:[[10,20],[11,80]]},Magnesium:{z:12,sym:'Mg',iso:[[24,79],[25,10],[26,11]]}};
 const COL=['#2aa5d8','#f08a3c','#7a5cf0'];
 let el=chal?'Chlorine':'Chlorine',balls=[],scoops=0,sumM=0,sumK=0,hist=[],mode='mix',busy=false;const done={};const seen=new Set();
 const fx=P?110:125,fy=P?250:330,fw=P?140:150,fh=P?140:150,pr=P?5.2:6.4,px=P?302:322,py=fy;
 const x0=fx-fw/2+9,x1=fx+fw/2-9,y0=fy-fh+10,y1=fy-8;
  const jar=sc.vessel({x:fx,y:fy,type:'beaker',w:fw,h:fh,level:0,label:'Atoms of one element'});
 const TH=QLab.vt3.T,Mt=VT.M,K_=.024,COLH=[0x2aa5d8,0xf08a3c,0x7a5cf0];
 const ovl=document.createElementNS('http://www.w3.org/2000/svg','svg');ovl.setAttribute('viewBox','0 0 '+W+' '+H);ovl.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';stage.querySelector('.d3wrap').appendChild(ovl);const gR=E('g',{},ovl);
 const T=(g,x,y,t,o)=>{const q=E('text',Object.assign({x,y,'text-anchor':'middle',class:'lkhint'},o||{}),g);q.textContent=t;return q};
 const rafT=f=>{const t0=performance.now();(function s(){const k=Math.min(1,(performance.now()-t0)/f.ms);f.fn(k);if(k<1)requestAnimationFrame(s)})()};
 const jx=jar.g.position.x,jz=jar.g.position.z,hwJ=jar.hw*K_,pxw=(px-W/2)*K_,rb=P?.095:.13;
 const SC=VT.group();SC.position.set(pxw,0,jz);VT.add(new TH.BoxGeometry(2.0,.6,1.3),Mt(0x9aa6bb,.5,.3),0,.3,0,SC);VT.add(new TH.CylinderGeometry(.14,.14,.3,10),Mt(0x5a6a85,.5,.4),0,.75,0,SC);
 const panM=VT.add(new TH.CylinderGeometry(1.6,1.6,.1,32),Mt(0xdfe6f5,.4,.3),0,.9,0,SC);
 const dt=VT.followLabel(()=>new TH.Vector3(pxw,.3,jz+.75));dt.style.cssText+=';font-weight:900;color:#7bffb0;background:#13204d;border-radius:6px;padding:0 8px';dt.textContent='0.0';
 {const sl=VT.followLabel(()=>new TH.Vector3(pxw,-.45,jz+1.2));sl.textContent='Weighing scale';sl.style.cssText+=';font-weight:700;font-size:11px'}
 const lg=document.createElement('div');lg.style.cssText='position:absolute;pointer-events:none;left:10px;top:'+(P?'44px':'50px')+';display:flex;gap:14px;font-weight:800;color:#2b2350;font-size:13px;background:#fffd;border-radius:10px;padding:4px 10px';lg.className='d3tidy';stage.querySelector('.d3wrap').appendChild(lg);
 const tgt=()=>D[el].iso.reduce((s,i)=>s+i[0]*i[1],0)/100;
 let piles=[],labs=[];
 const clearLabels=()=>{labs.forEach(l=>l.style.display='none');labs=[]};
 function setup(){balls.forEach(b=>b.c.parent&&b.c.parent.remove(b.c));piles.forEach(m=>m.parent&&m.parent.remove(m));piles=[];balls=[];const iso=D[el].iso;
  iso.forEach((s,i)=>{for(let k=0;k<s[1];k++){const c=VT.add(new TH.SphereGeometry(rb,12,10),Mt(COLH[i],.35),0,0,0,jar.g.parent);c.material.transparent=true;const b={c,i,m:s[0],x:jx+(Math.random()-.5)*hwJ*1.5,y:.3+Math.random()*Math.max(.5,jar.hh*.85-.4),z:jz+(Math.random()-.5)*hwJ*1.3,vx:(Math.random()-.5)*.03,vy:(Math.random()-.5)*.03,vz:(Math.random()-.5)*.03,home:true};c.position.set(b.x,b.y,b.z);balls.push(b)}});
  scoops=0;sumM=0;sumK=0;hist=[];mode='mix';gR.innerHTML='';plot();dt.textContent='0.0';legend();clearLabels()}
 function legend(){const iso=D[el].iso;lg.innerHTML=iso.map((s,i)=>`<span><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${COL[i]};vertical-align:-2px;margin-right:4px"></span>${D[el].sym}-${s[0]}</span>`).join('')}
 VT.loop(()=>{if(mode!=='mix')return;const xl=jx-hwJ*.8,xr=jx+hwJ*.8,zl=jz-hwJ*.7,zr=jz+hwJ*.7,yl=.25,yr=Math.max(.8,jar.hh*.92);balls.forEach(b=>{if(!b.home)return;b.x+=b.vx;b.y+=b.vy;b.z+=b.vz;if(b.x<xl||b.x>xr){b.vx*=-1;b.x=Math.max(xl,Math.min(xr,b.x))}if(b.y<yl||b.y>yr){b.vy*=-1;b.y=Math.max(yl,Math.min(yr,b.y))}if(b.z<zl||b.z>zr){b.vz*=-1;b.z=Math.max(zl,Math.min(zr,b.z))}b.c.position.set(b.x,b.y,b.z)})});
 function tick(){}
 // ---- plot
 const QX=P?30:440,QY=P?378:196,QW=P?360:290,QH=P?130:120;
 function plot(){gR.innerHTML='';E('rect',{x:QX,y:QY,width:QW,height:QH,rx:12,fill:'#fff',opacity:.92,stroke:'#cdb8ff','stroke-width':2},gR);
  const t=tgt(),lo=t-1,hi=t+1,Y=v=>QY+QH-14-(v-lo)/(hi-lo)*(QH-34);
  T(gR,QX+QW/2,QY+14,'Average mass of all atoms weighed so far',{'font-size':11,'font-weight':800,fill:'#2b2350',class:''});
  E('line',{x1:QX+10,x2:QX+QW-10,y1:Y(t),y2:Y(t),stroke:'#2e9d5b','stroke-dasharray':'5 5','stroke-width':2},gR);T(gR,QX+QW-34,Y(t)-4,`true average ${t.toFixed(2).replace(/\.?0+$/,'')}`,{'font-size':10,fill:'#2e9d5b','font-weight':800,class:''});
  const n=hist.length;hist.forEach((h,i)=>{const x=QX+24+(i/Math.max(7,n-1))*(QW-60);E('circle',{cx:x,cy:Math.max(QY+22,Math.min(QY+QH-8,Y(h.m))),r:3.5,fill:'#f08a3c'},gR);if(i)E('line',{x1:QX+24+((i-1)/Math.max(7,n-1))*(QW-60),y1:Math.max(QY+22,Math.min(QY+QH-8,Y(hist[i-1].c))),x2:x,y2:Math.max(QY+22,Math.min(QY+QH-8,Y(h.c))),stroke:'#6a3fd1','stroke-width':2.5},gR)});
  if(n)E('circle',{cx:QX+24+((n-1)/Math.max(7,n-1))*(QW-60),cy:Math.max(QY+22,Math.min(QY+QH-8,Y(hist[n-1].c))),r:4.5,fill:'#6a3fd1'},gR);
  T(gR,QX+QW/2,QY+QH-2,'dot = one scoop · line = running average',{'font-size':9,class:'lkhint'})}
 const tw=(b,x,y,z,ms)=>{const a=b.c.position.x,bb=b.c.position.y,c0=b.c.position.z;rafT({ms,fn:k=>b.c.position.set(a+(x-a)*k,bb+(y-bb)*k,c0+(z-c0)*k)});b.x=x;b.y=y;b.z=z};
 sc.mix=()=>{if(busy)return;mode='mix';balls.forEach(b=>{b.home=true;b.vx=(Math.random()-.5)*.03;b.vy=(Math.random()-.5)*.03;b.vz=(Math.random()-.5)*.03});clearLabels();sc.say('Mixed up again.');};
 sc.sort=async()=>{if(busy)return;busy=true;mode='sort';await sc.clearPan();const iso=D[el].iso,pitch=rb*2+.03,per=Math.max(1,Math.floor(hwJ*1.6/pitch));let row=0;const labY=[];
  iso.forEach((s,i)=>{const mine=balls.filter(b=>b.i===i);mine.forEach((b,k)=>{const r=Math.floor(k/per),c=k%per,tx=jx-hwJ*.8+rb+c*pitch,ty=.14+rb+(row+r)*pitch;b.home=false;tw(b,tx,ty,jz+(Math.random()-.5)*.1,900)});labY[i]=.14+rb+(row+Math.max(0,Math.ceil(mine.length/per)-1)/2)*pitch;row+=Math.ceil(mine.length/per)+.4});
  L.snd.whoosh&&L.snd.whoosh();await sc.sleep(1000);
  clearLabels();iso.forEach((s,i)=>{const l=VT.followLabel(()=>new TH.Vector3(jx+hwJ+.4,labY[i]+.1,jz));l.textContent=`${D[el].sym}-${s[0]}: ${s[1]}%`;l.style.cssText+=';font-weight:800;white-space:nowrap;color:'+COL[i];labs.push(l)});
  done.sort=1;sc.say(iso.map(s=>`${s[1]} of 100 atoms are ${D[el].sym}-${s[0]}`).join(', ')+'. Same element, different masses.','ok');busy=false};
 sc.clearPan=async()=>{piles.forEach(m=>m.parent&&m.parent.remove(m));piles=[];balls.forEach(b=>{if(b.onpan){b.onpan=false;b.c.material.opacity=1}})};
 sc.scoop=async(k=10)=>{if(busy)return;if(mode==='sort')sc.mix();busy=true;await sc.clearPan();
  const pool=balls.filter(b=>b.home&&!b.onpan);const pick=[];while(pick.length<k&&pool.length){pick.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])}
  let tot=0;pick.forEach((b,j)=>{b.onpan=true;b.c.material.opacity=.25;const q=VT.add(new TH.SphereGeometry(rb,12,10),Mt(COLH[b.i],.35),b.c.position.x,b.c.position.y,b.c.position.z,jar.g.parent);piles.push(q);const col=j%5,row=Math.floor(j/5),tx=pxw+(col-2)*(rb*2+.06),ty=1.0+rb+row*(rb*2+.04),tz=jz+(Math.random()-.5)*.2;
   setTimeout(()=>{const a=q.position.clone();rafT({ms:800,fn:kk=>q.position.set(a.x+(tx-a.x)*kk,a.y+(ty-a.y)*kk+Math.sin(kk*Math.PI)*.8,a.z+(tz-a.z)*kk)})},20+j*40);tot+=b.m});
  await sc.sleep(900+pick.length*40);
  panM.position.y-=.08;setTimeout(()=>panM.position.y+=.08,300);
  scoops++;sumM+=tot;sumK+=pick.length;const m=tot/pick.length,c=sumM/sumK;hist.push({m,c});if(hist.length>20)hist.shift();
  dt.textContent=m.toFixed(1);plot();L.snd.ok&&L.snd.ok();
  sc.say(`Scoop ${scoops}: ${pick.length} atoms weigh ${tot}. Average ${m.toFixed(1)} each. Running average of everything: ${c.toFixed(2)}.`,'');
  done[el]=(done[el]||0)+1;if(done[el]>=2)seen.add(el);
  if(!chal&&seen.size>=3){api.award('did');api.ready()}
  busy=false};
 const spoon=g=>{VT.add(new TH.CylinderGeometry(.06,.06,1.5,8),Mt(0xb08a4a,.5),0,.75,0,g);VT.add(new TH.SphereGeometry(.34,14,10,0,6.3,0,1.6),Mt(0xc9ccd6,.3,.7),0,1.55,0,g).rotation.x=Math.PI};
 sc.tool({x:P?90:225,y:P?505:500,label:'Scoop',ly:30,scale:1,m3:[spoon],use:()=>sc.scoop(10)});
 sc.tool({x:P?200:410,y:P?505:500,label:'Sorter',ly:30,scale:1,m3:[g=>{VT.add(new TH.BoxGeometry(1.5,.12,.7),Mt(0x6b7bd6,.4),0,.3,0,g);for(let i=0;i<4;i++)VT.add(new TH.BoxGeometry(.1,.5,.7),Mt(0x6b7bd6,.4),-.55+i*.37,.55,0,g)}],use:()=>sc.sort()});
 sc.pick=async n=>{if(busy)return;el=n;setup();ctrl();sc.say(`${n}: every atom has ${D[n].z} protons. Scoop some and weigh them.`)};
 function ctrl(){api.ctrl.innerHTML=`${chal?'':'<div class="row" id="el" style="flex-wrap:wrap">'+Object.keys(D).map(k=>`<button data-e="${k}" class="${k===el?'pri':''}">${k}</button>`).join('')+'</div>'}<div class="row" style="flex-wrap:wrap"><button class="pri" id="sc">🥄 Scoop 10 atoms</button><button id="so">🧲 Sort by mass</button><button id="mx">🔀 Mix again</button></div><p style="font-size:13px;margin:4px 0">Scoop a few times. The running average settles on one number.</p>${chal?'<p><b>Average atomic mass of chlorine (75% Cl-35, 25% Cl-37) =</b></p><div class="row" id="av">'+['35','35.5','36','37'].map(x=>`<button data-v="${x}">${x}</button>`).join('')+'</div>':'<p class="lockhint" style="margin:0;text-align:left">Weigh 2 scoops of 3 different elements to unlock the next step.</p>'}`;
  const q=s=>api.ctrl.querySelector(s);q('#sc').onclick=()=>sc.scoop(10);q('#so').onclick=()=>sc.sort();q('#mx').onclick=()=>sc.mix();
  if(!chal)q('#el').querySelectorAll('button').forEach(b=>b.onclick=()=>sc.pick(b.dataset.e));
  if(chal)q('#av').querySelectorAll('button').forEach(b=>b.onclick=()=>b.dataset.v==='35.5'?api.solved():api.nope('Average = (35 × 75 + 37 × 25) ÷ 100. Work it out, or scoop many times and watch the running average.'))}
 setup();ctrl();tick();
 sc.say(chal?'Scoop atoms and weigh them. What does the average settle on?':'Chlorine atoms bounce in the jar. Scoop 10 and weigh them.')};
const build3=function(api){
 const L=QLab.lab,stage=api.stage;
 const sc0=L.scene(stage,{alt:'A jar of atoms with different masses, a scoop and a weighing scale'});
 let ready;const rp=new Promise(r=>ready=r);
 sc0.auto=(...a)=>rp.then(()=>sc0.auto2&&sc0.auto2(...a));
 const px=new Proxy(sc0,{get(t,k){if(k in t)return t[k];return(...a)=>rp.then(()=>typeof t[k]==='function'?t[k](...a):undefined)},set(t,k,v){t[k]=v;return true}});
 stage._S=px;
 sc0.say('Loading the 3D lab…');
 QLab.d3.load().then(T=>{
  const w=QLab.d3.world(T,stage,sc0,{origSleep:sc0.sleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eef1fa 55%,#d3dbee 100%)'});
  const vt=QLab.vt3(T,w,sc0,{row:sc0.portrait?250:330,tilt:.22});QLab.vt3.cur=vt;vt.frame(sc0.portrait?30:20,1.9);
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
id:'c9_isotopes',code:'9-C2',title:'Isotopes: same element, different mass',grade:9,subject:'Chemistry',emoji:'🧬',
hook:{title:'Chlorine has a mass of 35.5. But you cannot have half a neutron. How?',text:'Atoms of the same element can have different numbers of neutrons. They are called isotopes.'},
prior:'You built atoms in the last experiment.',
guess:{q:'Two atoms of carbon have different masses. What must differ?',options:['Protons','Electrons','Neutrons','Atomic number'],answer:2,hint:'Atomic number (protons) is fixed for an element.',after:'Explore the isotopes.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.sort(),'Sort the chlorine atoms by mass. 75 are light and 25 are heavy.',1200],[S=>S.scoop(10),'Scoop 10 atoms and weigh them. The average is not a whole number.',1000],[S=>S.scoop(10),'Scoop again. Each scoop is a bit different.',900],[S=>S.scoop(10),'Keep going. The running average settles near 35.5.',1400],[S=>S.pick('Boron'),'Boron also has two isotopes. Try it too.',1000]],
why:['<span class="word">Isotopes</span> are atoms of the <b>same element</b> (same protons) with <b>different numbers of neutrons</b>.','They behave the same in chemical reactions but have different masses. Hydrogen has 0, 1 or 2 neutrons.','Elements usually have several isotopes mixed in nature. The listed atomic mass is the <b>average</b> weighted by how common each is.','For chlorine: (35 × 75 + 37 × 25) ÷ 100 = 35.5.'],
check:[{q:'Isotopes of an element have the same…',options:['Mass number','Number of neutrons','Number of protons','All three'],answer:2,why:'Same protons, different neutrons.',hint:'The atomic number is fixed.'},
 {q:'Carbon-14 has 8 neutrons. How many protons?',options:['6','8','14','12'],answer:0,why:'Carbon always has 6 protons, so 14 − 6 = 8 neutrons.',hint:'Carbon is atomic number 6.'},
 {q:'Why is chlorine\'s mass 35.5?',options:['It has half a neutron','It is an average of two isotopes','It is a typing error','It gained an electron'],answer:1,why:'About 75% are Cl-35 and 25% are Cl-37.',hint:'Weighted average.'}],
challenge:{text:'Chlorine is 75% Cl-35 and 25% Cl-37. What is its <b>average atomic mass</b>?',win:'(35 × 0.75) + (37 × 0.25) = 35.5.'},
real:['Carbon-14 dating finds the age of old bones and wood.','Medical scanners use radioactive isotopes.','Uranium isotopes are used in nuclear power.'],
words:{Isotope:'Atoms of one element with different neutron numbers.','Atomic mass':'Average mass of an element\'s atoms.',Radioactive:'Gives out radiation as the nucleus changes.',Abundance:'How common each isotope is.'}
});
})();
