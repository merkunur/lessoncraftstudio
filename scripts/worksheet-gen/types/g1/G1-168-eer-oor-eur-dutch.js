/** G1-168: Beer, oor en deur: woorden met eer, oor en eur (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'eer'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-168', slug: 'eer-oor-eur-dutch', mode: 'eer', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Words with Eer, Oor and Eur (Dutch)", instruction: "Read and write the words with eer, oor and eur." }, nl: { title: "Beer, oor en deur: woorden met eer, oor en eur", instruction: "Lees en schrijf de woorden met eer, oor en eur." } },
  skillSentence: { nl: { full: "Beer is geen been: voor een r klinken ee, oo en eu anders. Het kind leest en schrijft woorden met eer, oor en eur, los en in een zin.", short: "Woorden met eer, oor en eur schrijven." } },
});
