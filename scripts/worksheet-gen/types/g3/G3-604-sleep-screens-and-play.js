/** G3-604 — Sleep, Screens and Play (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; health en-3-028). dk-g3-health.js mode 'g3-my-day'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3-health.js');
// German page (Batch SU-3, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-3-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG3Type({
  id: 'G3-604', slug: 'sleep-screens-and-play', mode: 'g3-my-day', exerciseType: 'healthy-habits',
  difficulty: {"1":{},"2":{"four":true,"counts":true},"3":{"four":true,"counts":true,"change":true}},
  i18n: { en: { title: "Sleep, Screens and Play", instruction: "Color each half hour of your day from the key. Count your hours of sleep and your minutes of active play." } },
}), 'su-de-3-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-604'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-604'));
