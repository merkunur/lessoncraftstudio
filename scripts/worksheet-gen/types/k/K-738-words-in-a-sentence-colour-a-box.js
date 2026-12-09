/** K-738 — Ord i meningen (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-278; Swedish only). bocker-sv.js mode 'ordrad'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "K-738", slug: "words-in-a-sentence-colour-a-box", mode: "ordrad", exerciseType: "sentence-building",
  i18n: { en: { title: "Words in a Sentence: Colour a Box (Swedish)", instruction: "Listen as your teacher reads the sentence for the picture. Colour one box for each word you hear. Do not forget the short words, like i and på." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-738'));
