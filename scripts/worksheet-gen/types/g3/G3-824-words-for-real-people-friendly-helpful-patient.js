/** G3-824 — Words for Real People: Friendly, Helpful, Patient (English C3 batch T3, Daily Teaching System, 2026-12-14; line 18 L.3.5.b; unit g3-words-and-their-meanings; American English only). curr-en-t3.js mode 'traits'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-824", slug: "words-for-real-people-friendly-helpful-patient", mode: "traits", exerciseType: "word-classes",
  i18n: { en: { title: "Words for Real People: Friendly, Helpful, Patient", instruction: "Circle the word that tells what each person is like. Then write about a helpful person you know." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-824'));
