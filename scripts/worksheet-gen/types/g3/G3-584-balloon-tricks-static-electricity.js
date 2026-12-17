/** G3-584 — Balloon Tricks: Static Electricity (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-092). dk-g3.js mode 'g3-static'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-584', slug: 'balloon-tricks-static-electricity', mode: 'g3-static', exerciseType: 'science-sort',
  difficulty: {"1":{"tests":3},"2":{"tests":4,"predict":true,"question":true},"3":{"tests":4,"predict":true,"frame":true}},
  i18n: { en: { title: "Balloon Tricks: Static Electricity", instruction: "Circle your prediction for each test. Then do the test and circle what happened." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-584'));
