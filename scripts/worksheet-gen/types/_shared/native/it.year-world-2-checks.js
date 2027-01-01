/**
 * it.year-world-2-checks.js (it-units-world-2, 2027-01-01): the sheet types of classe prima that the check at the beginning of classe seconda asks: their cards stand in TWO lanes (it.units-world-1-checks.js and
 * it.units-world-2-checks.js). The engine of a lane answers with its own cards only; this file loads after both and prints the cards of both lanes on one check page, as it.year-math-1-checks.js does.
 * Which cards a check takes is ruled by pickCards of the lists. No card is written here.
 */
'use strict';
const LANES = Object.fromEntries(['G1-630', 'G1-072', 'G1-376', 'G1-377', 'G1-022', 'G1-778', 'G1-196', 'G1-667'].map((t) => [t, ['./it.units-world-1-checks.js', './it.units-world-2-checks.js']]));
const SEC = /<section class="ws-card" data-lcs-card="\d+"([^]*?)<\/section>/g;
module.exports = Object.fromEntries(Object.entries(LANES).map(([id, files]) => [id, { chain(spec) {
  const own = spec.checkPage, parts = files.map((f) => require(f)[id].chain(Object.assign({}, spec)).checkPage);
  return { checkPage(args, ctx) {
    if (String((args || {}).locale || 'en').slice(0, 2) !== 'it') { if (own) return own.call(this, args, ctx); return this.build(args || {}, Object.assign({}, ctx, { check: false })); }
    const P = parts.map((f) => f.call(this, args, ctx)), all = P.flatMap((p) => p.bodyHtml.match(SEC) || []); let n = 0;
    if (all.length < 8) throw new Error('it.year-world-2-checks ' + id + ': ' + all.length + ' cards');
    const list = all.map((s) => s.replace(/data-lcs-card="\d+"/, () => `data-lcs-card="${++n}"`)), first = P[0].bodyHtml, i = first.search(/<section class="ws-card"/), j = first.lastIndexOf('</section>') + '</section>'.length;
    return Object.assign({}, P[0], { bodyHtml: first.slice(0, i) + list.join('\n') + first.slice(j) });
  } };
} }]));
