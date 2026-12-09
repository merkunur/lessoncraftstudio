/** Level Set config: Year pages, literacy Stage F-3 batch SV-3a (Daily Teaching System), 2026-12-09. PDF only.
 *  The 22 Swedish åk 3 svenska page types of batch SV-3a (types/_shared/kit-sv-3a.js, lasa-sv-3a.js, ord-sv-3a.js,
 *  skriva-sv-3a.js, saga-sv-3a.js; lessons: lcs-stage-d/stage-f/batch-sv-3a/LINES.md; one Swedish lågstadielärare read
 *  them, 13 must and 32 should applied): G3-737 … G3-758 (reading with fluency, in the text or between the lines, what the
 *  main character feels, the message, a chapter-book log, future tense, word classes, a story opening, the setting,
 *  linking words, dialogue, from plan to text, revising, response, folk tales, tales from around the world, an own fairy
 *  tale, Norse myths, poems, an own poem, Astrid Lindgren and Elsa Beskow, comics). Themeless: a copy = a seed. Every face
 *  is NEW (noPublished). Noindex. */
'use strict';
const LOC = Object.fromEntries(Array.from({ length: 22 }, (_, i) => [`G3-${737 + i}`, 'sv']));
module.exports = {
  prefix: 'yfq',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-09: Year pages, literacy F-3 SV-3a. Twenty-two Swedish åk 3 svenska page types for lessons of the year design (reading and understanding stories, future tense and word classes, writing a narrative text, folk tales, myths, poems, authors and comics), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
