/** G3-628 — Causes and Effects in a Town's History (Batch S3, Daily Teaching System Stage D-5, 2026-11-25; social en-3-074 (change of G3-501)). dk-social-3.js mode 's3-causes'. English only. */
'use strict';
const { makeS3Type } = require('../_shared/dk-social-3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS3Type({
  id: 'G3-628', slug: 'causes-and-effects-in-a-towns-history', mode: 's3-causes', exerciseType: 'reading-comprehension',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"own":true}},
  i18n: { en: { title: "Causes and Effects in a Town's History", instruction: "Read the story. Draw a line from each cause to its effect. Use each effect one time." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-628'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-628'));
