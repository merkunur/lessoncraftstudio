/** K-724 — Hot Places, Cold Places (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-018). dk-social-k.js mode 'sk-places'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeSkType({
  id: 'K-724', slug: 'hot-places-cold-places', mode: 'sk-places', exerciseType: 'science-sort',
  difficulty: {"1":{"items":4},"2":{"items":6},"3":{"items":6,"draw":true}},
  i18n: { en: { title: "Hot Places, Cold Places", instruction: "Draw a line from each thing to the place where people would use it." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-724'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-724'));
