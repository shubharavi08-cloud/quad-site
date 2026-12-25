/* Speed maths stall: an auto rickshaw race. The clock counts up, never down. */
(() => {
  const { rnd, pick, many, $ } = Mela;
  const P = (q, a, trick) => ({ q, a, trick });
  const bonds = () => { const t = pick([10, 20, 100]), x = t === 100 ? rnd(1, 19) * 5 : rnd(1, t - 1); return P(`${x} + ? = ${t}`, t - x, `${x} and ${t - x} make ${t}.`) };
  const tables = (lo, hi) => () => { const a = rnd(lo, hi), b = rnd(2, 10); return P(`${a} &times; ${b}`, a * b, hi > 10 ? `${a} &times; ${b} = 10 &times; ${b} + ${a - 10} &times; ${b}` : `${a} &times; ${b} = ${a * b}. Say it aloud once.`) };
  const halves = () => Math.random() < .5 ? (x => P(`Double ${x}`, 2 * x, `${x} + ${x}`))(rnd(12, 95)) : (x => P(`Half of ${2 * x}`, x, 'Halve the tens, then halve the ones.'))(rnd(11, 95));
  const short = () => { const k = pick([5, 25, 11]), n = k === 25 ? rnd(2, 12) * 2 : rnd(12, 72); return P(`${n} &times; ${k}`, n * k, k === 5 ? 'Times 10, then halve.' : k === 25 ? 'Times 100, then quarter.' : 'Times 10, then add the number once more.') };
  const mixed = () => pick([bonds, tables(3, 9), halves, short, () => { const a = rnd(25, 89), b = rnd(16, 69); return P(`${a} + ${b}`, a + b, 'Add the tens, then the ones.') }, () => { const a = rnd(52, 99), b = rnd(13, 48); return P(`${a} &minus; ${b}`, a - b, 'Count up from the small number.') }])();
  const R = (id, icon, name, sub, make) => ({ id, icon, name, sub, make });
  const levels = [
    R('s-bond', '10', 'Number pairs', 'What makes 10, 20 or 100', bonds),
    R('s-tab', '&times;', 'Tables 2 to 9', 'Quick times tables', tables(2, 9)),
    R('s-big', '12', 'Tables 11 to 19', 'Bigger tables', tables(11, 19)),
    R('s-half', '&frac12;', 'Doubles and halves', 'Double 48, half of 136', halves),
    R('s-cut', '&#9889;', 'Short cuts for 5, 25 and 11', 'Big sums, fast', short),
    R('s-mix', '&#9733;', 'Grand race', 'A bit of everything', mixed)
  ];
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

  function race(level, stall) {
    const N = 15, qs = many(N, level.make);
    let i = 0, mistakes = 0, t0 = 0, iv = 0, wait = 0;
    Mela.screen(level.name, () => Mela.list(stall));
    const best = (Mela.done[level.id] || {}).t;
    $('#app').innerHTML = `<div class="road" aria-hidden="true"><div class="lane"></div><span class="flag">&#127937;</span><img class="auto" id="auto" src="img/auto.webp" alt=""></div>
      <div class="race"><span id="count">Stop 0 of ${N}</span><span>&#9201; <span id="clock">0:00</span>${best ? ' &middot; best ' + fmt(best) : ''}</span></div>
      <div class="board"><div class="q" id="q"></div></div>
      <div class="ask"><div class="entry"><output id="out">?</output></div><div id="tip"></div></div>`;
    const auto = $('#auto');
    const place = () => { const road = auto.parentElement.clientWidth; auto.style.left = (2 + (road - 110) * i / N) + 'px' };
    function ask() {
      $('#q').innerHTML = qs[i].q + (qs[i].q.includes('?') ? '' : ' = ?');
      Mela.reveal();
      Mela.entry($('#out'), v => {
        if (!t0) t0 = Date.now();
        const p = qs[i], out = $('#out');
        if (v === p.a) { out.className = 'ok'; Mela.sndGood(); $('#tip').innerHTML = ''; step(260) }
        else { mistakes++; out.className = 'no'; Mela.sndBad(); auto.classList.remove('bump'); void auto.offsetWidth; auto.classList.add('bump'); $('#tip').innerHTML = `<div class="tip">It is <b>${p.a}</b>. ${p.trick}</div>`; Mela.reveal(); qs.push(p); qs.splice(i, 1); wait = setTimeout(() => { $('#tip').innerHTML = ''; ask() }, 2600) }
      });
    }
    function step(ms) {
      i++; place(); $('#count').textContent = `Stop ${i} of ${N}`;
      wait = setTimeout(() => {
        if (i < N) return ask();
        const secs = Math.max(1, Math.round((Date.now() - t0) / 1000)), old = (Mela.done[level.id] || {}).t;
        const record = !old || secs < old;
        Mela.done[level.id] = Object.assign({}, Mela.done[level.id], { t: record ? secs : old }); Mela.save();
        Mela.finish(stall, level, mistakes, () => race(level, stall), `You reached the flag in <b>${fmt(secs)}</b>${record && old ? ', your fastest yet' : ''}.`);
      }, i < N ? ms : 800);
    }
    t0 = Date.now();
    iv = setInterval(() => { const c = $('#clock'); if (c) c.textContent = fmt((Date.now() - t0) / 1000) }, 500);
    Mela.onLeave(() => { clearInterval(iv); clearTimeout(wait) });
    place(); ask();
  }

  Mela.stalls[3] = {
    id: 'speed', name: 'Speed Maths', blurb: 'Every right answer drives your auto rickshaw to the flag.',
    lead: 'Fifteen quick sums to the flag. Nobody is counting down: just try to beat your own best time.', levels,
    open(level, stall) { race(level, stall) }
  };
})();
