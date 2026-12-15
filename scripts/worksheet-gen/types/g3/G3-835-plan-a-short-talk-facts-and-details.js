/** G3-835 — Plan a Short Talk: Facts and Details That Belong (English C3 batch T3, Daily Teaching System, 2026-12-14; line 29 SL.3.4; unit g3-informative-writing-and-research; American English only). curr-en-t3.js mode 'talkplan'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-835", slug: "plan-a-short-talk-facts-and-details", mode: "talkplan", exerciseType: "sentence-building",
  i18n: { en: { title: "Plan a Short Talk: Facts and Details That Belong", instruction: "Check the sentences that belong in the talk. Write one more detail. Then give a talk and check how you spoke." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-835'));
