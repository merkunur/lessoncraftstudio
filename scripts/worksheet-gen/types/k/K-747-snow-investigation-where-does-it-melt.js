/** K-747 — Undersökning: var smälter snön? (Batch NOSO-1, Swedish NO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-no-k-009; Swedish only). noso-sv-1.js mode 'undersok'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-A, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "K-747", slug: "snow-investigation-where-does-it-melt", mode: "undersok", exerciseType: "science-sequence", gradeBand: "K",
  i18n: { en: { title: "Snow Investigation: Where Does It Melt? (Swedish)", instruction: "Guess and circle. Look again later and circle where the snow melted fastest. Draw the jar before and after." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-747'));
