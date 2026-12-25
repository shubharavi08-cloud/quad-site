(function(){
const build2=function(api){
 const L=QLab.lab,E=L.E,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A mother pea plant to pollinate, a Punnett square, and rows of tall and dwarf offspring'});
 const W=sc.W,H=sc.H,P=sc.portrait;
 let fa=chal?'tt':'TT',ma=chal?'Tt':'tt';const tallOf=g=>/T/.test(g);
 const tally={},kids=[];let busy=false;
 const px=P?210:230,pb=P?410:318,tallH=P?90:130,dwH=P?45:65,ph=()=>tallOf(ma)?tallH:dwH;
 const T=(p,x,y,t,o)=>{const e=E('text',Object.assign({x,y,'text-anchor':'middle','font-family':'Fredoka,system-ui',class:'lkhint'},o||{}),p);e.textContent=t;return e};
 const gPl=E('g',{},sc.gMain),gSq=E('g',{},sc.gMain),gK=E('g',{},sc.gMain);
 const fl=()=>[px,pb-ph()-6];
 const tgt=sc.vessel({x:px,y:pb-ph()+34,type:'beaker',w:90,h:90,level:0,color:'#fff',label:''});tgt.g.style.opacity=0;sc.gMain.appendChild(gPl);sc.gMain.appendChild(gSq);sc.gMain.appendChild(gK);
 function plant(){gPl.innerHTML='';const h=ph();E('rect',{x:px-30,y:pb,width:60,height:18,rx:4,fill:'#b0623a',stroke:'#6b3a1f','stroke-width':3},gPl);E('line',{x1:px,y1:pb,x2:px,y2:pb-h,stroke:'#2f8f3e','stroke-width':6,'stroke-linecap':'round'},gPl);
  for(let i=1;i<=3;i++){const y=pb-h*i/4;E('ellipse',{cx:px-16,cy:y,rx:14,ry:6,fill:'#4fc25a',transform:`rotate(-25 ${px-16} ${y})`},gPl);E('ellipse',{cx:px+16,cy:y-6,rx:14,ry:6,fill:'#3fae4b',transform:`rotate(25 ${px+16} ${y-6})`},gPl)}
  const f=fl();for(let k=0;k<5;k++){const a=k/5*Math.PI*2;E('ellipse',{cx:f[0]+Math.cos(a)*11,cy:f[1]+Math.sin(a)*11,rx:9,ry:7,fill:'#ff9ec7',stroke:'#c0467d','stroke-width':1.5,transform:`rotate(${k*72} ${f[0]+Math.cos(a)*11} ${f[1]+Math.sin(a)*11})`},gPl)}E('circle',{cx:f[0],cy:f[1],r:6,fill:'#ffd54a'},gPl);
  T(gPl,px-42,pb-ph()/2,chal?'Tall mother (T?)':'Mother '+ma+(tallOf(ma)?' (tall)':' (dwarf)'),{'font-size':P?13:15,'font-weight':900,fill:'#2b4a60','text-anchor':'end',class:''});
  T(gPl,px+42,pb-ph()/2,chal?'Father tt':'Father '+fa,{'font-size':P?13:15,'font-weight':800,fill:'#7a4b00','text-anchor':'start',class:''})}
 function sq(){gSq.innerHTML='';const c=P?50:62,x0=P?160:480,y0=P?132:112;
  E('rect',{x:x0-44,y:y0-46,width:c*2+80,height:c*2+86,rx:12,fill:'#fff',opacity:.92,stroke:'#e1d7ff','stroke-width':2},gSq);
  const F=fa.split(''),M=ma.split('');if(chal){F.length=0;F.push('t','t')}
  T(gSq,x0+c,y0-24,chal?'Father: t  t':'Father: '+F.join('  '),{'font-size':12,'font-weight':900,class:''});
  F.forEach((a,i)=>T(gSq,x0+c/2+i*c,y0-4,a,{'font-size':18,'font-weight':900,fill:a==='T'?'#c0281d':'#1f7fa8',class:''}));
  const mm=chal?['T','?']:M;mm.forEach((a,j)=>T(gSq,x0-18,y0+c/2+j*c+7,a,{'font-size':18,'font-weight':900,fill:a==='T'?'#c0281d':'#1f7fa8',class:''}));
  F.forEach((a,i)=>mm.forEach((b,j)=>{const g=[a,b].sort().join('');const gg=chal&&b==='?'?'?':g;const tall=/T/.test(g)||(chal&&b==='?');E('rect',{x:x0+i*c,y:y0+j*c,width:c-4,height:c-4,rx:8,fill:chal&&b==='?'?'#eee':tall?'#cdeccf':'#d7e6f7',stroke:'#7d6bd6','stroke-width':2},gSq);T(gSq,x0+i*c+c/2-2,y0+j*c+c/2+5,chal&&b==='?'?'?':g,{'font-size':16,'font-weight':900,class:''})}));
  const k=ma+'x'+fa,t=tally[k]||{t:0,d:0};T(gSq,x0+c-2,y0+c*2+24,'Tall '+t.t+' · Dwarf '+t.d,{'font-size':14,'font-weight':900,fill:'#237a47',class:''})}
 function kidsRow(){gK.innerHTML='';const n=Math.min(kids.length,P?12:16),st=kids.slice(-n),sp=P?30:32,x0=(P?30:30);const by2=P?466:354;
  st.forEach((t,i)=>{const x=x0+i*sp,h=t?32:16;E('line',{x1:x,y1:by2,x2:x,y2:by2-h,stroke:'#2f8f3e','stroke-width':4,'stroke-linecap':'round'},gK);E('ellipse',{cx:x-6,cy:by2-h/2,rx:6,ry:3,fill:'#4fc25a'},gK);E('ellipse',{cx:x+6,cy:by2-h/2-3,rx:6,ry:3,fill:'#3fae4b'},gK)});
  E('line',{x1:20,y1:by2+2,x2:x0+n*sp,y2:by2+2,stroke:'#7a5a3a','stroke-width':3},gK);
  const c=api.ctrl.querySelector('#cnt');if(c){const t=Object.entries(tally).map(([k,v])=>k.replace('x',' × ')+': '+v.t+' tall, '+v.d+' dwarf').join(' | ');c.textContent=t||'No offspring yet.'}}
 sc.set=(f,m)=>{if(chal)return;fa=f;ma=m;busy=false;plant();tgt.g.style.opacity=0;sq();api.ctrl.querySelectorAll('[data-f]').forEach(b=>b.className=b.dataset.f===fa?'pri':'');api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.className=b.dataset.m===ma?'pri':'')};
 sc.cross=async()=>{if(busy)return;busy=true;const k=ma+'x'+fa;tally[k]=tally[k]||{t:0,d:0};const F=chal?['t','t']:fa.split(''),M=chal?['T','t']:ma.split('');
  sc.say('Pollen lands on the flower… 4 seeds grow.');L.snd.pop&&L.snd.pop();await sc.sleep(500);
  for(let i=0;i<4;i++){const g=[F[Math.random()<.5?0:1],M[Math.random()<.5?0:1]].join(''),tall=/T/.test(g);tally[k][tall?'t':'d']++;kids.push(tall);if(chal)tally[k].g=(tally[k].g||'')+g}
  kidsRow();sq();busy=false;const t=tally[k];
  if(!chal){const a=tally['ttxTT'],b=tally['TtxTt'];if(a&&a.t+a.d>=4&&b&&b.t+b.d>=20){api.award('did');api.ready();sc.say('About 3 tall : 1 dwarf from two Tt parents. That is the 3:1 ratio.','ok')}else sc.say('Offspring: '+t.t+' tall, '+t.d+' dwarf so far. Pollinate again.')}
  else sc.say('Offspring so far: '+t.t+' tall, '+t.d+' dwarf. Now decide: TT or Tt?')};
 sc.answer=g=>{if(g==='Tt')api.solved();else api.nope('If the mother were TT, every offspring from a dwarf father would be tall. Look at your dwarf offspring: a dwarf (tt) needs a t from the mother too.')};
 sc.tool({x:P?60:W*.12,y:P?492:384,label:'Pollen',ly:P?32:34,scale:P?.8:.95,draw:g=>{E('circle',{cx:0,cy:0,r:16,fill:'#ffd54a',stroke:'#c99a00','stroke-width':3},g);[[-6,-5],[5,-7],[0,5],[8,3],[-8,4]].forEach(p=>E('circle',{cx:p[0],cy:p[1],r:2.5,fill:'#fff3a0'},g))},use:()=>sc.cross()});
 const gen=['TT','Tt','tt'];
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>A tall mother is crossed with a dwarf father.</b> Drag pollen onto her flower a few times, then name her genes.</p><div class="row"><button data-a="TT">She is TT</button><button data-a="Tt">She is Tt</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Pick the parents</b>, then <b>drag pollen onto the flower</b>.</p><div class="row"><span style="font-size:13px">Father</span>'+gen.map(g=>`<button data-f="${g}">${g}</button>`).join('')+'<span style="font-size:13px">Mother</span>'+gen.map(g=>`<button data-m="${g}">${g}</button>`).join('')+'</div><p id="cnt" style="font-size:13px;color:#55688a;margin:4px 0 0"></p>';
 api.ctrl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>sc.set(b.dataset.f,ma));api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>sc.set(fa,b.dataset.m));api.ctrl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>sc.answer(b.dataset.a));
 plant();sq();kidsRow();if(!chal)sc.set(fa,ma);sc.say(chal?'Pollinate, watch the offspring, then decide.':'Start with TT father and tt mother. Drag the pollen onto the flower.')};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'3D pea plants: a father plant gives pollen to a mother plant, and the seedlings grow in a tray. A Punnett square shows the genes.'});
 const P=sc.portrait;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.set=(f,m)=>{chain=chain.then(async()=>{await rp;if(real&&real.set)real.set(f,m)}).catch(()=>{});return chain};
 sc.cross=()=>{chain=chain.then(async()=>{await rp;if(real&&real.cross)await real.cross()}).catch(()=>{});return chain};
 sc.answer=g=>{if(g==='Tt')api.solved();else api.nope('If the mother were TT, every offspring from a dwarf father would be tall. Look at your dwarf offspring: a dwarf (tt) needs a t from the mother too.')};
 const gen=['TT','Tt','tt'];
 api.ctrl.innerHTML=chal?'<p style="margin:0 0 6px;font-size:14px"><b>A tall mother is crossed with a dwarf father.</b> Drag the pollen onto her flower a few times, then name her genes.</p><div class="row"><button data-a="TT">She is TT</button><button data-a="Tt">She is Tt</button></div><p id="cnt" style="font-size:14px;color:#55688a;margin:4px 0 0"></p>'
  :'<p style="margin:0 0 4px;font-size:14px"><b>Pick the parents</b>, then <b>drag the pollen onto the mother\'s flower</b>.</p><div class="row"><span style="font-size:13px">Father</span>'+gen.map(g=>`<button data-f="${g}">${g}</button>`).join('')+'<span style="font-size:13px">Mother</span>'+gen.map(g=>`<button data-m="${g}">${g}</button>`).join('')+'</div><p id="cnt" style="font-size:13px;color:#55688a;margin:4px 0 0"></p>';
 let fa=chal?'tt':'TT',ma=chal?'Tt':'tt';
 api.ctrl.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>sc.set(b.dataset.f,ma));api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>sc.set(fa,b.dataset.m));api.ctrl.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>sc.answer(b.dataset.a));
 sc.say('Loading the 3D pea plants…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#f1f8ea 55%,#dcecd0 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  const MAT=(c,r)=>new T.MeshStandardMaterial({color:c,roughness:r||.85});
  const E=(g,a,b,c,x,y,z,col,rz,ry,rx)=>{const o=new T.Mesh(new T.SphereGeometry(1,20,14),typeof col==='object'?col:MAT(col));o.scale.set(a,b,c);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const TC=(g,r1,r2,h,x,y,z,col)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r1,h,18),typeof col==='object'?col:MAT(col));o.position.set(x,y,z);g.add(o);return o};
  const BX=(g,x,y,z,a,b,c,col)=>{const o=new T.Mesh(new T.BoxGeometry(a,b,c),typeof col==='object'?col:MAT(col));o.position.set(x,y,z);g.add(o);return o};
  const TUBE=(g,pts,r,mat)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2])));const m=new T.Mesh(new T.TubeGeometry(c,18,r,7,false),mat);g.add(m);return m};
  const tallOf=s=>/T/.test(s);
  const HT=1.55,HD=.72;
  const pea=(tall,flower)=>{const g=G(),h=tall?HT:HD;TC(g,.2,.26,.3,0,.15,0,0xb0623a);E(g,.25,.03,.25,0,.3,0,0x4a3524);
   TUBE(g,[[0,.3,0],[.04,.3+h*.35,0],[-.03,.3+h*.7,0],[.02,.3+h,0]],.032,MAT(0x5a8f3a,.8));
   const n=tall?5:3;for(let i=0;i<n;i++){const y=.5+(h-.35)*i/Math.max(1,n-1)*.85,s=i%2?1:-1;E(g,.2,.025,.09,s*.17,y,0,MAT(0x4f8a3a,.8),0,0,s*-.35);E(g,.14,.02,.07,s*.3,y+.05,.04,MAT(0x5f9a45,.8),0,0,s*-.5)}
   if(tall){TUBE(g,[[.02,.3+h*.8,0],[.12,.3+h*.86,.05],[.2,.3+h*.84,.08],[.22,.3+h*.78,.06]],.01,MAT(0x6fa04a,.8))}
   const f=G();f.position.set(.02,.3+h+.05,0);const pc=flower;E(f,.13,.16,.045,0,.06,0,MAT(pc,.7),0,0,.1);E(f,.09,.07,.05,-.08,-.02,.03,MAT(0xf3f0f4,.7),.4,0,0);E(f,.09,.07,.05,.08,-.02,.03,MAT(0xf3f0f4,.7),-.4,0,0);E(f,.05,.06,.05,0,-.07,.05,MAT(0xf2e6a8,.7));E(f,.04,.04,.04,0,-.16,0,MAT(0x5a8f3a,.8));g.add(f);g.userData.fl=V(.02,.3+h+.1,0);return g};
  const seedling=(tall)=>{const g=G(),h=tall?.55:.28;E(g,.14,.05,.14,0,0,0,0x4a3524);TUBE(g,[[0,0,0],[.02,h*.5,0],[0,h,0]],.02,MAT(0x5a8f3a,.8));E(g,.1,.018,.05,.09,h*.55,0,MAT(0x4f8a3a,.8),0,0,-.4);E(g,.1,.018,.05,-.09,h*.8,0,MAT(0x5f9a45,.8),0,0,.4);E(g,.07,.015,.04,.05,h,0,MAT(0x6fb04a,.8),0,0,-.8);return g};
  const SC=P?.9:1.0;
  const MPOS=P?V(-1.35,-1.0,0):V(-2.3,-1.4,0),FPOS=P?V(1.35,-1.0,0):V(2.3,-1.4,0);
  const fl=new T.Mesh(new T.CylinderGeometry(P?4.2:8.4,P?4.3:8.5,.15,60),w.gloss(0xd9e8cf));fl.position.set(0,P?-4.2:-2.2,0);pivot.add(fl);
  const tray=G();pivot.add(tray);const TRY=P?-3.0:-2.0;BX(tray,0,TRY-.08,0,P?3.6:9.0,.14,.6,0x7a5a3a);
  let mom=null,dad=null,momG=null,dadG=null;
  const PCOL={mom:0xe9a9c9,dad:0xf3f0f4};
  const place=()=>{if(momG)pivot.remove(momG);if(dadG)pivot.remove(dadG);momG=pea(tallOf(chal?'T':ma),0xe9a9c9);dadG=pea(tallOf(chal?'tt':fa),0xf3f0f4);momG.scale.setScalar(SC);dadG.scale.setScalar(SC);momG.position.copy(MPOS);dadG.position.copy(FPOS);pivot.add(momG);pivot.add(dadG)};
  const flP=g=>g.position.clone().add(g.userData.fl.clone().multiplyScalar(SC));
  const rest=V(0,0,1.2),part=G();w.scene.add(part);
  E(part,.12,.12,.12,0,0,0,new T.MeshStandardMaterial({color:0xf4c542,emissive:0x8a6a00,emissiveIntensity:.35,roughness:.6}));for(let i=0;i<7;i++){const a=i*.9;E(part,.04,.04,.04,Math.cos(a)*.14,Math.sin(a*1.3)*.1,Math.sin(a)*.14,0xfff3a0)}
  const hit=new T.Mesh(new T.SphereGeometry(.7,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const FD=P?16:15.5,FY=P?-1.3:-.5,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const css='position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:999px;padding:3px 12px;font:700 '+(P?11:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:5;white-space:nowrap;border:3px solid ';
  const lm=document.createElement('div'),ld=document.createElement('div');lm.style.cssText=css+'#e07aa8';ld.style.cssText=css+'#b9a86a';lm.className=ld.className='d3tidy';w.wrap.appendChild(lm);w.wrap.appendChild(ld);
  const pq=document.createElement('div');pq.style.cssText='position:absolute;'+(P?'left:8px;bottom:8px':'right:12px;top:58px')+';background:rgba(255,255,255,.94);border:3px solid #e1d7ff;border-radius:12px;padding:6px 8px;font:700 '+(P?11:13)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:none;z-index:6';w.wrap.appendChild(pq);
  const tally={},kids=[];let busy=false;const kg=G();pivot.add(kg);
  const col=a=>'<b style="color:'+(a==='T'?'#c0281d':a==='?'?'#7a7a7a':'#1f7fa8')+'">'+a+'</b>';
  const punnett=()=>{const F=chal?['t','t']:fa.split(''),M=chal?['T','?']:ma.split('');let h='<div style="text-align:center;margin-bottom:3px">Father '+F.map(col).join(' ')+'</div><table style="border-collapse:separate;border-spacing:3px;margin:0 auto"><tr><td></td>'+F.map(a=>'<td style="text-align:center">'+col(a)+'</td>').join('')+'</tr>';M.forEach(b=>{h+='<tr><td>'+col(b)+'</td>'+F.map(a=>{const g=[a,b].sort().join('');const q=b==='?';const tall=/T/.test(g)||q;return '<td style="width:'+(P?34:44)+'px;height:'+(P?26:32)+'px;text-align:center;border-radius:7px;border:2px solid #7d6bd6;background:'+(q?'#eee':tall?'#cdeccf':'#d7e6f7')+'">'+(q?'?':g)+'</td>'}).join('')+'</tr>'});h+='</table>';const k=ma+'x'+fa,t=tally[k]||{t:0,d:0};h+='<div style="text-align:center;margin-top:3px;color:#237a47">Tall '+t.t+' · Dwarf '+t.d+'</div>';pq.innerHTML=h};
  const cnt=()=>{const c=api.ctrl.querySelector('#cnt');if(c){const t=Object.entries(tally).map(([k,v])=>k.replace('x',' × ')+': '+v.t+' tall, '+v.d+' dwarf').join(' | ');c.textContent=t||'No offspring yet.'}};
  const rebuildKids=()=>{while(kg.children.length)kg.remove(kg.children[0]);const n=Math.min(kids.length,P?10:16),st=kids.slice(-n),sp=P?.38:.55,x0=-(n-1)*sp/2;st.forEach((t,i)=>{const s=seedling(t);s.position.set(x0+i*sp,TRY,.05);s.scale.setScalar(P?.9:1.1);kg.add(s)})};
  const setLabels=()=>{lm.textContent=chal?'Mother: tall (T?)':'Mother '+ma+(tallOf(ma)?' (tall)':' (dwarf)');ld.textContent=chal?'Father tt (dwarf)':'Father '+fa+(tallOf(fa)?' (tall)':' (dwarf)')};
  const setRest=()=>{rest.copy(w.local(flP(dadG)).add(V(0,.0,.35)));if(!busy)part.position.copy(rest)};
  const lp=g=>w.toScreen(w.local(flP(g)));
  w.loops.push((dt,t)=>{part.rotation.y=t*1.4;const a=lp(momG),b=lp(dadG);lm.style.left=a.x+'px';lm.style.top=(a.y+(P?150:190))+'px';ld.style.left=b.x+'px';ld.style.top=(b.y+(P?150:190))+'px'});
  const doCross=async()=>{if(busy)return;busy=true;const k=ma+'x'+fa;tally[k]=tally[k]||{t:0,d:0};const F=chal?['t','t']:fa.split(''),M=chal?['T','t']:ma.split('');
   sc.say('Pollen lands on the flower… 4 seeds grow.');L.snd.pop&&L.snd.pop();
   const a=part.position.clone(),tg=w.local(flP(momG)).add(V(0,.05,.25));await w.tween(q=>part.position.lerpVectors(a,tg,q),600);w.burst(tg,0xffd34d,12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});await w.wait(250);
   const b=part.position.clone();await w.tween(q=>part.position.lerpVectors(b,rest,q),500);
   for(let i=0;i<4;i++){const g=[F[Math.random()<.5?0:1],M[Math.random()<.5?0:1]].join(''),tall=/T/.test(g);tally[k][tall?'t':'d']++;kids.push(tall)}
   rebuildKids();kg.scale.setScalar(.01);await w.tween(q=>kg.scale.setScalar(.01+.99*q),350);punnett();cnt();busy=false;const t=tally[k];
   if(!chal){const x=tally['ttxTT'],y=tally['TtxTt'];if(x&&x.t+x.d>=4&&y&&y.t+y.d>=20){api.award('did');api.ready();sc.say('About 3 tall : 1 dwarf from two Tt parents. That is the 3:1 ratio.','ok')}else sc.say('Offspring: '+t.t+' tall, '+t.d+' dwarf so far. Pollinate again.')}
   else sc.say('Offspring so far: '+t.t+' tall, '+t.d+' dwarf. Now decide: TT or Tt?')};
  const nearM=()=>{const sp=w.toScreen(part.position),q=lp(momG);return Math.hypot(q.x-sp.x,q.y-sp.y)};
  const TH=()=>Math.max(70,Math.min(w.W,w.H)*.2);
  w.onGrab=()=>{if(busy)return false;L.snd.pop&&L.snd.pop();return true};
  w.onMove=ray=>{const p=w.planeHit(ray,part.position);if(p)part.position.copy(p)};
  w.onDrop=async()=>{if(nearM()<TH())await doCross();else{const a=part.position.clone();await w.tween(q=>part.position.lerpVectors(a,rest,q),350)}};
  real={set:(f,m)=>{if(chal)return;fa=f;ma=m;busy=false;place();setRest();setLabels();punnett();api.ctrl.querySelectorAll('[data-f]').forEach(b=>b.className=b.dataset.f===fa?'pri':'');api.ctrl.querySelectorAll('[data-m]').forEach(b=>b.className=b.dataset.m===ma?'pri':'')},cross:doCross};
  w.pick=()=>({bi:nearM()<TH()?0:-1,bd:nearM()});w.ballScreen=()=>w.toScreen(part.position);w.anchor=()=>lp(momG);w.dbg=()=>({busy,kids:kids.length,tally});
  stage._w3=w;place();setRest();setLabels();punnett();cnt();if(!chal)real.set(fa,ma);
  sc.say(chal?'Drag the pollen onto the mother\'s flower, watch the offspring, then decide.':'Start with TT father and tt mother. Drag the pollen onto the mother\'s flower.');ready()}
};
QLab.register({
id:'c10_mendel',code:'10-B2',title:'Heredity: Mendel\'s pea plant crosses',grade:10,subject:'Biology',emoji:'🌱',
hook:{title:'Why is a child sometimes unlike both parents?',text:'Gregor Mendel crossed pea plants thousands of times. He found that traits are passed on in a pattern you can predict. Be Mendel: pollinate and count.'},
prior:'You know that children look like their parents, and that plants make seeds from flowers.',
guess:{q:'A pure tall pea plant (TT) is crossed with a pure dwarf plant (tt). What are the offspring?',options:['All dwarf','All tall','Half tall, half dwarf','Medium height'],answer:1,hint:'Tall is the dominant trait. One T is enough to be tall.',after:'Pollinate and see what happens.'},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.cross(),'Pure tall × pure dwarf: every plant is tall.',1200],[S=>S.set('Tt','Tt'),'Now cross two hybrids (Tt × Tt).',900],[S=>S.cross(),'Pollinate…',1000],[S=>S.cross(),'…and again. About 3 tall to 1 dwarf.',1000]],
why:['Each trait is controlled by a pair of <span class="word">genes</span>, one from each parent. Different forms of a gene are <span class="word">alleles</span> (T and t).','<b>Dominant</b> allele (T, tall) hides the <b>recessive</b> allele (t, dwarf) when both are present. A plant is dwarf only if it is <b>tt</b>.','Tt × Tt: the Punnett square gives TT, Tt, Tt, tt: <b>3 tall : 1 dwarf</b> (a 3:1 phenotype ratio, 1:2:1 genotype ratio).','Mendel counted thousands of plants. Large numbers matter: with only a few offspring the ratio can look different.'],
check:[{q:'Tt × Tt offspring: what fraction are dwarf (tt)?',options:['0','1/4','1/2','3/4'],answer:1,why:'One of the four boxes in the Punnett square is tt.',hint:'Draw the 2×2 square.'},
 {q:'Which genotype is a tall plant that can still pass on dwarfness?',options:['TT','Tt','tt','None'],answer:1,why:'Tt looks tall but carries a t.',hint:'Hybrid.'},
 {q:'Tall is dominant. A plant with genes tt is…',options:['tall','dwarf','medium','not possible'],answer:1,why:'Without a T, the recessive trait shows.',hint:'Recessive shows only when both are t.'}],
challenge:{text:'A tall mother crossed with a dwarf father gives some dwarf plants. What are her genes: <b>TT or Tt</b>?',win:'To give a dwarf (tt) child she must carry t, so she is Tt.'},
real:['Blood groups, eye colour and many genetic conditions follow similar patterns.','Plant breeders cross varieties to get tall, disease-free crops.','Genetic counsellors use Punnett squares to explain risks.'],
words:{Gene:'A unit of heredity on a chromosome.',Allele:'A different form of the same gene.',Dominant:'An allele that shows even with one copy.',Recessive:'An allele that shows only with two copies.',Genotype:'The genes an organism has (TT, Tt, tt).',Phenotype:'The trait you can see (tall or dwarf).'}
});
})();
