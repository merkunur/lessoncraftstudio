/** G1-860 — Strategies for Facts to 20 (English Texas batch TX3, Daily Teaching System, 2026-12-15; 1.3.E; unit g1-doubles-three-addends-number-walls; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-860", slug: "strategies-for-facts-to-20",
  i18n: { en: { title: "Strategies for Facts to 20", instruction: "Solve each fact and name the strategy the picture shows." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-860"));
