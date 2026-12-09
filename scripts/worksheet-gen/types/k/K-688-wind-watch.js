/** K-688 — Wind Watch (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-006). dk-kinder.js mode 'wind'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch SU-2, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-2-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeDkKinderType({
  id: 'K-688', slug: 'wind-watch', mode: 'wind', exerciseType: 'weather-symbols',
  difficulty: {"1":{"days":3},"2":{"days":5,"draw":true},"3":{"days":5,"draw":true,"extremes":true}},
  i18n: { en: { title: "Wind Watch", instruction: "Each day, circle the streamer that looks like our streamer. Then draw a flag or a tree in that wind." } },
}), 'su-de-2-german.js');

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('K-688'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-688'));
