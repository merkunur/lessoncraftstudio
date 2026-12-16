/** G3-970 — Redensarten: Was ist gemeint? (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-576 (3:literal-nonliteral); German only). lit-de-litb.js mode 'redensarten'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-970", slug: "sayings-what-do-they-mean", mode: "redensarten", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Sayings: What Do They Mean? (German)", instruction: "Read closely. Tick from three answers what the saying means." } },
});
