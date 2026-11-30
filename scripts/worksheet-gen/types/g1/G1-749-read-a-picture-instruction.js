/** G1-749 — Läsa en bildinstruktion (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-336; Swedish only). bocker-sv.js mode 'bildinstr'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-749", slug: "read-a-picture-instruction", mode: "bildinstr", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read a Picture Instruction (Swedish)", instruction: "Read the instruction. The pictures are in the wrong order. Write the step’s number under each picture and draw a line from the picture to the right step." } },
});
