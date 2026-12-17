/** G2-837 — From Natural Resource to Product (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.7.C; unit g2-producers-consumers-money; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "G2-837", slug: "from-natural-resource-to-product",
  i18n: { en: { title: "From Natural Resource to Product", instruction: "Read the box. Circle the product of each natural resource." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-837"));
