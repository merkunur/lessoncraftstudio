/** G2-060 — Je change le temps de la phrase : {UNIT} (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'changetemps'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-060', slug: 'change-the-tense-french', mode: 'changetemps', exerciseType: 'verb-forms', short: "je change le temps de la phrase",
  i18n: { en: { title: "Changing the Tense of a French Sentence: {UNIT}", instruction: "Rewrite each sentence with a new time word." }, fr: { title: "Je change le temps de la phrase : {UNIT}", instruction: "Réécris chaque phrase avec un nouveau mot du temps." } },
  skillSentence: { fr: { full: "Maintenant, hier, demain : l’enfant choisit le verbe qui va avec le mot du temps, puis réécrit des phrases et un petit texte à un autre temps sans changer le reste.", short: "Réécrire une phrase à un autre temps." } },
});
