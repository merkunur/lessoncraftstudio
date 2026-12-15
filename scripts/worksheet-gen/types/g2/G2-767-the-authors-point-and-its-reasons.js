/** G2-767 — The Author's Point and the Reasons That Support It (English C3 batch T3, Daily Teaching System, 2026-12-14; line 8 RI.2.8; unit g2-reading-to-learn-informational-texts; American English only). curr-en-t3.js mode 'reasons'. */
'use strict';
const { makeCurrEnT3Type } = require('../_shared/curr-en-t3.js');
module.exports = makeCurrEnT3Type({
  id: "G2-767", slug: "the-authors-point-and-its-reasons", mode: "reasons", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Author's Point and the Reasons That Support It", instruction: "Read the text. Find the author’s point. Check each sentence: a reason or not? Then write one more reason." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-767'));
