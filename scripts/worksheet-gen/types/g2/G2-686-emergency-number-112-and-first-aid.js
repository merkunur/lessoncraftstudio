/** G2-686 — Notruf 112 und erste Hilfe (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-015; German only). su-de-2.js mode 'notruf'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-686", slug: "emergency-number-112-and-first-aid", mode: "notruf", exerciseType: "science-match",
  i18n: { en: { title: "Emergency Number 112 and First Aid (German)", instruction: "What goes with the W questions of an emergency call? Draw a line. Then check which number you call." } },
});
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-so-3-069; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "larm112");
