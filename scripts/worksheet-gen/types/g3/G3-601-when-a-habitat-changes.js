/** G3-601 — When a Habitat Changes (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-112). dk-g3.js mode 'g3-habitat-change'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-601', slug: 'when-a-habitat-changes', mode: 'g3-habitat-change', exerciseType: 'habitats',
  difficulty: {"1":{"solutions":1,"circle":true},"2":{"solutions":2},"3":{"solutions":2,"frame":true}},
  i18n: { en: { title: "When a Habitat Changes", instruction: "Read about the highway. Write how each solution helps and what it costs. Then choose one." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-601'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-601'));
