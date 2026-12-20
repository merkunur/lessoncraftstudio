/** K-710 — My Space Bubble: Ask First (Batch K2, Daily Teaching System Stage D-5, 2026-11-23; health en-K unit 0 lesson 4 (NHES.4.2.4)). dk-k2.js mode 'k2-space'. English only. */
'use strict';
const { makeK2Type } = require('../_shared/dk-k2.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeK2Type({
  id: 'K-710', slug: 'my-space-bubble-ask-first', mode: 'k2-space', exerciseType: 'feelings',
  difficulty: {"1":{},"2":{"stop":true},"3":{"stop":true,"notStop":true}},
  i18n: { en: { title: "My Space Bubble: Ask First", instruction: "Circle the hello your friend picks. When your friend says “Stop, please,” circle what you do." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-710'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-710'));
