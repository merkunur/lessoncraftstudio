/** G3-834 — Ask the Speaker for More Detail: Interview Questions (English C3 batch T3, Daily Teaching System, 2026-12-14; line 28 SL.3.3; unit g3-informative-writing-and-research; American English only). curr-en-t3.js mode 'interview'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-834", slug: "ask-the-speaker-for-more-detail", mode: "interview", exerciseType: "sentence-building",
  i18n: { en: { title: "Ask the Speaker for More Detail: Interview Questions", instruction: "Sort the questions. Check the follow-up question that asks for more detail. Then write your own question." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-834'));
