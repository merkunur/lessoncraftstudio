/** Level Set config: Year pages, literacy Stage F-3 batch SV-3b (Daily Teaching System), 2026-12-10. PDF only.
 *  The 26 Swedish åk 3 svenska page types of batch SV-3b (types/_shared/kit-sv-3b.js, ord-sv-3b.js, fakta-sv-3b.js,
 *  tala-sv-3b.js, skriva-sv-3b.js; lessons: lcs-stage-d/stage-f/batch-sv-3b/LINES.md, lines sv-3-401 … 426; one Swedish
 *  lågstadielärare read them, 12 must and 43 should applied): G3-759 … G3-784 (och eller att; reading fact texts,
 *  contents and index, searching the web, who wrote it and why, key words, tables and charts, writing a fact text;
 *  punctuation, commas in lists, capitals, spelling, homophones, a word list; opinion and reason, active listening,
 *  directions on a map, preparing and giving a presentation, tone and body language; a letter or invitation, a book
 *  review, writing on a computer, handwriting, a poster, writing online). Themeless: a copy = a seed. Every face is NEW
 *  (noPublished). Noindex. */
'use strict';
const LOC = Object.fromEntries(Array.from({ length: 26 }, (_, i) => [`G3-${759 + i}`, 'sv']));
module.exports = {
  prefix: 'yfr',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-10: Year pages, literacy F-3 SV-3b. Twenty-six Swedish åk 3 svenska page types for lessons of the year design (fact texts and sources, punctuation and spelling, talking and listening, presentations, letters, reviews, posters and writing online), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
