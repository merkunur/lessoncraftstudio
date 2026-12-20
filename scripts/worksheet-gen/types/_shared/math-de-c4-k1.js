/**
 * math-de-c4-k1.js — the Vorschule and Klasse-1 modes of Batch DE-MATH-C4 (see math-de-c4.js):
 *   K-180 haende · K-181 wuerfelrunden · K-182 umgebungsmuster · G1-986 betragwege · G1-987 blitzwie · G1-988 ziffern ·
 *   G1-989 lagewoerter
 * Vorschule pages carry no Rechenzeichen and ask no reading of the child: the adult reads the task, the child counts,
 * circles a numeral (bis 10) or ticks a picture. Klasse 1 stays in the Zahlenraum bis 20.
 * Every computed key is stamped (data-mc-calc) so the gate recomputes it with its own code.
 */
'use strict';
const KIT = require('./math-de-c2-kit.js');
const A = require('./math-de-c2-art.js');
const B = require('./math-de-c4-art.js');

const { K, W, esc, part, t, ln, ans, pick, write, draw, fig, card, cardAuto, positions, numOpts, table, teacher, note, sent } = KIT;
const MODES = {};

/* ---------------------------------------------------------------- shared helpers */
/** a multi-tick item: every option its own tick box; key = 1/0 per option */
function multi(opts, calc, { gap = 14 } = {}) {
  const P = KIT.page(), L = `${P.sec || 1}${'abcdefghijklmnopqrstuvwxyz'[P.letter++]}`;
  P.keys.push([L, opts.filter((o) => o.right).map((o) => o.text).join(', ') || '(keines)']);
  return `<div data-c3-item="${L}" data-c3-multi="1" data-c3-key="${opts.map((o) => (o.right ? 1 : 0)).join('')}" data-mc-calc="${esc(calc)}" style="display:flex;gap:${gap}px;flex-wrap:wrap;align-items:center">${opts.map((o) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${o.html}${K.opt('', o.right, '', 24).replace('data-c3-opt=""', `data-c3-opt="${esc(o.text)}"`)}</div>`).join('')}</div>`;
}
/** n values from vals spread over a page (never all alike) */
const spread = (rng, vals, n) => rng.shuffle(Array.from({ length: Math.ceil(n / vals.length) * vals.length }, (_, i) => vals[i % vals.length])).slice(0, n);
/** numeric chips 1..max with the right value at place pos (rising order) */
function chips(rng, v, max, pos, calc, n = 3) {
  const cv = Array.from({ length: max }, (_, i) => i + 1).filter((x) => x !== v);
  const o = numOpts(rng, v, cv, n, pos) || numOpts(rng, v, cv, n, rng.int(0, n - 1));
  return pick(o.opts.map(String), o.right, { calc });
}
const src = (p) => K.src(p);
const svgPic = (p, x, y, s, extra = '') => `<image href="${src(p)}" x="${x}" y="${y}" width="${s}" height="${s}" data-mc-pic="${esc(p)}"${extra}/>`;

/* ================================================================ K-180 Wie viele Hände lang? */
const THING = { tisch: 'der Tisch', bank: 'die Bank', teppich: 'der Teppich' };
MODES.haende = (lv, rng) => {
  let html = '';
  const range = { 1: [2, 5], 2: [4, 8], 3: [5, 10] }[lv];
  const n1 = lv === 1 ? 3 : lv === 2 ? 2 : 1;
  html += part('Wie viele Hände lang ist es? Zähle die Hände und kreise die Zahl ein.');
  const pos = positions(rng, n1 + (lv === 3 ? 1 : 0), 3);
  const kinds = spread(rng, ['tisch', 'bank'], n1);
  const used = new Set();
  for (let i = 0; i < n1; i++) {
    let n; do { n = rng.int(range[0], range[1]); } while (used.has(n)); used.add(n);
    html += card(`${fig(B.bodyMeasure(kinds[i], n, 'hand', lv === 1 ? 44 : 40))}<div style="flex:1"></div>${chips(rng, n, 10, pos[i], `bm:${n}`)}`, kinds[i] === 'tisch' ? 128 : 112, 'padding:4px 14px');
  }
  if (lv === 3) {
    html += part('Wie viele Füße lang ist der Teppich? Kreise die Zahl ein.');
    const n = rng.int(5, 8);   // up to 8: a bigger and a smaller number can stand beside it (chips 1-10)
    html += card(`${fig(B.bodyMeasure('teppich', n, 'foot', 44))}<div style="flex:1"></div>${chips(rng, n, 10, pos[n1], `bm:${n}`)}`, 100, 'padding:4px 14px');
  }
  if (lv >= 2) {
    html += part('Mit derselben Hand gemessen: Was ist länger? Kreuze an.');
    let a, b; do { a = rng.int(3, 7); b = rng.int(3, 7); } while (Math.abs(a - b) < 2);
    const ka = rng.pick(['tisch', 'bank']), kb = ka === 'tisch' ? 'bank' : 'tisch';
    // one hand size for both pictures: the length of each thing follows its number of hands (the svg keeps its drawn size)
    const u = Math.min(30, Math.floor(420 / (a + b))), keep = (s) => s.replace('<svg ', '<svg style="flex-shrink:0;max-width:none" ');
    html += card(pick([{ html: fig(keep(B.bodyMeasure(ka, a, 'hand', u))), text: THING[ka] }, { html: fig(keep(B.bodyMeasure(kb, b, 'hand', u))), text: THING[kb] }], a > b ? 0 : 1, { kind: 'tick', gap: 30, wrap: 'flex-wrap:nowrap', calc: `longer:${a},${b}` }), 128, 'justify-content:center');
  }
  html += part('Schätze zuerst und male so viele Punkte. Dann miss mit deiner Hand und mach für jede Hand einen Strich.');
  // things a Vorschulkind can reach and lay its hands along (no door: its height is out of reach)
  const rows = lv === 3 ? [['Tisch', 'Hand'], ['Bank', 'Hand'], ['Teppich', 'Fuß']] : lv === 2 ? [['Tisch', 'Hand'], ['Stuhl', 'Hand'], ['Regal', 'Hand']] : [['Tisch', 'Hand'], ['Stuhl', 'Hand']];
  const unitFig = (u) => fig(u === 'Fuß' ? B.foot(34) : B.hand(32));
  html += `<div data-mc-open="1" style="display:flex">${table([['', 'Miss mit', 'geschätzt', 'gemessen'], ...rows.map(([w, u]) => [w, unitFig(u), '', ''])], { colW: [130, 90, 210, 210], rowH: lv === 1 ? 58 : lv === 2 ? 48 : 44 })}</div>`;
  note('Die eigene Messung: jede Schätzung zählt; gemessen wird Hand an Hand (Fuß an Fuß) ohne Lücke vom Anfang bis zum Ende. Die gemessenen Zahlen sind von Kind zu Kind verschieden, weil die Hände verschieden groß sind.');
  const ex = teacher('Wie viele Hände lang? Erst schätzen, dann messen', 'Die Kinder messen Längen mit vertrauten Maßen: Hände und Füße, ohne Lücke aneinandergelegt. Vor dem Messen schätzen sie und vergleichen danach Schätzung und Messung. Mit derselben Hand gemessen ist das Ding länger, das mehr Hände braucht.',
    'Lesen Sie jede Aufgabe vor. Messen Sie gemeinsam: Hand an Hand, der Daumen bleibt am Ende der vorigen Hand. Fragen Sie danach: „Warum brauche ich weniger Hände als du?“');
  return { html, extraPages: ex };
};

/* ================================================================ K-181 Würfeln mit Strichliste */
/** n throws (12 or 20) over the six faces: every face at least once, one face clearly most often; with 12 throws at
 *  least two faces come twice or more (a smaller number can stand before the count) */
function throwsN(rng, n, top = null, second3 = false) {
  for (let k = 0; k < 800; k++) {
    const c = [1, 1, 1, 1, 1, 1]; for (let i = 0; i < n - 6; i++) c[rng.int(0, 5)]++;
    const mx = Math.max(...c); if (mx > (n === 12 ? 5 : 8) || c.filter((x) => x === mx).length !== 1) continue;
    if (n === 12 && new Set(c.filter((x) => x >= 2)).size < 2) continue;
    if (second3 && c.filter((x) => x >= 3).length < 2) continue;   // a second face of 3 or more (the count asked is not always 2)   // two faces of 2 or more with different counts (the questions about them)
    if (top === null || c.indexOf(mx) + 1 === top) return c;
  }
  return n === 12 ? [1, 2, 1, 4, 2, 2] : [2, 3, 3, 3, 4, 5];
}
MODES.wuerfelrunden = (lv, rng) => {
  let html = '';
  const tab = (c, rh = 31) => table([['', 'Striche'], ...c.map((k, i) => [fig(A.die(i + 1, rh - 5)), fig(A.tally(k, rh - 9))])], { colW: [48, 150], rowH: rh });
  const mostItem = (c, p, who) => {
    const mx = c.indexOf(Math.max(...c)) + 1, others = rng.shuffle([1, 2, 3, 4, 5, 6].filter((x) => x !== mx)).slice(0, 2); others.splice(p, 0, mx);
    return `<div style="display:flex;flex-direction:column;gap:6px">${t(who + ': am häufigsten?', 16)}${pick(others.map((f) => ({ html: fig(A.die(f, 38)), text: `die ${f}` })), p, { kind: 'tick', gap: 14, calc: `most6:${c.join(',')}:${others.join(',')}` })}</div>`;
  };
  const pos = positions(rng, 3, 3);
  const mia = throwsN(rng, lv === 1 ? 12 : 20, null, lv === 1 && rng.int(0, 1) === 1);
  if (lv === 1) {
    html += part('Mia hat 12-mal gewürfelt und für jeden Wurf einen Strich gemacht. Welche Zahl kam am häufigsten? Kreuze an.');
    html += cardAuto(`<div style="display:flex;gap:24px;align-items:center">${tab(mia)}<div style="display:flex;flex-direction:column;gap:14px">${mostItem(mia, pos[0], 'Mia')}</div></div>`);
    html += part('Wie oft kam die Zahl bei Mia? Kreise ein.');
    const top = mia.indexOf(Math.max(...mia)), other = rng.pick([0, 1, 2, 3, 4, 5].filter((f) => f !== top && mia[f] >= (mia.filter((x, j) => j !== top && x >= 3).length ? 3 : 2))), ask = rng.shuffle([top, other]);
    // a count of 2 can stand only first or second (no smaller number than 1 to put before it): the top count then takes the last place more often, so every place is right equally often
    const cpos = ask.map((f) => (mia[f] === 2 ? rng.int(0, 1) : mia[other] === 2 ? rng.pick([0, 1, 2, 2, 2, 2]) : rng.int(0, 2)));   // counts of 2 or more, two different ones: a smaller number may stand before the answer
    html += `<div style="display:flex;gap:12px;width:${W}px">${ask.map((f, i) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${Math.floor((W - 12) / 2)}px;height:70px;display:flex;align-items:center;gap:12px;padding:0 12px">${fig(A.die(f + 1, 40))}${chips(rng, mia[f], 8, cpos[i], String(mia[f]))}</div>`).join('')}</div>`;
  } else {
    // Ben's winner equals Mia's on about half the copies
    const same = rng.int(0, 1) === 1, mtop = mia.indexOf(Math.max(...mia)) + 1;
    const ben = throwsN(rng, 20, same ? mtop : rng.pick([1, 2, 3, 4, 5, 6].filter((x) => x !== mtop)));
    html += part('Mia und Ben haben je 20-mal gewürfelt. Welche Zahl kam am häufigsten? Kreuze bei beiden an.');
    const mostV = (c, p) => { const mx = c.indexOf(Math.max(...c)) + 1, o = rng.shuffle([1, 2, 3, 4, 5, 6].filter((x) => x !== mx)).slice(0, 2); o.splice(p, 0, mx); return pick(o.map((f) => ({ html: fig(A.die(f, 34)), text: `die ${f}` })), p, { kind: 'tick', vertical: true, gap: 6, calc: `most6:${c.join(',')}:${o.join(',')}` }); };
    html += cardAuto(`<div style="display:flex;gap:22px;justify-content:center">${[[mia, 'Mia', pos[0]], [ben, 'Ben', pos[1]]].map(([c, w, p]) => `<div style="display:flex;flex-direction:column;gap:4px">${t(w, 17)}<div style="display:flex;gap:12px;align-items:center">${tab(c, 27)}${mostV(c, p)}</div></div>`).join('')}</div>`);
    html += card(`${t('Kam bei Mia und Ben dieselbe Zahl am häufigsten?', 16)}<div style="flex:1"></div>${pick(['ja', 'nein'], same ? 0 : 1, { calc: `samemost:${mia.join(',')}:${ben.join(',')}` })}`, 60, 'padding:0 14px');
  }
  const own = (lab, w) => `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${w}px;padding:8px 10px;display:flex;flex-direction:column;gap:6px">${lab ? t(lab, 15) : ''}${table([['', 'Striche'], ...[1, 2, 3, 4, 5, 6].map((f) => [fig(A.die(f, 22)), ''])], { colW: [50, w - 80], rowH: lv === 1 ? 30 : lv === 2 ? 27 : 26 })}</div>`;
  const nOwn = lv === 1 ? 12 : 20;
  html += part(lv === 3 ? 'Jetzt du: Würfle zwei Runden, jede Runde 20-mal. Mach Striche und male die Zahl an, die am häufigsten kam.' : `Jetzt du: Würfle ${nOwn}-mal und mach für jeden Wurf einen Strich. Male die Zahl an, die am häufigsten kam.`);
  html += `<div data-mc-open="1" style="display:flex;gap:12px;width:${W}px">${lv === 3 ? own('1. Runde', Math.floor((W - 12) / 2)) + own('2. Runde', Math.floor((W - 12) / 2)) : own('', W)}</div>`;
  if (lv === 3) {   // compare the two own rounds: the answer is the child's own (ja or nein), no key
    const word = (w) => `<div style="box-sizing:border-box;padding:2px 14px;border:2px solid #9AA9B4;border-radius:16px;font:700 16px Nunito,sans-serif">${w}</div>`;
    html += card(`${t('Kam in beiden Runden dieselbe Zahl am häufigsten? Kreise ein.', 16)}<div style="flex:1"></div><div data-mc-open="1" style="display:flex;gap:10px">${word('ja')}${word('nein')}</div>`, 50, 'padding:0 14px');
  }
  note(lv === 3 ? 'Die eigenen Striche: zwei Listen mit je 20 Strichen zählen; welche Zahl am häufigsten kommt, ist Zufall und darf jedes Mal anders sein. Der Vergleich: ja oder nein, so wie die eigenen zwei Listen es zeigen.' : `Die eigenen Striche: eine Liste mit ${nOwn} Strichen zählt; welche Zahl am häufigsten kommt, ist Zufall und darf jedes Mal anders sein.`);
  const ex = teacher('Würfeln mit Strichliste: Welche Zahl kommt öfter?', 'Die Kinder halten 12 oder 20 Würfe mit einer Strichliste fest und lesen ab, welche Zahl am häufigsten kam. Beim Vergleich zweier Listen erleben sie: Das ist nicht jedes Mal dieselbe Zahl, denn beim Würfeln entscheidet der Zufall.',
    'Lesen Sie die Aufgaben vor. Zählen Sie mit den Kindern die Striche (der fünfte Strich liegt quer). Fragen Sie: Kommt beim nächsten Mal wieder dieselbe Zahl am häufigsten? Würfeln Sie es aus.');
  return { html, extraPages: ex };
};

