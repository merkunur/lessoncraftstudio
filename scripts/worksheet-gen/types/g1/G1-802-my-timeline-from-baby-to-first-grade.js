/** G1-802 — My Timeline: From Baby to First Grade (English C3 batch T4, Daily Teaching System, 2026-12-15; line 9 D2.His.1.K-2; unit g1-families-long-ago-and-today; American English only). curr-en-t4.js mode 'timeline'. */
'use strict';
const { makeCurrEnT4Type } = require('../_shared/curr-en-t4.js');
module.exports = makeCurrEnT4Type({
  id: "G1-802", slug: "my-timeline-from-baby-to-first-grade", mode: "timeline", exerciseType: "family",
  i18n: { en: { title: "My Timeline: From Baby to First Grade", instruction: "Write 1 to 5 to put the pictures in time order. Circle which came first. Draw something you can do now." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-802'));
