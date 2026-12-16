/** G3-983 — Ein Elfchen schreiben (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; de-lit-8 (3:elfchen); German only). lit-de-litb.js mode 'elfchen'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-983", slug: "writing-an-elfchen-poem", mode: "elfchen", exerciseType: "picture-writing",
  i18n: { en: { title: "Writing an Elfchen Poem (German)", instruction: "Count the words: which poem keeps the plan? Write an Elfchen." } },
});
