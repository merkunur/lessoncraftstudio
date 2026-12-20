/** K-826 — What a Model Can Show (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.K.2.A; unit k-animals-and-homes; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx3Type({
  id: "K-826", slug: "what-a-model-can-show",
  i18n: { en: { title: "What a Model Can Show", instruction: "Listen to each question about a model. Check the best answer." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-826"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-826'));
