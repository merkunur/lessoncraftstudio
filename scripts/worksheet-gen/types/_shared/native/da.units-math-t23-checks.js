/**
 * da.units-math-t23-checks.js: the cards of the tjek and evalueringer in matematik (2. and 3. klasse) and of the four units of tænkeopgaver,
 * Daily Teaching System, batch da-units-math-23, 2026-12-29; form of the sister file da.units-math-k1-checks.js. The thinking unit of
 * børnehaveklassen is an observation: three short parts with pictures (the adult reads, the child circles) and one the adult watches (WRITE;
 * rubrics/da.json). The cards come in by `chain` (lib/native-pages.js); no page is touched. The place of a right answer is set here.
 * The ladders of matematik (placement) take cards of these sets and of the sets of 1. klasse (LADDER).
 */
'use strict';
const KIT = require('../de-check-kit.js');
const D2 = require('./_da-units-math-23-checks-data-2.js'), D3 = require('./_da-units-math-23-checks-data-3.js'), K = require('./_da-units-math-23-checks-data-t.js'), Y = require('./_da-units-math-23-checks-data-y.js');
const { esc, INK, TEAL } = KIT, K1 = require('./da.units-math-k1-checks.js').SETS;   // the cards of 0. and 1. klasse: this file loads after them
const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${TEAL};display:flex;gap:7px;align-items:center}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .fkm-o{display:flex;flex-wrap:nowrap;gap:9px;align-items:stretch}
[data-dec] .fkm-o.col{flex-direction:column;align-items:flex-start;gap:6px}
[data-dec] .fkm-o .dec-o{padding:5px 8px;border-radius:14px;line-height:0;min-height:42px}
[data-dec] .fkm-n .dec-o{line-height:1;font-size:25px;font-weight:800;min-width:58px;color:${INK}}
[data-dec] .fkm-t .dec-o{line-height:1.15;font-size:18px;font-weight:800;color:${INK};min-height:36px;padding:5px 11px}
[data-dec] .fkm-f{line-height:0}
[data-dec] .fkm-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:1.36;color:${INK};padding:6px 11px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;box-sizing:border-box;max-width:272px}
[data-dec] .fkm-s.big{max-width:none;font-weight:800;font-size:23px;line-height:30px;white-space:pre}
[data-dec] .fkm-e{font-family:'Nunito',sans-serif;font-weight:800;font-size:22px;line-height:44px;color:${INK};display:flex;align-items:center;gap:8px;white-space:nowrap}
[data-dec] .fkm-e .dec-gap{height:42px;margin:0}
[data-dec] .fkm-w::before{content:attr(data-w)}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const rightOf = (it) => (it.gap ? String(it.gap[1]) : it.o[it.r].c);
const keyOf = (it) => [it.q, it.s || '', it.gap ? it.gap.join('_') : it.o.map((o) => o.c).slice().sort().join(',')].join('|');
/** the cards of form A and form B stand in pairs of about the same size: the order of the cards of these parts (places in the list of the data file) */
const ORDER = { 'da2-mat-regnehistorier-100|G2-512': '0213', 'da2-mat-gange|G2-209': '0132', 'da2-mat-dele|G2-216': '2103', 'da2-mat-statistik-chance|G2-940': '0213', 'da2-mat-maaling|G2-235': '0132', 'da2-mat-penge|G2-472': '2103', 'da3-mat-plus-1000|G3-359': '0132', 'da3-mat-plus-1000|G3-389': '0132', 'da3-mat-minus-1000|G2-256': '0213', 'da3-mat-minus-1000|G2-502': '2103', 'da3-mat-minus-1000|G3-362': '2103', 'da3-mat-tabeller-2-5|G3-308': '3120', 'da3-mat-tabeller-2-5|G3-371': '0213', 'da3-mat-tabeller-6-9|G3-405': '0132', 'da3-mat-division|G3-309': '0213', 'da3-mat-division|G3-380': '2103', 'da3-mat-laengde-areal|G3-337': '0132', 'da3-mat-vaegt-rumfang|G2-262': '0132', 'da3-mat-moenstre|G3-244': '0132', 'da3-mat-store-gangestykker|G3-491': '0213', 'year-2-math-end|G2-211': '0321', 'year-2-math-end|G2-216': '0213', 'year-2-math-middle|G2-304': '2103', 'year-2-math-middle|G2-209': '0321', 'year-2-math-beginning|G1-567': '0132', 'year-3-math-end|G3-337': '0132', 'year-3-math-middle|G2-502': '2103', 'year-3-math-middle|G3-485': '0213', 'year-3-math-middle|G3-311': '0132' };
/** one flat list: SETS[check end or year id][type] = { say, A: [cards], B: [cards] } */
const SETS = {};
for (const [id, src] of [...Object.entries(D2.UNIT).map(([u, x]) => ['da2-mat-' + u, x]), ...Object.entries(D3.UNIT).map(([u, x]) => ['da3-mat-' + u, x]), ...Object.entries(K.UNIT), ...Object.entries(Y.YEAR)]) {
  SETS[id] = {};
  for (const [t, l0] of Object.entries(src)) { const say = typeof l0[0] === 'string' ? l0[0] : null, l1 = say ? l0.slice(1) : l0, l = ORDER[id + '|' + t] ? [...ORDER[id + '|' + t]].map((i) => l1[i]) : l1; if (l.length % 2 || l.length < 4) throw new Error('da-math-23 ' + id + ' ' + t + ': ' + l.length + ' cards'); SETS[id][t] = { say, A: l.slice(0, l.length / 2), B: l.slice(l.length / 2) }; }
}
/** places of the right answers: mixed, even, never the same in A and B, no short pattern that repeats; the first of all starting points that gives the best row is taken */
const P3 = [1, 2, 0, 2, 0, 1, 0, 0, 2, 1, 2, 1, 0, 2, 1, 1, 2, 0], P2 = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1];
const bad = (r) => { let b = 0; for (let p = 1; p <= 3; p++) if (r.length >= 2 * p && r.length > 2 && r.every((x, i) => i < p || x === r[i - p])) b += 50; for (let i = 2; i < r.length; i++) if (r[i] === r[i - 1] && r[i] === r[i - 2]) b += 20; const c = [0, 1, 2].map((k) => r.filter((x) => x === k).length); return b + 3 * (Math.max(...c) - Math.min(...c)) + (r.length === 2 && r[0] === r[1] ? 20 : 0); };
const had = new Map(), key = (r) => r.join(''), times = (r) => had.get(key(r)) || 0;   // two checks do not share one row of places
for (const [no, set] of Object.values(SETS).entries()) {
  const rows = ['A', 'B'].map((f) => Object.values(set).flatMap((x) => x[f]).filter((it) => it.o)); for (const it of rows.flat()) if (it.fast) it.r = it.o.findIndex((o) => o.c === it.right);
  const place = (row, s3, s2) => row.map((it) => (it.fast ? it.r : it.o.length === 2 ? P2[s2++ % 10] : P3[s3++ % 18])); let best = null;
  for (let i = 0; i < 18; i++) for (let j = 0; j < 18; j++) for (let k = 0; k < 4; k++) { const a = place(rows[0], i + no * 5, k + no), b = place(rows[1], j + no * 7, k + no + 1), same = a.filter((x, n) => x === b[n] && !rows[0][n].fast).length, c = bad(a) + bad(b) + bad(a.concat(b)) + 8 * same + (a.length > 4 ? 7 * (times(a) + times(b)) : 0); if (!best || c < best.c) best = { c, a, b }; }
  for (const r of [best.a, best.b]) had.set(key(r), times(r) + 1);
  rows.forEach((row, f) => row.forEach((it, n) => { if (it.fast) return; const at = (f ? best.b : best.a)[n], [o] = it.o.splice(0, 1); it.o.splice(at, 0, o); it.r = at; }));
}
for (const [id, set] of Object.entries(SETS)) if (/^dak-/.test(id)) for (const x of Object.values(set)) for (const it of [...x.A, ...x.B]) it.ear = 1;   // the adult reads
// answers in words that do not fit beside each other stand one below the other, on every card of the type
for (const set of Object.values(SETS)) for (const x of Object.values(set)) { const l = [...x.A, ...x.B].filter((it) => it.words); if (l.some((it) => it.o.reduce((n, o) => n + o.t.length, 0) > 23)) for (const it of l) it.col = 1; }
/** what the page of a type shows: the cards of the lane before, where that lane has some, and these */
const before = (t) => Object.values(K1).flatMap((x) => (x[t] ? [...x[t].A, ...x[t].B] : []));
const T = {};
for (const s of Object.values(SETS)) for (const [t, x] of Object.entries(s)) (T[t] = T[t] || []).push(...x.A, ...x.B);
for (const [t, l] of Object.entries(T)) { const seen = new Set(); for (const it of [...before(t), ...l]) { const at = `da-math-23 ${t} »${it.q}«: `, k = [it.q, it.s || '', it.gap ? it.gap[0] : '', rightOf(it)].join('|'); if (!/[.?!]$/.test(it.q)) throw new Error(at + 'no end mark'); if (seen.has(k)) { if (process.env.LISTDUP) { console.log(at, rightOf(it)); } else throw new Error(at + "the same card twice"); }; seen.add(k); if (it.o && (it.o.length < 2 || new Set(it.o.map((o) => o.c)).size !== it.o.length || !it.o[it.r])) throw new Error(at + 'different answers, one right'); } }
/** a number and its unit, and the parts of one task, stay on one line */
const stay = (t) => esc(t).replace(/(\d) (?=(?:kr\.|cm|mm|km|m|kg|g|dl|cl|liter)(?![\p{L}]))/gu, '$1\u00a0').replace(/(\d) ([:·+−]) (?=\d)/g, '$1\u00a0$2\u00a0');
function card(it) {
  const nums = it.o && it.o.every((o) => o.t != null) && !it.words;
  const ans = it.gap ? `<div class="fkm-e">${it.gap[0] ? `<span>${esc(it.gap[0])}</span>` : ''}${KIT.gap(String(it.gap[1]), String(it.gap[1]).length > 4 ? 84 : 58)}${it.gap[2] ? `<span>${esc(it.gap[2])}</span>` : ''}</div>`
    : `<div class="dec-opts fkm-o${nums ? ' fkm-n' : it.words ? ' fkm-t' : ''}${it.col ? ' col' : ''}">${it.o.map((o, i) => KIT.opt({ html: o.t != null ? stay(o.t) : o.h(), choice: o.c, ok: i === it.r })).join('')}</div>`;
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:9px;align-items:flex-start">${it.s && !it.big ? `<div class="fkm-s">${stay(it.s)}</div>` : ''}<div class="ns-q">${it.ear ? `<span class="ns-mark">${EAR}</span>` : ''}<span>${stay(it.q)}</span></div>${it.big ? `<div class="fkm-s big">${esc(it.s)}</div>` : ''}${it.fig ? `<div class="fkm-f">${it.fig()}</div>` : ''}${ans}</div>`, `data-fc-item="${hash(keyOf(it))}" data-lcs-fk="q" data-lcs-mk="${hash(keyOf(it) + (it.fig ? it.fig() : ''))}"`);
}
const da = (a) => String((a || {}).locale || 'en').slice(0, 2) === 'da';
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  if (T[id]) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (da(a) && (!this || !this.id || this.id === id)) return KIT.page([...before(id), ...T[id]].map(card), { cols: 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (K.WRITE[id]) o.checkWrite = function (args, ctx) { return da(args) ? { tasks: K.WRITE[id].map(([tid, prompt]) => ({ id: tid, prompt })) } : ownW ? ownW.call(this, args, ctx) : { tasks: [] }; };
  return o;
} });
module.exports = Object.fromEntries([...new Set(Object.keys(T).concat(Object.keys(K.WRITE)))].map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'SETS', { value: SETS, enumerable: false });
Object.defineProperty(module.exports, 'WRITE', { value: K.WRITE, enumerable: false });
Object.defineProperty(module.exports, 'CSS', { value: CSS, enumerable: false });
Object.defineProperty(module.exports, 'cardHtml', { value: card, enumerable: false });
Object.defineProperty(module.exports, 'rightOf', { value: rightOf, enumerable: false });
