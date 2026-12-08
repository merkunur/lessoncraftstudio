/** G1-761 — Pflegeplan für ein Haustier (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-031; German only). su-de-1.js mode 'pflege'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-761", slug: "pet-care-plan", mode: "pflege", exerciseType: "science-sort",
  i18n: { en: { title: "Pet Care Plan (German)", instruction: "How often do you need to do it? Check. Check off in the weekly plan what you have done." } },
});
