/** G1-059 — Accent aigu, accent grave, accent circonflexe (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'accents'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-059', slug: 'french-accents-aigu-grave-circonflexe', mode: 'accents', exerciseType: 'spelling-rules', short: "les accents",
  i18n: { en: { title: "French Accents: Acute, Grave, Circumflex", instruction: "Name the accents, then choose the right one." }, fr: { title: "Accent aigu, accent grave, accent circonflexe", instruction: "Écoute le mot et écris « é » ou « è »." } },
  skillSentence: { fr: { full: "Accent aigu, grave ou circonflexe ? L’enfant nomme l’accent, écoute le mot et écrit é ou è, puis choisit entre a et à, ou et où dans la phrase.", short: "Reconnaître les accents et choisir é ou è." } },
});
