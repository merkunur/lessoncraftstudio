/** G1-850 — Anthems, Mottoes and Patriotic Customs (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.13.C, SS.1.13.E; unit g1-our-country-symbols-stories; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-850", slug: "anthems-mottoes-and-patriotic-customs",
  i18n: { en: { title: "Anthems, Mottoes and Patriotic Customs", instruction: "Read the box. Circle the United States or Texas." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-850"));
