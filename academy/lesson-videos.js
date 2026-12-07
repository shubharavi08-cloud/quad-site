// QUAD Academy: shows the three lesson videos (Explain, Exercise, Exam-style) when IDs are set in videos.json.
// Empty IDs = nothing is shown. Usage: <div id="qa-videos" data-course="maths-211" data-lesson="5"></div>
(function(){
  var host=document.getElementById('qa-videos'); if(!host) return;
  var course=host.dataset.course, n=host.dataset.lesson;
  var labels=[['explain','🎬 Explain'],['exercise','✍️ Exercise'],['exam','🎯 Exam-style']];
  fetch(new URL('videos.json',document.currentScript.src)).then(function(r){return r.json()}).then(function(d){
    var v=(d[course]||{})[n]; if(!v) return;
    var have=labels.filter(function(l){return v[l[0]]}); if(!have.length) return;
    var css='.qav{background:#fff;border:1px solid #e3d9c4;border-radius:16px;padding:12px;margin:12px auto;max-width:860px}.qav .bt{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.qav button{font:700 15px Rubik,sans-serif;border:1.5px solid #e3d9c4;background:#fff;color:#0f3b40;border-radius:99px;padding:7px 14px;cursor:pointer}.qav button.on{background:#139fb3;color:#fff;border-color:#139fb3}.qav .fr{position:relative;padding-top:56.25%;border-radius:12px;overflow:hidden;background:#14231d}.qav iframe{position:absolute;inset:0;width:100%;height:100%;border:0}';
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    host.className='qav'; host.innerHTML='<div class="bt"></div><div class="fr"><iframe allowfullscreen loading="lazy" title="Lesson video"></iframe></div>';
    var bt=host.querySelector('.bt'), fr=host.querySelector('iframe');
    function show(k,b){fr.src='https://www.youtube-nocookie.com/embed/'+v[k]+'?rel=0'; [].forEach.call(bt.children,function(x){x.classList.remove('on')}); b.classList.add('on');}
    have.forEach(function(l,i){var b=document.createElement('button'); b.textContent=l[1]; b.onclick=function(){show(l[0],b)}; bt.appendChild(b); if(i===0) show(l[0],b);});
  }).catch(function(){});
})();
