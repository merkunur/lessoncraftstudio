/** G2-706 — Ordpar: glas eller glass? (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-340; Swedish only). ljud-sv-2a.js mode 'ordpar'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-706", slug: "word-pairs-glas-or-glass", mode: "ordpar", exerciseType: "spelling-rules",
  i18n: { en: { title: "Word Pairs: glas or glass? (Swedish)", instruction: "Read the sentence with both words. Ring the word that fits. Then read the sentence aloud." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-706'));
