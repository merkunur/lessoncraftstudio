/** G3-839 — Adding Endings: Double, Drop the e, Change y to i (English C3 batch T3, Daily Teaching System, 2026-12-14; line 36 L.3.2.f; unit g3-reading-long-words; American English only). curr-en-t3.js mode 'suffix'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-839", slug: "adding-endings-double-drop-e-y-to-i", mode: "suffix", exerciseType: "spelling-rules",
  i18n: { en: { title: "Adding Endings: Double, Drop the e, Change y to i", instruction: "Add the ending and write the word. Then circle the rule you used." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-839'));
