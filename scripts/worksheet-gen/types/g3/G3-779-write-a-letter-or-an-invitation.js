/** G3-779 — Skriva ett brev eller en inbjudan (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-421; Swedish only). skriva-sv-3b.js mode 'brev'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/skriva-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-779", slug: "write-a-letter-or-an-invitation", mode: "brev", exerciseType: "picture-writing",
  i18n: { en: { title: "Write a Letter or an Invitation (Swedish)", instruction: "Write the letter with the sentence starters." } },
});
// each level is one of the two: level 2 the letter, levels 1 and 3 the invitation (native review 2026-12-22)
module.exports.copyStrings = (strings, { locale, difficulty }) => (locale !== 'sv' ? strings : { ...strings, title: Number(difficulty) === 2 ? 'Skriva ett brev' : 'Skriva en inbjudan' }); // Swedish only: Norwegian keeps its own title (2026-12-23)
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-779'));
