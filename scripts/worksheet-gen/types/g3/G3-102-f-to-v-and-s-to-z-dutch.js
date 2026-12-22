/** G3-102: Duif en duiven, huis en huizen (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'wissel'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-102', slug: 'f-to-v-and-s-to-z-dutch', mode: 'wissel', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Duif and Duiven, Huis and Huizen (Dutch)", instruction: "Say the longer word aloud. Write v or z, or leave the letter as it is." }, nl: { title: "Duif en duiven, huis en huizen", instruction: "Schrijf het woord voor meer dan één. Soms verandert de letter niet." } },
  skillSentence: { nl: { full: "Een duif, twee duiven, maar een kous, twee kousen. Het kind zegt het lange woord hardop, hoort v of z en schrijft het woord goed op.", short: "Kiezen tussen f en v en tussen s en z in langere woorden." } },
});
