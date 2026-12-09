/** K-733 — Bokstäverna R, I och M (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-291; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "K-733", slug: "letters-r-i-and-m", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "The Letters R, I and M (Swedish)", instruction: "Trace capital and small R, I and M. Say what the pictures are called. Colour the box that shows where you hear the sound: first, in the middle or last in the word." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-733'));
