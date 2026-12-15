/** G3-925 — Energy Flows in a Food Chain (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.12.B; unit g3-surviving-in-a-changing-world; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-925", slug: "energy-flows-in-a-food-chain",
  i18n: { en: { title: "Energy Flows in a Food Chain", instruction: "Put the food chain in order and check where energy comes from." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-925"));
