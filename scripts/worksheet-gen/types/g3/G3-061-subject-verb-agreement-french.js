/** G3-061 — J’accorde le verbe avec son sujet : {UNIT} (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'accord'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-061', slug: 'subject-verb-agreement-french', mode: 'accord', exerciseType: 'verb-forms', short: "j’accorde le verbe avec son sujet",
  i18n: { en: { title: "French Subject and Verb Agreement: {UNIT}", instruction: "Find the subject, then write the verb." }, fr: { title: "J’accorde le verbe avec son sujet : {UNIT}", instruction: "Trouve le sujet, puis écris le verbe." } },
  skillSentence: { fr: { full: "Qui est-ce qui fait l’action ? L’enfant pose la question, souligne le sujet et accorde le verbe, même quand un autre nom se glisse juste avant lui.", short: "Accorder le verbe avec son sujet." } },
});
