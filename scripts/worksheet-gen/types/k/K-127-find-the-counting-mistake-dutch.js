/** K-127: Telt Beer goed? Zoek de fout in de telrij (batch nl-math-gaps, Daily Teaching System, 2026-12-22; Dutch only, groep 1-2). Page: native/_nl-math-gaps-a.js, mode 'beertelt'. */
'use strict';
const { makeType } = require('../_shared/native/_nl-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-127', slug: 'find-the-counting-mistake-dutch', exerciseType: 'number-lines',
  i18n: { en: { title: "Is Bear Counting Right? Find the Mistake (Dutch)", instruction: "Count the row. Circle the card that is wrong." }, nl: { title: "Telt Beer goed? Zoek de fout in de telrij", instruction: "Tel de rij. Omcirkel het kaartje dat verkeerd ligt." } },
  skillSentence: { nl: { full: "Horen en zien waar het misgaat bij het tellen en dat verbeteren.", short: "Horen en zien waar het misgaat bij het tellen en dat verbeteren." } },
}, require('../_shared/native/_nl-math-gaps-a.js').PAGES['K-127']);
