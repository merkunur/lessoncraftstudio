/** G3-171 — Un nombre, plusieurs écritures : jusqu’à 10 000 (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'formes'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-171', slug: 'one-number-many-forms-french', gradeBand: 'G3', exerciseType: 'number-words',
  i18n: { en: { title: "One Number, Many Forms: up to 10,000 (French)", instruction: "Match the forms of the same number." }, fr: { title: "Un nombre, plusieurs écritures : jusqu’à 10 000", instruction: "Relie les écritures du même nombre." } },
  skillSentence: { fr: { full: "3 405, trois-mille-quatre-cent-cinq, 34 centaines et 5 unités : l’élève de CE2 passe d’une écriture à l’autre et trouve l’étiquette fausse.", short: "Écrire un nombre de plusieurs façons." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-171']);
