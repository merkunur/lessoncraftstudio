/**
 * fi.units-math-k-checks.js: the cards and the watched tasks of the observations in maths and thinking of esiopetus (batch
 * fi-units-math-k, Daily Teaching System, 2026-12-27). An observation of this age shows what a child can do already: three short
 * parts with pictures (the adult reads the question, the child circles) and one part in which the child sorts, builds, shares or
 * plays while the adult watches (checkWrite; what to look for stands in scripts/assessments/rubrics/fi.json). No card asks a
 * child to read words. Every card leaves room for the picture mark the adult names (scripts/assessments/lib/listen-marks.js).
 * The cards come in by `chain` (lib/native-pages.js); no page is touched. The place of the right answer stands with the card.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { T, WRITE } = require('./_fi-units-math-k-checks-data.js');
const { esc, INK, TEAL } = KIT;
const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${TEAL};display:flex;gap:7px;align-items:center}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .fkm-o{display:flex;flex-wrap:nowrap;gap:9px;align-items:stretch}
[data-dec] .fkm-o.col{flex-direction:column;align-items:flex-start;gap:6px}
[data-dec] .fkm-o .dec-o{padding:5px 8px;border-radius:14px;line-height:0;min-height:42px}
[data-dec] .fkm-n .dec-o{line-height:1;font-size:25px;font-weight:800;min-width:58px;color:${INK}}
[data-dec] .fkm-f{line-height:0}
[data-dec] .fkm-w::before{content:attr(data-w)}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const keyOf = (it) => it.q + '|' + it.o.map((o) => o.c).join(',');
function test(id, items) {
  const seen = new Set();
  for (const it of items) {
    const at = 'fi.units-math-k-checks ' + id + ' ”' + it.q + '”: ';
    if (!/[.?!]$/.test(it.q)) throw new Error(at + 'no end mark');
    if (seen.has(it.q)) throw new Error(at + 'the same question twice'); seen.add(it.q);
    if (it.o.length < 2 || new Set(it.o.map((o) => o.c)).size !== it.o.length || !it.o[it.r]) throw new Error(at + 'two or more different answers, one right');
  }
}
function card(it) {
  const nums = it.o.every((o) => o.t != null);
  const opts = it.o.map((o, i) => KIT.opt({ html: o.t != null ? esc(o.t) : o.h(), choice: o.c, ok: i === it.r })).join('');
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:9px;align-items:flex-start"><div class="ns-q"><span class="ns-mark">${EAR}</span><span>${esc(it.q)}</span></div>${it.fig ? `<div class="fkm-f">${it.fig()}</div>` : ''}<div class="dec-opts fkm-o${nums ? ' fkm-n' : ''}${it.col ? ' col' : ''}">${opts}</div></div>`, `data-fc-item="${hash(keyOf(it))}" data-lcs-fk="q"`);
}
const fi = (a) => String((a || {}).locale || 'en').slice(0, 2) === 'fi';
const entry = (id, items) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  if (items) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (fi(a) && (!this || !this.id || this.id === id)) return KIT.page(items.map(card), { cols: 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) { return fi(args) ? { tasks: WRITE[id].map(([tid, prompt]) => ({ id: tid, prompt })) } : ownW ? ownW.call(this, args, ctx) : { tasks: [] }; };
  return o;
} });
for (const [id, items] of Object.entries(T)) test(id, items);
module.exports = Object.fromEntries([...new Set(Object.keys(T).concat(Object.keys(WRITE)))].map((id) => [id, entry(id, T[id])]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
