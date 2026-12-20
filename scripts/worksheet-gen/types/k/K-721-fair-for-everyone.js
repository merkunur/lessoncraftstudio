/** K-721 — Fair for Everyone (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-014). dk-social-k.js mode 'sk-fair'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeSkType({
  id: 'K-721', slug: 'fair-for-everyone', mode: 'sk-fair', exerciseType: 'feelings',
  difficulty: {"1":{"pairs":2},"2":{"pairs":3},"3":{"pairs":3,"fix":true}},
  i18n: { en: { title: "Fair for Everyone", instruction: "Look at the two pictures in each row. They show the same moment. Circle the picture that is fair to everyone." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-721'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-721'));
