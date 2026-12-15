/** G2-869 — When and Where: Adverbs and Prepositional Phrases (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.11.D.v, ELAR.2.11.D.vi; unit g2-sentences-and-grammar; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-869", slug: "when-and-where-adverbs-and-phrases", exerciseType: "word-classes",
  i18n: { en: { title: "When and Where: Adverbs and Prepositional Phrases", instruction: "Read the box. Circle when or where for each word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-869"));
