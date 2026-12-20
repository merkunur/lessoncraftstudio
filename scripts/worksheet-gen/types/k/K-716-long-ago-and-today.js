/** K-716 — Long Ago and Today (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-007). dk-social-k.js mode 'sk-then-now'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeSkType({
  id: 'K-716', slug: 'long-ago-and-today', mode: 'sk-then-now', exerciseType: 'family',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"draw":true}},
  i18n: { en: { title: "Long Ago and Today", instruction: "Draw a line from each thing from long ago to the thing we use today that does the same job." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-716'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-so-k-008; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-716'));
