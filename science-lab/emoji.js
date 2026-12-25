/* Picture emoji: swaps emoji characters for 3D picture files so they look the same on every phone and never flicker.
   Art: Microsoft Fluent Emoji (MIT licence). */
(()=>{const MAP=window.QEMO||{},BASE=((document.currentScript&&document.currentScript.src)||'').replace(/[^\/]*$/,'')+'home-img/';
/* Painted pictures used inside the maths activities instead of emoji-style icons. */
const PAINT=new Set('1f319 1f333 1f33d 1f345 1f346 1f347 1f34c 1f34e 1f353 1f36a 1f36c 1f388 1f3b2 1f3e0 1f41f 1f425 1f42d 1f431 1f438 1f45b 1f4a7 1f552 1f68c 1f6b2 1f955 1f96d 1f9f1 1f9fa 1fa81 1fa91 1fa99 1faba 2600 2601 26bd 2b50'.split(' '));
(()=>{const c=document.createElement('style');c.textContent='img.em[src*="/paint/"]{width:1.5em!important;height:1.5em!important;vertical-align:-.45em;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(43,35,80,.18))}';document.head.appendChild(c)})();
const SRC='[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\u{2300}-\\u{23FF}]\\uFE0F?(?:\\u200D[\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u2640\\u2642]\\uFE0F?)*[\\u{1F3FB}-\\u{1F3FF}]?';
const SKIP=/^(OPTION|TEXTAREA|SCRIPT|STYLE|TITLE|NOSCRIPT|CANVAS|SVG|text|tspan)$/;
function skip(n){for(let p=n.parentNode;p&&p.nodeType===1;p=p.parentNode){if(SKIP.test(p.nodeName)||p.hasAttribute&&p.hasAttribute('data-noemo'))return true}return false}
function parse(root){if(!root||root.nodeType===8)return;const re=new RegExp(SRC,'gu'),list=[];
 if(root.nodeType===3){list.push(root)}else{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))list.push(n)}
 list.forEach(n=>{const t=n.nodeValue;if(!t||!/[^\x00- ]/.test(t)||skip(n))return;re.lastIndex=0;let m,last=0,f=null;
  while((m=re.exec(t))){const key=m[0].replace(/\uFE0F/g,''),maths=/^#\/x\/m\d/.test(location.hash),hex=key.codePointAt(0).toString(16);let code=MAP[key];if(maths&&location.hash==='#/x/m1_rupees'&&(hex==='1f7e0'||hex==='1f7e1'))code='1fa99';if(!code&&maths&&PAINT.has(hex))code=hex;if(!code)continue;f=f||document.createDocumentFragment();if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));const i=document.createElement('img');i.className='em';i.alt=m[0];i.src=(maths&&PAINT.has(code)?BASE+'../paint/':BASE)+code+'.webp';i.draggable=false;i.decoding='async';f.appendChild(i);last=m.index+m[0].length}
  if(f&&n.parentNode){if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));n.parentNode.replaceChild(f,n)}})}
window.QEmoji={parse};
const go=()=>{parse(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){if(m.target.parentNode)parse(m.target)}else m.addedNodes.forEach(n=>{if(n.nodeType===1||n.nodeType===3)parse(n)})}}).observe(document.body,{childList:true,subtree:true,characterData:true})};
if(document.body)go();else addEventListener('DOMContentLoaded',go);
})();
