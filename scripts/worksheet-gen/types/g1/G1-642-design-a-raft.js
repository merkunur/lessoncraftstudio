/** G1-642 — Design a Raft (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-058). dk-g1.js mode 'g1-raft-design'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-642', slug: 'design-a-raft', mode: 'g1-raft-design', exerciseType: 'sink-or-float',
  difficulty: {"1":{"outline":true},"2":{"labels":2},"3":{"labels":3,"why":true}},
  i18n: { en: { title: "Design a Raft", instruction: "Check the materials you used. Draw your raft and label two parts that keep the pennies dry." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-642'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-642'));
