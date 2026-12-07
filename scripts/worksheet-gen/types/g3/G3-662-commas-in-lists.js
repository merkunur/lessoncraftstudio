/** G3-662 — Das Komma bei Aufzählungen (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-235; German only). lit-de-3a.js mode 'komma'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-662", slug: "commas-in-lists", mode: "komma", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Commas in Lists (German)", instruction: "Look at what is in each container. Write a sentence with commas that lists everything. Then put the commas into the boxes in the sentences. In each sentence, one box stays empty." } },
});
