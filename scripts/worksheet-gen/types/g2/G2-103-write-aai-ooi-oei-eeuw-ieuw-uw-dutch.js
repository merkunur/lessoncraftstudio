/** G2-103: Schrijf goed: haai, kooi, groei, leeuw en nieuw (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'groepjes'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-103', slug: 'write-aai-ooi-oei-eeuw-ieuw-uw-dutch', mode: 'groepjes',
  i18n: { en: { title: "Write It Right: Haai, Kooi, Groei, Leeuw, Nieuw (Dutch)", instruction: "Write words with aai, ooi, oei, eeuw, ieuw and uw." }, nl: { title: "Schrijf goed: haai, kooi, groei, leeuw en nieuw", instruction: "Welk woord is het? Schrijf het op. Gebruik de zes groepjes." } },
  skillSentence: { nl: { full: "Haai, kooi, groei, leeuw, nieuw en duw hebben een vast groepje letters. Het kind kiest het goede groepje en schrijft het woord uit het hoofd.", short: "Woorden met aai, ooi, oei, eeuw, ieuw en uw schrijven." } },
});
