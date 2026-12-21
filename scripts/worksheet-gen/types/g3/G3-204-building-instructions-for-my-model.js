/** G3-204 — Bauanleitung für mein Modell (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'bauanleitung'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-204", slug: "building-instructions-for-my-model", mode: "bauanleitung", band: "G3", exerciseType: "science-sequence",
  i18n: { en: { title: "Building Instructions for My Model (German)", instruction: "Read the instructions and tick which step is missing. Draw your model and label it." } },
  skillSentence: { de: { full: "Die Kinder ordnen Bauschritte, prüfen eine Bauanleitung auf Lücken und zeichnen und beschreiben ihr eigenes Modell so, dass ein anderes Kind es nachbauen kann.", short: "Zeichnung und Bauanleitung zum eigenen Modell." } },
});
