/** G3-629 — Deciding Together (Batch S3, Daily Teaching System Stage D-5, 2026-11-25; teacher-led D2.Civ.9.3-5 (Deciding together)). dk-social-3.js mode 's3-deliberate'. English only. */
'use strict';
const { makeS3Type } = require('../_shared/dk-social-3.js');
// German page (Batch SU-3, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-3-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeS3Type({
  id: 'G3-629', slug: 'deciding-together', mode: 's3-deliberate', exerciseType: 'feelings',
  difficulty: {"1":{},"2":{},"3":{}},
  i18n: { en: { title: "Deciding Together", instruction: "Write our question and our three choices, with a reason for and against each. Write the question you asked another group, the choice the class reached and why you can accept it." } },
}), 'su-de-3-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G3-629'));
