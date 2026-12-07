/** G3-659 — Die Umstellprobe: Satzglieder finden (Batch DE-3a, Daily Teaching System Stage F-3, 2026-12-07; line de-3-232; German only). lit-de-3a.js mode 'umstellprobe'. */
'use strict';
const { makeLitDe3aType } = require('../_shared/lit-de-3a.js');
module.exports = makeLitDe3aType({
  id: "G3-659", slug: "moving-sentence-parts-around", mode: "umstellprobe", exerciseType: "sentence-building",
  i18n: { en: { title: "Moving Sentence Parts Around (German)", instruction: "Cut out the words and make sentences. Write two different sentences. Frame the sentence parts: words that stay together go in one frame." } },
});
