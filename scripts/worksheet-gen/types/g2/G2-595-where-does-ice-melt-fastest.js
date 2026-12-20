/** G2-595 — Where Does Ice Melt Fastest? (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-075). dk-g2.js mode 'g2-ice-race'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch SU-3, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-3-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG2Type({
  id: 'G2-595', slug: 'where-does-ice-melt-fastest', mode: 'g2-ice-race', exerciseType: 'science-sort',
  difficulty: {"1":{"places":2},"2":{"places":4},"3":{"places":4,"frame":true}},
  i18n: { en: { title: "Where Does Ice Melt Fastest?", instruction: "Every 10 minutes, color the ice that is left. Then circle where it melted fastest and slowest." } },
}), 'su-de-3-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-595'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-no-1-024; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-595'));
