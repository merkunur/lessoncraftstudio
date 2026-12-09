/** G1-664 — Why We Have the Fourth of July (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-032). dk-social-1.js mode 's1-july4'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
module.exports = makeS1Type({
  id: 'G1-664', slug: 'why-we-have-the-fourth-of-july', mode: 's1-july4', exerciseType: 'reading-comprehension',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "Why We Have the Fourth of July", instruction: "On July 4, 1776, the 13 colonies declared independence from Great Britain. Circle each real reason they gave." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-664'));
