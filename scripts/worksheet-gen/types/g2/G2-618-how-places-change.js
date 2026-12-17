/** G2-618 — How Places Change (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-044). dk-social-2.js mode 's2-change'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
// German page (Batch DE-SU-C, 2026-12-17): made from the English build; every other build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS2Type({
  id: 'G2-618', slug: 'how-places-change', mode: 's2-change', exerciseType: 'maps',
  difficulty: {"1":{"n":2},"2":{"n":3,"because":true},"3":{"n":3,"because":true,"draw":true}},
  i18n: { en: { title: "How Places Change", instruction: "Circle who changed each place: nature or people. Then write why it changed." } },
}), 'en');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-618'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-so-2-047; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
