/** G3-583 — Friction Slows It Down (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-091). dk-g3.js mode 'g3-friction'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-583', slug: 'friction-slows-it-down', mode: 'g3-friction', exerciseType: 'science-sort',
  difficulty: {"1":{"surfaces":2,"trials":1},"2":{"surfaces":3,"trials":3,"frame":"farthest"},"3":{"surfaces":3,"trials":3,"graph":true,"frame":"friction"}},
  i18n: { en: { title: "Friction Slows It Down", instruction: "Roll the car onto three surfaces three times each. Find the middle distance. Finish the sentence." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-583'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-583'));
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-no-3-063; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "friktion");
