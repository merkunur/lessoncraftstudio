/** G3-836 — Give the Detail in a Complete Sentence (English C3 batch T3, Daily Teaching System, 2026-12-14; line 30 SL.3.6; unit g3-sentences-and-conventions; American English only). curr-en-t3.js mode 'fullsent'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-836", slug: "give-details-in-complete-sentences", mode: "fullsent", exerciseType: "sentence-building",
  i18n: { en: { title: "Give the Detail in a Complete Sentence", instruction: "Check the complete-sentence answers. Then turn two short answers into complete sentences." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-836'));
