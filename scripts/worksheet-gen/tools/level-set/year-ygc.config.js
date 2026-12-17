/** Level Set config: Year pages, German Sachunterricht Klasse 2 batch SU-C (Daily Teaching System G5c), 2026-12-17. PDF only.
 *  10 new German-only pages (G2-900 Saubere Luft … G2-909 Flöße im Test: Thermometer, Kresse-Versuch, Wochenmarkt,
 *  Klassenflohmarkt, Rattenfänger von Hameln, Feiertage in Deutschland …), 6 German twins (G2-910 … G2-915: Silvester,
 *  Zeitleiste, Portion, Kaufen, Sparen) and the first German pages of 51 science/social/health types. A German
 *  Grundschullehrerin read them (stage-f/vorschule-de/suc/REVIEW-SUC.tsv, 48 rows, applied at the source). Themeless.
 *  Noindex; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["G2-800", "G2-802", "G1-831", "G2-803", "G1-834", "G2-808", "G2-809", "G2-810", "G2-817", "G2-813", "G2-816", "G2-913", "G2-910", "G1-846", "G2-826", "G2-835", "G2-911", "G2-912", "G2-833", "G2-830", "G2-856", "G2-858", "G2-850", "G1-873", "G2-885", "G2-914", "G2-618", "G2-612", "G2-627", "G1-667", "G2-611", "G2-614", "G2-615", "G2-617", "G2-757", "G2-584", "G2-585", "G2-586", "G2-597", "G2-590", "G2-587", "G2-588", "G2-589", "G2-601", "G2-604", "G2-605", "G2-608", "G1-666", "G2-624", "G2-625", "G2-626", "G1-642", "G2-915", "G2-753", "G2-745", "G2-744", "G2-743", "G2-900", "G2-901", "G2-902", "G2-903", "G2-904", "G2-905", "G2-906", "G2-907", "G2-908", "G2-909"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ygc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-17: Year pages, German Sachunterricht Klasse 2. Clean air, old buildings, thermometer, cress test, market, flea market, a Sage, German holidays, rafts and 57 science and social pages in German, three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
