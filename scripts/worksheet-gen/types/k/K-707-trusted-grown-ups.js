/** K-707 — Trusted Grown-Ups (Batch K, Daily Teaching System Stage D-5, 2026-11-23; health en-K-006). dk-kinder.js mode 'trusted'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeDkKinderType({
  id: 'K-707', slug: 'trusted-grown-ups', mode: 'trusted', exerciseType: 'healthy-habits',
  difficulty: {"1":{"grown":3,"kids":3},"2":{"grown":4,"kids":4,"draw":"adult"},"3":{"grown":4,"kids":4,"draw":"adult+place"}},
  i18n: { en: { title: "Trusted Grown-Ups", instruction: "Circle each grown-up who could help you if you need help. Read the line at the bottom together. Then draw your own trusted grown-up." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-707'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-707'));
