/** G2-735 — Planera med berättelsekarta (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-370; Swedish only). berattelse-sv-2b.js mode 'karta'. */
'use strict';
const { makeBerattelseSv2bType } = require('../_shared/berattelse-sv-2b.js');
module.exports = makeBerattelseSv2bType({
  id: "G2-735", slug: "plan-with-a-story-map", mode: "karta", exerciseType: "story-sequencing",
  i18n: { en: { title: "Plan with a Story Map (Swedish)", instruction: "Plan a story of your own. Draw and write key words in each box: who, where, what the problem is, how it is solved and how it ends." } },
});
