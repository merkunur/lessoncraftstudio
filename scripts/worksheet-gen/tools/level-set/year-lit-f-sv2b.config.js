/** Level Set config: Year pages, literacy Stage F-3 batch SV-2b (Daily Teaching System), 2026-12-09. PDF only.
 *  The 17 Swedish åk 2 svenska page types of batch SV-2b (types/_shared/kit-sv-2b.js, sprak-sv-2b.js, tala-sv-2b.js,
 *  berattelse-sv-2b.js, fakta-sv-2b.js; lessons: lcs-stage-d/stage-f/batch-sv-2b/LINES.md; one Swedish lågstadielärare
 *  read them, 3 must and 49 should applied): G2-725 … G2-741 (punkt, frågetecken och utropstecken, stor bokstav i namn,
 *  samtal i grupp, berätta om en händelse, talspråk och skriftspråk, a first presentation, listening, oral instructions,
 *  the three parts of a story, describing a person, a story map, writing and revising a story, a fact book, a fact text,
 *  reading and writing an instruction). Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex. */
'use strict';
const LOC = Object.fromEntries(Array.from({ length: 17 }, (_, i) => [`G2-${725 + i}`, 'sv']));
module.exports = {
  prefix: 'yfp',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-09: Year pages, literacy F-3 SV-2b. Seventeen Swedish åk 2 svenska page types for lessons of the year design (punctuation and capital letters, talking and listening, stories in three parts, fact texts and instructions), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
