/** G1-780 — Common, Proper, and Possessive Nouns (English C3 batch T2, Daily Teaching System, 2026-12-14; line 17 L.1.1.b; unit g1-words-and-how-they-work; American English only). curr-en-t2.js mode 'nouns'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-780", slug: "common-proper-and-possessive-nouns", mode: "nouns", exerciseType: "sentence-building",
  i18n: { en: { title: "Common, Proper, and Possessive Nouns", instruction: "Check common or proper for each noun. Write the proper nouns with a capital. Then check the right way to show who owns it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-780'));
