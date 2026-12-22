/** G3-054 — Je conjugue : {UNIT} (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'verbes3'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-054', slug: 'third-group-verbs-french', mode: 'verbes3', exerciseType: 'verb-forms', short: "je conjugue",
  i18n: { en: { title: "French Irregular Verbs: {UNIT}", instruction: "Complete the table, then write the verbs." }, fr: { title: "Je conjugue : {UNIT}", instruction: "Complète le tableau, puis écris les verbes." } },
  skillSentence: { fr: { full: "Des verbes que l’on emploie tous les jours et qui changent de forme : l’enfant relie, complète le tableau, écrit les verbes et retrouve l’infinitif.", short: "Conjuguer les verbes fréquents du 3e groupe." } },
});
