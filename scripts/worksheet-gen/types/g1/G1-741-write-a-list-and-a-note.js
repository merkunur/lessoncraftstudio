/** G1-741 — Skriva en lista och en lapp (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-327; Swedish only). skriva-sv.js mode 'lista'. */
'use strict';
const { makeSkrivaType } = require('../_shared/skriva-sv.js');
module.exports = makeSkrivaType({
  id: "G1-741", slug: "write-a-list-and-a-note", mode: "lista", exerciseType: "write-the-word",
  i18n: { en: { title: "Write a List and a Note (Swedish)", instruction: "Write on the list what is to be bought, one word on each row. Then write a sentence on the note to someone at home." } },
});
