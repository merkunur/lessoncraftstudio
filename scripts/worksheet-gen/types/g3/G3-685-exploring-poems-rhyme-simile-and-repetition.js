/** G3-685 — Gedichte untersuchen: Reim, Vergleich und Wiederholung (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-269; German only). lit-de-3b.js mode 'gedichte'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-685", slug: "exploring-poems-rhyme-simile-and-repetition", mode: "gedichte", exerciseType: "rhyming-words",
  i18n: { en: { title: "Exploring Poems: Rhyme, Simile and Repetition (German)", instruction: "Read both poems. Write the rhyme letter after each line and tick the rhyme pattern. Underline a simile and a repetition. Write three similes of your own." } },
});
