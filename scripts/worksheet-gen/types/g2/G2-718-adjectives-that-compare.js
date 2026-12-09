/** G2-718 — Kort, kortare, kortast: adjektiv som jämför (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-354; Swedish only). ord-sv-2a.js mode 'jamfor'. */
'use strict';
const { makeOrdSv2aType } = require('../_shared/ord-sv-2a.js');
module.exports = makeOrdSv2aType({
  id: "G2-718", slug: "adjectives-that-compare", mode: "jamfor", exerciseType: "word-classes",
  i18n: { en: { title: "Short, Shorter, Shortest: Adjectives That Compare (Swedish)", instruction: "Read the adjective under the first picture. Write the two forms under the other pictures. Some words get -re and -st: stor, större, störst." } },
});
