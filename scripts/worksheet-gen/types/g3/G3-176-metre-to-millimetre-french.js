/** G3-176 — Mètre, décimètre, centimètre, millimètre (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'mm'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-176', slug: 'metre-to-millimetre-french', gradeBand: 'G3', exerciseType: 'measurement',
  i18n: { en: { title: "Metre, Decimetre, Centimetre, Millimetre (French)", instruction: "Write with several units and draw." }, fr: { title: "Mètre, décimètre, centimètre, millimètre", instruction: "Écris avec plusieurs unités et trace." } },
  skillSentence: { fr: { full: "215 cm, c’est 2 m 1 dm 5 cm : l’élève de CE2 relie les unités de longueur sans tableau, mesure et trace des segments au millimètre près.", short: "Relier m, dm, cm et mm, mesurer et tracer." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-176']);
