/* The 12 chapters. Each has a hands-on board (play) and question makers (sets). New numbers every time. */
"use strict";
const SQ='√';
const tm=(n,v)=>n?(n<0?'− ':'+ ')+(Math.abs(n)===1?'':M.f(Math.abs(n)))+v+' ':'';
function venn(a,b){const fa=M.factors(a),fb=M.factors(b),both=[],la=fa.slice(),lb=[];fb.forEach(p=>{const i=la.indexOf(p);if(i>=0){la.splice(i,1);both.push(p)}else lb.push(p)});return{la,lb,both}}

/* 1 Real Numbers */
chapter({id:'rn',n:1,title:'Real Numbers',img:'rn',video:'aBNZhkaaPWM',blurb:'Factor trees, HCF, LCM and why √2 is irrational.',
 play(u){let a=36,b=60;u.say.innerHTML='<b>Slide the two numbers.</b> Each breaks into primes. Shared primes sit in the middle.';
  function draw(){const s=svgIn(u.board,360,250,'Venn diagram of prime factors'),v=venn(a,b);
   E('circle',{cx:130,cy:128,r:105,fill:'#ffb3c7','fill-opacity':.55,stroke:'#d6246e','stroke-width':3},s);
   E('circle',{cx:230,cy:128,r:105,fill:'#a8e0ff','fill-opacity':.55,stroke:'#1a7fd4','stroke-width':3},s);
   T(s,80,20,'A = '+a,{'font-size':18,fill:'#a1145a'});T(s,280,20,'B = '+b,{'font-size':18,fill:'#10598f'});
   const col=(list,x)=>list.forEach((p,i)=>{const cx=x+(list.length>4?(i%2?15:-15):0),cy=128+(list.length>4?(Math.floor(i/2)-(Math.ceil(list.length/2)-1)/2)*30:(i-(list.length-1)/2)*30);E('circle',{cx:cx,cy:cy,r:13,fill:'#fff',stroke:'#2b2350','stroke-width':2},s);T(s,cx,cy+5,p)});
   col(v.la,70);col(v.both,180);col(v.lb,290);
   const h=M.gcd(a,b),l=M.lcm(a,b);
   u.read.innerHTML=a+' = '+M.pow(a)+'<br>'+b+' = '+M.pow(b)+'<br>HCF (middle only) = <b>'+h+'</b><br>LCM (every circle once) = <b>'+l+'</b><br>HCF × LCM = '+(h*l)+' = '+a+' × '+b}
  slider(u.ctl,'A',4,180,a,v=>{a=v;draw()});slider(u.ctl,'B',4,180,b,v=>{b=v;draw()});draw()},
 sets:[
 ['HCF and LCM',()=>{let a,b;do{a=M.pk([2,3,4,5,6,8,9,10,12,15])*M.pk([4,6,9,10,14,15,21]);b=M.pk([2,3,4,5,6,8,9,10,12,15])*M.pk([4,6,9,10,14,15,21])}while(a===b||M.gcd(a,b)<2||a%b===0||b%a===0);
  const h=M.gcd(a,b),l=M.lcm(a,b),wrong=n=>[M.pow(n*2),M.pow(n*3),M.pow(n/M.factors(n)[0])];
  return{title:'Find the HCF and LCM of '+a+' and '+b,steps:[
   M.pick('Write '+a+' as primes.',M.pow(a),wrong(a),{h:'Keep dividing by 2, then 3, then 5.'}),
   M.pick('Write '+b+' as primes.',M.pow(b),wrong(b),{h:'Multiply your choice back: do you get '+b+'?'}),
   M.num('HCF =',h,{h:'Take only the primes both have, each at its smaller power.',s:[[l,'That is the LCM. HCF uses the smaller powers.']]}),
   M.num('LCM =',l,{h:'Take every prime, each at its bigger power.',s:[[a*b,'That is '+a+' × '+b+'. Divide it by the HCF.'],[h,'That is the HCF. LCM uses the bigger powers.']]})]}}],
 ['HCF × LCM',()=>{let h,p,q;do{h=M.ri(3,15);p=M.ri(2,9);q=M.ri(2,9)}while(p===q||M.gcd(p,q)>1);const a=h*p,b=h*q,l=h*p*q;
  return{title:'Find the other number',story:'Two numbers have HCF <b>'+h+'</b> and LCM <b>'+l+'</b>. One number is <b>'+a+'</b>.',steps:[
   M.num('HCF × LCM =',h*l,{h:'Multiply '+h+' by '+l+'.'}),
   M.num('The other number =',b,{h:'The product of the two numbers equals HCF × LCM. Divide by '+a+'.',w:a+' × '+b+' = '+h+' × '+l})]}}],
 ['Bells together',()=>{let t;do{t=M.shuf([4,6,8,9,10,12,15,18]).slice(0,3).sort((x,y)=>x-y)}while(M.lcm(M.lcm(t[0],t[1]),t[2])>360);const l=M.lcm(M.lcm(t[0],t[1]),t[2]);
  const clock=m=>{const h=8+Math.floor(m/60);return (h>12?h-12:h)+':'+String(m%60).padStart(2,'0')};
  return{title:'When do the bells ring together again?',story:'Three bells ring every '+t[0]+', '+t[1]+' and '+t[2]+' minutes. All three ring at 8:00.',steps:[
   M.pick('To find when they meet again, find the…','LCM',['HCF','Sum'],{h:'We want the first time that is a multiple of all three.'}),
   M.num('LCM in minutes =',l,{h:'Write each as primes and take the biggest powers.',s:[[t[0]*t[1]*t[2],'That is the product. The LCM may be smaller.']]}),
   M.pick('They ring together again at',clock(l),[clock(l+30),clock(l*2),clock(l+t[0])],{h:'Add '+l+' minutes to 8:00.'})]}}],
 ['Why irrational?',()=>{const p=M.pk([2,3,5,7]),r=SQ+p;
  return{title:'Prove that '+r+' is irrational',story:'Build the proof one line at a time.',steps:[
   M.pick('We begin by supposing',r+' = a/b, with a and b having no common factor',[r+' is irrational',r+' = a/b, with a and b both multiples of '+p],{h:'Suppose the opposite of what we want to prove.'}),
   M.pick('Square both sides to get','a² = '+p+'b²',['a = '+p+'b','a² = b² + '+p],{h:'Squaring '+r+' gives '+p+'.'}),
   M.pick('So we know that',p+' divides a',[p+' divides only a² and not a','a = b'],{h:'If a prime divides a², it divides a.'}),
   M.pick('Put a = '+p+'c. Then','b² = '+p+'c², so '+p+' divides b too',['b² = c², so b = c','b² = '+p+', so b = '+r],{h:p*p+'c² = '+p+'b². Divide by '+p+'.'}),
   M.pick('Why is this impossible?','a and b both have the factor '+p+', but we said they share none',['b cannot be a whole number because it is even','Squares are never equal'],{w:'So the supposition is wrong: '+r+' is irrational.'})]}}]
]});

