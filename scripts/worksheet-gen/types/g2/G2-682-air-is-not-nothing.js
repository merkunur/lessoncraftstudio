/** G2-682 — Luft ist nicht nichts (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-009; German only). su-de-2.js mode 'luft'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-682", slug: "air-is-not-nothing", mode: "luft", exerciseType: "science-sort",
  i18n: { en: { title: "Air Is Not Nothing (German)", instruction: "Do both experiments. First check what you predict, then what you observe. Then check whether each sentence is true." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-040 (noso-sv-2.js mode 'luft'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "luft");
