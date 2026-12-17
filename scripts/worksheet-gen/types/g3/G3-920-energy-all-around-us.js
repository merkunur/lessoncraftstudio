/** G3-920 — Energy All Around Us (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.8.A; unit g3-matter-and-energy; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "G3-920", slug: "energy-all-around-us",
  i18n: { en: { title: "Energy All Around Us", instruction: "Sort light, sound, thermal and mechanical energy." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-920"));
