/** K-793 — Foto, Name, Tonaufnahme: Darf man das zeigen? (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4zeigen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-793", slug: "photo-name-recording-may-you-show-it", mode: "c4zeigen", band: "K", exerciseType: "road-safety",
  i18n: { en: { title: "Photo, Name, Recording: May You Show It? (German)", instruction: "Listen. Tick for six pictures: may you do it, yes or no?" } },
  skillSentence: { de: { full: "Die Kinder lernen: Wer ein Foto, eine Tonaufnahme oder einen Namen zeigen will, fragt vorher den Menschen darauf.", short: "Erst fragen, dann zeigen." } },
});
