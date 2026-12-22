/** Level Set config: Year pages, Swedish förskoleklass: "Hemligt meddelande" (G1-539, three levels of five copies) and "Måla
 *  dagarna" (K-613, one level, twelve copies = augusti to juli) (Daily Teaching System), 2026-12-22. PDF only, themeless, noindex.
 *  The makers keep their own Swedish pages: these copies name no theme and no unit (types/_shared/native/sv.lit-k.js, CODE);
 *  their titles and instructions come from copyStrings. Checked by qa/verify-sv-lit-k.js. Take K-613 out of wave yhc. */
'use strict';
const { CODE } = require('../../types/_shared/native/_sv-lit-k-pages.js');
module.exports = {
  prefix: 'yhd',
  themeless: true,
  noUnits: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Swedish förskoleklass: a secret message in pictures (three levels), a month to colour (twelve months, true in every year). PDF only.',
  faces: Object.fromEntries(Object.entries(CODE).map(([id, p]) => [id, { levels: p.only ? [p.only] : [2, 1, 3], noPublished: true, ...(p.copies ? { maxCopiesAt: { [p.only]: p.copies } } : {}) }])),
  include: (loc, id) => loc === 'sv' && !!CODE[id],
};
