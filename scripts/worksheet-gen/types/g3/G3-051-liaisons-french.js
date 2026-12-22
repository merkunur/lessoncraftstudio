/** G3-051 — Je fais les liaisons : les amis, un ours, petit enfant (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'liaisons'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-051', slug: 'liaisons-french', mode: 'liaisons', exerciseType: 'phonological-awareness', short: "je fais les liaisons",
  i18n: { en: { title: "French Liaisons: Linking Words When Reading", instruction: "Say whether the words are linked, and by which sound." }, fr: { title: "Je fais les liaisons : les amis, un ours, petit enfant", instruction: "Dis si l’on fait la liaison et quel son on entend." } },
  skillSentence: { fr: { full: "On écrit « les amis », on entend un z entre les deux mots : l’enfant trouve le son de la liaison, trace l’arc et repère les endroits où l’on ne la fait pas.", short: "Faire les liaisons quand on lit à voix haute." } },
});
