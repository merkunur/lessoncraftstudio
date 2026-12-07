/** G2-655 — Nachfragen, wenn ich etwas nicht verstehe (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-177; German only). lit-de-2b.js mode 'nachfragen'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-655", slug: "ask-when-i-do-not-understand", mode: "nachfragen", exerciseType: "feelings",
  i18n: { en: { title: "Asking When I Do Not Understand (German)", instruction: "Look at each scene. What does the second child not understand? Write the number of the matching question card in the box. A card can fit more than once." } },
});
