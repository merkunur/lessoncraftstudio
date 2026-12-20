/** G2-615 — Laws in Our Community (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-039). dk-social-2.js mode 's2-laws'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS2Type({
  id: 'G2-615', slug: 'laws-in-our-community', mode: 's2-laws', exerciseType: 'science-match',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "Laws in Our Community", instruction: "Read each law. Write the letter of the problem the law stops. Use each letter one time." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-615'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-615'));
