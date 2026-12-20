/** K-887 — Like Me, Different From Me (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.VII.A.1; unit p-theme-all-about-me; American English only). curr-en-tx6.js, mode likeme, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx6Type({
  id: "K-887", slug: "like-me-different-from-me", mode: "likeme", exerciseType: "all-about-me",
  i18n: { en: { title: "Like Me, Different From Me", instruction: "Circle the same or different. Draw you and a friend." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-887"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-887'));
