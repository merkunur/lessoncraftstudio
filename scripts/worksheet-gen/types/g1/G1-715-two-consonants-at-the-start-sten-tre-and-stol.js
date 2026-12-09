/** G1-715 — Två konsonanter i början: sten, tre och stol (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-301; Swedish only). lasa-sv.js mode 'cluster'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-715", slug: "two-consonants-at-the-start-sten-tre-and-stol", mode: "cluster", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Two Consonants at the Start: sten, tre and stol (Swedish)", instruction: "Say what the picture is called and listen to the first two sounds. Write the two letters the word begins with. Then say the whole word." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-715'));
