/** G1-173: Krab en web: je hoort p, je ziet b (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'eindb'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-173', slug: 'final-b-dutch', mode: 'eindb', exerciseType: 'spelling-rules',
  i18n: { en: { title: "You Hear P, You See B (Dutch)", instruction: "Read words that end in b." }, nl: { title: "Krab en web: je hoort p, je ziet b", instruction: "Lees woorden met een b achteraan." } },
  skillSentence: { nl: { full: "Krab en web: je hoort een p en je ziet een b. Het kind leest de paar woorden met een b achteraan, ook in een zin en in een korte tekst.", short: "Woorden met een b achteraan lezen." } },
});
