/** G1-765 — Frühblüher erkennen (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-027; German only). su-de-1.js mode 'frueh'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-765", slug: "early-spring-flowers", mode: "frueh", exerciseType: "plants",
  i18n: { en: { title: "Early Spring Flowers (German)", instruction: "What is the flower called? Draw a line. Then write the matching number next to each word." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-031 (noso-sv-1.js mode 'var'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "var");
