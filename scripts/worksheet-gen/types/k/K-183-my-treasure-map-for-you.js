/** K-183 — Meine Schatzkarte für dich (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6-k.js mode 'g6schatz'. */
'use strict';
const { makeG6KType } = require('../_shared/su-de-g6-k.js');
module.exports = makeG6KType({
  id: "K-183", slug: "my-treasure-map-for-you", mode: "g6schatz", band: "K", exerciseType: "maps",
  i18n: { en: { title: "My Treasure Map for You (German)", instruction: "Tick the map your friend can find the treasure with and the thing with the treasure. Draw your plan." } },
  skillSentence: { de: { full: "Die Kinder prüfen, mit welcher Karte ein anderes Kind den Schatz findet, und zeichnen selbst eine Schatzkarte, die ein Freund lesen kann.", short: "Eine Schatzkarte, die andere lesen können." } },
});
