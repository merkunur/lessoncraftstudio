/**
 * _unit-checks-engine.js (2026-12-29, it-trial): the cards of the unit checks and year checks of ONE lane, for every language. It is the engine of the reviewed Danish lane
 * da.units-math-k1-checks.js with the language and the cards as arguments, so that a lane writes its cards only (until now each lane copied these 60 lines).
 *   module.exports = require('./_unit-checks-engine.js')({ loc: 'it', name: 'units-math-1', units: { '<unit id>': { '<type>': [say, card, card …] } }, year: { '<year check id>': {…} }, write: { '<type>': [['task-a', prompt], ['task-b', prompt]] } });
 * Of every list the first half belongs to form A, the second half to form B; `say` is the direction of the part. The first answer of a card is the right one: its place is set
 * here (mixed, never the same in A and B, no pattern), except in a card of `fast`, whose answers stand in the same order on every card.
 * The makers of cards (H): E box to write in · W words or numbers to circle · FAST the same words on every card · C pictures to circle · L pictures in a column · S a text and a box · pic a library picture.
 * A card with { wide: 1 } takes the whole width of the page, and its part with it: a ruler at true size (1 cm = 10 mm on paper).
 * A lane's file is <loc>.<lane>-checks.js in this folder; it loads without the picture cache because every drawing is a function. Lists: stage-p/tools-units/checks-list.js.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { esc, INK, TEAL } = KIT;
const H = {
  E: (q, before, ans, after = '', more) => ({ q, gap: [before, ans, after], ...more }),
  W: (q, more, right, ...w) => ({ q, ...more, words: 1, o: [right, ...w].map((x) => ({ t: String(x), c: String(x) })) }),
  FAST: (q, more, right, all) => ({ q, ...more, words: 1, fast: 1, o: all.map((x) => ({ t: x, c: x })), right }),
  C: (q, fig, ...l) => ({ q, fig, o: l.map(([h, c]) => ({ h, c })) }),
  L: (q, ...l) => ({ q, col: 1, o: l.map(([h, c]) => ({ h, c })) }),
  S: (s, q, a, after) => ({ s, q, gap: ['', a, after || ''] }),
};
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
module.exports = function lane({ loc, name, units = {}, year = {}, write = {} }) {
/** one flat list: SETS[check end or year id][type] = { say, A: [cards], B: [cards] } */
const SETS = {};
for (const [id, src] of [...Object.entries(units), ...Object.entries(year)]) {
  SETS[id] = {};
  for (const [t, l0] of Object.entries(src)) { const say = typeof l0[0] === 'string' ? l0[0] : null, l = say ? l0.slice(1) : l0; if (l.length % 2 || l.length < 4) throw new Error(loc + ' ' + name + ' ' + id + ' ' + t + ': ' + l.length + ' cards'); SETS[id][t] = { say, A: l.slice(0, l.length / 2), B: l.slice(l.length / 2) }; }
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
const T = {};
for (const s of Object.values(SETS)) for (const [t, x] of Object.entries(s)) (T[t] = T[t] || []).push(...x.A, ...x.B);
for (const [t, l] of Object.entries(T)) { const seen = new Set(); for (const it of l) { const at = `${loc} ${name} ${t} "${it.q}": `, k = [it.q, it.s || '', it.gap ? it.gap[0] : '', rightOf(it)].join('|'); if (!/[.?!]$/.test(it.q)) throw new Error(at + 'no end mark'); if (seen.has(k)) throw new Error(at + 'the same card twice'); seen.add(k); if (it.o && (it.o.length < 2 || new Set(it.o.map((o) => o.c)).size !== it.o.length || !it.o[it.r])) throw new Error(at + 'different answers, one right'); } }
function card(it) {
  const nums = it.o && it.o.every((o) => o.t != null) && !it.words;
  const ans = it.gap ? `<div class="fkm-e">${it.gap[0] ? `<span>${esc(it.gap[0])}</span>` : ''}${KIT.gap(String(it.gap[1]), 58)}${it.gap[2] ? `<span>${esc(it.gap[2])}</span>` : ''}</div>`
    : `<div class="dec-opts fkm-o${nums ? ' fkm-n' : it.words ? ' fkm-t' : ''}${it.col ? ' col' : ''}">${it.o.map((o, i) => KIT.opt({ html: o.t != null ? esc(o.t) : o.h(), choice: o.c, ok: i === it.r })).join('')}</div>`;
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:9px;align-items:flex-start">${it.s && !it.big ? `<div class="fkm-s">${esc(it.s)}</div>` : ''}<div class="ns-q"><span class="ns-mark">${EAR}</span><span>${esc(it.q)}</span></div>${it.big ? `<div class="fkm-s big">${esc(it.s)}</div>` : ''}${it.fig ? `<div class="fkm-f">${it.fig()}</div>` : ''}${ans}</div>`, `data-fc-item="${hash(keyOf(it))}" data-lcs-fk="q" data-lcs-mk="${hash(keyOf(it) + (it.fig ? it.fig() : ''))}"`);
}
const mine = (a) => String((a || {}).locale || 'en').slice(0, 2) === loc;
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  if (T[id]) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (mine(a) && (!this || !this.id || this.id === id)) return KIT.page(T[id].map(card), { cols: T[id].some((it) => it.wide) ? 1 : 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (write[id]) o.checkWrite = function (args, ctx) { return mine(args) ? { tasks: write[id].map(([tid, prompt]) => ({ id: tid, prompt })) } : ownW ? ownW.call(this, args, ctx) : { tasks: [] }; };
  return o;
} });
const out = Object.fromEntries([...new Set(Object.keys(T).concat(Object.keys(write)))].map((id) => [id, entry(id)]));
Object.defineProperty(out, 'SETS', { value: SETS, enumerable: false });
Object.defineProperty(out, 'WRITE', { value: write, enumerable: false });
Object.defineProperty(out, 'rightOf', { value: rightOf, enumerable: false });
return out;
};
module.exports.H = H;