/* ================================================================ K-182 Muster um uns herum */
const PK = { fence: 'Zaun', tiles: 'Fliesen', jumper: 'Pullover', beads: 'Kette' };
const PIECE = { fence: { a: 'hohe dunkle Latte', b: 'kurze helle Latte', c: 'mittlere dunkle Latte' }, tiles: { a: 'rote Fliese', b: 'blaue Fliese mit Punkt', c: 'gelbe Fliese mit Kreuz' }, jumper: { a: 'rotes Feld', b: 'blaues Feld mit Punkt', c: 'gelbes Feld mit Kreuz' }, beads: { a: 'große rote Kugel', b: 'kleine blaue Kugel', c: 'gelber Würfel' } };
/** the shortest unit that repeats through the whole row at least twice, or 0 */
const period = (s) => { for (let p = 1; p <= s.length / 2; p++) { let okp = true; for (let i = p; i < s.length; i++) if (s[i] !== s[i - p]) { okp = false; break; } if (okp) return p; } return 0; };
MODES.umgebungsmuster = (lv, rng) => {
  let html = '';
  const units = { 1: [['a', 'b']], 2: [['a', 'a', 'b'], ['a', 'b', 'b']], 3: [['a', 'b', 'c'], ['a', 'a', 'b', 'c']] }[lv];
  const mkPattern = () => { const u0 = rng.pick(units), perm = rng.shuffle(['a', 'b', 'c']), u = u0.map((x) => perm['abc'.indexOf(x)]); return Array.from({ length: Math.max(6, u.length * 2) }, (_, j) => u[j % u.length]); };
  const mkRandom = (len) => { for (;;) { const s = Array.from({ length: len }, () => rng.pick(lv === 1 ? ['a', 'b'] : ['a', 'b', 'c'])); if (!period(s) && new Set(s).size >= 2 && !/(.)\1\1/.test(s.join(''))) return s; } };
  html += part('Wo ist ein Muster? Kreuze alles an, wo sich etwas immer wieder gleich wiederholt.');
  const kinds = rng.shuffle(['fence', 'tiles', 'jumper', 'beads']);
  const nPat = rng.int(1, 3);
  const isPat = rng.shuffle(Array.from({ length: 4 }, (_, i) => i < nPat));
  const rows = kinds.map((k, i) => { const s = isPat[i] ? mkPattern() : mkRandom(6); return { k, s, pat: isPat[i] }; });
  const opts = rows.map((r) => ({ html: fig(A.patternStrip(r.k, r.s, r.s.length, 34)), text: `${PK[r.k]}${r.pat ? ' (Muster)' : ''}`, right: r.pat }));
  html += cardAuto(`<div style="display:flex;flex-wrap:wrap;gap:16px 34px;justify-content:center">${multi(opts, `ispat:${rows.map((r) => r.s.join('')).join('|')}`, { gap: 30 })}</div>`, 'padding:12px 14px');
  html += part('Male das Muster ab. Dann male es weiter.');
  const nCopy = lv === 3 ? 1 : 3, kinds2 = rng.shuffle(['tiles', 'beads', 'jumper']);
  const said = [];
  for (let i = 0; i < nCopy; i++) {
    const s = mkPattern(), k = kinds2[i], len = s.length, unit = s.slice(0, period(s));
    const cont = Array.from({ length: len + 2 }, (_, j) => unit[j % unit.length]);
    html += cardAuto(`${fig(A.patternStrip(k, s, len, 40))}<div data-mc-open="1" style="display:flex">${fig(A.patternStrip(k, cont, 0, 40))}</div>`, 'padding:8px 14px');
    said.push(`${PK[k]}: ${cont.map((x) => PIECE[k][x]).join(', ')}`);
  }
  if (lv === 3) {
    html += part('Male ein Muster, das du zu Hause oder draußen gefunden hast.');
    html += draw(W, 200, '', 'Das eigene Muster: Es zählt jedes Muster, in dem sich ein Teil mindestens zweimal gleich wiederholt (Farben, Formen oder beides).');
  }
  note(`Abmalen und weitermalen: dieselbe Reihenfolge wie oben, dann zwei Teile weiter. ${said.join(' · ')}.`);
  const ex = teacher('Muster um uns herum: finden, abmalen, weitermalen', 'Ein Muster wiederholt sich immer wieder gleich. Die Kinder unterscheiden Muster von bunten Reihen ohne Regel, malen ein Muster ab und setzen es fort. So entdecken sie Muster an Zaun, Fliesen, Pullover und Kette in ihrer Umgebung.',
    'Lesen Sie die Aufgaben vor. Lassen Sie das Muster laut sprechen („rot, blau, rot, blau …“). Gehen Sie danach auf Muster-Suche im Gruppenraum und draußen.');
  return { html, extraPages: ex };
};

