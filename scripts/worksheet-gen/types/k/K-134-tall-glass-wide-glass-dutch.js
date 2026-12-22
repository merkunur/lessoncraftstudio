/** K-134: Hoog glas, breed glas: waar zit het meeste water in? (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'glas'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-134', slug: 'tall-glass-wide-glass-dutch', exerciseType: 'measurement',
  i18n: { en: { title: "Tall Glass, Wide Glass: Where Is the Most Water? (Dutch)", instruction: "The water goes into another glass. Is it true what you hear?" }, nl: { title: "Hoog glas, breed glas: waar zit het meeste water in?", instruction: "Het water gaat naar een ander glas. Klopt het wat je hoort?" } },
  skillSentence: { nl: { full: "Ontdekken dat water evenveel blijft als je het overgiet.", short: "Ontdekken dat water evenveel blijft als je het overgiet." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-134']);
