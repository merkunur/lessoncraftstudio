/** G1-763 — Erntekalender: Wann wird es geerntet? (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-011; German only). su-de-1.js mode 'ernte'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-763", slug: "harvest-calendar-when-is-it-picked", mode: "ernte", exerciseType: "seasons",
  i18n: { en: { title: "Harvest Calendar: When Is It Picked? (German)", instruction: "In which season is it picked here? Check. Then draw your favorite fruit." } },
});
