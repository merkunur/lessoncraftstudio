/** G3-753 — Skriva en egen saga (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-395; Swedish only). saga-sv-3a.js mode 'egensaga'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-753", slug: "write-your-own-fairy-tale", mode: "egensaga", exerciseType: "story-sequencing",
  i18n: { en: { title: "Writing Your Own Fairy Tale (Swedish)", instruction: "Plan the tale: the hero, the opponent, the place, the magic object and the three tries. Write the tale on the next page." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-753'));