/* 4 Quadratic Equations */
chapter({id:'qe',n:4,title:'Quadratic Equations',img:'qe',video:'uljOw9iDb9k',blurb:'Factorise, use the formula and read the discriminant.',
 play(u){let a=1,b=-2,c=-3;u.say.innerHTML='<b>Change a, b and c.</b> The roots are where the curve cuts the middle line.';
  function draw(){const s=svgIn(u.board,360,270,'Graph of the quadratic'),X=x=>180+x*22,Y=y=>135-y*8;
   for(let i=-8;i<=8;i++){E('line',{x1:X(i),x2:X(i),y1:5,y2:265,stroke:'#e6defc'},s);if(i&&i%2===0&&Math.abs(i)<8)T(s,X(i),150,M.f(i),{'font-size':10})}
   E('line',{x1:4,x2:356,y1:135,y2:135,stroke:'#2b2350','stroke-width':2},s);E('line',{x1:180,x2:180,y1:5,y2:265,stroke:'#2b2350','stroke-width':2},s);
   let d='';for(let x=-8;x<=8.001;x+=.1){const y=a*x*x+b*x+c;if(Math.abs(y)<22)d+=(d&&!d.endsWith('Z')?'L':'M')+X(x).toFixed(1)+' '+Y(y).toFixed(1)+' ';}
   E('path',{d:d||'M0 0',fill:'none',stroke:'#1a7fd4','stroke-width':3.5,'stroke-linecap':'round'},s);
   const D=b*b-4*a*c,roots=D<0?[]:[(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)];
   roots.forEach(r=>{if(Math.abs(r)<=8)E('circle',{cx:X(r),cy:135,r:7,fill:'#e8590c',stroke:'#fff','stroke-width':2},s)});
   const eq=(a===1?'':a===-1?'−':M.f(a))+'x² '+tm(b,'x')+(c?M.sgn(c):'')+' = 0';
   u.read.innerHTML=eq+'<br>D = b² − 4ac = <b>'+M.f(D)+'</b><br>'+(D>0?'Two different real roots: '+roots.map(M.f).join(' and '):D===0?'Two equal roots: '+M.f(roots[0]):'No real roots. The curve never touches the line.')}
  slider(u.ctl,'a',-3,3,a,v=>{a=v||1;draw()});slider(u.ctl,'b',-8,8,b,v=>{b=v;draw()});slider(u.ctl,'c',-10,10,c,v=>{c=v;draw()});draw()},
 sets:[
 ['Factorise',()=>{let r,q;do{r=M.ri(-9,9);q=M.ri(-9,9)}while(!r||!q||r===q||r===-q);const b=-(r+q),c=r*q,lo=Math.min(r,q),hi=Math.max(r,q),m=-r,n=-q;
  const pair=(x,y)=>M.f(Math.min(x,y))+' and '+M.f(Math.max(x,y));
  return{title:'Solve x² '+tm(b,'x')+M.sgn(c)+' = 0',steps:[
   M.num('We need two numbers that multiply to',c,{h:'It is the constant term, with its sign.'}),
   M.num('…and add up to',b,{h:'It is the coefficient of x, with its sign.',s:[[-b,'Keep the sign that is in the equation.']]}),
   M.pick('Which two numbers do that?',pair(m,n),[pair(-m,-n),pair(m,-n),pair(-m,n),pair(m+1,n-1)],{h:'Multiply them and add them to check.'}),
   M.num('Smaller root x =',lo,{h:'Each bracket (x + number) = 0.',s:[[-hi,'Change the sign: if x + 3 = 0 then x = −3.']]}),
   M.num('Bigger root x =',hi,{h:'Use the other bracket.',s:[[-lo,'Change the sign: if x + 3 = 0 then x = −3.']]})]}}],
 ['Formula',()=>{let a,m,n;do{a=M.pk([1,2,3]);m=M.ri(-9,9);n=M.ri(-6,6)}while(!m||!n||m===a*n||M.gcd(a,m)>1&&a>1);const B=-(a*n+m),C=m*n,D=B*B-4*a*C,sd=Math.round(Math.sqrt(D)),x1=(-B+sd)/(2*a),x2=(-B-sd)/(2*a);
  return{title:'Use the formula: '+(a===1?'':a)+'x² '+tm(B,'x')+M.sgn(C)+' = 0',story:'x = (−b ± '+SQ+'D) / 2a, where D = b² − 4ac. Here a = '+a+', b = '+M.f(B)+', c = '+M.f(C)+'.',steps:[
   M.num('D = b² − 4ac =',D,{h:'b² is never negative. Watch the sign of −4ac.',s:[[B*B+4*a*C,'Check the sign of 4ac: it is b² MINUS 4ac.']]}),
   M.num(SQ+'D =',sd,{h:'Which number times itself gives '+D+'?'}),
   M.num('x₁ = (−b + '+SQ+'D) / 2a =',x1,{h:'−b is '+M.f(-B)+'. Divide by '+(2*a)+'.',s:[[(B+sd)/(2*a),'Start with −b, not b.']]}),
   M.num('x₂ = (−b − '+SQ+'D) / 2a =',x2,{h:'Same, but subtract '+sd+'.',s:[[(B-sd)/(2*a),'Start with −b, not b.']]})]}}],
 ['Nature of roots',()=>{const k=M.ri(0,2);let a,b,c,D;do{a=M.ri(1,4);b=M.ri(-9,9);c=M.ri(-6,9);D=b*b-4*a*c}while(k===0?D<=0:k===1?D!==0:D>=0);
  const names=['Two different real roots','Two equal real roots','No real roots'];
  return{title:'What kind of roots? '+(a===1?'':a)+'x² '+tm(b,'x')+(c?M.sgn(c):'')+' = 0',steps:[
   M.num('D = b² − 4ac =',D,{h:'a = '+a+', b = '+M.f(b)+', c = '+M.f(c)+'.',s:[[b*b+4*a*c,'It is b² MINUS 4ac.']]}),
   M.pick('So the equation has',names[k],names,{h:'D positive: two. D zero: equal. D negative: none.'})]}}],
 ['Word problem',()=>{const n=M.ri(6,24),p=n*(n+1);
  return{title:'Find two consecutive positive integers',story:'Their product is <b>'+p+'</b>.',steps:[
   M.pick('If the smaller is x, the equation is','x² + x − '+p+' = 0',['x² + 1 − '+p+' = 0','2x + 1 = '+p,'x² − x + '+p+' = 0'],{h:'x(x + 1) = '+p+'.'}),
   M.pick('It factorises as','(x '+M.sgn(n+1)+')(x '+M.sgn(-n)+') = 0',['(x '+M.sgn(-(n+1))+')(x '+M.sgn(n)+') = 0','(x '+M.sgn(n)+')(x '+M.sgn(n)+') = 0'],{h:'The two numbers multiply to −'+p+' and add to +1.'}),
   M.num('The positive value of x =',n,{h:'Put each bracket to zero and keep the positive one.',s:[[n+1,'That is the bigger number. x is the smaller one.']]}),
   M.num('The bigger integer =',n+1,{h:'It is x + 1.'})]}}]
]});

/* 5 Arithmetic Progressions */
chapter({id:'ap',n:5,title:'Arithmetic Progressions',img:'ap',video:'Vfh907hPakw',blurb:'Climb the number staircase: nth term and sums.',
 play(u){let a=3,d=2,n=8;u.say.innerHTML='<b>Each step goes up by d.</b> Two staircases, one turned over, make a rectangle. That gives the sum.';
  function draw(){const s=svgIn(u.board,360,260,'Staircase of terms'),t=[];for(let i=0;i<n;i++)t.push(a+i*d);const L=a+t[n-1],max=Math.max(L,1),w=340/n,k=230/max;
   t.forEach((v,i)=>{const h=Math.max(2,v*k);E('rect',{x:10+i*w+2,y:240-h,width:w-4,height:h,rx:4,fill:'#f08a3c'},s);E('rect',{x:10+i*w+2,y:240-L*k,width:w-4,height:Math.max(0,(L-v)*k),rx:4,fill:'#b9a7f5','fill-opacity':.6},s);T(s,10+i*w+w/2,254,v,{'font-size':w<32?10:13})});
   const S=n*L/2;u.read.innerHTML='Terms: '+t.map(M.f).join(', ')+'<br>'+n+'th term = a + (n − 1)d = <b>'+M.f(t[n-1])+'</b><br>Each orange + purple column = '+M.f(L)+'<br>Sum = '+n+' × '+M.f(L)+' ÷ 2 = <b>'+M.f(S)+'</b>'}
  slider(u.ctl,'First term a',1,10,a,v=>{a=v;draw()});slider(u.ctl,'Difference d',0,6,d,v=>{d=v;draw()});slider(u.ctl,'Number of terms n',3,12,n,v=>{n=v;draw()});draw()},
 sets:[
 ['nth term',()=>{let a=M.ri(-5,20),d=M.ri(-7,9)||4;const n=M.ri(11,30),t=[0,1,2,3].map(i=>a+i*d);
  return{title:'Find the '+n+'th term',story:'The AP is '+t.map(M.f).join(', ')+', …',steps:[
   M.num('Common difference d =',d,{h:'Second term minus first term.',s:[[-d,'Subtract in order: second minus first.']]}),
   M.num('n − 1 =',n-1,{h:'One less than the term number.'}),
   M.num('The '+n+'th term = a + (n − 1)d =',a+(n-1)*d,{h:'a = '+M.f(a)+'. Multiply first, then add.',s:[[a+n*d,'Use (n − 1), not n.']]})]}}],
 ['Which term?',()=>{const a=M.ri(2,15),d=M.pk([3,4,5,6,7,8,-3,-4,-5]),n=M.ri(9,28),v=a+(n-1)*d;
  return{title:'Which term is '+M.f(v)+'?',story:'The AP is '+[0,1,2,3].map(i=>M.f(a+i*d)).join(', ')+', …',steps:[
   M.num('d =',d,{h:'Second term minus first term.',s:[[-d,'Subtract in order: second minus first.']]}),
   M.num('The term we want, minus a:',v-a,{h:M.f(v)+' − '+a+'.'}),
   M.num('So n − 1 =',n-1,{h:'Divide the last answer by d.'}),
   M.num('n =',n,{h:'Add 1.',s:[[n-1,'Add 1 to get the term number.']]})]}}],
 ['Sum',()=>{const a=M.ri(1,12),d=M.ri(2,7),n=M.pk([10,12,14,15,16,20,21,25]),l=a+(n-1)*d,S=n*(a+l)/2;
  return{title:'Add the first '+n+' terms',story:'The AP is '+[0,1,2,3].map(i=>a+i*d).join(', ')+', …',steps:[
   M.num('Last term l = a + (n − 1)d =',l,{h:'d = '+d+' and n − 1 = '+(n-1)+'.',s:[[a+n*d,'Use (n − 1), not n.']]}),
   M.num('a + l =',a+l,{h:'First term plus last term.'}),
   M.num('Sum = n(a + l) / 2 =',S,{h:'Multiply by '+n+', then halve.',s:[[n*(a+l),'Do not forget to halve.']]})]}}],
 ['Savings story',()=>{const a=M.pk([20,30,40,50]),d=M.pk([5,10,15,20]),n=M.pk([10,12,16,20]),l=a+(n-1)*d;
  return{title:'Meera saves every week',story:'She saves ₹'+a+' in week 1 and ₹'+d+' more each week than the week before.',steps:[
   M.num('Money she saves in week '+n+' (₹) =',l,{h:'This is the '+n+'th term.',s:[[a+n*d,'Week 1 has no extra. Use (n − 1).']]}),
   M.num('Total saved in '+n+' weeks (₹) =',n*(a+l)/2,{h:'n(a + l) / 2.',s:[[n*(a+l),'Halve it.'],[n*l,'Not every week is as big as the last one.']]})]}}]
]});

