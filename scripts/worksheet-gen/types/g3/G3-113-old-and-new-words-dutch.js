/** G3-113: Oude en nieuwe woorden (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'oudnieuw'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-113', slug: 'old-and-new-words-dutch', mode: 'oudnieuw', exerciseType: 'synonyms',
  i18n: { en: { title: "Old Words and New Words (Dutch)", instruction: "Match the old word with the word of today." }, nl: { title: "Oude en nieuwe woorden", instruction: "Zoek uit welke woorden oud zijn en welke nieuw." } },
  skillSentence: { nl: { full: "Rijwiel werd fiets, en selfie is er pas bij gekomen. Het kind ontdekt dat een taal verandert, sorteert woorden en interviewt iemand die ouder is.", short: "Merken dat woorden komen en gaan." } },
});
