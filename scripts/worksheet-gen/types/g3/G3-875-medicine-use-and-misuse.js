/** G3-875 — Medicine: Proper Use and Misuse (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.14.A, HE.3.14.B; unit g3-wellness-and-health-care; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G3-875", slug: "medicine-use-and-misuse",
  i18n: { en: { title: "Medicine: Proper Use and Misuse", instruction: "Read the box. Proper use or misuse? Circle one for each card." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-875"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-875'));
