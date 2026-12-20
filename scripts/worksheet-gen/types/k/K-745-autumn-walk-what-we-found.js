/** K-745 — Höstpromenad: det här hittade vi (Batch NOSO-1, Swedish NO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-no-k-001; Swedish only). noso-sv-1.js mode 'samlar'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-A, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "K-745", slug: "autumn-walk-what-we-found", mode: "samlar", exerciseType: "science-sort", gradeBand: "K",
  i18n: { en: { title: "Autumn Walk: What We Found (Swedish)", instruction: "Check what you find. Then check: is it a leaf, or a seed or a cone?" } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-745'));
