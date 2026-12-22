/** G1-064 — J’écris à la façon de… : une ritournelle de plus (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'facon'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-064', slug: 'write-in-the-style-of-a-poem-french', mode: 'facon', exerciseType: 'word-building', short: "j’écris à la façon de…",
  i18n: { en: { title: "Writing in the Style of a Little French Poem", instruction: "Read the rhyme, then add your own line." }, fr: { title: "J’écris à la façon de… : une ritournelle de plus", instruction: "Lis la ritournelle et ajoute une ligne." } },
  skillSentence: { fr: { full: "L’enfant lit une petite ritournelle, trouve ce qui revient à chaque vers, puis écrit à son tour : un mot, un vers, enfin tout un couplet.", short: "Écrire un vers de plus à la façon d’une ritournelle." } },
});
