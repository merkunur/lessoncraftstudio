/** G2-695 — Unser Schulhof: nutzen und schützen (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-028; German only). su-de-2.js mode 'schulhof'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-695", slug: "our-schoolyard-using-it-and-caring-for-it", mode: "schulhof", exerciseType: "maps",
  i18n: { en: { title: "Our Schoolyard: Using It and Caring for It (German)", instruction: "Look at the plan. Read each question and write the number in the box." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-so-1-034 (noso-sv-1.js mode 'skrap'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "skrap");
