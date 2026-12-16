/** G1-833 — Find the Added Sugar (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.6.D; unit g1-healthy-habits-food; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-833", slug: "find-the-added-sugar",
  i18n: { en: { title: "Find the Added Sugar", instruction: "Read the box. Circle added sugar or no added sugar for each food." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-833"));
