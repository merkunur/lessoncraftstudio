/** G1-710 — S, O, L och A: ljud man kan dra ut på (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-294; Swedish only). bokstavsblad-sv.js. */
'use strict';
const { makeBokstavType } = require('../_shared/bokstavsblad-sv.js');
module.exports = makeBokstavType({
  id: "G1-710", slug: "s-o-l-and-a-sounds-you-can-stretch", exerciseType: "letter-of-the-week",
  i18n: { en: { title: "S, O, L and A: Sounds You Can Stretch (Swedish)", instruction: "Trace and write the capital and small letter. Circle the pictures that begin with s, l and a, and the pictures where you hear o. Then read the words and draw a picture for sol, Ola and sola. Fill in a circle each time you read sal." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-710'));
