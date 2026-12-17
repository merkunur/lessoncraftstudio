/** G1-846 — How Families Meet Their Needs (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.6.A, SS.1.6.B; unit g1-families-long-ago-and-today; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "G1-846", slug: "how-families-meet-their-needs",
  i18n: { en: { title: "How Families Meet Their Needs", instruction: "Read the box. Circle the need each family meets." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-846"));
