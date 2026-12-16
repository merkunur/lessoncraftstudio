/** G3-978 — Fabeln: Was lernen wir daraus? (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G2-528/G2-529 (2:fable-lesson); German only). lit-de-litb.js mode 'fabeln'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-978", slug: "fables-what-do-we-learn", mode: "fabeln", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Fables: What Do We Learn? (German)", instruction: "Read the fable. Tick the lesson from three. Circle the traits." } },
});
