/** G3-200 — Freizeit in unserer Umgebung: Angebote finden (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'freizeitangebote'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-200", slug: "free-time-around-us-finding-activities", mode: "freizeitangebote", band: "G3", exerciseType: "read-and-do",
  i18n: { en: { title: "Free Time Around Us: Finding Activities (German)", instruction: "Read the table of offers and tick." } },
  skillSentence: { de: { full: "Die Kinder lernen Freizeitangebote ihrer Umgebung kennen, lesen einen Angebotsplan aus und planen, eines auszuprobieren.", short: "Aktive Freizeitangebote der Umgebung nutzen." } },
});
