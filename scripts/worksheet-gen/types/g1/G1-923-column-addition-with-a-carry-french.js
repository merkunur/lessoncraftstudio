/** G1-923 — Poser une addition avec une retenue (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'colonnes'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-923', slug: 'column-addition-with-a-carry-french', gradeBand: 'G1', exerciseType: 'column-arithmetic',
  i18n: { en: { title: "Column Addition with a Carry (French)", instruction: "See whether there is a carry, then calculate." }, fr: { title: "Poser une addition avec une retenue", instruction: "Regarde s’il y a une retenue, puis calcule." } },
  skillSentence: { fr: { full: "45 + 37, posé en colonnes : l’élève de CP commence par les unités, écrit la retenue, puis additionne trois nombres comme 28 + 8 + 56.", short: "Poser une addition avec une retenue." } },
}, require('../_shared/fr-math-gaps-plus.js').PAGES['G1-923']);
