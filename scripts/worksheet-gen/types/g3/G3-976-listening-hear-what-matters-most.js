/** G3-976 — Zuhören: das Wichtigste heraushören (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-833 (3:listen-for-main-idea); German only). lit-de-litb.js mode 'zuhoeren'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-976", slug: "listening-hear-what-matters-most", mode: "zuhoeren", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listening: Hear What Matters Most (German)", instruction: "Listen twice. Tick the main idea and check six sentences." } },
});
