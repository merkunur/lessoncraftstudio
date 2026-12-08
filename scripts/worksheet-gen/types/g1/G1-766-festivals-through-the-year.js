/** G1-766 — Feste im Jahreslauf (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-023; German only). su-de-1.js mode 'feste'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-766", slug: "festivals-through-the-year", mode: "feste", exerciseType: "calendar",
  i18n: { en: { title: "Festivals Through the Year (German)", instruction: "Which festival comes first in the school year? Write 1 to 5 in the boxes. Then draw a festival your family celebrates." } },
});
