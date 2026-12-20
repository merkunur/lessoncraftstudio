/** G2-919 — Reinschrift: sauber abschreiben und gestalten (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4reinschrift'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-919", slug: "fair-copy-copy-neatly-and-lay-out", mode: "c4reinschrift", band: "G2", exerciseType: "write-the-word",
  i18n: { en: { title: "Fair Copy: Copy Neatly and Lay Out (German)", instruction: "Tick the right fair copy and copy two corrected sentences neatly." } },
  skillSentence: { de: { full: "Die Kinder übertragen einen überarbeiteten Text sauber und richtig in eine Reinschrift mit Überschrift und Bild.", short: "Einen überarbeiteten Text sauber abschreiben." } },
});
