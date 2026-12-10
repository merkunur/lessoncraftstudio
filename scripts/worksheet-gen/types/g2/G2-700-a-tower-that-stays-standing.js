/** G2-700 — Ein Turm, der stehen bleibt (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-034; German only). su-de-2.js mode 'turm'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-700", slug: "a-tower-that-stays-standing", mode: "turm", exerciseType: "science-match",
  i18n: { en: { title: "A Tower That Stays Standing (German)", instruction: "Which tower is more likely to stay standing, and what helped it? Check. Then build a tower, do the shake test and fill in the record." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-030 (noso-sv-1.js mode 'torn'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "torn");
