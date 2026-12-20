/** G3-978 — Fabeln: Was lernen wir daraus? (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G2-528/G2-529 (2:fable-lesson); German only). lit-de-litb.js mode 'fabeln'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-978", slug: "fables-what-do-we-learn", mode: "fabeln", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Fables: What Do We Learn? (German)", instruction: "Read the fable. Tick the lesson from three. Circle the traits." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-978'));
