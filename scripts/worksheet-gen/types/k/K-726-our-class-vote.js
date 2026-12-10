/** K-726 — Our Class Vote (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social teacher-led D2.Civ.11.K-2). dk-social-k.js mode 'sk-vote'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeSkType({
  id: 'K-726', slug: 'our-class-vote', mode: 'sk-vote', exerciseType: 'graphing-data',
  difficulty: {"1":{"books":2},"2":{"books":3,"mine":true},"3":{"books":3,"mine":true,"write":true,"newq":true}},
  i18n: { en: { title: "Our Class Vote", instruction: "Vote for one book: circle it. Count the votes with your teacher and color one box for each vote. Did your book win?" } },
}));

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('K-726'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-726'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-so-k-006; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
