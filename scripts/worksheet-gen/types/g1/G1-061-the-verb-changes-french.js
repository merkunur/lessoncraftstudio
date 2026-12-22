/** G1-061 — Autour du verbe : {UNIT} (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'verbe'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-061', slug: 'the-verb-changes-french', mode: 'verbe', exerciseType: 'verb-forms', short: "qui fait quoi ?",
  i18n: { en: { title: "The French Verb Changes: {UNIT}", instruction: "Read the sentence, then look at the verb." }, fr: { title: "Autour du verbe : {UNIT}", instruction: "Lis et compare les phrases, puis copie." } },
  skillSentence: { fr: { full: "Qui fait l’action, et quand ? L’enfant trouve le sujet, choisit la phrase qui va avec l’image et observe ce qui change dans le verbe.", short: "Trouver qui fait l’action et voir le verbe changer." } },
});
