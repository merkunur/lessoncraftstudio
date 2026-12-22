/** K-126: Dichtbij of ver weg? Getallen op de telrij (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'dichtbij'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-126', slug: 'near-or-far-numbers-dutch', exerciseType: 'number-lines',
  i18n: { en: { title: "Near or Far? Numbers on the Number Line (Dutch)", instruction: "Count the steps. Circle the number closest to the yellow card." }, nl: { title: "Dichtbij of ver weg? Getallen op de telrij", instruction: "Tel de stappen. Omcirkel het getal dat het dichtst bij het gele kaartje ligt." } },
  skillSentence: { nl: { full: "Zien welk getal dicht bij een ander getal ligt en welk getal ver weg.", short: "Zien welk getal dicht bij een ander getal ligt en welk getal ver weg." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-126']);
