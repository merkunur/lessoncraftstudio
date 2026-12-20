/** Level Set config: Year pages, German Deutsch and Kita for the last open curriculum lines (batch DE-LIT-C4), 2026-12-20.
 *  PDF only. 50 German-only types: Kita/Vorschule K-789 … K-796, Klasse 1 G1-966 … 970, Klasse 2 G2-916 … 931,
 *  Klasse 3 G3-433 … 443 and G3-260 … 269 (Lesestrategien, Satzarten, Zeitstufen, Gespräche, Medien, Bücher …),
 *  serving 78 lines of KMK, LehrplanPLUS Bayern, NRW, Sachsen and the Kita plans. A German Grundschullehrerin read them
 *  (stage-f/vorschule-de/c4/lit/REVIEW-LITC4.tsv, 56 rows, applied at the source). Themeless. Noindex; the units link
 *  the pages. */
'use strict';
const LOC = Object.fromEntries(["K-789", "K-790", "K-791", "K-792", "K-793", "K-794", "K-795", "K-796", "G1-966", "G1-967", "G1-968", "G1-969", "G1-970", "G2-916", "G2-917", "G2-918", "G2-919", "G2-920", "G2-921", "G2-922", "G2-923", "G2-924", "G2-925", "G2-926", "G2-927", "G2-928", "G2-929", "G2-930", "G2-931", "G3-433", "G3-434", "G3-435", "G3-436", "G3-437", "G3-438", "G3-439", "G3-440", "G3-441", "G3-442", "G3-443", "G3-260", "G3-261", "G3-262", "G3-263", "G3-264", "G3-265", "G3-266", "G3-267", "G3-268", "G3-269"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygh',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-20: Year pages, German Deutsch and Kita for the last open curriculum lines: Lesestrategien, Satzarten, Zeitstufen, Gespräche führen, Medien und Bücher, Kita-Sprache, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
