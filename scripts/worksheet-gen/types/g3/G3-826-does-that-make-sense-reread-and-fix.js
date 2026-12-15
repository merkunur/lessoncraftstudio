/** G3-826 — Does That Make Sense? Reread and Fix the Word (English C3 batch T3, Daily Teaching System, 2026-12-14; line 20 RF.3.4.c; unit g3-reading-long-words; American English only). curr-en-t3.js mode 'misread'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G3-826", slug: "does-that-make-sense-reread-and-fix", mode: "misread", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Does That Make Sense? Reread and Fix the Word", instruction: "Find the word that does not make sense and cross it out. Circle the word that should be there." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-826'));
