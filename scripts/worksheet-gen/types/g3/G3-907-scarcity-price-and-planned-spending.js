/** G3-907 — Scarcity, Price, and Planned Spending (English Texas batch TX3, Daily Teaching System, 2026-12-15; 3.9.B, 3.9.C; unit g3-money-choices-and-work; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-907", slug: "scarcity-price-and-planned-spending",
  i18n: { en: { title: "Scarcity, Price, and Planned Spending", instruction: "Choose what happens to the price." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-907"));
