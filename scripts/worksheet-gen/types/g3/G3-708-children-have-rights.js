/** G3-708 — Kinder haben Rechte (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-001; German only). su-de-3.js mode 'rechte'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-708", slug: "children-have-rights", mode: "rechte", exerciseType: "science-match",
  i18n: { en: { title: "Children Have Rights (German)", instruction: "Which children's right fits the example? Draw a line. Then check: is it a right for all children or a wish?" } },
});
