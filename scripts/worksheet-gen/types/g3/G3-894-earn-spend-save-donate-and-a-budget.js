/** G3-894 — Earn, Spend, Save, Donate and Make a Budget (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.5.A, SS.3.5.B; unit g3-money-choices-and-work; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-894", slug: "earn-spend-save-donate-and-a-budget",
  i18n: { en: { title: "Earn, Spend, Save, Donate and Make a Budget", instruction: "Read the box. Circle earning, spending, saving or donating." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-894"));
