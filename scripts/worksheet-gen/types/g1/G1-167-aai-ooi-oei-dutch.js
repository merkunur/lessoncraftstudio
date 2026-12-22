/** G1-167: Haai, hooi en boei: woorden met aai, ooi en oei (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'aai'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-167', slug: 'aai-ooi-oei-dutch', mode: 'aai', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Words with Aai, Ooi and Oei (Dutch)", instruction: "Read and write the words with aai, ooi and oei." }, nl: { title: "Haai, hooi en boei: woorden met aai, ooi en oei", instruction: "Lees en schrijf de woorden met aai, ooi en oei." } },
  skillSentence: { nl: { full: "Het kind leest en schrijft woorden met aai, ooi en oei: je hoort een j aan het eind, maar je schrijft een i. Met plaatjes, zinnen en een dictee.", short: "Woorden met aai, ooi en oei schrijven." } },
});
