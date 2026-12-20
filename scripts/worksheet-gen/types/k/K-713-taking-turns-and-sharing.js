/** K-713 — Taking Turns and Sharing (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-002). dk-social-k.js mode 'sk-friends'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeSkType({
  id: 'K-713', slug: 'taking-turns-and-sharing', mode: 'sk-friends', exerciseType: 'feelings',
  difficulty: {"1":{"pictures":4},"2":{"pictures":6},"3":{"pictures":6,"draw":true}},
  i18n: { en: { title: "Taking Turns and Sharing", instruction: "Look at each picture. Circle the friends who take turns, share or help. Cross out the pictures that are not kind." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-713'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-so-k-003; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-713'));
