/** G1-970 — Schrift sagt etwas: Schilder und Zettel (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4schilder'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G1-970", slug: "writing-tells-us-something-signs-and-notes", mode: "c4schilder", band: "G1", exerciseType: "read-and-do",
  i18n: { en: { title: "Writing Tells Us Something: Signs and Notes (German)", instruction: "Listen to what six signs and notes say. Tick yes or no." } },
  skillSentence: { de: { full: "Die Kinder entdecken, dass Schrift etwas mitteilt: Sie verstehen Schilder, Zettel und Einladungen und schreiben selbst ein Schild.", short: "Schilder und Zettel teilen etwas mit." } },
});
