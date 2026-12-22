/** G1-914 — Cube, pavé, boule, cylindre, cône (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'solides'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-914', slug: 'name-solids-and-faces-french', gradeBand: 'G1', exerciseType: 'geometry',
  i18n: { en: { title: "Cube, Cuboid, Sphere, Cylinder, Cone (French)", instruction: "Count the faces and name their shape." }, fr: { title: "Cube, pavé, boule, cylindre, cône", instruction: "Compte les faces et dis leur forme." } },
  skillSentence: { fr: { full: "Un dé, une boîte, un ballon : l’élève de CP reconnaît cinq solides, nomme le cube, le pavé et la boule, compte leurs faces et dit leur forme.", short: "Reconnaître les solides et leurs faces." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-914']);
