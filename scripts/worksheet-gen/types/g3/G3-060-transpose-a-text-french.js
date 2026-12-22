/** G3-060 — Je transpose un texte : un autre temps, une autre personne (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'transpose'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-060', slug: 'transpose-a-text-french', mode: 'transpose', exerciseType: 'verb-forms', short: "je transpose un texte",
  i18n: { en: { title: "Rewriting a French Text in Another Tense or Person", instruction: "Rewrite the text with « nous »." }, fr: { title: "Je transpose un texte : un autre temps, une autre personne", instruction: "Récris le texte avec « nous »." } },
  skillSentence: { fr: { full: "Je devient nous, aujourd’hui devient autrefois : l’enfant récrit un petit texte et change tout ce qui doit changer, les verbes, les pronoms et les mots de temps.", short: "Récrire un texte à un autre temps ou à une autre personne." } },
});
