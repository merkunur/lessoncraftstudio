/** G1-841 — Medicine Safety and Harmful Things (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.14.A, HE.1.14.B; unit g1-staying-safe; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-841", slug: "medicine-safety-and-harmful-things",
  i18n: { en: { title: "Medicine Safety and Harmful Things", instruction: "Read the box. Sort the medicines. Then circle safe or not safe." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-841"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-841'));
