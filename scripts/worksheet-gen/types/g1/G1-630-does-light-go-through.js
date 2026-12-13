/** G1-630 — Does Light Go Through? (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-037). dk-g1.js mode 'g1-light-test'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch SU-2, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-2-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG1Type({
  id: 'G1-630', slug: 'does-light-go-through', mode: 'g1-light-test', exerciseType: 'science-sort',
  difficulty: {"1":{"n":4},"2":{"n":6},"3":{"n":6,"write":true}},
  i18n: { en: { title: "Does Light Go Through?", instruction: "Shine the flashlight at each thing. Color the box that shows what the light did." } },
}), 'su-de-2-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-630'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-no-2-046; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
