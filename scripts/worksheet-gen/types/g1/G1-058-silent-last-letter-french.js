/** G1-058 — chat, chaton : la lettre que je n’entends pas (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'muette'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-058', slug: 'silent-last-letter-french', mode: 'muette', exerciseType: 'spelling-rules', short: "la lettre que je n’entends pas",
  i18n: { en: { title: "chat, chaton: The Silent Last Letter in French", instruction: "Find the silent letter with a word of the same family." }, fr: { title: "chat, chaton : la lettre que je n’entends pas", instruction: "Trouve la lettre muette avec un mot de la famille." } },
  skillSentence: { fr: { full: "Pourquoi un t à la fin de chat ? L’enfant repère la lettre muette et la trouve grâce à un mot de la même famille : chat, chaton ; grand, grande.", short: "Trouver la lettre muette avec un mot de la famille." } },
});
