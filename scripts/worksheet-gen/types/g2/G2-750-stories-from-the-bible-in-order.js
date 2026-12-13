/** G2-750 — Berättelser ur Bibeln: ordna bilderna (Batch NOSO-2, Swedish SO åk 2, Daily Teaching System, 2026-12-10; lesson sv-so-2-043; Swedish only). noso-sv-2.js mode 'bibel'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
module.exports = makeNoso2Type({
  id: "G2-750", slug: "stories-from-the-bible-in-order", mode: "bibel", exerciseType: "story-sequencing", gradeBand: "G2",
  i18n: { en: { title: "Stories from the Bible: Put the Pictures in Order (Swedish)", instruction: "Write 1, 2, 3, 4 so the pictures follow the order of the story." } },
});
