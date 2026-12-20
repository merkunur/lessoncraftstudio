/** G3-581 — Balanced and Unbalanced Forces (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-089). dk-g3.js mode 'g3-forces'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-581', slug: 'balanced-and-unbalanced-forces', mode: 'g3-forces', exerciseType: 'science-sort',
  difficulty: {"1":{"n":3,"arrows":true},"2":{"n":6},"3":{"n":6,"frame":true}},
  i18n: { en: { title: "Balanced and Unbalanced Forces", instruction: "Draw the force arrows on each picture. Then circle “balanced” or “unbalanced” and “stays still” or “starts to move.”" } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-581'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-581'));
