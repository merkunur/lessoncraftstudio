/** G3-269 — In der Bücherei: Plan, Regalschild und Signatur (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4buecherei'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-269", slug: "in-the-library-plan-shelf-sign-and-call-number", mode: "c4buecherei", band: "G3", exerciseType: "alphabetical-order",
  i18n: { en: { title: "In the Library: Plan, Shelf Sign and Call Number (German)", instruction: "Find the shelf and circle which book stands first on the shelf." } },
  skillSentence: { de: { full: "Die Kinder finden mit dem Plan, den Regalschildern und der Signatur ein gesuchtes Buch oder Hörbuch in der Bücherei.", short: "Ein Buch in der Bücherei finden." } },
});
