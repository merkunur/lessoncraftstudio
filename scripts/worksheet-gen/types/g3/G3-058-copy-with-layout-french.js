/** G3-058 — Copier un poème, une lettre, un tableau (Batch fr-lit-3, Daily Teaching System, 2026-12-22; French only). fr-lit-3-types.js mode 'copie'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-3-types.js');
module.exports = makePageType({
  id: 'G3-058', slug: 'copy-with-layout-french', mode: 'copie', exerciseType: 'cursive-writing', short: "copier un poème, une lettre, un tableau",
  i18n: { en: { title: "Copying a Poem, a Letter and a Table (French)", instruction: "Copy the letter with the same layout." }, fr: { title: "Copier un poème, une lettre, un tableau", instruction: "Copie la lettre avec la même mise en page." } },
  skillSentence: { fr: { full: "Un vers par ligne, la date à droite, un tableau tracé à la règle : l’enfant observe la mise en page, copie sans erreur et compare avec le modèle.", short: "Copier un texte en respectant sa mise en page." } },
});
