/** G2-720 — Sj-ljudet: sj, sk, skj och stj (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-357; Swedish only). ljud-sv-2a.js mode 'sj'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-720", slug: "the-sj-sound-sj-sk-skj-stj", mode: "sj", exerciseType: "digraphs",
  i18n: { en: { title: "The sj Sound: sj, sk, skj and stj (Swedish)", instruction: "Say the word for the picture. Write sj, sk, skj or stj in the gap. Then write the whole word in the right box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-720'));