/* 6 Triangles */
function triFig(box,labels){const s=svgIn(box,360,230,'Triangle with a line parallel to the base'),A=[150,25],B=[40,200],C=[320,200],t=.55,D=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],Ee=[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t];
 E('path',{d:'M'+A+'L'+B+'L'+C+'Z',fill:'#efeaff',stroke:'#2b2350','stroke-width':3},s);E('line',{x1:D[0],y1:D[1],x2:Ee[0],y2:Ee[1],stroke:'#e8590c','stroke-width':4},s);
 T(s,A[0],18,'A');T(s,B[0]-12,212,'B');T(s,C[0]+12,212,'C');T(s,D[0]-14,D[1]+4,'D');T(s,Ee[0]+14,Ee[1]+4,'E');
 T(s,(A[0]+D[0])/2-20,(A[1]+D[1])/2,labels[0],{fill:'#a1145a'});T(s,(D[0]+B[0])/2-20,(D[1]+B[1])/2,labels[1],{fill:'#a1145a'});T(s,(A[0]+Ee[0])/2+22,(A[1]+Ee[1])/2,labels[2],{fill:'#10598f'});T(s,(Ee[0]+C[0])/2+22,(Ee[1]+C[1])/2,labels[3],{fill:'#10598f'})}
chapter({id:'tri',n:6,title:'Triangles',img:'tri',video:'IKxXfup-GYI',blurb:'Parallel lines, similar triangles and shadows.',
 play(u){let A=[150,30],t=.5;u.say.innerHTML='<b>Drag the top point A anywhere.</b> Slide the orange line. Watch the two ratios.';
  const B=[35,215],C=[325,215];let s;
  function draw(){const D=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],F=[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t];
   [...s.querySelectorAll('.d')].forEach(e=>e.remove());const g=E('g',{class:'d'},s);s.insertBefore(g,s.firstChild);
   E('path',{d:'M'+A+'L'+B+'L'+C+'Z',fill:'#efeaff',stroke:'#2b2350','stroke-width':3},g);E('line',{x1:D[0],y1:D[1],x2:F[0],y2:F[1],stroke:'#e8590c','stroke-width':4},g);
   T(g,A[0],A[1]-16,'A');T(g,B[0]-14,228,'B');T(g,C[0]+14,228,'C');T(g,D[0]-16,D[1]+4,'D');T(g,F[0]+16,F[1]+4,'E');
   const len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])/25,ad=len(A,D),db=len(D,B),ae=len(A,F),ec=len(F,C);
   s._h.setAttribute('transform','translate('+(A[0]-s._o[0])+','+(A[1]-s._o[1])+')');
   u.read.innerHTML='AD / DB = '+ad.toFixed(2)+' / '+db.toFixed(2)+' = <b>'+(ad/db).toFixed(2)+'</b><br>AE / EC = '+ae.toFixed(2)+' / '+ec.toFixed(2)+' = <b>'+(ae/ec).toFixed(2)+'</b><br>Always equal, because DE is parallel to BC.'}
  s=svgIn(u.board,360,235,'Drag the triangle');s._o=A.slice();s._h=handle(s,A[0],A[1],'#e8590c',(x,y)=>{A=[Math.max(30,Math.min(330,x)),Math.max(28,Math.min(130,y))];draw()});
  slider(u.ctl,'Where the line cuts',2,8,5,v=>{t=v/10;draw()},v=>v+'/10 of the way down');draw()},
 sets:[
 ['Parallel line',()=>{let p,q;do{p=M.ri(2,6);q=M.ri(2,6)}while(p===q);const k=M.ri(1,3);let m;do{m=M.ri(1,4)}while(m===k);const ad=p*k,db=q*k,ae=p*m,ec=q*m;
  return{title:'DE is parallel to BC. Find EC.',story:'AD = '+ad+' cm, DB = '+db+' cm, AE = '+ae+' cm.',fig:b=>triFig(b,[ad,db,ae,'?']),steps:[
   M.pick('Which equation is true?','AD/DB = AE/EC',['AD/DB = EC/AE','AD/AE = EC/DB'],{h:'The line cuts both sides in the same ratio, in the same order.'}),
   M.num('Cross multiply: AD × EC = DB × AE =',db*ae,{h:db+' × '+ae+'.'}),
   M.num('EC (cm) =',ec,{h:'Divide by AD = '+ad+'.',s:[[ad*ae/db,'Keep the order: AD over DB equals AE over EC.']]})]}}],
 ['Is it parallel?',()=>{let p,q;do{p=M.ri(2,5);q=M.ri(2,7)}while(p===q);const yes=Math.random()<.5,k=M.ri(1,3),m=M.ri(1,3),ad=p*k,db=q*k,ae=p*m,ec=q*m+(yes?0:1);
  return{title:'Is DE parallel to BC?',story:'AD = '+ad+', DB = '+db+', AE = '+ae+', EC = '+ec+'.',fig:b=>triFig(b,[ad,db,ae,ec]),steps:[
   M.num('AD / DB =',ad/db,{h:'Write it as a fraction.',show:M.frac(ad,db)}),
   M.num('AE / EC =',ae/ec,{h:'Write it as a fraction.',show:M.frac(ae,ec)}),
   M.pick('So DE is',yes?'parallel to BC':'not parallel to BC',['parallel to BC','not parallel to BC'],{h:'Parallel only when the two ratios are equal.'})]}}],
 ['Shadows',()=>{const h=M.pk([2,3,4,5,6]),sh=M.pk([1,2,3,4]),k=M.ri(3,9);
  return{title:'How tall is the tower?',story:'A '+h+' m pole casts a '+sh+' m shadow. At the same moment a tower casts a '+(sh*k)+' m shadow.',steps:[
   M.pick('The two triangles are similar by','AA: equal sun angle and a right angle each',['SSS: all sides are equal','They are not similar'],{h:'Think about the angles.'}),
   M.num('Tower shadow ÷ pole shadow =',k,{h:(sh*k)+' ÷ '+sh+'.'}),
   M.num('Tower height (m) =',h*k,{h:'Multiply the pole height by the same number.',s:[[h+sh*k-sh,'Similar shapes multiply, they do not add.']]})]}}],
 ['Similar sides',()=>{const t=M.pk([[3,4,5],[4,5,6],[5,6,7],[6,8,9],[5,7,8]]),k=M.ri(2,5);
  return{title:'△ABC ~ △PQR',story:'AB = '+t[0]+', BC = '+t[1]+', CA = '+t[2]+' and PQ = '+(t[0]*k)+' (all in cm).',steps:[
   M.num('Scale factor PQ / AB =',k,{h:(t[0]*k)+' ÷ '+t[0]+'.'}),
   M.num('QR (cm) =',t[1]*k,{h:'QR matches BC.',s:[[t[1]+t[0]*(k-1),'Multiply by the scale factor, do not add.']]}),
   M.num('RP (cm) =',t[2]*k,{h:'RP matches CA.'}),
   M.num('Perimeter of △PQR (cm) =',(t[0]+t[1]+t[2])*k,{h:'Add the three sides.'})]}}]
]});

/* 7 Coordinate Geometry */
function grid(s,X,Y,r){for(let i=-r;i<=r;i++){E('line',{x1:X(i),x2:X(i),y1:Y(-r),y2:Y(r),stroke:'#e6defc'},s);E('line',{x1:X(-r),x2:X(r),y1:Y(i),y2:Y(i),stroke:'#e6defc'},s);if(i&&i%2===0){T(s,X(i),Y(0)+13,M.f(i),{'font-size':9});T(s,X(0)-9,Y(i)+3,M.f(i),{'font-size':9})}}
 E('line',{x1:X(-r),x2:X(r),y1:Y(0),y2:Y(0),stroke:'#2b2350','stroke-width':2},s);E('line',{x1:X(0),x2:X(0),y1:Y(-r),y2:Y(r),stroke:'#2b2350','stroke-width':2},s)}
