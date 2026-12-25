/* Vedic maths stall: each solved sum adds a storey to a temple tower. */
(() => {
  const { rnd, pick, many } = Mela;

  /* 1. Nikhilam: all from 9 and the last from 10 */
  function fromBase() {
    const three = Math.random() < .4;
    const d = three ? [rnd(1, 8), rnd(0, 9), rnd(1, 9)] : [rnd(1, 8), rnd(1, 9)];
    const n = Number(d.join('')), base = three ? 1000 : 100;
    const steps = d.map((x, i) => {
      const last = i === d.length - 1, from = last ? 10 : 9, ans = from - x, slips = {};
      slips[(last ? 9 : 10) - x] = last ? 'The last digit is taken from 10, not from 9.' : 'Only the last digit is taken from 10. This one is from 9.';
      return { ask: (last ? 'Last digit: take it from <b>10</b>.' : (i === 0 ? 'First digit: take it from <b>9</b>.' : 'Next digit: take it from <b>9</b>.')) + ` ${from} &minus; ${x} = ?`, ans, line: `${from} &minus; ${x} = ${ans}`, hint: `Count from ${x} up to ${from}.`, slips };
    });
    steps.push({ ask: `Read your digits together. ${base} &minus; ${n} = ?`, ans: base - n, line: `${base} &minus; ${n} = <b>${base - n}</b>`, hint: 'Put the digits you found side by side, in the same order.' });
    return { q: `${base} &minus; ${n}`, steps };
  }

  /* 2. Multiply by 11: add the neighbours */
  function eleven() {
    const a = rnd(1, 8), b = rnd(1, 9), n = a * 10 + b, s = a + b, carry = s > 9 ? 1 : 0;
    if (carry && a + 1 > 9) return eleven();
    const steps = [
      { ask: `The last digit of the answer is the last digit of ${n}. What is it?`, ans: b, line: `last digit: ${b}`, hint: `Look at the right-hand digit of ${n}.` },
      { ask: `Add the two digits. ${a} + ${b} = ?`, ans: s, line: `${a} + ${b} = ${s}`, hint: 'Just add the two digits.' },
      { ask: carry ? `${s} has two digits. Write ${s % 10} in the middle and carry 1. So the first digit is ${a} + 1 = ?` : `${s} goes in the middle. The first digit of ${n} stays first. What is it?`, ans: a + carry, line: carry ? `middle ${s % 10}, first ${a} + 1 = ${a + 1}` : `first ${a}, middle ${s}`, hint: carry ? 'Add the carried 1 to the first digit.' : `Look at the left-hand digit of ${n}.` },
      { ask: `Now write all three. ${n} &times; 11 = ?`, ans: n * 11, line: `${n} &times; 11 = <b>${n * 11}</b>`, hint: 'First digit, middle digit, last digit.' }
    ];
    return { q: `${n} &times; 11`, steps };
  }

  /* 3. Ekadhikena Purvena: squares of numbers ending in 5 */
  function square5() {
    const t = rnd(1, 9), n = t * 10 + 5;
    const slips = {}; slips[t * t] = `Multiply by <b>one more</b> than ${t}, not by ${t} again.`;
    return { q: `${n}&sup2;`, steps: [
      { ask: `The digit before 5 is ${t}. What is one more than ${t}?`, ans: t + 1, line: `one more than ${t} is ${t + 1}`, hint: `Count one step up from ${t}.` },
      { ask: `${t} &times; ${t + 1} = ? This is the front part.`, ans: t * (t + 1), line: `${t} &times; ${t + 1} = ${t * (t + 1)}`, hint: `Add ${t + 1} together ${t} times.`, slips },
      { ask: '5 &times; 5 = ? This is the end part.', ans: 25, line: '5 &times; 5 = 25', hint: 'Five groups of five.' },
      { ask: `Join the two parts. ${n}&sup2; = ?`, ans: n * n, line: `${n}&sup2; = <b>${n * n}</b>`, hint: `Write ${t * (t + 1)} and then 25 after it.` }
    ] };
  }

  /* 4. Ekanyunena Purvena: multiply by 99 */
  function times99() {
    const n = rnd(12, 98), l = n - 1, r = 99 - l, pad = String(r).padStart(2, '0');
    return { q: `${n} &times; 99`, steps: [
      { ask: `What is one less than ${n}? This is the front part.`, ans: l, line: `one less than ${n} is ${l}`, hint: `Count one step down from ${n}.` },
      { ask: `Now take that from 99. 99 &minus; ${l} = ?`, ans: r, line: `99 &minus; ${l} = ${pad}`, hint: 'Take each digit from 9.' },
      { ask: `Join the two parts${r < 10 ? ' (write ' + r + ' as ' + pad + ')' : ''}. ${n} &times; 99 = ?`, ans: n * 99, line: `${n} &times; 99 = <b>${n * 99}</b>`, hint: `Write ${l} and then ${pad} after it.` }
    ] };
  }

  /* 5. Nikhilam: both numbers a little below 100 */
  function near100() {
    const a = rnd(91, 99), b = rnd(91, 99), x = 100 - a, y = 100 - b, left = a - y, right = x * y, pad = String(right).padStart(2, '0');
    const cross = {}; cross[a + y] = 'Take away here, do not add. The numbers are below 100.';
    return { q: `${a} &times; ${b}`, steps: [
      { ask: `How far is ${a} below 100?`, ans: x, line: `${a} is ${x} below 100`, hint: `100 &minus; ${a}` },
      { ask: `How far is ${b} below 100?`, ans: y, line: `${b} is ${y} below 100`, hint: `100 &minus; ${b}` },
      { ask: `Cross subtract for the front part. ${a} &minus; ${y} = ?`, ans: left, line: `${a} &minus; ${y} = ${left}`, hint: 'Take the other number\'s gap away.', slips: cross },
      { ask: `Multiply the two gaps for the end part. ${x} &times; ${y} = ?`, ans: right, line: `${x} &times; ${y} = ${pad}`, hint: `${y} groups of ${x}.` },
      { ask: `Join the two parts${right < 10 ? ' (write ' + right + ' as ' + pad + ')' : ''}. ${a} &times; ${b} = ?`, ans: a * b, line: `${a} &times; ${b} = <b>${a * b}</b>`, hint: `Write ${left} and then ${pad} after it.` }
    ] };
  }

  /* 6. Antyayor Dashake'pi: same tens, last digits add to 10 */
  function lastTen() {
    const t = rnd(2, 9), u = rnd(1, 9), a = t * 10 + u, b = t * 10 + 10 - u, right = u * (10 - u), pad = String(right).padStart(2, '0');
    const slips = {}; slips[t * t] = `Multiply ${t} by one more than itself.`;
    return { q: `${a} &times; ${b}`, steps: [
      { ask: `Look at the last digits. ${u} + ${10 - u} = ?`, ans: 10, line: `${u} + ${10 - u} = 10, and both start with ${t}`, hint: 'Add the two last digits.' },
      { ask: `Front part: ${t} &times; one more than ${t}. ${t} &times; ${t + 1} = ?`, ans: t * (t + 1), line: `${t} &times; ${t + 1} = ${t * (t + 1)}`, hint: `Add ${t + 1} together ${t} times.`, slips },
      { ask: `End part: ${u} &times; ${10 - u} = ?`, ans: right, line: `${u} &times; ${10 - u} = ${pad}`, hint: 'Multiply the two last digits.' },
      { ask: `Join them${right < 10 ? ' (write ' + right + ' as ' + pad + ')' : ''}. ${a} &times; ${b} = ?`, ans: a * b, line: `${a} &times; ${b} = <b>${a * b}</b>`, hint: `Write ${t * (t + 1)} and then ${pad} after it.` }
    ] };
  }

  /* 7. Urdhva Tiryagbhyam: vertically and crosswise */
  function crosswise() {
    const a = rnd(1, 4), b = rnd(2, 9), c = rnd(1, 4), d = rnd(2, 9), x = a * 10 + b, y = c * 10 + d;
    const r = b * d, c1 = Math.floor(r / 10), m = a * d + b * c, mt = m + c1, c2 = Math.floor(mt / 10), l = a * c + c2;
    const steps = [{ ask: `Down the right side: ${b} &times; ${d} = ?`, ans: r, line: `right: ${b} &times; ${d} = ${r} &rarr; write ${r % 10}${c1 ? ', carry ' + c1 : ''}`, hint: 'Multiply the two right-hand digits.' },
      { ask: `Crosswise: ${a} &times; ${d} + ${b} &times; ${c} = ?`, ans: m, line: `cross: ${a * d} + ${b * c} = ${m}`, hint: `First ${a} &times; ${d}, then ${b} &times; ${c}, then add.` }];
    if (c1) steps.push({ ask: `Add the carried ${c1}. ${m} + ${c1} = ?`, ans: mt, line: `${m} + ${c1} = ${mt} &rarr; write ${mt % 10}${c2 ? ', carry ' + c2 : ''}`, hint: 'Do not forget the carry.' });
    steps.push({ ask: `Down the left side: ${a} &times; ${c}${c2 ? ' + the carried ' + c2 : ''} = ?`, ans: l, line: `left: ${a * c}${c2 ? ' + ' + c2 + ' = ' + l : ''}`, hint: 'Multiply the two left-hand digits' + (c2 ? ' and add the carry.' : '.') });
    steps.push({ ask: `Read left, middle, right. ${x} &times; ${y} = ?`, ans: x * y, line: `${x} &times; ${y} = <b>${x * y}</b>`, hint: `Write ${l}, then ${mt % 10}, then ${r % 10}.` });
    return { q: `${x} &times; ${y}`, steps };
  }

  const L = (id, name, sutra, sub, make, idea, q, lines) => ({ id, name, sutra, sub, idea, example: { q, lines }, make: () => many(5, make) });
  const levels = [
    L('v-base', 'Take away from 100 and 1000', 'Nikhilam: all from 9, the last from 10', '100 &minus; 47, 1000 &minus; 286', fromBase,
      'No borrowing at all. Take every digit from 9, but take the last digit from 10.', '100 &minus; 47', ['9 &minus; 4 = 5', '10 &minus; 7 = 3', 'Answer: 53']),
    L('v-11', 'Multiply by 11', 'Add the neighbours', '36 &times; 11 in your head', eleven,
      'Keep the two digits at the ends and put their total in the middle.', '36 &times; 11', ['3 + 6 = 9', 'Put 9 between 3 and 6', 'Answer: 396']),
    L('v-sq5', 'Squares ending in 5', 'Ekadhikena Purvena: by one more than the one before', '35&sup2;, 75&sup2;', square5,
      'Multiply the front digit by one more than itself, then write 25 after it.', '35&sup2;', ['One more than 3 is 4', '3 &times; 4 = 12', 'Write 25 after it: 1225']),
    L('v-99', 'Multiply by 99', 'Ekanyunena Purvena: by one less than the one before', '47 &times; 99', times99,
      'The front part is one less than the number. The end part is what takes it up to 99.', '47 &times; 99', ['One less than 47 is 46', '99 &minus; 46 = 53', 'Answer: 4653']),
    L('v-near', 'Numbers close to 100', 'Nikhilam: from the base', '97 &times; 96', near100,
      'See how far each number is below 100. Take one gap away from the other number, then multiply the gaps.', '97 &times; 96', ['Gaps: 3 and 4', '97 &minus; 4 = 93', '3 &times; 4 = 12', 'Answer: 9312']),
    L('v-ten', 'Last digits make ten', 'Antyayor Dashake&rsquo;pi', '43 &times; 47', lastTen,
      'Use this when both numbers start the same and their last digits add to 10.', '43 &times; 47', ['4 &times; 5 = 20', '3 &times; 7 = 21', 'Answer: 2021']),
    L('v-cross', 'Vertically and crosswise', 'Urdhva Tiryagbhyam', 'Any two 2-digit numbers', crosswise,
      'Work from the right: straight down, then crosswise, then straight down on the left. Carry as you go.', '23 &times; 14', ['Right: 3 &times; 4 = 12, write 2, carry 1', 'Cross: 2 &times; 4 + 3 &times; 1 = 11, and 1 more = 12, write 2, carry 1', 'Left: 2 &times; 1 + 1 = 3', 'Answer: 322'])
  ];

  /* the temple tower: one storey for each solved sum, crown on the fifth */
  const tier = i => `<div class="tier" style="width:${190 - i * 25}px"></div>`;
  Mela.stalls[1] = {
    id: 'vedic', name: 'Vedic Maths', blurb: 'Old Indian sutras, one step at a time. Every sum adds to a temple tower.',
    lead: 'Pick any sutra. Watch the example, then solve five sums to build the whole tower.', levels,
    open(level, stall) {
      Mela.learn(stall, level, () => {
        let built = 0;
        Mela.steps(stall, level, {
          pause: 1900,
          top: '<div class="tower" id="tower" aria-hidden="true"></div>',
          draw(n) { built = n; const t = document.getElementById('tower'); t.insertAdjacentHTML('beforeend', '<div class="base"></div>' + (n ? '' : '<p class="hint">Solve this sum to lay the first storey</p>')); for (let i = 0; i < n; i++) t.insertAdjacentHTML('beforeend', tier(i)) },
          solved(n) {
            const t = document.getElementById('tower'); t.querySelector('.hint')?.remove(); t.insertAdjacentHTML('beforeend', tier(n)); Mela.tone(120, .25, 'sine', .25, .35);
            if (n === 4) setTimeout(() => { if (t.isConnected) { t.insertAdjacentHTML('beforeend', '<img class="crown" src="img/crown.webp" alt="">'); Mela.sndWin() } }, 450);
          }
        });
      });
    }
  };
})();
