/**
 * it.year-lit-3-checks.js (it-units-lit-3, 2027-01-01): six sheet types have cards in the checks of class 3 (it.units-lit-3-checks.js) AND in those of class 1 or 2. The engine of a lane answers with its own cards only, so the lane that loads last would hide
 * the cards of the others. This file loads after them (its name sorts behind it.units-… and behind it.year-lit-2-…, whose type G3-062 it takes over with all three files) and prints the cards of all on one check page; which cards a check takes is ruled by
 * pickCards of the lists. The cards of the lower classes stand first, so their numbers do not move. No card is written here. (Form of it.year-lit-2-checks.js.)
 */
'use strict';
const C1 = './it.units-lit-1b-checks.js', C2 = './it.units-lit-2-checks.js', C3 = './it.units-lit-3-checks.js';
const LANES = { 'G3-062': [C1, C2, C3], ...Object.fromEntries(['G2-051', 'G2-059', 'G2-485', 'G2-275', 'G2-269'].map((t) => [t, [C2, C3]])) };
const SEC = /<section class="ws-card" data-lcs-card="\d+"([^]*?)<\/section>/g;
module.exports = Object.fromEntries(Object.entries(LANES).map(([id, files]) => [id, { chain(spec) {
  const own = spec.checkPage, parts = files.map((f) => require(f)[id].chain(Object.assign({}, spec)).checkPage);
  return { checkPage(args, ctx) {
    if (String((args || {}).locale || 'en').slice(0, 2) !== 'it') { if (own) return own.call(this, args, ctx); return this.build(args || {}, Object.assign({}, ctx, { check: false })); }
    const P = parts.map((f) => f.call(this, args, ctx)), all = P.flatMap((p) => p.bodyHtml.match(SEC) || []); let n = 0;
    if (all.length < 8) throw new Error('it.year-lit-3-checks ' + id + ': ' + all.length + ' cards');
    const list = all.map((s) => s.replace(/data-lcs-card="\d+"/, () => `data-lcs-card="${++n}"`)), first = P[0].bodyHtml, i = first.search(/<section class="ws-card"/), j = first.lastIndexOf('</section>') + '</section>'.length;
    return Object.assign({}, P[0], { bodyHtml: first.slice(0, i) + list.join('\n') + first.slice(j) });
  } };
} }]));