/* ================================================================ G1-986 Ein Betrag, viele Wege */
const VAL = (c) => (c >= 100 ? `${c / 100} €` : `${c} ct`);
const purse = (pieces, px = 40) => `<div data-dk-box style="box-sizing:border-box;display:flex;align-items:center;flex-wrap:nowrap;gap:5px;padding:4px 8px;border:2px solid #B9874F;border-radius:14px;background:#F8EBD3">${pieces.map((c) => fig(A.money(c, { coinPx: px, noteH: px - 6 }))).join('')}</div>`;
/** split an amount into pieces from den (greedy at random), between lo and hi pieces */
function pieces(rng, sum, den, lo = 2, hi = 5) {
  for (let k = 0; k < 300; k++) { const out = []; let s = sum; while (s > 0 && out.length < hi) { const o = den.filter((d) => d <= s && d < sum); if (!o.length) break; const d = rng.pick(o); out.push(d); s -= d; } if (s === 0 && out.length >= lo) return out.sort((a, b) => b - a); }
  return null;
}
MODES.betragwege = (lv, rng) => {
  let html = '';
  const EUR = lv === 1 ? [100, 200, 500, 1000] : [100, 200, 500, 1000, 2000];
  // 1 which is worth more: always one pair where the bigger coin is worth less
  html += part('Was ist mehr wert? Kreuze an.');
  const PAIRS = lv === 3 ? [[50, 100], [10, 5], [20, 10], [200, 50], [500, 200]] : [[50, 100], [10, 5], [200, 100], [500, 200], [1000, 500], [100, 20]].concat(lv === 2 ? [[2000, 1000]] : []);
  const nP = lv === 1 ? 3 : 2, tricky = [[50, 100], [10, 5]];
  const chosen = [rng.pick(tricky)].concat(rng.shuffle(PAIRS.filter((p) => !tricky.some((q) => q[0] === p[0] && q[1] === p[1]))).slice(0, nP - 1));
  const pp = positions(rng, nP, 2);
  html += `<div style="display:flex;gap:12px;width:${W}px">${rng.shuffle(chosen).map(([a, b], i) => { const hi = Math.max(a, b), lo2 = Math.min(a, b), o = pp[i] ? [lo2, hi] : [hi, lo2];
    return `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${Math.floor((W - 12 * (nP - 1)) / nP)}px;height:104px;display:flex;align-items:center;justify-content:center">${pick(o.map((v) => ({ html: fig(A.money(v, { coinPx: 58, noteH: 40 })), text: VAL(v) })), o.indexOf(hi), { kind: 'tick', gap: 18, calc: `more:${o.join(',')}` })}</div>`; }).join('')}</div>`;
  // 2 same amount? two purses
  html += part('Ist in beiden Geldbörsen gleich viel Geld? Kreise ein.');
  const nS = 2, sameAt = rng.int(0, 1);
  for (let i = 0; i < nS; i++) {
    const den = lv === 3 && i === 1 ? [1, 2, 5, 10] : EUR.filter((d) => d < 2000);
    let left = null, right = null;
    for (let g = 0; g < 400 && !right; g++) {
      const tot = lv === 3 && i === 1 ? rng.pick([10, 20]) : rng.pick(lv === 1 ? [500, 1000] : [1000, 2000]);
      left = pieces(rng, tot, den, 2, 4); if (!left) continue;
      const same = i === sameAt, s = same ? tot : tot + rng.pick(den.filter((d) => d < tot)) * rng.pick([-1, 1]);
      if (s <= 0) continue;
      const r = pieces(rng, s, den, 2, 4); if (r && r.join() !== left.join()) right = r;
    }
    const cp = [...left, ...right].some((c) => c < 10) ? 48 : [...left, ...right].some((c) => c < 100) ? 44 : 36; // a ct coin's label stays readable; both purses at one scale
    html += cardAuto(`<div style="display:flex;align-items:center;gap:10px">${purse(left, cp)}${t('und', 16)}${purse(right, cp)}</div>${pick(['gleich viel', 'nicht gleich viel'], left.reduce((a, b) => a + b, 0) === right.reduce((a, b) => a + b, 0) ? 0 : 1, { calc: `eqsum:${left.join('+')}|${right.join('+')}` })}`, 'padding:8px 12px');
  }
  // 3 what is missing to the amount
  html += part('Wie viel fehlt noch? Schreibe den Betrag.');
  const nM = lv === 1 ? 2 : 1;
  const items = [], usedM = new Set();
  for (let i = 0; i < nM; i++) {
    const cents = lv === 3;
    // the amount and what is missing are both drawn (missing 1 to 5 €, or 1 to 9 ct): never the same task twice
    let T, miss, have = null;
    for (let g = 0; g < 600 && !have; g++) {
      T = cents ? rng.pick([10, 20]) : lv === 1 ? rng.int(6, 10) * 100 : rng.int(11, 20) * 100;
      miss = cents ? rng.int(1, 9) : rng.int(1, 5) * 100;
      const den = cents ? [1, 2, 5, 10] : EUR.filter((d) => d < T);
      if (usedM.has(`${T}-${miss}`) || usedM.has(`m${miss}`) || miss >= T) continue;
      have = pieces(rng, T - miss, den, 2, 4);
    }
    usedM.add(`${T}-${miss}`); usedM.add(`m${miss}`);
    items.push(`<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${W}px;height:84px;display:flex;align-items:center;gap:12px;padding:0 12px">${t(`Für ${VAL(T)}:`, 17)}${purse(have, cents ? 48 : 40)}<div style="flex:1"></div>${t('Es fehlt noch:', 16)}${ans(cents ? miss : miss / 100, { calc: cents ? `${T}-${have.join('-')}` : `(${T}-${have.join('-')})/100`, unit: cents ? 'ct' : '€' })}${t(cents ? 'ct' : '€', 17)}</div>`);
  }
  html += items.join('');
  if (lv >= 2) {
    const T = lv === 2 ? 1000 : 2000;
    html += part(`Lege ${VAL(T)} auf zwei verschiedene Arten. Male oder schreibe die Münzen und Scheine.`);
    html += `<div style="display:flex;flex-direction:column;gap:6px">${[1, 2].map((k) => `<div style="display:flex;align-items:flex-end;gap:10px">${t(`${k}. Art:`, 16)}${write(1, W - 90, '')}</div>`).join('')}</div>`;
    note(`Die zwei Arten: jede Auswahl von Münzen und Scheinen, die zusammen ${VAL(T)} ergibt, zählt (zum Beispiel ${T === 1000 ? '5 € + 5 € oder 5 € + 2 € + 2 € + 1 €' : '10 € + 10 € oder 10 € + 5 € + 5 €'}); die zwei Arten sind verschieden.`);
  }
  const ex = teacher('Ein Betrag, viele Wege: Geld legen und wechseln', 'Denselben Betrag kann man mit verschiedenen Münzen und Scheinen legen; beim Wechseln bekommt man gleich viel Geld in kleineren Stücken. Die Größe einer Münze sagt nichts über ihren Wert: 50 ct ist größer als 1 €, aber weniger wert.',
    'Arbeiten Sie mit Spielgeld: legen, tauschen, vergleichen. Die Münzen sind in der Reihenfolge ihrer echten Größe gezeichnet.');
  return { html, extraPages: ex };
};

