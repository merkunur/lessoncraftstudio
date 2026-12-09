/** K-742 — Vem, var och vad hände? (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-285; Swedish only). bocker-sv.js mode 'vemvar'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "K-742", slug: "who-where-and-what-happened", mode: "vemvar", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Who, Where and What Happened? (Swedish)", instruction: "Listen to the story. Two pictures in each row fit the story. Ring them: who was in it, where they were and what happened." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-742'));
