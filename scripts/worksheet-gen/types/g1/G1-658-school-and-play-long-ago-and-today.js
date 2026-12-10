/** G1-658 — School and Play Long Ago and Today (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-025). dk-social-1.js mode 's1-thennow'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
// German page (Batch SU-1, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-1-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeS1Type({
  id: 'G1-658', slug: 'school-and-play-long-ago-and-today', mode: 's1-thennow', exerciseType: 'family',
  difficulty: {"1":{"pics":4},"2":{"pics":4,"sentences":3},"3":{"pics":4,"sentences":3,"frame":true}},
  i18n: { en: { title: "School and Play Long Ago and Today", instruction: "Circle long ago or today for each picture and for each thing a child said." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-658'));
// NOSO-1 (2026-12-09): a Swedish build prints this page with its texts in Swedish (data/noso/noso-sv-1-swedish.js) for lesson sv-so-1-029; every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').swedify(module.exports);
