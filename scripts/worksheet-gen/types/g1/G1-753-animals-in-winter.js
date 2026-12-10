/** G1-753 — Tiere im Winter (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-012; German only). su-de-1.js mode 'winter'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-753", slug: "animals-in-winter", mode: "winter", exerciseType: "science-sort",
  i18n: { en: { title: "Animals in Winter (German)", instruction: "How does the animal spend the winter? Check. Then check the answer to the question." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-017 (noso-sv-1.js mode 'vinter'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "vinter");