/* ================================================================ G1-987 Blitzblick: So habe ich gesehen */
/** a Zwanzigerfeld with top counters in the upper row and bottom in the lower row (left-aligned, a gap after five) */
function fieldTB(top, bottom, cell = 26) {
  const gap = 8, pad = 4, w = pad * 2 + cell * 10 + gap, h = pad * 2 + cell * 2;
  let b = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="4" fill="#FFFFFF" stroke="#2D2A26" stroke-width="2"/>`;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 10; c++) {
    const x = pad + c * cell + (c >= 5 ? gap : 0), y = pad + r * cell;
    b += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="none" stroke="#9AA9B4" stroke-width="1.2"/>`;
    if (c < (r === 0 ? top : bottom)) b += `<circle cx="${x + cell / 2}" cy="${y + cell / 2}" r="${cell * 0.36}" fill="${r === 0 ? '#E5534B' : '#4C86D6'}" stroke="#2D2A26" stroke-width="1.2"/>`;
  }
  return A.svg(w, h, b, `data-mc-art="field20" data-mc-tb="${top},${bottom}"`);
}
const seeCard = (top, bottom) => (bottom === 0 ? (top <= 5 ? `${top}` : `5 und ${top - 5}`) : top === 10 ? `10 und ${bottom}` : `5 und 5 und ${top + bottom - 10}`);
MODES.blitzwie = (lv, rng) => {
  let html = '';
  // level 3: half the fields have a full upper row (seen as «10 und …»), half two part-filled rows (seen as «5 und 5 und …»)
  const kinds3 = lv === 3 ? spread(rng, ['ten', 'fives'], 4) : null;
  const mk = (i) => { if (lv === 1) return [rng.int(6, 10), 0]; if (lv === 2 || kinds3[i] === 'ten') return [10, rng.int(1, 9)]; let a, b; do { a = rng.int(6, 9); b = rng.int(6, 9); } while (a === b && rng.int(0, 1)); return [a, b]; };
  const n = lv === 1 ? 5 : 4, pos = positions(rng, n, 3), seen = new Set();
  html += part('Blitzblick: Wie hast du die Plättchen gesehen? Kreuze die passende Karte an. Schreibe die Zahl.');
  for (let i = 0; i < n; i++) {
    let tb; do { tb = mk(i); } while (seen.has(tb.join())); seen.add(tb.join());
    const [a, b] = tb, total = a + b, right = seeCard(a, b);
    // every card names the same total, so the child must see the structure, not count: the wrong cards split the
    // total into parts the field does not show (never a row, a five, the ten or a part of them; one card of two parts,
    // one of three parts, so the right card's shape is no tell)
    const natural = new Set([5, 10, a, b, a - 5, b - 5, total - 10, total - 5].filter((x) => x > 0));
    const two = [], three = [];
    for (let x = 1; x < total; x++) if (!natural.has(x) && !natural.has(total - x) && x <= total - x) two.push(rng.int(0, 1) ? `${x} und ${total - x}` : `${total - x} und ${x}`);
    for (let m = 1; m < total - 5; m++) { const r = total - 5 - m; if (r > 0 && !natural.has(m) && !natural.has(r) && m <= r) three.push(`5 und ${m} und ${r}`); }
    // levels 1 and 2: two cards of two parts; level 3 (right cards of two and of three parts): one of each
    let wr = lv === 3 ? [rng.pick(two), rng.pick(three)].filter(Boolean) : rng.shuffle(two.slice()).slice(0, 2);
    if (wr.length < 2) wr = wr.concat(rng.shuffle(two.concat(three).filter((x) => !wr.includes(x))).slice(0, 2 - wr.length));
    wr = rng.shuffle(wr);
    const o = wr.slice(0, 2); o.splice(pos[i], 0, right);
    html += card(`${fig(fieldTB(a, b, lv === 1 ? 26 : 24))}<div style="flex:1"></div>${pick(o, pos[i], { kind: 'chip', gap: 8, calc: `see:${a},${b}:${o.join('|')}` })}${ans(total, { calc: `${a}+${b}` })}`, 84, 'padding:0 12px');
  }
  if (lv >= 2) {
    html += part('Wie hast du gesehen? Schreibe es auf.');
    const [a, b] = lv === 2 ? [10, rng.int(2, 8)] : [rng.int(6, 9), rng.int(6, 9)];
    html += card(`${fig(fieldTB(a, b, 24))}<div style="display:flex;flex-direction:column;gap:2px;flex:1">${t('Ich sehe …', 16)}${write(1, 300, `Der eigene Satz zum Feld mit ${a + b} Plättchen: Es zählt jede Sicht, die zusammen ${a + b} ergibt und die Fünfer oder den Zehner nutzt (zum Beispiel „${seeCard(a, b)}“${lv === 3 ? ` oder „oben ${a}, unten ${b}“` : ''}).`)}</div>`, 96, 'padding:0 12px');
  }
  html += part('Male die Plättchen so in das Feld, dass man die Zahl auf einen Blick sieht.');
  const m = lv === 1 ? rng.int(6, 10) : lv === 2 ? rng.int(11, 15) : rng.int(16, 20);   // the count steps up with the level
  html += card(`${t(`${m} Plättchen`, 18)}<div data-mc-count="${m}" data-mc-open="1" style="display:flex">${fig(fieldTB(0, 0, 28))}</div>`, 82, 'padding:0 12px;gap:24px');
  note(`Das gemalte Feld: ${m} Plättchen, erst die obere Reihe (fünf und fünf), dann die untere${m <= 10 ? ', hier reicht die obere Reihe' : ''}.`);
  const ex = teacher('Blitzblick: So habe ich die Plättchen gesehen', 'Im Zwanzigerfeld sieht man Anzahlen auf einen Blick, wenn man die Fünfer und den Zehner nutzt. Die Kinder sagen, wie sie gesehen haben („10 und 3“, „5 und 5 und 3“), statt einzeln zu zählen.',
    'Zeigen Sie die Felder nur kurz (Blitzblick) und fragen Sie: „Wie viele? Wie hast du das so schnell gesehen?“ Sammeln Sie verschiedene Sichtweisen an der Tafel.');
  return { html, extraPages: ex };
};

