/** G2-830 — Technology Then and Now (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.13.A, SS.2.13.B; unit g2-history-of-our-community; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "G2-830", slug: "technology-then-and-now",
  i18n: { en: { title: "Technology Then and Now", instruction: "Read the box. Circle communication, transportation or recreation." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-830"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-830'));