chapter({id:'cg',n:7,title:'Coordinate Geometry',img:'cg',video:'MYfxqBicem0',blurb:'Drag points on the map: distance and section formula.',
 play(u){let A=[-4,-2],B=[4,4],m=1;u.say.innerHTML='<b>Drag points A and B.</b> Slide P along the line between them.';
  const X=v=>180+v*19,Y=v=>175-v*19;let s;
  function draw(){const g=s._g;g.innerHTML='';grid(g,X,Y,8);
   E('path',{d:'M'+X(A[0])+' '+Y(A[1])+'L'+X(B[0])+' '+Y(A[1])+'L'+X(B[0])+' '+Y(B[1]),fill:'none',stroke:'#1b9a50','stroke-width':2.5,'stroke-dasharray':'6 4'},g);
   E('line',{x1:X(A[0]),y1:Y(A[1]),x2:X(B[0]),y2:Y(B[1]),stroke:'#6c4cf0','stroke-width':4},g);
   const n=4-m,px=(m*B[0]+n*A[0])/4,py=(m*B[1]+n*A[1])/4;E('circle',{cx:X(px),cy:Y(py),r:6,fill:'#ffd21f',stroke:'#2b2350','stroke-width':2},g);T(g,X(px)+12,Y(py)-8,'P');
   s._a.setAttribute('transform','translate('+(X(A[0])-s._ao[0])+','+(Y(A[1])-s._ao[1])+')');s._b.setAttribute('transform','translate('+(X(B[0])-s._bo[0])+','+(Y(B[1])-s._bo[1])+')');
   T(g,X(A[0])-14,Y(A[1])+18,'A');T(g,X(B[0])+14,Y(B[1])-12,'B');const dx=B[0]-A[0],dy=B[1]-A[1];
   u.read.innerHTML='A('+M.f(A[0])+', '+M.f(A[1])+')  B('+M.f(B[0])+', '+M.f(B[1])+')<br>Distance = '+SQ+'('+M.f(dx)+'² + '+M.f(dy)+'²) = '+SQ+(dx*dx+dy*dy)+' = <b>'+M.f(Math.sqrt(dx*dx+dy*dy))+'</b><br>P cuts AB in the ratio '+m+' : '+n+' → P('+M.f(px)+', '+M.f(py)+')'}
  s=svgIn(u.board,360,350,'Coordinate grid');s._g=E('g',{},s);const snap=(x,y)=>[Math.max(-8,Math.min(8,Math.round((x-180)/19))),Math.max(-8,Math.min(8,Math.round((175-y)/19)))];
  s._ao=[X(A[0]),Y(A[1])];s._bo=[X(B[0]),Y(B[1])];s._a=handle(s,s._ao[0],s._ao[1],'#e8590c',(x,y)=>{A=snap(x,y);draw()});s._b=handle(s,s._bo[0],s._bo[1],'#1a7fd4',(x,y)=>{B=snap(x,y);draw()});
  slider(u.ctl,'P divides AB',1,3,m,v=>{m=v;draw()},v=>v+' : '+(4-v));draw()},
 sets:[
 ['Distance',()=>{const t=M.pk([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15]]),x=M.ri(-6,6),y=M.ri(-6,6),dx=t[0]*M.pk([1,-1]),dy=t[1]*M.pk([1,-1]);
  return{title:'How far apart are A('+M.f(x)+', '+M.f(y)+') and B('+M.f(x+dx)+', '+M.f(y+dy)+')?',steps:[
   M.num('x₂ − x₁ =',dx,{h:M.f(x+dx)+' − '+M.br(x)+'.',s:[[-dx,'Second point minus first point.']]}),
   M.num('y₂ − y₁ =',dy,{h:M.f(y+dy)+' − '+M.br(y)+'.',s:[[-dy,'Second point minus first point.']]}),
   M.num('(x₂ − x₁)² + (y₂ − y₁)² =',t[2]*t[2],{h:'Square each, then add. Squares are positive.',s:[[dx+dy,'Square each difference first.']]}),
   M.num('Distance AB =',t[2],{h:'Take the square root.'})]}}],
 ['Section formula',()=>{const m=M.ri(1,3);let n;do{n=M.ri(1,4)}while(n===m);const k=m+n,x1=M.ri(-6,4),y1=M.ri(-6,4),a=M.ri(-2,2)||1,b=M.ri(-2,2)||-1,x2=x1+a*k,y2=y1+b*k,x=x1+a*m,y=y1+b*m;
  return{title:'Which point divides AB in the ratio '+m+' : '+n+'?',story:'A('+M.f(x1)+', '+M.f(y1)+') and B('+M.f(x2)+', '+M.f(y2)+').',steps:[
   M.num('m + n =',k,{h:'Add the two parts of the ratio.'}),
   M.num('x = (m·x₂ + n·x₁) / (m + n) =',x,{h:'m = '+m+' goes with B, n = '+n+' goes with A.',s:[[(m*x1+n*x2)/k,'m goes with the SECOND point.']]}),
   M.num('y = (m·y₂ + n·y₁) / (m + n) =',y,{h:'Same rule with the y values.',s:[[(m*y1+n*y2)/k,'m goes with the SECOND point.']]})]}}],
 ['Midpoint',()=>{const x1=M.ri(-8,8),y1=M.ri(-8,8),mx=M.ri(-6,6),my=M.ri(-6,6),x2=2*mx-x1,y2=2*my-y1;
  return{title:'Find the other end',story:'M('+M.f(mx)+', '+M.f(my)+') is the midpoint of AB, and A is ('+M.f(x1)+', '+M.f(y1)+').',steps:[
   M.num('x-coordinate of B =',x2,{h:'('+M.f(x1)+' + x) / 2 = '+M.f(mx)+'.',s:[[(x1+mx)/2,'M is in the middle. B is as far again on the other side.']]}),
   M.num('y-coordinate of B =',y2,{h:'('+M.f(y1)+' + y) / 2 = '+M.f(my)+'.'})]}}],
 ['Equal distance',()=>{let a,b,c,d,x;do{a=M.ri(-6,6);b=M.ri(1,7);c=M.ri(-6,6);d=M.ri(1,7);x=(c*c+d*d-a*a-b*b)/(2*(c-a))}while(a===c||!Number.isInteger(x)||Math.abs(x)>12||b===d);
  return{title:'Which point on the x-axis is equally far from A and B?',story:'A('+M.f(a)+', '+b+') and B('+M.f(c)+', '+d+').',steps:[
   M.pick('A point on the x-axis looks like','(x, 0)',['(0, y)','(x, x)'],{h:'On the x-axis, y is zero.'}),
   M.num('Expand PA² = PB². The x² cancels. 2x × ('+M.f(c-a)+') =',c*c+d*d-a*a-b*b,{h:'It equals ('+M.br(c)+'² + '+d+'²) − ('+M.br(a)+'² + '+b+'²).'}),
   M.num('x =',x,{h:'Divide by 2 × ('+M.f(c-a)+').'})]}}]
]});

/* 8 Trigonometry */
function rtri(box,o,a,h,label){const s=svgIn(box,360,220,'Right triangle'),k=Math.min(260/a,160/o),x0=50,y0=190,x1=x0+a*k,y1=y0-o*k;
 E('path',{d:'M'+x0+' '+y0+'L'+x1+' '+y0+'L'+x1+' '+y1+'Z',fill:'#e9fbf1',stroke:'#2b2350','stroke-width':3},s);E('path',{d:'M'+(x1-14)+' '+y0+'v-14h14',fill:'none',stroke:'#2b2350','stroke-width':2},s);
 T(s,x0+34,y0-7,label||'θ',{fill:'#d6246e'});T(s,(x0+x1)/2,y0+20,'adjacent = '+a,{fill:'#10598f'});T(s,x1-8,(y0+y1)/2,'opposite = '+o,{'text-anchor':'end',fill:'#a1145a'});T(s,(x0+x1)/2-30,(y0+y1)/2-12,'hypotenuse = '+h,{fill:'#1b6b39'})}
chapter({id:'tr',n:8,title:'Introduction to Trigonometry',img:'tr',video:'guXFSLQXThY',blurb:'Turn the angle and watch sin, cos and tan change.',
 play(u){let t=35;u.say.innerHTML='<b>Turn the angle.</b> The triangle changes, and so do the ratios.';
  const x0=45,y0=260,r=230,s=svgIn(u.board,360,290,'Angle board'),g=E('g',{},s),at=a=>[x0+r*Math.cos(a*Math.PI/180),y0-r*Math.sin(a*Math.PI/180)],o=at(t);
  const h=handle(s,o[0],o[1],'#e8590c',(px,py)=>{const a=Math.round(Math.atan2(y0-py,px-x0)*180/Math.PI);t=Math.max(5,Math.min(85,a));sl.value=t;sl.parentNode.querySelector('b').textContent=t+'°';draw()});
  function draw(){g.innerHTML='';const c=Math.cos(t*Math.PI/180),si=Math.sin(t*Math.PI/180),p=at(t),x=p[0],y=p[1];
   h.setAttribute('transform','translate('+(x-o[0])+','+(y-o[1])+')');
   E('path',{d:'M'+(x0+r)+' '+y0+'A'+r+' '+r+' 0 0 0 '+x0+' '+(y0-r),fill:'none',stroke:'#cdb8ff','stroke-width':2,'stroke-dasharray':'5 5'},g);
   E('path',{d:'M'+x0+' '+y0+'L'+x+' '+y0+'L'+x+' '+y+'Z',fill:'#e9fbf1',stroke:'#2b2350','stroke-width':2},g);
   E('line',{x1:x0,y1:y0,x2:x,y2:y0,stroke:'#1a7fd4','stroke-width':6},g);E('line',{x1:x,y1:y0,x2:x,y2:y,stroke:'#d6246e','stroke-width':6},g);E('line',{x1:x0,y1:y0,x2:x,y2:y,stroke:'#1b9a50','stroke-width':6},g);
   T(g,x0+46,y0-8,t+'°');T(g,180,282,'blue = adjacent · pink = opposite · green = hypotenuse',{'font-size':11});
   u.read.innerHTML='sin θ = opposite ÷ hypotenuse = <b>'+si.toFixed(3)+'</b><br>cos θ = adjacent ÷ hypotenuse = <b>'+c.toFixed(3)+'</b><br>tan θ = opposite ÷ adjacent = <b>'+(si/c).toFixed(3)+'</b><br>sin²θ + cos²θ = '+(si*si+c*c).toFixed(3)}
  const sl=slider(u.ctl,'Angle θ',5,85,t,v=>{t=v;draw()},v=>v+'°');draw()},
 sets:[
 ['Find the ratios',()=>{const t=M.pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[7,24,25],[6,8,10]]),o=t[0],a=t[1],h=t[2];
  const fr=(q,n,d,hint,sl)=>M.num(q,n/d,{show:M.frac(n,d),h:hint,s:sl});
  return{title:'Find sin θ, cos θ and tan θ',story:'The two short sides are given. Type ratios as fractions, like 3/5.',fig:b=>rtri(b,o,a,'?'),steps:[
   M.num('Hypotenuse =',h,{h:SQ+'('+o+'² + '+a+'²).',s:[[o+a,'Square, add, then take the root.']]}),
   fr('sin θ =',o,h,'Opposite over hypotenuse.',[[a/h,'That is cos θ.']]),
   fr('cos θ =',a,h,'Adjacent over hypotenuse.',[[o/h,'That is sin θ.']]),
   fr('tan θ =',o,a,'Opposite over adjacent.',[[a/o,'Upside down: opposite is on top.']])]}}],
 ['Standard angles',()=>{const bank=[['sin 30°',1,2],['cos 60°',1,2],['tan 45°',1,1],['sin 90°',1,1],['sin²45°',1,2],['cos²30°',3,4],['tan²60°',3,1],['sin²60°',3,4],['cos 0°',1,1],['tan²30°',1,3]];
  const two=M.shuf(bank).slice(0,2),k=[M.ri(2,6),M.ri(2,6)],tot=k[0]*two[0][1]/two[0][2]+k[1]*two[1][1]/two[1][2];
  const show=v=>{for(let d=1;d<=24;d++)if(Math.abs(v*d-Math.round(v*d))<1e-9)return M.frac(Math.round(v*d),d)};
  return{title:'Work out '+k[0]+' '+two[0][0]+' + '+k[1]+' '+two[1][0],steps:[
   M.num(two[0][0]+' =',two[0][1]/two[0][2],{show:M.frac(two[0][1],two[0][2]),h:'Think of the 30°-60°-90° and 45° triangles. For a square, square the value.'}),
   M.num(two[1][0]+' =',two[1][1]/two[1][2],{show:M.frac(two[1][1],two[1][2]),h:'Use your table of 0°, 30°, 45°, 60°, 90°.'}),
   M.num('Total =',tot,{show:show(tot),h:'Multiply each value first, then add.'})]}}],
 ['One ratio given',()=>{const t=M.pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]),o=t[0],a=t[1],h=t[2];
  return{title:'If sin θ = '+o+'/'+h+', find cos θ and tan θ',story:'θ is an acute angle. Use sin²θ + cos²θ = 1.',steps:[
   M.num('sin²θ =',o*o/(h*h),{show:(o*o)+'/'+(h*h),h:'Square the top and the bottom.'}),
   M.num('cos²θ = 1 − sin²θ =',a*a/(h*h),{show:(a*a)+'/'+(h*h),h:'Write 1 as '+(h*h)+'/'+(h*h)+'.'}),
   M.num('cos θ =',a/h,{show:a+'/'+h,h:'Take the square root of top and bottom.'}),
   M.num('tan θ = sin θ / cos θ =',o/a,{show:o+'/'+a,h:'The '+h+' cancels.'})]}}],
 ['Use identities',()=>M.pk([
  {title:'Simplify (1 − cos²θ) × cosec²θ',steps:[M.pick('1 − cos²θ =','sin²θ',['cos²θ','tan²θ'],{h:'sin²θ + cos²θ = 1.'}),M.pick('cosec²θ =','1/sin²θ',['1/cos²θ','sin²θ'],{h:'cosec is the flip of sin.'}),M.num('So the whole thing =',1,{h:'Multiply: they cancel.'})]},
  {title:'Simplify (sec²θ − 1) × cot²θ',steps:[M.pick('sec²θ − 1 =','tan²θ',['cot²θ','sin²θ'],{h:'1 + tan²θ = sec²θ.'}),M.pick('cot²θ =','1/tan²θ',['tan²θ','1/sin²θ'],{h:'cot is the flip of tan.'}),M.num('So the whole thing =',1,{h:'They cancel.'})]},
  {title:'Simplify sin θ / cos θ + cos θ / sin θ',steps:[M.pick('Over one denominator, the top is','sin²θ + cos²θ',['sin θ + cos θ','2 sin θ cos θ'],{h:'Cross multiply.'}),M.num('sin²θ + cos²θ =',1,{h:'The first identity.'}),M.pick('So the answer is','1 / (sin θ cos θ)',['sin θ cos θ','2'],{h:'Top is 1, bottom is sin θ cos θ.'})]}])]
]});

