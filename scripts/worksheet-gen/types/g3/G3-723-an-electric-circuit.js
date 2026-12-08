/** G3-723 — Ein Stromkreis: Leiter und Nichtleiter (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-018; German only). su-de-3.js mode 'strom'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-723", slug: "an-electric-circuit", mode: "strom", exerciseType: "science-sort",
  i18n: { en: { title: "An Electric Circuit: Conductors and Insulators (German)", instruction: "Check whether the bulb lights up. Then match each circuit symbol to its name." } },
});
