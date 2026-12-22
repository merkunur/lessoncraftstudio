/** K-133: Welk kleed is het grootst? Oppervlakte vergelijken (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-b.js, mode 'kleed'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-133', slug: 'which-rug-is-biggest-area-dutch', exerciseType: 'comparing-sizes',
  i18n: { en: { title: "Which Rug Is the Biggest? Comparing Area (Dutch)", instruction: "Count the tiles. Write 1 by the smallest rug, then 2 and 3." }, nl: { title: "Welk kleed is het grootst? Oppervlakte vergelijken", instruction: "Tel de tegels. Schrijf 1 bij het kleinste kleed, dan 2 en 3." } },
  skillSentence: { nl: { full: "Tegels tellen en zeggen welk vlak meer ruimte inneemt.", short: "Tegels tellen en zeggen welk vlak meer ruimte inneemt." } },
}, require('../_shared/native/_nl-math-gaps-b.js').PAGES['K-133']);
