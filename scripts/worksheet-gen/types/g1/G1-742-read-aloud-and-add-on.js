/** G1-742 — Läsa upp och lägga till (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-329; Swedish only). skriva-sv.js mode 'lagga'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "G1-742", slug: "read-aloud-and-add-on", mode: "lagga", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Read Aloud and Add On (Swedish)", instruction: "Read the text. Put in the missing full stop. Write a describing word at the arrow. Then read your own text to a friend and tick the list." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-742'));
