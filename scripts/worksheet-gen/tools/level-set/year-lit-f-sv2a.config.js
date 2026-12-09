/** Level Set config: Year pages, literacy Stage F-3 batch SV-2a (Daily Teaching System), 2026-12-09. PDF only.
 *  The 22 Swedish åk 2 svenska page types of batch SV-2a (types/_shared/kit-sv-2a.js, ljud-sv-2a.js, lasa-sv-2a.js,
 *  ord-sv-2a.js; lessons: lcs-stage-d/stage-f/batch-sv-2a/LINES.md; one Swedish lågstadielärare read them, 17 must and
 *  49 should applied): G2-703 … G2-724 (long and short vowels, dubbelteckning, k/ck, m/mm, dictation, fluency, the
 *  läsfixare, author and illustrator, definite form, comparing adjectives, hard and soft vowels, sj-, tj- and j-ljud,
 *  words with two meanings). Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set. */
'use strict';
const LOC = {"G2-703":"sv","G2-704":"sv","G2-705":"sv","G2-706":"sv","G2-707":"sv","G2-708":"sv","G2-709":"sv","G2-710":"sv","G2-711":"sv","G2-712":"sv","G2-713":"sv","G2-714":"sv","G2-715":"sv","G2-716":"sv","G2-717":"sv","G2-718":"sv","G2-719":"sv","G2-720":"sv","G2-721":"sv","G2-722":"sv","G2-723":"sv","G2-724":"sv"};
module.exports = {
  prefix: 'yfo',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-09: Year pages, literacy F-3 SV-2a. Twenty-two Swedish åk 2 svenska page types for lessons of the year design (long and short vowels and their spelling, dictation, fluency, the reading fixers, word forms, the sj-, tj- and j-ljud, words with two meanings), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
