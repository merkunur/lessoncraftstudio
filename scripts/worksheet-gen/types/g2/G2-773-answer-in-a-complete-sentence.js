/** G2-773 — Answer in a Complete Sentence (English C3 batch T3, Daily Teaching System, 2026-12-14; line 14 SL.2.6; unit g2-sentences-and-grammar; American English only). curr-en-t3.js mode 'fullsent'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-773", slug: "answer-in-a-complete-sentence", mode: "fullsent", exerciseType: "sentence-building",
  i18n: { en: { title: "Answer in a Complete Sentence", instruction: "Check the complete-sentence answers. Then turn two short answers into complete sentences." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-773'));
