/** G3-977 — Satzanfänge, die die Geschichte weiterführen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-568/G3-569 (3:time-words-in-stories); German only). lit-de-litb.js mode 'satzanfaenge'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-977", slug: "sentence-starters-that-move-the-story-on", mode: "satzanfaenge", exerciseType: "cloze",
  i18n: { en: { title: "Sentence Starters That Move the Story On (German)", instruction: "Put in the sentence starters. Rewrite a «Dann» text with other starters." } },
});
