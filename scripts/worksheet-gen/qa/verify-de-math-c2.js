#!/usr/bin/env node
/**
 * The gate of Batch DE-MATH-C2 (2026-12-17): the 45 German Mathematik pages K-952 … K-959, G1-960 … G1-962,
 * G2-960 … G2-974, G3-987 … G3-999, G3-850 … G3-855 (types/_shared/math-de-c2*.js).
 *
 *   node qa/verify-de-math-c2.js [--seeds=400] [--no-render] [--no-poison] [--only=G3-994,...] [--show=60]
 *
 *   1 registry  45 types, German only (an English page is refused), the band of the id, title <= 70 and unique among the
 *               German titles, a German and an English instruction per level, three different level instructions,
 *               copies differ
 *   2 pages     SEEDS pages a level: every item has a key; a single item has ONE right option and it is the key; a
 *               multi item's ticks are its key; every stamped calculation (data-mc-calc) RECOMPUTED BY THIS GATE'S OWN
 *               CODE (arithmetic, digits, money and clock times, number words, divisibility, chance, cube nets folded by
 *               rolling, dice tipped, building views, shapes scaled, mirrored, slid and turned, plans walked) and checked
 *               against the key; label items against the gate's own tables; no English word, no placeholder, no + − = on
 *               a Vorschule page; the instruction in du-form; a teacher page in Sie-form with the Lösung holding every key
 *   3 tells     over the SEEDS pages of a level: the right option's place, the right option the longest, one answer
 *               pattern on most copies (qa/verify-de-su-b.js 5b)
 *   4 teacher   the fault classes of 2026-12-16 (qa/verify-de-su-b.js): a teacher page naming what the page lacks, a
 *               child who writes on a page without writing, a box read aloud that is not there, closed items without a
 *               Lösung, a writing task without what counts
 *   5 render    copies 1 and 2 of every level through the real print pipeline: every lint and the type's own verify
 *               (stack 620-740, fit, sizes, one right option)
 *   6 poisons   every check spoiled once, each must fail with its own message; each against a clean control
 */
'use strict';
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
const ALL = [...range('K', 952, 959), ...range('G1', 960, 962), ...range('G2', 960, 974), ...range('G3', 987, 999), ...range('G3', 850, 855)];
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
const r10 = (n) => Math.round(n / 10) * 10;
const euro = (ct) => `${Math.floor(ct / 100)},${String(ct % 100).padStart(2, '0')} €`;
const clock = (m) => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')} Uhr`;
const digitAt = (n, i) => Math.floor(Math.abs(n) / 10 ** i) % 10;
const digitSum = (n) => String(n).split('').reduce((a, b) => a + Number(b), 0);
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
/** the edges of a rectilinear polygon from its corners alone: on every line the corners pair up in order */
function rectArea(pts) {
  const edges = [];
  for (const axis of [0, 1]) {
    const lines = {};
    for (const p of pts) (lines[p[1 - axis]] = lines[p[1 - axis]] || []).push(p);
    for (const ps of Object.values(lines)) { ps.sort((a, b) => a[axis] - b[axis]); if (ps.length % 2) return NaN; for (let i = 0; i < ps.length; i += 2) edges.push([ps[i], ps[i + 1]]); }
  }
  // count unit squares whose centre lies inside (ray to the right crosses vertical edges)
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); let a = 0;
  for (let x = Math.min(...xs); x < Math.max(...xs); x++) for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
    const cx = x + 0.5, cy = y + 0.5; let n = 0;
    for (const [p, q] of edges) if (p[0] === q[0] && p[0] > cx && Math.min(p[1], q[1]) < cy && cy < Math.max(p[1], q[1])) n++;
    if (n % 2) a++;
  }
  return a;
}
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
/** a die (top, front, right); tipped right the left face comes up, tipped left the right face, forward the back, back the front */
function tipDie([T, F, R], dirs) {
  for (const d of dirs) {
    if (d === 'r') [T, R] = [7 - R, T];
    else if (d === 'l') [T, R] = [R, 7 - T];
    else if (d === 'v') [T, F] = [7 - F, T];
    else if (d === 'h') [T, F] = [F, 7 - T];
    else return null;
  }
  return { top: T, front: F, right: R };
}
const DIRV = { l: [-1, 0], r: [1, 0], o: [0, -1], u: [0, 1] };
const VIEWWORD = { kreis: 'Kreis', kreispunkt: 'Kreis mit Punkt', quadrat: 'Quadrat', rechteck: 'Rechteck', quadratx: 'Quadrat mit Kreuz', hochrechteck: 'hohes Rechteck', dreieck: 'Dreieck' };
const HEADV = { N: [0, -1], O: [1, 0], S: [0, 1], W: [-1, 0] };
const leftOf = ([dx, dy]) => [dy, -dx], rightOf = ([dx, dy]) => [-dy, dx];
const LANDNAME = { 'miscellaneous/house': 'Haus', 'christmas/church': 'Kirche', 'toys/slide': 'Rutsche', 'toys/swing': 'Schaukel', 'toys/sandbox': 'Sandkasten', 'furniture/bench': 'Bank', 'camping/tent': 'Zelt', 'around the house/mailbox': 'Briefkasten' };
/** the landmarks of a plan read from its drawing: cell -> picture */
function readPlans($) {
  return $('svg[data-mc-art="plan"]').map((i, s) => {
    const imgs = $(s).find('image[data-mc-pic]').map((j, im) => ({ x: +$(im).attr('x'), y: +$(im).attr('y'), w: +$(im).attr('width'), pic: $(im).attr('data-mc-pic') })).get();
    if (!imgs.length) return null;
    const cell = imgs[0].w + 6, at = {};
    for (const im of imgs) at[`${Math.round((im.x - 4) / cell)},${Math.round((im.y - 4) / cell)}`] = im.pic;
    const c = $(s).find('circle').first(); const start = c.length ? `${Math.floor((+c.attr('cx') - 1) / cell)},${Math.floor((+c.attr('cy') - 1) / cell)}` : null;
    return { at, start };
  }).get().filter(Boolean);
}
/** building views: front = the highest cube of each column seen from the front; right = of each row, front row first */
function bviews(H) {
  const rows = H.split('/').map((r) => r.split('').map(Number));
  const cols = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c])));
  return { front: cols, right: rows.map((r) => Math.max(...r)).reverse(), left: rows.map((r) => Math.max(...r)), back: cols.slice().reverse() };
}
const SOLIDVIEW = { // [front, side, top]; a standing cylinder is an upright rectangle from the front, a cone a circle with its tip from above, a square pyramid a square with its edges (diagonals) from above
  wuerfel: ['quadrat', 'quadrat', 'quadrat'], quader: ['rechteck', 'rechteck', 'rechteck'], kugel: ['kreis', 'kreis', 'kreis'],
  zylinder: ['hochrechteck', 'hochrechteck', 'kreis'], kegel: ['dreieck', 'dreieck', 'kreispunkt'], pyramide: ['dreieck', 'dreieck', 'quadratx'] };
