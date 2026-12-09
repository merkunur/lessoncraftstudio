/** G2-722 — J-ljudet: j, g, gj, hj, dj och lj (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-359; Swedish only). ljud-sv-2a.js mode 'jljud'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-722", slug: "the-j-sound-six-spellings", mode: "jljud", exerciseType: "spelling-rules",
  i18n: { en: { title: "The j Sound: j, g, gj, hj, dj and lj (Swedish)", instruction: "Say the word. Write j, g, gj, hj, dj or lj in the gap. Last, draw a line from the word to the right picture and write the word in the right sentence." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-722'));
