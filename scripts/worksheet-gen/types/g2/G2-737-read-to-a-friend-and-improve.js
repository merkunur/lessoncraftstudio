/** G2-737 — Läsa för en kompis och förbättra (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-372; Swedish only). berattelse-sv-2b.js mode 'respons'. */
'use strict';
const { makeBerattelseSv2bType } = require('../_shared/berattelse-sv-2b.js');
module.exports = makeBerattelseSv2bType({
  id: "G2-737", slug: "read-to-a-friend-and-improve", mode: "respons", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read to a Friend and Improve (Swedish)", instruction: "Read your story to a friend. Tick what is in the text. The friend writes two stars and a wish. Improve the text and tick again." } },
});
