/** K-748 — Saker vi använder: vad är de till för? (Batch NOSO-1, Swedish NO förskoleklass, Daily Teaching System, 2026-12-09; lesson sv-no-k-010; Swedish only). noso-sv-1.js mode 'foremal'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-A, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "K-748", slug: "everyday-things-what-are-they-for", mode: "foremal", exerciseType: "science-match", gradeBand: "K",
  i18n: { en: { title: "Everyday Things: What Are They For? (Swedish)", instruction: "What is the thing for? Draw a line from the thing to what it does." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-748'));
