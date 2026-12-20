/**
 * de-check-items-g5k.js — the check cards of the German Vorschule Mathe and Deutsch units (Stage G5, 2026-12-17; engine
 * and item forms: de-checks-g5.js). An adult reads every question aloud; the child circles a picture, a digit, or the tick
 * (stimmt) or the cross (stimmt nicht). Mathe is symbol-free. The words and pictures are the types' own banks
 * (data/literacy/vk-de-lit.js, vk-de-lit2.js; the drawings of math-de-c2-art.js and vk-de-lit2-art.js).
 */
'use strict';

module.exports = function ({ reg, maker, KIT }) {
  const VK = require('../../data/literacy/vk-de-lit.js');
  const V2 = require('../../data/literacy/vk-de-lit2.js');
  const A2 = require('./vk-de-lit2-art.js');
  const MA = require('./math-de-c2-art.js');
  const P = (o) => o.pic + '=' + o.w;                 // a bank picture as an option
  const Y = (q, yn, f) => (f ? { q, yn, f } : { q, yn });
  const pw = (w, pic) => pic + '=' + w;
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
  const q = (s) => KIT.p(KIT.esc(s), 'dec-q');
  const img = (p, px) => KIT.picImg(p, px);
  const optPic = (p, px, ok, w) => `<span class="dec-o"${ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${KIT.esc(w)}" style="padding:3px 5px;border-radius:12px">${img(p, px)}</span>`;
  const optNum = (n, ok) => `<span class="dec-o"${ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${n}" style="min-width:48px;font-size:24px">${n}</span>`;
  const scene = (inner, style = '') => `<div class="g5-scene" style="${style}">${inner}</div>`;
  const cardOf = (key, inner) => KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${inner}</div>`, `data-g5-item="${hash(key)}"`);
  /** three numbers in a row, ascending, the right one at any place the range allows (lo … hi) */
  function nums(rng, right, lo, hi) {
    const starts = [right - 2, right - 1, right].filter((s) => s >= lo && s + 2 <= hi);
    const s = rng.pick(starts);
    return `<div class="dec-opts">${[s, s + 1, s + 2].map((n) => optNum(n, n === right)).join('')}</div>`;
  }
  /** cards until n are made, each key once */
  function some(rng, n, make) {
    const out = [], seen = new Set();
    for (let g = 0; out.length < n && g < n * 40; g++) { const c = make(); if (c && !seen.has(c.key)) { seen.add(c.key); out.push(c.html); } }
    return out;
  }

  /* ============================================================ Mathe Vorschule */
  const ANIMALS = [['Ente', 'animals/duck'], ['Katze', 'pets/cat'], ['Hund', 'pets/dog'], ['Maus', 'forest creatures/mouse'], ['Schwein', 'farm animals/pig'],
    ['Igel', 'forest creatures/hedgehog'], ['Kuh', 'farm animals/cow'], ['Frosch', 'forest creatures/frog'], ['Schaf', 'farm animals/sheep'], ['Hase', 'forest creatures/rabbit'], ['Huhn', 'farm animals/chicken']];
  const box = (inner, w, h, style = '') => `<div style="position:relative;box-sizing:border-box;width:${w}px;height:${h}px;border:3px solid #A0673A;border-radius:6px;background:#F3E2C7;${style}">${inner}</div>`;
  // K-066 Oben, Mitte, unten: three animals on a shelf of three boards; the adult names a place
  maker('K-066', (rng) => some(rng, 12, () => {
    const three = rng.shuffle(ANIMALS.slice()).slice(0, 3), at = rng.int(0, 2), word = ['OBEN', 'in der MITTE', 'UNTEN'][at];
    const shelf = `<div style="display:flex;flex-direction:column;gap:2px;padding:4px 10px;border-left:4px solid #A0673A;border-right:4px solid #A0673A">${three.map(([w, p], i) => `<div style="border-bottom:4px solid #A0673A;padding:0 6px 2px">${optPic(p, 40, i === at, w)}</div>`).join('')}</div>`;
    return { key: three.map((x) => x[0]).join() + at, html: cardOf('K-066|' + three.map((x) => x[0]).join() + at, q(`Kreise das Tier ein, das ${word} im Regal sitzt.`) + scene(shelf)) };
  }));
  // K-067 Innen und außen: a box; one animal in it and two outside, or two in it and one outside
  maker('K-067', (rng) => some(rng, 12, () => {
    const three = rng.shuffle(ANIMALS.slice()).slice(0, 3), inside = rng.int(0, 1) === 0;   // inside: ONE animal is in the box
    const odd = rng.int(0, 2);
    const isIn = (i) => (inside ? i === odd : i !== odd);
    const ins = three.map((x, i) => [x, i]).filter(([, i]) => isIn(i)), outs = three.map((x, i) => [x, i]).filter(([, i]) => !isIn(i));
    const o = ([[w, p], i]) => optPic(p, 40, i === odd, w);
    const inner = `<div style="display:flex;align-items:center;gap:14px">${outs.slice(0, 1).map(o).join('')}${box(`<div style="display:flex;gap:6px;align-items:center;justify-content:center;height:100%">${ins.map(o).join('')}</div>`, ins.length === 1 ? 74 : 124, 66)}${outs.slice(1).map(o).join('')}</div>`;
    return { key: three.map((x) => x[0]).join() + odd + inside, html: cardOf('K-067|' + three.map((x) => x[0]).join() + odd + inside, q(inside ? 'Kreise das Tier ein, das IN der Kiste ist.' : 'Kreise das Tier ein, das AUSSERHALB der Kiste ist.') + scene(inner)) };
  }));
  // K-065 Links und rechts: an animal on each side of the box
  maker('K-065', (rng) => some(rng, 12, () => {
    const two = rng.shuffle(ANIMALS.slice()).slice(0, 2), right = rng.int(0, 1);
    const inner = `<div style="display:flex;align-items:flex-end;gap:12px">${optPic(two[0][1], 44, right === 0, two[0][0])}${box('', 70, 56)}${optPic(two[1][1], 44, right === 1, two[1][0])}</div>`;
    return { key: two.map((x) => x[0]).join() + right, html: cardOf('K-065|' + two.map((x) => x[0]).join() + right, q(right === 0 ? 'Kreise das Tier ein, das LINKS neben der Kiste sitzt.' : 'Kreise das Tier ein, das RECHTS neben der Kiste sitzt.') + scene(inner)) };
  }));
  // K-308 Countdown: the numbers backwards from 10, one is missing
  maker('K-308', (rng) => some(rng, 12, () => {
    const start = rng.int(4, 10), gapAt = rng.int(1, 3), four = [start, start - 1, start - 2, start - 3], right = four[gapAt];
    if (four[3] < 1) return null;
    const strip = four.map((n, i) => (i === gapAt ? '<span style="display:inline-block;width:40px;height:40px;border:2px dashed #146B5E;border-radius:8px"></span>' : `<span style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border:2px solid #8A8276;border-radius:8px;font-family:'Nunito',sans-serif;font-weight:800;font-size:22px">${n}</span>`)).join('');
    return { key: 's' + start + gapAt, html: cardOf('K-308|' + start + '|' + gapAt, q('Wir zählen rückwärts. Welche Zahl fehlt im leeren Kästchen?') + scene(`<div style="display:flex;gap:6px">${strip}</div>`) + nums(rng, right, 1, 10)) };
  }));
  // K-955 Zahlen-Detektive: where there are numbers; which number a thing shows
  const NUMK = [['house', 'Hausnummer'], ['bus', 'Bus mit Liniennummer'], ['calendar', 'Kalenderblatt'], ['price', 'Preisschild']];
  const NONUM = [['Apfel', 'fruits/apple'], ['Ball', 'toys/ball'], ['Katze', 'pets/cat'], ['Ente', 'animals/duck'], ['Banane', 'fruits/banana'], ['Teddy', 'toys/teddy_bear']];
  maker('K-955', (rng) => some(rng, 10, () => {
    if (rng.int(0, 1) === 0) {
      const [k, w] = rng.pick(NUMK), v = rng.int(2, 9), nn = rng.shuffle(NONUM.slice()).slice(0, 2), at = rng.int(0, 2);
      const items = nn.map(([nw, p]) => optPic(p, 54, false, nw)); items.splice(at, 0, `<span class="dec-o" data-lcs-correct="1" data-lcs-choice="${w}" style="padding:3px 5px;border-radius:12px">${MA.numberThing(k, v, 54)}</span>`);
      return { key: 'wo' + k + nn.map((x) => x[0]).join() + at, html: cardOf('K-955|wo|' + k + v + nn.map((x) => x[0]).join(), q('Wo siehst du eine Zahl? Kreise es ein.') + `<div class="dec-opts g5-pics">${items.join('')}</div>`) };
    }
    const [k] = rng.pick(NUMK.filter(([x]) => x !== 'calendar')), v = rng.int(2, 9);
    return { key: 'zahl' + k + v, html: cardOf('K-955|zahl|' + k + v, `<div style="display:flex;align-items:center;gap:14px"><div style="line-height:0">${MA.numberThing(k, v, 70)}</div><div style="display:flex;flex-direction:column;gap:8px">${q('Welche Zahl siehst du hier? Kreise sie ein.')}${nums(rng, v, 1, 10)}</div></div>`) };
  }));
  // K-952 Zusammen, wie viele? / K-953 Weiterzählen / K-954 Weg ist weg (picture stories, no signs)
  const THINGS = [['Ente', 'Enten', 'animals/duck'], ['Apfel', 'Äpfel', 'fruits/apple'], ['Ball', 'Bälle', 'toys/ball'], ['Auto', 'Autos', 'toys/car'], ['Erdbeere', 'Erdbeeren', 'fruits/strawberry'], ['Birne', 'Birnen', 'fruits/pear'], ['Frosch', 'Frösche', 'forest creatures/frog'], ['Biene', 'Bienen', 'insects and bugs/bee']];
  const row = (p, n, px) => `<div style="display:flex;gap:3px">${Array.from({ length: n }, () => img(p, px)).join('')}</div>`;
  const nm = (t, n) => n + ' ' + (n === 1 ? t[0] : t[1]);
  maker('K-952', (rng) => some(rng, 12, () => {
    const t = rng.pick(THINGS), tot = rng.int(4, 8), b = rng.int(1, 3), a = tot - b;
    if (a < 1 || a > 5) return null;
    const pic = `<div style="display:flex;align-items:center;gap:8px"><div style="padding:4px 6px;border:2px solid #E8D9B8;border-radius:10px;background:#FFF8EC">${row(t[2], a, 30)}</div><span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:15px;color:#146B5E">dazu:</span><div style="padding:4px 6px;border:2px dashed #146B5E;border-radius:10px">${row(t[2], b, 30)}</div></div>`;
    return { key: t[0] + a + '|' + b, html: cardOf('K-952|' + t[0] + a + '|' + b, q(`Im Kasten ${a === 1 ? 'ist' : 'sind'} ${nm(t, a)}. ${b === 1 ? 'Eins kommt' : b + ' kommen'} dazu. Wie viele sind es zusammen?`) + scene(pic) + nums(rng, tot, 1, 10)) };
  }));
  maker('K-953', (rng) => some(rng, 12, () => {
    const t = rng.pick(THINGS.filter((x) => !['Ente', 'Frosch', 'Biene'].includes(x[0]))), a = rng.int(3, 6), b = rng.int(1, 3);
    const pic = `<div style="display:flex;align-items:center;gap:10px"><div style="line-height:0">${MA.crate(a, 84, 70)}</div>${row(t[2], b, 32)}</div>`;
    return { key: t[0] + a + '|' + b, html: cardOf('K-953|' + t[0] + a + '|' + b, q(`In der Kiste sind ${nm(t, a)}. Daneben ${b === 1 ? 'ist noch' : 'sind noch'} ${nm(t, b)}. Zähle weiter: Wie viele sind es zusammen?`) + scene(pic) + nums(rng, a + b, 1, 10)) };
  }));
  const crossed = (p, px) => `<div style="position:relative;width:${px}px;height:${px}px;line-height:0">${img(p, px)}<svg width="${px}" height="${px}" style="position:absolute;left:0;top:0"><line x1="3" y1="3" x2="${px - 3}" y2="${px - 3}" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/><line x1="${px - 3}" y1="3" x2="3" y2="${px - 3}" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/></svg></div>`;
  maker('K-954', (rng) => some(rng, 12, () => {
    const t = rng.pick(THINGS), a = rng.int(4, 8), k = rng.int(1, 3), r = a - k;
    if (r < 1) return null;
    const gone = new Set(rng.shuffle(Array.from({ length: a }, (_, j) => j)).slice(0, k));
    const pic = `<div style="display:flex;gap:3px">${Array.from({ length: a }, (_, j) => (gone.has(j) ? crossed(t[2], 30) : img(t[2], 30))).join('')}</div>`;
    return { key: t[0] + a + '|' + k, html: cardOf('K-954|' + t[0] + a + '|' + k, q(`Da ${a === 1 ? 'ist' : 'sind'} ${nm(t, a)}. Was durchgestrichen ist, ist weg. Wie viele sind noch da?`) + scene(pic) + nums(rng, r, 1, 10)) };
  }));

  /* ============================================================ Deutsch Vorschule */
  // K-903 Geräusche: the adult makes the noise; two other sources of OTHER noise groups (or a thing that makes none)
  reg('K-903', VK.NOISE.map((n) => {
    const others = VK.NOISE.filter((x) => x.g !== n.g);
    const k = VK.NOISE.indexOf(n);
    return { q: `Hör gut zu: ${n.laut} Wer oder was macht dieses Geräusch?`, pics: [P(n), P(others[(k * 7 + 3) % others.length]), P(VK.QUIET[k % VK.QUIET.length])] };
  }));
  // K-914 Gleich oder anders? (the adult says the two words; a word pair that differs only in one sound, or the same word twice)
  reg('K-914', [...VK.DIFF[2].map(([a, b]) => ({ q: `Hör gut zu: „${a}“ – „${b}“. Sind die beiden Wörter gleich?`, yn: false })),
    ...VK.SAME[2].map((a) => ({ q: `Hör gut zu: „${a}“ – „${a}“. Sind die beiden Wörter gleich?`, yn: true }))]);
  // K-232 Reimpaare finden: what rhymes with the word (the other pictures rhyme with none of the families)
  const RH = []; VK.RHYME.forEach((fam, i) => fam.forEach((w) => { const mate = fam.find((x) => x !== w && VK.RP[x]); if (VK.RP[w] && mate) RH.push([w, mate, i]); }));
  reg('K-232', RH.map(([w, mate], i) => ({ q: `Was reimt sich auf „${w}“?`, f: VK.RP[w] + '=' + w, pics: [pw(mate, VK.RP[mate]), pw(VK.NORHYME[i % VK.NORHYME.length], VK.RP[VK.NORHYME[i % VK.NORHYME.length]]), pw(VK.NORHYME[(i + 3) % VK.NORHYME.length], VK.RP[VK.NORHYME[(i + 3) % VK.NORHYME.length]])] })));
  // K-910 Kinderreime: the adult says the rhyme and stops before its last word
  const KR = [];
  for (const p of VK.POEMS) for (let li = 1; li < p.lines.length; li += 2) {
    const last = p.lines[li].replace(/[.,!?]+$/, '').split(' ').pop(), stem = p.lines[li].slice(0, p.lines[li].lastIndexOf(last)).trim();
    if (!VK.RP[last]) continue;
    const j = KR.length;
    KR.push({ q: `Hör gut zu: „${p.lines[li - 1]} ${stem} …“ Welches Reimwort fehlt am Ende?`, pics: [pw(last, VK.RP[last]), pw(VK.NORHYME[j % VK.NORHYME.length], VK.RP[VK.NORHYME[j % VK.NORHYME.length]]), pw(VK.NORHYME[(j + 5) % VK.NORHYME.length], VK.RP[VK.NORHYME[(j + 5) % VK.NORHYME.length]])] });
  }
  reg('K-910', KR);
  // K-909 Teekesselchen: one word, two pictures
  // (one card per word: the two cards of a word would show the same pair of pictures)
  reg('K-909', VK.TEEKESSEL.flatMap((t, i) => [
    { q: `Dieses Bild heißt „${t.w}“. Welches andere Bild heißt auch „${t.w}“?`, f: t.a + '=' + t.w, pics: [t.b + '=' + t.w, P(VK.TK_ODD[i % 5]), P(VK.TK_ODD[(i + 2) % 5])] },
    { q: `Dieses Bild heißt „${t.w}“. Welches andere Bild heißt auch „${t.w}“?`, f: t.b + '=' + t.w, pics: [t.a + '=' + t.w, P(VK.TK_ODD[(i + 1) % 5]), P(VK.TK_ODD[(i + 3) % 5])] },
  ].filter((_, k) => k === i % 2)));
  // K-913 Im Bildwörterbuch: on which letter page (letter and its Anlautbild) the word stands
  const LET = Object.keys(VK.ABC);
  const letterOpt = (l) => ({ html: () => `<div style="display:flex;align-items:center;gap:4px"><span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:26px">${l}</span>${KIT.picImg(VK.ABC[l].pic, 34)}</div>`, w: l });
  reg('K-913', VK.LOOKUP.map((x, i) => { const others = LET.filter((l) => l !== x.l); return { q: `Auf welcher Buchstabenseite findest du das Bild? Hör auf den ersten Laut.`, f: P(x), pics: [letterOpt(x.l), letterOpt(others[(i * 5) % others.length]), letterOpt(others[(i * 5 + 7) % others.length])] }; }));
  // K-911 Wie viele Wörter hat der Satz? (one box a word; options: rows of boxes)
  const boxes = (n) => ({ html: `<div style="display:flex;gap:3px">${Array.from({ length: n }, () => '<span style="display:inline-block;width:16px;height:16px;border:2px solid #3A3530;border-radius:3px;background:#FFFFFF"></span>').join('')}</div>`, w: n + ' Kästchen' });
  reg('K-911', [...VK.SENT[1], ...VK.SENT[2]].map(([s, pic]) => {
    const n = s.split(' ').length, alt = n === 2 ? [3, 4] : n === 3 ? [2, 4] : n === 4 ? [3, 5] : [3, 4];
    return { q: `Hör gut zu: „${s}“ Wie viele Wörter hat der Satz? Kreise so viele Kästchen ein.`, f: pic, pics: [boxes(n), boxes(alt[0]), boxes(alt[1])] };
  }));
  // K-904 Lange Wörter, kurze Wörter: the longest word (more syllables), never the biggest thing
  const LONG = VK.LEN.filter((x) => x.syl >= 3 && x.size === 1), SHORTBIG = VK.LEN.filter((x) => x.syl === 1 && x.size === 3);
  reg('K-904', LONG.map((x, i) => ({ q: 'Sprich die Wörter und klatsche die Silben. Welches Wort ist am längsten?', pics: [P(x), P(SHORTBIG[i % SHORTBIG.length]), P(SHORTBIG[(i + 3) % SHORTBIG.length])] })));
  // K-915 Zwei Wörter, ein neues Wort
  reg('K-915', VK.COMPOUND.map((c) => ({ q: `Hör gut zu: „${c.a}“ und „${c.b}“ werden ein Wort. Welches Bild zeigt das neue Wort?`, pics: [pw(c.w, c.pic), pw(c.a, c.ap), pw(c.b, c.bp)] })));
  // K-912 Silbenspiele: syllables put together; a word with its first part left out
  reg('K-912', [...VK.SYL.map((x, i) => { const o = VK.SYL.filter((y) => y.w !== x.w); return { q: `Hör gut zu: „${x.s.split('-').join(' – ')}“. Welches Wort ist das?`, pics: [P(x), P(o[(i * 3) % o.length]), P(o[(i * 3 + 11) % o.length])] }; }),
    ...VK.DROP.map((d, i) => ({ q: `Sag „${d.whole}“, aber lass „${d.first}“ weg. Was bleibt übrig?`, pics: [pw(d.w, d.pic), ...(d.firstPic ? [pw(d.first, d.firstPic)] : []), P(VK.SYL[(i * 4) % VK.SYL.length]), ...(d.firstPic ? [] : [P(VK.SYL[(i * 4 + 9) % VK.SYL.length])])] }))]);
  // K-908 Robotersprache: M … aus — a picture whose rest is the same, and one whose first sound is the same, stand beside it
  reg('K-908', VK.ROBOT.map((r) => {
    const sameRest = VK.ROBOT.find((x) => x.rest === r.rest && x.w !== r.w), sameOn = VK.ROBOT.find((x) => x.on === r.on && x.w !== r.w && x !== sameRest);
    const others = VK.ROBOT.filter((x) => x.w !== r.w && x.on !== r.on && x.rest !== r.rest);
    const w1 = sameRest || others[0], w2 = sameOn || others[3];
    return { q: `Hör gut zu, der Roboter spricht: „${r.on} … ${r.rest}“. Welches Bild meint er?`, pics: [P(r), P(w1), P(w2)] };
  }));
  // K-916 Laute legen: the sounds one by one
  reg('K-916', VK.SOUNDS.map((x, i) => { const same = VK.SOUNDS.filter((y) => y.w !== x.w && y.s.length === x.s.length), o = same.length >= 3 ? same : VK.SOUNDS.filter((y) => y.w !== x.w && y.s.length >= 3); return { q: `Hör gut zu: „${x.s.join(' – ')}“. Welches Wort ist das?`, pics: [P(x), P(o[i % o.length]), P(o[(i + 2) % o.length])] }; }));
  // K-917 Von links nach rechts: where reading starts, goes on, ends (three dots on a sentence of two lines)
  maker('K-917', (rng) => some(rng, 12, () => {
    const [l1, l2, pic] = rng.pick(VK.LINES2), ask = rng.int(0, 2);
    const dot = (k) => `<span class="dec-o"${k === ask ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${['Anfang Zeile 1', 'Ende Zeile 1', 'Anfang Zeile 2'][k]}" style="min-width:26px;min-height:26px;padding:0;border-radius:50%;background:${['#F4D35E', '#8EC5E8', '#F2A2B5'][k]}"></span>`;
    const ln = (t, a, b) => `<div style="display:flex;align-items:center;gap:6px">${a}<span style="font-family:'Nunito',sans-serif;font-weight:700;font-size:20px">${KIT.esc(t)}</span>${b}</div>`;
    const text = `<div style="display:flex;align-items:center;gap:12px">${img(pic, 46)}<div style="display:flex;flex-direction:column;gap:4px">${ln(l1, dot(0), dot(1))}${ln(l2, dot(2), '')}</div></div>`;
    const Q = ['Hier fängst du an zu lesen. Kreise den Punkt ein.', 'Hier ist die erste Zeile zu Ende. Kreise den Punkt ein.', 'Hier liest du nach der ersten Zeile weiter. Kreise den Punkt ein.'][ask];
    return { key: l1 + ask, html: cardOf('K-917|' + l1 + '|' + ask, q('Hör gut zu: „' + l1 + ' ' + l2 + '“ ' + Q) + scene(text)) };
  }));
  // K-921 Mein Name: the same letter
  const CAP = ['A', 'B', 'D', 'E', 'F', 'H', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'W'];
  const NEAR = { E: 'F', F: 'E', B: 'D', D: 'B', P: 'R', R: 'P', M: 'N', N: 'M', O: 'U', U: 'O', K: 'H', H: 'K' };
  const letter = (l) => ({ html: `<span style="font-family:'Nunito',sans-serif;font-weight:800;font-size:34px;line-height:1">${l}</span>`, w: l });
  reg('K-921', CAP.map((l, i) => { const far = CAP.filter((x) => x !== l && x !== NEAR[l]); return { q: `Schau den Buchstaben im Kasten an. Kreise den gleichen Buchstaben ein.`, s: l, pics: [letter(l), letter(NEAR[l] || far[(i * 3) % far.length]), letter(far[(i * 3 + 5) % far.length])] }; }));
  // K-922 Begrüßen, fragen, erzählen: does what the child says fit the situation?
  // (one card per situation, the right and the wrong greeting in turn: two cards of one situation would tell each other)
  reg('K-922', V2.GREET.flatMap((g, i) => [
    { q: `${g.sit} Du sagst: „${g.right}“ Passt das?`, yn: true, ...(g.pic ? { f: g.pic } : {}) },
    { q: `${g.sit} Du sagst: „${g.wrong[0]}“ Passt das?`, yn: false, ...(g.pic ? { f: g.pic } : {}) },
  ].filter((_, k) => k === i % 2)));
  // K-923 Gesprächsregeln: is the rule kept? which sign shows the rule?
  reg('K-923', [...V2.SCENES.map((s) => ({ q: `Hör gut zu: ${s.say} Hält sich das Kind an unsere Gesprächsregeln?`, yn: s.keep })),
    ...V2.RULES.map((r) => ({ q: `Welches Zeichen gehört zu der Regel: „${r.rule}“?`, pics: [pw(r.id === 'ohr' ? 'Ohr' : r.id === 'hand' ? 'Hand' : 'Auge', r.sign), ...V2.RULES.filter((x) => x !== r).map((x) => pw(x.id === 'ohr' ? 'Ohr' : x.id === 'hand' ? 'Hand' : 'Auge', x.sign))] }))]);
  // K-924 Zuhören mit dem ganzen Körper: which part of the body the rule is about (the sentence does not name it)
  reg('K-924', V2.BODY.flatMap((b, i) => b.hard.map((s, j) => { const o = V2.BODY.filter((x) => x !== b); return { q: `Hör gut zu: „${s}“ Welcher Körperteil hilft dir dabei?`, pics: [pw(b.w, b.pic), pw(o[(i + j) % 4].w, o[(i + j) % 4].pic), pw(o[(i + j + 2) % 4].w, o[(i + j + 2) % 4].pic)] }; })).concat([
    Y('Ein Kind erzählt. Du spielst dabei mit dem Spielzeug in deiner Hand. Hörst du gut zu?', false),
    Y('Ein Kind erzählt. Du nickst, wenn du etwas verstanden hast. Hörst du gut zu?', true),
    Y('Ein Kind erzählt. Du hältst dir die Ohren zu. Hörst du gut zu?', false),
    Y('Du hast etwas nicht verstanden. Du fragst nach, wenn das Kind fertig ist. Hörst du gut zu?', true),
    Y('Ein Kind erzählt. Du sitzt still auf deinem Platz. Hörst du gut zu?', true),
  ]));
  // K-926 Ein neues Wort aus dem Bilderbuch: the clue of the sentence tells the word (never two of one group)
  reg('K-926', V2.NEWWORD.map((n, i) => { const o = V2.NEWWORD.filter((x) => x.g !== n.g); return { q: `Hör gut zu: „${n.s}“ Welches Bild zeigt das Wort „${n.w}“?`, pics: [P(n), P(o[(i * 5) % o.length]), P(o[(i * 5 + 8) % o.length])] }; }));
  // K-925 Ein Buch von vorn bis hinten: the views of a book
  const VIEW = { vorn: 'Titelbild', hinten: 'Rückseite', ruecken: 'Buchrücken', seiten: 'Seiten' };
  const view = (k) => ({ html: (px) => A2.bookView(k, px, px), w: VIEW[k] });
  reg('K-925', V2.BOOKPARTS.flatMap((b, i) => { const o = V2.BOOKPARTS.filter((x) => x !== b).map((x) => x.id); return [
    { q: b.ask, pics: [view(b.id), view(o[i % 3]), view(o[(i + 1) % 3])], px: 70 },
    { q: b.ask2, pics: [view(b.id), view(o[(i + 2) % 3]), view(o[(i + 1) % 3])], px: 70 },
  ]; }));
  // K-928 Rätsel: every clue fits the answer; each other picture breaks a clue
  reg('K-928', V2.RIDDLE.flatMap((r) => [
    { q: `Hör gut zu: ${r.clues.join(' ')} Was ist das?`, pics: [P(r), pw(r.near[0][0], r.near[0][1]), pw(r.near[1][0], r.near[1][1])] },
  ]));
  // K-929 Nachfragen: does the question keep to what the child told?
  reg('K-929', V2.TALK.flatMap((t, i) => [
    { q: `Ein Kind erzählt: „${t.says}“ Ein anderes Kind fragt: „${t.fit}“ Passt die Frage zu dem, was das Kind erzählt?`, yn: true, f: t.pic },
    { q: `Ein Kind erzählt: „${t.says}“ Ein anderes Kind fragt: „${t.off[0]}“ Passt die Frage zu dem, was das Kind erzählt?`, yn: false, f: t.pic },
  ].filter((_, k) => k === i % 2)));
  // K-931 Ich fühle mich …, weil …: the feeling that fits (the others never fit)
  reg('K-931', V2.WEIL.map((w) => ({ q: `Hör gut zu: „Ich fühle mich so, ${w.weil}.“ Wie fühlt sich das Kind?`, pics: [P(V2.FEEL[w.f]), P(V2.FEEL[w.non[0]]), P(V2.FEEL[w.non[1]])] })));
  // K-932 Wer kann mir helfen? who helps (never a helper the child could defend); how to ask
  const HN = Object.keys(V2.HELPER);
  const hp = (k) => V2.HELPER[k].pic + '=' + V2.HELPER[k].w;
  reg('K-932', [...V2.HELP.map((h, i) => { const o = HN.filter((k) => k !== h.h && !h.not.includes(k) && !(h.h === 'erzieherin' && ['arzt', 'feuerwehr', 'polizei'].includes(k))); return { q: `${h.sit} ${h.q || 'Wer hilft dir?'}`, pics: [hp(h.h), hp(o[(i * 3) % o.length]), hp(o[(i * 3 + 2) % o.length])] }; }),
    ...V2.ASK.polite.map((s) => ({ q: `Ein Kind braucht Hilfe und sagt: „${s}“ Fragt das Kind freundlich?`, yn: true })),
    ...V2.ASK.rude.map((s) => ({ q: `Ein Kind braucht Hilfe und sagt: „${s}“ Fragt das Kind freundlich?`, yn: false }))]);
  // K-935 Gehen, schleichen, hüpfen: who moves so (never an animal that moves so too)
  const MV = (k) => V2.MOVERS[k] + '=' + V2.MOVER_W[k];
  reg('K-935', V2.VERBS.map((v, i) => { const o = Object.keys(V2.MOVERS).filter((k) => k !== v.who && !v.also.includes(k)); return { q: v.say, pics: [MV(v.who), MV(o[(i * 3) % o.length]), MV(o[(i * 3 + 4) % o.length])] }; }));
  // K-936 Leise und laute Dinge, weich und hart
  const S = V2.SORT, sp = ([w, p]) => p + '=' + w, noArt = (l) => l.filter(([, p]) => !p.startsWith('art:'));
  reg('K-936', [
    ...noArt(S.laut).map((x, i) => ({ q: 'Was ist laut?', pics: [sp(x), sp(noArt(S.leise)[i % 5]), sp(noArt(S.leise)[(i + 2) % 5])] })),
    ...noArt(S.leise).map((x, i) => ({ q: 'Was ist leise?', pics: [sp(x), sp(S.laut[i % 7]), sp(S.laut[(i + 3) % 7])] })),
    ...S.weich.map((x, i) => ({ q: 'Was ist weich?', pics: [sp(x), sp(S.hart[i % 5]), sp(S.hart[(i + 2) % 5])] })),
    ...S.hart.map((x, i) => ({ q: 'Was ist hart?', pics: [sp(x), sp(S.weich.filter((y) => y[0] !== 'Feder')[i % 4]), sp(S.weich.filter((y) => y[0] !== 'Feder')[(i + 1) % 4])] })),
  ]);
  // K-939 Märchen: the thing that belongs to that tale alone
  reg('K-939', V2.TALES.map((t, i) => { const o = V2.TALES.filter((x) => x !== t && !(t.with || []).includes(x.id) && !(x.with || []).includes(t.id)); return { q: `Hör gut zu: ${t.read}`, pics: [P(t), P(o[(i * 2) % o.length]), P(o[(i * 2 + 3) % o.length])] }; }));
  // K-940 Was passiert wohl?
  reg('K-940', V2.PREDICT.map((p) => ({ q: `Hör gut zu: ${p.read}`, pics: [pw(p.right[0], p.right[1]), pw(p.wrong[0][0], p.wrong[0][1]), pw(p.wrong[1][0], p.wrong[1][1])] })));
  // K-942 Problem und Lösung: what solves the problem (the thing the problem is about is a wrong option)
  reg('K-942', V2.PROBLEM.map((p) => ({ q: `Hör gut zu: ${p.read} Womit wird das Problem gelöst?`, pics: [pw(p.solve[0], p.solve[1]), pw(p.other[0][0], p.other[0][1]), pw(p.other[1][0], p.other[1][1])] })));
  // K-944 Die Bremer Stadtmusikanten: who says it; who climbs on whom
  const PL = V2.PLAYERS, pp = (x) => x.pic + '=' + x.w;
  reg('K-944', [...PL.flatMap((x, i) => x.lines.map((l, j) => { const o = PL.filter((y) => y !== x); return { q: `Hör gut zu. Wer sagt im Puppenspiel: „${l}“`, pics: [pp(x), pp(o[(i + j) % 3]), pp(o[(i + j + 1) % 3])] }; })),
    ...V2.NOT_PLAYERS.map(([w, p], i) => ({ q: 'Welches Tier spielt bei den Bremer Stadtmusikanten mit?', pics: [pp(PL[i % 4]), pw(w, p), pw(V2.NOT_PLAYERS[(i + 2) % 6][0], V2.NOT_PLAYERS[(i + 2) % 6][1])] }))]);
  // K-945 Was erfahren wir aus dem Sachbilderbuch? (the answer stands in the text read aloud)
  reg('K-945', V2.FACTS.flatMap((f) => f.qs.map((x) => ({ q: `Hör gut zu: ${f.text} ${x.q}`, pics: [pw(x.right[0], x.right[1]), pw(x.wrong[0][0], x.wrong[0][1]), pw(x.wrong[1][0], x.wrong[1][1])] }))));
  // K-947 Eine Bildanleitung: the first step, the last step
  const HT = V2.HOWTO.filter((h) => h.steps.length >= 3 && h.steps.every(([, p]) => !p.startsWith('art:')) && !['kaesebrot', 'pfannkuchen4'].includes(h.id));
  const st = ([s, p]) => p + '=' + s;
  reg('K-947', HT.flatMap((h) => [
    { q: `Wir machen ${h.w}. Was machst du zuerst?`, pics: [st(h.steps[0]), st(h.steps[h.steps.length - 1]), st(h.steps[h.steps.length - 2])] },
    { q: `Wir machen ${h.w}. Was machst du zum Schluss?`, pics: [st(h.steps[h.steps.length - 1]), st(h.steps[0]), st(h.steps[1])] },
  ]));
  // K-948 Bilderbuch, Bildschirm, Hörbuch
  const MED = { buch: 'classroom/book=Bilderbuch', film: 'around the house/television=Film', hoer: { html: (px) => A2.headphones(px), w: 'Hörbuch' } };
  reg('K-948', V2.MEDIA_SAYS.map((m) => ({ q: `Hör gut zu: „${m.s}“ Was ist das?`, pics: [MED[m.m], ...Object.keys(MED).filter((k) => k !== m.m).map((k) => MED[k])] })));
  // K-949 Was will das Plakat? (a poster wants you to do something; a story tells)
  reg('K-949', [...V2.WANTS.map((w) => ({ q: `Hör gut zu: „${w.s}“ Will der Text, dass du etwas tust?`, yn: w.k === 'plakat' })),
    ...V2.POSTERS.map((p, i) => { const o = V2.POSTERS.filter((x) => x !== p); return { q: `Auf dem Plakat steht: „${p.title}“ Was kannst du dort machen?`, pics: [pw(p.do[0], p.do[1]), pw(o[(i * 2) % 7].do[0], o[(i * 2) % 7].do[1]), pw(o[(i * 2 + 3) % 7].do[0], o[(i * 2 + 3) % 7].do[1])] }; })]);
  // K-951 Ich suche mir ein Buch aus: the book that fits the wish
  reg('K-951', V2.BOOKS.map((b, i) => { const o = V2.BOOKS.filter((x) => x !== b); return { q: `${b.wish} Welches Buch passt?`, pics: [pw(b.title, b.pic), pw(o[(i * 2) % 8].title, o[(i * 2) % 8].pic), pw(o[(i * 2 + 5) % 8].title, o[(i * 2 + 5) % 8].pic)] }; }));
  /* ---- dek-stift-und-schwung, dek-kreise-schleifen-formen: the line and shape forms, named by the adult; the child
     circles the picture (every drawing starts at a green dot) */
  const LW = 104, LH = 56, INKC = '#3A3530';
  const svgL = (inner, w = LW, h = LH) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const pathL = (d, c = INKC) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#2E9E5B"/>`;
  const head = (x, y, ang) => { const a = (ang * Math.PI) / 180, p = (d, s) => [x - 12 * Math.cos(a + s), y - 12 * Math.sin(a + s)].map((v) => v.toFixed(1)).join(','); return `<polygon points="${x},${y} ${p(0, 0.45)} ${p(0, -0.45)}" fill="${INKC}"/>`; };
  const L = {
    runter: { w: 'gerader Strich nach unten', d: 'M52 6 L52 50', s: [52, 6], h: [52, 50, 90] },
    quer: { w: 'gerader Strich nach rechts', d: 'M10 28 L94 28', s: [10, 28], h: [94, 28, 0] },
    schraeg: { w: 'schräger Strich', d: 'M20 6 L84 50', s: [20, 6], h: [84, 50, 34.5] },
    schraeg2: { w: 'schräger Strich nach links', d: 'M84 6 L20 50', s: [84, 6], h: [20, 50, 145.5] },
    zickzack: { w: 'Zickzacklinie', d: 'M6 44 L22 12 L38 44 L54 12 L70 44 L86 12 L98 34', s: [6, 44] },
    welle: { w: 'Wellenlinie', d: 'M6 28 Q19 6 32 28 T58 28 T84 28 T100 22', s: [6, 28] },
    girlande: { w: 'Girlande', d: 'M6 14 Q19 50 32 14 Q45 50 58 14 Q71 50 84 14 Q91 34 98 14', s: [6, 14] },
    bruecke: { w: 'Bögen wie Brücken', d: 'M6 46 Q19 6 32 46 Q45 6 58 46 Q71 6 84 46 Q91 26 98 46', s: [6, 46] },
    schleife: { w: 'Schleifenlinie', d: 'M6 40 C26 40 30 8 20 8 C10 8 14 40 36 40 C56 40 60 8 50 8 C40 8 44 40 66 40 C86 40 90 8 80 8 C70 8 74 40 98 40', s: [6, 40] },
    kringel: { w: 'Kringel', d: 'M8 28 a10 10 0 1 1 20 0 a10 10 0 1 1 -20 0 M36 28 a10 10 0 1 1 20 0 a10 10 0 1 1 -20 0 M64 28 a10 10 0 1 1 20 0 a10 10 0 1 1 -20 0', s: [8, 28] },
    spirale: { w: 'Spirale', d: 'M52 28 m0 0 a3 3 0 1 1 6 0 a7 7 0 1 1 -14 0 a11 11 0 1 1 22 0 a15 15 0 1 1 -30 0 a19 19 0 1 1 38 0', s: [52, 28] },
    kreis: { w: 'Kreis', d: 'M30 28 a22 22 0 1 1 44 0 a22 22 0 1 1 -44 0', s: [30, 28] },
  };
  const lineOpt = (k, ok) => ({ html: () => svgL(pathL(L[k].d) + (L[k].h ? head(...L[k].h) : '') + dot(...L[k].s)), w: L[k].w, ok });
  const pickOpt = (o) => `<span class="dec-o"${o.ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${KIT.esc(o.w)}" style="padding:4px 6px;border-radius:12px">${o.html()}</span>`;
  /** a card: the adult's question and three drawn options (in the rng's order) */
  const drawCard = (rng, type, q, right, wrongs) => {
    const opts = rng.shuffle([right].concat(wrongs));
    return { key: q + opts.map((o) => o.w).join(), html: cardOf(type + '|' + q + '|' + [right.id || right.w].concat(wrongs.map((o) => o.id || o.w).sort()).join(), KIT.p(KIT.esc(q), 'dec-q') + `<div class="dec-opts g5-pics">${opts.map(pickOpt).join('')}</div>`) };
  };
  // (each card names the child who drew: the cutter tells two cards apart by their question, and form B asks another one)
  const KIDS = [['Mia', 'sie'], ['Ben', 'er'], ['Lea', 'sie'], ['Tom', 'er'], ['Emma', 'sie'], ['Paul', 'er'], ['Lina', 'sie'], ['Finn', 'er'], ['Ida', 'sie'], ['Noah', 'er'], ['Mila', 'sie'], ['Leo', 'er'], ['Hanna', 'sie'], ['Elias', 'er'], ['Clara', 'sie'], ['Jonas', 'er'], ['Frieda', 'sie'], ['Anton', 'er']];
  const kid = (i) => KIDS[i % KIDS.length];
  const combos = (pool, n) => { const out = []; const rec = (s, a) => { if (a.length === n) { out.push(a); return; } for (let i = s; i < pool.length; i++) rec(i + 1, a.concat(pool[i])); }; rec(0, []); return out; };
  const lineMaker = (type, plan) => maker(type, (rng) => {
    const all = [];
    for (const [target, q, pool] of plan) for (const w of combos(pool, 2)) { const [n, p] = kid(all.length); all.push(() => drawCard(rng, type, q(n, p), lineOpt(target, true), w.map((k) => lineOpt(k, false)))); }
    return rng.shuffle(all).slice(0, 14).map((f) => f().html);
  });
  lineMaker('K-387', [
    ['runter', (n, p) => `${n} fängt am grünen Punkt an und zieht den Strich von oben nach unten. Welchen Strich hat ${p} gemalt?`, ['quer', 'schraeg', 'schraeg2']],
    ['quer', (n, p) => `${n} fängt am grünen Punkt an und zieht den Strich von links nach rechts. Welchen Strich hat ${p} gemalt?`, ['runter', 'schraeg', 'schraeg2']],
    ['schraeg', (n, p) => `${n} fängt am grünen Punkt an und zieht den Strich schräg nach rechts unten. Welchen Strich hat ${p} gemalt?`, ['runter', 'quer', 'schraeg2']],
  ]);
  // K-385 straight strokes: which picture is drawn only with straight strokes
  const SHAPE = {
    zaun: { w: 'Zaun aus geraden Strichen', g: 'M14 48 L14 10 M34 48 L34 10 M54 48 L54 10 M74 48 L74 10 M94 48 L94 10 M8 22 L100 22 M8 38 L100 38' },
    leiter: { w: 'Leiter', g: 'M34 52 L34 4 M70 52 L70 4 M34 14 L70 14 M34 28 L70 28 M34 42 L70 42' },
    dach: { w: 'Haus mit Dach', g: 'M24 52 L24 26 L52 6 L80 26 L80 52 Z M44 52 L44 36 L60 36 L60 52' },
    stern: { w: 'Stern aus Strichen', g: 'M52 4 L52 52 M28 28 L76 28 M34 10 L70 46 M70 10 L34 46' },
    schnecke: { w: 'Schneckenhaus', g: L.spirale.d },
    sonne: { w: 'Sonne', g: 'M38 28 a14 14 0 1 1 28 0 a14 14 0 1 1 -28 0' },
    welle: { w: 'Wellenlinie', g: L.welle.d },
    ball: { w: 'Ball', g: 'M30 28 a22 22 0 1 1 44 0 a22 22 0 1 1 -44 0 M34 18 Q52 30 70 18 M34 38 Q52 26 70 38' },
  };
  const shapeOpt = (k, ok) => ({ html: () => svgL(pathL(SHAPE[k].g)), w: SHAPE[k].w, ok });
  maker('K-385', (rng) => {
    const all = [];
    for (const t of ['zaun', 'leiter', 'dach', 'stern']) for (const w of combos(['schnecke', 'sonne', 'welle', 'ball'], 2)) { const [n, p] = kid(all.length); all.push(() => drawCard(rng, 'K-385', `${n} hat ein Bild nur aus geraden Strichen gemalt. Welches Bild hat ${p} gemalt?`, shapeOpt(t, true), w.map((k) => shapeOpt(k, false)))); }
    return rng.shuffle(all).slice(0, 14).map((f) => f().html);
  });
  lineMaker('K-244', [
    ['zickzack', (n, p) => `${n} malt eine Zickzacklinie mit spitzen Zacken. Welche Linie hat ${p} gemalt?`, ['welle', 'girlande', 'bruecke', 'kringel']],
    ['zickzack', (n, p) => `${n} malt eine Linie, die immer hoch und runter geht, mit Spitzen wie Berge. Welche Linie hat ${p} gemalt?`, ['welle', 'girlande', 'bruecke', 'schleife']],
  ]);
  lineMaker('K-245', [
    ['welle', (n, p) => `${n} malt Wellen wie im Wasser. Welche Linie hat ${p} gemalt?`, ['zickzack', 'quer', 'kringel']],
    ['girlande', (n, p) => `${n} malt Bögen, die unten rund sind, wie eine Girlande. Welche Linie hat ${p} gemalt?`, ['zickzack', 'bruecke', 'quer']],
    ['bruecke', (n, p) => `${n} malt Bögen, die oben rund sind, wie Brücken. Welche Linie hat ${p} gemalt?`, ['zickzack', 'girlande', 'quer']],
  ]);
  lineMaker('K-421', [
    ['kringel', (n, p) => `${n} malt Kringel, kleine Kreise hintereinander. Welche Linie hat ${p} gemalt?`, ['zickzack', 'welle', 'quer', 'girlande']],
    ['kreis', (n, p) => `${n} malt einen großen Kreis, immer rundherum. Welches Bild hat ${p} gemalt?`, ['zickzack', 'quer', 'welle']],
  ]);
  lineMaker('K-246', [
    ['spirale', (n, p) => `${n} malt eine Spirale wie ein Schneckenhaus. Welches Bild hat ${p} gemalt?`, ['kreis', 'zickzack', 'welle', 'kringel']],
    ['schleife', (n, p) => `${n} malt eine Linie mit Schleifen. Welche Linie hat ${p} gemalt?`, ['zickzack', 'welle', 'quer', 'bruecke']],
  ]);
  // K-386 Kreis, Quadrat, Dreieck; K-432 groß, mittel, klein
  const FORM = { kreis: (s) => `<circle cx="${LW / 2}" cy="${LH / 2}" r="${s / 2}" fill="none" stroke="${INKC}" stroke-width="4"/>`, quadrat: (s) => `<rect x="${(LW - s) / 2}" y="${(LH - s) / 2}" width="${s}" height="${s}" fill="none" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/>`, dreieck: (s) => `<polygon points="${LW / 2},${(LH - s) / 2} ${(LW + s) / 2},${(LH + s) / 2} ${(LW - s) / 2},${(LH + s) / 2}" fill="none" stroke="${INKC}" stroke-width="4" stroke-linejoin="round"/>` };
  const FORM_W = { kreis: 'Kreis', quadrat: 'Quadrat', dreieck: 'Dreieck' };
  maker('K-386', (rng) => {
    const all = [];
    for (const t of Object.keys(FORM)) for (const s of [30, 38, 46]) for (const s2 of [30, 46]) {
      const o = Object.keys(FORM).filter((k) => k !== t);
      const [n, p] = kid(all.length);
      all.push(() => drawCard(rng, 'K-386', `${n} malt ${t === 'kreis' ? 'einen' : 'ein'} ${FORM_W[t]}. Welche Form hat ${p} gemalt?`, { html: () => svgL(FORM[t](s)), w: FORM_W[t], id: FORM_W[t] + s, ok: true }, o.map((k, j) => ({ html: () => svgL(FORM[k](j ? s2 : s)), w: FORM_W[k], id: FORM_W[k] + (j ? s2 : s) }))));
    }
    return rng.shuffle(all).slice(0, 14).map((f) => f().html);
  });
  maker('K-432', (rng) => {
    const all = [];
    const SZ = [[20, 'klein'], [34, 'mittel'], [48, 'groß']];
    for (const t of Object.keys(FORM)) for (const [i, word] of [[0, 'am kleinsten'], [1, 'mittelgroß'], [2, 'am größten']]) {
      const [n] = kid(all.length);
      all.push(() => drawCard(rng, 'K-432', `${n} hat dreimal ${t === 'kreis' ? 'einen' : 'ein'} ${FORM_W[t]} gemalt. Welche Form ist ${word}?`, { html: () => svgL(FORM[t](SZ[i][0])), w: SZ[i][1], ok: true }, SZ.filter((_, j) => j !== i).map(([s, w]) => ({ html: () => svgL(FORM[t](s)), w }))));
    }
    return rng.shuffle(all).map((f) => f().html);
  });
  // K-918 Ein gesagtes Wort, ein geschriebenes Wort: a long spoken word is a long written word
  const longW = VK.LEN.filter((x) => x.syl >= 3), shortW = VK.LEN.filter((x) => x.syl === 1 && x.w.length <= 4);
  const wordOpt = (w) => ({ html: `<span style="font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;white-space:nowrap;padding:2px 4px;border:2px solid #8A8276;border-radius:6px;background:#FFFFFF">${KIT.esc(w)}</span>`, w });
  reg('K-918', longW.map((x, i) => ({ q: `Hör gut zu: „${x.w}“. Auf welchem Kärtchen steht dieses Wort?`, f: P(x), pics: [wordOpt(x.w), wordOpt(shortW[i % shortW.length].w), wordOpt(shortW[(i + 3) % shortW.length].w)], px: 140 })));
  // K-905 Schrift um uns herum: where is writing to read?
  const NOSCRIPT = [['Apfel', 'fruits/apple'], ['Ball', 'toys/ball'], ['Katze', 'pets/cat'], ['Blume', 'flowers/tulip'], ['Teddy', 'toys/teddy_bear'], ['Banane', 'fruits/banana'], ['Ente', 'animals/duck']];
  const COVERS = [['Der Bär', 'zoo animals/bear', '#F4D35E'], ['Mia im Zoo', 'animals/zebra', '#8EC5E8'], ['Das Boot', 'toys/boat', '#F2A2B5'], ['Hallo, Hase!', 'forest creatures/rabbit', '#BFE3B4'], ['Der Mond', 'weather/moon', '#C9B8E8']];
  reg('K-905', COVERS.map(([t, pic, c], i) => ({ q: 'Wo steht Schrift, die man lesen kann? Kreise es ein.', pics: [{ html: (px) => A2.coverHtml(t, KIT.picImg(pic, 34), px, Math.round(px * 1.2), c), w: 'Buch „' + t + '“' }, NOSCRIPT[i % 7][1] + '=' + NOSCRIPT[i % 7][0], NOSCRIPT[(i + 3) % 7][1] + '=' + NOSCRIPT[(i + 3) % 7][0]], px: 70 })).concat([
    Y('Auf einem Straßenschild steht oft Schrift. Stimmt das?', true),
    Y('Auf einer Banane steht immer Schrift. Stimmt das?', false),
    Y('Auf der Packung vom Müsli steht Schrift. Stimmt das?', true),
  ]));
  // K-907 Ich erzähle, du schreibst: what writing does
  reg('K-907', [
    Y('Was du erzählst, kann ein Erwachsener aufschreiben. Stimmt das?', true),
    Y('Was aufgeschrieben ist, kann man später wieder vorlesen. Stimmt das?', true),
    Y('Geschriebene Wörter verschwinden über Nacht vom Papier. Stimmt das?', false),
    Y('Die Erzieherin schreibt deine Geschichte auf. Dann stehen in dem Buch deine Worte. Stimmt das?', true),
    Y('In einem Buch liest man von hinten nach vorn. Stimmt das?', false),
    Y('Ein Bild zu deiner Geschichte hilft, sie zu erzählen. Stimmt das?', true),
    Y('Wenn du „Hund“ sagst, schreibt die Erzieherin „Katze“ auf. Stimmt das?', false),
  ]);

  // K-920 Das habe ich erlebt: how did it feel? (other moments than K-931's)
  const FE = V2.FEEL, fp = (k) => FE[k].pic + '=' + FE[k].w;
  reg('K-920', [
    { q: 'Hör gut zu: „Ich habe im Schnee einen großen Schneemann gebaut. Das hat Spaß gemacht!“ Wie hat sich das Kind gefühlt?', pics: [fp('froehlich'), fp('traurig'), fp('wuetend')] },
    { q: 'Hör gut zu: „Mein Luftballon ist geplatzt. Jetzt habe ich keinen mehr.“ Wie fühlt sich das Kind?', pics: [fp('traurig'), fp('froehlich'), fp('muede')] },
    { q: 'Hör gut zu: „Wir sind den ganzen Tag gewandert. Jetzt will ich nur noch schlafen.“ Wie fühlt sich das Kind?', pics: [fp('muede'), fp('wuetend'), fp('froehlich')] },
    { q: 'Hör gut zu: „Im Dunkeln habe ich ein lautes Knacken gehört. Ich habe mich unter der Decke versteckt.“ Wie hat sich das Kind gefühlt?', pics: [fp('aengstlich'), fp('froehlich'), fp('muede')] },
    { q: 'Hör gut zu: „Mein Bruder hat mein Bild zerrissen. Ich habe laut geschimpft.“ Wie hat sich das Kind gefühlt?', pics: [fp('wuetend'), fp('froehlich'), fp('muede')] },
    { q: 'Hör gut zu: „Wir waren am Meer und haben eine Sandburg gebaut. Es war ein toller Tag!“ Wie hat sich das Kind gefühlt?', pics: [fp('froehlich'), fp('aengstlich'), fp('wuetend')] },
    { q: 'Hör gut zu: „Mein Hase ist krank, und ich darf heute nicht mit ihm spielen.“ Wie fühlt sich das Kind?', pics: [fp('traurig'), fp('froehlich'), fp('muede')] },
  ]);

  /* ================================================================ G5b (2026-12-20): the types the first pass left without cards */
  const optHtml = (inner, ok, w) => `<span class="dec-o"${ok ? ' data-lcs-correct="1"' : ''} data-lcs-choice="${KIT.esc(w)}" style="padding:4px 6px;border-radius:12px;line-height:0">${inner}</span>`;
  /** n dots (1 … 10) in rows of five, the way a child counts them */
  const dotCard = (n) => { const r = 7, g = 4, cols = Math.min(n, 5), rows = n > 5 ? 2 : 1, w = cols * (2 * r + g) + g, h = rows * (2 * r + g) + g;
    let c = ''; for (let i = 0; i < n; i++) { const x = g + r + (i % 5) * (2 * r + g), y = g + r + Math.floor(i / 5) * (2 * r + g); c += `<circle cx="${x}" cy="${y}" r="${r}" fill="#3A3530"/>`; }
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="border:2px solid #E8D9B8;border-radius:6px;background:#FFFFFF">${c}</svg>`; };
  const bigDigit = (n) => `<div style="display:flex;align-items:center;justify-content:center;width:62px;height:62px;border:3px solid #146B5E;border-radius:10px;font-family:'Nunito',sans-serif;font-weight:800;font-size:38px;color:#3A3530">${n}</div>`;
  /** a dot of a dot-to-dot picture with its number beside it */
  const dotNum = (n) => `<svg width="52" height="40" viewBox="0 0 52 40"><circle cx="12" cy="20" r="6" fill="#3A3530"/><text x="24" y="28" font-family="Nunito,sans-serif" font-weight="800" font-size="22" fill="#3A3530">${n}</text></svg>`;
  const three3 = (rng, right, cands) => { const o = [right, ...rng.shuffle(cands.filter((x) => x !== right && x >= 1 && x <= 10)).slice(0, 2)]; return o.length === 3 ? rng.shuffle(o) : null; };
  // K-266 Malen nach Zahlen: a digit and three dot cards; the card with as many dots (neighbours and 6/9 stand beside it)
  maker('K-266', (rng) => some(rng, 12, () => {
    const n = rng.int(1, 10), o = three3(rng, n, n === 1 ? [2, 3] : n === 6 ? [5, 9] : n === 9 ? [6, 8] : n === 10 ? [9, 8] : [n - 1, n + 1]);
    if (!o) return null;
    return { key: 'd' + n, html: cardOf('K-266|' + n, `<div style="display:flex;align-items:center;gap:14px">${bigDigit(n)}<div style="display:flex;flex-direction:column;gap:8px">${q('Hier steht eine Zahl. Welche Karte hat genau so viele Punkte?')}<div class="dec-opts g5-pics">${o.map((m) => optHtml(dotCard(m), m === n, m + ' Punkte')).join('')}</div></div></div>`) };
  }));
  // K-393 Malen nach Zahlen (Bilder): count the pictures, circle the digit
  maker('K-393', (rng) => some(rng, 12, () => {
    const t = rng.pick(THINGS), n = rng.int(3, 10);
    const pics = `<div style="display:flex;flex-direction:column;gap:3px">${row(t[2], Math.min(n, 5), 28)}${n > 5 ? row(t[2], n - 5, 28) : ''}</div>`;
    return { key: t[0] + n, html: cardOf('K-393|' + t[0] + n, q(`Wie viele ${t[1]} sind das? Kreise die Zahl ein.`) + scene(pics) + nums(rng, n, 1, 10)) };
  }));
  // K-294 Punkte verbinden 1 bis 10: the dot that comes next
  maker('K-294', (rng) => some(rng, 12, () => {
    const n = rng.int(1, 9), o = three3(rng, n + 1, n === 1 ? [3, 4] : n === 9 ? [8, 7] : [n - 1, n + 2]);
    if (!o) return null;
    return { key: 'n' + n, html: cardOf('K-294|' + n, q(`Du verbindest die Punkte der Reihe nach. Du bist bei der ${n}. Zu welchem Punkt ziehst du den Strich jetzt?`) + `<div class="dec-opts g5-pics">${o.map((m) => optHtml(dotNum(m), m === n + 1, String(m))).join('')}</div>`) };
  }));
  // K-285 Punkte verbinden: the dot just before
  maker('K-285', (rng) => some(rng, 12, () => {
    const n = rng.int(2, 10), o = three3(rng, n - 1, n === 10 ? [8, 7] : n === 2 ? [3, 4] : [n + 1, n - 2]);
    if (!o) return null;
    return { key: 'v' + n, html: cardOf('K-285|' + n, q(`Du verbindest die Punkte der Reihe nach. Welcher Punkt kommt direkt vor der ${n}?`) + `<div class="dec-opts g5-pics">${o.map((m) => optHtml(dotNum(m), m === n - 1, String(m))).join('')}</div>`) };
  }));
  // K-234 Silben sortieren: the word with as many syllables as the word in the picture (never the size of the thing)
  const SY = (q0, f, pics) => ({ q: `Hör gut zu und klatsche: „${q0}“. Welches Wort hat genauso viele Silben?`, f, pics });
  reg('K-234', [
    SY('Löffel', 'kitchen tools/spoon=Löffel', ['easter/feather=Feder', 'accessories/ring=Ring', 'vegetables/potato=Kartoffel']),
    SY('Schuh', 'clothing/shoe=Schuh', ['accessories/hat=Hut', 'tools/hammer=Hammer', 'fruits/strawberry=Erdbeere']),
    SY('Känguru', 'zoo animals/kangaroo=Känguru', ['birds/parrot=Papagei', 'tools/paint_brush=Pinsel', 'At the Supermarket/bread=Brot']),
    SY('Traktor', 'vehicles/tractor=Traktor', ['christmas/candle=Kerze', 'animals/fish=Fisch', 'vegetables/tomato=Tomate']),
    SY('Schaf', 'farm animals/sheep=Schaf', ['toys/ball=Ball', 'kitchen tools/fork=Gabel', 'fruits/banana=Banane']),
  ]);
  // K-235 Wörter nach Gruppen sortieren: the picture of the same group (Tiere, Obst, Fahrzeuge)
  const GR = 'Welches Bild gehört in dieselbe Gruppe?';
  reg('K-235', [
    { q: GR, f: 'animals/bat=Fledermaus', pics: ['animals/dog=Hund', 'fruits/apple=Apfel', 'vehicles/bicycle=Fahrrad'] },
    { q: GR, f: 'fruits/blackberry=Brombeere', pics: ['fruits/banana=Banane', 'animals/camel=Kamel', 'vehicles/bus=Bus'] },
    { q: GR, f: 'vehicles/boat=Boot', pics: ['vehicles/airplane=Flugzeug', 'animals/cat=Katze', 'fruits/blueberry=Blaubeere'] },
    { q: GR, f: 'animals/dolphin=Delfin', pics: ['animals/antelope=Antilope', 'vehicles/bulldozer=Bulldozer', 'fruits/cherry=Kirsche'] },
    { q: GR, f: 'fruits/apricot=Aprikose', pics: ['fruits/pear=Birne', 'animals/duck=Ente', 'vehicles/ambulance=Krankenwagen'] },
  ]);
  // K-240 Ausschneiden und aufkleben: the tools and the safe way with scissors
  reg('K-240', [
    { q: 'Womit schneidest du die Bilder aus?', pics: ['classroom/scissors=Schere', 'classroom/glue=Kleber', 'classroom/ruler=Lineal'] },
    { q: 'Womit klebst du die Bilder ein?', pics: ['classroom/glue=Kleber', 'classroom/eraser=Radiergummi', 'classroom/scissors=Schere'] },
    Y('Erst schneidest du ein Bild aus, dann klebst du es ein. Stimmt das?', true),
    Y('Du läufst mit der offenen Schere durch den Raum. Ist das richtig?', false),
    Y('Du gibst einem Kind die Schere mit dem Griff zuerst. Ist das richtig?', true),
    Y('Beim Schneiden hältst du die Finger der anderen Hand dicht vor die Klinge. Ist das richtig?', false),
  ]);
  // K-264 Zwei große Gruppen: Spielzeug und Essen
  reg('K-264', [
    Y('Wir sortieren in zwei Gruppen: Spielzeug und Essen. Gehört das zum Spielzeug?', true, 'toys/kite=Drachen'),
    Y('Wir sortieren in zwei Gruppen: Spielzeug und Essen. Gehört das zum Spielzeug?', false, 'At the Supermarket/cheese=Käse'),
    Y('Wir sortieren in zwei Gruppen: Spielzeug und Essen. Gehört das zum Essen?', true, 'vegetables/carrot=Möhre'),
    Y('Wir sortieren in zwei Gruppen: Spielzeug und Essen. Gehört das zum Essen?', false, 'toys/doll=Puppe'),
    Y('Wir sortieren in zwei Gruppen: Spielzeug und Essen. Gehört das zum Spielzeug?', true, 'toys/blocks=Bauklötze'),
    Y('Wir sortieren in zwei Gruppen: Spielzeug und Essen. Gehört das zum Essen?', true, 'fruits/pear=Birne'),
  ]);
  // K-328 M oder N? the first sound
  const MN = (w, pic, m) => ({ q: `Hör gut zu: „${w}“. Hörst du am Anfang ein M oder ein N?`, f: pic + '=' + w, right: m ? 'M' : 'N', wrong: [m ? 'N' : 'M'] });
  reg('K-328', [MN('Maus', 'forest creatures/mouse', true), MN('Nase', 'body parts/nose', false), MN('Nest', 'camping/nest', false), MN('Melone', 'At the Supermarket/melon', true), MN('Nagel', 'tools/nail', false), MN('Milch', 'At the Supermarket/milk', true)]);
  // K-326 Wo hörst du das M? Anfang, Mitte oder Ende (three boxes, one marked)
  const posBox = (at) => ({ html: () => `<div style="display:flex;gap:3px">${[0, 1, 2].map((i) => `<span style="display:inline-block;width:18px;height:18px;border:2px solid #3A3530;border-radius:3px;background:${i === at ? '#146B5E' : '#FFFFFF'}"></span>`).join('')}</div>`, w: ['am Anfang', 'in der Mitte', 'am Ende'][at] });
  const MP = (w, pic, at) => ({ q: `Hör gut zu: „${w}“. Wo hörst du das M: am Anfang, in der Mitte oder am Ende?`, f: pic + '=' + w, pics: [posBox(at), ...[0, 1, 2].filter((i) => i !== at).map(posBox)] });
  reg('K-326', [MP('Mond', 'space/moon', 0), MP('Lampe', 'furniture/lamp', 1), MP('Baum', 'tree/oak', 2), MP('Ameise', 'insects and bugs/ant', 1), MP('Mais', 'vegetables/corn', 0), MP('Lamm', 'farm animals/lamb', 2)]);
  // K-325 Wörter mit M: is there an M anywhere in the word?
  const HM = (w, pic, yn) => Y(`Hör gut zu: „${w}“. Hörst du irgendwo in dem Wort ein M?`, yn, pic + '=' + w);
  reg('K-325', [HM('Kamel', 'zoo animals/camel', true), HM('Blume', 'spring/flower', true), HM('Sonne', 'weather/sun', false), HM('Tomate', 'vegetables/tomato', true), HM('Hose', 'clothing/pants', false), HM('Gabel', 'kitchen tools/fork', false)]);
  // K-349 Eins und viele: the picture that fits the word (one thing or three of it)
  const many = (p, n, w) => ({ html: (px) => (n === 1 ? img(p, Math.round(px * 0.7)) : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px;justify-items:center">${img(p, Math.round(px * 0.42))}${img(p, Math.round(px * 0.42))}<div style="grid-column:span 2">${img(p, Math.round(px * 0.42))}</div></div>`), w });
  const EV = (word, right, w2, w3) => ({ q: `Hör gut zu: „${word}“. Welches Bild passt?`, pics: [right, w2, w3] });
  reg('K-349', [
    EV('die Birnen', many('fruits/pear', 3, 'drei Birnen'), many('fruits/pear', 1, 'eine Birne'), many('fruits/apple', 3, 'drei Äpfel')),
    EV('der Frosch', many('forest creatures/frog', 1, 'ein Frosch'), many('forest creatures/frog', 3, 'drei Frösche'), many('animals/duck', 1, 'eine Ente')),
    EV('die Autos', many('toys/car', 3, 'drei Autos'), many('toys/car', 1, 'ein Auto'), many('toys/ball', 3, 'drei Bälle')),
    EV('die Katze', many('pets/cat', 1, 'eine Katze'), many('pets/cat', 3, 'drei Katzen'), many('forest creatures/rabbit', 1, 'ein Hase')),
    EV('die Blumen', many('spring/flower', 3, 'drei Blumen'), many('spring/flower', 1, 'eine Blume'), many('christmas/candle', 3, 'drei Kerzen')),
  ]);
  // G1-687 Eine Geschichte hören und verstehen: a short story read aloud, one question about it
  reg('G1-687', [
    { q: 'Hör gut zu: Mia geht mit Opa in den Park. Am Teich füttern sie die Enten. Dann fängt es an zu regnen, und sie laufen schnell nach Hause. Welche Tiere füttern Mia und Opa?', pics: ['animals/duck=Ente', 'forest creatures/rabbit=Hase', 'pets/cat=Katze'] },
    { q: 'Hör gut zu: Paul sucht seine Mütze. Sie ist nicht unter dem Bett und nicht unter dem Tisch. Endlich findet er sie in seinem Rucksack. Wo war die Mütze?', pics: ['accessories/backpack=Rucksack', 'furniture/bed=Bett', 'furniture/table=Tisch'] },
    { q: 'Hör gut zu: Lena will mit Mama einen Kuchen backen. Sie brauchen Mehl, Eier und Milch. Aber die Milch ist alle! Lena holt schnell Milch bei der Nachbarin. Was hat gefehlt?', pics: ['At the Supermarket/milk=Milch', 'At the Supermarket/egg=Ei', 'At the Supermarket/cheese=Käse'] },
    { q: 'Hör gut zu: Der kleine Bär kann nicht einschlafen. Mama Bär singt ihm ein Lied. Dann gibt sie ihm sein Kuscheltier. Was gibt Mama Bär ihm?', pics: ['toys/teddy_bear=Kuscheltier', 'around the house/pillow=Kissen', 'classroom/book=Buch'] },
    { q: 'Hör gut zu: Tom und Ali spielen Fußball. Der Ball fliegt in den Garten von Frau Müller. Tom klingelt und fragt freundlich. Frau Müller gibt ihnen den Ball zurück. Wohin ist der Ball geflogen?', pics: ['spring/garden=Garten', 'activities/playground=Spielplatz', 'camping/forest=Wald'] },
  ]);
  // G1-696 Bilderbuchkino: which thing makes the sound
  const KL = (sound, right, w2, w3) => ({ q: `Hör gut zu: „${sound}“ Was macht dieses Geräusch?`, pics: [right, w2, w3] });
  reg('G1-696', [
    KL('Kikeriki!', 'farm animals/rooster=Hahn', 'farm animals/cow=Kuh', 'farm animals/sheep=Schaf'),
    KL('Tatü-tata!', 'vehicles/fire_truck=Feuerwehrauto', 'vehicles/bicycle=Fahrrad', 'vehicles/tractor=Traktor'),
    KL('Tick, tack, tick, tack.', 'around the house/clock=Uhr', 'music/drum=Trommel', 'pets/dog=Hund'),
    KL('Summ, summ, summ!', 'insects and bugs/bee=Biene', 'animals/fish=Fisch', 'forest creatures/snail=Schnecke'),
    KL('Bum, bum, bum!', 'music/drum=Trommel', 'easter/feather=Feder', 'spring/flower=Blume'),
  ]);
  // K-381 Erst, dann, zum Schluss
  reg('K-381', [
    { q: 'Wir pflanzen eine Blume. Was machst du zuerst?', right: 'ein Loch in die Erde graben', wrong: ['die Blume gießen', 'an der Blüte riechen'] },
    { q: 'Du ziehst dich für draußen an. Was kommt zum Schluss?', right: 'die Schuhe anziehen', wrong: ['die Socken anziehen', 'die Hose anziehen'] },
    { q: 'Wir bauen einen Schneemann. Was machst du zuerst?', right: 'eine große Kugel rollen', wrong: ['die Möhre als Nase hineinstecken', 'den Hut aufsetzen'] },
    { q: 'Du putzt dir die Zähne. Was kommt zum Schluss?', right: 'den Mund ausspülen', wrong: ['Zahnpasta auf die Bürste geben', 'die Zähne bürsten'] },
    { q: 'Ein Küken schlüpft. Was kommt zuerst?', right: 'Das Ei liegt im Nest.', wrong: ['Das Ei bekommt einen Riss.', 'Das Küken läuft herum.'] },
  ]);
  // K-927 Die Erzählhand: who, where, when, what happened
  reg('K-927', [
    { q: 'Hör gut zu: „Gestern war ich mit Papa im Wald. Wir haben Pilze gesucht.“ Wo war das Kind?', pics: ['camping/forest=Wald', 'beach/sandcastle=Strand', 'activities/playground=Spielplatz'] },
    { q: 'Hör gut zu: „Heute Morgen habe ich mit meiner Schwester einen Schneemann gebaut.“ Was ist passiert?', pics: ['christmas/snowman=Schneemann', 'beach/sandcastle=Sandburg', 'toys/kite=Drachen'] },
    { q: 'Hör gut zu: „Es war schon dunkel und der Mond schien. Da habe ich eine Eule gehört.“ Wann war das?', pics: ['weather/moon=in der Nacht', 'weather/sun=am Tag', 'weather/rainbow=nach dem Regen'] },
    { q: 'Hör gut zu: „Ich war mit meinem Hund auf der Wiese. Er hat einen Stock gefunden.“ Wer war dabei?', pics: ['pets/dog=Hund', 'pets/cat=Katze', 'farm animals/horse=Pferd'] },
    Y('Hör gut zu: „Mein Freund hat mir sein neues Fahrrad gezeigt. Das fand ich super!“ Hat es dem Kind gefallen?', true),
    Y('Wer erzählt, sagt auch, wo es war. Dann können die anderen es sich besser vorstellen. Stimmt das?', true),
  ]);
  // K-930 Leise Stimme, laute Stimme
  const VO = (s, v) => ({ q: 'Wie sprichst du hier: leise, normal oder laut?', s, right: ['leise', 'normal', 'laut'][v - 1], wrong: ['leise', 'normal', 'laut'].filter((x, i) => i !== v - 1) });
  reg('K-930', [
    VO('Oma liegt im Krankenhaus im Bett und ruht sich aus.', 1),
    VO('Im Kino fängt der Film an.', 1),
    VO('Dein Opa ist ganz hinten im Garten. Er soll zum Essen kommen.', 3),
    VO('Beim Fußball auf dem Sportplatz feuerst du deine Mannschaft an.', 3),
    VO('Beim Bäcker sagst du an der Theke: „Ein Brötchen, bitte.“', 2),
    VO('Du fragst die Erzieherin am Tisch, ob du noch Wasser bekommst.', 2),
  ]);
  // K-933 Hören und malen: which colour the dictation gives
  const FA = (said, ask, right, wrong) => ({ q: `Hör gut zu: „${said}“ ${ask}`, right, wrong });
  reg('K-933', [
    FA('Male den Ball rot und das Auto blau.', 'Welche Farbe bekommt das Auto?', 'blau', ['rot', 'grün']),
    FA('Male die Blume gelb und das Blatt grün.', 'Welche Farbe bekommt die Blume?', 'gelb', ['grün', 'blau']),
    FA('Male den Fisch orange und das Wasser blau.', 'Welche Farbe bekommt der Fisch?', 'orange', ['blau', 'braun']),
    FA('Male den Hut braun und den Schal rot.', 'Welche Farbe bekommt der Schal?', 'rot', ['braun', 'gelb']),
    { lv: 3, ...FA('Male das Haus gelb, das Dach rot und die Tür braun.', 'Welche Farbe bekommt das Dach?', 'rot', ['gelb', 'braun']) },
  ]);
  // K-934 Hören und tun, Schritt für Schritt: the order of two or three steps
  reg('K-934', [
    { q: 'Hör gut zu: „Zeig zuerst auf die Katze und dann auf den Ball.“ Worauf zeigst du zuerst?', pics: ['pets/cat=Katze', 'toys/ball=Ball', 'animals/duck=Ente'] },
    { q: 'Hör gut zu: „Hol erst den Eimer und dann die Schaufel.“ Was holst du als Zweites?', pics: ['toys/shovel=Schaufel', 'toys/bucket=Eimer', 'toys/car=Auto'] },
    { q: 'Hör gut zu: „Leg den Löffel auf den Tisch, dann die Gabel und zum Schluss den Teller.“ Was legst du zuletzt hin?', pics: ['kitchen tools/plate=Teller', 'kitchen tools/fork=Gabel', 'kitchen tools/spoon=Löffel'] },
    { q: 'Hör gut zu: „Leg das Buch ins Regal und bring mir dann die Schere.“ Was bringst du mir?', pics: ['classroom/scissors=Schere', 'classroom/book=Buch', 'classroom/glue=Kleber'] },
    { q: 'Hör gut zu: „Nimm den gelben Stift und male die Sonne an. Den Mond malst du nicht an.“ Was malst du an?', pics: ['weather/sun=Sonne', 'weather/moon=Mond', 'weather/rainbow=Regenbogen'] },
  ]);
  // K-937 Mehr sagen: the picture that says WHERE, WITH WHAT or WHEN (the other two answer another question)
  reg('K-937', [
    { q: 'Hör gut zu: „Die Ente schwimmt.“ Jetzt sagst du noch, WO sie schwimmt. Welches Bild passt?', pics: ['camping/lake=auf dem See', 'toys/ball=mit dem Ball', 'weather/moon=in der Nacht'] },
    { q: 'Hör gut zu: „Das Kind spielt.“ Jetzt sagst du noch, WOMIT es spielt. Welches Bild passt?', pics: ['toys/doll=mit der Puppe', 'activities/playground=auf dem Spielplatz', 'weather/sun=am Tag'] },
    { q: 'Hör gut zu: „Der Igel schläft.“ Jetzt sagst du noch, WANN er schläft. Welches Bild passt?', pics: ['winter/snowflake=im Winter', 'camping/forest=im Wald', 'toys/ball=mit dem Ball'] },
    { q: 'Hör gut zu: „Die Katze klettert.“ Jetzt sagst du noch, WO sie klettert. Welches Bild passt?', pics: ['tree/oak=auf den Baum', 'toys/blocks=mit den Bauklötzen', 'spring/rain=im Regen'] },
    Y('„Der Hund spielt mit dem Ball im Garten.“ Sagt dieser Satz mehr als „Der Hund spielt.“?', true),
  ]);
  // K-938 Geschichte, Gedicht, Sachtext oder Rezept? (new short pieces, never the sheet's)
  const KI = ['eine Geschichte', 'ein Gedicht', 'ein Sachtext', 'ein Rezept'];
  const AR = (s, k, not) => ({ q: 'Hör gut zu. Was ist das?', s, right: KI[k], wrong: KI.filter((x, i) => i !== k && i !== not) });
  reg('K-938', [
    AR('Eines Tages saß eine kleine Katze vor Max’ Tür. Sie miaute ganz leise. Was sollte Max nur tun?', 0, 3),
    AR('Kleine Maus im Mäusehaus, / guckt zum runden Fenster raus.', 1, 3),
    AR('Frösche legen ihre Eier ins Wasser. Aus den Eiern schlüpfen Kaulquappen.', 2, 3),
    AR('Du brauchst eine Gurke und Joghurt. Schneide die Gurke klein und rühre sie in den Joghurt.', 3, 2),
    AR('Ein Elefant trinkt mit seinem Rüssel. Damit spritzt er sich auch Wasser über den Rücken.', 2, 0),
  ]);
  // K-941 Nacherzählen: Anfang, Mitte, Schluss von Rotkäppchen
  const TEIL = ['am Anfang', 'in der Mitte', 'am Schluss'];
  const RK = (s, k) => ({ q: 'Kommt das bei Rotkäppchen am Anfang, in der Mitte oder am Schluss?', s, right: TEIL[k], wrong: TEIL.filter((x, i) => i !== k) });
  reg('K-941', [
    RK('Rotkäppchen verabschiedet sich von der Mutter und geht los.', 0),
    RK('Der Wolf fragt Rotkäppchen, wohin sie geht.', 1),
    RK('Rotkäppchen fragt: „Großmutter, warum hast du so große Ohren?“', 1),
    RK('Rotkäppchen, die Großmutter und der Jäger sitzen zusammen und essen Kuchen.', 2),
    Y('Am Schluss einer Geschichte erfährst du, wie alles ausgeht. Stimmt das?', true),
  ]);
  // K-943 Zwei Märchen vergleichen: Rotkäppchen, die sieben Geißlein, beide (the basket is the puppet show's, never here)
  const WO = ['bei Rotkäppchen', 'bei den sieben Geißlein', 'in beiden Märchen'];
  const MZ = (f, k) => ({ q: 'In welchem Märchen kommt das vor?', f, right: WO[k], wrong: WO.filter((x, i) => i !== k) });
  reg('K-943', [
    MZ({ html: (px) => A2.standuhr(px), w: 'Standuhr' }, 1),
    MZ('animals/wolf=Wolf', 2),
    MZ({ html: (px) => A2.hunterArt(px), w: 'Jäger' }, 0),
    MZ('occupations/baker=Bäcker', 1),
    MZ('classroom/scissors=Schere', 2),
    MZ({ html: (px) => A2.grandmaArt(px), w: 'Großmutter' }, 0),
  ]);
  // K-946 Bilder, die etwas erklären: the parts of a plant and a tree
  reg('K-946', [
    { q: 'Welcher Teil der Pflanze holt das Wasser aus der Erde?', right: 'die Wurzeln', wrong: ['die Blüte', 'das Blatt'] },
    { q: 'Welcher Teil der Blume ist oft bunt und duftet?', right: 'die Blüte', wrong: ['der Stängel', 'die Wurzeln'] },
    { q: 'Was ist beim Baum zwischen den Wurzeln und der Krone?', right: 'der Stamm', wrong: ['die Blüte', 'die Wurzeln'] },
    { q: 'Woran hängen die Äpfel am Apfelbaum?', right: 'an den Ästen', wrong: ['an den Wurzeln', 'am Stamm'] },
    Y('Auf einem Bild, das etwas erklärt, zeigen Striche, wie jeder Teil heißt. Stimmt das?', true),
  ]);
  // K-950 Unser Projekt: fragen, suchen, finden, zeigen
  reg('K-950', [
    { q: 'Du willst wissen, was Igel fressen. Wo kannst du nachschauen?', pics: ['classroom/book=Sachbuch', 'toys/ball=Ball', 'kitchen tools/spoon=Löffel'] },
    { q: 'Du willst die Vögel im Garten von Weitem genau beobachten. Was hilft dir?', pics: ['camping/binoculars=Fernglas', 'classroom/scissors=Schere', 'around the house/comb=Kamm'] },
    { q: 'Du willst wissen, wie ein Feuerwehrauto innen aussieht. Wen fragst du?', pics: ['occupations/firefighter=Feuerwehrmann', 'toys/baby=Baby', 'pets/cat=Katze'] },
    Y('Im Internet suchst du nur zusammen mit einem Erwachsenen. Stimmt das?', true),
    Y('Bevor wir suchen, überlegen wir uns eine Frage. Stimmt das?', true),
    Y('Was wir herausgefunden haben, behalten wir für uns und zeigen es niemandem. Stimmt das?', false),
  ]);
  // K-788 Lesen, Hören, Bildschirm (the sheet's media; which medium has what is K-948's, never asked here)
  reg('K-788', [
    Y('Ein Hörspiel zeigt dir bunte Bilder auf einem Bildschirm. Stimmt das?', false, { art: 'hoerspiel', w: 'Hörspiel' }),
    Y('In einer Kinderzeitschrift blätterst du die Seiten um. Stimmt das?', true, { art: 'kinderzeitschrift', w: 'Kinderzeitschrift' }),
    Y('Nach einer Folge machst du den Bildschirm aus und spielst etwas anderes. Ist das eine gute Wahl?', true),
    Y('Du schaust abends so lange Videos, bis du ganz müde bist. Ist das eine gute Wahl?', false),
    Y('Mit Kopfhörern kannst du hören, ohne die anderen zu stören. Stimmt das?', true),
  ]);
  // K-906 Ein Ding, viele Sprachen
  reg('K-906', [
    Y('Elif sagt zu Hause „kedi“. Im Kindergarten sagt sie „Katze“. Meint sie dasselbe Tier?', true, 'pets/cat=Katze'),
    Y('Tom sagt „Apfel“. Seine Oma in England sagt „apple“. Meinen beide dasselbe Obst?', true, 'fruits/apple=Apfel'),
    Y('Ein Ding hat in jeder Sprache genau denselben Namen. Stimmt das?', false),
    Y('Viele Kinder sprechen zwei Sprachen oder mehr. Stimmt das?', true),
    Y('Jan sagt zu Hause auf Polnisch „pies“. Auf Deutsch heißt das „Hund“. Meint Jan eine Katze?', false),
    { q: 'Hör gut zu: Auf Spanisch heißt es „sol“, auf Englisch „sun“ und auf Deutsch „Sonne“. Welches Bild ist das?', pics: ['weather/sun=Sonne', 'weather/moon=Mond', 'weather/rainbow=Regenbogen'] },
  ]);
  // END G5b
};
