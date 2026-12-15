/** G1-782 — Which Way? Toward, Through, Around, and More (English C3 batch T2, Daily Teaching System, 2026-12-14; line 19 L.1.1.i; unit g1-words-and-how-they-work; American English only). curr-en-t2.js mode 'preps'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-782", slug: "which-way-prepositions", mode: "preps", exerciseType: "position-words",
  i18n: { en: { title: "Which Way? Toward, Through, Around, and More", instruction: "Look at the red path. Circle the word that fits the sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-782'));
