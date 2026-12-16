/** Level Set config: Year pages, German Kita-Themen (G5d), 2026-12-16. PDF only. K-985 Sankt Martin teilt seinen Mantel:
 *  Bilder ordnen — the five story cards drawn in art batch KITA-1 (stage-f/vorschule-de/kita/art/batch-1), the page
 *  reviewed with the KITA batch (REVIEW-KITA.tsv). Themeless. Noindex; the unit dep-sankt-martin links the pages. */
'use strict';
const LOC = { 'K-985': 'de' };
module.exports = {
  prefix: 'ydz',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Kita-Themen. Sankt Martin shares his cloak: cut out the story pictures and glue them in order, three levels, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
