/** G1-651 — Say No, Go Away, Tell (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; health en-1 teacher-led (unit 0 lesson 4)). dk-g1-health.js mode 'g1-say-no'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1-health.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG1Type({
  id: 'G1-651', slug: 'say-no-go-away-tell', mode: 'g1-say-no', exerciseType: 'healthy-habits',
  difficulty: {"1":{"trace":true},"2":{"places":true},"3":{"places":true,"frame":true}},
  i18n: { en: { title: "Say No, Go Away, Tell", instruction: "Write 1, 2, 3 under the steps. Then write who you can tell at school, at recess, and at home." } },
}));

// (Sachunterricht, 2026-12-08) the German check cards of this type for the Sachunterricht units; every other language keeps
// its own build (scripts/worksheet-gen/types/_shared/de-checks.js sharedHooks)
Object.assign(module.exports, require('../_shared/de-checks.js').sharedHooks('G1-651'));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-651'));
