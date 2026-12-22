/** G2-108: Katten, sokken en bussen: een dubbele medeklinker (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'dubbel'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-108', slug: 'double-consonant-dutch', mode: 'dubbel',
  i18n: { en: { title: "Katten, Sokken, Bussen: a Double Consonant (Dutch)", instruction: "Write two consonants after a short vowel: kat, katten." }, nl: { title: "Katten, sokken en bussen: een dubbele medeklinker", instruction: "Schrijf het woord voor meer dan één. Verbeter daarna de fouten." } },
  skillSentence: { nl: { full: "Kat, maar katten: na een korte klank aan het eind van een klankgroep schrijf je de medeklinker dubbel. Het kind oefent met plaatjes, dictee en foutzinnen.", short: "Woorden als katten, sokken en bussen goed schrijven." } },
});
