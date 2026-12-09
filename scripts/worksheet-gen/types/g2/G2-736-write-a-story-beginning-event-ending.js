/** G2-736 — Skriva en berättelse (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-371; Swedish only). berattelse-sv-2b.js mode 'skriva'. */
'use strict';
const { makeBerattelseSv2bType } = require('../_shared/berattelse-sv-2b.js');
module.exports = makeBerattelseSv2bType({
  id: "G2-736", slug: "write-a-story-beginning-event-ending", mode: "skriva", exerciseType: "story-sequencing",
  i18n: { en: { title: "Writing a Story (Swedish)", instruction: "Write a title and a story with a beginning, an event and an ending. The words in the margin help you tie the text together." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-736'));
