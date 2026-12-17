/** G3-919 — Solids, Liquids, Gases, and Changes (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.6.B, SCI.3.6.C; unit g3-matter-and-energy; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G3-919", slug: "solids-liquids-gases-and-changes",
  i18n: { en: { title: "Solids, Liquids, Gases, and Changes", instruction: "Sort solids, liquids and gases." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-919"));
