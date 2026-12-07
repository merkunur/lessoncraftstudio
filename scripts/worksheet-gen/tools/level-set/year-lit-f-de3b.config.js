/** Level Set config: Year pages, literacy Stage F-3 batch DE-3b (Daily Teaching System), 2026-12-07. PDF only.
 *  The 17 German Klasse 3 Deutsch page types of batch DE-3b (types/_shared/lit-de-3b*.js; lessons:
 *  lcs-stage-d/stage-f/batch-de-3b/LINES.md; one German Grundschullehrerin read them, 14 must and 48 should applied):
 *  G3-670 … G3-690 (Sachtexte, Bücher, Gespräch, Referat, Interview, Gedichte, Vorlesen, Theater, Lernlandkarte). Themeless: a copy = a seed. Every face is NEW (noPublished). Noindex like every Level Set. */
'use strict';
const LOC = {"G3-670":"de","G3-671":"de","G3-672":"de","G3-673":"de","G3-674":"de","G3-675":"de","G3-676":"de","G3-677":"de","G3-678":"de","G3-679":"de","G3-680":"de","G3-681":"de","G3-682":"de","G3-683":"de","G3-684":"de","G3-685":"de","G3-686":"de","G3-687":"de","G3-688":"de","G3-689":"de","G3-690":"de"};
module.exports = {
  prefix: 'yfg',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-07: Year pages, literacy F-3 DE-3b. Twenty-one German Klasse 3 Deutsch page types for lessons of the year design (word building, tenses, comparison, sentence parts, the list comma, direct speech, the dictionary, loanwords, checking a text), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
