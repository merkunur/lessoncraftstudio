/** K-132: Het recept: voor één en voor twee (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'recept'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-132', slug: 'recipe-for-one-and-for-two-dutch', exerciseType: 'picture-arithmetic',
  i18n: { en: { title: "The Recipe: for One and for Two (Dutch)", instruction: "Look at the recipe. How many do you need in all? Circle." }, nl: { title: "Het recept: voor één en voor twee", instruction: "Kijk naar het recept. Hoeveel heb je in totaal nodig? Omcirkel." } },
  skillSentence: { nl: { full: "Uitzoeken hoeveel er nodig is als je twee of drie keer zoveel maakt.", short: "Uitzoeken hoeveel er nodig is als je twee of drie keer zoveel maakt." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-132']);
