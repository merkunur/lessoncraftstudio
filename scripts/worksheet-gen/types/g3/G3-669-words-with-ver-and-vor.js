/** G3-669 — Wörter mit ver- und vor- (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-242; German only). lit-de-3a.js mode 'vervor'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-669", slug: "words-with-ver-and-vor", mode: "vervor", exerciseType: "word-parts",
  i18n: { en: { title: "Words with ver- and vor- (German)", instruction: "Build the words from ver- or vor- and the verb and write them. Then put \"ver\" or \"vor\" into the sentences." } },
});
