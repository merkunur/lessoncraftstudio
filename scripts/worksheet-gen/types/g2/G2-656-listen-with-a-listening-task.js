/** G2-656 — Mit einem Hörauftrag zuhören (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-178; German only). lit-de-2b.js mode 'hoerauftrag'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-656", slug: "listen-with-a-listening-task", mode: "hoerauftrag", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listening with a Listening Task (German)", instruction: "First read the listening task. Listen carefully and circle the right pictures the first time. The second time you write down a keyword." } },
});
