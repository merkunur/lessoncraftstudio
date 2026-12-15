/** G2-771 — Ask to Understand: Questions That Clear Things Up (English C3 batch T3, Daily Teaching System, 2026-12-14; line 12 SL.2.1.c; unit g2-stories-beginnings-endings-and-versions; American English only). curr-en-t3.js mode 'clarify'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-771", slug: "ask-to-understand", mode: "clarify", exerciseType: "sentence-building",
  i18n: { en: { title: "Ask to Understand: Questions That Clear Things Up", instruction: "Check the best question to ask for the first two. For the last two, write your own question." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-771'));
