/** G1-756 — Meine Zeitleiste: vom Baby bis heute (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-024; German only). su-de-1.js mode 'leben'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-756", slug: "my-timeline-from-baby-to-today", mode: "leben", exerciseType: "science-sequence",
  i18n: { en: { title: "My Timeline: From Baby to Today (German)", instruction: "What comes first? Write 1 to 5 in the boxes. Check the picture that fits you today." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-so-1-030 (noso-sv-1.js mode 'tidslinje'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "tidslinje");