const POLY = { wuerfel: [8, 12, 6], quader: [8, 12, 6], pyramide: [5, 8, 5], prisma: [6, 9, 5] };
const ROLLS = new Set(['kugel', 'zylinder', 'kegel']);
const SOLIDNAME = { wuerfel: 'Würfel', quader: 'Quader', pyramide: 'Pyramide', prisma: 'Prisma', zylinder: 'Zylinder', kegel: 'Kegel', kugel: 'Kugel' };
const TILE = { Quadrat: 'ja', Rechteck: 'ja', Dreieck: 'ja', Sechseck: 'ja', Raute: 'ja', 'Fünfeck': 'nein', Achteck: 'nein', Kreis: 'nein' };
const SIGN = { '+': 'plus', '−': 'minus', '-': 'minus', '·': 'mal', ':': 'geteilt' };
const DIRWORD = { u: 'unten', o: 'oben', l: 'links', r: 'rechts' };
const FAIRNAME = { fair: 'richtig gemessen', gap: 'mit Lücken', overlap: 'Klötze übereinander', shift: 'nicht am Anfang' };
const SEQNAME = { k: 'kleines Quadrat', q: 'Quadrat', r: 'Rechteck', d: 'Dreieck' };
const WAYNAME = { s: 'schrittweise', t: 'stellenweise', h: 'mit Hilfsaufgabe' };
const nextOf = (s) => { for (let p = 1; p < s.length; p++) { let okp = true; for (let i = p; i < s.length; i++) if (s[i] !== s[i - p]) { okp = false; break; } if (okp) return s[s.length - p]; } return null; };
const runLength = (s) => s.replace(/(.)\1*/g, (m, c) => c + m.length);
function stoerRow(op, rows) { // rows [[a,b]…]: the one row whose removal leaves both columns stepping evenly
  const lin = (vals, skip) => { const ix = vals.map((v, i) => [i, v]).filter(([i]) => i !== skip); const d = (ix[1][1] - ix[0][1]) / (ix[1][0] - ix[0][0]); return ix.every(([i, v]) => v === ix[0][1] + d * (i - ix[0][0])); };
  const fits = (k) => lin(rows.map((r) => r[0]), k) && lin(rows.map((r) => r[1]), k);
  const all = rows.map((_, k) => k).filter((k) => fits(k) && !(lin(rows.map((r) => r[0]), -1) && lin(rows.map((r) => r[1]), -1)));
  return all.length === 1 ? all[0] + 1 : null;
}
function changeText(op, d1, d2) {
  const d = op === '+' ? d1 + d2 : op === '-' ? d1 - d2 : null;
  if (d === null) return null; if (d === 0) return 'bleibt immer gleich';
  return `wird immer um ${Math.abs(d)} ${d > 0 ? 'größer' : 'kleiner'}`;
}
function convSmall(s) {
  const m = /^(\d+)(€|h|m|kg|Tage?)(\d+)(ct|min|cm|g|h)$/.exec(s); if (!m) return null;
  const f = { '€': 100, h: 60, m: 100, kg: 1000, Tag: 24, Tage: 24 }[m[2]];
  return `${Number(m[1]) * f + Number(m[3])} ${m[4]}`;
}
function ruleTruth(s) {
  let m = /^Jede Zahl, die durch (\d+) teilbar ist, ist auch durch (\d+) teilbar\.$/.exec(s); if (m) return Number(m[1]) % Number(m[2]) === 0;
  m = /^Jede gerade Zahl ist auch durch (\d+) teilbar\.$/.exec(s); if (m) return 2 % Number(m[1]) === 0;
  m = /^Jede Zahl mit der Endziffer (\d) ist durch (\d+) teilbar\.$/.exec(s); if (m) return Number(m[2]) === 2 ? Number(m[1]) % 2 === 0 : Number(m[2]) === 5 ? /[05]/.test(m[1]) : Number(m[2]) === 10 ? m[1] === '0' : null;
  return null;
}

