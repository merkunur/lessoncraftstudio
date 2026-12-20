/** G2-617 — Services Our Government Provides (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-041). dk-social-2.js mode 's2-services'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS2Type({
  id: 'G2-617', slug: 'services-our-government-provides', mode: 's2-services', exerciseType: 'science-sort',
  difficulty: {"1":{"n":5},"2":{"n":8,"uses":true},"3":{"n":8,"uses":true,"frame":true}},
  i18n: { en: { title: "Services Our Government Provides", instruction: "Circle every service of the government in the town. Then write who two of them help." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-617'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-617'));
