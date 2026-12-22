/** G1-172: Hond en paard: je hoort t, je ziet d (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'eindd'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-172', slug: 'final-d-dutch', mode: 'eindd', exerciseType: 'spelling-rules',
  i18n: { en: { title: "You Hear T, You See D (Dutch)", instruction: "Read words that end in d." }, nl: { title: "Hond en paard: je hoort t, je ziet d", instruction: "Lees woorden met een d achteraan." } },
  skillSentence: { nl: { full: "Hond en paard: je hoort een t en je ziet een d. Het kind leest zulke woorden, kijkt goed naar de laatste letter en leest een korte tekst.", short: "Woorden met een d achteraan lezen." } },
});
