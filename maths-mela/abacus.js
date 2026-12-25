/* Abacus stall: a soroban (one bead of five above the bar, four beads of one below on each rod). */
(() => {
  const { rnd, pick, many, $ } = Mela;
  const NAMES = ['ones', 'tens', 'hundreds'];

  /* an abacus with `rods` rods; returns {value, set, onchange} */
  function Abacus(el, rods, onchange) {
    const W = 80 * rods + 40, H = 286, up = Array(rods).fill(0), top = Array(rods).fill(0);
    const bead = (cx, cy) => `<path d="M${cx - 31} ${cy} L${cx - 13} ${cy - 12.5} Q${cx} ${cy - 15.5} ${cx + 13} ${cy - 12.5} L${cx + 31} ${cy} L${cx + 13} ${cy + 12.5} Q${cx} ${cy + 15.5} ${cx - 13} ${cy + 12.5} Z" fill="url(#bd)" stroke="#5a1606" stroke-width="1.5"/><path d="M${cx - 22} ${cy - 4} L${cx - 9} ${cy - 9.5} Q${cx} ${cy - 11.5} ${cx + 9} ${cy - 9.5}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>`;
    let s = `<svg class="abacus" viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.35}px" aria-label="Abacus"><defs>
      <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98c4b"/><stop offset=".5" stop-color="#8a5a2e"/><stop offset="1" stop-color="#5f3d1c"/></linearGradient>
      <radialGradient id="bd" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#ffb15c"/><stop offset=".45" stop-color="#d9481c"/><stop offset="1" stop-color="#7c1d08"/></radialGradient></defs>
      <rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="18" fill="url(#wd)"/><rect x="14" y="14" width="${W - 28}" height="${H - 42}" rx="8" fill="#fdf1d6"/>`;
    for (let r = 0; r < rods; r++) {
      const cx = 20 + 80 * (rods - 1 - r) + 40;
      s += `<rect x="${cx - 3}" y="14" width="6" height="${H - 42}" fill="#b9975f"/>`;
    }
    s += `<rect x="10" y="82" width="${W - 20}" height="13" rx="4" fill="url(#wd)"/>`;
    for (let r = 0; r < rods; r++) {
      const cx = 20 + 80 * (rods - 1 - r) + 40;
      s += `<circle cx="${cx}" cy="88.5" r="3" fill="#fff4cf"/>`;
      s += `<g class="bead" data-r="${r}" data-h="1" role="button" tabindex="0" aria-label="Five bead, ${NAMES[r]}">${bead(cx, 34)}</g>`;
      for (let i = 0; i < 4; i++) s += `<g class="bead" data-r="${r}" data-i="${i}" role="button" tabindex="0" aria-label="One bead ${i + 1}, ${NAMES[r]}">${bead(cx, 144 + i * 31)}</g>`;
      s += `<text x="${cx}" y="${H - 9}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff1cf" font-family="Rubik,sans-serif">${NAMES[r]}</text>`;
    }
    el.innerHTML = s + '</svg>';
    const paint = () => el.querySelectorAll('.bead').forEach(g => {
      const r = +g.dataset.r, dy = g.dataset.h ? (top[r] ? 33 : 0) : (+g.dataset.i < up[r] ? -31 : 0);
      g.style.transform = `translateY(${dy}px)`;
    });
    function tap(g) {
      const r = +g.dataset.r;
      if (g.dataset.h) top[r] ^= 1; else { const i = +g.dataset.i; up[r] = i < up[r] ? i : i + 1 }
      Mela.tone(g.dataset.h ? 520 : 760, .05, 'square', .04); paint(); onchange && onchange(api.value());
    }
    el.onclick = e => { const g = e.target.closest('.bead'); if (g && !api.locked) tap(g) };
    el.onkeydown = e => { const g = e.target.closest('.bead'); if (g && !api.locked && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g) } };
    const api = {
      locked: false,
      value: () => up.reduce((a, u, r) => a + (u + 5 * top[r]) * 10 ** r, 0),
      set(v) { for (let r = 0; r < rods; r++) { const d = Math.floor(v / 10 ** r) % 10; top[r] = d >= 5 ? 1 : 0; up[r] = d % 5 } paint(); onchange && onchange(api.value()) }
    };
    paint();
    return api;
  }

  /* problem = {kind:'make'|'read'|'calc', q, rods, stages:[{say, target}], value} */
  const make = (rods, lo, hi) => () => { const n = rnd(lo, hi); return { kind: 'make', rods, q: 'Show ' + n, stages: [{ say: `Move beads towards the bar to show <b>${n}</b>.`, target: n }] } };
  const read = () => { const n = rnd(6, 999); return { kind: 'read', rods: 3, q: 'r' + n, value: n } };
  const calc = (a, b, op, how) => ({ kind: 'calc', rods: a + (op === '+' ? b : 0) > 99 ? 3 : 2, q: `${a} ${op} ${b}`, stages: [
    { say: `First set <b>${a}</b> on the abacus.`, target: a },
    { say: (op === '+' ? `Now add <b>${b}</b>. ` : `Now take away <b>${b}</b>. `) + how, target: op === '+' ? a + b : a - b }] });
  /* a digit d can be pushed straight onto a rod showing a, with no trade */
  const fits = (a, d) => (a % 5) + (d % 5) <= 4 && !(a >= 5 && d >= 5);
  /* a digit d can be pulled straight off a rod showing a */
  const pulls = (a, d) => a % 5 >= d % 5 && (a >= 5 || d < 5);
  /* plain adding: every digit fits without any trade */
  function direct() {
    const a1 = rnd(1, 3), a0 = pick([0, 1, 2, 5, 6, 7]), b1 = rnd(1, 4 - a1), b0 = pick([1, 2, 5, 6, 7].filter(x => fits(a0, x)));
    return calc(a1 * 10 + a0, b1 * 10 + b0, '+', 'Start with the tens rod.');
  }
  function five() {
    const a = rnd(1, 4), b = rnd(5 - a, 4), t = pick([0, 0, 1, 2, 3]) * 10;
    return calc(t + a, b, '+', `There are not enough beads of one, so <b>add 5 and take away ${5 - b}</b>.`);
  }
  function ten() {
    const a = rnd(2, 9), b = rnd(Math.max(2, 10 - a), 9), t = pick([0, 0, 1, 2]) * 10;
    if (!pulls(a, 10 - b)) return ten();
    return calc(t + a, b, '+', `Ones rod is nearly full, so <b>add 1 ten and take away ${10 - b}</b> from the ones.`);
  }
  function takeFive() {
    const b = rnd(1, 4), a = rnd(5, 4 + b), t = pick([0, 1, 2]) * 10;
    return calc(t + a, b, '−', `<b>Take away 5 and add ${5 - b}</b>.`);
  }
  function takeTen() {
    const b = rnd(2, 9), a = rnd(0, b - 1), t = rnd(1, 3) * 10;
    if (!fits(a, 10 - b)) return takeTen();
    return calc(t + a, b, '−', `<b>Take away 1 ten and add ${10 - b}</b> to the ones.`);
  }

  const L = (id, name, sub, gen, idea, q, lines) => ({ id, name, sub, idea, example: { q, lines }, make: () => many(5, gen) });
  const levels = [
    L('a-ones', 'Meet the beads', 'Numbers 1 to 9', make(1, 1, 9), 'A bead counts only when it touches the middle bar. Each lower bead is 1. The bead on top is 5.', 'Show 7', ['Push the top bead down: that is 5', 'Push two lower beads up: 5 + 2 = 7']),
    L('a-tens', 'Tens and ones', 'Numbers up to 99', make(2, 11, 99), 'The right rod is for ones. The rod to its left is for tens.', 'Show 36', ['Tens rod: 3 lower beads', 'Ones rod: the top bead and 1 lower bead']),
    L('a-hund', 'Hundreds', 'Numbers up to 999', make(3, 101, 999), 'Each rod to the left is ten times bigger.', 'Show 408', ['Hundreds rod: 4', 'Tens rod: nothing', 'Ones rod: 5 and 3']),
    L('a-read', 'Read the abacus', 'What number is shown?', read, 'Read one rod at a time, from left to right. Count only the beads touching the bar.', 'Top bead and 2 lower beads', ['5 + 2 = 7']),
    L('a-add', 'Simple adding', 'Add straight onto the beads', direct, 'Set the first number, then push in the second number, tens first.', '21 + 15', ['Set 21', 'Tens: add 1. Ones: add the top bead', 'It shows 36']),
    L('a-five', 'Friends of 5', '3 + 4 the abacus way', five, 'The friends of 5 are 1 and 4, 2 and 3. To add 4 when the lower beads are not enough, add 5 and take away 1.', '3 + 4', ['Set 3', 'Push the 5 bead down', 'Take away 1 lower bead', 'It shows 7']),
    L('a-ten', 'Friends of 10', '6 + 7 the abacus way', ten, 'To add 7, add 1 ten and take away 3, because 7 and 3 are friends of 10.', '6 + 7', ['Set 6', 'Add 1 on the tens rod', 'Take 3 away from the ones', 'It shows 13']),
    L('a-sub5', 'Take away with 5', '6 &minus; 3', takeFive, 'When there are not enough lower beads to take away, take away 5 and give some back.', '6 &minus; 3', ['Set 6', 'Take away the 5 bead', 'Add 2 lower beads', 'It shows 3']),
    L('a-sub10', 'Take away with 10', '14 &minus; 8', takeTen, 'To take away 8, take 1 ten and give 2 back to the ones.', '14 &minus; 8', ['Set 14', 'Take 1 from the tens rod', 'Add 2 to the ones', 'It shows 6'])
  ];

  function play(level, stall) {
    const qs = level.make();
    let n = 0, mistakes = 0, timer = 0;
    function one() {
      const p = qs[n];
      let k = 0, wrong = 0;
      Mela.screen(level.name, () => Mela.list(stall));
      const dots = `<div class="dots">${qs.map((_, i) => `<i class="${i < n ? 'on' : i === n ? 'now' : ''}"></i>`).join('')}</div>`;
      const solved = () => {
        $('#tip').innerHTML = '<div class="tip good">Well done!</div>'; Mela.sndGood();
        timer = setTimeout(() => { n++; if (n < qs.length) one(); else Mela.finish(stall, level, mistakes, () => play(level, stall)) }, 1300);
      };
      Mela.onLeave(() => clearTimeout(timer));
      if (p.kind === 'read') {
        $('#app').innerHTML = `${dots}<div class="ask read"><p>What number does the abacus show?</p><div class="abwrap" id="ab"></div><div class="entry"><output id="out">?</output></div><div id="tip"></div></div>`;
        const ab = Abacus($('#ab'), p.rods); ab.set(p.value); ab.locked = true;
        Mela.reveal();
        Mela.entry($('#out'), (v, retry) => {
          const out = $('#out');
          if (v === p.value) { out.className = 'ok'; solved(); return }
          mistakes++; out.className = 'no'; Mela.sndBad();
          $('#tip').innerHTML = '<div class="tip">Look at one rod at a time. The top bead is worth 5 only when it is down.</div>';
          Mela.reveal();
          setTimeout(() => { if (out.isConnected) retry(false) }, 650);
        });
        return;
      }
      $('#app').innerHTML = `${dots}<div class="ask"><p id="ask" aria-live="polite"></p></div><div class="abwrap" id="ab"></div>
        <div class="readout" id="now"></div><div class="row2"><button type="button" class="go alt" id="clr">Clear</button><button type="button" class="go" id="chk">Check</button></div><div id="tip"></div>`;
      /* the running total is shown only while learning the beads */
      const showNow = ['a-ones', 'a-tens', 'a-hund'].includes(level.id);
      let ab = null;
      const now = () => { $('#now').textContent = showNow && ab ? 'Beads show ' + ab.value() : '' };
      ab = Abacus($('#ab'), p.rods, () => { now(); const t = $('#tip'); if (t && !ab.locked) t.innerHTML = ''; });
      const say = () => { $('#ask').innerHTML = p.stages[k].say; now() };
      $('#clr').onclick = () => { if (ab.locked) return; ab.set(k ? p.stages[k - 1].target : 0); wrong = 0; $('#tip').innerHTML = '' };
      $('#chk').onclick = () => {
        if (ab.locked) return;
        const s = p.stages[k], v = ab.value();
        if (v === s.target) {
          wrong = 0; k++;
          if (k < p.stages.length) { Mela.sndGood(); $('#tip').innerHTML = `<div class="tip good">${s.target} is set.</div>`; say(); return }
          ab.locked = true; solved(); return;
        }
        mistakes++; wrong++; Mela.sndBad();
        if (wrong >= 3) { ab.set(s.target); $('#tip').innerHTML = `<div class="tip">This is ${s.target}. Look at the beads, then press Check.</div>`; return }
        $('#tip').innerHTML = `<div class="tip">The beads show <b>${v}</b>. ${k ? 'Not yet. Press Clear to go back to ' + p.stages[k - 1].target + ' and try again.' : 'You need ' + s.target + '.'}</div>`;
      };
      say();
    }
    one();
  }

  Mela.stalls[0] = {
    id: 'abacus', name: 'Abacus', blurb: 'Tap real beads: set numbers, add and take away with friends of 5 and 10.',
    lead: 'This is a soroban abacus, the kind used in abacus classes. Tap a bead to move it.', levels,
    open(level, stall) { Mela.learn(stall, level, () => play(level, stall)) }
  };
})();
