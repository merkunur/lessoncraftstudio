/** Level Set config: Year pages, literacy Stage F-3 batch DE-2b (Daily Teaching System), 2026-12-07. PDF only.
 *  The 21 German Klasse 2 Deutsch page types of batch DE-2b (types/_shared/lit-de-2b.js, lit-de-2b-art.js; lessons:
 *  lcs-stage-d/stage-f/batch-de-2b/LINES.md; one German Grundschullehrerin read them, 14 must and 54 should applied):
 *  G2-655 … G2-675 (Sprechen und Zuhören, höflich bitten, Sachtext und Tierplakat, Bücherei, Lesetagebuch, Märchen,
 *  Meinung, Erlebnis erzählen, überarbeiten, Rückmeldung, Einladung, Brief, Gedichte). Themeless: a copy = a seed.
 *  Every face is NEW (noPublished). Noindex like every Level Set. */
'use strict';
const LOC = {"G2-655":"de","G2-656":"de","G2-657":"de","G2-658":"de","G2-659":"de","G2-660":"de","G2-661":"de","G2-662":"de","G2-663":"de","G2-664":"de","G2-665":"de","G2-666":"de","G2-667":"de","G2-668":"de","G2-669":"de","G2-670":"de","G2-671":"de","G2-672":"de","G2-673":"de","G2-674":"de","G2-675":"de"};
module.exports = {
  prefix: 'yfe',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 0.5,
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-07: Year pages, literacy F-3 DE-2b. Twenty-one German Klasse 2 Deutsch page types for lessons of the year design (talking and listening, fact texts, the library, fairy tales, writing and revising, invitations, letters, poems), three levels, never indexed.',
  faces: Object.fromEntries(Object.keys(LOC).map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => LOC[id] === loc,
};
