/** G3-623 — A Community Problem (Batch S3, Daily Teaching System Stage D-5, 2026-11-25; social en-3-069 (change of G2-562)). dk-social-3.js mode 's3-problem'. English only. */
'use strict';
const { makeS3Type } = require('../_shared/dk-social-3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS3Type({
  id: 'G3-623', slug: 'solving-a-community-problem', mode: 's3-problem', exerciseType: 'sentence-building',
  difficulty: {"1":{"given":true},"2":{},"3":{"carry":true}},
  i18n: { en: { title: "A Community Problem", instruction: "Read about the problem. Write three solutions, with a cost and a benefit for each. Then write a letter to the city council." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-623'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-623'));
