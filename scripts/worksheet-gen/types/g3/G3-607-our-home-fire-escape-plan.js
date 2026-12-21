/** G3-607 — Our Home Fire Escape Plan (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; health en-3-031). dk-g3-health.js mode 'g3-escape-plan'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3-health.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-607', slug: 'our-home-fire-escape-plan', mode: 'g3-escape-plan', exerciseType: 'healthy-habits',
  difficulty: {"1":{"room":true},"2":{},"3":{"who":true}},
  i18n: { en: { title: "Our Home Fire Escape Plan", instruction: "Draw your home with two ways out of every room, the smoke alarms and the meeting place." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-607'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-607'));
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-070; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "utrymning");
