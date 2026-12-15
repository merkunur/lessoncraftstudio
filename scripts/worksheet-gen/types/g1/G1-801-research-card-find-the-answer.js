/** G1-801 — Research Card: Find the Answer to a Question (English C3 batch T2, Daily Teaching System, 2026-12-14; line 38 W.1.8; unit g1-writing-stories-opinions-and-facts; American English only). curr-en-t2.js mode 'research'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-801", slug: "research-card-find-the-answer", mode: "research", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Research Card: Find the Answer to a Question", instruction: "Find the fact that answers the question. Write the answer. Then write a new question of your own." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-801'));
