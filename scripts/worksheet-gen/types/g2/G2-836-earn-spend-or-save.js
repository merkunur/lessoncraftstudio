/** G2-836 — Earn, Spend or Save (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.6.B; unit g2-producers-consumers-money; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-836", slug: "earn-spend-or-save",
  i18n: { en: { title: "Earn, Spend or Save", instruction: "Read the box. Circle earning, spending or saving." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-836"));
