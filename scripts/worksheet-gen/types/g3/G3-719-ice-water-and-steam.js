/** G3-719 — Eis, Wasser, Wasserdampf (Batch SU-3, German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-08; lesson de-su-3-013; German only). su-de-3.js mode 'zustand'. */
'use strict';
const { makeSuDe3Type } = require('../_shared/su-de-3.js');
module.exports = makeSuDe3Type({
  id: "G3-719", slug: "ice-water-and-steam", mode: "zustand", exerciseType: "science-match",
  i18n: { en: { title: "Ice, Water and Water Vapor (German)", instruction: "Which science word fits what happens? Check. Then check whether each sentence is true." } },
});
// NOSO-1 (2026-12-09): a Swedish build prints the Swedish NO/SO page of lesson sv-no-1-023 (noso-sv-1.js mode 'former'); every other build is unchanged.
module.exports = require('../_shared/noso-sv-1.js').withSwedish(module.exports, "former");
