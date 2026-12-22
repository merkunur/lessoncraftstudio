/** G3-182 — Suivre et écrire un programme de construction (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'programme'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-182', slug: 'construction-program-french', gradeBand: 'G3', exerciseType: 'geometry',
  i18n: { en: { title: "Following and Writing a Construction Program (French)", instruction: "Follow the steps and draw." }, fr: { title: "Suivre et écrire un programme de construction", instruction: "Suis les étapes et trace." } },
  skillSentence: { fr: { full: "Trace un carré ABCD, puis le cercle de centre A : l’élève de CE2 suit les étapes avec la règle, l’équerre et le compas, puis écrit son programme.", short: "Suivre et écrire un programme de construction." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-182']);
