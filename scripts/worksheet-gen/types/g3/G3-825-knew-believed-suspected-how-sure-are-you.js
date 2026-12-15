/** G3-825 — Knew, Believed, Suspected: How Sure Are You? (English C3 batch T3, Daily Teaching System, 2026-12-14; line 19 L.3.5.c; unit g3-words-and-their-meanings; American English only). curr-en-t3.js mode 'certainty'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-825", slug: "knew-believed-suspected-how-sure-are-you", mode: "certainty", exerciseType: "word-classes",
  i18n: { en: { title: "Knew, Believed, Suspected: How Sure Are You?", instruction: "Number the words from most sure to least sure. Then circle the word that fits each sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-825'));
