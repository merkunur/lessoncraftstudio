/** G1-627 — Sound Makes Things Move (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-034). dk-g1.js mode 'g1-sound-moves'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-627', slug: 'sound-makes-things-move', mode: 'g1-sound-moves', exerciseType: 'science-sort',
  difficulty: {"1":{"tests":2},"2":{"tests":3},"3":{"tests":3,"frame":true}},
  i18n: { en: { title: "Sound Makes Things Move", instruction: "Draw each test before the sound and with the sound. Then circle what happened." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-627'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-627'));
