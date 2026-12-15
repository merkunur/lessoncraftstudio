/** G1-784 — Word Parts: un-, re-, -ful, -s, -ed (English C3 batch T2, Daily Teaching System, 2026-12-14; line 21 L.1.4.b; unit g1-word-meanings-and-word-parts; American English only). curr-en-t2.js mode 'affixes'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-784", slug: "word-parts-un-re-ful-s-ed", mode: "affixes", exerciseType: "word-building",
  i18n: { en: { title: "Word Parts: un-, re-, -ful, -s, -ed", instruction: "Read the sentence. Circle the word with the part that fits." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-784'));
