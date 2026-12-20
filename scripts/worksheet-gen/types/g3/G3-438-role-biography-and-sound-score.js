/** G3-438 — Rollenbiografie und Geräuschepartitur (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4rolle'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-438", slug: "role-biography-and-sound-score", mode: "c4rolle", band: "G3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Role Biography and Sound Score (German)", instruction: "Fill in the profile and plan with the sound score which sound comes when." } },
  skillSentence: { de: { full: "Die Kinder füllen den Steckbrief einer Theaterfigur aus und planen mit einer Geräuschepartitur, welche Geräusche eine Szene wirken lassen.", short: "Steckbrief einer Figur und Geräusche planen." } },
});
