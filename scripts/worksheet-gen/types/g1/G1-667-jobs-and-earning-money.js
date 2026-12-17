/** G1-667 — Jobs and Earning Money (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-035). dk-social-1.js mode 's1-jobs'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
// German page (Batch DE-SU-C, 2026-12-17): made from the English build; every other build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS1Type({
  id: 'G1-667', slug: 'jobs-and-earning-money', mode: 's1-jobs', exerciseType: 'science-match',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "Jobs and Earning Money", instruction: "Draw a line from each sentence to the worker who says it. Then circle what a family can spend its pay on." } },
}), 'en');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-667'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-so-2-053; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
