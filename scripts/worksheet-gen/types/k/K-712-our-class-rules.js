/** K-712 — Our Class Rules (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-001). dk-social-k.js mode 'sk-rules'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeSkType({
  id: 'K-712', slug: 'our-class-rules', mode: 'sk-rules', exerciseType: 'feelings',
  difficulty: {"1":{"pairs":2},"2":{"pairs":4},"3":{"pairs":4,"draw":true}},
  i18n: { en: { title: "Our Class Rules", instruction: "Look at the two pictures in each row. Circle the picture that follows a class rule. Cross out the one that does not." } },
}));

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('K-712'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-712'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-so-k-004; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
