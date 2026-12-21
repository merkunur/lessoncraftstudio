/** G2-417 — Mein Schulerinnerungsbuch (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'erinnerungsbuch'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G2-417", slug: "my-school-memory-book", mode: "erinnerungsbuch", band: "G2", exerciseType: "all-about-me",
  i18n: { en: { title: "My School Memory Book (German)", instruction: "Number by date, colour stars for the highlights and write about an animal or a plant." } },
  skillSentence: { de: { full: "Die Kinder halten Erinnerungen an die ersten Schuljahre fest, bewerten gemeinsame und eigene Höhepunkte und sammeln Tiere und Pflanzen, die ihnen wichtig waren.", short: "Erinnerungen an die ersten Schuljahre." } },
});
