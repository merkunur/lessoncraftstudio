/** K-896 — Scientist Tools: Hand Lens, Balance, Ruler, and Cup (English Texas batch TX7a, Daily Teaching System, 2026-12-16; PK4.VI.A.3; unit p-theme-bugs; American English only). curr-en-tx7a.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx7aType } = require('../_shared/curr-en-tx7a.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7aType({
  id: "K-896", slug: "scientist-tools-hand-lens-balance-ruler-cup", exerciseType: "science-match",
  i18n: { en: { title: "Scientist Tools: Hand Lens, Balance, Ruler, and Cup", instruction: "Listen to each question. Circle the tool that does the job." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-896"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-896'));
