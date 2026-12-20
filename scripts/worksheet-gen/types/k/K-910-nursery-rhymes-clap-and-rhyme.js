/** K-910 — Nursery Rhymes: Clap and Rhyme (German) (Batch DE-LIT-A, Daily Teaching System G5b, 2026-12-16; twin of K-834 (K:rhyme-and-beat-in-poems); German Vorschule only). vk-de-lit.js mode 'reime'. */
'use strict';
const { makeVkDeLitType } = require('../_shared/vk-de-lit.js');
module.exports = makeVkDeLitType({
  id: "K-910", slug: "nursery-rhymes-clap-and-rhyme", mode: "reime", exerciseType: "rhyming-words",
  i18n: { en: { title: "Nursery Rhymes: Clap and Rhyme (German)", instruction: "Say and clap the rhyme. Join the rhyming pictures. Circle the picture that rhymes." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-910'));
