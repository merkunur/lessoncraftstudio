/** G1-876 — Living and Nonliving in a Terrarium (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.1.12.A, SCI.1.12.B; unit g1-animal-bodies-homes-families; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-876", slug: "living-and-nonliving-in-a-terrarium",
  i18n: { en: { title: "Living and Nonliving in a Terrarium", instruction: "Circle living or nonliving for each card." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-876"));
