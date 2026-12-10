/** G3-710 — Feste und Bräuche verschiedener Kulturen (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-003; German only). su-de-3.js mode 'feste'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-710", slug: "festivals-and-customs", mode: "feste", exerciseType: "science-match",
  i18n: { en: { title: "Festivals and Customs of Different Cultures (German)", instruction: "Which festival does each custom belong to? Draw a line. Then check which religion each festival belongs to." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-so-1-019 (noso-sv-1.js mode 'fest'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "fest");
