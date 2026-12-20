/** G2-597 — Changes We Cannot Undo (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-077). dk-g2.js mode 'g2-can-go-back'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-597', slug: 'changes-we-cannot-undo', mode: 'g2-can-go-back', exerciseType: 'science-sort',
  difficulty: {"1":{"pairs":4},"2":{"pairs":6},"3":{"pairs":6,"frame":true}},
  i18n: { en: { title: "Changes We Cannot Undo", instruction: "Look at each change. Circle “can change back” or “cannot change back.”" } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-597'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-597'));
