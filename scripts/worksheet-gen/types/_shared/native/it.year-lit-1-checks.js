/**
 * it.year-lit-1-checks.js (it-units-lit-1, 2027-01-01): the sheet types whose cards stand in TWO lanes, the checks of the first four units (it.units-lit-1a-checks.js) and the checks of the year of the class
 * (it.units-lit-1b-checks.js). The engine of a lane answers with its own cards only, so the lane that loads last hid the cards of the other one. This file loads after both (its name sorts behind it.units-…) and prints the
 * cards of both lanes on one check page; which cards a check takes is ruled by pickCards of the lists. No card is written here. (Form of it.year-math-1-checks.js.)
 */
'use strict';
const TWO = ['./it.units-lit-1a-checks.js', './it.units-lit-1b-checks.js'], LANES = Object.fromEntries(['K-571', 'G1-738', 'G1-733', 'G1-309', 'G1-313', 'G1-713'].map((t) => [t, TWO]));
const SEC = /<section class="ws-card" data-lcs-card="\d+"([^]*?)<\/section>/g;
module.exports = Object.fromEntries(Object.entries(LANES).map(([id, files]) => [id, { chain(spec) {
  const own = spec.checkPage, parts = files.map((f) => require(f)[id].chain(Object.assign({}, spec)).checkPage);
  return { checkPage(args, ctx) {
    if (String((args || {}).locale || 'en').slice(0, 2) !== 'it') { if (own) return own.call(this, args, ctx); return this.build(args || {}, Object.assign({}, ctx, { check: false })); }
    const P = parts.map((f) => f.call(this, args, ctx)), all = P.flatMap((p) => p.bodyHtml.match(SEC) || []); let n = 0;
    if (all.length < 8) throw new Error('it.year-lit-1-checks ' + id + ': ' + all.length + ' cards');
    const list = all.map((s) => s.replace(/data-lcs-card="\d+"/, () => `data-lcs-card="${++n}"`)), first = P[0].bodyHtml, i = first.search(/<section class="ws-card"/), j = first.lastIndexOf('</section>') + '</section>'.length;
    return Object.assign({}, P[0], { bodyHtml: first.slice(0, i) + list.join('\n') + first.slice(j) });
  } };
} }]));
