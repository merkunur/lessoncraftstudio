/** K-730 — Bokstäverna S och O (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-288; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "K-730", slug: "letters-s-and-o", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "The Letters S and O (Swedish)", instruction: "Trace capital and small S and O. Say what the pictures are called. Colour the box that shows where you hear the sound: first, in the middle or last in the word." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-730'));
