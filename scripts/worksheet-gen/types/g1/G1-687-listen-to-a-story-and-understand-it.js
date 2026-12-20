/** G1-687 — Eine Geschichte hören und verstehen (Batch DE-1, Daily Teaching System Stage F-3, 2026-11-29; line de-1-149; German only). lit-de-1.js mode 'hoeren'. */
'use strict';
const { makeLitDe1Type } = require('../_shared/lit-de-1.js');
module.exports = makeLitDe1Type({
  id: "G1-687", slug: "listen-to-a-story-and-understand-it", mode: "hoeren", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listening to a Story and Understanding It (German)", instruction: "Listen carefully. Tick the three pictures that are in the story. Answer the two questions: tick the right picture." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-687'));
