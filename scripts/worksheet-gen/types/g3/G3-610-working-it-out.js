/** G3-610 — Working It Out (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; health teacher-led (NHES.4.5.6)). dk-g3-health.js mode 'g3-work-it-out'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3-health.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-610', slug: 'working-it-out', mode: 'g3-work-it-out', exerciseType: 'feelings',
  difficulty: {"1":{},"2":{"order":true,"frames":true},"3":{"order":true,"sort":true,"coach":true}},
  i18n: { en: { title: "Working It Out", instruction: "Glue the steps in order. Circle every fair solution, finish the I-message and draw your solution." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-610'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-so-1-016; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-610'));
