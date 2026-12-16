/** Level Set config: Year pages, German Vorschule Deutsch batch LIT-A (Daily Teaching System G5b), 2026-12-16. PDF only.
 *  18 German-only pages (K-903 … K-920: Geräusche, Silben, Schrift um uns, Sprachen, Diktat, Anlaut, Teekesselchen,
 *  Reime, Wörter zählen, Laute legen, Leserichtung …) and the first German pages of K-535, K-537, K-548. A German
 *  Vorschul-Erzieherin read them (stage-f/vorschule-de/lit/REVIEW-LITA.tsv, 35 rows, all applied at the source).
 *  Themeless. Noindex like every Level Set; the units link the pages. */
'use strict';
const LOC = Object.fromEntries(["K-903", "K-904", "K-905", "K-906", "K-907", "K-908", "K-909", "K-910", "K-911", "K-912", "K-913", "K-914", "K-915", "K-916", "K-917", "K-918", "K-919", "K-920", "K-535", "K-537", "K-548"].map((id) => [id, 'de']));
module.exports = {
  prefix: 'ydt',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-16: Year pages, German Vorschule Deutsch LIT-A. Listening, syllables, sounds, rhymes, words, print and telling, three levels each, PDF only, German only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
