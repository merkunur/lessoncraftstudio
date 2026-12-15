/** G1-789 — From the Picture or From the Words? (English C3 batch T2, Daily Teaching System, 2026-12-14; line 26 RI.1.6; unit g1-reading-to-learn-informational-texts; American English only). curr-en-t2.js mode 'picwords'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-789", slug: "from-the-picture-or-from-the-words", mode: "picwords", exerciseType: "reading-comprehension",
  i18n: { en: { title: "From the Picture or From the Words?", instruction: "Did you learn each fact from the picture, from the words, or from both? Check." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-789'));
