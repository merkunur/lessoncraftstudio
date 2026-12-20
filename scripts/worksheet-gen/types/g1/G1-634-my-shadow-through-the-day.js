/** G1-634 — My Shadow Through the Day (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-043). dk-g1.js mode 'g1-shadow-day'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch SU-2, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-2-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG1Type({
  id: 'G1-634', slug: 'my-shadow-through-the-day', mode: 'g1-shadow-day', exerciseType: 'earth-and-space',
  difficulty: {"1":{"sun":true},"2":{},"3":{"frame":true}},
  i18n: { en: { title: "My Shadow Through the Day", instruction: "Draw the Sun and the stick’s shadow at each time. Circle when the shadow was shortest." } },
}), 'su-de-2-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-634'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-634'));
