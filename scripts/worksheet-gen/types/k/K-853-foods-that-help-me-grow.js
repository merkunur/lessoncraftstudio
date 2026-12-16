/** K-853 — Foods That Help Me Grow (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.K.6.C; unit k-healthy-and-safe; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx5Type({
  id: "K-853", slug: "foods-that-help-me-grow", exerciseType: "healthy-habits",
  i18n: { en: { title: "Foods That Help Me Grow", instruction: "Listen to each question. Circle the right food." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-853"));
