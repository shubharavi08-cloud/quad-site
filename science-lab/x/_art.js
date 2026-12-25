/* OSH Art Kit: hand-drawn vector illustrations (original artwork, no emoji). QLab.art.svg(name,opts) / QLab.art.scene(list,w,h) */
(function(){
let U=0;
const OL='#3b2a30',W=2.6;
const st=(f,w)=>'fill="'+f+'" stroke="'+OL+'" stroke-width="'+(w||W)+'" stroke-linejoin="round" stroke-linecap="round"';
const eye=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="'+OL+'" stroke-width="1.8"/><circle cx="'+(x-r*.15)+'" cy="'+y+'" r="'+r*.58+'" fill="#2a1a20"/><circle cx="'+(x-r*.35)+'" cy="'+(y-r*.3)+'" r="'+r*.22+'" fill="#fff"/>';
/* every drawing: origin = bottom-centre on the ground, facing left */
const A={
cow(o){o=o||{};const id='c'+(U++);
 return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6e0ef"/></linearGradient><clipPath id="${id}k"><path d="M-62,-66 Q-70,-108 -30,-110 L44,-110 Q86,-108 82,-70 Q80,-40 44,-40 L-30,-40 Q-62,-40 -62,-66Z"/></clipPath></defs>
 <ellipse cx="6" cy="2" rx="86" ry="7" fill="#000" opacity=".13"/>
 <path d="M-50,-50 h13 v46 q0,5 -6,5 h-8 q-4,0 -4,-5z" ${st('#d9d2e3')}/><path d="M52,-50 h13 v46 q0,5 -6,5 h-8 q-4,0 -4,-5z" ${st('#d9d2e3')}/>
 <path d="M84,-72 q18,4 16,34 q-1,10 6,14" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M104,-30 q10,6 4,18 q-8,-2 -8,-10z" ${st('#3b2a30',2)}/>
 <path d="M-62,-66 Q-70,-108 -30,-110 L44,-110 Q86,-108 82,-70 Q80,-40 44,-40 L-30,-40 Q-62,-40 -62,-66Z" ${st('url(#'+id+'b)')}/>
 <g clip-path="url(#${id}k)"><path d="M-10,-112 q-16,24 12,30 q22,-6 14,-32z" fill="#5a4048"/><path d="M40,-80 q-6,26 24,38 q22,-18 12,-50z" fill="#5a4048"/><path d="M-60,-60 q16,2 20,20 l-30,4z" fill="#5a4048"/></g>
 <path d="M-62,-66 Q-70,-108 -30,-110 L44,-110 Q86,-108 82,-70 Q80,-40 44,-40 L-30,-40 Q-62,-40 -62,-66Z" fill="none" stroke="${OL}" stroke-width="${W}"/>
 <path d="M-22,-48 h14 v46 q0,5 -6,5 h-8 q-4,0 -4,-5z" ${st('#efe9f6')}/><path d="M22,-48 h14 v46 q0,5 -6,5 h-8 q-4,0 -4,-5z" ${st('#efe9f6')}/>
 <path d="M-22,-8 h14 v8 q0,3 -4,3 h-8 q-3,0 -3,-4z M22,-8 h14 v8 q0,3 -4,3 h-8 q-3,0 -3,-4z" fill="#3b2a30"/>
 <ellipse cx="14" cy="-38" rx="20" ry="12" ${st('#ffb3c7')}/><g fill="#ff8aa8"><circle cx="6" cy="-26" r="3.4"/><circle cx="22" cy="-26" r="3.4"/></g>
 <path d="M-58,-100 q-30,-8 -42,14 q-8,26 8,38 q14,10 30,0 q14,-10 8,-40z" ${st('#fff')}/>
 <path d="M-96,-98 q-10,0 -6,10 q4,6 10,2z" ${st('#5a4048')}/><path d="M-62,-104 q-10,-22 4,-26" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/><path d="M-76,-104 q-4,-24 -22,-22" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>
 <path d="M-62,-108 q-10,-24 4,-30 q6,10 4,30z" ${st('#fff7d6')}/><path d="M-80,-106 q-4,-24 -24,-26 q0,16 10,28z" ${st('#fff7d6')}/>
 <ellipse cx="-62" cy="-96" rx="11" ry="7" transform="rotate(30 -62 -96)" ${st('#f3b6c4')}/>
 <path d="M-104,-82 q0,-8 12,-8 q14,0 14,8 q4,22 -14,24 q-16,0 -12,-24z" ${st('#ffc4d3')}/><circle cx="-96" cy="-76" r="2.8" fill="#8a4a60"/><circle cx="-86" cy="-76" r="2.8" fill="#8a4a60"/>
 <path d="M-98,-64 q6,4 12,0" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>
 ${eye(-78,-98,6.5)}<path d="M-106,-100 q4,-8 12,-6" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>`},
calf(o){o=o||{};const id='f'+(U++);
 return `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d9b0"/><stop offset="1" stop-color="#d9b07a"/></linearGradient></defs>
 <ellipse cx="2" cy="2" rx="52" ry="5" fill="#000" opacity=".13"/>
 <path d="M-32,-30 h9 v28 q0,4 -4,4 h-5 q-3,0 -3,-4z" ${st('#c9a066')}/><path d="M26,-30 h9 v28 q0,4 -4,4 h-5 q-3,0 -3,-4z" ${st('#c9a066')}/>
 <path d="M50,-50 q12,2 10,20 q-1,6 3,9" fill="none" stroke="${OL}" stroke-width="3.6" stroke-linecap="round"/><path d="M62,-22 q7,4 3,12 q-6,-2 -5,-9z" ${st('#5a4048',1.8)}/>
 <path d="M-34,-40 Q-42,-66 -18,-68 L26,-68 Q52,-66 50,-42 Q48,-24 26,-24 L-20,-24 Q-34,-24 -34,-40Z" ${st('url(#'+id+'b)')}/>
 <path d="M4,-68 q-6,14 8,18 q14,-4 8,-18z" fill="#fff" opacity=".7"/><path d="M-2,-28 q10,8 22,0" fill="#fff" opacity=".0"/>
 <path d="M-14,-30 h9 v28 q0,4 -4,4 h-5 q-3,0 -3,-4z" ${st('#e8c690')}/><path d="M12,-30 h9 v28 q0,4 -4,4 h-5 q-3,0 -3,-4z" ${st('#e8c690')}/>
 <path d="M-14,-6 h9 v6 q0,2 -3,2 h-4 q-2,0 -2,-3z M12,-6 h9 v6 q0,2 -3,2 h-4 q-2,0 -2,-3z" fill="#3b2a30"/>
 <path d="M-38,-60 q-22,-6 -30,10 q-6,20 6,28 q10,6 22,0 q10,-8 6,-28z" ${st('#f6dfb8')}/><path d="M-46,-52 q-8,-6 -14,0 q-2,12 8,22 q8,-8 6,-22z" ${st('#fff')}/>
 <path d="M-40,-66 q-8,-14 0,-20 q4,8 4,20z M-52,-66 q-4,-14 -14,-14 q0,10 6,16z" ${st('#a77c4e')}/>
 <ellipse cx="-34" cy="-60" rx="9" ry="6" transform="rotate(34 -34 -60)" ${st('#f3b6c4')}/>
 <path d="M-76,-42 q0,-6 8,-6 q10,0 10,6 q4,16 -10,18 q-12,0 -8,-18z" ${st('#ffc4d3')}/><circle cx="-70" cy="-38" r="2.2" fill="#8a4a60"/><circle cx="-62" cy="-38" r="2.2" fill="#8a4a60"/>
 <path d="M-70,-30 q5,3 9,0" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>
 ${eye(-52,-56,8)}<path d="M-26,-70 q10,-6 18,0" fill="none" stroke="#fff" stroke-width="3" opacity=".0"/>`},
hen(o){o=o||{};const id='h'+(U++);
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffd9a0"/><stop offset="1" stop-color="#d98a3b"/></radialGradient></defs>
 <ellipse cx="2" cy="2" rx="42" ry="5" fill="#000" opacity=".13"/>
 <path d="M-8,-22 v22 M10,-22 v22" stroke="#f0a02a" stroke-width="5" stroke-linecap="round"/><path d="M-16,0 h-8 M-16,0 l-8,-4 M-16,0 l-8,4 M2,0 h-8 M2,0 l-8,-4 M2,0 l-8,4" stroke="#f0a02a" stroke-width="3.4" stroke-linecap="round" fill="none"/>
 <path d="M30,-46 q22,-24 30,-46 q-4,30 -2,42 q8,-24 20,-34 q-8,30 -12,48z" ${st('#9b5a2a')}/><path d="M40,-40 q22,-16 36,-38" fill="none" stroke="#c9843a" stroke-width="3" stroke-linecap="round"/>
 <path d="M-34,-50 Q-40,-18 -4,-14 L24,-14 Q50,-18 46,-50 Q34,-76 6,-74 Q-26,-76 -34,-50Z" ${st('url(#'+id+'b)')}/>
 <path d="M-4,-52 q18,-12 36,0 q-4,24 -24,26 q-16,-4 -12,-26z" ${st('#e6a15a')}/><path d="M2,-46 q10,-6 20,0 M6,-38 q8,-4 16,0" fill="none" stroke="#b86a2a" stroke-width="2" stroke-linecap="round"/>
 <path d="M-32,-62 q-12,-6 -14,-22 q4,-14 18,-12 q12,4 12,20z" ${st('#ffd9a0')}/>
 <path d="M-36,-96 q4,-12 10,-4 q4,-12 10,-2 q6,-8 8,4 q-6,6 -14,6 q-8,0 -14,-4z" ${st('#ee3b3b')}/>
 <path d="M-46,-86 l-16,6 l16,4z" ${st('#ffb020',2.2)}/><path d="M-38,-74 q-4,12 2,16 q6,-2 4,-14z" ${st('#ee3b3b',2.2)}/>
 ${eye(-34,-86,5)}`},
chick(o){o=o||{};const id='k'+(U++);
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff3a0"/><stop offset="1" stop-color="#ffcf2e"/></radialGradient></defs>
 <ellipse cx="0" cy="2" rx="22" ry="3.6" fill="#000" opacity=".13"/>
 <path d="M-6,-10 v10 M7,-10 v10" stroke="#f08a1c" stroke-width="3.4" stroke-linecap="round"/><path d="M-6,0 h-6 M-6,0 l-5,-3 M-6,0 l-5,3 M7,0 h-6 M7,0 l-5,-3 M7,0 l-5,3" stroke="#f08a1c" stroke-width="2.4" stroke-linecap="round" fill="none"/>
 <circle cx="0" cy="-26" r="22" ${st('url(#'+id+'b)')}/><path d="M14,-30 q14,6 6,20 q-12,2 -14,-10z" ${st('#ffc21c',2)}/>
 <path d="M-2,-48 q-4,-8 2,-6 M3,-48 q2,-8 6,-4" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>
 <path d="M-22,-28 l-12,4 l12,5z" ${st('#ff9a1c',1.8)}/>${eye(-9,-32,4.2)}<ellipse cx="-3" cy="-20" rx="4.6" ry="3" fill="#ff9aa8" opacity=".7"/>`},
egg(o){o=o||{};const id='e'+(U++);
 return `<defs><radialGradient id="${id}b" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e8d3b0"/></radialGradient></defs><ellipse cx="0" cy="2" rx="20" ry="3.6" fill="#000" opacity=".13"/>
 <path d="M0,-52 q-22,0 -22,30 q0,22 22,22 q22,0 22,-22 q0,-30 -22,-30z" ${st('url(#'+id+'b)')}/><path d="M-12,-40 q4,-8 10,-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>`},
tadpole(o){o=o||{};const id='t'+(U++);
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#6b7a55"/><stop offset="1" stop-color="#2f3a2a"/></radialGradient></defs>
 <path d="M10,-16 q30,-18 46,-4 q-16,22 -46,10z" ${st('#4a5a3a')}/><path d="M16,-12 q22,-8 34,-2" fill="none" stroke="#7d9068" stroke-width="2"/>
 <ellipse cx="-4" cy="-14" rx="24" ry="19" ${st('url(#'+id+'b)')}/>${eye(-14,-20,4.6)}<path d="M-26,-8 q4,4 10,2" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>`},
frog(o){o=o||{};const id='r'+(U++);
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="#9be36b"/><stop offset="1" stop-color="#3f9a3a"/></radialGradient></defs>
 <ellipse cx="2" cy="2" rx="50" ry="5" fill="#000" opacity=".13"/>
 <path d="M10,-34 q40,-14 48,18 q4,12 -10,14 h-30z" ${st('#4aa83f')}/><path d="M50,-6 q10,0 14,6 h-26" ${st('#6cc552',2)}/>
 <path d="M-34,-24 Q-40,-62 0,-60 Q40,-62 38,-26 Q34,-6 2,-6 Q-30,-6 -34,-24Z" ${st('url(#'+id+'b)')}/>
 <path d="M-12,-30 Q0,-20 14,-30" fill="none" stroke="#2f7a2c" stroke-width="2.4" stroke-linecap="round"/><path d="M-24,-44 q4,-8 10,-6 M14,-52 q6,-2 10,4" fill="none" stroke="#2f7a2c" stroke-width="3" stroke-linecap="round"/>
 <path d="M-40,-30 q-8,6 -6,20 q10,2 18,-6z" ${st('#6cc552')}/><path d="M-56,-4 h14 l-4,4 h-8z" ${st('#4aa83f',1.8)}/>
 <path d="M-34,-20 q4,10 18,10 q-10,-4 -18,-10" fill="#fff" opacity=".0"/>
 <circle cx="-14" cy="-60" r="13" ${st('#7be04b')}/><circle cx="14" cy="-60" r="13" ${st('#7be04b')}/>${eye(-14,-61,8)}${eye(14,-61,8)}
 <path d="M-26,-40 q26,8 52,0" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/>`},

cat(o){o=o||{};const b=!!o.baby,id='ct'+(U++),bw=b?30:50,bh=b?19:30,hr=b?22:19,ty=b?-bh-6:-bh-14,col=b?'#f4c28a':'#e8913a',dk=b?'#d99a5a':'#b86a22',lg=b?10:15;
 const hx=-bw+4,hy=-(bh*2)+(b?4:-2);
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="${b?'#ffe0b8':'#ffbf6e'}"/><stop offset="1" stop-color="${col}"/></radialGradient></defs>
 <ellipse cx="0" cy="2" rx="${bw+14}" ry="5" fill="#000" opacity=".13"/>
 <path d="M${bw-4},${-bh-2} q${b?16:26},${b?-14:-26} ${b?10:16},${b?-30:-52} q${b?-6:-10},${b?20:34} ${b?-16:-26},${b?24:40}" fill="none" stroke="${OL}" stroke-width="${b?9:12}" stroke-linecap="round"/><path d="M${bw-4},${-bh-2} q${b?16:26},${b?-14:-26} ${b?10:16},${b?-30:-52} q${b?-6:-10},${b?20:34} ${b?-16:-26},${b?24:40}" fill="none" stroke="${col}" stroke-width="${b?5:7.5}" stroke-linecap="round"/>
 <rect x="${-bw+8}" y="${-lg-2}" width="${b?8:10}" height="${lg+2}" rx="4" ${st(dk)}/><rect x="${bw-18}" y="${-lg-2}" width="${b?8:10}" height="${lg+2}" rx="4" ${st(dk)}/>
 <ellipse cx="0" cy="${-bh-lg+2}" rx="${bw}" ry="${bh}" ${st('url(#'+id+'b)')}/>
 <g stroke="${dk}" stroke-width="${b?3:4}" stroke-linecap="round" fill="none"><path d="M${bw*.1},${-bh*2-lg+6} q4,10 0,${b?10:16}"/><path d="M${bw*.45},${-bh*2-lg+8} q4,10 0,${b?9:14}"/><path d="M${-bw*.25},${-bh*2-lg+5} q4,10 0,${b?10:16}"/></g>
 <rect x="${-bw+16}" y="${-lg-2}" width="${b?8:10}" height="${lg+2}" rx="4" ${st('#fff3e0')}/><rect x="${bw-30}" y="${-lg-2}" width="${b?8:10}" height="${lg+2}" rx="4" ${st('#fff3e0')}/>
 <circle cx="${hx}" cy="${hy-lg}" r="${hr+(b?2:0)}" ${st('url(#'+id+'b)')}/>
 <path d="M${hx-hr+2},${hy-lg-hr+8} l${-2},${-hr*.9} l${hr*.7},${hr*.35}z M${hx+hr-2},${hy-lg-hr+8} l${2},${-hr*.9} l${-hr*.7},${hr*.35}z" ${st(col)}/>
 <path d="M${hx-hr+5},${hy-lg-hr+4} l-1,-${hr*.5} l${hr*.4},${hr*.2}z M${hx+hr-5},${hy-lg-hr+4} l1,-${hr*.5} l${-hr*.4},${hr*.2}z" fill="#ffb3c1"/>
 ${eye(hx-hr*.38,hy-lg-2,b?6.4:5.2)}${eye(hx+hr*.3,hy-lg-2,b?6.4:5.2)}
 <path d="M${hx-3},${hy-lg+hr*.22} l3,3 l3,-3z" ${st('#ff8aa8',1.6)}/><path d="M${hx},${hy-lg+hr*.22+3} v3 M${hx-6},${hy-lg+hr*.22+6} q6,4 6,-3 q0,7 6,3" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>
 <g stroke="${OL}" stroke-width="1.4" stroke-linecap="round"><path d="M${hx-hr+2},${hy-lg+4} l-${hr*.8},-2 M${hx-hr+2},${hy-lg+7} l-${hr*.8},3 M${hx+hr-2},${hy-lg+4} l${hr*.8},-2 M${hx+hr-2},${hy-lg+7} l${hr*.8},3"/></g>`},
kitten(o){return A.cat(Object.assign({},o,{baby:true}))},
dog(o){o=o||{};const b=!!o.baby,id='dg'+(U++),bw=b?30:52,bh=b?18:27,lg=b?10:22,hr=b?20:17,col=b?'#e8bd86':'#b9793a',dk=b?'#c9965a':'#8a5424';
 const hx=-bw-(b?2:6),hy=-(bh*2)-lg+(b?6:-6);
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="${b?'#fff0d4':'#e4a560'}"/><stop offset="1" stop-color="${col}"/></radialGradient></defs>
 <ellipse cx="0" cy="2" rx="${bw+16}" ry="5" fill="#000" opacity=".13"/>
 <path d="M${bw-4},${-bh-lg-4} q${b?14:20},${b?-6:-14} ${b?12:16},${b?-22:-30}" fill="none" stroke="${OL}" stroke-width="${b?9:11}" stroke-linecap="round"/><path d="M${bw-4},${-bh-lg-4} q${b?14:20},${b?-6:-14} ${b?12:16},${b?-22:-30}" fill="none" stroke="${col}" stroke-width="${b?5:7}" stroke-linecap="round"/>
 <rect x="${-bw+6}" y="${-lg-2}" width="${b?9:11}" height="${lg+2}" rx="4" ${st(dk)}/><rect x="${bw-16}" y="${-lg-2}" width="${b?9:11}" height="${lg+2}" rx="4" ${st(dk)}/>
 <ellipse cx="0" cy="${-bh-lg+2}" rx="${bw}" ry="${bh}" ${st('url(#'+id+'b)')}/>
 <ellipse cx="${bw*.2}" cy="${-bh-lg+6}" rx="${bw*.45}" ry="${bh*.6}" fill="${b?'#fff':'#f6e3c4'}" opacity=".85"/>
 <rect x="${-bw+16}" y="${-lg-2}" width="${b?9:11}" height="${lg+2}" rx="4" ${st('#fff3e0')}/><rect x="${bw-28}" y="${-lg-2}" width="${b?9:11}" height="${lg+2}" rx="4" ${st('#fff3e0')}/>
 <ellipse cx="${hx+2}" cy="${hy+4}" rx="${hr+(b?3:1)}" ry="${hr}" ${st('url(#'+id+'b)')}/>
 <path d="M${hx-hr-6},${hy+8} q-${hr},${hr*.4} -${hr*.9},${hr*.2+2} q${hr*.1},${hr*.5} ${hr+6},${hr*.5}z" ${st('#6b3f18')}/>
 <path d="M${hx+hr-2},${hy-hr+4} q${hr*.9},${hr*.2} ${hr*.8},${hr*1.7} q-${hr*.9},${hr*.1} -${hr*1.3},-${hr*1.1}z" ${st('#6b3f18')}/>
 <ellipse cx="${hx-hr-1}" cy="${hy+hr*.75}" rx="${hr*.85}" ry="${hr*.55}" ${st('#fff3e0')}/><ellipse cx="${hx-hr-hr*.6}" cy="${hy+hr*.42}" rx="${hr*.28}" ry="${hr*.2}" fill="#2a1a20"/>
 <path d="M${hx-hr-2},${hy+hr*.95} q6,4 11,0" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>
 ${eye(hx-hr*.15,hy-1,b?6:4.8)}<path d="M${hx-hr*.6},${hy-hr*.55} q5,-4 10,-1" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`},
puppy(o){return A.dog(Object.assign({},o,{baby:true}))},
duck(o){o=o||{};const b=!!o.baby,id='dk'+(U++),bw=b?22:40,bh=b?15:24,col=b?'#ffe14a':'#fffdf5',sh=b?'#ffc21a':'#dfd8c8';
 return `<defs><radialGradient id="${id}b" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${sh}"/></radialGradient></defs>
 <ellipse cx="0" cy="2" rx="${bw+10}" ry="4.5" fill="#000" opacity=".13"/>
 <path d="M-6,${b?-8:-10} v${b?8:10} m${b?12:16},0 v-${b?8:10}" stroke="#ff9a1c" stroke-width="${b?3.4:4.4}" stroke-linecap="round" fill="none"/><path d="M-6,0 h-9 l3,-4 M${b?6:10},0 h9 l-3,-4 M-6,0 l-10,0" stroke="#ff9a1c" stroke-width="3" stroke-linecap="round" fill="none"/><ellipse cx="${b?7:10}" cy="-1" rx="${b?9:11}" ry="3.4" ${st('#ff9a1c',1.8)}/><ellipse cx="-8" cy="-1" rx="${b?9:11}" ry="3.4" ${st('#ff9a1c',1.8)}/>
 <path d="M${bw-6},${-bh-8} q${b?10:16},-4 ${b?8:12},${b?-12:-18} q-${b?4:6},${b?8:14} -${b?14:22},${b?10:16}z" ${st(col)}/>
 <ellipse cx="0" cy="${-bh-6}" rx="${bw}" ry="${bh}" ${st('url(#'+id+'b)')}/>
 <path d="M${-bw*.2},${-bh-8} q${bw*.5},${bh*.9} ${bw*.9},${-bh*.1} q-${bw*.3},-${bh*.9} -${bw*.9},${bh*.1}z" ${st(b?'#ffd02e':'#ece5d4',2)}/>
 <circle cx="${-bw+(b?6:8)}" cy="${-bh*2-(b?4:12)}" r="${b?15:13}" ${st('url(#'+id+'b)')}/>
 <path d="M${-bw+(b?-6:-3)},${-bh*2-(b?2:10)} q-${b?14:18},${b?-1:0} -${b?15:19},${b?8:7} q${b?12:16},${b?9:6} ${b?15:19},${b?-1:-2}z" ${st('#ffa21c',2)}/>
 ${eye(-bw+(b?8:11),-bh*2-(b?8:16),b?5:4.2)}`},
duckling(o){return A.duck(Object.assign({},o,{baby:true}))},
sheep(o){o=o||{};const b=!!o.baby,id='sh'+(U++),bw=b?26:46,bh=b?17:28,lg=b?10:20;
 const puff=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" ${st('#fffdf8',2.2)}/>`;
 let w='';[[-1,0],[-0.5,-.8],[0,-1],[.5,-.8],[1,0],[-.5,.5],[.5,.5],[0,.1]].forEach(a=>w+=puff(a[0]*bw*.8,-bh-lg+a[1]*bh*.9,bh*(b?.62:.58)));
 return `<ellipse cx="0" cy="2" rx="${bw+14}" ry="5" fill="#000" opacity=".13"/>
 <rect x="${-bw+10}" y="${-lg-2}" width="${b?7:9}" height="${lg+2}" rx="3.5" ${st('#4a3a40')}/><rect x="${bw-18}" y="${-lg-2}" width="${b?7:9}" height="${lg+2}" rx="3.5" ${st('#4a3a40')}/>
 ${w}
 <rect x="${-bw+20}" y="${-lg-2}" width="${b?7:9}" height="${lg+2}" rx="3.5" ${st('#5a4a50')}/><rect x="${bw-28}" y="${-lg-2}" width="${b?7:9}" height="${lg+2}" rx="3.5" ${st('#5a4a50')}/>
 <ellipse cx="${-bw-(b?2:4)}" cy="${-bh*2-lg+(b?6:4)}" rx="${b?13:14}" ry="${b?13:15}" ${st('#5a4a50')}/>
 <path d="M${-bw-(b?14:18)},${-bh*2-lg+(b?3:1)} q-${b?8:10},${b?-2:-6} -${b?6:7},${b?4:2} q${b?4:5},${b?4:3} ${b?8:10},${b?2:3}z" ${st('#5a4a50',2)}/>
 <ellipse cx="${-bw+(b?8:10)}" cy="${-bh*2-lg-(b?8:10)}" rx="${b?10:12}" ry="${b?7:8}" transform="rotate(${b?-14:-8} ${-bw+10} ${-bh*2-lg-10})" ${st('#5a4a50')}/>
 <ellipse cx="${-bw+(b?8:10)}" cy="${-bh*2-lg+(b?-2:-4)}" rx="${b?12:13}" ry="${b?10:11}" ${st('#fffdf8',2.2)}/>
 ${eye(-bw-(b?5:7),-bh*2-lg+(b?2:0),b?5:4.4).replace('#fff','#fff')}
 <path d="M${-bw-(b?12:14)},${-bh*2-lg+(b?11:12)} q4,3 8,0" fill="none" stroke="#f3a0b8" stroke-width="2.4" stroke-linecap="round"/>`},
lamb(o){return A.sheep(Object.assign({},o,{baby:true}))},

leafegg(o){return `<ellipse cx="0" cy="2" rx="52" ry="5" fill="#000" opacity=".13"/><path d="M-50,-4 Q-10,-40 52,-12 Q10,6 -50,-4z" ${st('#5cc45a')}/><path d="M-44,-5 Q0,-18 44,-12" fill="none" stroke="#2f8f3a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-14" cy="-24" rx="9" ry="11" ${st('#fff6d8',2.2)}/><ellipse cx="6" cy="-23" rx="9" ry="11" ${st('#fff6d8',2.2)}/><ellipse cx="24" cy="-20" rx="8" ry="10" ${st('#fff6d8',2.2)}/><ellipse cx="-17" cy="-28" rx="2.5" ry="3.5" fill="#fff" opacity=".9"/>`},
caterpillar(o){let b='';for(let i=4;i>=0;i--){const x=18-i*20,y=-14-Math.sin(i*1.1)*6;b+=`<path d="M${x-4},${y+10} v6 M${x+4},${y+10} v6" stroke="${OL}" stroke-width="3" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${i===4?0:13}" ${st(i%2?'#7bd36a':'#4fb84a')}/>`}
 return `<ellipse cx="0" cy="2" rx="62" ry="5" fill="#000" opacity=".13"/>${b}<circle cx="-62" cy="-20" r="15" ${st('#ffd23c')}/><path d="M-66,-34 q-6,-14 -14,-14 M-58,-34 q2,-16 10,-18" fill="none" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/><circle cx="-80" cy="-48" r="3.4" fill="${OL}"/><circle cx="-48" cy="-52" r="3.4" fill="${OL}"/>${eye(-67,-22,5.2)}${eye(-55,-22,5.2)}<path d="M-66,-11 q5,5 10,0" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`},
pupa(o){return `<ellipse cx="0" cy="2" rx="30" ry="4" fill="#000" opacity=".1"/><path d="M-46,-118 H46" stroke="#8a5a2c" stroke-width="10" stroke-linecap="round"/><path d="M-46,-118 H46" stroke="#b07a40" stroke-width="4" stroke-linecap="round"/><path d="M0,-114 v14" stroke="${OL}" stroke-width="3.4" stroke-linecap="round"/><path d="M0,-102 Q22,-92 20,-62 Q16,-28 0,-20 Q-16,-28 -20,-62 Q-22,-92 0,-102z" ${st('#a9c96a')}/><path d="M-12,-84 Q0,-78 12,-84 M-16,-66 Q0,-60 16,-66 M-14,-48 Q0,-42 14,-48" fill="none" stroke="#6f9a3a" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="-8" cy="-80" rx="4" ry="9" fill="#fff" opacity=".35"/>`},
butterfly(o){const id='bf'+(U++);return `<defs><radialGradient id="${id}a" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#ffd86a"/><stop offset="1" stop-color="#ff7a2e"/></radialGradient><radialGradient id="${id}b" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#e9a8ff"/><stop offset="1" stop-color="#8c4fd8"/></radialGradient></defs><ellipse cx="0" cy="2" rx="40" ry="5" fill="#000" opacity=".1"/>
 <path d="M-4,-62 Q-52,-118 -66,-74 Q-70,-44 -4,-52z" ${st('url(#'+id+'a)')}/><path d="M4,-62 Q52,-118 66,-74 Q70,-44 4,-52z" ${st('url(#'+id+'a)')}/>
 <path d="M-4,-50 Q-58,-48 -46,-18 Q-30,-6 -4,-40z" ${st('url(#'+id+'b)')}/><path d="M4,-50 Q58,-48 46,-18 Q30,-6 4,-40z" ${st('url(#'+id+'b)')}/>
 <g fill="#fff" opacity=".85"><circle cx="-46" cy="-78" r="5"/><circle cx="46" cy="-78" r="5"/><circle cx="-36" cy="-26" r="4"/><circle cx="36" cy="-26" r="4"/></g>
 <ellipse cx="0" cy="-46" rx="6" ry="26" ${st('#4a3040')}/><circle cx="0" cy="-76" r="9" ${st('#4a3040')}/><path d="M-3,-84 q-8,-16 -18,-16 M3,-84 q8,-16 18,-16" fill="none" stroke="${OL}" stroke-width="2.4" stroke-linecap="round"/><circle cx="-21" cy="-100" r="3" fill="${OL}"/><circle cx="21" cy="-100" r="3" fill="${OL}"/><circle cx="-3.5" cy="-77" r="2.4" fill="#fff"/><circle cx="3.5" cy="-77" r="2.4" fill="#fff"/>`},
soil(w){return `<ellipse cx="0" cy="-2" rx="${w||44}" ry="12" ${st('#8a5a34')}/><ellipse cx="-8" cy="-6" rx="${(w||44)*.55}" ry="5" fill="#a87244" opacity=".6"/>`},
seed(o){return `<ellipse cx="0" cy="2" rx="50" ry="5" fill="#000" opacity=".12"/>${A.soil(46)}<path d="M-14,-12 Q0,-34 16,-14 Q4,-2 -14,-12z" ${st('#c98a3c')}/><path d="M-8,-14 Q2,-22 10,-14" fill="none" stroke="#8a5a1c" stroke-width="2" stroke-linecap="round"/><ellipse cx="-4" cy="-20" rx="4" ry="2" fill="#fff" opacity=".5"/>`},
sprout(o){return `<ellipse cx="0" cy="2" rx="50" ry="5" fill="#000" opacity=".12"/>${A.soil(46)}<path d="M0,-8 Q-3,-30 0,-48" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M0,-8 Q-3,-30 0,-48" fill="none" stroke="#6fd05a" stroke-width="4" stroke-linecap="round"/><path d="M0,-48 Q-26,-62 -34,-44 Q-14,-36 0,-48z" ${st('#4fc24a')}/><path d="M0,-48 Q26,-62 34,-44 Q14,-36 0,-48z" ${st('#5ed455')}/>`},
seedling(o){return `<ellipse cx="0" cy="2" rx="54" ry="5" fill="#000" opacity=".12"/>${A.soil(50)}<path d="M0,-8 Q-5,-50 0,-92" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M0,-8 Q-5,-50 0,-92" fill="none" stroke="#6fd05a" stroke-width="5" stroke-linecap="round"/><path d="M-2,-34 Q-34,-48 -44,-30 Q-20,-20 -2,-34z" ${st('#4fc24a')}/><path d="M-2,-58 Q30,-74 42,-56 Q18,-44 -2,-58z" ${st('#5ed455')}/><path d="M0,-92 Q-24,-110 -34,-92 Q-14,-80 0,-92z" ${st('#4fc24a')}/><path d="M0,-92 Q24,-110 34,-92 Q14,-80 0,-92z" ${st('#5ed455')}/>`},
bloom(o){let pt='';for(let i=0;i<8;i++){const a=i*Math.PI/4;pt+=`<ellipse cx="${Math.cos(a)*19}" cy="${-132+Math.sin(a)*19}" rx="12" ry="9" transform="rotate(${i*45} ${Math.cos(a)*19} ${-132+Math.sin(a)*19})" ${st('#ff7aa8',2.2)}/>`}
 return `<ellipse cx="0" cy="2" rx="58" ry="5" fill="#000" opacity=".12"/>${A.soil(54)}<path d="M0,-8 Q-6,-70 0,-124" fill="none" stroke="${OL}" stroke-width="10" stroke-linecap="round"/><path d="M0,-8 Q-6,-70 0,-124" fill="none" stroke="#5cc84e" stroke-width="6" stroke-linecap="round"/><path d="M-3,-30 Q-40,-46 -52,-26 Q-24,-14 -3,-30z" ${st('#46b840')}/><path d="M-2,-62 Q36,-82 50,-62 Q22,-48 -2,-62z" ${st('#56cc4c')}/><path d="M-3,-92 Q-34,-108 -44,-90 Q-20,-78 -3,-92z" ${st('#46b840')}/>${pt}<circle cx="0" cy="-132" r="12" ${st('#ffd23c',2.4)}/>`},
sun(o){return `<circle cx="0" cy="-30" r="22" fill="#ffd23c" stroke="#f0a020" stroke-width="3"/><g stroke="#f0a020" stroke-width="4" stroke-linecap="round">${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return '<path d="M'+(Math.cos(a)*30)+','+(-30+Math.sin(a)*30)+' L'+(Math.cos(a)*40)+','+(-30+Math.sin(a)*40)+'"/>'}).join('')}</g>`},
grass(o){const w=(o&&o.w)||300;let s='';for(let x=-w/2;x<w/2;x+=9){s+='<path d="M'+x+',0 q2,-'+(10+((x*7)%9+9)%9)+' 5,-'+(14+((x*5)%7+7)%7)+' q-1,8 -1,'+(14+((x*5)%7+7)%7)+'z" fill="'+(((x/9)|0)%2?'#4fb04a':'#6cc552')+'"/>'}return s},
pond(o){const w=(o&&o.w)||160;return `<ellipse cx="0" cy="-6" rx="${w/2}" ry="16" fill="#5fc4f0" stroke="#2f8fc0" stroke-width="3"/><ellipse cx="-14" cy="-8" rx="${w/5}" ry="4" fill="#fff" opacity=".45"/>`}
};
const NAMES=Object.keys(A);
/* draw a list of parts on one canvas. list: [{n,x,y,s,f}] f=-1 flips to face right */
function scene(list,w,h,bg){const body=list.map(it=>'<g transform="translate('+it.x+','+it.y+') scale('+((it.f===-1?-1:1)*(it.s||1))+','+(it.s||1)+')"'+(it.cls?' class="'+it.cls+'"':'')+(it.id?' data-id="'+it.id+'"':'')+'>'+A[it.n](it)+'</g>').join('');
 return '<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" class="art" style="display:block;width:100%;height:auto">'+(bg===false?'':'<defs><linearGradient id="sky'+U+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe8ff"/><stop offset="1" stop-color="#eaf9d3"/></linearGradient></defs><rect width="'+w+'" height="'+h+'" rx="16" fill="url(#sky'+(U++)+')"/>')+body+'</svg>'}
function svg(n,o){o=o||{};const s=o.s||1,w=o.w||260,h=o.h||190;return scene([{n,x:w/2+(o.dx||0),y:h-14,s,f:o.f}],w,h,o.bg===false?false:undefined)}
function has(n){return NAMES.indexOf(n)>=0}
/* kids kit hook: tokens "art:cow" inside an emoji/icon field become a drawing */
function tok(e,sz){if(typeof e!=='string'||e.indexOf('art:')!==0)return e;const n=e.slice(4);return '<span class="artic" style="display:inline-block;width:'+(sz||86)+'px;height:'+Math.round((sz||86)*.72)+'px">'+svg(n,{bg:false,w:200,h:150,s:n==='cow'?.9:n==='calf'?1.3:n==='hen'?1.35:n==='chick'?2.2:n==='egg'?2:n==='tadpole'?2.3:1.35})+'</span>'}
window.QLab=window.QLab||{};QLab.art={svg,scene,has,tok,draw:A,names:NAMES};
})();
