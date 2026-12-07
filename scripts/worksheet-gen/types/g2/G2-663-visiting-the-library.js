/** G2-663 — Wir besuchen die Bücherei (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-189; German only). lit-de-2b.js mode 'buecherei'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-663", slug: "visiting-the-library", mode: "buecherei", exerciseType: "reading-comprehension",
  i18n: { en: { title: "We Visit the Library (German)", instruction: "Read each task, find the right shelf on the plan and write its number in the box. You do the tasks at the bottom in the library." } },
});
