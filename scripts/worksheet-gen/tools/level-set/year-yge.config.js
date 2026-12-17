/** Level Set config: Year pages, German Deutsch Klasse 1-3 and Kita/Vorschule for the open curriculum lines (C2 → C3,
 *  batch DE-LIT-C2), 2026-12-17. PDF only. 52 German-only types: Kita/Vorschule K-777 … K-788 (Stadt und Land, Was isst
 *  man womit?, Wo beten Menschen?, Klanggeschichten, Hilfe holen, Erst fragen …), Klasse 1 G1-963 … 965 (Sitzen und
 *  Stifthaltung …), Klasse 2 G2-975 … 985, Klasse 3 G3-444 … 469 (Rechtschreibstrategien, Wortarten, Satzarten, Fabeln,
 *  Schreibkonferenz, Vortragen, Lesestrategien, Medien und Quellen, Kindersuchmaschinen …), serving 109 lines of KMK,
 *  LehrplanPLUS Bayern, NRW, Sachsen and the Kita plans. A German Grundschullehrerin read them (stage-f/vorschule-de/
 *  litc2/REVIEW-LITC2.tsv, 57 rows, applied at the source). Themeless. Noindex; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["G1-963", "G1-964", "G1-965", "G2-975", "G2-976", "G2-977", "G2-978", "G2-979", "G2-980", "G2-981", "G2-982", "G2-983", "G2-984", "G2-985", "G3-444", "G3-445", "G3-446", "G3-447", "G3-448", "G3-449", "G3-450", "G3-451", "G3-452", "G3-453", "G3-454", "G3-455", "G3-456", "G3-457", "G3-458", "G3-459", "G3-460", "G3-461", "G3-462", "G3-463", "G3-464", "G3-465", "G3-466", "G3-467", "G3-468", "G3-469", "K-777", "K-778", "K-779", "K-780", "K-781", "K-782", "K-783", "K-784", "K-785", "K-786", "K-787", "K-788"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'yge',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-17: Year pages, German Deutsch Klasse 1-3 and Kita for the open curriculum lines: spelling strategies, word classes, sentence types, fables, writing conferences, talks, reading strategies, media and sources, city and country, how we eat, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
