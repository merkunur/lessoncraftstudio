/** Level Set config: Year pages, German Mathematik for the open curriculum lines (C2 → C3, batch DE-MATH-C2), 2026-12-17.
 *  PDF only. 45 German-only types: Vorschule K-952 … K-959 (symbol-free: zusammen, weiterzählen, weg ist weg, Muster,
 *  Uhr, Zählen), Klasse 1 G1-960 … 962, Klasse 2 G2-960 … 974, Klasse 3 G3-850 … 855 and G3-987 … 999 (Rechenwege,
 *  schriftliche Verfahren, Sachaufgaben, Würfelnetze, Spiegeln, Bandornamente, Lageplan, Fahrplan, Zufall …), serving
 *  117 lines of KMK, LehrplanPLUS Bayern, NRW and Sachsen. A German Grundschullehrerin read them (stage-f/vorschule-de/
 *  mathc2/REVIEW-MATHC2.tsv, 57 rows, applied at the source). Themeless. Noindex; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["G1-960", "G1-961", "G1-962", "G2-960", "G2-961", "G2-962", "G2-963", "G2-964", "G2-965", "G2-966", "G2-967", "G2-968", "G2-969", "G2-970", "G2-971", "G2-972", "G2-973", "G2-974", "G3-850", "G3-851", "G3-852", "G3-853", "G3-854", "G3-855", "G3-987", "G3-988", "G3-989", "G3-990", "G3-991", "G3-992", "G3-993", "G3-994", "G3-995", "G3-996", "G3-997", "G3-998", "G3-999", "K-952", "K-953", "K-954", "K-955", "K-956", "K-957", "K-958", "K-959"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-17: Year pages, German Mathematik for the open curriculum lines: Vorschule without symbols, Rechengeschichten, Ansichten and Körper, Würfelnetze, Spiegeln, Sachaufgaben, Fahrplan, Zufall and more, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
