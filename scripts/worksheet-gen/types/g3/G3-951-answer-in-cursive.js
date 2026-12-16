/** G3-951 — Answer in Cursive: Complete Sentences (English Texas batch TX5, Daily Teaching System, 2026-12-15; ELAR.3.2.D; unit g3-sentences-and-conventions; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g3.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G3-951", slug: "answer-in-cursive", exerciseType: "cursive-writing",
  i18n: { en: { title: "Answer in Cursive: Complete Sentences", instruction: "Trace the model. Then answer two questions in cursive." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-951"));
