/** G2-056 — Le chien aboie, les chiens aboient : le « nt » du pluriel (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'sujetverbe'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-056', slug: 'plural-verb-ending-ent-french', mode: 'sujetverbe', exerciseType: 'verb-forms', short: "le -nt du pluriel",
  i18n: { en: { title: "French Subject and Verb: The Silent Plural Ending -ent", instruction: "Write the verb ending, then change to the plural." }, fr: { title: "Le chien aboie, les chiens aboient : le « nt » du pluriel", instruction: "Écris la fin du verbe, puis passe au pluriel." } },
  skillSentence: { fr: { full: "On ne l’entend pas, mais on l’écrit : l’enfant cherche le sujet, choisit joue ou jouent, écrit la fin du verbe, puis met toute la phrase au pluriel.", short: "Accorder le verbe avec un sujet au pluriel." } },
});
