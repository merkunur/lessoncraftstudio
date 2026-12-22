/** G1-054 — Copier sans erreur : {UNIT} (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'copie'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-054', slug: 'copying-without-mistakes-french', mode: 'copie', exerciseType: 'cursive-writing', short: "copier sans erreur",
  i18n: { en: { title: "Copying Without Mistakes: {UNIT} (French)", instruction: "Read, cover, write in cursive, then compare." }, fr: { title: "Copier sans erreur : {UNIT}", instruction: "Lis, découpe, cache, puis écris en cursive." } },
  skillSentence: { fr: { full: "L’enfant lit le modèle, le découpe, le cache, l’écrit en cursive sur les lignes Seyès, puis compare : il apprend à copier un mot ou un groupe d’un seul coup.", short: "Copier des mots et des phrases en cursive." } },
});
