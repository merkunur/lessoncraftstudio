/** G2-054 — Forme négative, forme exclamative (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'formes'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-054', slug: 'negative-and-exclamative-forms-french', mode: 'formes', exerciseType: 'sentence-building', short: "forme négative, forme exclamative",
  i18n: { en: { title: "Negative and Exclamative Sentences in French, Grade 2", instruction: "Write the opposite, then choose quel or quelle." }, fr: { title: "Forme négative, forme exclamative", instruction: "Écris le contraire, puis choisis « quel » ou « quelle »." } },
  skillSentence: { fr: { full: "Il pleut, il ne pleut pas, comme il pleut ! L’enfant encadre le verbe avec ne et pas, écrit le contraire d’une phrase, puis s’exclame avec quel, que ou comme.", short: "Écrire une phrase négative ou exclamative." } },
});
