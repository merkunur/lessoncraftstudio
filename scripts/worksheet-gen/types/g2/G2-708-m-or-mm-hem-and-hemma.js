/** G2-708 — M eller mm? Hem och hemma (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-342; Swedish only). ljud-sv-2a.js mode 'mm'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-708", slug: "m-or-mm-hem-and-hemma", mode: "mm", exerciseType: "spelling-rules",
  i18n: { en: { title: "m or mm? hem and hemma (Swedish)", instruction: "Read the sentence. Write m or mm in the gap." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-708'));
