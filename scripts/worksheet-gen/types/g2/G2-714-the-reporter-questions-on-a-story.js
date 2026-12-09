/** G2-714 — Reportern: frågor på och mellan raderna (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-350; Swedish only). lasa-sv-2a.js mode 'reporter'. */
'use strict';
const { makeLasaSv2aType } = require('../_shared/lasa-sv-2a.js');
module.exports = makeLasaSv2aType({
  id: "G2-714", slug: "the-reporter-questions-on-a-story", mode: "reporter", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Reporter: Questions On and Between the Lines (Swedish)", instruction: "Read the story on the next page. Tick the magnifying glass if the answer is in the text and the thought bubble if you must think for yourself. Then write the answer." } },
});
