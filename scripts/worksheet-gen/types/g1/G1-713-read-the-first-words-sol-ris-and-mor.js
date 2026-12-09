/** G1-713 — Läsa de första orden: sol, ris och mor (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-297; Swedish only). lasa-sv.js mode 'mat'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-713", slug: "read-the-first-words-sol-ris-and-mor", mode: "mat", exerciseType: "syllable-reading",
  i18n: { en: { title: "Read the First Words: sol, ris and mor (Swedish)", instruction: "Read the words on the reading mat aloud to a friend. Some words have four sounds. Tick a box each time you have read all the words. Then draw lines from the words to the right pictures." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-713'));
