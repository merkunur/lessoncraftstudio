/** G3-770 — Stava vanliga ord rätt (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-412; Swedish only). ord-sv-3b.js mode 'stava'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-770", slug: "spell-common-words", mode: "stava", exerciseType: "spelling-rules",
  i18n: { en: { title: "Spell Common Words Correctly (Swedish)", instruction: "Look, say, cover, write and check twenty words. Write the missing word in the sentences." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-770'));