/* ================================================================ G1-988 Ziffern deutlich schreiben */
const kaestchen = (n, s = 34) => A.svg(n * s + 2, s + 2, Array.from({ length: n }, (_, i) => `<rect x="${1 + i * s}" y="1" width="${s}" height="${s}" fill="#FFFFFF" stroke="#8FB3C9" stroke-width="1.4"/>`).join(''), 'data-mc-art="kaestchen"');
const HOWNAME = { ok: 'richtig', mirror: 'gespiegelt', lying: 'liegt', big: 'zu groß' };
MODES.ziffern = (lv, rng) => {
  let html = '';
  html += part('Welche Ziffer ist richtig geschrieben? Kreuze an.');
  const n = lv === 1 ? 4 : 3, pos = positions(rng, n, 3), ds = rng.shuffle([2, 3, 4, 5, 6, 7, 9]).slice(0, n);
  for (let i = 0; i < n; i++) {
    const wrong = rng.shuffle(['mirror', 'lying', 'big']).slice(0, 2), hows = wrong.slice(); hows.splice(pos[i], 0, 'ok');
    html += card(pick(hows.map((h) => ({ html: fig(B.digitBox(ds[i], h, 36)), text: `${ds[i]} ${HOWNAME[h]}` })), pos[i], { kind: 'tick', gap: 34, calc: `digit:${ds[i]}:${hows.join(',')}` }), 100, 'justify-content:center');
  }
  if (lv === 1) {
  html += part('Schreibe die Ziffer in jedes Kästchen: so groß wie das Kästchen.');
  const rowsD = lv === 1 ? rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3) : rng.shuffle([2, 3, 5, 6, 7, 8, 9]).slice(0, 2);
  html += `<div data-mc-open="1" style="display:flex;flex-direction:column;gap:8px">${rowsD.map((d) => `<div style="display:flex;align-items:center;gap:10px">${fig(B.digitBox(d, 'ok', 34, true))}${fig(kaestchen(12, 34))}</div>`).join('')}</div>`;
  note(`Die geschriebenen Ziffern: eine Ziffer in jedem Kästchen, so hoch wie das Kästchen, in der richtigen Richtung (nicht gespiegelt), lesbar.`);
  }
  if (lv >= 2) {
    html += part('Schreibe die Rechnung ab: in jedes Kästchen ein Zeichen.');
    const rs = [];
    for (let i = 0; i < 2; i++) { let a, b; do { a = rng.int(lv === 3 ? 10 : 2, lv === 3 ? 15 : 9); b = rng.int(1, lv === 3 ? 5 : 9); } while (a + b > (lv === 3 ? 20 : 10) || rs.some((r) => r[0] === a && r[1] === b)); rs.push([a, b]); }
    html += `<div data-mc-open="1" style="display:flex;flex-direction:column;gap:8px">${rs.map(([a, b]) => { const s = `${a} + ${b} = ${a + b}`, cells = s.replace(/ /g, '').length; return `<div style="display:flex;align-items:center;gap:14px">${KIT.eq(s, 22)}${fig(kaestchen(cells + 2, 34))}</div>`; }).join('')}</div>`;
    note(`Die abgeschriebenen Rechnungen: jede Ziffer und jedes Zeichen in einem eigenen Kästchen${lv === 3 ? ', bei zweistelligen Zahlen die Zehnerziffer links, die Einerziffer rechts daneben' : ''}.`);
    html += part('Zähle die Striche. Schreibe die Zahl in die Tabelle.');
    const fr = rng.shuffle([['fruits/apple', 'Äpfel'], ['fruits/pear', 'Birnen'], ['fruits/strawberry', 'Erdbeeren'], ['fruits/banana', 'Bananen']]).slice(0, 3);
    const ks = []; while (ks.length < 3) { const k = rng.int(lv === 3 ? 7 : 3, lv === 3 ? 18 : 12); if (!ks.includes(k)) ks.push(k); }
    html += table([['Obst', 'Striche', 'Zahl'], ...fr.map(([p, w], i) => [`<div style="display:flex;align-items:center;gap:8px;padding:0 8px">${KIT.pic(p, 34)}${t(w, 16)}</div>`, fig(A.tally(ks[i], 24)), `<div style="display:flex;justify-content:center">${ans(ks[i], { calc: `strokes:${ks[i]}` })}</div>`])], { colW: [190, 270, 120], rowH: 42 });
  }
  const ex = teacher('Ziffern deutlich schreiben: im Kästchen und in der Tabelle', 'Ziffern werden in der richtigen Richtung und Größe geschrieben: eine Ziffer füllt ein Kästchen, eine gespiegelte oder liegende Ziffer ist nicht lesbar. So bleiben Rechnungen und Tabellen für alle lesbar.',
    'Schreiben Sie die Ziffern groß in die Luft und an die Tafel, mit Startpunkt und Richtung. Achten Sie besonders auf 2, 3, 5, 7 und 9, die oft gespiegelt werden.');
  return { html, extraPages: ex };
};

