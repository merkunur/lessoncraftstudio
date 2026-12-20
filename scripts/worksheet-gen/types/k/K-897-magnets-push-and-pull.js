/** K-897 — Magnets Push and Pull (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.K.7; unit k-pushes-and-pulls; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "K-897", slug: "magnets-push-and-pull", exerciseType: "science-sort",
  i18n: { en: { title: "Magnets Push and Pull", instruction: "Will the magnet pull it? Circle yes or no." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-897"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-897'));
