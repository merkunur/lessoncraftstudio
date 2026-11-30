/** G1-739 — Läsa en kort berättelse (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-317; Swedish only). bocker-sv.js mode 'berattelse'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-739", slug: "read-a-short-story-picture-answers", mode: "berattelse", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read a Short Story (Swedish)", instruction: "Read the story. Read the questions and ring the right picture. Ring a face and write a word about what you thought of the ending." } },
});
