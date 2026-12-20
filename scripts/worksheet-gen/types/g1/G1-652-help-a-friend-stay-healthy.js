/** G1-652 — Help a Friend Stay Healthy (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; health en-1 teacher-led (unit 1 lesson 4)). dk-g1-health.js mode 'g1-help-friend'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1-health.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-652', slug: 'help-a-friend-stay-healthy', mode: 'g1-help-friend', exerciseType: 'healthy-habits',
  difficulty: {"1":{"trace":true},"2":{"scenes":3},"3":{"scenes":3,"frame":true}},
  i18n: { en: { title: "Help a Friend Stay Healthy", instruction: "Circle the reminder a friend would listen to. Then draw one way you helped a friend." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-652'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-652'));
