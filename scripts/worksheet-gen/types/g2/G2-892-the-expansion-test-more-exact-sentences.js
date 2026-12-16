/** G2-892 — Die Erweiterungsprobe: Sätze genauer machen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; de-lit-7 (2:expansion-test); German only). lit-de-litb.js mode 'erweiterung'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G2-892", slug: "the-expansion-test-more-exact-sentences", mode: "erweiterung", exerciseType: "question-words",
  i18n: { en: { title: "The Expansion Test: More Exact Sentences (German)", instruction: "Tick: does the word group answer where, when or how? Make the sentence more exact." } },
});
