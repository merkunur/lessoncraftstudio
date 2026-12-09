/** G2-707 — K eller ck? (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-341; Swedish only). ljud-sv-2a.js mode 'kck'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-707", slug: "k-or-ck", mode: "kck", exerciseType: "spelling-rules",
  i18n: { en: { title: "k or ck? (Swedish)", instruction: "Say the word for the picture. If the vowel before the gap is short, write ck. If it is long, write k. Then write the word in the right box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-707'));
