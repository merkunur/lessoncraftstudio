#!/usr/bin/env node
/**
 * The gate of Batch DE-MATH-C4 (2026-12-17): the 34 German Mathematik pages K-180 … K-182, G1-986 … G1-989,
 * G2-938 … G2-944 and G3-280 … G3-299 (types/_shared/math-de-c4*.js). Built on the machinery of qa/verify-de-math-c2.js
 * (copied here, that gate stays as it is).
 *
 *   node qa/verify-de-math-c4.js [--seeds=400] [--no-render] [--no-poison] [--only=G3-285,...] [--show=60]
 *
 *   1 registry  34 types, German only (an English page is refused), the band of the id, title <= 70 and unique among the
 *               German titles, three different du-instructions, an English title with (German), the meta description
 *               of the site (lit-c4 formula) 120-170 characters, copies differ
 *   2 pages     SEEDS pages a level: every item has a key; a single item has ONE right option and it is the key; a
 *               multi item's ticks are its key; every stamped calculation (data-mc-calc) RECOMPUTED BY THIS GATE'S OWN
 *               CODE (arithmetic, money, rounding and estimates, number words, tallies and charts read from the page,
 *               timetables read from the table, combinations, chance, cube nets rolled, congruence, mirror images,
 *               box faces, building plans and views, right angles, written addition digits and carries, inverse
 *               tasks, the verdict on a word problem read from its card) and checked against the key; label items
 *               against the gate's own tables; no English word, no placeholder, no + − = on a Vorschule page; grade
 *               content; a teacher page in Sie-form with the Lösung holding every key and no internal code
 *   3 tells     over the SEEDS pages of a level: the right option's place, the right option the longest, the answer
 *               value and its side among number options, one answer pattern on most copies
 *   4 teacher   the fault classes of qa/verify-de-su-b.js (what the page lacks, writing, the box read aloud, Lösung,
 *               what counts)
 *   5 render    copies 1 and 2 of every level through the real print pipeline: every lint and the type's own verify
 *               (stack 620-740, fit, sizes, one right option)
 *   6 poisons   every check spoiled once, each must fail with its own message; each against a clean control
 */
const path = require('path');
const fs = require('fs');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const SEEDS = Number(opt('seeds', 400));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const SHOW = Number(opt('show', 60));
const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => `${p}-${a + i}`);
const ALL = [...range('K', 180, 182), ...range('G1', 986, 989), ...range('G2', 938, 944), ...range('G3', 280, 299)];
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);
const IDS = ONLY.length ? ALL.filter((x) => ONLY.includes(x)) : ALL;
const BAND = (id) => id.split('-')[0];

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/­/g, '').replace(/[\s⁠ ]+/g, ' ').trim();
const THR = (p, n) => Math.max(0.12, 3.5 * Math.sqrt((p * (1 - p)) / Math.max(1, n)));
const ENGLISH = /\b(the|and|you|your|draw|circle|colou?r|write|match|check|trace|count|look|which|what|how|many|picture|yes|with|this|that|they|them|answer key|undefined|NaN|null)\b/i;
const DU = /\b(du|dich|dir|dein|deine|deinen|deinem|deiner|deines)\b/i;
const unquoted = (s) => s.replace(/„[^“]*“/g, ' ').replace(/"[^"]*"/g, ' ').replace(/«[^»]*»/g, ' ');

function buildPage(t, lv, seed, locale = 'de') {
  const b = t.build({ theme: null, difficulty: lv, locale, unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, extra: b.extraPages || [] };
}

/* ================================================================ the gate's own arithmetic */
function evalExpr(s) {
  const e = String(s).replace(/−/g, '-').replace(/·|×/g, '*').replace(/\s+/g, '').replace(/--/g, '+');
  if (!/^[\d+\-*/%().,a-z]*$/.test(e) || /[a-z]/.test(e.replace(/floor|ceil/g, ''))) return NaN;
  try { return Function('floor', 'ceil', `"use strict"; return (${e});`)(Math.floor, Math.ceil); } catch (x) { return NaN; }
}

const ONES = { null: 0, ein: 1, eins: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9 };
const TEENS = { zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19 };
const TENS = { zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90 };
function under100(w) {
  if (w === '') return 0;
  if (w in ONES) return ONES[w]; if (w in TEENS) return TEENS[w]; if (w in TENS) return TENS[w];
  const m = /^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/.exec(w);
  return m ? ONES[m[1]] + TENS[m[2]] : NaN;
}
function germanNumber(w) {
  w = w.toLowerCase();
  const t = /^(.*?)tausend(.*)$/.exec(w); if (t) return (t[1] ? germanNumber(t[1]) : 1) * 1000 + (t[2] ? germanNumber(t[2]) : 0);
  const h = /^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)?hundert(.*)$/.exec(w); if (h) return (h[1] ? ONES[h[1]] : 1) * 100 + under100(h[2]);
  return under100(w);
}

/* ================================================================ the gate's own geometry */
const parsePts = (s) => s.split(';').filter(Boolean).map((p) => p.split(',').map(Number));
const normKey = (pts) => { const mx = Math.min(...pts.map((p) => p[0])), my = Math.min(...pts.map((p) => p[1])); return pts.map(([x, y]) => `${x - mx},${y - my}`).sort().join(';'); };
const G = {
  id: (p) => p,
  flip: (p) => p.map(([x, y]) => [-x, y]),
  rot: (p) => p.map(([x, y]) => [-y, x]),
  rotBack: (p) => p.map(([x, y]) => [y, -x]),
  half: (p) => p.map(([x, y]) => [-x, -y]),
};
/** a cube rolled over the cells: every cell gets the face lying on it; a net when the six faces differ */
const ROLL = { '1,0': ([x, y, z]) => [z, y, -x], '-1,0': ([x, y, z]) => [-z, y, x], '0,1': ([x, y, z]) => [x, z, -y], '0,-1': ([x, y, z]) => [x, -z, y] };
function rollNet(cells) {
  const key = (c) => c.join(','), set = new Set(cells.map(key));
  const faces = { a: [1, 0, 0], b: [-1, 0, 0], c: [0, 1, 0], d: [0, -1, 0], e: [0, 0, 1], f: [0, 0, -1] };
  const bottomOf = (st) => Object.keys(st).find((k) => st[k][2] === -1);
  const seen = new Map([[key(cells[0]), faces]]), queue = [cells[0]];
  while (queue.length) {
    const c = queue.shift(), st = seen.get(key(c));
    for (const d of Object.keys(ROLL)) {
      const [dx, dy] = d.split(',').map(Number), n = [c[0] + dx, c[1] + dy];
      if (!set.has(key(n)) || seen.has(key(n))) continue;
      const ns = {}; for (const k of Object.keys(st)) ns[k] = ROLL[d](st[k]); seen.set(key(n), ns); queue.push(n);
    }
  }
  if (seen.size !== cells.length) return null;
  const bottom = new Map([...seen].map(([k, st]) => [k, bottomOf(st)]));
  if (new Set(bottom.values()).size !== 6 || cells.length !== 6) return null;
  const OPP = { a: 'b', b: 'a', c: 'd', d: 'c', e: 'f', f: 'e' };
  return { bottom, opposite: (k) => [...bottom].find(([, f]) => f === OPP[bottom.get(k)])[0] };
}
/** building views: front = the highest cube of each column seen from the front; right = of each row, front row first */
function bviews(H) {
  const rows = H.split('/').map((r) => r.split('').map(Number));
  const cols = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c])));
  return { front: cols, right: rows.map((r) => Math.max(...r)).reverse(), left: rows.map((r) => Math.max(...r)), back: cols.slice().reverse() };
}

