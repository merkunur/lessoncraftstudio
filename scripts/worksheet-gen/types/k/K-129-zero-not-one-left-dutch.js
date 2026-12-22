/** K-129: Het getal 0: niets, leeg, op (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'nul'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-129', slug: 'zero-not-one-left-dutch', exerciseType: 'counting-pictures',
  i18n: { en: { title: "The Number 0: Nothing, Empty, All Gone (Dutch)", instruction: "How many are there? Circle the number." }, nl: { title: "Het getal 0: niets, leeg, op", instruction: "Hoeveel zijn het er? Omcirkel het getal." } },
  skillSentence: { nl: { full: "Het getal nul gebruiken als er niets is of als er niets overblijft.", short: "Het getal nul gebruiken als er niets is of als er niets overblijft." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-129']);
