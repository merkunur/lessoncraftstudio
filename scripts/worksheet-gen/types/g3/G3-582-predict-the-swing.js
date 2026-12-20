/** G3-582 — Predict the Swing (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; science en-3-090). dk-g3.js mode 'g3-pendulum'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG3Type({
  id: 'G3-582', slug: 'predict-the-swing', mode: 'g3-pendulum', exerciseType: 'science-sort',
  difficulty: {"1":{"strings":1},"2":{"strings":2,"middle":true,"predict":true},"3":{"strings":3,"middle":true,"graph":true}},
  i18n: { en: { title: "Predict the Swing", instruction: "Count the swings for each string three times and find the middle count. Predict the 6-inch string before you test it." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-582'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-582'));
