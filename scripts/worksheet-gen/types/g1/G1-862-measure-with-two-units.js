/** G1-862 — Measure With Two Units (English Texas batch TX3, Daily Teaching System, 2026-12-15; 1.7.C; unit g1-shapes-measuring-graphs; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-862", slug: "measure-with-two-units",
  i18n: { en: { title: "Measure With Two Units", instruction: "Count the units in each row. Which unit did it take more of?" } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-862"));
