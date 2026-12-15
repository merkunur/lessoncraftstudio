/** G1-796 — Listen and Answer: Key Details of a Text Read Aloud (English C3 batch T2, Daily Teaching System, 2026-12-14; line 32 SL.1.2; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-t2.js mode 'listen'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-796", slug: "listen-for-key-details", mode: "listen", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listen and Answer: Key Details of a Text Read Aloud", instruction: "Listen to your teacher read. Answer each question: circle the picture." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-796'));
