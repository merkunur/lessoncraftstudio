/** G1-764 — Welcher Baum ist das? Blätter und Früchte (Batch SU-1, German Sachunterricht Klasse 1, Daily Teaching System, 2026-12-08; lesson de-su-1-010; German only). su-de-1.js mode 'laub'. */
'use strict';
const { makeSuDe1Type } = require('../_shared/su-de-1.js');
module.exports = makeSuDe1Type({
  id: "G1-764", slug: "which-tree-is-it-leaves-and-fruits", mode: "laub", exerciseType: "plants",
  i18n: { en: { title: "Which Tree Is It? Leaves and Fruits (German)", instruction: "Which fruit goes with which leaf? Draw a line. Then draw a leaf you found." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-015 (noso-sv-1.js mode 'arter'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "arter");