/* ================================================================ the gate's own tables (DE-MATH-C4) */
const ADJ_N = { rot: 'rotes', blau: 'blaues', grün: 'grünes', gelb: 'gelbes', schwarz: 'schwarzes' };
const ADJ_F = { rot: 'rote', blau: 'blaue', grün: 'grüne', gelb: 'gelbe', schwarz: 'schwarze' };
const VAL = (v) => (v >= 100 ? `${v / 100} €` : `${v} ct`);
const eurc = (ct) => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, '0')}`;
const r10 = (n) => Math.floor((n + 5) / 10) * 10;
const r100 = (n) => Math.floor((n + 50) / 100) * 100;
const isPattern = (s) => { for (let p = 2; p * 2 <= s.length; p++) { let ok = true; for (let i = p; i < s.length; i++) if (s[i] !== s[i - p]) { ok = false; break; } if (ok) return true; } return false; };
const argmaxUnique = (v) => { const m = Math.max(...v); return v.filter((x) => x === m).length === 1 ? v.indexOf(m) : -1; };
// statements about cubes and cuboids: true or false, decided here
const TRUTH_OWN = {
  'Ein Würfel hat 6 Flächen.': 1, 'Ein Quader hat 8 Ecken.': 1, 'Würfel und Quader haben gleich viele Kanten.': 1, 'Alle Flächen eines Würfels sind gleich große Quadrate.': 1,
  'Jeder Würfel ist ein besonderer Quader.': 1, 'Beim Quader sind gegenüberliegende Flächen immer gleich groß.': 1, 'Ein Quader hat 10 Kanten.': 0, 'Jeder Quader ist ein Würfel.': 0,
  'Ein Würfel hat 8 Flächen.': 0, 'Alle Flächen eines Quaders sind immer Quadrate.': 0, 'Ein Würfel hat mehr Ecken als ein Quader.': 0, 'Ein Quader hat 6 Ecken.': 0,
};
const VORNACH_OWN = { 'Die Hand habe ich immer dabei.': 'Vorteil', 'Ich kann sofort ohne Lineal messen.': 'Vorteil', 'Für ungefähre Längen reicht die Spanne.': 'Vorteil', 'Jede Hand ist anders groß.': 'Nachteil', 'Zwei Kinder bekommen verschiedene Zahlen.': 'Nachteil', 'Ganz genau messen kann ich so nicht.': 'Nachteil' };
const WB_OWN = { 'Brot zum Frühstück': 'Bedürfnis', 'Wasser zum Trinken': 'Bedürfnis', 'eine warme Jacke im Winter': 'Bedürfnis', 'Schuhe, die passen': 'Bedürfnis', 'ein Bett zum Schlafen': 'Bedürfnis', 'ein Spielzeugauto': 'Wunsch', 'Süßigkeiten': 'Wunsch', 'Sammelkarten': 'Wunsch', 'ein Computerspiel': 'Wunsch', 'ein zweites Kuscheltier': 'Wunsch' };
const BENCH_OWN = { 'eine Büroklammer': 1, 'ein Blatt Papier': 5, 'eine Tafel Schokolade': 100, 'ein Apfel': 150, 'eine Packung Mehl': 1000, 'eine Packung Zucker': 1000, 'ein voller Schulranzen': 5000, 'ein Kind aus der 3. Klasse': 30000 };
const gfmt = (g) => (g >= 1000 && g % 1000 === 0 ? `${g / 1000} kg` : `${g} g`);
const VIEW_OWN = { o: { wuerfel: 'Quadrat', quader: 'Rechteck', kugel: 'Kreis', zylinder: 'Kreis', kegel: 'Kreis mit Punkt', pyramide: 'Quadrat mit Kreuz' }, v: { wuerfel: 'Quadrat', quader: 'Rechteck', kugel: 'Kreis', zylinder: 'Rechteck', kegel: 'Dreieck', pyramide: 'Dreieck' } };
const SOLIDNAME = { wuerfel: 'Würfel', quader: 'Quader', pyramide: 'Pyramide', zylinder: 'Zylinder', kegel: 'Kegel', kugel: 'Kugel' };
const POLY = { wuerfel: [8, 12, 6], quader: [8, 12, 6], pyramide: [5, 8, 5] };
const TIP = new Set(['pyramide', 'kegel']), ROLLS = new Set(['kugel', 'zylinder', 'kegel']);
const OPWORD = { '+': 'Summe', '-': 'Differenz', '*': 'Produkt', '/': 'Quotient' }, OPPARTS = { '+': 'Summanden', '*': 'Faktoren' };
const SH = { '+': '+', '-': '−', '*': '·', '/': ':' };
const PLACE = ['Einer', 'Zehner', 'Hunderter', 'Tausender'];
const ONES_W = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'];
function numWordOwn(n) {
  const u100 = (x) => { if (x === 0) return ''; if (x === 1) return 'eins'; if (x < 10) return ONES_W[x]; const T = { 10: 'zehn', 11: 'elf', 12: 'zwölf', 16: 'sechzehn', 17: 'siebzehn' }; if (T[x]) return T[x]; if (x < 20) return ONES_W[x - 10] + 'zehn';
    const TE = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'], e = x % 10, z = Math.floor(x / 10); return (e ? ONES_W[e] + 'und' : '') + TE[z]; };
  if (n === 1000) return 'eintausend';
  const h = Math.floor(n / 100), r = n % 100; return (h ? ONES_W[h] + 'hundert' : '') + (h && r === 1 ? 'eins' : u100(r));
}
// a box net of rectangles [x,y,w,h]: the six faces must be two of each of a·b, a·c, b·c
const faceMultiset = (faces) => faces.map(([, , w, h]) => [Math.min(w, h), Math.max(w, h)].join('x')).sort().join(' ');
const boxMultiset = (a, b, c) => [[a, b], [a, b], [a, c], [a, c], [b, c], [b, c]].map(([x, y]) => [Math.min(x, y), Math.max(x, y)].join('x')).sort().join(' ');
/** the right angles of a polygon given by its corners (integer grid) */
/** right angles inside the figure: a right-angled corner that points inwards (the L's inner corner) does not count */
const rightAnglesOf = (pts) => { const n = pts.length; let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; });
  return pts.filter((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], turn = (p[0] - a[0]) * (b[1] - p[1]) - (p[1] - a[1]) * (b[0] - p[0]); return (a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1]) === 0 && Math.sign(turn) === Math.sign(area); }).length; };
/** how a child reads a Zehnerfeld at a glance (top row a, bottom row b): every card that is one of these readings fits */
function seeReads(a, b) {
  const R = [];
  if (b === 0) { R.push(a <= 5 ? [a] : [5, a - 5]); if (a === 10) R.push([10]); }
  else if (a === 10) { R.push([10, b], [5, 5, b]); if (b > 5) R.push([10, 5, b - 5]); }
  else { R.push([a, b], [10, a + b - 10]); if (a >= 5 && b >= 5) R.push([5, 5, a + b - 10], [5, a - 5, 5, b - 5].filter((x) => x > 0)); }
  return new Set(R.map((r) => r.slice().sort((x, y) => x - y).join(',')));
}
/** the verdict on a word problem's solution, read from the card: 0 right, 1 the calculation is wrong, 2 the answer does not fit the question */
function verdictOwn(card) {
  const m = /Rechnung:\s*(\d+) ([+−·:]) (\d+) = (\d+)( Rest (\d+))?/.exec(card); if (!m) return '#no-calculation';
  const [a, op, b, r] = [+m[1], m[2], +m[3], +m[4]], rest = m[6] ? +m[6] : 0;
  const ex = op === '+' ? a + b : op === '−' ? a - b : op === '·' ? a * b : Math.floor(a / b), exRest = op === ':' ? a % b : 0;
  if (ex !== r || exRest !== rest) return 1;
  const q = /Wie viele (\w+)/.exec(card), ans = /Antwort:\s*(?:\D*?)(\d+) (\w+)/.exec(card);
  if (q && ans) { const stem = (w) => w.toLowerCase().replace(/(en|n|e|s)$/, ''); if (stem(ans[2]) !== stem(q[1]) && !/Plätze|Karten/.test(ans[2])) return 2;
    if (/brauchen/.test(card) && rest > 0 && +ans[1] === r) return 2;
    if (/brauchen/.test(card) && rest > 0 && +ans[1] !== r + 1) return '#boats-wrong'; if (!/brauchen/.test(card) && +ans[1] !== r) return '#answer-not-the-result'; }
  if (/Wie viel kosten/.test(card) && !/Antwort:[^€]*\d+ €/.test(card)) return 2;
  return 0;
}
/** what a net of rectangles [x,y,w,h] folds into: six equal squares are rolled as cube cells; otherwise a strip of four
 *  faces in one column with one flap on each side, each flap beside a face of its height and as wide as the strip's other
 *  faces are high, folds into a box; anything else into nothing */
function foldKind(faces) {
  if (faces.every(([, , w, h]) => w === h && w === faces[0][2])) { const s = faces[0][2]; return { kind: rollNet(faces.map(([x, y]) => [x / s, y / s])) ? 'cube' : 'bad' }; }
  const byCol = {}; faces.forEach((f) => { const k = f[0] + ',' + f[2]; (byCol[k] = byCol[k] || []).push(f); });
  const col = Object.values(byCol).find((g) => g.length === 4); if (!col) return null;
  const strip = col.slice().sort((p, q) => p[1] - q[1]), X = strip[0][0], Wd = strip[0][2];
  for (let i = 1; i < 4; i++) if (strip[i][1] !== strip[i - 1][1] + strip[i - 1][3]) return { kind: 'bad' };
  if (strip[0][3] !== strip[2][3] || strip[1][3] !== strip[3][3]) return { kind: 'bad' };
  const flaps = faces.filter((f) => !strip.includes(f)); if (flaps.length !== 2) return { kind: 'bad' };
  if (flaps.filter((f) => f[0] + f[2] === X).length !== 1 || flaps.filter((f) => f[0] === X + Wd).length !== 1) return { kind: 'bad' };
  for (const f of flaps) { const host = strip.find((s) => s[1] === f[1] && s[3] === f[3]); if (!host) return { kind: 'bad' }; const i = strip.indexOf(host), other = strip[(i + 1) % 4]; if (f[2] !== other[3]) return { kind: 'bad' }; }
  return { kind: 'box', dims: [Wd, strip[0][3], strip[1][3]].sort((p, q) => p - q).join(',') };
}
// the table nearest above an item: rows of cell texts
function tableBefore($, it) {
  let t = null; $('table.mc-tab').each((i, e) => { if ($(e).index() >= 0 && $.contains($.root()[0], e)) { const pos = $('*').index(e), ip = $('*').index(it[0]); if (pos < ip) t = e; } });
  return t ? $(t).find('tr').map((i, r) => [$(r).find('th,td').map((j, c) => norm($(c).text())).get()]).get() : null;
}
const cardOf = ($, it, sel) => { let p = it; for (let k = 0; k < 6; k++) { p = p.parent(); if (!p.length) break; if (p.find(sel).length) return p; } return null; };
const clock = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')} Uhr`;
const TABLE = new Set(['where', 'mark', 'cmark', 'askable', 'kind', 'reason', 'why', 'mirrorplace', 'change', 'rule', 'word', 'notshown']);
function expect(calc, ctx) {
  const m = /^([a-z0-9]+):(.*)$/s.exec(calc);
  if (!m) {
    if (/^[\d(]/.test(calc) || /^(floor|ceil)\(/.test(calc)) { const v = evalExpr(calc); return { want: String(v), kind: 'own' }; }
    if (calc === 'mirrorplace') return { want: 'auf die Spiegelachse', kind: 'table' };
    return null;
  }
  const [, p, rest] = m, a = rest.split(':');
  const own = (want) => ({ want: String(want), kind: TABLE.has(p) ? 'table' : 'own' });
  const idx = (i) => ({ want: i, how: 'idx', kind: 'own' });
  const { $, it, texts } = ctx;
  switch (p) {
    // Vorschule
    case 'bm': { const c = cardOf($, it, 'svg[data-mc-art="bodymeasure"]'); const n = c ? Number(c.find('svg[data-mc-art="bodymeasure"]').first().attr('data-mc-n')) : NaN; return own(n === Number(a[0]) ? n : '#picture-shows-' + n); }
    case 'longer': { const [x, y] = a[0].split(',').map(Number), ns = it.find('svg[data-mc-art="bodymeasure"]').map((j, e) => Number($(e).attr('data-mc-n'))).get(); if (ns.join() !== `${x},${y}`) return own('#pictures-' + ns.join()); return x === y ? own('#same') : idx(x > y ? 0 : 1); }
    case 'most6': { const c = a[0].split(',').map(Number), w = argmaxUnique(c); return own(w < 0 ? '#two-most' : `die ${w + 1}`); }
    case 'samemost': { const x = argmaxUnique(a[0].split(',').map(Number)), y = argmaxUnique(a[1].split(',').map(Number)); return own(x < 0 || y < 0 ? '#two-most' : x === y ? 'ja' : 'nein'); }
    case 'ispat': return own(rest.split('|').map((s) => (isPattern(s) ? '1' : '0')).join(''));
    // Klasse 1
    case 'more': { const v = a[0].split(',').map(Number); return own(v[0] === v[1] ? '#same' : VAL(Math.max(...v))); }
    case 'eqsum': { const [l, r] = rest.split('|').map((x) => evalExpr(x)); return own(l === r ? 'gleich viel' : 'nicht gleich viel'); }
    case 'see': { const [x, y] = a[0].split(',').map(Number), reads = seeReads(x, y), cards = a[1].split('|').map((o) => o.split(' und ').map(Number));
      if (cards.some((c) => c.reduce((s, v) => s + v, 0) !== x + y)) return own('#a-card-with-another-total');   // every card the same number: only the way of seeing decides
      const fit = cards.map((c, j) => [c.slice().sort((p, q) => p - q).join(','), j]).filter(([k]) => reads.has(k)); return fit.length === 1 ? idx(fit[0][1]) : own('#cards-fitting-' + fit.length); }
    case 'between': { const sh = (ctx.page('[data-mc-shelf]').first().attr('data-mc-shelf') || '').split(','), r = Number(a[0]), row = [0, 1, 2].map((c) => sh[r * 3 + c]); if (row.some((x) => !x || x === '-')) return own('#row-not-full'); return own(row[1]); }
    case 'digit': { const hows = a[1].split(','), ok = hows.indexOf('ok'), arts = it.find('svg[data-mc-art="digit"]').map((j, e) => $(e).attr('data-mc-how')).get(); if (arts.length && arts.join() !== hows.join()) return own('#pictures-' + arts.join()); return hows.filter((h) => h === 'ok').length === 1 ? idx(ok) : own('#ok-' + hows.filter((h) => h === 'ok').length); }
    case 'strokes': return own(a[0]);
    case 'shelf': { const sh = (ctx.page('[data-mc-shelf]').first().attr('data-mc-shelf') || '').split(','), [r, c] = a[0].split(',').map(Number), [dr, dc] = a[1].split(',').map(Number), x = sh[(r + dr) * 3 + (c + dc)]; return own(x && x !== '-' ? x : '#empty'); }
    case 'where': { const c = cardOf($, it, 'svg[data-mc-art="scene"]'); const w = c ? c.find('svg[data-mc-art="scene"]').first().attr('data-mc-where') : null; return own(w === a[0] ? w : '#scene-shows-' + w); }
    // Klasse 2
    case 'cube': { const d = a[0].split(',').map(Number), c = cardOf($, it, 'svg[data-mc-art="isobox"]'), dims = c ? c.find('svg[data-mc-art="isobox"]').first().attr('data-mc-dims') : null; if (dims !== a[0]) return own('#box-' + dims); return own(d[0] === d[1] && d[1] === d[2] ? 'ein Würfel' : 'kein Würfel'); }
    case 'ekf': return own(POLY[a[0]][Number(a[1])]);
    case 'truth': return own(a[0] in TRUTH_OWN ? (TRUTH_OWN[a[0]] ? 'stimmt' : 'stimmt nicht') : '#unknown-statement');
    case 'sq': { const [x, y, z] = a[0].split(',').map(Number); return own(x === y && y === z ? 6 : 2 * ((x === y) + (x === z) + (y === z))); }
    case 'bigger': { const [n1, c1] = a[0].split(','), [n2, c2] = a[1].split(','); return own(+c1 === +c2 ? '#same' : +c1 < +c2 ? n1 : n2); }
    case 'reason': return own('Ein Zentimeter ist bei jedem Lineal gleich lang.');
    case 'vn': return own(VORNACH_OWN[a[0]] || '#unknown');
    case 'mark': case 'cmark': return own(ctx.key); // label items: the numbered part is checked on the contact sheet
    case 'askable': return own(ctx.key);
    case 'val': { const T = tableBefore($, it), row = T && T.find((r) => r[0] === a[0]); if (row) return own(row[1]); const ch = ctx.page('svg[data-mc-labels]').filter((j, e) => $(e).attr('data-mc-labels').split(',').includes(a[0])).first(); return ch.length ? own(ch.attr('data-mc-values').split(',')[ch.attr('data-mc-labels').split(',').indexOf(a[0])]) : own('#no-data'); }
    case 'diff': { const vv = (k) => { const ch = ctx.page('svg[data-mc-labels]').filter((j, e) => $(e).attr('data-mc-labels').split(',').includes(k)).first(); if (ch.length) return Number(ch.attr('data-mc-values').split(',')[ch.attr('data-mc-labels').split(',').indexOf(k)]); const T = tableBefore($, it), row = T && T.find((r) => r[0] === k); return row ? Number(row[1]) : NaN; }; return own(Math.abs(vv(a[0]) - vv(a[1]))); }
    case 'kind': if (/^[sb]$/.test(a[0])) { const c = cardOf($, it, 'svg[data-mc-art$="chart"]'), art = c ? c.find('svg[data-mc-art$="chart"]').first().attr('data-mc-art') : null; return own(art === (a[0] === 's' ? 'colchart' : 'hbarchart') ? (a[0] === 's' ? 'Säulendiagramm' : 'Balkendiagramm') : '#chart-' + art); } return own(a[0]);
    case 'mostcat': { const cats = a[0].split('/'), v = a[1].split(',').map(Number), w = argmaxUnique(v); return own(w < 0 ? '#two-most' : cats[w]); }
    case 'wb': return own(WB_OWN[a[0]] || '#unknown');
    case 'r10': return own(r10(Number(a[0])));
    case 'est': { const mm = /^(\d+)([+-])(\d+)$/.exec(rest); return own(mm[2] === '+' ? r10(+mm[1]) + r10(+mm[3]) : r10(+mm[1]) - r10(+mm[3])); }
    case 'dist': { const mm = /^(\d+)([+-])(\d+)$/.exec(rest), ex = mm[2] === '+' ? +mm[1] + +mm[3] : +mm[1] - +mm[3], es = mm[2] === '+' ? r10(+mm[1]) + r10(+mm[3]) : r10(+mm[1]) - r10(+mm[3]); return own(Math.abs(ex - es)); }
    case 'check': { const mm = /^(\d+)([+-])(\d+)=(\d+)$/.exec(rest); const ex = mm[2] === '+' ? +mm[1] + +mm[3] : +mm[1] - +mm[3], big = ctx.id.startsWith('G3'), R = big ? r100 : r10, es = mm[2] === '+' ? R(+mm[1]) + R(+mm[3]) : R(+mm[1]) - R(+mm[3]);
      if (ex === +mm[4] && big && Math.abs(ex - es) > 50) return own('#right-but-far-from-the-estimate');   // the Überschlag would call a right result wrong
      return own(ex === +mm[4] ? 'kann stimmen' : Math.abs(+mm[4] - es) >= (big ? 100 : 20) ? 'kann nicht stimmen' : '#unclear'); }
    case 'cupmiss': { const n = +a[0], rep = a[1] === '1', key = (x) => x.split('').sort().join(''), shown = new Set(a[2].split(',').map(key)), opts = a[3].split(',');
      const fit = opts.map((o, j) => [o, j]).filter(([o]) => (rep || o[0] !== o[1]) && !shown.has(key(o)) && +o[0] < n && +o[1] < n); return fit.length === 1 ? idx(fit[0][1]) : own('#fitting-' + fit.length); }
    case 'cups': { const n = +a[0]; return own(a[1] === '1' ? (n * (n + 1)) / 2 : (n * (n - 1)) / 2); }
    case 'outfit': { const [s, h] = a[0].split(','); return own(`${ADJ_N[s]} T-Shirt und ${ADJ_F[h]} Hose`); }
    case 'complete': case 'missing': case 'double': { if (p === 'double' && /^\d/.test(a[0])) { if (a[2] !== undefined && !(+a[0] - +a[2] > 2 * (+a[1] - +a[2]))) return own('#column-does-not-look-double'); return own(+a[0] > 2 * +a[1] ? 'ja' : 'nein'); }
      const lists = ctx.page('[data-mc-list]').map((j, e) => { const [nm, L] = $(e).attr('data-mc-list').split(':'); return { nm, L: L.split(',') }; }).get();
      const shirts = new Set(), hose = new Set(); lists.forEach((l) => l.L.forEach((x) => { const [s, h] = x.split('+'); shirts.add(s); hose.add(h); }));
      const all = []; for (const s of shirts) for (const h of hose) all.push(`${s}+${h}`);
      const full = lists.filter((l) => all.every((x) => l.L.includes(x)) && new Set(l.L).size === l.L.length);
      if (p === 'complete') return own(full.length === 1 ? full[0].nm : '#complete-' + full.length);
      const bad = lists.find((l) => l.nm === a[0]); if (!bad) return own('#no-list');
      const res = p === 'missing' ? all.filter((x) => !bad.L.includes(x)) : all.filter((x) => bad.L.filter((y) => y === x).length > 1);
      return own(res.length === 1 ? `${ADJ_N[res[0].split('+')[0]]} T-Shirt und ${ADJ_F[res[0].split('+')[1]]} Hose` : '#found-' + res.length); }
    case 'word': if (/^[+\-*/]$/.test(a[0])) return own(OPWORD[a[0]]); if (/^\d+$/.test(a[0])) { const w = numWordOwn(Number(a[0])); return own(germanNumber(w) === Number(a[0]) ? w : '#word'); } return own(a[0]);
    // Klasse 3
    case 'eur': return own(eurc(evalExpr(rest)));
    case 'rule': return own({ doppelt: 'doppelt so viel', dreimal: 'dreimal so viel', halb: 'halb so viel' }[a[0]] || '#rule');
    case 'cheaper': { const pack = +a[0], single = evalExpr(a[1]), n = a[1].split('*')[1]; return own(pack === single ? '#same' : single < pack ? `${n} einzeln` : `die ${n}er-Packung`); }
    case 'cut': { const ch = ctx.page('svg[data-mc-art="colchart"]').filter((j, e) => $(e).attr('data-mc-values') !== 'leer'); const cutI = ch.map((j, e) => (Number($(e).attr('data-mc-min')) > 0 ? j : -1)).get().filter((x) => x >= 0); return own(cutI.length === 1 ? `Diagramm ${'AB'[cutI[0]]}` : '#cut-' + cutI.length); }
    case 'why': return own('Die Achse fängt nicht bei 0 an.');
    case 'notshown': return null;
    case 'morekids': return own(+a[0] === +a[1] ? '#same' : +a[0] > +a[1] ? 'ja' : 'nein');
    case 'rep': { const c = cardOf($, it, '[data-mc-hze],svg[data-mc-art="numline"]'); if (!c) return own('#no-picture'); const h = c.find('[data-mc-hze]').first(); if (h.length) { const [x, y, z] = h.attr('data-mc-hze').split(',').map(Number); return own(100 * x + 10 * y + z); } return own(c.find('svg[data-mc-art="numline"]').first().attr('data-mc-at')); }
    case 'odd': { const v = a[0].split(','), w = v.map((x, j) => [x, j]).filter(([x]) => v.filter((y) => y === x).length === 1); return own(w.length === 1 ? `Bild ${w[0][1] + 1}` : '#odd-' + w.length); }
    case 'which': return own(SOLIDNAME[a[0]]);
    case 'tip': return own(a[0].split(',').map((k) => (TIP.has(k) ? '1' : '0')).join(''));
    case 'roll': return own(a[0].split(',').map((k) => (ROLLS.has(k) ? '1' : '0')).join(''));
    case 'poly': return own(POLY[a[0]][Number(a[1])]);
    case 'sticks': { const L = a[0].split(',').map(Number); return own(4 * L.filter((x) => x === Number(a[1])).length); }
    case 'netof': { const nets = rest.split('|').map((x) => parsePts(x)), ok = nets.map((c, j) => [rollNet(c), j]).filter(([r]) => r); return ok.length === 1 ? own(`Figur ${ok[0][1] + 1}`) : own('#nets-' + ok.length); }
    case 'cong': { const A1 = parsePts(a[0]), B1 = parsePts(a[1]); const imgs = []; let q = A1; for (let r = 0; r < 4; r++) { imgs.push(normKey(q), normKey(G.flip(q))); q = G.rot(q); } return own(imgs.includes(normKey(B1)) ? 'ja' : 'nein'); }
    case 'foldto': { const faces = a[0].split(';').map((f) => f.split(',').map(Number)), kinds = a[3].split(','), fk = foldKind(faces); if (!fk) return null;
      if (fk.kind === 'box' && fk.dims !== a[2].split(',').map(Number).sort((p, q) => p - q).join(',')) return own('#box-of-other-size-' + fk.dims); const w = kinds.indexOf(fk.kind); return w < 0 ? own('#folds-to-' + fk.kind) : idx(w); }
    case 'mirror': case 'mirrorok': { const f = parsePts(a[0]), ax = Number(a[1]), img = normKey(f.map(([px, py]) => [2 * ax - px, py])) + '|' + Math.min(...f.map(([px]) => 2 * ax - px)) + ',' + Math.min(...f.map(([, py]) => py));
      const keyOf = (s) => { const q = parsePts(s); return normKey(q) + '|' + Math.min(...q.map(([px]) => px)) + ',' + Math.min(...q.map(([, py]) => py)); };
      if (p === 'mirrorok') return own(keyOf(a[2]) === img ? 'richtig' : 'falsch');
      const w = a[2].split('|').map((s, j) => [keyOf(s), j]).filter(([k]) => k === img); return w.length === 1 ? own(`Bild ${w[0][1] + 1}`) : own('#mirror-' + w.length); }
    case 'count': if (/^\d/.test(a[0])) return own(a[0].split('/').join('').split('').reduce((s, v) => s + Number(v), 0)); { const T = tableBefore($, it); return own(T ? T.slice(1).reduce((s, r) => s + r.slice(1).filter((x) => x === a[0]).length, 0) : '#no-table'); }
    case 'day': { const T = tableBefore($, it); if (!T) return own('#no-table'); const d = T[0].map((h, j) => [h, j]).filter(([, j]) => j > 0 && T.slice(1).some((r) => r[j] === a[0])); const DAYW = { Mo: 'Montag', Di: 'Dienstag', Mi: 'Mittwoch', Do: 'Donnerstag', Fr: 'Freitag' }; return own(d.length === 1 ? DAYW[d[0][0]] || d[0][0] : '#days-' + d.length); }
    case 'cell': { const T = tableBefore($, it); return own(T ? T[Number(a[1]) + 1][Number(a[0]) + 1] : '#no-table'); }   // cell:day:hour; rows are the hours, columns the days
    case 'gt': return own(+a[0] > +a[1] ? 'stimmt' : 'stimmt nicht');
    case 'next': { const d = a[0].split(',').map(Number), t0 = Number(a[1]), nx = d.filter((x) => x >= t0).sort((x, y) => x - y)[0]; return own(nx === undefined ? '#none' : clock(nx)); }
    case 'expect': { const [r, b] = a[0].split(',').map(Number); return own(r === b ? '#same' : r > b ? 'rot' : 'blau'); }
    case 'fits': { const [r, b] = a[0].split(',').map(Number), k = Number(a[1]); return own(k === 10 || r === b ? '#unclear' : (k > 10) === (r > b) ? 'ja' : 'nein'); }
    case 'bags': { const [r1, b1] = a[0].split(',').map(Number), [r2, b2] = a[1].split(',').map(Number), x = r1 * (r2 + b2), y = r2 * (r1 + b1); return own(x === y ? '#same' : x > y ? 'Säckchen A' : 'Säckchen B'); }
    case 'change': return own(a[0] === 'blue' ? 'mehr blaue Kugeln hineinlegen' : 'mehr rote Kugeln hineinlegen');
    case 'plan': return own(a[0].split('/').join('').split('').map(Number)[Number(a[1])]);
    case 'cubmiss': { const H = a[0].split('/').map((r) => r.split('').map(Number)), cols = H[0].map((_, c) => c).filter((c) => H.some((r) => r[c] > 0)), rows = H.map((_, r) => r).filter((r) => H[r].some((v) => v > 0));
      return own(rows.length * cols.length * Math.max(...H.flat()) - H.flat().reduce((s, v) => s + v, 0)); }
    case 'building': { const plans = it.find('svg[data-mc-plan]').map((j, e) => $(e).attr('data-mc-plan')).get(), w = plans.map((x, j) => [x, j]).filter(([x]) => x === a[0]); return w.length === 1 ? idx(w[0][1]) : own('#buildings-' + w.length); }
    case 'take3': { const v = a[0].split('/').join('').split('').map(Number); return own(v.reduce((s, x) => s + x, 0) - v.filter((x) => x === 3).length); }
    case 'story': { const ops = a[1].split(''), w = ops.map((o, j) => [o, j]).filter(([o]) => o === a[0]); if (w.length !== 1) return own('#stories-' + w.length);
      const st = texts[w[0][1]]; const VERB = { '+': /dazu|steigen \d+ \S+ ein\b|zusammen/, '-': /verkauft|ausgeliehen|steigen \d+ \S+ aus\b|übrig|noch/, '*': /\bjede[rm]?\b/, '/': /verteilt|Gruppen mit je/ }; return VERB[a[0]].test(st) ? idx(w[0][1]) : own('#story-verb'); }
    case 'wdig': return own(Math.floor(evalExpr(a[0]) / 10 ** Number(a[1])) % 10);
    case 'carry': { const s = evalExpr(a[0]); return own(s >= 10 ? `Ich schreibe ${s % 10} Einer und merke mir ${Math.floor(s / 10)} Zehner als Übertrag.` : '#no-carry'); }
    case 'errcol': { const r = evalExpr(a[0]), w = Number(a[1]); let i = 0; while (i < 4 && Math.floor(r / 10 ** i) % 10 === Math.floor(w / 10 ** i) % 10) i++; return own(i < 4 ? PLACE[i] : '#no-error'); }
    case 'inverse': { const mm = /^(\d+)([+\-*/])(\d+)$/.exec(a[0]), x = +mm[1], y = +mm[3], r = evalExpr(a[0]); const inv = { '+': `${r} − ${y}`, '-': `${r} + ${y}`, '*': `${r} : ${y}`, '/': `${r} · ${y}` }[mm[2]]; return own(inv); }
    case 'chain': { const parts = a[0].split('='); const vals = parts.map((x) => evalExpr(x)); return own(vals.every((v) => v === vals[0]) ? 'richtig' : 'falsch'); }
    case 'verdict': { const v = verdictOwn(ctx.near); return own(typeof v === 'number' ? ['Rechnung und Antwort stimmen.', 'Die Rechnung stimmt nicht.', 'Die Rechnung stimmt, die Antwort passt nicht zur Frage.'][v] : v); }
    case 'bench': { const obj = Object.keys(BENCH_OWN).find((k) => ctx.near.includes(k)); return own(obj ? gfmt(BENCH_OWN[obj]) : '#no-object'); }
    case 'grams': { const c = cardOf($, it, 'svg[data-mc-art="scale"]'), g = c ? c.find('svg[data-mc-art="scale"]').first().attr('data-mc-grams') : null; return own(g === a[0] ? g : '#scale-shows-' + g); }
    case 'kgg': { const g = Number(a[0]); return own(`${Math.floor(g / 1000)} kg ${g % 1000} g`); }
    case 'cmp': return own(+a[0] < +a[1] ? '<' : +a[0] > +a[1] ? '>' : '=');
    case 'pairs': { const n = +a[0]; return own((n * (n - 1)) / 2); }
    case 'perm': { const n = +a[0], k = +a[1]; let v = 1; if (a[2] === '1') v = n ** k; else for (let i = 0; i < k; i++) v *= n - i; return own(v); }
    case 'parts': return own(OPPARTS[a[0]] || '#parts');
    case 'view': return own(VIEW_OWN[a[1]][a[0]]);
    case 'bview': { const v = bviews(a[0]), want = (a[1] === 'top' ? null : v[a[1]]); const opts = it.find('svg[data-mc-cols],svg[data-mc-plan]');
      if (a[1] === 'top') { const top = a[0].split('/').map((r) => r.split('').map((x) => (+x > 0 ? 1 : 0)).join('')).join('/'); const w = opts.map((j, e) => [[$(e).attr('data-mc-top') || '', j]]).get().filter(([x]) => x === top); return w.length === 1 ? idx(w[0][1]) : null; }
      const w = opts.map((j, e) => [[$(e).attr('data-mc-cols'), j]]).get().filter(([x]) => x === want.join(',')); return w.length === 1 ? idx(w[0][1]) : own('#views-' + w.length); }
    case 'fromviews': { // the two views shown are the solid's own; exactly one option has both views
      if (a[2] !== undefined && a[2] !== `${VIEW_OWN.o[a[0]]}|${VIEW_OWN.v[a[0]]}`) return own('#views-' + a[2]);
      const fit = a[1].split(',').filter((k) => VIEW_OWN.o[k] === VIEW_OWN.o[a[0]] && VIEW_OWN.v[k] === VIEW_OWN.v[a[0]]); return own(fit.length === 1 ? SOLIDNAME[a[0]] : '#solids-fitting-' + fit.length); }
    case 'rel': return own({ senk: 'senkrecht', senkrecht: 'senkrecht', par: 'parallel', parallel: 'parallel', schraeg: 'keins von beiden' }[a[0]] || '#rel');
    case 'perp': { const an = a[0].split(',').map(Number), w = an.map((x, j) => [x, j]).filter(([x]) => x % 180 === 90); const c = cardOf($, it, 'svg[data-mc-art="linefan"]'); if (c && c.find('svg[data-mc-art="linefan"]').attr('data-mc-angles') !== a[0]) return own('#fan-differs'); return own(w.length === 1 ? 'abc'[w[0][1]] : '#perp-' + w.length); }
    case 'right': return own(rightAnglesOf(parsePts(a[0])));
    default: return null;
  }
}

/* ================================================================ 2b. the fault classes of the 2026-12-17 review */
const KIDS = ['Mia', 'Ben', 'Lea', 'Tom', 'Emma', 'Paul', 'Ella', 'Finn'];
/** one closed item: second defensible answers, a cuboid of the drawn building, the tip arrows, numeric answers for the spread */
function itemFaults(f, $, it, PN, name, calc, pfx, opts, rights, T) {
  const texts = opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get();
  if (calc === 'which:wuerfel' && texts.includes('Quader')) f.push(`${PN} ${name}: a second answer: the Würfel clue offers the Quader (every Würfel is a Quader)`);
  if (pfx === 'storyop' && /\bje\b/.test(norm(it.parent().text())) && texts.some((x) => /\+/.test(x))) f.push(`${PN} ${name}: a second answer: a plus beside the «je» story (${texts.join(' | ')})`);
  if (pfx === 'cuboid' || pfx === 'cubmiss') { const b = it.parents().filter((j, e) => $(e).find('svg[data-mc-art="building"]').length).first().find('svg[data-mc-art="building"]').first(); if (b.attr('data-mc-plan') !== calc.split(':')[1]) f.push(`${PN} ${name}: ${calc} is not the drawn building (${b.attr('data-mc-plan')})`); }
  if (pfx === 'tip') { const ar = it.parents().filter((j, e) => $(e).find('svg[data-mc-art="tiparrows"]').length).first().find('svg[data-mc-art="tiparrows"]').first(); if (ar.attr('data-mc-tips') !== calc.split(':')[2]) f.push(`${PN} ${name}: the arrows show «${ar.attr('data-mc-tips')}», the key tips «${calc.split(':')[2]}»`); }
  if (pfx === 'rank') { const vs = calc.split(':')[1].split(',').map(Number); if (vs.length >= 3 && (vs.every((v, i) => !i || v > vs[i - 1]) || vs.every((v, i) => !i || v < vs[i - 1]))) f.push(`${PN} ${name}: the row to order is already in order (${vs.join(', ')})`); }
  // numeric single-choice items: the right value and its side among the options
  if (opts.length >= 3 && rights.length === 1 && texts.every((x) => /^\d+$/.test(x)) && T) {
    const g = `${name.replace(/\d+$/, '')}|${opts.length}`, vs = texts.map(Number), r = vs[rights[0]];
    (T.vals[g] = T.vals[g] || []).push(r); (T.side[g] = T.side[g] || []).push(r === Math.min(...vs) ? 'min' : r === Math.max(...vs) ? 'max' : 'mid');
    { const gp = name.replace(/[a-z]+$/, "") + "|" + opts.length; (T.page[gp] = T.page[gp] || []).push(r); }
  }
}
/* ---------------------------------------------------------------- the fault classes of the 2026-12-20 fix round (REVIEW-MATHC4) */
/** (2) an option that is right too: the answer's own wider or narrower word, or the outline of the view beside it */
const ALSO_RIGHT = { Kopfzeile: ['Zeile'], Achse: ['Beschriftung'], Kreis: ['Kreis mit Punkt'], 'Kreis mit Punkt': ['Kreis'], Quadrat: ['Quadrat mit Kreuz'], 'Quadrat mit Kreuz': ['Quadrat'] };
/** (5) the numbers of the world as they are: a Grundschule, a tower, children's hands, a cut chart, a zoo, packs, a week */
const WEEK_OWN = { Deutsch: [6, 7], Mathe: [5, 5], Sachunterricht: [3, 4], Sport: [3, 3], Kunst: [1, 2], Religion: [2, 2], Musik: [1, 2], Englisch: [2, 2] };
function realismFaults(id, child, $) {
  const f = []; let m;
  if ((m = /In der Schule lernen (\d+) Kinder/.exec(child)) && +m[1] > 400) f.push(`a Grundschule with ${m[1]} children`);
  if ((m = /Der Turm ist (\d+) m hoch/.exec(child)) && +m[1] > 400) f.push(`a tower of ${m[1]} m`);
  for (const x of child.matchAll(/mit (\d+) (?:Spannen|Füßen), \w+ (?:braucht|mit) (\d+) (?:Spannen|Füße)/g)) if (Math.max(+x[1], +x[2]) / Math.min(+x[1], +x[2]) > 1.3) f.push(`two children's spans or feet ${x[1]} and ${x[2]} (hands differ by a third at most)`);
  for (const x of child.matchAll(/(\w+) Spanne ist (\d+) cm lang/g)) if (x[1] === 'Papas' ? +x[2] < 18 : +x[2] < 12 || +x[2] > 16) f.push(`${x[1]} Spanne of ${x[2]} cm`);
  if (id === 'G3-281') $('svg[data-mc-art="colchart"]').each((i, e) => { const v = String($(e).attr('data-mc-values') || '').split(',').map(Number); if (v.reduce((a, b) => a + b, 0) > 400) f.push(`${v.reduce((a, b) => a + b, 0)} children in one Grundschule survey`); });
  if (BAND(id) === 'G2') $('[data-c3-opt]').each((i, o) => { const v = $(o).attr('data-c3-opt'); if (/^\d+$/.test(v) && +v > 100) f.push(`the option ${v} in Klasse 2 (Zahlenraum bis 100)`); });
  if ((m = /Kind (\d+) €/.exec(child)) && +m[1] < 5) f.push(`a zoo ticket of ${m[1]} € for a child`);
  if ((m = /Erwachsener? (\d+) €/.exec(child)) && +m[1] < 10) f.push(`a zoo ticket of ${m[1]} € for an adult`);
  if ((m = /am Vormittag (\d+) Waffeln verkauft, am Nachmittag (\d+)/.exec(child)) && +m[1] + +m[2] > 200) f.push(`${+m[1] + +m[2]} Waffeln at a school fair`);
  for (const x of child.matchAll(/(?:(\d+) kg(?: (\d+) g)?|(\d+) g) (Mehl|Zucker|Reis)\b/g)) { const g = x[3] ? +x[3] : +x[1] * 1000 + (+x[2] || 0); if (g % 500) f.push(`${x[0]} (${x[4]} comes in packs of 500 g)`); }
  $('table.mc-tab').each((i, e) => { const rows = $(e).find('tr').map((j, r) => [$(r).find('th,td').map((k, c) => norm($(c).text())).get()]).get(); if (!rows.length || rows[0][1] !== 'Mo') return;
    const cnt = {}; for (let d = 1; d < rows[0].length; d++) { const col = rows.slice(1).map((r) => r[d]); col.forEach((x, h) => { cnt[x] = (cnt[x] || 0) + 1; if (col.indexOf(x) !== h && col[h - 1] !== x) f.push(`${x} twice on ${rows[0][d]} without a double lesson`); }); }
    for (const [sub, [lo, hi]] of Object.entries(WEEK_OWN)) if (rows.length === 6 && ((cnt[sub] || 0) < lo || (cnt[sub] || 0) > hi)) f.push(`${cnt[sub] || 0} lessons of ${sub} in a week of Klasse 3`); });
  return f;
}
/** (6) the same task twice on one page: one calculation in two cards (labels and judgements excepted) */
const SAME_OK = /^(why|vn|askable|chance|fair|angle|sign|expect|where|mark|cmark|kind|word|rule|reason|truth|tick|which|view|wb|notshown|change)\b/;
/** (7) a Tipp or heading that names what the page does not have */
const TIPP_NEEDS = [[/Rätsel/, (child) => /Rätsel/.test(child), 'a Rätsel']];
/** a figure of grid cells up to turning, flipping and moving (the same figure drawn elsewhere is the same task) */
function canonCells(str) {
  const P = str.split(';').filter(Boolean).map((x) => x.split(',').map(Number)); let best = null;
  for (const [sx, sy, sw] of [[1, 1, 0], [1, -1, 0], [-1, 1, 0], [-1, -1, 0], [1, 1, 1], [1, -1, 1], [-1, 1, 1], [-1, -1, 1]]) {
    const Q = P.map(([x, y]) => (sw ? [sy * y, sx * x] : [sx * x, sy * y])), mx = Math.min(...Q.map((q) => q[0])), my = Math.min(...Q.map((q) => q[1]));
    const k = Q.map(([x, y]) => `${x - mx},${y - my}`).sort().join(';'); if (best === null || k < best) best = k; }
  return best;
}
/** (1) the same answers on two copies: the whole page, or one item that varies over the copies but repeats from one copy to the next */
function copyFaults(name, vecs) {
  const f = [], pairs = []; for (let i = 0; i + 1 < vecs.length; i += 2) pairs.push([vecs[i], vecs[i + 1]]);
  if (pairs.length < 20) return f;
  const whole = pairs.filter(([x, y]) => Object.keys(x).length > 1 && JSON.stringify(x) === JSON.stringify(y)).length / pairs.length;
  if (whole > 0.1) f.push(`${name}: copies 1 and 2 carry the same answers in ${(whole * 100).toFixed(0)} % of copy pairs`);
  const items = new Set(vecs.flatMap((v) => Object.keys(v)));
  for (const it of items) { if (!it.startsWith('?')) continue; const vals = new Set(vecs.map((v) => v[it]).filter((x) => x !== undefined)); if (vals.size < 2) continue;
    const both = pairs.filter(([x, y]) => x[it] !== undefined && y[it] !== undefined), same = both.filter(([x, y]) => x[it] === y[it]).length;
    if (both.length >= 20 && same / both.length > Math.max(0.7, 0.5 + THR(0.5, both.length))) f.push(`${name}: item ${it.slice(1)} has the same answer on both copies in ${((same / both.length) * 100).toFixed(0)} % of copy pairs`); }
  return f;
}
/** the page as a whole: codes, notation, task numbers, duplicates, grade content, neutral wording, level promises */
function wholePageFaults(id, lv, built, PN) {
  const f = [], $ = cheerio.load(built.html, null, false), $c = cheerio.load(built.html.replace(/></g, '> <'), null, false); $c('style,script').remove();
  const child = norm($c.root().text());
  const tp = built.extra.filter((x) => /data-c3-teacherpage|Lehrkraft/.test((x.bodyHtml || '') + (x.title || '')));
  const teach = norm(tp.map((x) => cheerio.load((x.bodyHtml || '').replace(/></g, '> <'), null, false).root().text()).join(' '));
  const all = child + ' ' + teach;
  // internal codes: [[ , snake_case, camelCase, raw view codes, cell lists
  const CODE = /\[\[|\b[a-z]+_[a-z]+\b|\b[a-z]+[A-Z][a-z]+\b|\b(kreispunkt|hochrechteck|quadratx|wuerfel|schraeg)\b|\d+,\d+;\d+,\d+|\[\d+(,\d+)+\]/;
  if (CODE.test(all)) f.push(`${PN}: an internal code on the page («${(CODE.exec(all) || [''])[0]}»)`);
  // notation: 7.35 Uhr, 18 : 9
  if (/\d:\d\d Uhr/.test(all)) f.push(`${PN}: a time written with a colon («${/\d+:\d\d Uhr/.exec(all)[0]}», write 7.35 Uhr)`);
  if (/\d: \d|\d :\d/.test(child)) f.push(`${PN}: a division sign without its spaces («${/\d+ ?: ?\d+/.exec(child)[0]}»)`);
  // task numbers: every item carries the number of the heading it stands under
  let sec = 1; $('.c3-num, [data-c3-item]').each((i, e) => { if ($(e).is('.c3-num')) { sec = Number(norm($(e).text())) || sec; return; } const n = Number((/^(\d+)/.exec($(e).attr('data-c3-item')) || [])[1]); if (n !== sec) f.push(`${PN}: item ${$(e).attr('data-c3-item')} stands under task ${sec}`); });
  // the same task twice on a page (same calculation, same card text, same pictures)
  const seen = new Map();
  $('[data-c3-item][data-mc-calc], [data-c3-item]:has([data-mc-calc])').each((i, e) => { const it = $(e), calc = it.attr('data-mc-calc') || it.find('[data-mc-calc]').first().attr('data-mc-calc'); if (/^(why|vn|askable|chance|fair|angle|sign|expect)\b/.test(calc)) return;
    const card = it.parent().parent(), cl = cheerio.load($.html(card) || '', null, false); cl('[data-c3-opt]').remove(); cl('[data-c3-item]').removeAttr('data-c3-item').removeAttr('data-c3-key'); const k = calc + '|' + cl.html(); if (seen.has(k) && seen.get(k + '#card') !== card[0]) f.push(`${PN}: the same task twice (${seen.get(k)} and ${it.attr('data-c3-item')}: ${calc.slice(0, 40)})`); else if (!seen.has(k)) { seen.set(k, it.attr('data-c3-item')); seen.set(k + '#card', card[0]); } });
  // grade content
  if (BAND(id) === 'G1' && (/Hunderter(feld|tafel)/.test(all) || /data-mc-art="field100"/.test(built.html))) f.push(`${PN}: a Hunderterfeld in Klasse 1`);
  if (BAND(id) === 'G2' && /Geodreieck/.test(all)) f.push(`${PN}: the Geodreieck in Klasse 2`);
  if (BAND(id) === 'G2' && /\b\d+ (kg|g)\b|Kilogramm|\bGramm\b|\bwiegt\b/.test(all)) f.push(`${PN}: weights in Klasse 2 («${(/\b\d+ (kg|g)\b|Kilogramm|\bGramm\b|\bwiegt\b/.exec(all) || [''])[0]}»)`);
  if (BAND(id) === 'K') $('[data-c3-opt]').each((i, o) => { const v = $(o).attr('data-c3-opt'); if (/^\d+$/.test(v) && Number(v) > 10) f.push(`${PN}: the number ${v} on a Vorschule page (Zahlen bis 10)`); });
  // wording that gives the answer: a pronoun before Strecke / Gerade / Strahl
  $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]').map((j, x) => $(x).attr('data-c3-opt')).get(); if (o.some((x) => /^(Strecke|Gerade|Strahl)$/.test(x)) && /(^|\. )(Sie|Er|Es) (hat|ist|geht)\b/.test(norm($(e).parent().text()))) f.push(`${PN}: a pronoun gives the line word away («${norm($(e).parent().text()).slice(0, 40)}»)`); });
  // a child at two tables (one question, two answers)
  if (id === 'G2-965') { const tabs = $('svg[data-mc-art="tabletop"]').map((i, sv) => $(sv).find('text').map((j, x) => norm($(x).text())).get().join(' ')).get(); for (const k of KIDS) if (tabs.filter((x) => new RegExp('\\b' + k + '\\b').test(x)).length > 1) f.push(`${PN}: ${k} sits at two tables`); }
  // (2) a second answer among the options
  $('[data-c3-item]').each((i, e) => { if ($(e).attr('data-c3-multi') !== undefined) return; const tx = $(e).find('[data-c3-opt]').map((j, x) => norm($(x).attr('data-c3-opt'))).get(), r = norm($(e).attr('data-c3-key') || ''); for (const y of ALSO_RIGHT[r] || []) if (tx.includes(y)) f.push(`${PN}: a second answer: «${y}» beside «${r}» (${$(e).attr('data-c3-item')})`); });
  // (3) number marks in a picture that overlap (their centres are stamped)
  $('[data-mc-markat]').each((i, e) => { const m = $(e).attr('data-mc-markat').split(';').filter(Boolean).map((x) => [x.split('@')[0], ...x.split('@')[1].split(',').map(Number)]);
    for (let p = 0; p < m.length; p++) for (let q = p + 1; q < m.length; q++) if (Math.hypot(m[p][1] - m[q][1], m[p][2] - m[q][2]) < 24) f.push(`${PN}: the marks ${m[p][0]} and ${m[q][0]} overlap (${Math.round(Math.hypot(m[p][1] - m[q][1], m[p][2] - m[q][2]))} px apart)`); });
  // (5) numbers as they really are
  realismFaults(id, child, $).forEach((x) => f.push(`${PN}: unrealistic: ${x}`));
  // (6) one calculation in two cards
  { const at = new Map(), figs = new Map(); $('[data-c3-item]').each((i, e) => { const it = $(e), calc = it.attr('data-mc-calc') || it.find('[data-mc-calc]').first().attr('data-mc-calc'); if (!calc) return; const cd = it.closest('.l2-card'); if (!cd.length) return; const ci = $('.l2-card').index(cd);
      // a figure of the mirror and congruence tasks: the same figure in two tasks, wherever it is drawn
      const pf = calc.split(':')[0], fl = pf === 'mirror' || pf === 'mirrorok' ? [calc.split(':')[1]] : pf === 'cong' ? calc.split(':').slice(1, 3) : [];
      for (const fg of fl) { const k = canonCells(fg); if (figs.has(k) && figs.get(k) !== ci + '|' + it.attr('data-c3-item')) f.push(`${PN}: the same figure in two tasks (${pf})`); else figs.set(k, ci + '|' + it.attr('data-c3-item')); }
      if (SAME_OK.test(calc)) return;
      // the same calculation with the same story and the same pictures in two cards
      const cl = cheerio.load($.html(cd), null, false); cl('[data-c3-opt]').remove(); const sig = calc + '|' + norm(cl.root().text()) + '|' + cl('svg').map((j, sv) => Object.entries(sv.attribs).filter(([kk]) => /^data-mc-/.test(kk) && kk !== 'data-mc-markat').map(([kk, vv]) => kk + '=' + vv).join(',')).get().join('#');
      if (at.has(sig) && at.get(sig) !== ci) f.push(`${PN}: the same task twice on the page (${calc.slice(0, 60)})`); else at.set(sig, ci); }); }
  // (7) the Tipp names only what the page has
  for (const [re, has, what] of TIPP_NEEDS) if (re.test(teach) && !has(child, $)) f.push(`${PN}: the teacher page speaks of ${what}, the page has none`);
  if (/mit der Tabelle im Kopf/.test(child)) f.push(`${PN}: «mit der Tabelle im Kopf» (a table or the head?)`);
  // the levels step up as designed
  const calcs = $('[data-mc-calc]').map((i, e) => $(e).attr('data-mc-calc')).get(), keys = $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key')).get();
  const P = LEVEL_PROMISE[`${id}|${lv}`]; if (P) { const why = P(calcs, keys, child); if (why) f.push(`${PN}: the level does not do what it promises (${why})`); }
  return f;
}
const sumsOf = (calcs) => calcs.filter((c) => /^\d+[+-]\d+$/.test(c)).map((c) => c.split(/([+-])/));
/** build-waves stops on an exerciseType that topics-taxonomy.json axes['exercise-type'] does not know */
let TAXO = {};
const exTypeFault = (id, t) => (TAXO[t.exerciseType] ? '' : `${id}: the exerciseType «${t.exerciseType}» is not in topics-taxonomy.json axes['exercise-type'] (build-waves stops)`);

/* ================================================================ 2. pages */
const TOLD = {}; // prefix -> counts
function pageFaults(id, lv, built, T) {
  const f = [], $ = cheerio.load(built.html, null, false), PN = `${id} L${lv}`;
  const $t = cheerio.load(built.html, null, false); $t('style,script').remove(); const text = norm($t.root().text());
  if (ENGLISH.test(unquoted(text).replace(/\b(Bus|Start|Ziel)\b/g, ''))) f.push(`${PN}: an English word on the page («${(ENGLISH.exec(unquoted(text)) || [''])[0]}»)`);
  if (/\{|\}|undefined|NaN|\[object/.test(text)) f.push(`${PN}: a placeholder on the page`);
  if (BAND(id) === 'K' && /[+−=×·]/.test(text)) f.push(`${PN}: a calculation sign on a Vorschule page`);
  const ctx = { id, $, page: (sel) => $(sel), key: '', card: '' };
  $('[data-c3-item]').each((i, el) => {
    const it = $(el), name = it.attr('data-c3-item'), key = it.attr('data-c3-key');
    if (key === undefined || key === '') { f.push(`${PN} ${name}: no key`); return; }
    const opts = it.find('[data-c3-opt]'), multi = it.attr('data-c3-multi') !== undefined;
    const rights = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? j : -1)).get().filter((x) => x >= 0);
    if (opts.length && !multi) {
      if (rights.length !== 1) f.push(`${PN} ${name}: ${rights.length} right options`);
      else if (norm($(opts[rights[0]]).attr('data-c3-opt')) !== norm(key)) f.push(`${PN} ${name}: the right option «${$(opts[rights[0]]).attr('data-c3-opt')}» is not the key «${key}»`);
      const texts = opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get();
      if (new Set(texts).size !== texts.length) f.push(`${PN} ${name}: two options read the same`);
      if (rights.length === 1) {
        const g = `${name.replace(/\d+$/, '')}|${opts.length}`;
        (T.pos[g] = T.pos[g] || []).push(rights[0]); (T.sets[g] = T.sets[g] || new Set()).add(texts.join('|'));
        const lens = texts.map((x) => x.length); if (new Set(lens).size > 1) { (T.len[g] = T.len[g] || []).push(lens[rights[0]] === Math.max(...lens) && lens.filter((x) => x === Math.max(...lens)).length === 1 ? 1 : 0); }
      }
    }
    if (multi) { const bits = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? '1' : '0')).get().join(''); if (bits !== key) f.push(`${PN} ${name}: the ticks ${bits} are not the key ${key}`);
      // (1) one picture that is always the exception: per label, how often it is to be ticked
      // (a fact of the thing itself, such as a pyramid's tip, is the same on every copy by nature: not counted)
      if (T && T.lab && !/^(tip|roll):/.test(it.attr('data-mc-calc') || it.find('[data-mc-calc]').first().attr('data-mc-calc') || '')) opts.each((j, o) => { const lb = `${name.replace(/\d+$/, '')}|${norm($(o).attr('data-c3-opt')).replace(/ \(.*\)$/, '')}`; (T.lab[lb] = T.lab[lb] || []).push($(o).attr('data-c3-right') === '1' ? 1 : 0); }); }
    const calcEl = it.is('[data-mc-calc]') ? it : it.find('[data-mc-calc]').first();
    const calc = calcEl.length ? calcEl.attr('data-mc-calc') : null;
    if (!calc) return;
    const pfx = (/^([a-z0-9]+):/.exec(calc) || [, /^(floor|ceil)/.test(calc) || /^[\d(]/.test(calc) ? '#arith' : calc])[1];
    ctx.key = key; ctx.card = norm(it.parent().parent().text()); ctx.near = norm(it.parent().text()); ctx.it = it; ctx.rights = rights; ctx.texts = opts.map((j, o) => norm($(o).attr('data-c3-opt'))).get(); ctx.views = it.find('svg[data-mc-view]').map((j, v) => $(v).attr('data-mc-view')).get();
    itemFaults(f, $, it, PN, name, calc, pfx, opts, rights, T);
    const e = expect(calc, ctx);
    if (pfx === 'line' && calc.split(':').length === 2) { const cell = it.parent().find('svg[data-mc-art="line"]').length ? it.parent() : it.parent().parent(); const sv = cell.find('svg[data-mc-art="line"]').first(); if (!sv.length || !sv.find('line').length) f.push(`${PN} ${name}: ${calc} — the drawing has no line`); else if (sv.attr('data-mc-kind') !== calc.split(':')[1].toLowerCase()) f.push(`${PN} ${name}: ${calc} — the drawing is a ${sv.attr('data-mc-kind')}`); }
    if (pfx === 'struct') { const [vS, bS] = calc.split(':').slice(1).map(Number), ps = opts.map((j, o) => [String($(o).attr('data-c3-opt')).split(' und ').map(Number)]).get();
      const fo = ps.filter(([x, y]) => (x === bS && y === vS - bS) || (y === bS && x === vS - bS)).length; if (fo !== 1) f.push(`${PN} ${name}: ${calc} — ${fo} cards show the field's order`);
      if (!ps.some(([x, y]) => x + y === vS && x !== bS && y !== bS)) f.push(`${PN} ${name}: ${calc} — no card with the same number in another order (the structure is not checked)`); }
    const tc = (TOLD[pfx] = TOLD[pfx] || { own: 0, table: 0, none: 0 });
    if (!e) { tc.none++; return; }
    tc[e.kind]++;
    if (/^#/.test(String(e.want))) { f.push(`${PN} ${name}: ${calc.slice(0, 90)} — the gate finds ${e.want}`); return; }
    if (e.how === 'idx') { if (e.want < 0 || rights[0] !== e.want) f.push(`${PN} ${name}: ${calc.slice(0, 90)} — the gate's answer is option ${e.want + 1}, the page marks ${rights[0] + 1}`); return; }
    if (e.how === 'magnitude') { const vals = opts.map((j, o) => Number(String($(o).attr('data-c3-opt')).replace(/\D/g, ''))).get(); const best = vals.map((v, j) => [Math.abs(Math.log(v / e.want)), j]).sort((x, y) => x[0] - y[0])[0][1]; if (rights[0] !== best) f.push(`${PN} ${name}: ${calc} — the nearest size is option ${best + 1}`); return; }
    const unitless = (/^-?\d+ (min|h|m|km|cm|g|kg|ct|€|Tage|Kinder|Boote|Tische|Kartons|Hefte|Malblöcke|Tüten)$/.exec(norm(key)) || [])[0];
    if (norm(e.want) !== norm(key) && !(unitless && norm(key).split(' ')[0] === norm(e.want)) && !(e.eq && norm(e.eq) === norm(key).replace(/−/g, '−'))) f.push(`${PN} ${name}: ${calc.slice(0, 100)} — the gate computes «${e.want}», the key is «${key}»`);
  });
  // every calculation sits in an item
  $('[data-mc-calc]').each((i, el) => { if (!$(el).closest('[data-c3-item]').length) f.push(`${PN}: a calculation outside an item (${$(el).attr('data-mc-calc').slice(0, 40)})`); });
  // the teacher page: Sie-form, the Lösung holds every key
  const tp = built.extra.filter((x) => /data-c3-teacherpage|Lehrkraft/.test((x.bodyHtml || '') + (x.title || '')));
  const ttext = norm(tp.map((x) => cheerio.load(x.bodyHtml || '', null, false).root().text()).join(' '));
  if ($('[data-c3-item]').length) {
    if (!tp.length) f.push(`${PN}: no teacher page`);
    else $('[data-c3-item]').each((i, el) => { const k = norm($(el).attr('data-c3-key') || ''); if (k && !ttext.includes(k) && !/^[01]+$/.test(k)) f.push(`${PN}: the Lösung lacks «${k}»`); });
  }
  if (DU.test(unquoted(ttext).replace(/„[^“]*“/g, ''))) f.push(`${PN}: the teacher page says «du» («${(DU.exec(unquoted(ttext)) || [''])[0]}»)`);
  f.push(...wholePageFaults(id, lv, built, PN));
  // the same answer more than twice in one group of number chips (5 or more items)
  if (T && T.page) { for (const [g, vs] of Object.entries(T.page)) { if (vs.length >= 5) { const c = {}; vs.forEach((v) => { c[v] = (c[v] || 0) + 1; }); const [v, n] = Object.entries(c).sort((x, y) => y[1] - x[1])[0]; if (n > 2) f.push(`${PN}: the answer ${v} ${n} times in ${g.split('|')[0]}`); } } T.page = {}; }
  return f;
}
const newT = () => ({ pos: {}, len: {}, sets: {}, vals: {}, side: {}, page: {}, lab: {} });
function tellFaults(name, T) {
  const f = [];
  for (const [k, arr] of Object.entries(T.pos)) {
    const n = Number(k.split('|')[1]); if (arr.length < 40) continue;
    if (T.sets[k] && T.sets[k].size < 2) { for (let i = 0; i < n; i++) { const sh = arr.filter((x) => x === i).length / arr.length; if (sh > 1 / n + 0.25) f.push(`${name}: ticking «${[...T.sets[k]][0].split('|')[i]}» in ${k.split('|')[0]} is right in ${(sh * 100).toFixed(0)} %`); } continue; }
    const sh = Array.from({ length: n }, (_, i) => arr.filter((x) => x === i).length / arr.length);
    if (sh.some((v) => Math.abs(v - 1 / n) > THR(1 / n, arr.length))) f.push(`${name}: the right option of ${k.split('|')[0]} stands at places 1-${n} in ${sh.map((v) => (v * 100).toFixed(0)).join('/')} % (n ${arr.length})`);
  }
  for (const [k, arr] of Object.entries(T.vals || {})) { if (arr.length < 40) continue; const c = {}; arr.forEach((v) => { c[v] = (c[v] || 0) + 1; }); const [v, n] = Object.entries(c).sort((x, y) => y[1] - x[1])[0]; if (n / arr.length > 0.5) f.push(`${name}: the answer of ${k.split('|')[0]} is ${v} in ${((n / arr.length) * 100).toFixed(0)} % (n ${arr.length})`); }
  for (const [k, arr] of Object.entries(T.side || {})) { if (arr.length < 40) continue; for (const sd of ['min', 'max']) { const sh = arr.filter((x) => x === sd).length / arr.length; if (sh > 0.62) f.push(`${name}: the answer of ${k.split('|')[0]} is the ${sd === 'min' ? 'smallest' : 'largest'} option in ${(sh * 100).toFixed(0)} % (the distractors lie on one side)`); } }
  for (const [k, arr] of Object.entries(T.lab || {})) { if (arr.length < 40) continue; const sh = arr.reduce((a, b) => a + b, 0) / arr.length; if (sh > 0.85 || sh < 0.15) f.push(`${name}: «${k.split('|')[1]}» in ${k.split('|')[0]} is to be ticked in ${(sh * 100).toFixed(0)} % of copies (always the same picture)`); }
  for (const [k, arr] of Object.entries(T.len)) { if (arr.length < 40 || (T.sets[k] && T.sets[k].size < 2)) continue; const s = arr.reduce((a, b) => a + b, 0) / arr.length; if (s > 0.62) f.push(`${name}: the right option of ${k.split('|')[0]} is the longest in ${(s * 100).toFixed(0)} %`); }
  return f;
}

/* ================================================================ 3b/4. answer patterns and the teacher page (from qa/verify-de-su-b.js) */
const keyGroups = (html) => { const $ = cheerio.load(html, null, false), g = {}; $('[data-c3-item]').each((i, e) => { const n = $(e).attr('data-c3-item').replace(/\d+$/, ''); if ($(e).find('[data-c3-opt]').length && $(e).attr('data-c3-multi') === undefined) (g[n] = g[n] || []).push($(e).attr('data-c3-key')); }); return g; };
const shapeOf = (ks) => { const map = new Map(); return ks.map((k) => { if (!map.has(k)) map.set(k, String.fromCharCode(97 + map.size)); return map.get(k); }).join(''); };
const PATS = {};
function collectPattern(name, html) {
  for (const [g, ks] of Object.entries(keyGroups(html))) { const P = (PATS[`${name}|${g}`] = PATS[`${name}|${g}`] || { shapes: [], keys: new Set(), raws: [] }); P.shapes.push(shapeOf(ks)); P.raws.push(ks.join('|')); ks.forEach((k) => P.keys.add(k)); }
}
function patternFaults(P, name) {
  const f = [];
  if (P.shapes.length < 20 || P.keys.size > 4 || P.keys.size < 2) return f;
  if (P.shapes.every((x) => new Set(x).size === x.length)) return f;
  const n = Math.max(...P.shapes.map((s) => s.length)); if (n < 2) return f;
  const top = (arr) => { const c = {}; arr.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return [k, v / arr.length]; };
  const [sh, sp] = top(P.shapes), [rw, rp] = top(P.raws);
  if (n >= 3 && sp > 0.6) f.push(`${name}: the answers follow one pattern (${sh}) on ${(sp * 100).toFixed(0)} % of the copies`);
  if (n === 2 && rp > 0.9) f.push(`${name}: the same answers (${rw}) on ${(rp * 100).toFixed(0)} % of the copies`);
  if (P.shapes.every((s) => s.length >= 3 && /^a+$/.test(s))) f.push(`${name}: every item has the same answer on every copy`);
  return f;
}
function adultText(bodyHtml) { const $ = cheerio.load(bodyHtml || '', null, false); return norm($.root().text()); }
function teacherFaults(PN, html, extra) {
  const f = [];
  const child = norm(cheerio.load(html, null, false).root().text());
  const pages = (extra || []).filter((x) => /data-c3-teacherpage|data-c3-teacher=/.test(x.bodyHtml || '') || /^Für die (Lehrkraft|Erwachsenen)/.test(x.title || ''));
  const all = norm(pages.map((x) => adultText(x.bodyHtml)).join(' '));
  if (/\bkeine?[nrs]? [^.]{0,80}\b(abgebildet|gezeichnet)\b|nicht abgebildet/.test(all)) f.push(`${PN}: the teacher page says what is not on the page («${/[^.]*(abgebildet|gezeichnet)[^.]*/.exec(all)[0].trim().slice(0, 80)}»)`);
  const anyWriting = /schreib/i.test(child) || /data-mc-open|data-mc-box|data-lcs-prim="writing-row"/.test(html);
  const openWriting = /data-mc-open/.test(html);
  if (/\bschreibt (das Kind|es)\b|\bDanach schreibt\b/.test(all) && !anyWriting) f.push(`${PN}: the teacher page says the child writes; the page has no writing`);
  if (/\b(und )?sortiert\b/.test(all) && !/Sortiere|sortiere|ordne|Ordne/.test(child)) f.push(`${PN}: the teacher page says the child sorts; the page has no sorting`);
  if (/Lesen Sie den Kasten vor/.test(all) && !/data-tx-part="learn"|data-l3-merk|data-mc-merk/.test(html)) f.push(`${PN}: the teacher page reads a box the page does not have`);
  const closed = /data-c3-key="[^"]+"/.test(html);
  if (closed && !/Lösung/.test(all)) f.push(`${PN}: closed items but no «Lösung» for the teacher`);
  if (openWriting && !/zählt|keine falsche Antwort|Der eigene|Es zählt/.test(all)) f.push(`${PN}: a writing task with no word on what counts`);
  return f;
}

const LEVEL_PROMISE = {
  'G1-987|1': (c) => (c.filter((x) => /^\d+\+\d+$/.test(x)).some((x) => evalExpr(x) > 10) ? 'a level-1 field above 10' : ''),
  'G1-987|3': (c) => (!c.filter((x) => /^\d+\+\d+$/.test(x)).some((x) => evalExpr(x) > 10 && !/^10\+/.test(x)) ? 'no 5-and-5 field above 10 on level 3' : ''),
  'G2-943|2': (c) => (!c.some((x) => x === 'cups:4:0') ? 'no ice cups from 4 sorts without repeats on level 2' : ''),
  'G2-943|3': (c) => (!c.some((x) => /^cups:(4:1|5:0)$/.test(x)) ? 'no ice cups from 4 sorts with repeats or 5 sorts on level 3' : ''),
  'K-181|1': (c, k, child) => (!/12-mal gewürfelt/.test(child) ? 'no list of 12 throws on level 1' : ''),
  'G1-989|2': (c) => (!c.some((x) => /^between:/.test(x)) ? 'no «zwischen» question on level 2' : ''),
  'G1-989|3': (c) => (!c.some((x) => /^between:/.test(x)) ? 'no «zwischen» question on level 3' : ''),
  'G3-280|3': (c) => (!c.some((x) => /^eur:(120|150|180|250)\*/.test(x)) || c.some((x) => /^eur:\d+\*[367]$/.test(x)) ? 'level 3 without prices above 1 € and amounts up to 10' : ''),
  'G3-288|1': (c) => (c.filter((x) => /^expect:/.test(x)).some((x) => { const [r, b] = x.split(':')[1].split(',').map(Number); return Math.abs(r - b) < 3; }) ? 'a close bag on level 1' : ''),
  'G3-288|2': (c) => (c.filter((x) => /^expect:/.test(x)).some((x) => { const [r, b] = x.split(':')[1].split(',').map(Number); return Math.abs(r - b) > 2; }) ? 'a clear bag on level 2 (the bags are close from level 2)' : ''),
  'G3-295|3': (c, k, child) => (!/Pony/.test(child) || !c.some((x) => /^\d+-\d+$/.test(x)) ? 'no two-step animal task on level 3' : ''),
  'G3-296|1': (c) => (!c.some((x) => /^pairs:[34]$/.test(x)) || c.some((x) => { const m = /^perm:(\d):(\d):0$/.exec(x); return m && !['2:2', '3:2'].includes(`${m[1]}:${m[2]}`); }) ? 'level 1 is not 3-4 teams and a lock of 2 or 6 codes' : ''),
  'G3-296|2': (c) => (!c.some((x) => /^pairs:[56]$/.test(x)) || c.some((x) => { const m = /^perm:(\d):(\d):0$/.exec(x); return m && !['3:3', '4:2'].includes(`${m[1]}:${m[2]}`); }) ? 'level 2 is not 5-6 teams and a lock of 6 or 12 codes' : ''),
  'G3-299|2': (c) => (c.some((x) => x === 'right:0,0;3,0;3,1;1,1;1,3;0,3') ? 'the L-figure on level 2' : ''),
  'G3-299|3': (c) => (c.some((x) => ['right:0,0;4,0;4,3;0,3', 'right:0,0;4,0;0,3', 'right:0,0;4,0;2,3'].includes(x)) ? 'a level-2 figure on level 3' : ''),
  'G3-292|3': (c) => (!c.some((x) => /^inverse:\d+\/\d+:/.test(x)) ? 'no division to check on level 3' : ''),
  'G3-296|3': (c) => (!c.some((x) => /^pairs:([6-9]|1\d)$/.test(x)) || !c.some((x) => /^pairs:[78]$/.test(x)) || c.some((x) => { const m = /^perm:(\d):(\d):0$/.exec(x); return m && !['4:3', '5:2'].includes(`${m[1]}:${m[2]}`); }) ? 'level 3 without 7-8 teams, handshakes of 6 or more and a lock of 20 or 24 codes' : ''),
  'G3-294|3': (c) => (!c.some((x) => /^grams:(1\d{3}|2000)$/.test(x)) ? 'no scale above 1 kg on level 3' : ''),
};
/** the meta description the site writes (lit-c4 formula): one of the three middles gives 120-170 characters */
const LVLWORD = { K: 'die Vorschule', G1: 'die 1. Klasse', G2: 'die 2. Klasse', G3: 'die 3. Klasse' };
function metaFault(id, title, ins2, skill) {
  const lead = `Kostenloses druckbares ${title} Arbeitsblatt für ${LVLWORD[BAND(id)]}.`;
  const lens = [ins2, skill && skill.full, skill && skill.short].filter(Boolean).map((m) => `${lead} ${m} Mit Lösung.`.length);
  return lens.some((l) => l >= 120 && l <= 170) ? '' : `${id}: no meta description of 120-170 characters (${lens.join('/')})`;
}

/* ================================================================ main */
(async () => {
  const t0 = Date.now();
  const DE = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.de.json'), 'utf8'));
  const types = {};
  TAXO = JSON.parse(fs.readFileSync(path.join(WG, '..', '..', 'frontend', 'config', 'topics-taxonomy.json'), 'utf8')).axes['exercise-type'];
  /* 1. registry */
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    if (!t || t.id !== id) { ok(false, `${id}: not found`); continue; }
    types[id] = t;
    let refused = false; try { buildPage(t, 1, 1, 'en'); } catch (e) { refused = true; }
    ok(refused, `${id}: an English page builds (German only)`);
    ok(JSON.stringify(t.onlyLocales || []) === '["de"]', `${id}: onlyLocales is not ['de']`);
    const xf = exTypeFault(id, t); ok(!xf, xf);
    const S = resolveStrings(id, 'de', t);
    ok(S && S.title && S.title.length <= 70, `${id}: the German title is missing or longer than 70`);
    const same = Object.entries(DE).filter(([k, v]) => k !== id && v && v.title && norm(v.title).toLowerCase() === norm(S.title).toLowerCase()).map(([k]) => k);
    ok(!same.length, `${id}: the title is also ${same.join(' ')}`);
    const ins = [1, 2, 3].map((lv) => withLevelInstruction(S, id, lv, 'de').instruction);
    ok(new Set(ins).size === 3 && ins.every(Boolean), `${id}: the three level instructions are not three`);
    for (const x of ins) ok(!/\b(Sie|Ihr|Ihre|Ihnen)\b/.test(x) && !ENGLISH.test(x), `${id}: the instruction is not a German du-instruction («${x}»)`);
    const SEN = resolveStrings(id, 'en', t); ok(SEN && SEN.title && /\(German\)$/.test(SEN.title), `${id}: the English title does not say (German)`);
    const mf = metaFault(id, S.title, ins[1], t.skillSentence && t.skillSentence.de); ok(!mf, mf);
    for (const lv of [1, 2, 3]) { const a = buildPage(t, lv, 1).html, b = buildPage(t, lv, 2).html; ok(a !== b, `${id} L${lv}: copies 1 and 2 are the same`); }
  }
  console.log(`registry: ${Object.keys(types).length} types (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  /* 2. pages, 3. tells, 4. teacher */
  let pages = 0;
  for (const id of Object.keys(types)) {
    for (const lv of [1, 2, 3]) {
      const T = newT(); let pf = 0; const vecs = [];
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(types[id], lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: does not build (${e.message.slice(0, 120)})`); continue; }
        pages++;
        const f = pageFaults(id, lv, b, T).concat(s <= 40 ? teacherFaults(`${id} L${lv} seed ${s}`, b.html, b.extra) : []);
        f.forEach((x) => { if (pf < 4) ok(false, x + (s > 1 ? ` (seed ${s})` : '')); pf++; });
        if (!f.length) pass++;
        collectPattern(`${id} L${lv}`, b.html);
        { const $v = cheerio.load(b.html, null, false), v = {}; $v('[data-c3-item]').each((i, e) => { v[($v(e).find('[data-c3-opt]').length ? '?' : '') + $v(e).attr('data-c3-item')] = $v(e).attr('data-c3-key'); }); vecs.push(v); }   // ? = a choice item (the per-item rule looks at choices only)
      }
      if (pf > 4) ok(false, `${id} L${lv}: ${pf - 4} more page faults`);
      const tf = tellFaults(`${id} L${lv}`, T).concat(copyFaults(`${id} L${lv}`, vecs)); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
      for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
    }
  }
  const own = Object.values(TOLD).reduce((a, x) => a + x.own, 0), tab = Object.values(TOLD).reduce((a, x) => a + x.table, 0), none = Object.values(TOLD).reduce((a, x) => a + x.none, 0);
  console.log(`pages: ${pages} built; calculations recomputed by the gate ${own}, checked against its tables ${tab}, judgement items (one right answer only) ${none} [${Object.entries(TOLD).filter(([, x]) => x.none).map(([k]) => k).join(' ')}]`);

  /* 6. poisons */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON && IDS.length === ALL.length) {
    const pf = (id, lv, b) => pageFaults(id, lv, b, newT());
    const spoilItem = (b, re, fn) => { const $p = cheerio.load(b.html, null, false); const it = $p('[data-c3-item]').filter((i, e) => re.test($p(e).attr('data-mc-calc') || $p(e).find('[data-mc-calc]').first().attr('data-mc-calc') || '')).first(); if (!it.length) return null; fn($p, it); return { ...b, html: $p.html() }; };
    const moveRight = ($p, it) => { const o = it.find('[data-c3-opt]'), r = o.toArray().findIndex((e) => $p(e).attr('data-c3-right') === '1'), n = (r + 1) % o.length; $p(o[r]).attr('data-c3-right', '0'); $p(o[n]).attr('data-c3-right', '1'); it.attr('data-c3-key', $p(o[n]).attr('data-c3-opt')); };
    // P1 a key one off: the gate recomputes it
    const b1 = buildPage(types['G2-942'], 1, 1); clean('P0 G2-942 L1', pf('G2-942', 1, b1));
    judge('P1 a rounded number one off', pf('G2-942', 1, spoilItem(b1, /^r10:/, ($p, it) => it.attr('data-c3-key', String(Number(it.attr('data-c3-key')) + 1)))), /the gate computes/);
    judge('P2 two right options', pf('G2-942', 1, { ...b1, html: b1.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /2 right options/);
    const bk = buildPage(types['K-181'], 1, 1); clean('P0 K-181 L1', pf('K-181', 1, bk));
    judge('P3 a plus sign on a Vorschule page', pf('K-181', 1, { ...bk, html: bk.html.replace(/(<\/div>)/, ' 3 + 2 $1') }), /calculation sign on a Vorschule page/);
    judge('P4 an English word', pf('K-181', 1, { ...bk, html: bk.html.replace(/(<\/div>)/, ' Count the dots $1') }), /English word/);
    // P5 geometry and the other recomputed kinds: the right mark moved to a wrong option, the gate says which is right
    for (const [id, lv, re] of [['G3-285', 1, /^netof:/], ['G3-286', 1, /^mirror:/], ['G3-293', 2, /^verdict:/], ['G2-943', 1, /^cupmiss:/], ['G1-987', 1, /^see:/], ['G3-298', 2, /^bview:/], ['G2-944', 2, /^missing:/], ['G3-287', 1, /^day:/], ['G3-284', 1, /^which:/], ['G3-299', 1, /^rel:/]]) {
      const b = buildPage(types[id], lv, 1); clean(`P0 ${id} L${lv}`, pf(id, lv, b));
      const sp = spoilItem(b, re, moveRight); if (!sp) { ok(false, `POISON ${id}: no ${re} item on seed 1`); continue; }
      judge(`P5 ${id} ${re} marked on a wrong option`, pf(id, lv, sp), /the gate computes|the gate's answer is option|is not the key/);
    }
    // P6 grade content
    const b2 = buildPage(types['G2-939'], 1, 1); clean('P0 G2-939 L1', pf('G2-939', 1, b2));
    judge('P6 a weight in Klasse 2', pf('G2-939', 1, { ...b2, html: b2.html.replace(/(<\/div>)/, ' Der Ranzen wiegt 3 kg. $1') }), /weights in Klasse 2/);
    const b3 = buildPage(types['G1-987'], 1, 1);
    judge('P7 a Hunderterfeld in Klasse 1', pf('G1-987', 1, { ...b3, html: b3.html.replace(/(<\/div>)/, ' Das Hunderterfeld $1') }), /Hunderterfeld in Klasse 1/);
    judge('P8 an internal code on the Lösung', pf('G1-987', 1, { ...b3, extra: b3.extra.map((x) => ({ ...x, bodyHtml: (x.bodyHtml || '').replace('Lösung', 'Lösung [3,2,1]') })) }), /internal code/);
    // P9 a level that does not step up
    judge('P9 level 3 without a division to check', [LEVEL_PROMISE['G3-292|3'](['inverse:505+121:626+121|505-121|626-121'], [], '')].filter(Boolean).map((x) => `G3-292 L3: the level does not do what it promises (${x})`), /does not do what it promises/);
    clean('P9 control: level 3 with a division', [LEVEL_PROMISE['G3-292|3'](['inverse:56/7:8*7|56*7|8+7'], [], '')].filter(Boolean));
    // P10 the meta description
    clean('P10 control: a meta description of 150', [metaFault('G3-280', 'Menge und Preis', 'x'.repeat(70), null)].filter(Boolean));
    judge('P10 a meta description of 200', [metaFault('G3-280', 'Menge und Preis', 'x'.repeat(130), null)].filter(Boolean), /no meta description/);
    // P11 tells (qa/verify-de-su-b.js)
    { const T = newT(); for (let i = 0; i < 400; i++) (T.pos['x|3'] = T.pos['x|3'] || []).push(0); judge('P11 the right option always first', tellFaults('P11', T), /stands at places 1-3 in 100\/0\/0/);
      const T2 = newT(); for (let i = 0; i < 400; i++) (T2.pos['x|3'] = T2.pos['x|3'] || []).push(i % 3); clean('P11 control: places spread', tellFaults('P11', T2));
      const T4 = newT(); for (let i = 0; i < 400; i++) { (T4.lab['1|Zaun'] = T4.lab['1|Zaun'] || []).push(0); (T4.lab['1|Kette'] = T4.lab['1|Kette'] || []).push(i % 2); } judge('PF1c the fence never a pattern', tellFaults('PF1c', T4), /«Zaun» in 1 is to be ticked in 0 %/);
      const T5 = newT(); for (let i = 0; i < 400; i++) (T5.lab['1|Zaun'] = T5.lab['1|Zaun'] || []).push(i % 2); clean('PF1c control: the fence half the time', tellFaults('PF1c', T5));
      const T3 = newT(); for (let i = 0; i < 400; i++) { (T3.len['x|3'] = T3.len['x|3'] || []).push(1); } judge('P12 the right option always the longest', tellFaults('P12', T3), /longest/); }
    { const mk = (sh) => ({ shapes: Array.from({ length: 400 }, (_, i) => sh(i)), raws: Array.from({ length: 400 }, (_, i) => sh(i)), keys: new Set(['a', 'b']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 one pattern on every copy', patternFaults(mk(() => 'abba'), 'PA'), /follow one pattern \(abba\) on 100 %/); }
    // PF the fault classes of the 2026-12-20 fix round: each poison fails, its control passes
    const findPage = (id, pred) => { for (const lv of [1, 2, 3]) for (let sd = 1; sd <= 80; sd++) { const b = buildPage(types[id], lv, sd); if (pred(b.html)) return [lv, b]; } return [0, null]; };
    { // (1) the same answers on two copies
      const v = (i) => ({ '?1a': ['ja', 'nein'][i % 2], '?1b': String(i % 3), '2a': String(i) });
      clean('PF1 control: copies that differ', copyFaults('PF1', Array.from({ length: 400 }, (_, i) => v(i))));
      judge('PF1 two copies with the same answers', copyFaults('PF1', Array.from({ length: 400 }, (_, i) => v(Math.floor(i / 2)))), /carry the same answers/);
      judge('PF1b one choice that repeats from copy to copy', copyFaults('PF1b', Array.from({ length: 400 }, (_, i) => ({ ...v(i), '?1a': ['ja', 'nein'][Math.floor(i / 2) % 2] }))), /item 1a has the same answer on both copies/); }
    { // (2) a second right option: «Zeile» beside «Kopfzeile»; a Zehnerfeld card that is also a way of seeing it
      const [lv2, b2k] = findPage('G2-940', (h) => /data-c3-key="Kopfzeile"/.test(h));
      if (!b2k) ok(false, 'POISON PF2: no Kopfzeile item in G2-940'); else { clean(`PF2 control: G2-940 L${lv2} with a Kopfzeile item`, pf('G2-940', lv2, b2k));
        judge('PF2 «Zeile» beside «Kopfzeile»', pf('G2-940', lv2, { ...b2k, html: (() => { const $p = cheerio.load(b2k.html, null, false); const it = $p('[data-c3-item][data-c3-key="Kopfzeile"]').first(); const w = it.find('[data-c3-opt]').filter((i, o) => $p(o).attr('data-c3-right') !== '1').first(); w.attr('data-c3-opt', 'Zeile'); return $p.html(); })() }), /a second answer: «Zeile» beside «Kopfzeile»/); }
      const b7 = buildPage(types['G1-987'], 1, 1); clean('PF2 control: G1-987 L1', pf('G1-987', 1, b7));
      judge('PF2b a wrong Zehnerfeld card that is also a way of seeing', pf('G1-987', 1, spoilItem(b7, /^see:\d+,0:/, ($p, it) => { const el = it.is('[data-mc-calc]') ? it : it.find('[data-mc-calc]').first(); const c = el.attr('data-mc-calc').split(':'), a = Number(c[1].split(',')[0]), ops = c[2].split('|'), r = ops.findIndex((o) => o === (a <= 5 ? String(a) : `5 und ${a - 5}`)); ops[(r + 1) % ops.length] = a <= 5 ? String(a) : `${a - 5} und 5`; el.attr('data-mc-calc', `${c[0]}:${c[1]}:${ops.join('|')}`); })), /cards-fitting-2/); }
    { // (3) two number marks on top of each other
      const [lv3, b3m] = findPage('G2-940', (h) => /data-mc-markat="[^"]*;/.test(h));
      if (!b3m) ok(false, 'POISON PF3: no marked picture in G2-940'); else { clean(`PF3 control: G2-940 L${lv3} with marks`, pf('G2-940', lv3, b3m));
        judge('PF3 two marks on one spot', pf('G2-940', lv3, { ...b3m, html: b3m.html.replace(/data-mc-markat="(\d+)@(\d+),(\d+);(\d+)@\d+,\d+/, 'data-mc-markat="$1@$2,$3;$4@$2,$3') }), /overlap/); } }
    // (4) a level that does not step up
    judge('PF4 level 2 with level-1 numbers (4 teams, 2 codes)', [LEVEL_PROMISE['G3-296|2'](['pairs:4', 'perm:2:2:0'], [], '')].filter(Boolean).map((x) => `G3-296 L2: the level does not do what it promises (${x})`), /does not do what it promises/);
    clean('PF4 control: level 2 with 5 teams and 12 codes', [LEVEL_PROMISE['G3-296|2'](['pairs:5', 'perm:4:2:0'], [], '')].filter(Boolean));
    { // (5) numbers of another world
      const b5 = buildPage(types['G3-283'], 1, 1); clean('PF5 control: G3-283 L1', pf('G3-283', 1, b5));
      judge('PF5 a Grundschule of 900 children', pf('G3-283', 1, { ...b5, html: b5.html.replace(/(<\/div>)/, ' In der Schule lernen 900 Kinder. $1') }), /unrealistic: a Grundschule/);
      judge('PF5b sugar of 1 kg 400 g', pf('G3-283', 1, { ...b5, html: b5.html.replace(/(<\/div>)/, ' Lea kauft 1 kg 400 g Zucker. $1') }), /packs of 500 g/);
      judge('PF5c spans 8 and 14 of two children', pf('G3-283', 1, { ...b5, html: b5.html.replace(/(<\/div>)/, ' Mia misst den Tisch mit 8 Spannen, Ben braucht 14 Spannen. $1') }), /spans or feet/); }
    { // (6) the same task twice: the first card again, and a mirror figure turned
      const b6 = buildPage(types['G3-286'], 1, 1); clean('PF6 control: G3-286 L1', pf('G3-286', 1, b6));
      judge('PF6 a mirror figure twice (turned)', pf('G3-286', 1, spoilItem(b6, /^mirror:/, ($p, it) => { const all = $p('[data-mc-calc^="mirror:"]'); const c0 = $p(all[0]).attr('data-mc-calc').split(':'), c1 = $p(all[1]).attr('data-mc-calc').split(':'); c1[1] = c0[1].split(';').map((p) => p.split(',').reverse().join(',')).join(';'); $p(all[1]).attr('data-mc-calc', c1.join(':')); })), /the same figure in two tasks/); }
    { // (7) a Tipp about a Rätsel the page does not have
      const b8 = buildPage(types['G3-297'], 1, 1); clean('PF7 control: G3-297 L1', pf('G3-297', 1, b8));
      judge('PF7 a Tipp with a Rätsel on a page without one', pf('G3-297', 1, { ...b8, extra: b8.extra.map((x) => ({ ...x, bodyHtml: (x.bodyHtml || '').replace('Lösung', 'Lassen Sie die Kinder Rätsel erfinden. Lösung') })) }), /speaks of a Rätsel/); }
    // PB/PC the teacher page
    const spoil = (b, fn) => b.extra.map((x) => ({ ...x, bodyHtml: fn(x.bodyHtml) }));
    const nw = Object.keys(types).map((id) => [id, buildPage(types[id], 1, 1)]).find(([, b]) => !/schreib/i.test(norm(cheerio.load(b.html, null, false).root().text())) && !/data-mc-open|data-mc-box/.test(b.html));
    if (nw) { const [nid, bw] = nw; clean(`PB0 ${nid} L1 teacher page`, teacherFaults('PB', bw.html, bw.extra));
      judge('PB1 «kein Würfel abgebildet»', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Auf dem Blatt ist kein Würfel abgebildet. Lösung'))), /says what is not on the page/);
      judge('PB3 «Danach schreibt das Kind» on a page without writing', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Danach schreibt das Kind seinen Weg auf. Lösung'))), /the child writes; the page has no writing/);
      judge('PB4 the box read aloud on a page without a box', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Lesen Sie den Kasten vor. Lösung'))), /reads a box the page does not have/); }
    else ok(false, 'PB: every L1 page has writing; no page for the teacher-page poisons');
    const bo = buildPage(types['G3-290'], 1, 1);
    clean('PC0 G3-290 L1 with its Lösung', teacherFaults('PC', bo.html, bo.extra));
    judge('PC1 closed items, no teacher page', teacherFaults('PC', bo.html, []), /closed items but no «Lösung»/);
    judge('PC3 a writing task with no word on what counts', teacherFaults('PC', bo.html, spoil(bo, (h) => h.replace(/Was zählt/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'ein Hinweis').replace(/Der eigene/g, 'Ein'))), /a writing task with no word on what counts/);
    judge('PT a teacher page that says du', pf('G3-290', 1, { ...bo, extra: spoil(bo, (h) => h.replace('Lösung', 'Hilf dir selbst. Lösung')) }), /teacher page says «du»|says «dir»/);
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(WG, 'out', 'qa-de-math-c4'); fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' }); const pg = await browser.newPage();
    let rendered = 0;
    const one = async (t, lv, v, base, strs) => {
      let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings: strs, variant: v, page: pg, outDir: OUTD, baseName: base }); } catch (e) { return [`${base}: ${e.message.slice(0, 200)}`]; }
      for (const fl of fs.readdirSync(OUTD)) if (fl.startsWith(base)) try { fs.unlinkSync(path.join(OUTD, fl)); } catch (e) {}
      return [].concat(r.qa.lints || [], r.qa.verify || []).map((x) => `${base}: ${typeof x === 'string' ? x : JSON.stringify(x)}`);
    };
    try {
      for (const id of Object.keys(types)) for (const lv of [1, 2, 3]) for (const v of [1, 2]) {
        const S = withLevelInstruction(resolveStrings(id, 'de', types[id]), id, lv, 'de');
        const f = await one(types[id], lv, v, `${id}-d${lv}-v${v}`, { title: S.title, instruction: S.instruction, source: 'locale' });
        rendered++; f.slice(0, 3).forEach((x) => ok(false, x)); if (!f.length) pass++;
      }
      console.log(`render: ${rendered} pages (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
      if (!NO_POISON && types['G2-942']) {
        const t = types['G2-942'], S = withLevelInstruction(resolveStrings('G2-942', 'de', t), 'G2-942', 1, 'de'), strs = { title: S.title, instruction: S.instruction, source: 'locale' };
        clean('PR0 the rendered G2-942 L1 page', await one(t, 1, 1, 'poison-clean', strs));
        const tall = Object.assign(Object.create(Object.getPrototypeOf(t)), t, { build: (...xs) => { const b = t.build(...xs); return { ...b, bodyHtml: b.bodyHtml.replace(/<\/div>\s*$/, '<div data-dk-box style="height:260px;width:100px"></div></div>') }; } });
        judge('PR1 a page 260 px too tall', await one(tall, 1, 1, 'poison-tall', strs), /stack|below the body|overflow|exceeds/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
  }

  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(`checks: ${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, SHOW).forEach((x) => console.log('FAIL ' + x));
  process.exit(fails.length ? 1 : 0);
})();
