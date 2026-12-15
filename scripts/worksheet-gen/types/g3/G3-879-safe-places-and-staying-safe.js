/** G3-879 — Safe Places and Staying Safe: Walk Away and Tell (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.11.A, HE.3.11.B, HE.3.11.C; unit g3-safe-kind-and-ready-to-help; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-879", slug: "safe-places-and-staying-safe",
  i18n: { en: { title: "Safe Places and Staying Safe: Walk Away and Tell", instruction: "Read the box. Safe or unsafe? Circle one for each place." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-879"));
