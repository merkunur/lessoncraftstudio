/** G2-673 — Einen Brief schreiben (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-215; German only). lit-de-2b.js mode 'brief'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-673", slug: "writing-a-letter", mode: "brief", exerciseType: "write-the-word",
  i18n: { en: { title: "Writing a Letter (German)", instruction: "Read the sample letter. On the second page, write your own letter: the sentence starts help you. Write the address on the envelope." } },
});
