/** G2-890 — Im Wörterbuch nachschlagen: Leitwörter und Grundform (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G2-775 (2:check-spelling-in-a-dictionary); German only). lit-de-litb.js mode 'woerterbuch'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G2-890", slug: "look-it-up-guide-words-and-base-form", mode: "woerterbuch", exerciseType: "alphabetical-order",
  i18n: { en: { title: "Look It Up: Guide Words and Base Form (German)", instruction: "All words start alike. Look at the second letter and write the page." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-890'));
