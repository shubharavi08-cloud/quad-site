/* Mental maths stall: ten frames, number line jumps and area boxes. */
(() => {
  const { rnd, pick, many } = Mela;
  const svg = (h, body) => `<svg viewBox="0 0 360 ${h}" role="img">${body}</svg>`;
  const txt = (x, y, s, size = 16, col = '#0f3b40', w = 800) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${col}" text-anchor="middle" font-family="Rubik,sans-serif">${s}</text>`;

  /* two ten frames: a red counters, then `moved` yellow ones finish the first frame, the rest go in the second */
  function frames(a, b, k) {
    const need = 10 - a;
    let s = '';
    for (let f = 0; f < 2; f++) for (let i = 0; i < 10; i++) {
      const x = 14 + f * 176 + (i % 5) * 33, y = 10 + Math.floor(i / 5) * 33;
      s += `<rect x="${x}" y="${y}" width="31" height="31" rx="7" fill="#fff8e8" stroke="#c9a96a" stroke-width="2"/>`;
      let c = null;
      if (f === 0) c = i < a ? '#e8453c' : (k >= 1 ? '#ffc400' : null);
      else c = i < (b - need) && k >= 2 ? '#ffc400' : null;
      if (c) s += `<circle cx="${x + 15.5}" cy="${y + 15.5}" r="11.5" fill="${c}" stroke="#00000033" stroke-width="2"/><circle cx="${x + 12}" cy="${y + 11}" r="3.5" fill="#fff" opacity=".6"/>`;
    }
    if (k === 0) for (let i = 0; i < b; i++) s += `<circle cx="${180 - (b - 1) * 13 + i * 26}" cy="94" r="10" fill="#ffc400" stroke="#00000033" stroke-width="2"/>`;
    return svg(110, s);
  }

  /* number line with jumps; jumps = [{from,to,label}], shown = how many to draw */
  function line(jumps, shown) {
    const pts = [jumps[0].from, ...jumps.map(j => j.to)];
    const lo = Math.min(...pts), hi = Math.max(...pts), span = Math.max(1, hi - lo);
    const X = v => 26 + (v - lo) / span * 308;
    let s = `<line x1="10" y1="92" x2="350" y2="92" stroke="#8a5a2e" stroke-width="5" stroke-linecap="round"/>`;
    const dot = (v, show) => `<circle cx="${X(v)}" cy="92" r="6" fill="${show ? '#139fb3' : '#c9a96a'}"/>` + txt(X(v), 114, show ? v : '?', 15);
    s += dot(jumps[0].from, true);
    jumps.slice(0, shown).forEach((j, i) => {
      const x1 = X(j.from), x2 = X(j.to), h = i % 2 ? 40 : 58, col = j.to < j.from ? '#ff6b4f' : '#2f9b5c';
      s += `<path d="M${x1} 90 Q${(x1 + x2) / 2} ${90 - h * 1.5} ${x2} 90" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>`;
      s += txt((x1 + x2) / 2, 90 - h * .75 - 6, j.label, 15, col, 900) + dot(j.to, true);
    });
    return svg(122, s);
  }

  /* area boxes for k x (tens + units) */
  function area(k, t, u, done) {
    const w1 = 232, w2 = 86;
    let s = txt(17, 62, k, 22) + txt(30 + w1 / 2, 18, t, 18) + txt(30 + w1 + w2 / 2 + 2, 18, u, 18);
    s += `<rect x="30" y="24" width="${w1}" height="66" rx="8" fill="${done > 0 ? '#bfe9c8' : '#fff3c4'}" stroke="#8a5a2e" stroke-width="2.5"/>`;
    s += `<rect x="${32 + w1}" y="24" width="${w2}" height="66" rx="8" fill="${done > 1 ? '#bfe2f5' : '#ffe2d8'}" stroke="#8a5a2e" stroke-width="2.5"/>`;
    s += txt(30 + w1 / 2, 64, done > 0 ? k * t : k + ' × ' + t, 20) + txt(32 + w1 + w2 / 2, 64, done > 1 ? k * u : k + ' × ' + u, 18);
    return svg(100, s);
  }

  function makeTen() {
    const a = rnd(6, 9), b = rnd(11 - a, 9), need = 10 - a, rest = b - need;
    return { q: `${a} + ${b}`, pic: k => frames(a, b, k), steps: [
      { ask: `The first frame has ${a}. How many more make 10?`, ans: need, line: `${a} + ${need} = 10`, hint: 'Count the empty boxes in the first frame.' },
      { ask: `You used ${need} of the ${b}. How many are left?`, ans: rest, line: `${b} = ${need} + ${rest}`, hint: `${b} &minus; ${need}` },
      { ask: `Ten and ${rest} more. 10 + ${rest} = ?`, ans: a + b, line: `${a} + ${b} = <b>${a + b}</b>`, hint: 'One full frame and the counters in the second frame.' }
    ] };
  }
  function jumpTens() {
    const a = rnd(2, 6) * 10 + rnd(3, 9), t = rnd(2, 5) * 10, u = rnd(3, 9), b = t + u;
    const j = [{ from: a, to: a + t, label: '+' + t }, { from: a + t, to: a + b, label: '+' + u }];
    return { q: `${a} + ${b}`, pic: k => line(j, k), steps: [
      { ask: `Jump the tens first. ${a} + ${t} = ?`, ans: a + t, line: `${a} + ${t} = ${a + t}`, hint: `Count on in tens from ${a}.` },
      { ask: `Now jump the ones. ${a + t} + ${u} = ?`, ans: a + b, line: `${a} + ${b} = <b>${a + b}</b>`, hint: `Count on ${u} from ${a + t}.` }
    ] };
  }
  function roundUp() {
    const a = rnd(24, 78), d = pick([1, 1, 2]), r = rnd(3, 6) * 10, b = r - d;
    const j = [{ from: a, to: a + r, label: '+' + r }, { from: a + r, to: a + b, label: '−' + d }];
    const slips = {}; slips[a + r + d] = 'You added too much, so take away now.';
    return { q: `${a} + ${b}`, pic: k => line(j, k), steps: [
      { ask: `${b} is close to ${r}. ${a} + ${r} = ?`, ans: a + r, line: `${a} + ${r} = ${a + r}`, hint: `Count on in tens from ${a}.` },
      { ask: `You added ${d} too many. ${a + r} &minus; ${d} = ?`, ans: a + b, line: `${a} + ${b} = <b>${a + b}</b>`, hint: `Step back ${d}.`, slips }
    ] };
  }
  function countUp() {
    const lo = rnd(2, 4) * 10 + rnd(3, 9), hi = rnd(6, 9) * 10 + rnd(1, 9);
    const t1 = Math.ceil(lo / 10) * 10, t2 = Math.floor(hi / 10) * 10, x = t1 - lo, y = t2 - t1, z = hi - t2;
    const j = [{ from: lo, to: t1, label: '+' + x }, { from: t1, to: t2, label: '+' + y }, { from: t2, to: hi, label: '+' + z }];
    return { q: `${hi} &minus; ${lo}`, pic: k => line(j, k), steps: [
      { ask: `Start at ${lo}. How far to ${t1}?`, ans: x, line: `${lo} to ${t1} is ${x}`, hint: `Count from ${lo} up to ${t1}.` },
      { ask: `How far from ${t1} to ${t2}?`, ans: y, line: `${t1} to ${t2} is ${y}`, hint: 'Count in tens.' },
      { ask: `How far from ${t2} to ${hi}?`, ans: z, line: `${t2} to ${hi} is ${z}`, hint: `Count from ${t2} up to ${hi}.` },
      { ask: `Add your jumps. ${x} + ${y} + ${z} = ?`, ans: hi - lo, line: `${hi} &minus; ${lo} = <b>${hi - lo}</b>`, hint: `${x} + ${y} first, then add ${z}.` }
    ] };
  }
  function split() {
    const k = rnd(3, 9), t = rnd(2, 8) * 10, u = rnd(2, 9), n = t + u;
    return { q: `${k} &times; ${n}`, pic: d => area(k, t, u, d), steps: [
      { ask: `The big box: ${k} &times; ${t} = ?`, ans: k * t, line: `${k} &times; ${t} = ${k * t}`, hint: `${k} &times; ${t / 10}, then put a 0 after it.` },
      { ask: `The small box: ${k} &times; ${u} = ?`, ans: k * u, line: `${k} &times; ${u} = ${k * u}`, hint: `${k} groups of ${u}.` },
      { ask: `Add the two boxes. ${k * t} + ${k * u} = ?`, ans: k * n, line: `${k} &times; ${n} = <b>${k * n}</b>`, hint: 'Add the tens first, then the ones.' }
    ] };
  }
  function halve() {
    const n = rnd(3, 12) * 4, m = 25, h1 = n / 2, h2 = n / 4;
    return { q: `${n} &times; 25`, steps: [
      { ask: `Halve ${n}.`, ans: h1, line: `half of ${n} is ${h1}`, hint: 'Share it into two equal parts.' },
      { ask: 'Double 25.', ans: 50, line: 'double 25 is 50', hint: '25 + 25' },
      { ask: `Halve again. Half of ${h1} is?`, ans: h2, line: `half of ${h1} is ${h2}`, hint: 'Share it into two equal parts.' },
      { ask: 'Double 50.', ans: 100, line: 'double 50 is 100', hint: '50 + 50' },
      { ask: `Now it is easy. ${h2} &times; 100 = ?`, ans: n * m, line: `${n} &times; 25 = <b>${n * m}</b>`, hint: `Put two zeros after ${h2}.` }
    ] };
  }

  const L = (id, name, sub, make, idea, q, lines) => ({ id, name, sub, idea, example: { q, lines }, make: () => many(5, make) });
  const levels = [
    L('m-ten', 'Make ten first', '8 + 5 with ten frames', makeTen, 'Fill one frame up to ten, then add what is left over.', '8 + 5', ['8 needs 2 more to make 10', '5 is 2 and 3', '10 + 3 = 13']),
    L('m-jump', 'Jump the tens', '47 + 38 on a number line', jumpTens, 'Add the tens in one big jump, then the ones in a small jump.', '47 + 38', ['47 + 30 = 77', '77 + 8 = 85']),
    L('m-round', 'Round up, then step back', '56 + 29', roundUp, 'A number like 29 is nearly 30. Add 30, then take 1 away.', '56 + 29', ['56 + 30 = 86', '86 &minus; 1 = 85']),
    L('m-count', 'Count up to take away', '83 &minus; 47', countUp, 'To take away, count how far it is from the small number to the big one.', '83 &minus; 47', ['47 to 50 is 3', '50 to 80 is 30', '80 to 83 is 3', '3 + 30 + 3 = 36']),
    L('m-split', 'Break it into boxes', '6 &times; 47', split, 'Break the big number into tens and ones, multiply each box, then add.', '6 &times; 47', ['6 &times; 40 = 240', '6 &times; 7 = 42', '240 + 42 = 282']),
    L('m-half', 'Halve and double', '16 &times; 25', halve, 'Halving one number and doubling the other keeps the answer the same.', '16 &times; 25', ['8 &times; 50 is the same', '4 &times; 100 is the same', 'Answer: 400'])
  ];
  Mela.stalls[2] = {
    id: 'mental', name: 'Mental Maths', blurb: 'See the trick with counters, jumps and boxes, then do it in your head.',
    lead: 'No paper needed. Each game shows one way to make a sum easier.', levels,
    open(level, stall) { Mela.learn(stall, level, () => Mela.steps(stall, level)) }
  };
})();
