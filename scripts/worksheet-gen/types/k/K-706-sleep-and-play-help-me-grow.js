/** K-706 — Sleep and Play Help Me Grow (Batch K, Daily Teaching System Stage D-5, 2026-11-23; health en-K-005). dk-kinder.js mode 'sleep-play'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeDkKinderType({
  id: 'K-706', slug: 'sleep-and-play-help-me-grow', mode: 'sleep-play', exerciseType: 'healthy-habits',
  difficulty: {"1":{"bed":3,"play":4},"2":{"bed":3,"play":6},"3":{"bed":3,"play":6,"draw":true}},
  i18n: { en: { title: "Sleep and Play Help Me Grow", instruction: "Cut out the bedtime pictures and glue them in order. Circle the ways to play that move your whole body. Color the heart under your favorite way to move." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-706'));
