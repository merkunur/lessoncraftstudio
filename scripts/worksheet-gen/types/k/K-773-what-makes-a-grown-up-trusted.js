/** K-773 — What Makes a Grown-Up Trusted? (English C3 batch T4, Daily Teaching System, 2026-12-15; line 11 NHES.3.2.1; unit k-healthy-and-safe; American English only). curr-en-t4.js mode 'trusted'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeCurrEnT4Type({
  id: "K-773", slug: "what-makes-a-grown-up-trusted", mode: "trusted", exerciseType: "healthy-habits",
  i18n: { en: { title: "What Makes a Grown-Up Trusted?", instruction: "Listen to each line. Does a trusted grown-up do this? Circle a face. Draw one of your trusted grown-ups." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-773'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-773'));
