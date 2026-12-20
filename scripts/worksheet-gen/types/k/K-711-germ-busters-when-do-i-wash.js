/** K-711 — Germ Busters: When Do I Wash? (Batch K2, Daily Teaching System Stage D-5, 2026-11-23; health en-K unit 1 lesson 1 (NHES.7.2.2)). dk-k2.js mode 'k2-germs'. English only. */
'use strict';
const { makeK2Type } = require('../_shared/dk-k2.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeK2Type({
  id: 'K-711', slug: 'germ-busters-when-do-i-wash', mode: 'k2-germs', exerciseType: 'healthy-habits',
  difficulty: {"1":{},"2":{"circle":true,"check":true},"3":{"circle":true,"check":true,"draw":true}},
  i18n: { en: { title: "Germ Busters: When Do I Wash?", instruction: "Circle the times you wash your hands. Color a cake each time you sing. Color each germ buster you did by yourself." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-711'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-711'));
