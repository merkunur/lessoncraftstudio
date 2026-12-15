/** G1-855 — Many Jobs Make One Good (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.9.B; unit g1-goods-services-money; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-855", slug: "many-jobs-make-one-good",
  i18n: { en: { title: "Many Jobs Make One Good", instruction: "Read the box. Check what each worker does." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-855"));
