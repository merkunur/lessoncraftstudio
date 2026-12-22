/** G1-165: School, schaap en schrift: woorden met sch (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'sch'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-165', slug: 'sch-words-dutch', mode: 'sch', exerciseType: 'word-building',
  i18n: { en: { title: "Words That Start with Sch (Dutch)", instruction: "Read and write the words with sch." }, nl: { title: "School, schaap en schrift: woorden met sch", instruction: "Lees en schrijf de woorden met sch." } },
  skillSentence: { nl: { full: "Het kind leest en schrijft woorden die met sch beginnen, zoals schaap, schep en school, en op niveau 3 ook woorden met schr zoals schrift.", short: "Woorden met sch en schr lezen en schrijven." } },
});
