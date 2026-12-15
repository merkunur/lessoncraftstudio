/** G2-774 — Two Texts, One Topic: Compare the Important Points (English C3 batch T3, Daily Teaching System, 2026-12-14; line 33 RI.2.9; unit g2-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'twotexts'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-774", slug: "two-texts-one-topic-compare-important-points", mode: "twotexts", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Two Texts, One Topic: Compare the Important Points", instruction: "Read both texts. Check the most important point of each. Then check where each fact comes from." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-774'));
