/** Level Set config: Year pages, Swedish NO and SO batch NOSO-3 (Daily Teaching System), 2026-12-21. PDF only.
 *  The Swedish åk 3 NO/SO page types: 26 new Swedish types (G3-215 … G3-241: noso-sv-3-no.js, noso-sv-3-so.js) and the
 *  Swedish pages of ten German/English types (withSwedish3). One Swedish lågstadielärare read them (REVIEW-NOSO3-sv.tsv,
 *  every finding applied at the source). Themeless: a copy = a seed. Every Swedish face is NEW (noPublished). Noindex. */
'use strict';
const IDS = ['G3-215', 'G3-216', 'G3-217', 'G3-218', 'G3-219', 'G3-220', 'G3-221', 'G3-222', 'G3-223', 'G3-224', 'G3-225', 'G3-226', 'G3-227', 'G3-228', 'G3-230', 'G3-231', 'G3-232', 'G3-233', 'G3-234', 'G3-235', 'G3-236', 'G3-237', 'G3-238', 'G3-239', 'G3-240', 'G3-241', 'G3-422', 'G3-583', 'G3-724', 'G3-725', 'G3-734', 'G2-686', 'G3-607', 'G3-882', 'G3-468', 'G3-731'];
const LOC = Object.fromEntries(IDS.map((id) => [id, 'sv']));
module.exports = {
  prefix: 'yfv',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-21: Year pages, Swedish NO and SO NOSO-3. Åk 3 NO/SO page types (the body, forces, space, computers and programs, lake and sea, food waste, prehistory, vikings, myths, the Sami, society, 112, fire, safety online, sources, moving, population, news, energy, bicycles) in Swedish, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
