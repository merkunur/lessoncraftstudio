/** K-749 — Vi bygger torn och broar (Batch NOSO-1, Swedish NO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-no-k-011; Swedish only). noso-sv-1.js mode 'bygge'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-A, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "K-749", slug: "we-build-towers-and-bridges", mode: "bygge", exerciseType: "science-sequence", gradeBand: "K",
  i18n: { en: { title: "We Build Towers and Bridges (Swedish)", instruction: "Draw the tower and the bridge. Check one box for each block in the tower." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-749'));
