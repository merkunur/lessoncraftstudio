/** G3-213 — Wiesenpflanzen bestimmen (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'wiesenpflanzen'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-213", slug: "identifying-meadow-plants", mode: "wiesenpflanzen", band: "G3", exerciseType: "plants",
  i18n: { en: { title: "Identifying Meadow Plants (German)", instruction: "Identify three plants step by step with the key and tick." } },
  skillSentence: { de: { full: "Die Kinder bestimmen häufige Wiesenpflanzen wie Löwenzahn, Margerite und Rotklee mit einem Bestimmungsschlüssel nach Blütenfarbe, Blütenform und Höhe.", short: "Wiesenpflanzen bestimmen." } },
});
