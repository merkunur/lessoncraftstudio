/** G3-609 — Big Feelings: Name It, Calm It (Batch 3, Daily Teaching System Stage D-5, 2026-11-24; health teacher-led (NHES.4.5.1)). dk-g3-health.js mode 'g3-big-feelings'. English only. */
'use strict';
const { makeG3Type } = require('../_shared/dk-g3-health.js');
// German page (Batch SU-3, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-3-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG3Type({
  id: 'G3-609', slug: 'big-feelings-name-it-calm-it', mode: 'g3-big-feelings', exerciseType: 'feelings',
  difficulty: {"1":{"n":3},"2":{"n":2,"imsg":true},"3":{"n":2,"imsg":true,"partner":true}},
  i18n: { en: { title: "Big Feelings: Name It, Calm It", instruction: "Name each feeling, show how big it is and pick a calm-down tool. Then write an I-message." } },
}), 'su-de-3-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-609'));
