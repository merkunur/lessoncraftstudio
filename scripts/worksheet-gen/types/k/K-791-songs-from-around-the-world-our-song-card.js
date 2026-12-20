/** K-791 — Lieder aus aller Welt: unsere Liedkarte (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lieder'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-791", slug: "songs-from-around-the-world-our-song-card", mode: "c4lieder", band: "K", exerciseType: "story-sequencing",
  i18n: { en: { title: "Songs from Around the World: Our Song Card (German)", instruction: "Listen to the song. Tick the missing picture and what comes next in the song." } },
  skillSentence: { de: { full: "Die Kinder lernen ein Lied aus einem anderen Land, lesen eine Bild-Liedkarte und finden das fehlende Bild.", short: "Ein Lied aus einem anderen Land mit Bildkarte." } },
});
