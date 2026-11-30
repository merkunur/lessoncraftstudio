/** Level Set config: Year pages, literacy Stage F-3 batch SV-B (Daily Teaching System), 2026-11-30. PDF only.
 *  The 30 Swedish förskoleklass and åk 1 svenska page types of batch SV-B (types/_shared/samtal-sv.js, bocker-sv.js,
 *  skriva-sv.js, sv-b-kit.js, sv-b-art.js; lessons: lcs-stage-d/stage-f/batch-sv-b/LINES.md; one Swedish lågstadielärare
 *  read them, 11 must and 50 should applied, then re-checked): K-735 … K-744 and G1-731 … G1-750 (talk rules and the
 *  story hand, messages and what to share on a screen, books, sagas, poems, writing about oneself, lists and notes,
 *  the keyboard, fact texts and their features, reading fixers, a picture instruction, a story in three pictures).
 *  Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set; the units link the pages. */
'use strict';
const LOC = {"K-735":"sv","K-736":"sv","K-737":"sv","K-738":"sv","K-739":"sv","K-740":"sv","K-741":"sv","K-742":"sv","K-743":"sv","K-744":"sv","G1-731":"sv","G1-732":"sv","G1-733":"sv","G1-734":"sv","G1-735":"sv","G1-736":"sv","G1-737":"sv","G1-738":"sv","G1-739":"sv","G1-740":"sv","G1-741":"sv","G1-742":"sv","G1-743":"sv","G1-744":"sv","G1-745":"sv","G1-746":"sv","G1-747":"sv","G1-748":"sv","G1-749":"sv","G1-750":"sv"};
module.exports = {
  prefix: 'yfc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-11-30: Year pages, literacy F-3 SV-B. Thirty Swedish förskoleklass and åk 1 svenska page types for lessons of the year design (talk and listening, books and stories, writing, fact texts), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
