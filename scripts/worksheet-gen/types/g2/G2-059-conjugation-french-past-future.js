/** G2-059 — Conjuguer : {UNIT} (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'temps'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-059', slug: 'conjugation-french-past-future', mode: 'temps', exerciseType: 'verb-forms', short: "conjuguer",
  i18n: { en: { title: "French Conjugation: {UNIT}", instruction: "Conjugate two verbs, then complete the sentences." }, fr: { title: "Conjuguer : {UNIT}", instruction: "Conjugue deux verbes, puis complète les phrases." } },
  skillSentence: { fr: { full: "Un seul temps à la fois : l’enfant lit le modèle, choisit la terminaison, remplit le tableau de conjugaison, puis écrit le verbe dans des phrases et trouve l’intrus.", short: "Conjuguer un verbe avec toutes les personnes." } },
});
