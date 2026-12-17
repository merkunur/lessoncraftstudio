/** G3-881 — Every Child Deserves Care: Needs, Safety and Telling (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.13.C; unit g3-safe-kind-and-ready-to-help; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G3-881", slug: "every-child-deserves-care",
  i18n: { en: { title: "Every Child Deserves Care: Needs, Safety and Telling", instruction: "Read the box. Is it a need or a want? Circle one." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-881"));
