/** G2-885 — Reduce, Reuse, Recycle, and Replant (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.2.11.B, SS.2.5.C; unit g2-properties-of-materials; g2-maps-and-our-world (level 3); American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "G2-885", slug: "reduce-reuse-recycle-and-replant", exerciseType: "recycling",
  i18n: { en: { title: "Reduce, Reuse, Recycle, and Replant", instruction: "Circle reduce, reuse, or recycle for each action." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-885"));
