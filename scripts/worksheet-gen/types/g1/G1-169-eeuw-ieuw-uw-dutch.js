/** G1-169: Leeuw, nieuw en duw: woorden met eeuw, ieuw en uw (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'eeuw'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-169', slug: 'eeuw-ieuw-uw-dutch', mode: 'eeuw', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Words with Eeuw, Ieuw and Uw (Dutch)", instruction: "Read and write the words with eeuw, ieuw and uw." }, nl: { title: "Leeuw, nieuw en duw: woorden met eeuw, ieuw en uw", instruction: "Lees en schrijf de woorden met eeuw, ieuw en uw." } },
  skillSentence: { nl: { full: "Het kind leest en schrijft woorden met eeuw, ieuw en uw, zoals leeuw, nieuw en duw. Op niveau 3 leest het ook woorden met auw en ouw.", short: "Woorden met eeuw, ieuw en uw schrijven." } },
});
