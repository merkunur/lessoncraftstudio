/** G1-639 — Design Like an Animal (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-051). dk-g1.js mode 'g1-copy-animal'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
module.exports = makeG1Type({
  id: 'G1-639', slug: 'design-like-an-animal', mode: 'g1-copy-animal', exerciseType: 'science-match',
  difficulty: {"1":{"match":true},"2":{},"3":{"frame":true}},
  i18n: { en: { title: "Design Like an Animal", instruction: "Circle one animal part. Draw an invention for people that copies it, and tell how it helps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-639'));
