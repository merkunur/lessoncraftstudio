/** G1-877 — Food Chains (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.12.C; unit g1-animal-bodies-homes-families; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-877", slug: "food-chains",
  i18n: { en: { title: "Food Chains", instruction: "Choose what each animal eats in the food chain." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-877"));
