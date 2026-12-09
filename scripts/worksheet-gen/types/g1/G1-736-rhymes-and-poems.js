/** G1-736 — Sånger, ramsor och dikter (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-309; Swedish only). bocker-sv.js mode 'dikt'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-736", slug: "rhymes-and-poems", mode: "dikt", exerciseType: "rhyming-words",
  i18n: { en: { title: "Songs, Chants and Poems (Swedish)", instruction: "Read the chant together. Find the words that rhyme and ring them in the same colour. Put a dot over each syllable on the first line. Draw a picture for the chant." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-736'));
