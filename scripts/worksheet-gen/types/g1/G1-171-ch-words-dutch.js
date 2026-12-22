/** G1-171: Lach, nacht en licht: woorden met ch (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'ch'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-171', slug: 'ch-words-dutch', mode: 'ch', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Words with Ch (Dutch)", instruction: "Read and write words with ch." }, nl: { title: "Lach, nacht en licht: woorden met ch", instruction: "Lees en schrijf woorden met ch." } },
  skillSentence: { nl: { full: "Lach, nacht en licht: het kind leest woorden met ch, kiest het woord dat in de zin past en leest een korte tekst met drie vragen.", short: "Woorden met ch lezen." } },
});
