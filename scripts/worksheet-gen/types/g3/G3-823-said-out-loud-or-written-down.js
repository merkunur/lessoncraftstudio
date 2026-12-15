/** G3-823 — Said Out Loud or Written Down? Spoken and Written English (English C3 batch T3, Daily Teaching System, 2026-12-14; line 17 L.3.3.b; unit g3-sentences-and-conventions; American English only). curr-en-t3.js mode 'spoken'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-823", slug: "said-out-loud-or-written-down", mode: "spoken", exerciseType: "sentence-building",
  i18n: { en: { title: "Said Out Loud or Written Down? Spoken and Written English", instruction: "Check the sentence you would write in a class report. Then rewrite a spoken sentence in written English." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-823'));
