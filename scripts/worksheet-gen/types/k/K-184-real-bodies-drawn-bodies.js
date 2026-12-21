/** K-184 — Echte Körper, gemalte Körper (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6-k.js mode 'g6koerper'. */
'use strict';
const { makeG6KType } = require('../_shared/su-de-g6-k.js');
module.exports = makeG6KType({
  id: "K-184", slug: "real-bodies-drawn-bodies", mode: "g6koerper", band: "K", exerciseType: "all-about-me",
  i18n: { en: { title: "Real Bodies, Drawn Bodies (German)", instruction: "Which figure is not a real person? Tick it. Draw what your body is good at." } },
  skillSentence: { de: { full: "Die Kinder unterscheiden echte Menschen in vielen Körperformen von ausgedachten Spiel- und Comicfiguren und malen, was ihr eigener Körper kann.", short: "Echte Körper und ausgedachte Figuren." } },
});
