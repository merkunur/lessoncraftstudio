/** G1-793 — Two Characters, Two Adventures: Compare Them (English C3 batch T2, Daily Teaching System, 2026-12-14; line 30 RL.1.9; unit g1-reading-stories-characters-and-lessons; American English only). curr-en-t2.js mode 'compare:stories'. */
'use strict';
const { makeCurrEnT2Type } = require('../_shared/curr-en-t2.js');
module.exports = makeCurrEnT2Type({
  id: "G1-793", slug: "two-characters-two-adventures", mode: "compare:stories", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Two Characters, Two Adventures: Compare Them", instruction: "Read both stories. Who did it? Check one character, or both." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-793'));
