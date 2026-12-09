/** G2-721 — Tj-ljudet: tj, k och kj (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-358; Swedish only). ljud-sv-2a.js mode 'tj'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-721", slug: "the-tj-sound-tj-k-and-kj", mode: "tj", exerciseType: "digraphs",
  i18n: { en: { title: "The tj Sound: tj, k and kj (Swedish)", instruction: "Say the word for the picture. Write tj, k or kj in the gap. Then ring the word with the tj sound in each word pair." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-721'));
