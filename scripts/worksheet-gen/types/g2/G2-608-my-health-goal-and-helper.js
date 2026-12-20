/** G2-608 — My Health Goal and Helper (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; health en-2-019). dk-g2-health.js mode 'g2-goal'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2-health.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-608', slug: 'my-health-goal-and-helper', mode: 'g2-goal', exerciseType: 'healthy-habits',
  difficulty: {"1":{"circle":true},"2":{"steps":2},"3":{"steps":3,"reason":true}},
  i18n: { en: { title: "My Health Goal and Helper", instruction: "Write your goal and two steps. Draw your helper. Color a sun each day you keep your goal." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-608'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-608'));
