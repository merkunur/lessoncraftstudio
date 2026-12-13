/** G3-755 — Dikter: rim, rytm och bilder (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-397; Swedish only). saga-sv-3a.js mode 'dikter'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-755", slug: "poems-rhyme-rhythm-and-images", mode: "dikter", exerciseType: "rhyming-words",
  i18n: { en: { title: "Poems: Rhyme, Rhythm and Images (Swedish)", instruction: "Read both poems. Ring the rhyme words and tick which poem rhymes. Clap line 1. Write what is alike and different." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-755'));
