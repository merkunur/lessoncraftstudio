/** G2-813 — Strangers and Unsafe Situations (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.11.A; unit g2-safe-choices-caring-friends; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G2-813", slug: "strangers-and-unsafe-situations",
  i18n: { en: { title: "Strangers and Unsafe Situations", instruction: "Read the box. Safe or unsafe? Circle one for each card." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-813"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-813'));
