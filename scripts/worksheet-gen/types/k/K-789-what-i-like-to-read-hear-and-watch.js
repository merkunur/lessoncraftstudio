/** K-789 — Was ich gern lese, höre und schaue (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4medien'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-789", slug: "what-i-like-to-read-hear-and-watch", mode: "c4medien", band: "K", exerciseType: "all-about-me",
  i18n: { en: { title: "What I Like to Read, Hear and Watch (German)", instruction: "Circle what you like, tick how often you do it and draw your favourite thing." } },
  skillSentence: { de: { full: "Die Kinder zeigen und malen, welche Bücher, Hörspiele, Filme und Spiele sie mögen, und erzählen davon.", short: "Bücher, Hörspiele, Filme und Spiele, die ich mag." } },
});
