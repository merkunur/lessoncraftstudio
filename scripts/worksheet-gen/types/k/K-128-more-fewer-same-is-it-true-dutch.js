/** K-128: Klopt dat? Meer, minder of evenveel (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'kloptdat'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-128', slug: 'more-fewer-same-is-it-true-dutch', exerciseType: 'comparing-groups',
  i18n: { en: { title: "Is That True? More, Fewer or the Same (Dutch)", instruction: "Do not trust the long row: count! Is Bear right?" }, nl: { title: "Klopt dat? Meer, minder of evenveel", instruction: "Kijk niet alleen naar de lange rij: tel! Klopt het wat Beer zegt?" } },
  skillSentence: { nl: { full: "Controleren of een groep echt meer, minder of evenveel is.", short: "Controleren of een groep echt meer, minder of evenveel is." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-128']);
