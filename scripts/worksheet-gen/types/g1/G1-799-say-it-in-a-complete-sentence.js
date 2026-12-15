/** G1-799 — Say It in a Complete Sentence (English C3 batch T2, Daily Teaching System, 2026-12-14; line 36 SL.1.6; unit g1-words-and-how-they-work; American English only). curr-en-t2.js mode 'sentences'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-799", slug: "say-it-in-a-complete-sentence", mode: "sentences", exerciseType: "sentence-building",
  i18n: { en: { title: "Say It in a Complete Sentence", instruction: "Check complete or not complete. Make sentences complete. Then say and write one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-799'));
