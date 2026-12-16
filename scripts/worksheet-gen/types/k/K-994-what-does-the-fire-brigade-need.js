/** K-994 — Was braucht die Feuerwehr? (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-11; German only). kita-de.js mode 'feuerwehr'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-994", slug: "what-does-the-fire-brigade-need", mode: "feuerwehr", exerciseType: "science-sort",
  i18n: { en: { title: "What Does the Fire Brigade Need? (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});
