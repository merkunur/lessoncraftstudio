/** G3-821 — Ideas You Cannot Touch: Abstract Nouns (English C3 batch T3, Daily Teaching System, 2026-12-14; line 15 L.3.1.c; unit g3-parts-of-speech; American English only). curr-en-t3.js mode 'abstract'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-821", slug: "ideas-you-cannot-touch-abstract-nouns", mode: "abstract", exerciseType: "word-classes",
  i18n: { en: { title: "Ideas You Cannot Touch: Abstract Nouns", instruction: "Sort the nouns. Then circle the abstract noun that fits each sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-821'));
