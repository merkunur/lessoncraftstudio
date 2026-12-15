/** G2-772 — Listener Card: A Fact, Praise, and a Question (English C3 batch T3, Daily Teaching System, 2026-12-14; line 13 SL.2.3; unit g2-writing-to-inform; American English only). curr-en-t3.js mode 'listener'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-772", slug: "listener-card-a-fact-praise-and-a-question", mode: "listener", exerciseType: "sentence-building",
  i18n: { en: { title: "Listener Card: A Fact, Praise, and a Question", instruction: "Check the question that asks the speaker for more. Then fill in your listener card during a classmate’s talk." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-772'));
