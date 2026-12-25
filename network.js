/* "More from our family": QUAD pages lead on to our maths games, books and homeschooling site.
   Loaded by hits.js. Learning pairs with learning only: no devotional or entertainment items here. */
(function(){
if(!/(^|\.)quadacademy\.org$/.test(location.hostname)||window.top!==window||document.getElementById('quadNet'))return;
var p=location.pathname.replace(/index\.html$/,'').replace(/\.html$/,'').replace(/\/+$/,'')||'/';
/* public study pages only: nothing on sales, paid or legal pages */
if(!/^(\/|\/quest|\/free|\/countdown|\/library|\/blog(\/.*)?)$/.test(p))return;
var W='https://worldofwondersstudio.com/', U='?utm_source=quad&utm_medium=xpromo';
var C=[
 ['🎮 Play','Speed maths games',W+'vedic-maths/'+U,W+'img/vm_tile.jpg'],
 ['📚 Book','Fun with Numbers: Vedic Maths','https://www.amazon.com/dp/B0H15VJMT6',W+'img/book_vm1_cover.jpg'],
 ['📚 Books','Puzzle and maths books',W+'books.html'+U+'#puzzles',''],
 ['🏠 Homeschool','OurSchoolHouse, Classes 1 to 12','https://ourschoolhouse.in/','/osh_logo.png']
];
function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
function start(){
  var st=el('style');st.textContent=
  '#quadNet{box-sizing:border-box;max-width:1120px;margin:26px auto;padding:0 16px;font-family:Rubik,"Segoe UI",system-ui,sans-serif;clear:both}'+
  '#quadNet h2{margin:0 0 12px;font-size:24px;line-height:1.2;color:#0f3b40;text-align:center}'+
  '#quadNet .qn-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}'+
  '#quadNet a{display:flex;flex-direction:column;background:#fff;border:1px solid #e3d9c4;border-bottom:4px solid #139fb3;border-radius:14px;overflow:hidden;text-decoration:none;color:#0f3b40}'+
  '#quadNet .qn-p{display:grid;place-items:center;height:110px;background:#efe7d6;font-size:48px}'+
  '#quadNet .qn-p img{width:100%;height:110px;object-fit:contain;margin:0;border:0;border-radius:0}'+
  '#quadNet small{padding:8px 10px 0;font-size:14px;font-weight:700;color:#9a6f00}'+
  '#quadNet b{padding:0 10px 10px;font-size:17px;line-height:1.3}'+
  '@media(max-width:640px){#quadNet .qn-g{grid-template-columns:repeat(2,minmax(0,1fr))}}';
  document.head.appendChild(st);
  var s=el('section');s.id='quadNet';s.setAttribute('aria-label','More from our family');
  s.appendChild(el('h2',null,'More from our family'));
  var g=el('div','qn-g');
  C.forEach(function(c,i){
    var a=el('a');a.href=c[2];a.target='_blank';a.rel='noopener';
    a.addEventListener('click',function(){try{if(window.QUADHit)QUADHit('net-'+i)}catch(e){}});
    var pic=el('span','qn-p');
    if(c[3]){var im=el('img');im.alt='';im.loading='lazy';im.src=c[3];im.onerror=function(){pic.textContent='✨'};pic.appendChild(im)}else pic.textContent='🧩';
    a.appendChild(pic);a.appendChild(el('small',null,c[0]));a.appendChild(el('b',null,c[1]));g.appendChild(a);
  });
  s.appendChild(g);
  var f=document.querySelector('body > footer')||document.querySelector('footer');
  if(f&&f.parentNode)f.parentNode.insertBefore(s,f);else document.body.appendChild(s);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
