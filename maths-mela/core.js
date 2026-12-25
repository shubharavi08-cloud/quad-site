/* QUAD Maths Mela: screens, progress, number pad and the step-by-step player. */
const Mela = (() => {
  const $ = s => document.querySelector(s);
  const app = () => $('#app');
  const stalls = [];
  let done = {};
  try { done = JSON.parse(localStorage.getItem('quadmela') || '{}') } catch (e) {}
  const save = () => { try { localStorage.setItem('quadmela', JSON.stringify(done)) } catch (e) {} };

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  /* n problems with no repeats */
  function many(n, make) {
    const out = [], seen = new Set();
    for (let i = 0; out.length < n && i < 400; i++) { const p = make(); if (!seen.has(p.q)) { seen.add(p.q); out.push(p) } }
    return out;
  }

  let ctx = null;            // sound
  function tone(f, t = .12, type = 'triangle', v = .12, when = 0) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + when;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + t);
      o.connect(g); g.connect(ctx.destination); o.start(s); o.stop(s + t);
    } catch (e) {}
  }
  const sndGood = () => { tone(660, .12); tone(880, .18, 'triangle', .12, .09) };
  const sndBad = () => tone(180, .22, 'square', .06);
  const sndWin = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .28, 'triangle', .12, i * .12));

  const starHTML = n => '<span class="stars" aria-label="' + n + ' of 3 stars">' + [1, 2, 3].map(i => '<span class="' + (i <= n ? 'on' : '') + '">&#9733;</span>').join('') + '</span>';
  const total = () => Object.values(done).reduce((a, b) => a + (b.s || 0), 0);
  const refresh = () => { $('#total').textContent = total() };

  /* ---------- number pad ---------- */
  let padCb = null;
  function buildPad() {
    const p = $('#pad');
    p.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button type="button" data-k="${d}">${d}</button>`).join('') +
      '<button type="button" class="del" data-k="del" aria-label="Delete">&#9003;</button><button type="button" data-k="0">0</button><button type="button" class="ok" data-k="ok">Check</button>';
    p.addEventListener('click', e => { const b = e.target.closest('button'); if (b && padCb) padCb(b.dataset.k) });
    document.addEventListener('keydown', e => {
      if (!padCb || p.hidden) return;
      if (/^[0-9]$/.test(e.key)) padCb(e.key); else if (e.key === 'Backspace') padCb('del'); else if (e.key === 'Enter') { e.preventDefault(); padCb('ok') }
    });
  }
  function pad(cb) { padCb = cb; $('#pad').hidden = !cb; app().classList.toggle('padded', !!cb) }

  /* scroll so the answer box stays above the number pad */
  function reveal() {
    requestAnimationFrame(() => {
      const a = document.querySelector('.ask'), p = $('#pad');
      if (!a || p.hidden) return;
      const over = a.getBoundingClientRect().bottom + 8 - (window.innerHeight - p.offsetHeight);
      if (over > 0) window.scrollBy({ top: over, behavior: 'smooth' });
    });
  }
  /* one typed answer: calls onCheck(number) */
  function entry(out, onCheck) {
    let v = '', locked = false;
    out.textContent = '?'; out.className = '';
    pad(k => {
      if (locked) return;
      if (k === 'del') v = v.slice(0, -1);
      else if (k === 'ok') { if (v === '') return; locked = true; onCheck(Number(v), ok => { if (ok) return; v = ''; locked = false; out.textContent = '?'; out.className = '' }); return }
      else if (v.length < 6) { v += k; tone(420 + 20 * Number(k), .05, 'sine', .05) }
      out.textContent = v === '' ? '?' : v; out.className = '';
    });
  }

  /* ---------- screens ---------- */
  let cleanup = null;
  function screen(crumb, back) {
    if (cleanup) { cleanup(); cleanup = null }
    pad(null); window.scrollTo(0, 0);
    $('#crumb').textContent = crumb;
    const b = $('#back'); b.hidden = !back; b.onclick = back || null;
    refresh();
  }
  const onLeave = fn => { cleanup = fn };

  function home() {
    screen('QUAD Academy', null);
    app().innerHTML = `<div class="hero"><img src="img/hero.jpg" alt="A colourful maths fair with stalls, an abacus and a temple tower"><div><h1>QUAD Maths Mela</h1><p>Move the beads, build the tower, fill the frames and race the rickshaw.</p></div></div>
      <div class="stalls">${stalls.map((s, i) => `<button type="button" class="stall s${i}" data-i="${i}"><img src="img/${s.id}.jpg" alt=""><span><b>${s.name}</b><small>${s.blurb}</small><em>&#9733; ${s.levels.reduce((a, l) => a + ((done[l.id] || {}).s || 0), 0)} of ${s.levels.length * 3}</em></span></button>`).join('')}</div>
      <nav class="more" aria-label="More on QUAD Academy"><h2>More on QUAD Academy</h2><p>Free to play for now.</p><div>
      <a href="/">QUAD home</a><a href="/lab/">Maths Lab</a><a href="/science-lab/">Virtual Science Lab</a><a href="/quest.html">QUAD Quest</a><a href="/library/">Library</a><a href="https://www.youtube.com/@QuadAcademyOSH?sub_confirmation=1" target="_blank" rel="noopener">YouTube</a></div></nav>`;
    app().querySelectorAll('.stall').forEach(b => b.onclick = () => list(stalls[+b.dataset.i]));
  }

  function list(s) {
    screen(s.name, home);
    app().innerHTML = `<div class="banner"><img src="img/${s.id}.jpg" alt=""><h2>${s.name}</h2></div><p class="lead">${s.lead}</p>
      <div class="levels">${s.levels.map((l, i) => `<button type="button" class="lv" data-i="${i}"><i>${l.icon || i + 1}</i><span><b>${l.name}</b><small>${l.sub}</small></span>${starHTML((done[l.id] || {}).s || 0)}</button>`).join('')}</div>`;
    app().querySelectorAll('.lv').forEach(b => b.onclick = () => s.open(s.levels[+b.dataset.i], s));
  }

  /* the worked example shown before a level */
  function learn(stall, level, start) {
    screen(level.name, () => list(stall));
    app().innerHTML = `<div class="sheet"><h3>${level.name}</h3>${level.sutra ? `<div class="nm">${level.sutra}</div>` : ''}<p>${level.idea}</p>
      <div class="board"><div class="q">${level.example.q}</div><div id="ex"></div></div>
      <button type="button" class="go alt" id="more">Show the next line</button><button type="button" class="go" id="try">Let me try</button></div>`;
    let i = 0;
    const ex = $('#ex'), more = $('#more');
    more.onclick = () => {
      ex.insertAdjacentHTML('beforeend', `<div class="ln plain">${level.example.lines[i++]}</div>`); tone(500 + i * 60, .1);
      if (i >= level.example.lines.length) more.hidden = true;
    };
    more.click();
    $('#try').onclick = start;
  }

  function finish(stall, level, mistakes, again, extra) {
    const s = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    const old = done[level.id] || {};
    done[level.id] = Object.assign({}, old, { s: Math.max(s, old.s || 0) }); save();
    screen(level.name, () => list(stall));
    sndWin();
    const next = stall.levels[stall.levels.indexOf(level) + 1];
    app().innerHTML = `<div class="sheet end"><img src="img/${stall.id}.jpg" alt=""><div class="big">${starHTML(s)}</div>
      <h3>${s === 3 ? 'Perfect, no mistakes!' : s === 2 ? 'Well done!' : 'You finished it!'}</h3>
      <p>${extra || (mistakes ? 'Play again and try for all three stars.' : 'Can you explain the trick to someone at home?')}</p>
      ${next ? '<button type="button" class="go" id="nx">Next: ' + next.name + '</button>' : ''}<button type="button" class="go alt" id="ag">Play again</button><button type="button" class="go alt" id="ls">All ${stall.name} games</button></div>`;
    if (next) $('#nx').onclick = () => stall.open(next, stall);
    $('#ag').onclick = again;
    $('#ls').onclick = () => list(stall);
  }

  /* ---------- step-by-step player (Vedic and mental maths) ----------
     problem = {q, steps:[{ask, ans, line, hint, slips:{value:message}, pic}], pic(stepsDone) } */
  function steps(stall, level, opt = {}) {
    const problems = level.make();
    let n = 0, mistakes = 0;
    function problem() {
      const p = problems[n];
      let k = 0, wrong = 0;
      screen(level.name, () => list(stall));
      app().innerHTML = `<div class="dots">${problems.map((_, i) => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"></i>`).join('')}</div>
        ${opt.top || ''}<div id="pic" class="pic" hidden></div>
        <div class="board"><div class="q">${p.q}</div><div id="work"></div></div>
        <div class="ask"><p id="ask" aria-live="polite"></p><div class="entry"><output id="out">?</output></div><div id="tip"></div></div>`;
      if (opt.draw) opt.draw(n);
      const pic = () => { if (!p.pic) return; const el = $('#pic'); el.hidden = false; el.innerHTML = p.pic(k) };
      const tip = (t, good) => { $('#tip').innerHTML = t ? `<div class="tip${good ? ' good' : ''}">${t}</div>` : ''; if (t && !good) reveal() };
      function next() {
        wrong = 0; pic();
        const st = p.steps[k];
        $('#ask').innerHTML = st.ask.replace(/ = \?/g, '&nbsp;=&nbsp;?');
        const out = $('#out');
        reveal();
        entry(out, (v, retry) => {
          if (v === st.ans) { out.className = 'ok'; sndGood(); advance(); return }
          mistakes++; wrong++; sndBad(); out.className = 'no';
          if (wrong >= 3) { tip('The answer is <b>' + st.ans + '</b>. ' + st.hint); out.textContent = st.ans; out.className = 'ok'; setTimeout(() => advance(true), 2200); return }
          tip((st.slips && st.slips[v]) || st.hint);
          setTimeout(() => { if (out.isConnected) retry(false) }, 650);
        });
      }
      let timer = 0;
      function advance(keepTip) {
        pad(null); app().classList.add('padded'); $('#pad').hidden = false;
        const st = p.steps[k]; $('#work').insertAdjacentHTML('beforeend', `<div class="ln">${st.line}</div>`); k++;
        if (k < p.steps.length) { if (!keepTip) tip(''); timer = setTimeout(next, 420); return }
        pic(); tip('Solved!', true); reveal();
        if (opt.solved) opt.solved(n);
        timer = setTimeout(() => { n++; if (n < problems.length) problem(); else finish(stall, level, mistakes, () => steps(stall, level, opt)) }, opt.pause || 1500);
      }
      next();
      onLeave(() => clearTimeout(timer));
    }
    problem();
  }

  function start() { buildPad(); home() }
  return { reveal, start, stalls, rnd, pick, many, tone, sndGood, sndBad, sndWin, screen, onLeave, pad, entry, list, learn, finish, steps, done, save, starHTML, $ };
})();
