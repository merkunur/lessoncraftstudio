/** G1-747 — Läsfixare: ljuda, läsa om och titta på bilden (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-334; Swedish only). samtal-sv.js mode 'lasfixare'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "G1-747", slug: "reading-fixers-sound-reread-look", mode: "lasfixare", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Reading Fixers: Sound Out, Reread, Look (Swedish)", instruction: "Cut out the bookmark. Read the text. For each underlined word, tick which reading fixer helped you. Reread the sentence and check that the word fits." } },
});
