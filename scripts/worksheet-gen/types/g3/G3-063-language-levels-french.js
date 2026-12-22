/** G3-063 — Je change de niveau de langue : au copain, au directeur (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'niveaux'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-063', slug: 'language-levels-french', mode: 'niveaux', exerciseType: 'synonyms', short: "je change de niveau de langue",
  i18n: { en: { title: "Changing the Level of Language in French", instruction: "Rewrite the informal sentences in everyday French." }, fr: { title: "Je change de niveau de langue : au copain, au directeur", instruction: "Récris les phrases familières en langage courant." } },
  skillSentence: { fr: { full: "On ne parle pas au directeur comme à son frère : l’enfant reconnaît le niveau de langue, récrit des phrases familières, puis écrit et joue deux petites scènes.", short: "Adapter sa façon de parler à la personne." } },
});
