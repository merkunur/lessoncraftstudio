/** K-767 — Find the Answer: Our Question and a Fact Card (English C3 batch T2, Daily Teaching System, 2026-12-14; line 15 W.K.8; unit k-reading-to-learn-fact-texts; American English only). curr-en-t2.js mode 'kfind'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "K-767", slug: "find-the-answer-on-a-fact-card", mode: "kfind", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Find the Answer: Our Question and a Fact Card", instruction: "Circle the fact that answers our question. Draw the answer and write a label." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-767'));