/* 9 Heights and Distances */
function towerFig(box,ang,dlab,hlab){const s=svgIn(box,360,220,'Tower and observer'),x0=40,y0=190,x1=250,h=Math.min(165,(x1-x0)*Math.tan(ang*Math.PI/180)),y1=y0-h;
 E('line',{x1:10,x2:350,y1:y0,y2:y0,stroke:'#6b8f3a','stroke-width':5},s);E('rect',{x:x1,y:y1,width:26,height:h,fill:'#c98f4e',stroke:'#2b2350','stroke-width':2},s);
 E('line',{x1:x0,y1:y0,x2:x1,y2:y1,stroke:'#e8590c','stroke-width':3,'stroke-dasharray':'7 5'},s);E('circle',{cx:x0,cy:y0-6,r:7,fill:'#1a7fd4'},s);
 T(s,x0+42,y0-7,ang+'°',{fill:'#d6246e'});T(s,(x0+x1)/2,y0+20,dlab);T(s,x1+32,(y0+y1)/2,hlab,{'text-anchor':'start',fill:'#a1145a'})}
chapter({id:'hd',n:9,title:'Some Applications of Trigonometry',img:'hd',video:'dG4AIhKkfWA',blurb:'Measure towers, kites and broken trees from the ground.',
 play(u){let d=30,h=30;u.say.innerHTML='<b>Walk away from the tower</b> and watch the angle of elevation shrink.';
  const x1=290,y0=220,k=3.2,s=svgIn(u.board,360,250,'Angle of elevation'),g=E('g',{},s),ox=x1-d*k;
  const hd=handle(s,ox,y0-8,'#1a7fd4',px=>{d=Math.max(10,Math.min(80,Math.round((x1-px)/k)));sd.value=d;sd.parentNode.querySelector('b').textContent=d+' m';draw()});
  function draw(){g.innerHTML='';const x0=x1-d*k,y1=y0-h*k,a=Math.atan(h/d)*180/Math.PI;
   hd.setAttribute('transform','translate('+(x0-ox)+',0)');
   E('line',{x1:5,x2:355,y1:y0,y2:y0,stroke:'#6b8f3a','stroke-width':5},g);E('rect',{x:x1,y:y1,width:28,height:h*k,fill:'#c98f4e',stroke:'#2b2350','stroke-width':2},g);
   E('line',{x1:x0,y1:y0,x2:x1,y2:y1,stroke:'#e8590c','stroke-width':3,'stroke-dasharray':'7 5'},g);
   T(g,(x0+x1)/2,y0+22,d+' m');T(g,x1+14,y1-8,h+' m');T(g,x0+44,y0-12,a.toFixed(0)+'°',{fill:'#d6246e'});
   u.read.innerHTML='tan(angle) = height ÷ distance = '+h+' ÷ '+d+' = '+(h/d).toFixed(3)+'<br>angle of elevation ≈ <b>'+a.toFixed(1)+'°</b>'}
  const sd=slider(u.ctl,'Distance',10,80,d,v=>{d=v;draw()},v=>v+' m');slider(u.ctl,'Tower height',10,60,h,v=>{h=v;draw()},v=>v+' m');draw()},
 sets:[
 ['Tower height',()=>{const ang=M.pk([30,45,60]),k=M.ri(4,20),d=ang===30?3*k:k*2;const tv={30:'1/'+SQ+'3',45:'1',60:SQ+'3'};const h={30:k+SQ+'3 m',45:d+' m',60:d+SQ+'3 m'}[ang];
  return{title:'How high is the tower?',story:'From a point '+d+' m from its foot, the angle of elevation of the top is '+ang+'°.',fig:b=>towerFig(b,ang,d+' m','h = ?'),steps:[
   M.pick('Which ratio links the height and the ground distance?','tan',['sin','cos'],{h:'Height is opposite, distance is adjacent.'}),
   M.pick('tan '+ang+'° =',tv[ang],['1/'+SQ+'3','1',SQ+'3'],{h:'30°, 45°, 60° give 1/√3, 1, √3.'}),
   M.pick('So the height is',h,[d+' m',d+SQ+'3 m',k+SQ+'3 m',(2*d)+' m'],{h:'h = '+d+' × tan '+ang+'°.'+(ang===30?' Then '+d+'/√3 = '+k+'√3.':'')})]}}],
 ['Kite string',()=>{const ang=M.pk([30,60]),k=M.ri(10,50),L=2*k,h=ang===30?k+' m':k+SQ+'3 m';
  return{title:'How high is the kite?',story:'The string is '+L+' m long, tight, and makes '+ang+'° with the ground.',steps:[
   M.pick('Which ratio links the height and the string?','sin',['cos','tan'],{h:'The string is the hypotenuse.'}),
   M.pick('sin '+ang+'° =',ang===30?'1/2':SQ+'3/2',['1/2',SQ+'3/2','1/'+SQ+'2'],{h:'sin 30° = 1/2, sin 60° = √3/2.'}),
   M.pick('Height of the kite',h,[k+' m',k+SQ+'3 m',L+' m',L+SQ+'3 m'],{h:L+' × sin '+ang+'°.'})]}}],
 ['Flag on a building',()=>{const d=M.ri(8,40);
  return{title:'How long is the flagpole?',story:'From '+d+' m away, the top of a building is at 45° and the top of the flagpole on it is at 60°.',steps:[
   M.num('Height of the building (m) =',d,{h:'tan 45° = 1.'}),
   M.pick('Height of the flag top from the ground',d+SQ+'3 m',[d+' m',(2*d)+' m',d+'/'+SQ+'3 m'],{h:'tan 60° = √3.'}),
   M.pick('Length of the flagpole',d+'('+SQ+'3 − 1) m',[d+SQ+'3 m',d+'('+SQ+'3 + 1) m',d+' m'],{h:'Take the building away from the total.'})]}}],
 ['Broken tree',()=>{const k=M.ri(2,9),d=3*k;
  return{title:'A storm breaks a tree',story:'The top bends and touches the ground '+d+' m from the foot, making 30° with the ground.',steps:[
   M.pick('Height still standing',k+SQ+'3 m',[d+SQ+'3 m',(2*k)+SQ+'3 m',d+' m'],{h:d+' × tan 30°.'}),
   M.pick('Length of the broken part',(2*k)+SQ+'3 m',[k+SQ+'3 m',(3*k)+SQ+'3 m',(2*d)+' m'],{h:d+' ÷ cos 30°.'}),
   M.pick('Height of the whole tree before the storm',(3*k)+SQ+'3 m',[(2*k)+SQ+'3 m',(4*k)+SQ+'3 m',d+' m'],{h:'Standing part + broken part.'})]}}]
]});

