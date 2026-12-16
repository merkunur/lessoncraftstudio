/** G1-837 — Different Ways to Learn: Helpful or Hurtful? (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.5.A; unit g1-feelings-and-friendships; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-837", slug: "different-ways-to-learn-helpful-or-hurtful",
  i18n: { en: { title: "Different Ways to Learn: Helpful or Hurtful?", instruction: "Read the box. Circle helpful or hurtful for each card." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-837"));
