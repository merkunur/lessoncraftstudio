/** G3-908 — Savings Plans and Money Decisions (English Texas batch TX3, Daily Teaching System, 2026-12-15; 3.9.E, 3.9.F; unit g3-money-choices-and-work; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-908", slug: "savings-plans-and-money-decisions",
  i18n: { en: { title: "Savings Plans and Money Decisions", instruction: "Solve savings plan problems." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-908"));
