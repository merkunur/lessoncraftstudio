/** G3-667 — Fremdwörter richtig schreiben (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-240; German only). lit-de-3a.js mode 'fremdwoerter'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-667", slug: "spelling-loanwords", mode: "fremdwoerter", exerciseType: "spelling-rules",
  i18n: { en: { title: "Spelling Loanwords (German)", instruction: "Read the word cards and circle the special spot. Cut out the cards. Cover them and fill in the special spot." } },
});
