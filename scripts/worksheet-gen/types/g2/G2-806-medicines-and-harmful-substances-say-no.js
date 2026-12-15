/** G2-806 — Medicines and Harmful Substances: Say No (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.14.A, HE.2.14.B, HE.2.16.A; unit g2-healthy-choices-and-goals; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-806", slug: "medicines-and-harmful-substances-say-no",
  i18n: { en: { title: "Medicines and Harmful Substances: Say No", instruction: "Read the box. Sort the medicines. Then check what to do." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-806"));
