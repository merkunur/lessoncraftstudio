/** K-163 — Ma première règle : je trace des traits droits (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'regle'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-163', slug: 'first-ruler-lines-french', gradeBand: 'K', exerciseType: 'pre-writing',
  i18n: { en: { title: "My First Ruler: Drawing Straight Lines (French)", instruction: "Join the crosses with the ruler." }, fr: { title: "Ma première règle : je trace des traits droits", instruction: "Relie les croix avec la règle." } },
  skillSentence: { fr: { full: "Poser la règle, bien la tenir, glisser le crayon : l’enfant de grande section trace ses premiers traits droits, relie des points et termine un dessin.", short: "Tracer un trait droit avec une règle." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-163']);
