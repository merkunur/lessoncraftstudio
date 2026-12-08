/** Level Set config: Year pages, literacy Stage F-3 batch DE-3c (Daily Teaching System), 2026-12-07. PDF only.
 *  The 17 German Klasse 3 Deutsch page types of batch DE-3c (types/_shared/lit-de-3c*.js; lessons:
 *  lcs-stage-d/stage-f/batch-de-3c/LINES.md; one German Grundschullehrerin read them, 8 must and 49 should applied):
 *  G3-691 … G3-707 (Klassenrat, Ich-Botschaften, Diskussion, Meinung, Zusammenfassen, du/Sie, Erzählung, Checkliste, Schreibkonferenz, Reinschrift, Bericht, Leser, Beschreibung, Vorgangsbeschreibung, gesprochen/geschrieben). Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set. */
'use strict';
const LOC = {"G3-691":"de","G3-692":"de","G3-693":"de","G3-694":"de","G3-695":"de","G3-696":"de","G3-697":"de","G3-698":"de","G3-699":"de","G3-700":"de","G3-701":"de","G3-702":"de","G3-703":"de","G3-704":"de","G3-705":"de","G3-706":"de","G3-707":"de"};
module.exports = {
  prefix: 'yfh',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-07: Year pages, literacy F-3 DE-3c. Seventeen German Klasse 3 Deutsch page types for lessons of the year design (word building, tenses, comparison, sentence parts, the list comma, direct speech, the dictionary, loanwords, checking a text), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
