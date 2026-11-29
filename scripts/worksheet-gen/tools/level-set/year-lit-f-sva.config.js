/** Level Set config: Year pages, literacy Stage F-3 batch SV-A (Daily Teaching System), 2026-11-29. PDF only.
 *  The 27 Swedish förskoleklass and åk 1 svenska page types of batch SV-A (types/_shared/bokstavsblad-sv.js, lasa-sv.js,
 *  sv-a-kit.js, sv-a-scope.js; lessons: lcs-stage-d/stage-f/batch-sv-a/LINES.md; one Swedish lågstadielärare read them,
 *  18 must and 47 should applied, then re-checked: publish): K-729 … K-734, G1-710 … G1-730 (letters and sounds by the
 *  reading scope scripts/readers/scope.sv.js, hjärteord, first reading, dictation, long and short vowels).
 *  Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set; the units link the pages. */
'use strict';
const LOC = {"K-729":"sv","K-730":"sv","K-731":"sv","K-732":"sv","K-733":"sv","K-734":"sv","G1-710":"sv","G1-711":"sv","G1-712":"sv","G1-713":"sv","G1-714":"sv","G1-715":"sv","G1-716":"sv","G1-717":"sv","G1-718":"sv","G1-719":"sv","G1-720":"sv","G1-721":"sv","G1-722":"sv","G1-723":"sv","G1-724":"sv","G1-725":"sv","G1-726":"sv","G1-727":"sv","G1-728":"sv","G1-729":"sv","G1-730":"sv"};
module.exports = {
  prefix: 'yfb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-11-29: Year pages, literacy F-3 SV-A. Twenty-seven Swedish förskoleklass and åk 1 svenska page types for lessons of the year design (letters and sounds by the reading scope, hjärteord, first reading, dictation), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
