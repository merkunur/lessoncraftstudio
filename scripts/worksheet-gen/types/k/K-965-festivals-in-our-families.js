/** K-965 — Feste bei uns und in anderen Familien (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-6; German only). su-de-k.js mode 'feste'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-965", slug: "festivals-in-our-families", mode: "feste", exerciseType: "science-match",
  i18n: { en: { title: "Festivals in Our Families (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-965'));