/* ================================================================ one item: the gate's expected answer */
// returns { want, how } with want = the expected key, or the index of the right option (how 'idx'), or the multi key;
// null when the gate has no own way (the item is then only checked for its one right answer)
const TABLE = new Set(['angle', 'line', 'rel', 'term', 'trans', 'tpart', 'unit', 'vn', 'net', 'which', 'building', 'chart', 'tally', 'field', 'len', 'wid', 'stepord', 'err9', 'ecke', 'fair', 'sign']);
function expect(calc, ctx) {
  const m = /^([a-z0-9]+):(.*)$/s.exec(calc);
  // an expression with the form of its answer: |op = the task itself, |chain = the task and its result
  const fm = /^([\d+\-*/() ]+)\|(op|chain)$/.exec(calc);
  if (fm) { const e = fm[1], sh = e.replace(/\*/g, ' · ').replace(/-/g, ' − ').replace(/\+/g, ' + ').replace(/\s+/g, ' ').trim(); return { want: fm[2] === 'op' ? sh : `${sh} = ${evalExpr(e)}`, kind: 'own' }; }
  if (!m) {
    if (/^[\d(]/.test(calc) || /^(floor|ceil)\(/.test(calc)) { const v = evalExpr(calc); return { want: String(v), kind: 'own', eq: `${calc.replace(/\*/g, ' · ').replace(/-/g, ' − ').replace(/\+/g, ' + ').replace(/\s+/g, ' ').trim()} = ${v}` }; }
    return null;
  }
  const [, p, rest] = m, a = rest.split(':');
  const own = (want) => ({ want: String(want), kind: TABLE.has(p) ? 'table' : 'own' });
  const idx = (i) => ({ want: i, how: 'idx', kind: 'own' });
  switch (p) {
    case 'floor': case 'ceil': return own(evalExpr(calc));
    case 'dig': { const [e, i] = [a[0], Number(a[1])]; return own(digitAt(evalExpr(e), i)); }
    case 'forgot': case 'wrong': { const eq = rest.split('|'); const bad = eq.filter((x) => { const [l, r] = x.split('='); return evalExpr(l) !== evalExpr(r); }); return bad.length === 1 ? own(norm(bad[0])) : { want: '#two-or-none', kind: 'own' }; }
    case 'probe': case 'pvs': { const [l, r] = rest.split('='); return own(evalExpr(l) === Number(r) ? 'stimmt' : 'stimmt nicht'); }
    case 'way': return own(WAYNAME[a[0]]);
    case 'est': { const mm = /^(\d+)([+-])(\d+)$/.exec(rest); return mm ? own(mm[2] === '+' ? r10(+mm[1]) + r10(+mm[3]) : r10(+mm[1]) - r10(+mm[3])) : null; }
    case 'est10': { const mm = /^(\d+)\*(\d+)$/.exec(rest); return mm ? own(r10(+mm[1]) * +mm[2]) : null; }
    case 'fermi': return { want: evalExpr(rest), how: 'magnitude', kind: 'own' };
    case 'check': { const mm = /^(\d+)([+-])(\d+)=(\d+)$/.exec(rest); if (!mm) return null; const ex = mm[2] === '+' ? +mm[1] + +mm[3] : +mm[1] - +mm[3], es = mm[2] === '+' ? r10(+mm[1]) + r10(+mm[3]) : r10(+mm[1]) - r10(+mm[3]);
      return own(ex === +mm[4] ? 'kann stimmen' : Math.abs(+mm[4] - es) >= 20 ? 'kann nicht stimmen' : '#unclear'); }
    case 'enough': return own(evalExpr(a[1]) <= Number(a[0]) ? 'ja' : 'nein');
    case 'money': return own(euro(evalExpr(rest)));
    case 'time': case 'tt': return own(clock(evalExpr(rest)));
    case 'next': { const ts = a[0].split(',').map(Number), t = Number(a[1]); const n = ts.filter((x) => x >= t); return own(n.length ? clock(Math.min(...n)) : '#none'); }
    case 'latest': { const ts = a[0].split(',').map(Number), t = Number(a[1]); let k = -1; ts.forEach((x, i) => { if (x <= t) k = i; }); return own(`Bus ${k + 1}`); }
    case 'posts': return own(evalExpr(rest));
    case 'place': return own(digitAt(Number(a[0]), Number(a[1])));
    case 'word': return own(germanNumber(rest));
    case 'rank': { const vals = a[0].split(',').map(Number), x = Number(a[1]); const v = ctx.id === 'G1-962' ? vals[x] : (vals.includes(x) ? x : vals[x]); return own(vals.slice().sort((p1, p2) => p1 - p2).indexOf(v) + 1); }
    case 'mcm': return own(`${Math.floor(+rest / 100)} m ${+rest % 100} cm`);
    case 'cmp': { const [x, y] = rest.split('?').map(Number); if (!/^[<>=]$/.test(ctx.key)) return null; return own(x < y ? '<' : x > y ? '>' : '='); }
    case 'same': return own(convSmall(rest));
    case 'bw': case 'bh': { const pts = parsePts(rest); const xs = pts.map((q) => q[p === 'bw' ? 0 : 1]); return own(Math.max(...xs) - Math.min(...xs)); }
    case 'area': return own(rectArea(parsePts(rest)));
    case 'scale': { const f = Number(a[0]), base = parsePts(a[1]), want = normKey(base.map(([x, y]) => [x * f, y * f])); return idx(a[2].split('|').findIndex((o) => normKey(parsePts(o)) === want)); }
    case 'mirror': { const ax = Number(a[1]), exact = (q) => q.map((v) => v.join(',')).sort().join(';'), want = exact(parsePts(a[0]).map(([x, y]) => [2 * ax - x, y])); return idx(a[2].split('|').findIndex((o) => exact(parsePts(o)) === want)); }
    case 'mirrorok': { const ax = Number(a[1]), w = parsePts(a[0]).map(([x, y]) => [2 * ax - x, y]).map((q) => q.join(',')).sort().join(';'); return own(parsePts(a[2]).map((q) => q.join(',')).sort().join(';') === w ? 'richtig' : 'falsch'); }
    case 'band': case 'bandrule': {
      const seq = (p === 'band' ? a[1] : a[0]).split('|').map(parsePts);
      const T = Object.keys(G).filter((g) => seq.slice(1).every((s, j) => normKey(G[g](seq[j])) === normKey(s)));
      if (T.length !== 1) return { want: '#rule', kind: 'own' };
      if (p === 'bandrule') return own({ id: 'verschoben', flip: 'gespiegelt', rot: 'gedreht', rotBack: 'gedreht', half: 'gedreht' }[T[0]]);
      const nx = normKey(G[T[0]](seq[seq.length - 1])); return idx(a[2].split('|').findIndex((o) => normKey(parsePts(o)) === nx));
    }
    case 'tile': return own(TILE[rest]);
    case 'die7': { const cells = parsePts(a[0]), net = rollNet(cells); if (!net) return { want: '#not-a-net', kind: 'own' }; const vals = a[2].split(';'); const miss = cells.findIndex((c) => c.join(',') === a[1]); const op = net.opposite(cells[miss].join(',')); return own(7 - Number(vals[cells.findIndex((c) => c.join(',') === op)])); }
    case 'tip': { const d = a[0].split('').map(Number), r = tipDie(d, a[1].split(/,|/).filter(Boolean)); return r ? own(r[a[2] || 'top']) : null; }
    case 'netof': return idx(rest.split('|').findIndex((o) => !!rollNet(parsePts(o))));
    case 'gegenueber': { const [f, b] = a[0].split('/').map((x) => x.split(',')); const i = f.indexOf(a[1]); return own(i >= 0 ? b[i] : f[b.indexOf(a[1])]); }
    case 'zwischen': { const row = a[0].split(','), [x, y] = a[1].split(','); const i = row.indexOf(x), j = row.indexOf(y); return own(Math.abs(i - j) === 2 ? row[(i + j) / 2] : '#none'); }
    case 'ecke': { const f = a[0].split(','); return own(f[f.length - 1]); }
    case 'rel': case 'turns': {
      if (p === 'rel' && a.length === 1) return { want: { parallel: 'parallel', senkrecht: 'senkrecht', schraeg: 'keins von beiden' }[rest] || '#rel', kind: 'table' }; // linien: the drawn pair
      const me = a[0].split(',').map(Number); let h = HEADV[a[1]]; if (!h) return null;
      let cell;
      if (p === 'rel') { const side = a[2]; const v = side === 'vorn' ? h : side === 'hinten' ? [-h[0], -h[1]] : side === 'links' ? leftOf(h) : rightOf(h); cell = [me[0] + v[0], me[1] + v[1]]; }
      else { cell = me.slice(); for (const s of a[2].split(',')) { if (s === 'l') h = leftOf(h); else if (s === 'r') h = rightOf(h); else { const n = Number(s.slice(1)); cell = [cell[0] + h[0] * n, cell[1] + h[1] * n]; } } }
      const plan = ctx.plans.find((q) => q.start === a[0]); if (!plan) return { want: '#no-plan', kind: 'own' };
      if (p === 'rel') { const d = [cell[0] - me[0], cell[1] - me[1]]; for (let k = 2; k < 12; k++) { const far = plan.at[[me[0] + d[0] * k, me[1] + d[1] * k].join(',')]; if (far) return own('#two things lie ' + a[2] + ': also ' + LANDNAME[far]); } } // one right answer: nothing else further along that side
      return own(LANDNAME[plan.at[cell.join(',')]] || '#empty-cell');
    }
    case 'bags': { const [r1, b1] = a[0].split(',').map(Number), [r2, b2] = a[1].split(',').map(Number); const x = r1 * (r2 + b2), y = r2 * (r1 + b1); return own(x > y ? 'A' : x < y ? 'B' : 'gleich'); }
    case 'chance': { const [r, b] = a[0].split(',').map(Number), s = a.slice(1).join(':'); const has = (w) => new RegExp(`\\b${w}e\\b`).test(s); const red = has('rot'), blue = has('blau');
      if (/keine rote/.test(s)) return own(b === 0 ? 'unmöglich' : r === 0 ? 'sicher' : 'möglich');
      if (/rote oder (eine )?blaue|blaue oder (eine )?rote/.test(s)) return own(r + b > 0 ? 'sicher' : 'unmöglich');
      if (red) return own(r === 0 ? 'unmöglich' : b === 0 ? 'sicher' : 'möglich'); if (blue) return own(b === 0 ? 'unmöglich' : r === 0 ? 'sicher' : 'möglich'); return own('unmöglich'); }
    case 'expect': { const [r, b] = a[0].split(',').map(Number); return own(r > b ? 'rot' : r < b ? 'blau' : '#equal'); }
    case 'tallybag': return own(Number(a[0]) > Number(a[1]) ? 'Säckchen A' : 'Säckchen B');
    case 'div': { const n = Number(a[0]); return { want: a[1].split(',').map((d) => (n % Number(d) === 0 ? '1' : '0')).join(''), how: 'multi', kind: 'own' }; }
    case 'div3': return own(digitSum(Number(rest)) % 3 === 0 ? 'ja' : 'nein');
    case 'div3set': return { want: rest.split(',').map((x) => (digitSum(Number(x)) % 3 === 0 ? '1' : '0')).join(''), how: 'multi', kind: 'own' };
    case 'ends': { const d = Number(rest); return { want: Array.from({ length: 10 }, (_, i) => (Array.from({ length: 20 }, (__, k) => (k * d) % 10).includes(i) ? '1' : '0')).join(''), how: 'multi', kind: 'own' }; }
    case 'qs': return own(digitSum(Number(rest)));
    case 'rule': { const t = ruleTruth(rest); return t === null ? null : own(t ? 'stimmt' : 'stimmt nicht'); }
    case 'first': { const e = a[0]; const hasPar = /\(/.test(e); const o = a[1].split('|'); return own(hasPar ? o.find((x) => /\(/.test(x) || !/·/.test(x)) : o.find((x) => /·|:/.test(x))); }
    case 'brackets': { const [x, y, z] = a[0].split(',').map(Number), r = Number(a[1]); const p1 = (x + y) * z === r, p2 = x + y * z === r; return own(p1 && !p2 ? `(${x} + ${y}) · ${z}` : p2 && !p1 ? `${x} + ${y} · ${z} (keine Klammer nötig)` : '#both'); }
    case 'fits': { // the story says whether to round up (all must fit: "braucht man") or down (only full ones)
      const [l, r] = rest.split('='); const mm = /^(floor|ceil)\((\d+)\/(\d+)\)$/.exec(l); if (!mm) return null;
      const up = /braucht man/.test(ctx.card) ? true : /ganz füllen|kaufen|volle/.test(ctx.card) ? false : null; if (up === null) return { want: '#story', kind: 'own' };
      if (!ctx.card.includes(mm[2]) || !ctx.card.includes(mm[3])) return { want: '#numbers-not-in-story', kind: 'own' };
      return own((up ? Math.ceil(mm[2] / mm[3]) : Math.floor(mm[2] / mm[3])) === Number(r) ? 'passt' : 'passt nicht'); }
    case 'roundup': return /braucht man/.test(rest) ? own('eins mehr') : /ganz füllen|kaufen|volle/.test(rest) ? own('nicht mehr') : null;
    case 'codes': { const [n, k, rep] = a[0].split(',').concat(a.slice(1)); const N = Number(n), K = Number(k); let v = 1; for (let i = 0; i < K; i++) v *= rep === 'rep' ? N : N - i; return own(v); }
    case 'pairs': { const n = Number(rest); return own((n * (n - 1)) / 2); }
    case 'kind': return own(/[Nn]ummer/.test(rest) ? 'Nummer' : /€|Cent|kostet|Euro/.test(rest) ? 'Preis' : /\b(m|cm|km|mm)\b|lang|hoch|weit/.test(rest) ? 'Länge' : 'Anzahl');
    case 'change': { const [d1, d2] = a[1].split(',').map(Number); return own(changeText(a[0], d1, d2)); }
    case 'stoer': return own(stoerRow(a[0], a[1].split(';').map((r) => r.split(',').map(Number))));
    case 'dist': { const s = a[0].split(',').map(Number), t = a[1].split(',').map(Number), v = DIRV[a[2]]; return own(v[0] ? (t[0] - s[0]) * v[0] : (t[1] - s[1]) * v[1]); }
    case 'describe': { const mv = rest.match(/[uolr]\d+/g) || []; return own(`Geh ${mv.map((x) => `${x.slice(1)} Kästchen nach ${DIRWORD[x[0]]}`).join(', dann ')}.`); }
    case 'walk': { const s = a[0].split(',').map(Number), t = a[2];
      if (a.length === 2) { // a way in a plan: where does it end?
        let c = s.slice(); for (const [, d, n] of a[1].matchAll(/([lrou])(\d+)/g)) c = [c[0] + DIRV[d][0] * n, c[1] + DIRV[d][1] * n];
        const plan = ctx.plans.find((q) => q.start === a[0]); if (!plan) return { want: '#no-plan', kind: 'own' };
        return own(LANDNAME[plan.at[c.join(',')]] || '#empty-cell');
      } return idx(a[1].split('|').findIndex((o) => { let c = s.slice(); for (const d of o) c = [c[0] + DIRV[d][0], c[1] + DIRV[d][1]]; return c.join(',') === t; })); }
    case 'loop': return idx(a[1].split('|').indexOf(runLength(a[0])));
    case 'pattern': case 'seq': { const n = nextOf(a[0]); return idx(a[1].indexOf(n)); }
    case 'struct': return own(`${a[1]} und ${Number(a[0]) - Number(a[1])}`);
    case 'tens': return own(Math.floor(Number(rest) / 10));
    case 'ones': return own(Number(rest) % 10);
    case 'most': { const c = rest.split(',').map(Number), mx = Math.max(...c); return c.filter((x) => x === mx).length === 1 ? own(['rot', 'blau', 'gelb'][c.indexOf(mx)]) : { want: '#tie', kind: 'own' }; }
    case 'purse': return idx(a[1].split('|').findIndex((o) => evalExpr(o) === Number(a[0])));
    case 'bar': return own(a[0].split(',')[Number(a[1])]);
    case 'count': return own(digitSum(rest.replace(/\//g, '')));
    case 'plan': return own(a[0].replace(/\//g, '')[Number(a[1])]);
    case 'bview': { const v = bviews(a[1])[a[0]]; if (!v) return null; const flat = (x) => String([x].flat(4)); return idx((ctx.views || []).findIndex((x) => { try { return flat(JSON.parse(x)) === flat(v); } catch (e) { return false; } })); }
    case 'sview': { const v = SOLIDVIEW[a[1]]; const i = { f: 0, s: 1, t: 2, o: 2 }[a[0]]; return v && i !== undefined ? own(VIEWWORD[v[i]] || '#' + v[i]) : null; }
    case 'poly': return own(POLY[a[0]][Number(a[1])]);
    case 'roll': return { want: rest.split(',').map((k) => (ROLLS.has(k) ? '1' : '0')).join(''), how: 'multi', kind: 'own' };
    case 'kern': return { want: rest.split(',').map((x) => { const [f1, f2] = x.split(' · ').map(Number); return [1, 2, 5, 10].includes(f1) || [1, 2, 5, 10].includes(f2) ? '1' : '0'; }).join(''), how: 'multi', kind: 'own' };
    case 'inv': { const [x, y] = rest.split(',').map(Number); return own(`${x * y} : ${y} = ${x}`); }
    case 'swap': { const [x, y] = rest.split(',').map(Number); return own(`${y} · ${x} = ${x * y}`); }
    case 'sign': return own(SIGN[rest]);
    case 'err9': return own(`Er muss ${rest} abziehen, nicht 1.`);
    case 'angle': return own(`${rest}°`);
    case 'fair': return own(FAIRNAME.fair);
    case 'net': if (/,/.test(rest)) return own(rollNet(parsePts(rest)) ? 'ja' : 'nein'); return own(SOLIDNAME[rest]);
    case 'which': return own(SOLIDNAME[rest]);
    // a way told with landmarks: the first picture in direction d1 is passed, the second is where you stop; then k2 boxes in d2
    case 'lmwalk': { const plan = ctx.plans.find((q) => q.start === a[0]); if (!plan) return { want: '#no-plan', kind: 'own' };
      let c = a[0].split(',').map(Number); const hits = [];
      for (let k = 0; k < 12 && hits.length < 2; k++) { c = [c[0] + DIRV[a[1]][0], c[1] + DIRV[a[1]][1]]; const p = plan.at[c.join(',')]; if (p) hits.push([LANDNAME[p], c.slice()]); }
      if (hits.length < 2 || hits[0][0] !== a[2] || hits[1][0] !== a[3]) return own(`#the way does not pass ${a[2]} and stop at ${a[3]}`);
      c = hits[1][1]; const d2 = a[4][0], k2 = Number(a[4].slice(1));
      for (let k = 1; k <= k2; k++) { c = [c[0] + DIRV[d2][0], c[1] + DIRV[d2][1]]; if (k < k2 && plan.at[c.join(',')]) return own('#a picture on the second part of the way'); }
      return own(LANDNAME[plan.at[c.join(',')]] || '#empty-cell'); }
    // the same way back: the last part first, every direction turned round
    case 'back': { const mv = rest.match(/[uolr]\d+/g) || [], fl = { r: 'l', l: 'r', o: 'u', u: 'o' }; return own(`Geh ${mv.slice().reverse().map((x) => `${x.slice(1)} Kästchen nach ${DIRWORD[fl[x[0]]]}`).join(', dann ')}.`); }
    // the Rechnung that fits a story: the gate reads the story's verb
    case 'storyop': { const [x, y] = a[0].split(',').map(Number), st = ctx.near;
      if (/verteilt/.test(st)) return own(`${x * y} : ${y}`); if (/\bje\b/.test(st)) return own(`${y} · ${x}`); if (/kaputt|weg\b/.test(st)) return own(`${x} − ${y}`); if (/dazu/.test(st)) return own(`${x} + ${y}`); return own('#story'); }
    // a cuboid around the drawn building: its footprint is the occupied rows and columns (an empty column is no part of it)
    case 'cuboid': case 'cubmiss': { const H = rest.split('/').map((r) => r.split('').map(Number)), cols = H[0].map((_, c) => c).filter((c) => H.some((r) => r[c] > 0)), rows = H.map((_, r) => r).filter((r) => H[r].some((x) => x > 0));
      const full = rows.length * cols.length * Math.max(...H.flat()); return own(p === 'cuboid' ? full : full - H.flat().reduce((x, y) => x + y, 0)); }
    case 'stepord': return own(Number(rest) + 1);
    case 'chart': case 'building': case 'line': case 'term': case 'trans': case 'tpart': case 'unit': case 'vn': case 'tally': case 'field': case 'len': case 'wid': return own(rest);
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
  // the levels step up as designed
  const calcs = $('[data-mc-calc]').map((i, e) => $(e).attr('data-mc-calc')).get(), keys = $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key')).get();
  const P = LEVEL_PROMISE[`${id}|${lv}`]; if (P) { const why = P(calcs, keys, child); if (why) f.push(`${PN}: the level does not do what it promises (${why})`); }
  return f;
}
const sumsOf = (calcs) => calcs.filter((c) => /^\d+[+-]\d+$/.test(c)).map((c) => c.split(/([+-])/));
/** build-waves stops on an exerciseType that topics-taxonomy.json axes['exercise-type'] does not know */
let TAXO = {};
const exTypeFault = (id, t) => (TAXO[t.exerciseType] ? '' : `${id}: the exerciseType «${t.exerciseType}» is not in topics-taxonomy.json axes['exercise-type'] (build-waves stops)`);
const LEVEL_PROMISE = {
  'K-952|2': (c) => (sumsOf(c).some(([x, , y]) => +x + +y < 6) ? 'a total under 6 on level 2' : ''),
  'K-954|1': (c) => (sumsOf(c).some(([x]) => +x > 5) ? 'level 1 starts above 5' : ''),
  'K-954|2': (c) => (sumsOf(c).some(([x]) => +x < 6) ? 'a level-1 task (from 5 or less) on level 2' : ''),
  'K-958|3': (c) => (c.filter((x) => /^walk:/.test(x)).some((x) => x.split(':')[2].split('|')[0].length < 6) ? 'an arrow way shorter than 6 on level 3' : ''),
  'G2-962|3': (c) => (!c.some((x) => /^lmwalk:/.test(x)) || !c.some((x) => /^back:/.test(x)) ? 'no landmark way or no way back' : ''),
  'G3-851|2': (c) => (!c.some((x) => /^chance:\d+,0:/.test(x)) ? 'no bag of one colour (sicher / unmöglich)' : ''),
  'G3-855|2': (c, k) => (Number(k[0]) < 9 || !c.includes('codes:2,3,rep') ? 'level 2 not bigger than level 1' : ''),
  'G3-855|3': (c) => (!c.some((x) => /^pairs:[56]$/.test(x)) || !c.includes('codes:4,3,norep') ? 'level 3 repeats level 1' : ''),
};

/* ================================================================ 2. pages */
const TOLD = {}; // prefix -> counts
function pageFaults(id, lv, built, T) {
  const f = [], $ = cheerio.load(built.html, null, false), PN = `${id} L${lv}`;
  const $t = cheerio.load(built.html, null, false); $t('style,script').remove(); const text = norm($t.root().text());
  if (ENGLISH.test(unquoted(text).replace(/\b(Bus|Start|Ziel)\b/g, ''))) f.push(`${PN}: an English word on the page («${(ENGLISH.exec(unquoted(text)) || [''])[0]}»)`);
  if (/\{|\}|undefined|NaN|\[object/.test(text)) f.push(`${PN}: a placeholder on the page`);
  if (BAND(id) === 'K' && /[+−=×·]/.test(text)) f.push(`${PN}: a calculation sign on a Vorschule page`);
  const ctx = { id, plans: readPlans($), key: '', card: '' };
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
    if (multi) { const bits = opts.map((j, o) => ($(o).attr('data-c3-right') === '1' ? '1' : '0')).get().join(''); if (bits !== key) f.push(`${PN} ${name}: the ticks ${bits} are not the key ${key}`); }
    const calcEl = it.is('[data-mc-calc]') ? it : it.find('[data-mc-calc]').first();
    const calc = calcEl.length ? calcEl.attr('data-mc-calc') : null;
    if (!calc) return;
    const pfx = (/^([a-z0-9]+):/.exec(calc) || [, /^(floor|ceil)/.test(calc) || /^[\d(]/.test(calc) ? '#arith' : calc])[1];
    ctx.key = key; ctx.card = norm(it.parent().parent().text()); ctx.near = norm(it.parent().text()); ctx.views = it.find('svg[data-mc-view]').map((j, v) => $(v).attr('data-mc-view')).get();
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
const newT = () => ({ pos: {}, len: {}, sets: {}, vals: {}, side: {}, page: {} });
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
    for (const lv of [1, 2, 3]) { const a = buildPage(t, lv, 1).html, b = buildPage(t, lv, 2).html; ok(a !== b, `${id} L${lv}: copies 1 and 2 are the same`); }
  }
  console.log(`registry: ${Object.keys(types).length} types (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  /* 2. pages, 3. tells, 4. teacher */
  let pages = 0;
  for (const id of Object.keys(types)) {
    for (const lv of [1, 2, 3]) {
      const T = newT(); let pf = 0;
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(types[id], lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: does not build (${e.message.slice(0, 120)})`); continue; }
        pages++;
        const f = pageFaults(id, lv, b, T).concat(s <= 40 ? teacherFaults(`${id} L${lv} seed ${s}`, b.html, b.extra) : []);
        f.forEach((x) => { if (pf < 4) ok(false, x + (s > 1 ? ` (seed ${s})` : '')); pf++; });
        if (!f.length) pass++;
        collectPattern(`${id} L${lv}`, b.html);
      }
      if (pf > 4) ok(false, `${id} L${lv}: ${pf - 4} more page faults`);
      const tf = tellFaults(`${id} L${lv}`, T); tf.forEach((x) => ok(false, x)); if (!tf.length) pass++;
      for (const [k, P] of Object.entries(PATS)) if (k.startsWith(`${id} L${lv}|`)) { const pa = patternFaults(P, k); pa.forEach((x) => ok(false, x)); if (!pa.length) pass++; }
    }
  }
  const own = Object.values(TOLD).reduce((a, x) => a + x.own, 0), tab = Object.values(TOLD).reduce((a, x) => a + x.table, 0), none = Object.values(TOLD).reduce((a, x) => a + x.none, 0);
  console.log(`pages: ${pages} built; calculations recomputed by the gate ${own}, checked against its tables ${tab}, judgement items (one right answer only) ${none} [${Object.entries(TOLD).filter(([, x]) => x.none).map(([k]) => k).join(' ')}] (${((Date.now() - t0) / 1000).toFixed(0)} s)`);

  /* 6. poisons */
  let killed = 0, poisons = 0, controls = 0, cleanN = 0;
  const clean = (name, faults) => { controls++; if (!faults.length) cleanN++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON && types['G3-994'] && types['K-952'] && types['G2-960'] && types['G3-998']) {
    const pf = (id, lv, b) => pageFaults(id, lv, b, newT());
    const b1 = buildPage(types['G2-960'], 1, 1);
    clean('P0 G2-960 L1', pf('G2-960', 1, b1));
    // P1 a key one off: the gate recomputes it
    judge('P1 a sum one off', pf('G2-960', 1, { ...b1, html: b1.html.replace(/(data-c3-key=")(\d+)(")/, (m, x, n, z) => x + (Number(n) + 1) + z) }), /the gate computes|is not the key/);
    // P2 two right options
    judge('P2 two right options', pf('G2-960', 1, { ...b1, html: b1.html.replace(/data-c3-right="0"/, 'data-c3-right="1"') }), /2 right options/);
    // P3 a plus sign on a Vorschule page
    const bk = buildPage(types['K-952'], 1, 1);
    clean('P0 K-952 L1', pf('K-952', 1, bk));
    judge('P3 a plus sign on a Vorschule page', pf('K-952', 1, { ...bk, html: bk.html.replace(/(<\/div>)/, ' 3 + 2 $1') }), /calculation sign on a Vorschule page/);
    // P4 an English word
    judge('P4 an English word', pf('K-952', 1, { ...bk, html: bk.html.replace(/(<\/div>)/, ' Count the apples $1') }), /English word/);
    // P5 geometry: the non-net marked right (cube nets folded by the gate)
    const bn = buildPage(types['G3-994'], 1, 1), $n = cheerio.load(bn.html, null, false);
    clean('P0 G3-994 L1', pf('G3-994', 1, bn));
    const netItem = $n('[data-c3-item]').filter((i, e) => /^netof:/.test($n(e).find('[data-mc-calc]').attr('data-mc-calc') || $n(e).attr('data-mc-calc') || '')).first();
    netItem.find('[data-c3-opt]').each((i, o) => { $n(o).attr('data-c3-right', $n(o).attr('data-c3-right') === '1' ? '0' : (i === 0 || $n(o).prev().attr('data-c3-right') === '1' ? '1' : '0')); });
    const wrongOpt = netItem.find('[data-c3-opt][data-c3-right="1"]').first().attr('data-c3-opt'); netItem.attr('data-c3-key', wrongOpt || '');
    judge('P5 a shape that does not fold marked as the net', pf('G3-994', 1, { ...bn, html: $n.html() }), /the gate's answer is option/);
    // P6 a die: the top after tipping one off
    const bt = buildPage(types['G3-994'], 3, 1);
    clean('P0 G3-994 L3', pf('G3-994', 3, bt));
    judge('P6 the top of a tipped die wrong', pf('G3-994', 3, { ...bt, html: bt.html.replace(/(data-c3-item="[^"]*"[^>]*data-c3-key=")(\d)("[^>]*data-mc-calc="tip:)/, (m, x, n, z) => x + (Number(n) % 6 + 1) + z) }), /the gate computes/);
    // P7 a plan read wrong: the landmark of a "rel" item swapped
    const bp = buildPage(types['G3-998'], 2, 1);
    clean('P0 G3-998 L2', pf('G3-998', 2, bp));
    const $p = cheerio.load(bp.html, null, false); const ri = $p('[data-c3-item]').filter((i, e) => /^rel:/.test($p(e).attr('data-mc-calc') || $p(e).find('[data-mc-calc]').attr('data-mc-calc') || '')).first();
    const ro = ri.find('[data-c3-opt]'); const rr = ro.filter((i, o) => $p(o).attr('data-c3-right') === '1'); const other = ro.filter((i, o) => $p(o).attr('data-c3-right') !== '1').first();
    rr.attr('data-c3-right', '0'); other.attr('data-c3-right', '1'); ri.attr('data-c3-key', other.attr('data-c3-opt'));
    judge('P7 the wrong landmark marked in a plan', pf('G3-998', 2, { ...bp, html: $p.html() }), /the gate computes/);
    // P9 a Strecke / Gerade / Strahl drawn without its line (the 2026-12-17 defect)
    const bl = buildPage(types['G2-963'], 1, 1);
    clean('P0 G2-963 L1', pf('G2-963', 1, bl));
    judge('P9 a line item drawn without its line', pf('G2-963', 1, { ...bl, html: bl.html.replace(/(<svg[^>]*data-mc-art="line"[^>]*>)([\s\S]*?)(<\/svg>)/g, (m, x, y, z) => x + y.replace(/<line\b[^>]*\/>/g, '') + z) }), /has no line/);
    // P10 a second «So sehe ich es» card that makes the same number (the 2026-12-17 defect)
    const bs = buildPage(types['G1-961'], 1, 1);
    clean('P0 G1-961 L1', pf('G1-961', 1, bs));
    { const $s = cheerio.load(bs.html, null, false); const si = $s('[data-c3-item]').filter((j, el) => /^struct:/.test($s(el).attr('data-mc-calc') || $s(el).find('[data-mc-calc]').attr('data-mc-calc') || '')).first(); const v = Number((si.attr('data-mc-calc') || si.find('[data-mc-calc]').attr('data-mc-calc')).split(':')[1]); const bb = Number((si.attr('data-mc-calc') || si.find('[data-mc-calc]').attr('data-mc-calc')).split(':')[2]); si.find('[data-c3-opt]').filter((j, o) => $s(o).attr('data-c3-right') !== '1').first().attr('data-c3-opt', `${v - bb} und ${bb}`);
      judge('P10 the field\'s pair turned round on a second card', pf('G1-961', 1, { ...bs, html: $s.html() }), /2 cards show the field's order/); }
    // P10b no wrong card with the same number in another order (then the structure is not checked)
    { const $s = cheerio.load(bs.html, null, false); const si = $s('[data-c3-item]').filter((j, el) => /^struct:/.test($s(el).attr('data-mc-calc') || $s(el).find('[data-mc-calc]').attr('data-mc-calc') || '')).first(); const v = Number((si.attr('data-mc-calc') || si.find('[data-mc-calc]').attr('data-mc-calc')).split(':')[1]);
      si.find('[data-c3-opt]').filter((j, o) => $s(o).attr('data-c3-right') !== '1').each((j, o) => { $s(o).attr('data-c3-opt', `${v} und ${j + 1}`); });
      judge('P10b no same-number card', pf('G1-961', 1, { ...bs, html: $s.html() }), /no card with the same number in another order/); }
    // P11 a second landmark further along the child's line of sight (the 2026-12-17 defect: Bank and Sandkasten both "vor dem Kind")
    { const bq = buildPage(types['G3-998'], 2, 1); clean('P0 G3-998 L2', pf('G3-998', 2, bq));
      const $q = cheerio.load(bq.html, null, false); const sv = $q('svg[data-mc-art="plan"]').first(); const ims = sv.find('image[data-mc-pic]');
      const cs = +ims.first().attr('width') + 6; const calc = $q('[data-mc-calc^="rel:"]').first().attr('data-mc-calc').split(':');
      const me = calc[1].split(',').map(Number), hv = HEADV[calc[2]];
      let tgt = null; for (const sg of [1, -1]) { for (let k = 2; k < 8; k++) { const c = [me[0] + sg * hv[0] * k, me[1] + sg * hv[1] * k]; if (c[0] >= 0 && c[0] < 7 && c[1] >= 0 && c[1] < 5) { tgt = c; break; } } if (tgt) break; }
      const far = ims.filter((j, im) => { const cx = Math.round((+$q(im).attr('x') - 4) / cs), cy = Math.round((+$q(im).attr('y') - 4) / cs); return Math.abs(cx - me[0]) + Math.abs(cy - me[1]) > 1; }).first();
      far.attr('x', String(4 + tgt[0] * cs)).attr('y', String(4 + tgt[1] * cs));
      judge('P11 two landmarks on one side of the child', pf('G3-998', 2, { ...bq, html: $q.html() }), /two things lie/); }
    /* ---- fix round 2026-12-17: one poison per new fault class (clean controls above / beside) ---- */
    const firstItem = (h, re, lvId) => { const $x = cheerio.load(h, null, false); const it = $x('[data-c3-item]').filter((j, e) => re.test($x(e).attr('data-mc-calc') || $x(e).find('[data-mc-calc]').attr('data-mc-calc') || '')).first(); return [$x, it]; };
    const seekPage = (id, lv, re) => { for (let sd = 1; sd <= 40; sd++) { const b = buildPage(types[id], lv, sd); if (re.test(b.html)) return b; } return null; };
    const spoilX = (b, fn) => b.extra.map((x) => ({ ...x, bodyHtml: fn(x.bodyHtml) }));
    // PE exerciseType unknown to the taxonomy
    clean('PE0 the 45 exerciseTypes', Object.entries(types).map(([id, t]) => exTypeFault(id, t)).filter(Boolean));
    judge('PE1 an exerciseType the taxonomy does not know', [exTypeFault('K-952', { ...types['K-952'], exerciseType: 'zaehlen-bis-zehn' })].filter(Boolean), /is not in topics-taxonomy/);
    // PV the right value always the same / always the largest (over the seeds)
    { const T = newT(); T.vals['x|3'] = Array(400).fill(7); judge('PV1 the answer always 7', tellFaults('PV', T), /is 7 in 100 %/);
      const T2 = newT(); T2.side['x|3'] = Array(400).fill('max'); judge('PV2 the answer always the largest', tellFaults('PV', T2), /largest option in 100 %/);
      const T3 = newT(); T3.vals['x|3'] = Array.from({ length: 400 }, (_, i) => 2 + (i % 7)); T3.side['x|3'] = Array.from({ length: 400 }, (_, i) => ['min', 'mid', 'max'][i % 3]); clean('PV0 values and sides that vary', tellFaults('PV', T3)); }
    // PR the same answer three times on one page
    { const [$r] = firstItem(bk.html, /^\d+\+\d+$/); let n = 0; $r('[data-c3-item]').each((j, e) => { if (n < 3) { $r(e).find('[data-c3-opt][data-c3-right="1"]').attr('data-c3-opt', '9'); n++; } });
      judge('PR the answer 9 three times on a page', pf('K-952', 1, { ...bk, html: $r.html() }), /the answer 9 3 times/); }
    // PK internal codes on the page or the Lösung
    judge('PK1 a raw view code on the Lösung', pf('G2-960', 1, { ...b1, extra: spoilX(b1, (h) => h.replace('Lösung', 'Lösung kreispunkt')) }), /internal code/);
    judge('PK2 a cell list on the Lösung', pf('G2-960', 1, { ...b1, extra: spoilX(b1, (h) => h.replace('Lösung', 'Lösung [[1,1,1]]')) }), /internal code/);
    judge('PK3 a camelCase name on the page', pf('G2-960', 1, { ...b1, html: b1.html.replace(/(<\/div>)/, ' gehtWeiter $1') }), /internal code/);
    // PN notation: 7:35 Uhr, 18: 9
    judge('PN1 a time with a colon', pf('G2-960', 1, { ...b1, extra: spoilX(b1, (h) => h.replace('Lösung', 'Lösung 7:35 Uhr')) }), /time written with a colon/);
    judge('PN2 a division without its spaces', pf('G2-960', 1, { ...b1, html: b1.html.replace(/(<\/div>)/, ' 18: 9 $1') }), /division sign without its spaces/);
    // PI an item under the wrong task number
    { const bi = buildPage(types['G2-970'], 1, 1); clean('PI0 G2-970 L1', pf('G2-970', 1, bi));
      judge('PI an item numbered for task 1 under task 2', pf('G2-970', 1, { ...bi, html: bi.html.replace(/data-c3-item="2a"/, 'data-c3-item="1z"') }), /stands under task/); }
    // PD the same task twice on one page
    { const bd = buildPage(types['G2-974'], 1, 1); clean('PD0 G2-974 L1', pf('G2-974', 1, bd)); const $d = cheerio.load(bd.html, null, false); const c = $d('[data-c3-item]').first().parent().parent(); c.after($d.html(c));
      judge('PD the same task twice', pf('G2-974', 1, { ...bd, html: $d.html() }), /the same task twice/); }
    // PS a row to order that is already in order
    { let lvo = 0, bo2 = null; for (const l of [1, 2, 3]) { bo2 = seekPage('G3-999', l, /data-mc-calc="rank:/); if (bo2) { lvo = l; break; } }
      if (bo2) { const h = bo2.html.replace(/data-mc-calc="rank:([\d,]+):/g, (m, l) => `data-mc-calc="rank:${l.split(',').map(Number).sort((a, b) => a - b).join(',')}:`);
        judge('PS a row already in order', pf('G3-999', lvo, { ...bo2, html: h }), /already in order/); } else ok(false, 'PS: no rank item found in G3-999'); }
    // PG grade content
    { const bg = buildPage(types['G1-960'], 1, 1); clean('PG0 G1-960 L1', pf('G1-960', 1, bg));
      judge('PG1 a Hunderterfeld in Klasse 1', pf('G1-960', 1, { ...bg, extra: spoilX(bg, (h) => h.replace('Lösung', 'Lösung Legen Sie das Hunderterfeld aus.')) }), /Hunderterfeld in Klasse 1/);
      judge('PG2 the Geodreieck in Klasse 2', pf('G2-960', 1, { ...b1, extra: spoilX(b1, (h) => h.replace('Lösung', 'Lösung Nehmen Sie das Geodreieck.')) }), /Geodreieck in Klasse 2/);
      judge('PG3 a weight in Klasse 2', pf('G2-960', 1, { ...b1, html: b1.html.replace(/(<\/div>)/, ' Der Hund wiegt 3 kg. $1') }), /weights in Klasse 2/);
      judge('PG4 a number above 10 in the Vorschule', pf('K-952', 1, { ...bk, html: bk.html.replace(/data-c3-opt="(\d)"/, 'data-c3-opt="12"') }), /on a Vorschule page/); }
    // PP a pronoun that gives the line word away (Sie → die Gerade / Strecke)
    { const bpn = buildPage(types['G2-963'], 3, 1); clean('PP0 G2-963 L3', pf('G2-963', 3, bpn));
      judge('PP a pronoun before Strecke / Gerade / Strahl', pf('G2-963', 3, { ...bpn, html: bpn.html.replace('Diese Linie ', 'Sie ') }), /pronoun gives the line word away/); }
    // PC the cuboid key read from another building
    { const bc = buildPage(types['G2-967'], 3, 1); clean('PCB0 G2-967 L3', pf('G2-967', 3, bc));
      judge('PCB a key for another building', pf('G2-967', 3, { ...bc, html: bc.html.replace(/data-mc-plan="[^"]*"/, 'data-mc-plan="330/110"') }), /is not the drawn building/); }
    // PW the Quader offered beside the Würfel clue
    { const bw2 = seekPage('G2-966', 3, /which:wuerfel/); if (bw2) { clean('PW0 G2-966 L3', pf('G2-966', 3, bw2)); const [$w, wi] = firstItem(bw2.html, /^which:wuerfel$/); wi.find('[data-c3-opt][data-c3-right!="1"]').first().attr('data-c3-opt', 'Quader');
      judge('PW the Quader beside the Würfel clue', pf('G2-966', 3, { ...bw2, html: $w.html() }), /every Würfel is a Quader/); } else ok(false, 'PW: no which:wuerfel item in G2-966 L3'); }
    // PJ a plus beside a «je» story
    { const bj = seekPage('G2-973', 1, /data-mc-calc="storyop:/); clean('PJ0 G2-973 L1', pf('G2-973', 1, bj)); const $j = cheerio.load(bj.html, null, false);
      const ji = $j('[data-c3-item]').filter((j, e) => /^storyop:/.test($j(e).attr('data-mc-calc') || $j(e).find('[data-mc-calc]').attr('data-mc-calc') || '') && /\bje\b/.test(norm($j(e).parent().text()))).first();
      ji.find('[data-c3-opt][data-c3-right!="1"]').first().attr('data-c3-opt', '8 + 3');
      judge('PJ a plus beside the «je» story', pf('G2-973', 1, { ...bj, html: $j.html() }), /a plus beside the «je» story/); }
    // PT2 a child at two tables
    { const bt2 = buildPage(types['G2-965'], 1, 1); clean('PT0 G2-965 L1', pf('G2-965', 1, bt2)); const $t = cheerio.load(bt2.html, null, false);
      $t('svg[data-mc-art="tabletop"]').slice(0, 2).each((j, sv) => { $t(sv).append('<text x="0" y="0">Finn</text>'); });
      judge('PT2 Finn at two tables', pf('G2-965', 1, { ...bt2, html: $t.html() }), /sits at two tables/); }
    // PL a level that does not do what it promises (G2-962 L3 without its landmark way)
    { const bl3 = buildPage(types['G2-962'], 3, 1); clean('PL0 G2-962 L3', pf('G2-962', 3, bl3));
      judge('PL level 3 without the landmark way', pf('G2-962', 3, { ...bl3, html: bl3.html.replace(/data-mc-calc="lmwalk:/g, 'data-mc-calc="walkx:') }), /does not do what it promises/);
      const [$b, bi2] = firstItem(bl3.html, /^back:/); const os = bi2.find('[data-c3-opt]'), r = os.filter((j, o) => $b(o).attr('data-c3-right') === '1'), w = os.filter((j, o) => $b(o).attr('data-c3-right') !== '1').first();
      r.attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); bi2.attr('data-c3-key', w.attr('data-c3-opt'));
      judge('PL2 the way back marked wrong', pf('G2-962', 3, { ...bl3, html: $b.html() }), /the gate computes|is not the key|the gate's answer/); }
    // PA2 the tip arrows on the page are not the tips in the key
    judge('PTA arrows that show other tips', pf('G3-994', 3, { ...bt, html: bt.html.replace(/data-mc-tips="([^"]*)"/, (m, x) => `data-mc-tips="${x === 'N' ? 'S' : 'N'}"`) }), /the arrows show/);
    // P8 the tells: the right option always first
    { const T = newT(); for (let i = 0; i < 400; i++) (T.pos['x|3'] = T.pos['x|3'] || []).push(0); judge('P8 the right option always first', tellFaults('P8', T), /stands at places 1-3 in 100\/0\/0/); const T2 = newT(); for (let i = 0; i < 400; i++) (T2.pos['x|3'] = T2.pos['x|3'] || []).push(i % 3); clean('P0 places that vary', tellFaults('P0', T2)); }
    // PA (qa/verify-de-su-b.js): one answer pattern
    { const mk = (sh) => ({ shapes: Array.from({ length: 400 }, (_, i) => sh(i)), raws: Array.from({ length: 400 }, (_, i) => sh(i)), keys: new Set(['a', 'b']) });
      clean('PA0 shapes that vary', patternFaults(mk((i) => ['abba', 'aaba', 'abaa', 'abbb', 'aabb', 'abab', 'abbaa'][i % 7]), 'PA'));
      judge('PA1 one pattern on every copy', patternFaults(mk(() => 'abba'), 'PA'), /follow one pattern \(abba\) on 100 %/);
      judge('PA2 two statements always «stimmt»', patternFaults({ shapes: Array(400).fill('aa'), raws: Array(400).fill('stimmt|stimmt'), keys: new Set(['stimmt', 'stimmt nicht']) }, 'PA'), /the same answers \(stimmt\|stimmt\)/); }
    // PB/PC (qa/verify-de-su-b.js): the teacher page
    const bw = buildPage(types['K-958'], 1, 1);
    clean('PB0 K-958 L1 teacher page', teacherFaults('PB', bw.html, bw.extra));
    const spoil = (b, fn) => b.extra.map((x) => ({ ...x, bodyHtml: fn(x.bodyHtml) }));
    judge('PB1 «kein Würfel abgebildet»', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Auf dem Blatt ist kein Würfel abgebildet. Lösung'))), /says what is not on the page/);
    const noWrite = !/schreib/i.test(norm(cheerio.load(bw.html, null, false).root().text())) && !/data-mc-open|data-mc-box/.test(bw.html);
    if (noWrite) judge('PB3 «Danach schreibt das Kind» on a page without writing', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Danach schreibt das Kind seinen Weg auf. Lösung'))), /the child writes; the page has no writing/);
    else ok(false, 'PB3: K-958 L1 has writing; pick another page for the poison');
    judge('PB4 the box read aloud on a page without a box', teacherFaults('PB', bw.html, spoil(bw, (h) => h.replace('Lösung', 'Lesen Sie den Kasten vor. Lösung'))), /reads a box the page does not have/);
    clean('PC0 G2-960 L1 with its Lösung', teacherFaults('PC', b1.html, b1.extra));
    judge('PC1 closed items, no teacher page', teacherFaults('PC', b1.html, []), /closed items but no «Lösung»/);
    const bo = buildPage(types['G2-961'], 2, 1);
    clean('PC2 G2-961 L2 with what counts', teacherFaults('PC', bo.html, bo.extra));
    judge('PC3 a writing task with no word on what counts', teacherFaults('PC', bo.html, spoil(bo, (h) => h.replace(/Was zählt/g, 'Hinweis').replace(/zählt/g, 'gilt').replace(/keine falsche Antwort/g, 'ein Hinweis').replace(/Der eigene/g, 'Ein'))), /no word on what counts/);
    // PT the teacher page in du-form
    judge('PT a teacher page that says du', pf('G2-960', 1, { ...b1, extra: spoil(b1, (h) => h.replace('Lösung', 'Hilf dir selbst. Lösung')) }), /teacher page says «du»|says «dir»/);
  }

  /* 5. render */
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(WG, 'out', 'qa-de-math-c2'); fs.mkdirSync(OUTD, { recursive: true });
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
      if (!NO_POISON && types['G2-960']) {
        const t = types['G2-960'], S = withLevelInstruction(resolveStrings('G2-960', 'de', t), 'G2-960', 1, 'de'), strs = { title: S.title, instruction: S.instruction, source: 'locale' };
        clean('PR0 the rendered G2-960 L1 page', await one(t, 1, 1, 'poison-clean', strs));
        const tall = Object.assign(Object.create(Object.getPrototypeOf(t)), t, { build: (...xs) => { const b = t.build(...xs); return { ...b, bodyHtml: b.bodyHtml.replace(/<\/div>\s*$/, '<div data-dk-box style="height:260px;width:100px;border:1px solid #000"></div></div>') }; } });
        judge('PR1 a page 260 px too tall', await one(tall, 1, 1, 'poison-tall', strs), /stack|below the body|overflow|exceeds/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
  }

  if (!NO_POISON) console.log(`poisons: ${killed}/${poisons} killed; controls: ${cleanN}/${controls} clean`);
  console.log(`checks: ${pass} passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  fails.slice(0, SHOW).forEach((x) => console.log('FAIL ' + x));
  process.exit(fails.length ? 1 : 0);
})();
