/* QUAD Academy — practice checker: answer hidden until the learner submits; auto-marks when it can, otherwise self-mark. */
(function(){
  var KEY = 'qa-practice-' + location.pathname;
  var saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e) {}
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch(e) {} }
  function norm(s){ return (s||'').toLowerCase().replace(/[−–]/g,'-').replace(/[×x](?=\d)/g,'*').replace(/₹|rs\.?|cm²|cm³|m²|m³|sq\.?|units?|cm|km|mm|kg|°|degrees?|%|\s+/g,'').replace(/[.,;]+$/,''); }
  function nums(s){ s=(s||'').replace(/[−–]/g,'-'); var out=[], re=/-?\d+(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?/g, m;
    while((m=re.exec(s))){ var t=m[0].replace(/\s/g,''); var v=t.indexOf('/')>0? parseFloat(t.split('/')[0])/parseFloat(t.split('/')[1]) : parseFloat(t); if(isFinite(v)) out.push(Math.round(v*1e6)/1e6); }
    return out; }
  function finalPart(a){ a=a.split(/verify|check:|✔|✓/i)[0]; var p=a.split(/=|⇒|→|∴|so,? /); return p[p.length-1]; }
  function autoOK(input, ans){
    var ni=norm(input); if(!ni) return false;
    var cands=[ans, finalPart(ans)].concat(ans.split(/;|\band\b/));
    for(var i=0;i<cands.length;i++){ if(norm(cands[i]) && norm(cands[i])===ni) return true; }
    var shortKey=ans.length<45 && !/⇒|verify|✔|;/i.test(ans); var kn=nums(shortKey?ans:finalPart(ans)), sn=nums(input);
    if(kn.length && kn.length<=4 && sn.length===kn.length){ var tol=/≈|approx/i.test(ans)?0.06:1e-4; var ok=kn.every(function(k,j){return Math.abs(sn[j]-k)<tol;}); if(ok) return true; }
    return false; }
  var boxes=[].slice.call(document.querySelectorAll('.pq'));
  if(!boxes.length) return;
  var bar=document.createElement('div'); bar.className='pscore';
  var first=boxes[0]; var pane=first.closest('.pane')||document.body; pane.insertBefore(bar, pane.querySelector('.sec') ? pane.querySelector('.sec').nextSibling : pane.firstChild);
  function score(){ var done=0,right=0; boxes.forEach(function(b,i){ var r=saved[i]; if(r){done++; if(r==='y'||r==='a')right++;} });
    bar.innerHTML='🎯 Practice score: <b>'+right+'</b> / '+boxes.length+' &nbsp;·&nbsp; answered '+done+(done?' <button class="preset">Start again</button>':'');
    var rb=bar.querySelector('.preset'); if(rb) rb.onclick=function(){ saved={}; save(); location.reload(); }; }
  boxes.forEach(function(b,i){
    var ans=b.getAttribute('data-ans')||'';
    var ta=b.querySelector('textarea'), btn=b.querySelector('.psub'), res=b.querySelector('.pres'), key=b.querySelector('.pans');
    function show(state){
      key.hidden=false; ta.disabled=true; btn.hidden=true;
      if(state==='a'){ res.innerHTML='<span class="ok">✅ Correct! Marked automatically.</span>'; }
      else if(state==='y'){ res.innerHTML='<span class="ok">✅ You marked this correct.</span>'; }
      else if(state==='n'){ res.innerHTML='<span class="no">❌ Not yet — read the working below and try the worksheet.</span>'; }
      else { res.innerHTML='<span class="chk">Compare your answer with the key below:</span> <button class="py">✓ Mine matches</button> <button class="pn">✗ I made a mistake</button>';
        res.querySelector('.py').onclick=function(){ saved[i]='y'; save(); show('y'); score(); };
        res.querySelector('.pn').onclick=function(){ saved[i]='n'; save(); show('n'); score(); }; }
    }
    if(saved[i]){ ta.value=saved['t'+i]||''; show(saved[i]); }
    btn.onclick=function(){
      if(!ta.value.trim()){ res.innerHTML='<span class="no">Write your answer first — then the key opens.</span>'; ta.focus(); return; }
      saved['t'+i]=ta.value;
      if(autoOK(ta.value, ans)){ saved[i]='a'; save(); show('a'); } else { save(); show('?'); }
      score(); };
  });
  score();
})();
