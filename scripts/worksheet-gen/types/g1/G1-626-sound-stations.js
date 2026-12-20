/** G1-626 — Sound Stations (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-033). dk-g1.js mode 'g1-sound-stations'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-626', slug: 'sound-stations', mode: 'g1-sound-stations', exerciseType: 'science-sort',
  difficulty: {"1":{"stations":3},"2":{"stations":4,"draw":true},"3":{"stations":4,"draw":true,"frame":true}},
  i18n: { en: { title: "Sound Stations", instruction: "At each station, circle “I felt it shake,” “I saw it shake,” or both. Draw the part that moved." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-626'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-no-2-047; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-626'));
