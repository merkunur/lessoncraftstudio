/** G2-687 — Berufe in unserem Ort (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-016; German only). su-de-2.js mode 'berufe'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-687", slug: "jobs-in-our-town", mode: "berufe", exerciseType: "science-sort",
  i18n: { en: { title: "Jobs in Our Town (German)", instruction: "Where does the person work: in a trade, in farming or in a service? Check. Then check what a service is." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-so-1-033 (noso-sv-1.js mode 'yrken'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "yrken");