/* ================================================================ G1-989 Lagewörter im Bild */
const THINGS = [['toys/ball', 'Ball', 'der'], ['toys/doll', 'Puppe', 'die'], ['toys/car', 'Auto', 'das'], ['classroom/book', 'Buch', 'das'], ['animals/cat', 'Katze', 'die'], ['animals/dog', 'Hund', 'der'], ['around the house/cup', 'Tasse', 'die'], ['fruits/apple', 'Apfel', 'der'], ['music/drum', 'Trommel', 'die'], ['toys/dice', 'Würfel', 'der']];
const DAT = { der: 'dem', die: 'der', das: 'dem' };
MODES.lagewoerter = (lv, rng, ctx = {}) => {
  let html = '';
  const seed = Number(ctx.seedVariant || ctx.variant || 1);
  // 1 the shelf: 3 x 3, six or seven things; one right answer: exactly one thing in that direction on that line
  const shelf = Array.from({ length: 9 }, () => null), things = rng.shuffle(THINGS.slice()).slice(0, 7);
  // from level 2 one shelf row is full (three things side by side: the «zwischen» question)
  let filled; do { filled = rng.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, lv === 1 ? 6 : 7); } while (lv >= 2 && ![0, 1, 2].some((r) => [0, 1, 2].every((c) => filled.includes(r * 3 + c))));
  filled.forEach((c, i) => { shelf[c] = things[i]; });
  const at = (r, c) => (r >= 0 && r < 3 && c >= 0 && c < 3 ? shelf[r * 3 + c] : null);
  const qs = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const me = at(r, c); if (!me) continue;
    const look = (dr, dc) => { const hits = []; for (let k = 1; k < 3; k++) { const x = at(r + dr * k, c + dc * k); if (x) hits.push([x, k]); } return hits; };
    for (const [w, dr, dc] of [['über', -1, 0], ['unter', 1, 0], ['links neben', 0, -1], ['rechts neben', 0, 1]]) { const h = look(dr, dc); if (h.length === 1 && h[0][1] === 1) qs.push({ w, me, ans: h[0][0], calc: `shelf:${r},${c}:${dr},${dc}` }); }
  }
  const cs = 60, shelfHtml = `<div data-dk-box style="flex-shrink:0;display:grid;grid-template-columns:repeat(3,${cs}px);grid-auto-rows:${cs}px;gap:0;border:6px solid #A0703C;background:#F5E6CC" data-mc-shelf="${shelf.map((x) => (x ? x[1] : '-')).join(',')}">${shelf.map((x, i) => `<div style="border-bottom:${i < 6 ? 5 : 0}px solid #A0703C;display:flex;align-items:flex-end;justify-content:center;padding-bottom:2px;box-sizing:border-box">${x ? K.pic(x[0], 50) : ''}</div>`).join('')}</div>`;
  const okQ = (q) => { const [r0, c0] = q.calc.split(':')[1].split(',').map(Number), [dr, dc] = q.calc.split(':')[2].split(',').map(Number);
    return things.filter((x) => { const k = shelf.indexOf(x); if (k < 0 || x === q.ans || x === q.me) return false; const rx = Math.floor(k / 3), cx = k % 3; return !(dr ? Math.sign(rx - r0) === dr : rx === r0 && Math.sign(cx - c0) === dc); }).length >= 2; };
  // one question per thing asked about and per answer (never the same picture twice as the answer)
  const qOk = []; for (const q of rng.shuffle(qs.filter(okQ))) if (!qOk.some((x) => x.me === q.me || x.ans === q.ans)) qOk.push(q);
  let pick3 = qOk.slice(0, 3);
  if (lv >= 2) {   // the last question asks what is between the two outer things of a full row
    const rows3 = rng.shuffle([0, 1, 2].filter((r) => [0, 1, 2].every((c) => at(r, c))));
    // the full row that leaves the most other questions (none may ask for or about the middle thing)
    const best = rows3.map((r) => { const M = at(r, 1); return [r, qOk.filter((q) => q.ans !== M && q.me !== M).slice(0, 2)]; }).sort((x, y) => y[1].length - x[1].length)[0];
    if (best) { const [r, keep] = best; pick3 = keep.concat([{ w: 'zwischen', me: at(r, 0), other: at(r, 2), ans: at(r, 1), calc: `between:${r}` }]); }
  }
  const nq = pick3.length, pos = positions(rng, Math.max(nq, 1), 3);
  html += part('Sieh dir das Regal an. Beantworte die Fragen. Kreuze an.');
  let qh = '';
  pick3.forEach((q, i) => {
    // a wrong option never lies loosely in the asked direction (a thing on a higher shelf is not offered for «über»)
    let wrongs;
    if (q.w === 'zwischen') { const r0 = Number(q.calc.split(':')[1]); wrongs = rng.shuffle(things.filter((x) => shelf.includes(x) && Math.floor(shelf.indexOf(x) / 3) !== r0)).slice(0, 2); }
    else { const [r0, c0] = q.calc.split(':')[1].split(',').map(Number), [dr, dc] = q.calc.split(':')[2].split(',').map(Number);
      const loose = (x) => { const k = shelf.indexOf(x), rx = Math.floor(k / 3), cx = k % 3; return dr ? Math.sign(rx - r0) === dr : rx === r0 && Math.sign(cx - c0) === dc; };
      wrongs = rng.shuffle(things.filter((x) => x !== q.ans && x !== q.me && shelf.includes(x) && !loose(x))).slice(0, 2); }
    const o = wrongs.slice(); o.splice(pos[i], 0, q.ans);
    const qs2 = q.w === 'zwischen' ? `Was ist zwischen ${DAT[q.me[2]]} ${q.me[1]} und ${DAT[q.other[2]]} ${q.other[1]}?` : `Was ist ${q.w} ${DAT[q.me[2]]} ${q.me[1]}?`;
    qh += `<div style="display:flex;align-items:center;gap:10px">${sent(qs2, 132)}${pick(o.map((x) => ({ html: `<div style="display:flex;flex-direction:column;align-items:center">${K.pic(x[0], 34)}${KIT.small(x[1])}</div>`, text: x[1] })), pos[i], { kind: 'tick', gap: 8, calc: q.calc })}</div>`;
  });
  html += cardAuto(`<div style="display:flex;gap:18px;align-items:flex-start">${shelfHtml}<div style="display:flex;flex-direction:column;gap:4px">${qh}</div></div>`);
  // 2 a table scene: auf / unter / neben (and vor / hinter on level 3)
  html += part('Wo ist es? Kreise das passende Wort ein.');
  const WORDS = lv === 1 ? ['auf', 'unter', 'neben'] : ['auf', 'unter', 'neben', 'vor', 'hinter'];
  const nsc = 3, wp = positions(rng, nsc, 3), animals = rng.shuffle(THINGS.slice());
  // level 1: auf, unter, neben once each; from level 2 one box scene (vor and hinter in turn from copy to copy) and two table words
  const where = lv === 1 ? rng.shuffle(['auf', 'unter', 'neben']) : rng.shuffle([seed % 2 ? 'hinter' : 'vor', ...rng.shuffle(['auf', 'unter', 'neben']).slice(0, 2)]);
  const scene = (w, th) => {
    const S = 120, tw = 124, b = [];
    let picXY = null;
    if (w === 'vor' || w === 'hinter') { // a closed box (Kiste) on the floor: vor = the thing stands on the floor in front of the box, drawn over its lower part; hinter = only the upper half shows above the box
      const floor = `<line x1="4" y1="118" x2="166" y2="118" stroke="#8CC084" stroke-width="3"/>`;
      // a low box: behind it the thing is bigger than the box and half hidden (its lower part covered, its right side peeking out); in front it stands on the floor over the box's front
      const box = `<rect x="50" y="78" width="82" height="38" fill="#C99A5E" stroke="#6E4B22" stroke-width="2.4"/><line x1="50" y1="88" x2="132" y2="88" stroke="#6E4B22" stroke-width="2"/>`;
      if (w === 'hinter') b.push(floor, svgPic(th[0], 82, 48, 62), box); else b.push(floor, box, svgPic(th[0], 64, 64, 54));
      return A.svg(145, 104, `<g transform="scale(0.85)">${b.join('')}</g>`, `data-mc-art="scene" data-mc-where="${w}" data-mc-thing="${th[1]}"`);
    }
    const table0 = `<rect x="6" y="56" width="${tw}" height="10" fill="#D9B48A" stroke="#8A5A2E" stroke-width="2"/><rect x="12" y="66" width="9" height="50" fill="#D9B48A" stroke="#8A5A2E" stroke-width="2"/><rect x="${tw - 9}" y="66" width="9" height="50" fill="#D9B48A" stroke="#8A5A2E" stroke-width="2"/>`;
    picXY = w === 'auf' ? [45, 6] : w === 'unter' ? [45, 70] : [140, 70];
    b.push(table0, svgPic(th[0], picXY[0], picXY[1], 46));
    return A.svg(162, 102, `<g transform="scale(0.85)">${b.join('')}</g>`, `data-mc-art="scene" data-mc-where="${w}" data-mc-thing="${th[1]}"`);
  };
  let sc = '';
  for (let i = 0; i < nsc; i++) {
    // a box scene offers vor / hinter / neben, a table scene auf / unter / neben (never a word a child could defend)
    const w = where[i], th = animals[i], fam = w === 'vor' || w === 'hinter' ? ['vor', 'hinter', 'neben'] : ['auf', 'unter', 'neben'];
    const others = rng.shuffle(fam.filter((x) => x !== w)), o = others.slice(); o.splice(wp[i], 0, w);
    const noun = w === 'vor' || w === 'hinter' ? 'der Kiste' : 'dem Tisch';
    sc += `<div class="l2-card" data-dk-box style="box-sizing:border-box;width:${Math.floor((W - 24) / 3)}px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px">${fig(scene(w, th))}${sent(`${th[2] === 'der' ? 'Der' : th[2] === 'die' ? 'Die' : 'Das'} ${th[1]} ist … ${noun}.`, 200)}${pick(o, wp[i], { gap: 6, calc: `where:${w}` })}</div>`;
  }
  html += `<div style="display:flex;gap:12px;width:${W}px">${sc}</div>`;
  if (lv <= 2) {
    html += part(lv === 1 ? 'Male in das Bild: einen Ball unter den Tisch und eine Sonne über das Haus.' : 'Male in das Bild: eine Katze vor das Haus und einen Baum hinter das Haus.');
    const house = `<polygon points="296,64 350,34 404,64" fill="#E58B7B" stroke="#9E2F29" stroke-width="2.4"/><rect x="310" y="64" width="80" height="40" fill="#F6E7B5" stroke="#8A6A2E" stroke-width="2.4"/><rect x="341" y="82" width="18" height="22" fill="#A0703C"/>`;
    const tableS = `<rect x="40" y="54" width="170" height="10" fill="#D9B48A" stroke="#8A5A2E" stroke-width="2"/><rect x="48" y="64" width="9" height="40" fill="#D9B48A" stroke="#8A5A2E" stroke-width="2"/><rect x="193" y="64" width="9" height="40" fill="#D9B48A" stroke="#8A5A2E" stroke-width="2"/>`;
    html += `<div data-mc-open="1" style="display:flex">${fig(A.svg(W - 4, 112, `<rect x="1" y="1" width="${W - 6}" height="110" fill="#FFFFFF" stroke="#C9C2B4" stroke-width="1.4"/>${tableS}${house}<line x1="10" y1="104" x2="${W - 14}" y2="104" stroke="#8CC084" stroke-width="3"/>`, 'data-mc-art="drawscene"'))}</div>`;
    note(lv === 1 ? 'Das Bild: Der Ball liegt unter der Tischplatte (zwischen den Tischbeinen), die Sonne steht über dem Dach des Hauses.' : 'Das Bild: Die Katze steht vor dem Haus (auf der Wiese davor oder vor der Hauswand); vom Baum hinter dem Haus sieht man nur den Teil, der über oder neben dem Haus hervorschaut.');
  }
  if (lv === 3) {
    // the own left hand: lift it, then colour the box on each side of the ball (left and right as the child sees the page)
    html += part('Hebe deine linke Hand. Male das Kästchen links neben dem Ball rot an und das Kästchen rechts neben dem Ball blau.');
    const bi = rng.int(1, 3), cs3 = 64;
    html += `<div data-mc-open="1" data-dk-box style="display:flex;gap:12px;justify-content:center;width:${W}px">${[0, 1, 2, 3, 4].map((i) => `<div style="box-sizing:border-box;width:${cs3}px;height:${cs3}px;border:2.4px solid #2D2A26;border-radius:8px;display:flex;align-items:center;justify-content:center">${i === bi ? K.pic('toys/ball', 48) : ''}</div>`).join('')}</div>`;
    note(`Die Kästchen: das ${bi}. Kästchen von links (links neben dem Ball) rot, das ${bi + 2}. Kästchen von links (rechts neben dem Ball) blau.`);
  }
  const ex = teacher('Wo ist was? Lagewörter im Bild', 'Die Kinder beschreiben, wo etwas liegt: über, unter, neben, links und rechts von, auf, vor und hinter. Links und rechts gelten so, wie die Kinder das Bild ansehen. Zum eigenen Körper gehört die eigene linke und rechte Hand.',
    'Spielen Sie vorher mit echten Dingen: Legen Sie den Ball unter den Tisch, die Puppe auf den Stuhl, und lassen Sie die Kinder beschreiben. Klären Sie: „links neben“ heißt direkt daneben auf der linken Seite.');
  return { html, extraPages: ex };
};

module.exports = { MODES, multi, spread, chips, svgPic };
