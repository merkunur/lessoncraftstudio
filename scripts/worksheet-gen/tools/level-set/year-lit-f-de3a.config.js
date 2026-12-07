/** Level Set config: Year pages, literacy Stage F-3 batch DE-3a (Daily Teaching System), 2026-12-07. PDF only.
 *  The 17 German Klasse 3 Deutsch page types of batch DE-3a (types/_shared/lit-de-3a.js, lit-de-3a-art.js; lessons:
 *  lcs-stage-d/stage-f/batch-de-3a/LINES.md; one German Grundschullehrerin read them, 9 must and 42 should applied):
 *  G3-653 … G3-669 (Nachsilben, Zeitformen, Steigerung, Satzglieder, Komma, wörtliche Rede, Wörterbuch, Fremdwörter,
 *  Fehlerdetektiv, ver-/vor-). Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set. */
'use strict';
const LOC = {"G3-653":"de","G3-654":"de","G3-655":"de","G3-656":"de","G3-657":"de","G3-658":"de","G3-659":"de","G3-660":"de","G3-661":"de","G3-662":"de","G3-663":"de","G3-664":"de","G3-665":"de","G3-666":"de","G3-667":"de","G3-668":"de","G3-669":"de"};
module.exports = {
  prefix: 'yff',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-07: Year pages, literacy F-3 DE-3a. Seventeen German Klasse 3 Deutsch page types for lessons of the year design (word building, tenses, comparison, sentence parts, the list comma, direct speech, the dictionary, loanwords, checking a text), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
