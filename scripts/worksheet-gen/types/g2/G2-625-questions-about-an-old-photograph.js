/** G2-625 — Questions About an Old Photograph (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-052). dk-social-2.js mode 's2-photo'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
// German page (Batch DE-SU-C, 2026-12-17): made from the English build; every other build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS2Type({
  id: 'G2-625', slug: 'questions-about-an-old-photograph', mode: 's2-photo', exerciseType: 'family',
  difficulty: {"1":{"find":true},"2":{},"3":{"three":true}},
  i18n: { en: { title: "Questions About an Old Photograph", instruction: "Look closely at the old photograph. Write two things you see, what you think, and two questions you wonder about." } },
}), 'en');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-625'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-so-2-049; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-625'));
