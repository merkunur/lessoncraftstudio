/** G3-895 — Supply, Demand and Scarcity (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.6.A, SS.3.6.B; unit g3-money-choices-and-work; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-895", slug: "supply-demand-and-scarcity",
  i18n: { en: { title: "Supply, Demand and Scarcity", instruction: "Read the box. Circle scarcity or enough for everyone." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-895"));
