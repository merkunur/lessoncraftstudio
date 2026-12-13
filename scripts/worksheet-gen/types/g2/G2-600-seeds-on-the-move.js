/** G2-600 — Seeds on the Move (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-081). dk-g2.js mode 'g2-seeds'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch SU-2, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-2-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG2Type({
  id: 'G2-600', slug: 'seeds-on-the-move', mode: 'g2-seeds', exerciseType: 'plants',
  difficulty: {"1":{"seeds":3},"2":{"seeds":6,"sort":true},"3":{"seeds":6,"sort":true,"frame":true}},
  i18n: { en: { title: "Seeds on the Move", instruction: "Draw your fur model and test each seed. Then cut out the seeds and glue each one in its box." } },
}), 'su-de-2-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-600'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-no-2-056; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
