/** G1-640 — Like Parents, Not Exactly (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-054). dk-g1.js mode 'g1-parent-young'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-640', slug: 'like-parents-not-exactly', mode: 'g1-parent-young', exerciseType: 'animal-life-cycles',
  difficulty: {"1":{"pairs":1},"2":{"pairs":3},"3":{"pairs":2,"frame":true}},
  i18n: { en: { title: "Like Parents, Not Exactly", instruction: "Look at each parent and its baby. Circle each clue that is the same for both. Cross out each clue that is different." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-640'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-640'));
