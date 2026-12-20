/** K-888 — Our Pretend Bakery (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.VII.B.2, PK4.VIII.C.1; unit p-theme-cooking-baking; American English only). curr-en-tx6.js, mode bakery, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx6Type({
  id: "K-888", slug: "our-pretend-bakery", mode: "bakery", exerciseType: "money",
  i18n: { en: { title: "Our Pretend Bakery", instruction: "Play bakery! Circle your role. Pay one coin for each dot. Circle the need." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-888"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-888'));
