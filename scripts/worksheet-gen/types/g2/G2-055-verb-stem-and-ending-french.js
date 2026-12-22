/** G2-055 — Radical et terminaison du verbe : chant-e, chant-ons (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'radical'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-055', slug: 'verb-stem-and-ending-french', mode: 'radical', exerciseType: 'verb-forms', short: "radical et terminaison",
  i18n: { en: { title: "French Verbs: Stem and Ending", instruction: "Find the stem, the ending and the infinitive." }, fr: { title: "Radical et terminaison du verbe : chant-e, chant-ons", instruction: "Trouve le radical, la terminaison et l’infinitif." } },
  skillSentence: { fr: { full: "Nous dansons : dans- et -ons. L’enfant sépare le radical et la terminaison des verbes en -er, retrouve l’infinitif, puis construit lui-même les formes du présent.", short: "Séparer le radical et la terminaison d’un verbe." } },
});
