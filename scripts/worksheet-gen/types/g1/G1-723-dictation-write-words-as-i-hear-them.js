/** G1-723 — Diktamen: skriva ord som jag hör dem (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-316; Swedish only). lasa-sv.js mode 'dictation'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-723", slug: "dictation-write-words-as-i-hear-them", mode: "dictation", exerciseType: "sound-boxes",
  i18n: { en: { title: "Dictation: Write Words as I Hear Them (Swedish)", instruction: "Listen as your teacher says the word. Write one sound in each box. Then check with a green pen." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-723'));