/* 10 Circles */
chapter({id:'cir',n:10,title:'Circles',img:'cir',video:'c7JSK02pCyo',blurb:'Two tangents from a point are always equal.',
 play(u){let P0=[300,70],r=70;u.say.innerHTML='<b>Drag point P around.</b> Both tangents stay equal, and meet the radius at 90°.';
  const O=[140,140];let s;
  function draw(){const dx=P0[0]-O[0],dy=P0[1]-O[1],d=Math.hypot(dx,dy),base=Math.atan2(dy,dx),al=Math.acos(r/d),g=s._g;g.innerHTML='';
   const A=[O[0]+r*Math.cos(base+al),O[1]+r*Math.sin(base+al)],B=[O[0]+r*Math.cos(base-al),O[1]+r*Math.sin(base-al)];
   E('circle',{cx:O[0],cy:O[1],r:r,fill:'#efeaff',stroke:'#2b2350','stroke-width':3},g);
   [A,B].forEach(q=>{E('line',{x1:P0[0],y1:P0[1],x2:q[0],y2:q[1],stroke:'#e8590c','stroke-width':4},g);E('line',{x1:O[0],y1:O[1],x2:q[0],y2:q[1],stroke:'#1a7fd4','stroke-width':2.5},g);E('circle',{cx:q[0],cy:q[1],r:5,fill:'#2b2350'},g)});
   E('line',{x1:O[0],y1:O[1],x2:P0[0],y2:P0[1],stroke:'#6c4cf0','stroke-width':2,'stroke-dasharray':'6 4'},g);E('circle',{cx:O[0],cy:O[1],r:4,fill:'#2b2350'},g);
   T(g,O[0]-12,O[1]+4,'O');T(g,A[0],A[1]+(A[1]>O[1]?18:-8),'A');T(g,B[0],B[1]+(B[1]>O[1]?18:-8),'B');T(g,P0[0],P0[1]-16,'P');
   s._h.setAttribute('transform','translate('+(P0[0]-s._o[0])+','+(P0[1]-s._o[1])+')');
   const L=Math.sqrt(d*d-r*r)/10;u.read.innerHTML='radius = '+(r/10)+', OP = '+(d/10).toFixed(1)+'<br>PA = <b>'+L.toFixed(1)+'</b> and PB = <b>'+L.toFixed(1)+'</b><br>angle OAP = 90°, angle APB = '+Math.round((Math.PI-2*al)*180/Math.PI)+'°'}
  const keep=()=>{const dx=P0[0]-O[0],dy=P0[1]-O[1],d=Math.hypot(dx,dy);if(d<r+22){const k=(r+22)/(d||1);P0=[O[0]+(dx||1)*k,O[1]+dy*k]}};
  s=svgIn(u.board,360,285,'Tangents to a circle');s._g=E('g',{},s);s._o=P0.slice();s._h=handle(s,P0[0],P0[1],'#e8590c',(x,y)=>{P0=[Math.max(12,Math.min(348,x)),Math.max(20,Math.min(270,y))];keep();draw()});
  slider(u.ctl,'Radius',4,9,7,v=>{r=v*10;keep();draw()});draw()},
 sets:[
 ['Tangent length',()=>{const t=M.pk([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15]]),r=t[0],l=t[1],op=t[2];
  return{title:'How long is the tangent PA?',story:'A circle has radius '+r+' cm. P is '+op+' cm from the centre O. PA touches the circle at A.',steps:[
   M.pick('Angle OAP is','90°',['60°','45°','180°'],{h:'A tangent meets the radius at a right angle.'}),
   M.num('PA² = OP² − OA² =',l*l,{h:op+'² − '+r+'².',s:[[op*op+r*r,'OP is the hypotenuse, so subtract.']]}),
   M.num('PA (cm) =',l,{h:'Take the square root.'})]}}],
 ['Angles',()=>{const x=M.ri(15,65)*2;
  return{title:'Find the angles',story:'PA and PB are tangents from P, and angle APB = '+x+'°.',steps:[
   M.num('Angle OAP + angle OBP (degrees) =',180,{h:'Each is a right angle.'}),
   M.num('Angle AOB (degrees) =',180-x,{h:'The four angles of OAPB add to 360°.',s:[[360-x,'Take away the two right angles too.']]}),
   M.num('Angle OAB (degrees) =',x/2,{h:'OA = OB, so the other two angles of △OAB are equal.',s:[[180-x,'That is angle AOB. Halve what is left of 180°.']]})]}}],
 ['Four sides',()=>{const p=M.ri(2,8),q=M.ri(2,8),r=M.ri(2,8),t=M.ri(2,8),AB=p+q,BC=q+r,CD=r+t,DA=t+p;
  return{title:'A quadrilateral ABCD wraps around a circle',story:'AB = '+AB+' cm, BC = '+BC+' cm, CD = '+CD+' cm. Find DA.',steps:[
   M.pick('Because tangents from a point are equal','AB + CD = BC + DA',['AB + BC = CD + DA','AB × CD = BC × DA'],{h:'Add opposite sides.'}),
   M.num('AB + CD =',AB+CD,{h:AB+' + '+CD+'.'}),
   M.num('DA (cm) =',DA,{h:'Subtract BC.'})]}}],
 ['Triangle around a circle',()=>{const x=M.ri(3,9),y=M.ri(3,9),z=M.ri(3,9),a=y+z,b=z+x,c=x+y,s=x+y+z;
  return{title:'Find the tangent length from A',story:'The sides of △ABC touch a circle. AB = '+c+', BC = '+a+', CA = '+b+' (cm).',steps:[
   M.num('Perimeter =',2*s,{h:'Add the three sides.'}),
   M.num('Half of it =',s,{h:'Each tangent length appears twice.'}),
   M.num('Tangent length from A (cm) =',x,{h:'Half the perimeter minus the opposite side BC.',s:[[y,'That is the length from B. Subtract the side opposite A.']]})]}}]
]});

