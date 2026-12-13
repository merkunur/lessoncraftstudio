/** G2-698 — Wer frisst wen? Nahrungsketten (Batch SU-2, German Sachunterricht Klasse 2, Daily Teaching System, 2026-12-08; lesson de-su-2-031; German only). su-de-2.js mode 'kette'. */
'use strict';
const { makeSuDe2Type } = require('../_shared/su-de-2.js');
module.exports = makeSuDe2Type({
  id: "G2-698", slug: "who-eats-whom-food-chains", mode: "kette", exerciseType: "science-sequence",
  i18n: { en: { title: "Who Eats Whom? Food Chains (German)", instruction: "Put all three food chains in the right order: the plant gets number 1. Write 1, 2, 3." } },
});
// NOSO-2 (2026-12-10): a Swedish build prints the Swedish NO/SO page of lesson sv-no-2-038 (noso-sv-2.js mode 'kedja'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').withSwedish2(module.exports, "kedja");
