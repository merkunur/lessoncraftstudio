/** G2-814 — Weapons: Don’t Touch, Leave, Tell (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.11.B, HE.2.11.C; unit g2-safe-choices-caring-friends; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-814", slug: "weapons-dont-touch-leave-tell",
  i18n: { en: { title: "Weapons: Don’t Touch, Leave, Tell", instruction: "Read the box. Number the steps. Then sort the choices." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-814"));
