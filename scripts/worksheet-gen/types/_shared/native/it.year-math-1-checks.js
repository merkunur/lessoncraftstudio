/**
 * it.year-math-1-checks.js (it-units-math-1, 2026-12-31): two sheet types whose cards stand in TWO lanes, G1-106 (unit it1-mat-amici-del-10 and the check in the middle of the year) and
 * G1-910 (unit it1-mat-misure and the check at the end). The engine of a lane answers with its own cards only, so the lane that loads last hid the cards of the other one. This file loads
 * after both (its name sorts behind it.units-…) and prints the cards of both lanes on one check page; which cards a check takes is ruled by pickCards of the lists. No card is written here.
 */
'use strict';
const LANES = { 'G1-106': ['./it.units-amici-checks.js', './it.units-math-1-checks.js'], 'G1-910': ['./it.units-trial-checks.js', './it.units-math-1-checks.js'] };
const SEC = /<section class="ws-card" data-lcs-card="\d+"([^]*?)<\/section>/g;
module.exports = Object.fromEntries(Object.entries(LANES).map(([id, files]) => [id, { chain(spec) {
  const own = spec.checkPage, parts = files.map((f) => require(f)[id].chain(Object.assign({}, spec)).checkPage);
  return { checkPage(args, ctx) {
    if (String((args || {}).locale || 'en').slice(0, 2) !== 'it') { if (own) return own.call(this, args, ctx); return this.build(args || {}, Object.assign({}, ctx, { check: false })); }
    const P = parts.map((f) => f.call(this, args, ctx)), all = P.flatMap((p) => p.bodyHtml.match(SEC) || []); let n = 0;
    if (all.length < 8) throw new Error('it.year-math-1-checks ' + id + ': ' + all.length + ' cards');
    const list = all.map((s) => s.replace(/data-lcs-card="\d+"/, () => `data-lcs-card="${++n}"`)), first = P[0].bodyHtml, i = first.search(/<section class="ws-card"/), j = first.lastIndexOf('</section>') + '</section>'.length;
    return Object.assign({}, P[0], { bodyHtml: first.slice(0, i) + list.join('\n') + first.slice(j) });
  } };
} }]));
