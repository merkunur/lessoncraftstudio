/** G3-605 — What Sways My Choices? (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; health en-3-029). dk-g3-health.js mode 'g3-influences'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3-health.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-605', slug: 'what-sways-my-choices', mode: 'g3-influences', exerciseType: 'healthy-habits',
  difficulty: {"1":{"scenes":3},"2":{"scenes":6},"3":{"scenes":6,"own":true}},
  i18n: { en: { title: "What Sways My Choices?", instruction: "Read each scene. Circle the influence and which way it pushes. Write what you could do." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-605'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-605'));
