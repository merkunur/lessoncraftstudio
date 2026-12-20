/** G3-967 — People, Goods, and Ideas on the Move (English Texas batch TX7b, Daily Teaching System, 2026-12-16; D2.Geo.7.3-5; unit g3-maps-world-and-state; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "G3-967", slug: "people-goods-and-ideas-on-the-move", exerciseType: "maps",
  i18n: { en: { title: "People, Goods, and Ideas on the Move", instruction: "Circle people, goods, or ideas." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-967"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-967'));
