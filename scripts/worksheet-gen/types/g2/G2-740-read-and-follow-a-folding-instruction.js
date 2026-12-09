/** G2-740 — Läsa och följa en instruktion (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-377; Swedish only). fakta-sv-2b.js mode 'folja'. */
'use strict';
const { makeFaktaSv2bType } = require('../_shared/fakta-sv-2b.js');
module.exports = makeFaktaSv2bType({
  id: "G2-740", slug: "read-and-follow-a-folding-instruction", mode: "folja", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read and Follow an Instruction (Swedish)", instruction: "Read the instruction. The pictures are in the wrong order. Write the right number under each picture. Then do one step at a time and tick the box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-740'));
