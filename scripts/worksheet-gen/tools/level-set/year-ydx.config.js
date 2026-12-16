/** Level Set config: Year pages, German Kita-Themen batch KITA (Daily Teaching System G5d), 2026-12-16. PDF only.
 *  14 German-only pages (K-984 … K-998 without K-985, which waits for its Sankt Martin drawings: Kim-Spiel, Fußspuren im
 *  Schnee, Laterne, Raupe, Reflektoren, Wald, Berufe …) and the first German pages of 15 made-German types. A German
 *  Erzieherin read them (stage-f/vorschule-de/kita/REVIEW-KITA.tsv, 73 rows, all handled at the source). Themeless.
 *  Noindex like every Level Set; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["K-768", "K-769", "K-770", "K-776", "K-823", "K-870", "K-871", "K-872", "K-873", "K-875", "K-879", "K-880", "K-885", "K-886", "K-890", "K-984", "K-986", "K-987", "K-988", "K-989", "K-990", "K-991", "K-992", "K-993", "K-994", "K-995", "K-996", "K-997", "K-998"].map((t) => [t, 'de']));
module.exports = {
  prefix: 'ydx',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Kita-Themen. Kim-Spiel, tracks in the snow, lanterns, caterpillar, reflectors, forest, jobs and more, three levels each, PDF only, German only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
