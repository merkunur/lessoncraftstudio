/** G3-266 — Fabel als Comic: vier Bilder und Sprechblasen (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4comic'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-266", slug: "a-fable-as-a-comic-four-pictures-and-speech-bubbles", mode: "c4comic", band: "G3", exerciseType: "story-sequencing",
  i18n: { en: { title: "A Fable as a Comic: Four Pictures and Speech Bubbles (German)", instruction: "Number the pictures, circle who says what and tick what the comic shows differently." } },
  skillSentence: { de: { full: "Die Kinder erzählen eine Fabel als Comic mit vier Bildern und Sprechblasen und vergleichen, was der Comic anders zeigt als der Text.", short: "Eine Fabel als Comic erzählen." } },
});
