(function(){
const SRC=(typeof document!=='undefined'&&document.currentScript&&document.currentScript.src)||(typeof location!=='undefined'?location.href:'');let A3='';try{A3=new URL('a3/',SRC).href}catch(e){}
const CATS=[["mam","Mammal"],["bird","Bird"],["rep","Reptile"],["amp","Amphibian"],["fish","Fish"]],CI={mam:0,bird:1,rep:2,amp:3,fish:4};
const A=[["Dog","mam","Hair, warm-blooded, feeds milk to its young.","dog"],["Parrot","bird","Feathers, wings, lays hard-shelled eggs.","parrot"],["Snake","rep","Dry scaly skin. Most snakes lay leathery eggs on land.","snake"],["Frog","amp","Moist skin, starts life in water and later lives on land too.","frog"],["Rohu","fish","Gills and fins, lives only in water.","rohu"],["Whale","mam","Lives in water, but breathes air with lungs and feeds milk.","whale"],["Bat","mam","It flies, but it has hair and feeds its young milk.","bat"],["Penguin","bird","It cannot fly, but it has feathers and lays eggs.","penguin"]];
const B=[["Dolphin","mam","Breathes air, feeds milk.","dolphin"],["Lizard","rep","Scaly dry skin.","lizard"],["Toad","amp","Moist skin, lays eggs in water.","toad"],["Eagle","bird","Feathers and a beak.","eagle"],["Shark","fish","Gills and fins. It is a fish, not a mammal.","shark"]];
const build2=function(api){
 const chal=!!api.challenge;
 const cats=[["mam", "Mammal"],["bird", "Bird"],["rep", "Reptile"],["amp", "Amphibian"],["fish", "Fish"]];
 const A=[["Dog","mam","Hair, warm-blooded, feeds milk to its young."],["Parrot","bird","Feathers, wings, lays hard-shelled eggs."],["Snake","rep","Dry scaly skin, lays leathery eggs on land."],["Frog","amp","Moist skin, starts life in water and later lives on land too."],["Rohu","fish","Gills and fins, lives only in water."],["Whale","mam","Lives in water, but breathes air with lungs and feeds milk."],["Bat","mam","It flies, but it has hair and feeds its young milk."],["Penguin","bird","It cannot fly, but it has feathers and lays eggs."]];
 const B=[["Dolphin","mam","Breathes air, feeds milk."],["Lizard","rep","Scaly dry skin."],["Toad","amp","Moist skin, lays eggs in water."],["Eagle","bird","Feathers and a beak."],["Shark","fish","Gills and fins. It is a fish, not a mammal."]];
 QLab.kit.sorter(api,{items:chal?B:A,cats,hint:"Look at skin, breathing, and how the young are born, not at where it lives.",done:()=>chal?api.solved():(api.award('did'),api.ready())})};
const build3=function(api){
 const L=QLab.lab,chal=!!api.challenge,stage=api.stage;
 const sc=L.scene(stage,{alt:'A 3D animal floats in the middle. Drag it onto the pad for its group: mammal, bird, reptile, amphibian or fish.'});
 const P=sc.portrait,ITEMS=chal?B:A;
 const origSleep=sc.sleep;let ready,real=null;const rp=new Promise(r=>ready=r);let chain=Promise.resolve();
 sc.put=(a,b)=>{chain=chain.then(async()=>{await rp;if(real)await real(a,b)}).catch(()=>{});return chain};
 api.ctrl.innerHTML='<p style="margin:0;font-size:14px"><b>'+(chal?'Five more animals, some are tricky.':'Which group is it?')+'</b> Drag the animal onto its pad, or tap a pad name. Look at skin, breathing and babies, not at where it lives. Turn the view by dragging empty space.</p>';
 sc.say('Loading the 3D animals…');
 QLab.d3.load().then(T=>start(T)).catch(e=>{try{console.warn('3D unavailable',e)}catch(x){}ready();build2(api)});
 async function start(T){
  const w=QLab.d3.world(T,stage,sc,{origSleep,bg:'radial-gradient(120% 90% at 50% 25%,#ffffff 0%,#eefaf0 55%,#d6ecdc 100%)'});
  const pivot=w.pivot,V=(x,y,z)=>new T.Vector3(x,y,z),G=()=>new T.Group();
  let STY='skin';const TX={};
  const mkTex=k=>{if(TX[k])return TX[k];const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const R=Math.random;let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
   g.fillStyle='rgb(225,225,225)';g.fillRect(0,0,256,256);
   if(k==='fur'){for(let i=0;i<5200;i++){const x=rnd()*256,y=rnd()*256,a=1.2+rnd()*.6,l=5+rnd()*7,v=130+rnd()*125|0;g.strokeStyle='rgba('+v+','+v+','+v+',.55)';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
   else if(k==='feather'){for(let r=0;r<18;r++)for(let i=-1;i<17;i++){const x=i*16+(r%2)*8,y=r*14,v=185+rnd()*60|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.beginPath();g.ellipse(x+8,y+8,9,10,0,0,Math.PI*2);g.fill();g.strokeStyle='rgba(90,90,90,.55)';g.lineWidth=1.2;g.beginPath();g.arc(x+8,y+4,9,.15,Math.PI-.15);g.stroke();g.strokeStyle='rgba(120,120,120,.35)';g.beginPath();g.moveTo(x+8,y+2);g.lineTo(x+8,y+16);g.stroke()}}
   else if(k==='scale'){for(let r=0;r<22;r++)for(let i=-1;i<22;i++){const x=i*12+(r%2)*6,y=r*11,v=170+rnd()*70|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.beginPath();g.moveTo(x,y+5);g.lineTo(x+6,y);g.lineTo(x+12,y+5);g.lineTo(x+6,y+11);g.closePath();g.fill();g.strokeStyle='rgba(60,60,60,.5)';g.lineWidth=1;g.stroke()}}
   else if(k==='fish'){for(let r=0;r<26;r++)for(let i=-1;i<26;i++){const x=i*10+(r%2)*5,y=r*10,v=200+rnd()*55|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.beginPath();g.arc(x+5,y+4,6.5,0,Math.PI*2);g.fill();g.strokeStyle='rgba(80,80,80,.35)';g.lineWidth=1;g.beginPath();g.arc(x+5,y+4,6.5,-.3,Math.PI+.3);g.stroke()}}
   else if(k==='smooth'){for(let i=0;i<260;i++){const x=rnd()*256,y=rnd()*256,r=6+rnd()*18,v=190+rnd()*50|0;g.fillStyle='rgba('+v+','+v+','+v+',.22)';g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
   else{for(let i=0;i<340;i++){const x=rnd()*256,y=rnd()*256,r=3+rnd()*13,v=150+rnd()*100|0;g.fillStyle='rgba('+v+','+v+','+v+',.38)';g.beginPath();g.arc(x,y,r,0,7);g.fill()}}
   const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=1000;t.repeat.set(k==='scale'?3:2,2);t.needsUpdate=true;return TX[k]=t};
  const ROUGH={fur:.95,feather:.85,scale:.55,fish:.35,smooth:.5,skin:.6};
  const gs=(c,x)=>{if(c===0xffffff||c===0x111111||c===0x222222||c===0x333333)return new T.MeshStandardMaterial({color:c,roughness:.25});return new T.MeshStandardMaterial(Object.assign({color:c,map:mkTex(STY),roughness:ROUGH[STY]||.7,metalness:STY==='fish'?.15:0},x||{}))};
  const E=(g,a,b,c,x,y,z,col,rz,ry,rx)=>{const o=new T.Mesh(new T.SphereGeometry(1,22,16),typeof col==='object'?col:gs(col));o.scale.set(a,b,c);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const CYL=(g,r,h,x,y,z,col,rz,rx,ry)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,h,12),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const TC=(g,r1,r2,h,x,y,z,col,rz,rx,ry)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r1,h,14),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o};
  const CONE=(g,r,h,x,y,z,col,rz,rx,ry,sz)=>{const o=new T.Mesh(new T.ConeGeometry(r,h,14),typeof col==='object'?col:gs(col));o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);if(sz)o.scale.z=sz;g.add(o);return o};
  const eye=(g,x,y,z,r,c)=>{r=(r||.05)*.62;const m=new T.MeshStandardMaterial({color:c&&c!==0x111111?c:0x1a1208,roughness:.12,metalness:.1});E(g,r,r,r,x,y,z,m);E(g,r*.28,r*.28,r*.28,x+r*.55,y+r*.45,z+(z>0?r*.5:-r*.5),0xffffff)};
  const eyes=(g,x,y,z,r,c)=>{eye(g,x,y,z,r,c);eye(g,x,y,-z,r,c)};
  let FT=null;const furT=()=>{if(FT)return FT;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='rgb(236,236,236)';x.fillRect(0,0,256,256);let sd=11;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<14000;i++){const px=rn()*256,py=rn()*256,a=1.1+rn()*.9,l=3+rn()*4,v=150+rn()*105|0;x.strokeStyle='rgba('+v+','+v+','+v+',.55)';x.lineWidth=1;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}FT=new T.CanvasTexture(c);FT.wrapS=FT.wrapT=1000;FT.needsUpdate=true;return FT};
  const V3=(a,b,c)=>new T.Vector3(a,b,c);
  const hx=c=>[Math.pow((c>>16&255)/255,2.2),Math.pow((c>>8&255)/255,2.2),Math.pow((c&255)/255,2.2)];
  const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
  const sst=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  /* loft a smooth organic form along a path; secs=[[x,y,z,ry,rz],...]; colour fn(p,n,u,v)->[r,g,b]; bump = fur surface noise */
  const loft=(g,secs,col,o)=>{o=o||{};const N=o.n||18,S=o.steps||5,bump=o.bump===undefined?.0008:o.bump;
   const cur=new T.CatmullRomCurve3(secs.map(s=>V3(s[0],s[1],s[2])),false,'catmullrom',.5);const L=secs.length-1,pos=[],cl=[],uv=[],idx=[];
   const rad=t=>{const f=t*L,i=Math.min(L-1,Math.floor(f)),k=f-i,a=secs[i],b=secs[i+1],e=k*k*(3-2*k);return[a[3]+(b[3]-a[3])*e,a[4]+(b[4]-a[4])*e]};
   const M=L*S;let sideP=null;for(let j=0;j<=M;j++){const t=j/M,c=cur.getPoint(t),tn=cur.getTangent(t).normalize();let side;if(!sideP){side=V3(0,0,1)}else side=sideP.clone();side.addScaledVector(tn,-side.dot(tn));if(side.lengthSq()<1e-6)side=V3(1,0,0);side.normalize();sideP=side.clone();const up2=V3().crossVectors(side,tn).normalize(),r=rad(t);
    for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);let rr=1+(hash(Math.floor(i/2)*3.1,Math.floor(j/2)*1.7,secs[0][0])-.5)*2*bump/.05;const p=V3(c.x+side.x*r[1]*ca*rr+up2.x*r[0]*sa*rr,c.y+side.y*r[1]*ca*rr+up2.y*r[0]*sa*rr,c.z+side.z*r[1]*ca*rr+up2.z*r[0]*sa*rr);
     pos.push(p.x,p.y,p.z);const nrm=V3(side.x*ca/Math.max(r[1],.01)+up2.x*sa/Math.max(r[0],.01),side.y*ca/Math.max(r[1],.01)+up2.y*sa/Math.max(r[0],.01),side.z*ca/Math.max(r[1],.01)+up2.z*sa/Math.max(r[0],.01)).normalize();
     const cc=col(p,nrm,t,i/N);cl.push(cc[0],cc[1],cc[2]);uv.push(p.x*5+p.z*3.7,p.y*5+p.z*2.3)}}
   const W=N+1;for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*W+i,b=a+1,c=a+W,d=c+1;idx.push(a,c,b,b,c,d)}
   /* end caps: close each end with a fan so the shape is solid */
   [0,M].forEach(j=>{const c=cur.getPoint(j/M),ci=pos.length/3;pos.push(c.x,c.y,c.z);const k=j*W;cl.push(cl[k*3],cl[k*3+1],cl[k*3+2]);uv.push(.5,j?1:0);for(let i=0;i<N;i++){j?idx.push(k+i,k+i+1,ci):idx.push(k+i+1,k+i,ci)}});
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(cl),3));geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));geo.setIndex(idx);geo.computeVertexNormals();
   const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,map:furT(),bumpMap:furT(),bumpScale:2.2,roughness:o.rough||1,metalness:0}));g.add(m);return m};
  /* one fur tuft: thin tapered blade pointing along dir */
  const tuft=(g,p,dir,len,col,w)=>{const m=new T.Mesh(new T.ConeGeometry((w||.012)*.55,len*.8,4),new T.MeshStandardMaterial({color:col,roughness:1}));m.position.set(p[0],p[1],p[2]);const d=V3(dir[0],dir[1],dir[2]).normalize();m.quaternion.setFromUnitVectors(V3(0,1,0),d);m.position.addScaledVector(d,len*.5);g.add(m);return m};
  const blob=(g,a,b,ry,rz,col)=>{const sc=[];for(let k=0;k<=6;k++){const u=k/6,w=Math.sqrt(Math.max(.02,1-Math.pow(u*2-1,2)));sc.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,ry*w,rz*w])}return loft(g,sc,col,{n:14,steps:3,bump:.0008})};
  const FM=(c,r)=>new T.MeshStandardMaterial({color:c,map:furT(),roughness:r||1});
  const MT=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r===undefined?.8:r,metalness:m||0});
  const MK={
   dog(){const g=G();
    /* German-shepherd colouring: black saddle, tan flanks and legs, cream chest and belly, black muzzle */
    const TAN=hx(0xa07a50),DK=hx(0x211b17),CR=hx(0xd8c9a8),MZ=hx(0x16110e),RED=hx(0x9a6a3a);
    const coat=(p,n,t,u)=>{let c=TAN;const nz=Math.sin(p.x*13+p.y*7)*Math.sin(p.z*19+p.x*5)*.035;
     const saddle=sst(-.05,.55,n.y)*sst(-.72,-.55,p.x)*(1-sst(.3,.6,p.x))*(p.y>-.02?1:0)+sst(.3,.7,n.y)*sst(.5,.75,p.x)*(1-sst(.8,.95,p.x))*.6;c=mix(c,DK,Math.min(1,saddle)*.95);
     const belly=sst(-.35,-.8,n.y);c=mix(c,CR,belly*(p.y<.12?1:0)*(p.x>-.45?1:.4));return[c[0]+nz,c[1]+nz,c[2]+nz]};
    /* torso: rump to chest, waist tucked, deep chest */
    loft(g,[[-.68,.1,0,.12,.11],[-.52,.12,0,.22,.18],[-.32,.12,0,.22,.17],[-.12,.14,0,.21,.16],[.08,.1,0,.24,.18],[.26,.05,0,.27,.19],[.4,.07,0,.24,.17],[.5,.12,0,.17,.12]],coat,{n:22,bump:.0008});
    /* neck with ruff */
    loft(g,[[.32,.1,0,.23,.17],[.52,.17,0,.18,.14],[.7,.3,0,.15,.115],[.8,.38,0,.125,.1],[.84,.4,0,.115,.095]],(p,n,t,u)=>{const c=coat(p,n,t,u);const m=mix(c,CR,sst(-.2,-.9,n.y)*.8);return m},{n:16});
    /* skull */
    loft(g,[[.8,.4,0,.12,.095],[.88,.425,0,.13,.11],[.96,.41,0,.115,.1],[1.02,.38,0,.09,.08]],(p,n,t,u)=>{let c=TAN;c=mix(c,DK,sst(.2,.8,n.y)*.55*(1-t));return c},{n:16});
    /* muzzle: long, tapering, black mask on top and sides */
    loft(g,[[.98,.365,0,.08,.07],[1.06,.345,0,.068,.06],[1.14,.33,0,.056,.05],[1.19,.325,0,.05,.044]],(p,n,t,u)=>{const m=mix(TAN,MZ,sst(.05,.5,t)*.95);return mix(m,CR,sst(-.4,-.9,n.y)*.9)},{n:14,bump:.002});
    /* lower jaw, cream */
    loft(g,[[.96,.3,0,.036,.052],[1.05,.292,0,.03,.045],[1.15,.29,0,.027,.038]],(p,n,t)=>mix(CR,MZ,sst(.6,1,t)*.4),{n:10,bump:.002});
    /* nose pad: wet black */
    const nose=new T.Mesh(new T.SphereGeometry(1,14,10),MT(0x0c0b0a,.35));nose.scale.set(.034,.028,.045);nose.position.set(1.21,.322,0);g.add(nose);
    /* nostrils */
    [-1,1].forEach(s=>{const n2=new T.Mesh(new T.SphereGeometry(1,8,6),MT(0x000000,.9));n2.scale.set(.012,.008,.01);n2.position.set(1.238,.33,s*.016);g.add(n2)});
    /* eyes: small, amber-brown, almond, set slightly forward-facing */
    [-1,1].forEach(s=>{const ew=new T.Mesh(new T.SphereGeometry(1,12,10),MT(0xd9cdb4,.6));ew.scale.set(.026,.016,.012);ew.position.set(.95,.435,s*.085);ew.rotation.y=s*.5;g.add(ew);
     const ir=new T.Mesh(new T.SphereGeometry(1,12,10),MT(0x5a3412,.3));ir.scale.set(.016,.0155,.01);ir.position.set(.96,.435,s*.092);ir.rotation.y=s*.5;g.add(ir);
     const pu=new T.Mesh(new T.SphereGeometry(1,8,8),MT(0x050403,.2));pu.scale.set(.008,.008,.006);pu.position.set(.966,.436,s*.097);g.add(pu);
     const br=new T.Mesh(new T.SphereGeometry(1,10,8),FM(0x2a2018));br.scale.set(.045,.012,.02);br.position.set(.95,.465,s*.082);br.rotation.set(s*.2,s*.3,0);g.add(br)});
    /* ears: tall, flat, pointed, tan outside, cream fur inside, dark tip */
    [-1,1].forEach(s=>{const ear=G();ear.position.set(.84,.5,s*.085);ear.rotation.set(s*-.28,0,.1);
     loft(ear,[[0,0,0,.07,.03],[.02,.12,0,.055,.024],[.04,.22,0,.03,.016],[.05,.29,0,.008,.008]],(p,n,t)=>{let c=mix(TAN,hx(0x6a4a2a),.35);c=mix(c,CR,sst(.2,.8,n.x)*(1-t)*.9);return mix(c,DK,sst(.82,1,t)*.9)},{n:12,steps:4,bump:.0008});
     g.add(ear)});
    /* legs: shoulder, elbow, forearm, wrist, paw (front); thigh, stifle, hock, metatarsus, paw (hind) */
    const legCol=(p,n)=>{const nz=Math.sin(p.x*15+p.y*9)*Math.sin(p.z*21)*.03;let c=mix(TAN,CR,sst(-.1,-.9,n.y)*.2);return[c[0]+nz,c[1]+nz,c[2]+nz]};
    [-1,1].forEach(s=>{
     /* front */
     loft(g,[[.44,.28,s*.1,.07,.05],[.4,.12,s*.14,.15,.1],[.33,-.1,s*.145,.115,.08],[.31,-.26,s*.14,.085,.065],[.37,-.5,s*.125,.058,.05],[.395,-.68,s*.12,.048,.042],[.41,-.78,s*.12,.044,.04]],legCol,{n:16,steps:6,bump:.002});
     /* shoulder blade mass */
     /* paw: toes together, dark claws */
     const paw=new T.Mesh(new T.SphereGeometry(1,14,10),FM(0xcdb58a));paw.scale.set(.085,.036,.052);paw.position.set(.455,-.805,s*.12);g.add(paw);
     for(let k=-1;k<=1;k++){const cl=new T.Mesh(new T.ConeGeometry(.01,.03,6),MT(0x1a1512,.6));cl.rotation.z=-Math.PI/2;cl.position.set(.54,-.815,s*(.12+k*.024));g.add(cl)}
     /* hind */
     loft(g,[[-.42,.3,s*.1,.08,.05],[-.44,.16,s*.16,.22,.11],[-.4,-.04,s*.18,.21,.115],[-.3,-.26,s*.17,.13,.085],[-.5,-.54,s*.15,.06,.05],[-.52,-.7,s*.145,.042,.038],[-.5,-.78,s*.145,.04,.036]],legCol,{n:16,steps:6,bump:.002});
     const pawH=new T.Mesh(new T.SphereGeometry(1,14,10),FM(0xcdb58a));pawH.scale.set(.085,.036,.052);pawH.position.set(-.45,-.805,s*.145);g.add(pawH);
     for(let k=-1;k<=1;k++){const cl=new T.Mesh(new T.ConeGeometry(.01,.03,6),MT(0x1a1512,.6));cl.rotation.z=-Math.PI/2;cl.position.set(-.36,-.815,s*(.145+k*.024));g.add(cl)}
    });
    /* tail: bushy sabre, dark above and at the tip */
    loft(g,[[-.66,.1,0,.05,.05],[-.84,.06,0,.075,.075],[-1.04,-.06,0,.085,.085],[-1.12,-.26,0,.07,.07],[-1.1,-.44,0,.035,.035]],(p,n,t)=>{let c=mix(TAN,DK,sst(.1,.7,n.y)*.9);c=mix(c,DK,sst(.8,1,t)*.8);return c},{n:12,bump:.006});
    /* fur tufts: chest ruff, cheeks, neck, thigh feathering, tail */
    for(let i=0;i<22;i++){const a=i/22;tuft(g,[.58-a*.1,-.05-a*.15,(hash(i,1,2)-.5)*.2],[-.5,-.6,(hash(i,3,4)-.5)*.4],.09,0xcdb88e,.012)}
    
    
    
    for(let i=0;i<16;i++){const t=i/16;tuft(g,[-.85-t*.28,.05-t*.35,(hash(i,8,9)-.5)*.14],[-.4,-.7,(hash(i,1,5)-.5)*.5],.09,t>.85?0x1a1512:0x3a2a1c,.014)}
    return g},
   parrot(){const g=G();E(g,.28,.46,.25,0,0,0,0xb8261f);E(g,.24,.34,.2,.06,-.03,0,0xd0453a);E(g,.22,.22,.22,.02,.56,0,0xb8261f);CONE(g,.1,.26,.24,.5,0,0xd9a23a,-Math.PI/2.4);E(g,.06,.12,.2,-.06,.05,.25,0x2a5fa8,.1);E(g,.06,.12,.2,-.06,.05,-.25,0x2a5fa8,.1);E(g,.07,.3,.22,-.06,-.1,.27,0xe0b832,.1);E(g,.07,.3,.22,-.06,-.1,-.27,0xe0b832,.1);E(g,.07,.52,.12,-.16,-.65,0,0x2f6a38,.12);E(g,.05,.4,.07,-.2,-.62,.0,0x2a5fa8,.12);eyes(g,.15,.62,.16,.05);CYL(g,.02,.2,.05,-.52,.07,0xd9a23a);CYL(g,.02,.2,.05,-.52,-.07,0xd9a23a);for(let i=0;i<5;i++){E(g,.05,.1,.015,.06,.2-i*.12,.23,0x9c1f1a,.05);E(g,.05,.1,.015,.06,.2-i*.12,-.23,0x9c1f1a,.05)}return g},
   snake(){const g=G();const N=26;for(let i=0;i<N;i++){const k=i/(N-1),x=.9-k*1.9,z=Math.sin(k*8)*.28*(.4+k),r=.11*(1-k*.8)+.015;E(g,r,r,r*1.05,x,r-.02,z,i%4<2?0x5b7a3a:0x3e5a28)}E(g,.16,.09,.11,.98,.08,.05,0x5b7a3a);eyes(g,1.02,.15,.07,.03,0xe0b832);E(g,.14,.012,.012,1.2,.06,.04,0xb8261f);E(g,.04,.012,.012,1.33,.07,.07,0xb8261f,.5);E(g,.04,.012,.012,1.33,.07,.01,0xb8261f,-.5);g.position.y=-.05;return g},
   frog(){const g=G(),c=0x6b8a3c;E(g,.46,.26,.32,0,0,0,c);E(g,.34,.14,.26,.06,-.1,0,0xd9d9a8);E(g,.26,.2,.3,.38,.05,0,c);E(g,.1,.1,.1,.4,.26,.2,0x7d9a48);E(g,.1,.1,.1,.4,.26,-.2,0x7d9a48);eyes(g,.46,.3,.2,.1,0x2a1a08);
   for(const z of[1,-1]){E(g,.28,.17,.12,-.18,.0,z*.3,c,z*.3);TC(g,.07,.04,.42,-.32,-.12,z*.4,c,1.3,0,0);TC(g,.05,.03,.4,-.02,-.28,z*.42,c,-.9);E(g,.2,.03,.08,.1,-.4,z*.42,0x55703a);TC(g,.05,.035,.3,.34,-.14,z*.2,c,-.2);E(g,.09,.025,.07,.42,-.3,z*.2,0x55703a)}
   E(g,.03,.012,.2,.62,.02,0,0x2a4220);return g},
   rohu(){const g=G(),b=0x6f7358,sd=0xc9c9b8,f=0x9a4c3c;E(g,.95,.25,.17,0,0,0,b);E(g,.8,.14,.16,.0,-.1,0,sd);E(g,.34,.2,.14,.78,0,0,b);E(g,.32,.14,.12,-.8,0,0,b);TC(g,.07,.03,.3,-1.0,0,0,b,Math.PI/2);CONE(g,.3,.4,-1.2,0,0,f,-Math.PI/2,0,0,.15);CONE(g,.16,.4,-.05,.3,0,f,-.5,0,0,.15);CONE(g,.08,.2,-.6,.14,0,f,.5,0,0,.15);CONE(g,.1,.22,-.55,-.14,0,f,-.4,0,0,.15);E(g,.17,.03,.08,.3,-.18,.15,f,.6);E(g,.17,.03,.08,.3,-.18,-.15,f,.6);E(g,.03,.17,.13,.52,0,.1,0x55564a);E(g,.03,.17,.13,.52,0,-.1,0x55564a);eyes(g,.8,.07,.12,.06);E(g,.03,.02,.06,1.1,-.02,0,0x4a4a3c);return g},
   whale(){const g=G();E(g,1.05,.5,.5,0,0,0,0x4b5c6c);E(g,.9,.28,.46,.05,-.25,0,0xd5dadc);E(g,.5,.24,.2,-1.05,.1,0,0x4b5c6c,.15);E(g,.12,.04,.4,-1.5,.2,.3,0x3b4a58,0,.5);E(g,.12,.04,.4,-1.5,.2,-.3,0x3b4a58,0,-.5);E(g,.32,.05,.12,.4,-.4,.5,0x3b4a58,.5,.4);E(g,.32,.05,.12,.4,-.4,-.5,0x3b4a58,.5,-.4);eyes(g,.8,.1,.42,.05);for(let i=0;i<7;i++)E(g,.03,.06,.03,.45+(i%3)*.06,.55+i*.07,(i%2?.05:-.05),0xdfe9ee);E(g,.03,.14,.06,.45,.54,0,0x1a2a38);for(let i=0;i<4;i++)E(g,.2,.012,.012,.65,-.25+i*.05,.46,0x9fb0bc);return g},
   bat(){const g=G(),b=0x4a382c;E(g,.17,.26,.15,0,0,0,b);E(g,.14,.14,.14,.03,.3,0,0x5a4637);CONE(g,.05,.16,.02,.46,.07,b);CONE(g,.05,.16,.02,.46,-.07,b);eyes(g,.12,.33,.07,.03);E(g,.05,.03,.04,.16,.27,0,0xe8a0a0);for(const s of[1,-1]){E(g,.5,.012,.52,-.08,.1,s*.62,0x2c2018,0,0,s*.2);for(let i=0;i<4;i++)CYL(g,.012,.95,-.05+i*.0,.1,s*.55,0x5a4637,Math.PI/2,0,0,(i-1.5)*.35*s).position.set(-.05-i*.16+.1,.1+.0,s*.55);CYL(g,.018,.3,.15,.18,s*.2,0x5a4637,0,.3*s)}for(let i=0;i<10;i++)E(g,.03,.05,.03,.12*Math.cos(i*.6),-.1+i*.04,.14*Math.sin(i*.9),0x6a5440);E(g,.04,.12,.03,-.02,-.35,.04,b);return g},
   penguin(){const g=G();E(g,.36,.56,.3,0,0,0,0x1c2128);E(g,.28,.5,.26,.08,-.02,0,0xffffff);E(g,.22,.22,.22,.0,.6,0,0x1c2128);E(g,.1,.1,.1,.16,.57,.13,0xffffff);E(g,.1,.1,.1,.16,.57,-.13,0xffffff);CONE(g,.07,.22,.26,.54,0,0xd9a23a,-Math.PI/2);eyes(g,.17,.66,.1,.04);E(g,.07,.3,.12,0,.05,.34,0x1c2128,.25);E(g,.07,.3,.12,0,.05,-.34,0x1c2128,-.25);E(g,.17,.04,.1,.1,-.57,.13,0xd9a23a);E(g,.17,.04,.1,.1,-.57,-.13,0xd9a23a);E(g,.1,.2,.1,-.28,-.35,0,0x1c2128,.5);return g},
   dolphin(){const g=G();E(g,.95,.3,.27,0,0,0,0x6f7e89);E(g,.85,.14,.24,.05,-.14,0,0xdde3e6);E(g,.22,.07,.07,1.0,-.06,0,0x6f7e89);E(g,.4,.18,.2,-.85,.05,0,0x6f7e89,.1);CONE(g,.14,.34,-.1,.4,0,0x55636e,.3,0,0,.4);E(g,.12,.03,.28,-1.2,.1,.22,0x55636e,0,.5);E(g,.12,.03,.28,-1.2,.1,-.22,0x55636e,0,-.5);E(g,.22,.04,.1,.4,-.25,.3,0x55636e,.4,.4);E(g,.22,.04,.1,.4,-.25,-.3,0x55636e,.4,-.4);eyes(g,.68,.1,.22,.045);E(g,.14,.012,.012,.98,-.07,.06,0x24303a);return g},
   lizard(){const g=G(),c=0x7a8c3e;E(g,.4,.14,.19,0,0,0,c);E(g,.34,.07,.16,.02,-.08,0,0xcbd2a0);E(g,.2,.11,.13,.55,.04,0,c);eyes(g,.64,.1,.1,.04,0xe0b832);for(let i=0;i<14;i++){const k=i/13;E(g,.12*(1-k)+.02,.1*(1-k)+.02,.1*(1-k)+.02,-.4-k*1.0,-.02-k*.05,Math.sin(k*4)*.12,c)}for(let i=0;i<9;i++)E(g,.03,.03,.03,-.3+i*.12,.15,0,0x56662c);[[.3,1],[.3,-1],[-.3,1],[-.3,-1]].forEach(p=>{TC(g,.045,.03,.26,p[0],-.1,p[1]*.28,c,0,p[1]*.9);E(g,.09,.025,.06,p[0]+.04,-.2,p[1]*.38,c)});E(g,.12,.012,.012,.78,.02,0,0xb8261f);return g},
   toad(){const g=G(),c=0x7b6246;E(g,.46,.32,.38,0,0,0,c);E(g,.36,.2,.32,.04,-.1,0,0xcdbb98);for(let i=0;i<18;i++){const a=i*2.4,r=.3+(i%3)*.04;E(g,.05,.05,.05,r*Math.cos(a)*.9,.24+Math.sin(i)*.04,r*Math.sin(a)*.8,0x5a4330)}E(g,.12,.12,.12,.3,.28,.2,0xb98a2e);E(g,.12,.12,.12,.3,.28,-.2,0xb98a2e);eyes(g,.38,.31,.2,.07);E(g,.26,.14,.1,-.2,-.05,.38,c,.3);E(g,.26,.14,.1,-.2,-.05,-.38,c,-.3);CYL(g,.06,.3,.3,-.2,.22,c,-.2);CYL(g,.06,.3,.3,-.2,-.22,c,-.2);[[.45,.28],[.45,-.28],[-.1,.5],[-.1,-.5]].forEach(p=>E(g,.09,.03,.1,p[0],-.34,p[1],0x5a4330));E(g,.03,.012,.22,.46,.05,0,0x2a1e12);return g},
   eagle(){const g=G();E(g,.3,.42,.24,0,0,0,0x5a3b22);E(g,.2,.28,.2,.06,-.02,0,0x7a5430);E(g,.2,.2,.2,.1,.52,0,0xffffff);CONE(g,.07,.22,.34,.5,0,0xd9a21b,-Math.PI/2.2);CONE(g,.035,.1,.42,.4,0,0xd9a21b,Math.PI+.4);eyes(g,.22,.58,.15,.045,0x3a2a00);E(g,.07,.36,.2,-.08,-.02,.24,0x3f2815,.1);E(g,.07,.36,.2,-.08,-.02,-.24,0x3f2815,.1);E(g,.08,.34,.16,-.14,-.6,0,0xffffff,.15);E(g,.04,.3,.1,-.17,-.6,0,0x3f2815,.15);CYL(g,.03,.22,.05,-.48,.08,0xd9a21b);CYL(g,.03,.22,.05,-.48,-.08,0xd9a21b);for(let i=0;i<4;i++){E(g,.06,.08,.015,.05,.18-i*.14,.22,0x6b4528,.05);E(g,.06,.08,.015,.05,.18-i*.14,-.22,0x6b4528,.05)}return g},
   shark(){const g=G();E(g,1.0,.32,.3,0,0,0,0x77878f);E(g,.9,.16,.27,.05,-.16,0,0xe4e9ea);CONE(g,.22,.4,1.08,0,0,0x77878f,-Math.PI/2);CONE(g,.2,.5,-.1,.55,0,0x66767e,.35,0,0,.3);CONE(g,.18,.75,-1.12,.35,0,0x66767e,.45,0,0,.35);CONE(g,.1,.45,-1.05,-.25,0,0x66767e,Math.PI-.5,0,0,.35);E(g,.3,.04,.12,.4,-.3,.32,0x66767e,.6,.5);E(g,.3,.04,.12,.4,-.3,-.32,0x66767e,.6,-.5);eyes(g,.8,.1,.2,.045);for(let i=0;i<3;i++){E(g,.012,.12,.02,.4-i*.07,.02,.28,0x2b3b44);E(g,.012,.12,.02,.4-i*.07,.02,-.28,0x2b3b44)}for(let i=0;i<4;i++)CONE(g,.02,.05,1.2-i*.0,-.14,-.08+i*.05,0xffffff,0);return g}
  };
  const STYLE={dog:'fur',bat:'fur',parrot:'feather',penguin:'feather',eagle:'feather',snake:'scale',lizard:'scale',frog:'skin',toad:'skin',rohu:'fish',shark:'smooth',whale:'smooth',dolphin:'smooth'};const MESH={dog:1,eagle:1,parrot:1,penguin:1,snake:1,lizard:1,frog:1,toad:1,rohu:1,shark:1,whale:1,dolphin:1,bat:1},SZ={dog:1,eagle:1,parrot:1,penguin:.62,snake:1.15,lizard:1.1,frog:1,toad:1,rohu:1,shark:1.05,whale:1,dolphin:1,bat:1.1},MC={};
  const b64=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};
  const loadMesh=k=>MC[k]||(MC[k]=(async()=>{const J=await (await fetch(A3+k+'.json')).json();
   const q=b64(J.p,Int16Array),u=b64(J.uv,Uint16Array),ix=b64(J.i,Uint16Array);const pos=new Float32Array(q.length),uv=new Float32Array(u.length);
   for(let i=0;i<q.length;i++)pos[i]=q[i]/32767;for(let i=0;i<u.length;i++)uv[i]=u[i]/65535;
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));geo.computeVertexNormals();
   const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=A3+k+'.jpg'});
   const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;cv.getContext('2d').drawImage(img,0,0);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4;t.needsUpdate=true;
   const m=new T.Mesh(geo,new T.MeshStandardMaterial({map:t,roughness:.88,metalness:0}));const g=new T.Group();m.rotation.y=Math.PI;g.add(m);g.scale.setScalar(SZ[k]||1);return g})());
  const build=k=>{STY=STYLE[k]||'skin';const g=MK[k]();if(MESH[k]){loadMesh(k).then(src=>{const n=src.clone();if(g.parent||true){while(g.children.length)g.remove(g.children[0]);g.add(n)}}).catch(e=>{try{console.warn('mesh fallback',k,e)}catch(x){}})}return g};
  const padCols=[0xffb347,0x5ec8ff,0x7ed957,0x46d9b0,0x5b8cff];
  const PADS=P?[V(-1.7,-.9,.6),V(0,-.9,.6),V(1.7,-.9,.6),V(-.9,-2.7,.6),V(.9,-2.7,.6)]:[V(-4.6,-1.3,.7),V(-2.3,-1.3,.7),V(0,-1.3,.7),V(2.3,-1.3,.7),V(4.6,-1.3,.7)];
  const PR=P?.7:.95;
  const fl=new T.Mesh(new T.CylinderGeometry(P?3.6:7,P?3.7:7.1,.15,60),w.gloss(0xbfe3c8));fl.position.set(0,P?-3.8:-2.2,0);pivot.add(fl);
  const pads=PADS.map((p,i)=>{const g=G();g.position.copy(p);pivot.add(g);const d=new T.Mesh(new T.CylinderGeometry(PR,PR,.12,40),gs(padCols[i]));g.add(d);const r=new T.Mesh(new T.TorusGeometry(PR,.05,10,40),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));r.rotation.x=Math.PI/2;r.position.y=.06;g.add(r);return{g,d,r,n:0}});
  const labs=CATS.map((c,i)=>{const e=document.createElement('div');e.textContent=c[1];e.style.cssText='position:absolute;transform:translate(-50%,-50%);background:#fff;border:3px solid #'+padCols[i].toString(16).padStart(6,'0')+';border-radius:999px;padding:3px 12px;font:700 '+(P?12:14)+'px "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;cursor:pointer;pointer-events:auto;z-index:5;white-space:nowrap';e.addEventListener('click',()=>{if(!busy&&!done)sc.put(cur,i)});w.wrap.appendChild(e);return e});
  const rest=P?V(0,1.6,1.2):V(0,.9,1.2),part=G();w.scene.add(part);part.position.copy(rest);
  const hit=new T.Mesh(new T.SphereGeometry(1.0,12,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));part.add(hit);w.draggables=[hit];
  const halo=new T.Mesh(new T.TorusGeometry(1.1,.02,8,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}));part.add(halo);
  let model=null,cur=0,done=false,errs=0,busy=false,dragging=false,hov=-1;const PS=P?1.1:1.8;
  const rb=document.createElement('button');rb.className='d3btn';rb.textContent='Reset view';if(P){rb.style.bottom='auto';rb.style.left='auto';rb.style.right='8px';rb.style.top='70px'}else rb.style.left='10px';w.wrap.appendChild(rb);rb.onclick=()=>FULL();
  const cb=document.createElement('button');cb.className='d3btn';cb.textContent='Credits';if(P){cb.style.bottom='auto';cb.style.left='auto';cb.style.right='8px';cb.style.top='104px'}else cb.style.left='108px';w.wrap.appendChild(cb);
  const cr=document.createElement('div');cr.style.cssText='position:absolute;left:10px;right:10px;bottom:48px;display:none;background:#fff;border:3px solid #cfe9d6;border-radius:14px;padding:8px 12px;font:600 12px/1.4 "OSH Fredoka",ui-rounded,system-ui,sans-serif;color:#2b2350;pointer-events:auto;z-index:30';
  cr.textContent='Animals shown as realistic 3D models are made from AI-generated photo-real pictures turned into 3D with the open Hunyuan3D-2 model; the rest are simple friendly 3D drawings made by OSH. Group features checked against Britannica, the University of Minnesota open biology text and school science notes. Real animals vary: for example some snakes give birth to live young.';
  cb.onclick=()=>{cr.style.display=cr.style.display==='none'?'block':'none'};w.wrap.appendChild(cr);
  const FD=P?13:13,FY=P?-.5:.0,FULL=()=>w.focus(V(0,FY,0),FD);w.resetView=FULL;w.focus(V(0,FY,0),FD,true);
  const setPart=()=>{if(model){part.remove(model);model=null}if(cur>=ITEMS.length)return;model=build(ITEMS[cur][3]);model.scale.setScalar(PS);part.add(model);part.position.copy(rest);part.scale.setScalar(.01);w.tween(k=>part.scale.setScalar(.01+.99*k),350);sc.say((chal?'':'Animal '+(cur+1)+' of '+ITEMS.length+': ')+ITEMS[cur][0]+'. Which group is it in?')};
  const zs=i=>w.toScreen(w.local(PADS[i]));
  w.loops.push((dt,t)=>{halo.rotation.x=t*1.4;halo.rotation.y=t*.9;halo.visible=!done&&!busy;if(model&&!dragging)model.rotation.y=.7*Math.sin(t*.7)-.2;
   pads.forEach((p,i)=>{p.r.material.opacity=hov===i?1:.55;p.g.scale.setScalar(hov===i?1.08:1);p.g.children.forEach((c,j)=>{if(j>1){c.position.y=.12+.04*Math.sin(t*2+j)}})});
   labs.forEach((e,i)=>{const q=zs(i);e.style.left=q.x+'px';e.style.top=(q.y+(P?38:56))+'px'})});
  const celebrate=async()=>{FULL();for(let i=0;i<5;i++){w.burst(V(-4+Math.random()*8,0+Math.random()*2.5,1),[0xffd34d,0xff8fc7,0x8fd3ff,0xb9a3ff,0x9be8b6][i%5],16,{s:.05,v:1.6,up:1.8,g:-2.4,life:1.6});L.snd.pop&&L.snd.pop();await w.wait(160)}try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}};
  const back=async()=>{const a=part.position.clone();await w.tween(k=>part.position.lerpVectors(a,rest,k),350)};
  real=async(step,zone)=>{
   if(done||busy||step!==cur)return;const it=ITEMS[cur],right=CI[it[1]];
   if(zone!==right){errs++;L.snd.no&&L.snd.no();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
    sc.say(chal?'Not that group. Look at its skin, how it breathes and how its babies start. Try again.':'Not that group. Look at the skin, how it breathes and its babies, not where it lives.','bad');
    if(chal&&errs>=3)api.nope('Mammals: hair and milk (dolphin). Birds: feathers (eagle). Reptiles: dry scales (lizard). Amphibians: moist skin (toad). Fish: gills and fins (shark).');
    await back();return}
   busy=true;L.snd.drop&&L.snd.drop();
   const pd=pads[zone],n=pd.n++,off=[[-.3,-.12],[.3,-.12],[0,.3],[-.3,.45],[.3,.45]][n%5];const tgt=w.local(V(PADS[zone].x+off[0],PADS[zone].y+.35,PADS[zone].z+off[1]));
   const a=part.position.clone();await w.tween(k=>{part.position.lerpVectors(a,tgt,k)},420);
   const m=model;part.remove(m);m.scale.setScalar(P?.3:.34);m.position.copy(new T.Vector3(off[0],.32,off[1]));pd.g.add(m);part.scale.setScalar(.01);model=null;
   w.burst(w.local(PADS[zone]).add(V(0,.4,0)),padCols[zone],12,{s:.04,v:.6,up:.5,g:-.4,life:1.0});L.snd.pop&&L.snd.pop();
   sc.say(it[0]+' is a '+CATS[zone][1].toLowerCase()+'. '+it[2],'ok');await w.wait(900);
   cur++;busy=false;if(cur>=ITEMS.length){done=true;L.snd.ok&&L.snd.ok();celebrate();if(chal)api.solved();else{api.award('did');api.ready();sc.say('All sorted! Mammals: hair and milk. Birds: feathers. Reptiles: dry scales. Amphibians: moist skin. Fish: gills and fins. A whale and a bat are mammals, a penguin is a bird.','ok')}}else setPart()};
  w.onGrab=()=>{if(done||busy)return false;dragging=true;L.snd.pop&&L.snd.pop();return true};
  const near=()=>{const sp=w.toScreen(part.position);let bi=-1,bd=1e9;for(let i=0;i<5;i++){const q=zs(i),d=Math.hypot(q.x-sp.x,q.y-sp.y);if(d<bd){bd=d;bi=i}}return{bi,bd}};
  const TH=()=>Math.max(60,Math.min(w.W,w.H)*.17);
  w.onMove=ray=>{const p=w.planeHit(ray,part.position);if(p)part.position.copy(p);const r=near();hov=r.bd<TH()?r.bi:-1};
  w.onDrop=async()=>{dragging=false;const r=near();w.last={bi:r.bi,bd:r.bd,th:TH(),cur};hov=-1;if(r.bd>TH()){await back();return}await sc.put(cur,r.bi)};
  w.pick=near;w.ballScreen=()=>w.toScreen(part.position);w.anchor=i=>zs(i);w.dbg=()=>({cur,busy,done,errs,last:w.last});w.zoneOf=()=>CI[ITEMS[cur]&&ITEMS[cur][1]];
  w.showKind=k=>{if(model)part.remove(model);model=build(k);model.scale.setScalar(PS);part.add(model);model.rotation.y=-.5};
  stage._w3=w;setPart();ready()}
};
QLab.register({
id:'c10_classify',code:'10-B10',title:"Classifying animals: five vertebrate groups",grade:10,subject:'Biology',emoji:'🐾',
hook:{title:"A whale lives in water. A bat flies. Are they fish and birds?",text:"Scientists group living things by shared features, not by where they live. Sort each 3D animal into its group."},
prior:"You know many animals by name.",
guess:{q:"A whale lives in the sea, but it feeds its babies milk and breathes air. It is a…",options:["Fish","Mammal","Reptile","Amphibian"],answer:1,hint:"Look at the features, not the habitat.",after:"Sort the animals."},
build(api){return (QLab.d3&&QLab.d3.ok())?build3(api):build2(api)},
demo:[[S=>S.put(0,0),'A dog has hair and feeds milk: mammal.',900],[S=>S.put(1,1),'A parrot has feathers: bird.',900],[S=>S.put(2,2),'A snake has dry scales: reptile.',900],[S=>S.put(3,3),'A frog has moist skin: amphibian.',900]],
why:["Animals with a backbone are <span class=\"word\">vertebrates</span>. There are five groups: fish, amphibians, reptiles, birds and mammals.","<b>Fish</b>: gills, fins, scales. <b>Amphibians</b>: moist skin, water and land. <b>Reptiles</b>: dry scaly skin. <b>Birds</b>: feathers, wings. <b>Mammals</b>: hair and milk for the young.","Groups are decided by features, not habitat. A whale lives in water but is a mammal. A bat flies but is a mammal.","This is <span class=\"word\">classification</span>: it helps us study millions of species in order."],
check:[{q:"Which group has feathers?",options:["Mammals","Reptiles","Birds","Fish"],answer:2,why:"Only birds have feathers.",hint:"Parrot."},
 {q:"A whale is a mammal because it…",options:["Lives in the sea","Is big","Breathes air and feeds milk","Has fins"],answer:2,why:"Mammal features: lungs, milk, hair.",hint:"Not habitat."},
 {q:"Which animal can live on land and in water and has moist skin?",options:["Snake","Frog","Eagle","Shark"],answer:1,why:"Frogs are amphibians.",hint:"Amphi = both."}],
challenge:{text:"Sort <b>five more animals</b>. Watch out for the tricky ones.",win:"Dolphin mammal, lizard reptile, toad amphibian, eagle bird, shark fish."},
real:["Vets and forest officers identify animals by these groups.","Zoos arrange animals by groups.","Wildlife laws protect species in each group."],
words:{"Vertebrate":"An animal with a backbone.","Mammal":"A warm-blooded animal with hair that feeds its young milk.","Amphibian":"An animal that lives on land and in water, with moist skin.","Classification":"Grouping living things by their features."}
});
})();
