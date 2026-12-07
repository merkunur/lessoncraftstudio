/** G3-678 — Ein literarisches Gespräch führen (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-262; German only). lit-de-3b.js mode 'gespraech'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-678", slug: "a-book-talk-about-a-story", mode: "gespraech", exerciseType: "reading-comprehension",
  i18n: { en: { title: "A Book Talk About a Story (German)", instruction: "Read the story on page 2. Choose two talk cards and write down what you think before the talk. After the talk, write down what another child said." } },
});
