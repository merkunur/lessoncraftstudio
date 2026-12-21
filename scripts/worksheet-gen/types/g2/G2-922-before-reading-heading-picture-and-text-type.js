/** G2-922 — Vor dem Lesen: Überschrift, Bild und Textform (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4vordem'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-922", slug: "before-reading-heading-picture-and-text-type", mode: "c4vordem", band: "G2", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Before Reading: Heading, Picture and Text Type (German)", instruction: "Tick the text type, guess from heading and picture what it is about, read and check." } },
  skillSentence: { de: { full: "Vor dem Lesen vermuten die Kinder aus Überschrift, Bild und Textform, worum es geht, und prüfen die Vermutung nach dem Lesen.", short: "Vor dem Lesen vermuten, danach prüfen." } },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-922'));
