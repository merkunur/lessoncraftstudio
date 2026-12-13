/** G3-585 — What Do Magnets Pull? (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-093). dk-g3.js mode 'g3-magnets'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
// German page (Batch SU-2, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-2-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG3Type({
  id: 'G3-585', slug: 'what-do-magnets-pull', mode: 'g3-magnets', exerciseType: 'science-sort',
  difficulty: {"1":{"n":6},"2":{"n":12,"sort":true},"3":{"n":12,"frame":true}},
  i18n: { en: { title: "What Do Magnets Pull?", instruction: "Predict and test each object. Then sort the objects into “pulled” and “not pulled.”" } },
}), 'su-de-2-german.js');

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('G3-585'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-585'));
// NOSO-2 (2026-12-10): the English page has a US penny, so a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-049 (noso-sv-2.js mode 'drar'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "drar");