/* 11 Areas Related to Circles */
const PI=22/7;
function sectorPath(cx,cy,r,deg){const a=(deg-90)*Math.PI/180;if(deg>=360)return 'M'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 1 1 '+(cx-.01)+' '+(cy-r)+'Z';return 'M'+cx+' '+cy+'L'+cx+' '+(cy-r)+'A'+r+' '+r+' 0 '+(deg>180?1:0)+' 1 '+(cx+r*Math.cos(a))+' '+(cy+r*Math.sin(a))+'Z'}
chapter({id:'arc',n:11,title:'Areas Related to Circles',img:'arc',video:'kCdWLUltkY4',blurb:'Cut pizza slices: arc length and sector area.',
 play(u){let t=90,r=14;u.say.innerHTML='<b>Cut a slice.</b> A slice is just a fraction of the whole circle. (π = 22/7)';
  function draw(){const s=svgIn(u.board,360,260,'Pizza slice'),R=r*5.5;E('circle',{cx:180,cy:130,r:R,fill:'#fff3d6',stroke:'#c98f4e','stroke-width':6},s);E('path',{d:sectorPath(180,130,R,t),fill:'#ff8a5c',stroke:'#a5400f','stroke-width':3},s);
   const f=t/360;u.read.innerHTML='Fraction of the circle = '+t+'/360 = <b>'+M.frac(t,360)+'</b><br>Arc = fraction × 2πr = <b>'+M.f(f*2*PI*r)+' cm</b><br>Slice area = fraction × πr² = <b>'+M.f(f*PI*r*r)+' cm²</b>'}
  slider(u.ctl,'Angle',1,24,6,v=>{t=v*15;draw()},v=>(v*15)+'°');slider(u.ctl,'Radius',7,21,r,v=>{r=v;draw()},v=>v+' cm');draw()},
 sets:[
 ['Slice',()=>{const r=M.pk([7,14,21]),t=M.pk([45,60,90,120,180]),f=t/360,L=f*2*PI*r,A=f*PI*r*r;
  return{title:'A sector of radius '+r+' cm and angle '+t+'°',story:'Use π = 22/7. Fractions or decimals are both fine.',fig:b=>{const s=svgIn(b,360,190,'Sector');E('circle',{cx:180,cy:95,r:80,fill:'#fff3d6',stroke:'#c98f4e','stroke-width':4},s);E('path',{d:sectorPath(180,95,80,t),fill:'#ff8a5c'},s);T(s,180,115,t+'°');T(s,188,45,r+' cm',{'text-anchor':'start'})},steps:[
   M.num('Fraction of the circle =',f,{show:M.frac(t,360),h:t+' out of 360.'}),
   M.num('Arc length (cm) =',L,{h:'Fraction × 2 × 22/7 × '+r+'.',s:[[2*PI*r,'That is the whole circle. Take the fraction.']]}),
   M.num('Area (cm²) =',A,{h:'Fraction × 22/7 × '+r+' × '+r+'.',s:[[PI*r*r,'That is the whole circle. Take the fraction.'],[L,'That is the arc length. Area uses r².']]})]}}],
 ['Segment',()=>{const r=M.pk([7,14,21,28]),sec=PI*r*r/4,tri=r*r/2;
  return{title:'A chord cuts off a segment',story:'Radius '+r+' cm, and the chord makes 90° at the centre. Use π = 22/7.',fig:b=>{const s=svgIn(b,360,190,'Segment');E('circle',{cx:180,cy:95,r:80,fill:'#efeaff',stroke:'#2b2350','stroke-width':3},s);E('path',{d:'M180 15A80 80 0 0 1 260 95Z',fill:'#ff8a5c'},s);E('path',{d:'M180 95V15L260 95Z',fill:'none',stroke:'#2b2350','stroke-width':2},s)},steps:[
   M.num('Area of the 90° sector (cm²) =',sec,{h:'One quarter of πr².'}),
   M.num('Area of the triangle (cm²) =',tri,{h:'½ × '+r+' × '+r+'.',s:[[r*r,'A triangle is half of base × height.']]}),
   M.num('Area of the segment (cm²) =',sec-tri,{h:'Sector minus triangle.',s:[[sec+tri,'Subtract the triangle.']]})]}}],
 ['Clock hand',()=>{const r=M.pk([7,14,21]),t=M.pk([5,10,15,20,30]),deg=6*t;
  return{title:'Area swept by a minute hand',story:'The hand is '+r+' cm long. It moves for '+t+' minutes. Use π = 22/7.',steps:[
   M.num('Degrees turned =',deg,{h:'The minute hand turns 6° every minute.'}),
   M.num('Fraction of the circle =',deg/360,{show:M.frac(deg,360),h:deg+' out of 360.'}),
   M.num('Area swept (cm²) =',deg/360*PI*r*r,{h:'Fraction × 22/7 × '+r+'².'})]}}],
 ['Shaded part',()=>{const r=M.pk([7,14,21]),sq=4*r*r,c=PI*r*r;
  return{title:'A circle sits inside a square',story:'The square has side '+(2*r)+' cm and the circle just touches all four sides. Use π = 22/7.',fig:b=>{const s=svgIn(b,360,204,'Circle in a square');E('rect',{x:100,y:15,width:160,height:160,fill:'#ff8a5c'},s);E('circle',{cx:180,cy:95,r:80,fill:'#fff'},s);T(s,180,194,(2*r)+' cm')},steps:[
   M.num('Area of the square (cm²) =',sq,{h:'Side × side.'}),
   M.num('Area of the circle (cm²) =',c,{h:'Radius is half the side: '+r+' cm.',s:[[PI*4*r*r,'Use the radius, which is half the side.']]}),
   M.num('Shaded area (cm²) =',sq-c,{h:'Square minus circle.'})]}}]
]});

/* 12 Surface Areas and Volumes */
chapter({id:'sv',n:12,title:'Surface Areas and Volumes',img:'sv',video:'FQ_3ayD-nVc',blurb:'Join cones, cylinders and domes into real things.',
 play(u){let r=7,h=10,top='dome';u.say.innerHTML='<b>Build a shape.</b> Only the outside counts for surface area. (π = 22/7)';
  function draw(){const s=svgIn(u.board,360,290,'Solid shape'),R=r*7,H=h*7,cx=180,yb=250,yt=yb-H;
   E('path',{d:'M'+(cx-R)+' '+yt+'V'+yb+'A'+R+' '+R*.25+' 0 0 0 '+(cx+R)+' '+yb+'V'+yt,fill:'#8ecbff',stroke:'#2b2350','stroke-width':2.5},s);
   E('ellipse',{cx:cx,cy:yt,rx:R,ry:R*.25,fill:'#cfe8ff',stroke:'#2b2350','stroke-width':1.5,'stroke-dasharray':'5 4'},s);
   const l=Math.hypot(r,r);
   if(top==='dome')E('path',{d:'M'+(cx-R)+' '+yt+'A'+R+' '+R+' 0 0 1 '+(cx+R)+' '+yt+'A'+R+' '+R*.25+' 0 0 1 '+(cx-R)+' '+yt,fill:'#ffb3c7',stroke:'#2b2350','stroke-width':2.5},s);
   else E('path',{d:'M'+(cx-R)+' '+yt+'L'+cx+' '+(yt-R)+'L'+(cx+R)+' '+yt+'A'+R+' '+R*.25+' 0 0 1 '+(cx-R)+' '+yt,fill:'#ffd45e',stroke:'#2b2350','stroke-width':2.5},s);
   const vc=PI*r*r*h,vt=top==='dome'?2/3*PI*r*r*r:1/3*PI*r*r*r,cs=2*PI*r*h,ts=top==='dome'?2*PI*r*r:PI*r*l;
   u.read.innerHTML='Volume = cylinder '+M.f(vc)+' + '+(top==='dome'?'dome ':'cone ')+M.f(vt)+' = <b>'+M.f(vc+vt)+' cm³</b><br>Curved outside = '+M.f(cs)+' + '+M.f(ts)+' = <b>'+M.f(cs+ts)+' cm²</b><br>Flat bottom = '+M.f(PI*r*r)+' cm²'+(top==='cone'?'<br>(cone as tall as its radius, slant '+l.toFixed(2)+' cm)':'')}
  slider(u.ctl,'Radius',3,9,r,v=>{r=v;draw()},v=>v+' cm');slider(u.ctl,'Cylinder height',3,20,h,v=>{h=v;draw()},v=>v+' cm');
  const b=document.createElement('button');b.type='button';b.className='sw';b.textContent='Change the top: dome or cone';b.onclick=()=>{top=top==='dome'?'cone':'dome';draw()};u.ctl.appendChild(b);draw()},
 sets:[
 ['Toy',()=>{const t=M.pk([[7,24,25],[14,48,50],[21,20,29],[21,28,35],[35,12,37]]),r=t[0],h=t[1],l=t[2],cone=PI*r*l,hemi=2*PI*r*r;
  return{title:'Paint a toy: a cone on a hemisphere',story:'Radius '+r+' cm, cone height '+h+' cm. Use π = 22/7.',steps:[
   M.num('Slant height of the cone (cm) =',l,{h:SQ+'(r² + h²).',s:[[r+h,'Square, add, then take the root.']]}),
   M.num('Curved area of the cone, πrl (cm²) =',cone,{h:'22/7 × '+r+' × '+l+'.',s:[[PI*r*h,'Use the slant height, not the height.']]}),
   M.num('Curved area of the hemisphere, 2πr² (cm²) =',hemi,{h:'2 × 22/7 × '+r+' × '+r+'.'}),
   M.num('Area to paint (cm²) =',cone+hemi,{h:'Add the two curved parts. The joined circles are hidden.',s:[[cone+hemi+PI*r*r,'The flat circle is inside the toy.']]})]}}],
 ['Tank',()=>{const r=21,h=M.ri(2,9)*5,cy=PI*r*r*h,sp=4/3*PI*r*r*r;
  return{title:'A tank: a cylinder with a hemisphere at each end',story:'Radius 21 cm, cylinder part '+h+' cm long. Use π = 22/7.',steps:[
   M.num('Volume of the cylinder, πr²h (cm³) =',cy,{h:'22/7 × 21 × 21 × '+h+'.'}),
   M.num('Two hemispheres make one sphere: 4πr³/3 (cm³) =',sp,{h:'4/3 × 22/7 × 21 × 21 × 21.'}),
   M.num('Total volume (cm³) =',cy+sp,{h:'Add them.'})]}}],
 ['Tent',()=>{const r=M.pk([7,14,21]),h=M.ri(3,10),l=r+M.ri(2,9),a=2*PI*r*h,b=PI*r*l;
  return{title:'Canvas for a tent',story:'A cylinder of radius '+r+' m and height '+h+' m, topped by a cone of slant height '+l+' m. Use π = 22/7.',steps:[
   M.num('Curved area of the cylinder, 2πrh (m²) =',a,{h:'2 × 22/7 × '+r+' × '+h+'.'}),
   M.num('Curved area of the cone, πrl (m²) =',b,{h:'22/7 × '+r+' × '+l+'.'}),
   M.num('Canvas needed (m²) =',a+b,{h:'The floor needs no canvas.',s:[[a+b+PI*r*r,'The floor needs no canvas.']]})]}}],
 ['Melt and remake',()=>{const r=M.pk([1,2,3]),k=M.pk([2,3,4,5,6]),R=r*k;
  return{title:'Melt a big ball into small balls',story:'A metal ball of radius '+R+' cm is melted into balls of radius '+r+' cm.',steps:[
   M.num('Big radius ÷ small radius =',k,{h:R+' ÷ '+r+'.'}),
   M.num('Number of small balls =',k*k*k,{h:'Volume grows with the cube of the radius.',s:[[k,'Volume uses r³.'],[k*k,'That is for area. Volume uses r³.']]})]}}]
]});

/* 13 Statistics */
const CLS=['0–10','10–20','20–30','30–40','40–50'],MID=[5,15,25,35,45];
function table(rows){return '<table class="tb"><tr><th>Class</th>'+CLS.map(c=>'<td>'+c+'</td>').join('')+'</tr><tr><th>Students</th>'+rows.map(f=>'<td>'+f+'</td>').join('')+'</tr></table>'}
function stats(f){const n=f.reduce((a,b)=>a+b,0),fx=f.reduce((a,v,i)=>a+v*MID[i],0);let cum=0,mi=0,cf=0;for(let i=0;i<5;i++){if(cum+f[i]>=n/2){mi=i;cf=cum;break}cum+=f[i]}
 const mo=f.indexOf(Math.max(...f)),f1=f[mo],f0=mo?f[mo-1]:0,f2=mo<4?f[mo+1]:0,den=2*f1-f0-f2;
 return{n,fx,mean:fx/n,mi,cf,median:10*mi+(n/2-cf)/f[mi]*10,mo,f0,f1,f2,den,mode:den?10*mo+(f1-f0)/den*10:MID[mo]}}
chapter({id:'st',n:13,title:'Statistics',img:'st',video:'P0wTpyeOs-A',blurb:'Fill the jars and find mean, median and mode.',
 play(u){const f=[3,6,9,5,2];u.say.innerHTML='<b>Add or remove students</b> and watch mean, median and mode move.';
  function draw(){const s=svgIn(u.board,360,250,'Bar chart'),st=stats(f),max=Math.max(8,...f);
   f.forEach((v,i)=>{const h=v/max*180;E('rect',{x:20+i*64,y:200-h,width:64,height:h,fill:['#ff8a5c','#ffd21f','#7ee0a8','#7ec8ff','#c9a8ff'][i],stroke:'#2b2350','stroke-width':1.5},s);T(s,52+i*64,194-h,v);T(s,52+i*64,217,CLS[i],{'font-size':12})});
   const X=v=>20+v*6.4;[[st.mean,'#d6246e','mean'],[st.median,'#1a7fd4','median'],[st.mode,'#1b9a50','mode']].forEach((m,k)=>{if(!st.n)return;E('line',{x1:X(m[0]),x2:X(m[0]),y1:20+k*4,y2:200,stroke:m[1],'stroke-width':3,'stroke-dasharray':'6 4'},s);T(s,75+k*105,240,m[2]+' '+m[0].toFixed(1),{fill:m[1],'font-size':13})});
   u.read.innerHTML='Total students n = <b>'+st.n+'</b>'+(st.n?'<br>mean = Σfx ÷ n = '+st.fx+' ÷ '+st.n+' = '+st.mean.toFixed(2):'')}
  const row=document.createElement('div');row.className='pm';CLS.forEach((c,i)=>{const d=document.createElement('div');d.innerHTML='<button type="button" aria-label="add to '+c+'">+</button><button type="button" aria-label="remove from '+c+'">−</button>';const b=d.querySelectorAll('button');b[0].onclick=()=>{if(f[i]<20){f[i]++;draw()}};b[1].onclick=()=>{if(f[i]>0&&f.reduce((x,y)=>x+y,0)>1){f[i]--;draw()}};row.appendChild(d)});u.ctl.appendChild(row);draw()},
 sets:[
 ['Mean',()=>{const f=[0,1,2,3,4].map(()=>M.ri(2,9)),st=stats(f);
  return{title:'Find the mean marks',story:table(f)+'If an answer does not end, round it to 2 decimals.',steps:[
   M.num('Class mark (middle) of 20–30 =',25,{h:'(20 + 30) ÷ 2.'}),
   M.num('Σf, the total number of students =',st.n,{h:'Add the second row.'}),
   M.num('Σfx =',st.fx,{h:'Multiply each class mark (5, 15, 25, 35, 45) by its students, then add.'}),
   M.num('Mean = Σfx ÷ Σf =',st.mean,{show:M.f(st.mean),h:'Divide '+st.fx+' by '+st.n+'.',s:[[st.fx/5,'Divide by the number of students, not the number of classes.']]})]}}],
 ['Mode',()=>{let f;do{f=[M.ri(2,8),M.ri(4,12),M.ri(8,18),M.ri(4,12),M.ri(2,8)];const k=M.ri(1,3);[f[2],f[k]]=[f[k],f[2]]}while(f.filter(v=>v===Math.max(...f)).length>1);const st=stats(f);
  return{title:'Find the mode',story:table(f)+'Mode = l + (f₁ − f₀) / (2f₁ − f₀ − f₂) × h. Round to 2 decimals if needed.',steps:[
   M.pick('Modal class',CLS[st.mo],CLS,{h:'The class with the most students.'}),
   M.num('f₁ − f₀ =',st.f1-st.f0,{h:'f₁ is the modal class, f₀ the class before it.'}),
   M.num('2f₁ − f₀ − f₂ =',st.den,{h:'f₂ is the class after it.'}),
   M.num('Mode =',st.mode,{show:M.f(st.mode),h:'l = '+(10*st.mo)+' and h = 10.'})]}}],
 ['Median',()=>{let f,st;do{f=[0,1,2,3,4].map(()=>M.ri(2,10));st=stats(f)}while(st.n%2||st.cf===0||st.cf+f[st.mi]===st.n/2);
  return{title:'Find the median',story:table(f)+'Median = l + (n/2 − cf) / f × h. Round to 2 decimals if needed.',steps:[
   M.num('n / 2 =',st.n/2,{h:'Half of the total number of students.'}),
   M.pick('Median class',CLS[st.mi],CLS,{h:'Add the students class by class until you pass n/2.'}),
   M.num('cf, students before the median class =',st.cf,{h:'Do not include the median class itself.',s:[[st.cf+f[st.mi],'Count only the classes before it.']]}),
   M.num('Median =',st.median,{show:M.f(st.median),h:'l = '+(10*st.mi)+', f = '+f[st.mi]+', h = 10.'})]}}]
]});

/* 14 Probability */
chapter({id:'pr',n:14,title:'Probability',img:'pr',video:'18FpEzQFjG4',blurb:'Roll thousands of dice and compare with theory.',
 play(u){let c=new Array(11).fill(0),n=0;u.say.innerHTML='<b>Roll two dice.</b> The more you roll, the closer the bars come to the dotted marks.';
  function draw(a,b){const s=svgIn(u.board,360,280,'Dice experiment');
   const die=(x,v)=>{E('rect',{x:x,y:8,width:52,height:52,rx:10,fill:'#c92a2a'},s);const P6={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]};P6[v].forEach(p=>E('circle',{cx:x+13+p[0]*13,cy:21+p[1]*13,r:4.5,fill:'#fff'},s))};
   if(a){die(120,a);die(188,b);T(s,290,40,'sum '+(a+b),{'font-size':18})}
   const top=Math.max(.2,...c.map(v=>n?v/n:0));c.forEach((v,i)=>{const sum=i+2,th=(6-Math.abs(sum-7))/36,h=n?v/n/top*170:0,x=14+i*31;E('rect',{x:x,y:255-h,width:25,height:h,rx:4,fill:'#6c4cf0'},s);E('line',{x1:x-2,x2:x+27,y1:255-th/top*170,y2:255-th/top*170,stroke:'#e8590c','stroke-width':3,'stroke-dasharray':'4 3'},s);T(s,x+12,272,sum,{'font-size':12})});
   u.read.innerHTML='Rolls: <b>'+n+'</b><br>Sum 7 came '+c[5]+' times'+(n?' = '+(c[5]/n).toFixed(3):'')+'<br>Theory: P(sum 7) = 6/36 = 0.167'}
  function roll(k){let a,b;for(let i=0;i<k;i++){a=M.ri(1,6);b=M.ri(1,6);c[a+b-2]++;n++}draw(a,b)}
  const row=document.createElement('div');row.className='rolls';[1,100,1000].forEach(k=>{const b=document.createElement('button');b.type='button';b.className='sw';b.textContent='Roll '+k;b.onclick=()=>roll(k);row.appendChild(b)});u.ctl.appendChild(row);draw()},
 sets:[
 ['Two dice',()=>{const k=M.ri(3,11),fav=6-Math.abs(k-7);
  return{title:'Two dice are rolled. P(sum is '+k+')?',steps:[
   M.num('Total possible outcomes =',36,{h:'6 for the first die × 6 for the second.',s:[[12,'Multiply, do not add.'],[11,'Count the pairs, not the different sums.']]}),
   M.num('Pairs that add to '+k+' =',fav,{h:'List them: (first, second). (2, 3) and (3, 2) are different.'}),
   M.num('Probability =',fav/36,{show:M.frac(fav,36),h:'Favourable ÷ total, as a fraction.'})]}}],
 ['Cards',()=>{const ev=M.pk([['a red face card',6],['a king',4],['a black ace',2],['not a heart',39],['a spade or an ace',16],['the queen of hearts',1],['a face card',12],['neither red nor a queen',24]]);
  return{title:'One card is drawn from 52. P('+ev[0]+')?',story:'A deck has 4 suits of 13. Hearts and diamonds are red. Jacks, queens and kings are face cards.',steps:[
   M.num('Total outcomes =',52,{h:'A full deck.'}),
   M.num('Cards that count =',ev[1],{h:'Count them carefully, and count no card twice.'}),
   M.num('Probability =',ev[1]/52,{show:M.frac(ev[1],52),h:'Cards that count ÷ 52.'})]}}],
 ['Bag of balls',()=>{const r=M.ri(2,8),g=M.ri(2,8),b=M.ri(2,8),n=r+g+b;
  return{title:'One ball from a bag',story:r+' red, '+g+' green and '+b+' blue balls.',steps:[
   M.num('Total balls =',n,{h:'Add them all.'}),
   M.num('P(red) =',r/n,{show:M.frac(r,n),h:'Red ÷ total.',s:[[r/(g+b),'Divide by all the balls, not only the others.']]}),
   M.num('P(not red) =',(g+b)/n,{show:M.frac(g+b,n),h:'1 − P(red).'})]}}],
 ['Three coins',()=>{const q=M.pk([['exactly two heads',3],['at least two heads',4],['no heads',1],['at least one head',7],['exactly one tail',3]]);
  return{title:'Three coins are tossed. P('+q[0]+')?',steps:[
   M.num('Total outcomes =',8,{h:'2 × 2 × 2.',s:[[6,'Multiply the choices: 2 × 2 × 2.']]}),
   M.num('Outcomes that count =',q[1],{h:'List them: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT.'}),
   M.num('Probability =',q[1]/8,{show:M.frac(q[1],8),h:'Count ÷ 8.'})]}}]
]});
