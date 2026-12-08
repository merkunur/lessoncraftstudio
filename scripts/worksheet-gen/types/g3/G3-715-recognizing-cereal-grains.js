/** G3-715 — Getreidearten erkennen (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-009; German only). su-de-3.js mode 'getreide'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-715", slug: "recognizing-cereal-grains", mode: "getreide", exerciseType: "plants",
  i18n: { en: { title: "Recognizing Cereal Grains (German)", instruction: "Label the cereal plant with the numbers. Then match each ear of grain to its name." } },
});
