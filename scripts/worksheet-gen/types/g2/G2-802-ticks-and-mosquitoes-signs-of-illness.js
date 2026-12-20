/** G2-802 — Ticks and Mosquitoes: Signs of Illness After a Bite (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.2.F; unit g2-safe-choices-caring-friends; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G2-802", slug: "ticks-and-mosquitoes-signs-of-illness",
  i18n: { en: { title: "Ticks and Mosquitoes: Signs of Illness After a Bite", instruction: "Read the box. Warning sign or normal bite? Circle one." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-802"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-802'));
