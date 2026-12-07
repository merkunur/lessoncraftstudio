/** G3-665 — Das Wörterbuch: nach dem Abc suchen (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-238; German only). lit-de-3a.js mode 'woerterbuch'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-665", slug: "using-a-dictionary-alphabetical-order", mode: "woerterbuch", exerciseType: "alphabetical-order",
  i18n: { en: { title: "Using a Dictionary: Alphabetical Order (German)", instruction: "Read the dictionary page and answer the search tasks. Number the words in alphabetical order: watch the second letter. Look them up in your dictionary and write the page." } },
});
