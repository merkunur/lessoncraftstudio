/** G2-723 — Sj eller tj? Sortera efter ljudet (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-360; Swedish only). ljud-sv-2a.js mode 'sjtj'. */
'use strict';
const { makeLjudSv2aType } = require('../_shared/ljud-sv-2a.js');
module.exports = makeLjudSv2aType({
  id: "G2-723", slug: "sj-or-tj-sort-by-the-sound", mode: "sjtj", exerciseType: "digraphs",
  i18n: { en: { title: "sj or tj? Sort by the Sound (Swedish)", instruction: "Say what the picture shows. Do you hear the sj sound or the tj sound? Write the word in the right box and ring the letters that make the sound." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-723'));
