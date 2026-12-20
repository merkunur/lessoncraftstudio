/** Level Set config: Year pages, German Mathematik for the last open curriculum lines (batch DE-MATH-C4), 2026-12-20.
 *  PDF only. 34 German-only types: Vorschule K-180 … K-182 (symbol-free), Klasse 1 G1-986 … 989, Klasse 2 G2-938 … 944,
 *  Klasse 3 G3-280 … 299 (Tausender, Körper und Netze, Ansichten, Geodreieck, Kombinatorik, Zufall, Gewichte, Probe,
 *  Diagramme kritisch lesen …), serving 54 lines of KMK, LehrplanPLUS Bayern, NRW and Sachsen. A German
 *  Grundschullehrerin read them (stage-f/vorschule-de/c4/math/REVIEW-MATHC4.tsv, 72 rows, applied at the source).
 *  Themeless. Noindex; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["K-180", "K-181", "K-182", "G1-986", "G1-987", "G1-988", "G1-989", "G2-938", "G2-939", "G2-940", "G2-941", "G2-942", "G2-943", "G2-944", "G3-280", "G3-281", "G3-282", "G3-283", "G3-284", "G3-285", "G3-286", "G3-287", "G3-288", "G3-289", "G3-290", "G3-291", "G3-292", "G3-293", "G3-294", "G3-295", "G3-296", "G3-297", "G3-298", "G3-299"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygg',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-20: Year pages, German Mathematik for the last open curriculum lines: Vorschule without symbols, Geld, Blitzblick, Körper und Netze, Ansichten, Zahlen bis 1000, Geodreieck, Kombinatorik, Zufall, Gewichte, Probe and Diagramme, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
