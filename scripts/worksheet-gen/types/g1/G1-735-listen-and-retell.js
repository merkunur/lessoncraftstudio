/** G1-735 — Lyssna och återberätta (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-308; Swedish only). bocker-sv.js mode 'aterberatta'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-735", slug: "listen-and-retell", mode: "aterberatta", exerciseType: "story-sequencing",
  i18n: { en: { title: "Listen and Retell (Swedish)", instruction: "Listen to the story. One picture does not belong to the story: put it aside. Glue the others in the right order and retell the story to a friend." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-735'));
