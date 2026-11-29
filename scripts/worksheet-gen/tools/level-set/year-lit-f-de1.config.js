/** Level Set config: Year pages, literacy Stage F-3 batch DE-1 (Daily Teaching System), 2026-11-29. PDF only.
 *  The 31 German Klasse 1 Deutsch page types of batch DE-1 (types/_shared/fibel-de.js, fibel-de-art.js, lit-de-1.js,
 *  lit-de-1-art.js, lit-word-build.js for G1-689; lessons and rulings: lcs-stage-d/stage-f/LINES-de-1.md, batch-de-1/;
 *  one German Grundschule teacher read them, 12 must and 57 should applied, then re-checked):
 *    de  G1-679 … G1-709 (19 Fibel letter sheets on the reading scope scripts/readers/scope.de.js, syllables, listening,
 *        poem, Bilderbuchkino, talk rules, Sprachenporträt, sentences, Nomen groß, lauttreue Wörter)
 *  Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set; the units link the pages. */
'use strict';
const LOC = {"G1-679":"de","G1-680":"de","G1-681":"de","G1-682":"de","G1-683":"de","G1-684":"de","G1-685":"de","G1-686":"de","G1-687":"de","G1-688":"de","G1-689":"de","G1-690":"de","G1-691":"de","G1-692":"de","G1-693":"de","G1-694":"de","G1-695":"de","G1-696":"de","G1-697":"de","G1-698":"de","G1-699":"de","G1-700":"de","G1-701":"de","G1-702":"de","G1-703":"de","G1-704":"de","G1-705":"de","G1-706":"de","G1-707":"de","G1-708":"de","G1-709":"de"};
module.exports = {
  prefix: 'yfa',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-11-29: Year pages, literacy F-3 DE-1. Thirty-one German Klasse 1 Deutsch page types for lessons of the year design (letters by the reading scope, syllables, listening, talk, writing), three levels each, PDF only.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
