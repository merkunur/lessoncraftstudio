/** G3-724 — Sicher mit Strom umgehen (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-019; German only). su-de-3.js mode 'gefahr'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-724", slug: "staying-safe-with-electricity", mode: "gefahr", exerciseType: "science-match",
  i18n: { en: { title: "Staying Safe with Electricity (German)", instruction: "Find the four dangers in the picture and circle them. Match each danger to its rule, and check whether the sentence is true." } },
});
// NOSO-3 (2026-12-21): a Swedish build prints the Swedish NO/SO page of lesson sv-no-3-072; every other build is unchanged.
module.exports = require('../_shared/noso-sv-3.js').withSwedish3(module.exports, "elsakert");
