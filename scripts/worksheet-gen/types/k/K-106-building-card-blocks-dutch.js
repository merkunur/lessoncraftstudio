/** K-106: Bouwkaarten: nabouwen met blokken (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-c.js, mode 'bouwkaart'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-106', slug: 'building-card-blocks-dutch', exerciseType: 'geometry',
  i18n: { en: { title: "Building Cards: Copy the Building with Blocks (Dutch)", instruction: "What comes first? Write 1, 2, 3, 4 and build it." }, nl: { title: "Bouwkaarten: nabouwen met blokken", instruction: "Wat komt eerst? Schrijf 1, 2, 3, 4 en bouw het na." } },
  skillSentence: { nl: { full: "Een bouwwerk van een kaart stap voor stap namaken met blokken.", short: "Een bouwwerk van een kaart stap voor stap namaken met blokken." } },
}, require('../_shared/native/_nl-math-gaps-c.js').PAGES['K-106']);
