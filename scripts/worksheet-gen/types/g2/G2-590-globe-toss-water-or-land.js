/** G2-590 — Globe Toss: Water or Land? (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-068). dk-g2.js mode 'g2-globe-toss'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-590', slug: 'globe-toss-water-or-land', mode: 'g2-globe-toss', exerciseType: 'earth-and-space',
  difficulty: {"1":{"catches":10},"2":{"catches":30,"graph":true},"3":{"catches":30,"graph":true,"frame":true}},
  i18n: { en: { title: "Globe Toss: Water or Land?", instruction: "Make a tally mark for each catch. Write the totals and color the graph. Then finish the sentence." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-590'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-590'));
