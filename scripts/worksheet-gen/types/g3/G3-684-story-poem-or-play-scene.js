/** G3-684 — Geschichte, Gedicht oder Theaterszene? (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-268; German only). lit-de-3b.js mode 'textarten'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-684", slug: "story-poem-or-play-scene", mode: "textarten", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Story, Poem or Play Scene? (German)", instruction: "Read the three texts on page 2. In the table, tick what each text has. Tick what kind of text it is and give one feature as the reason." } },
});
