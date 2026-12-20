/** K-964 — Erntedank: Was auf Feld und Baum gewachsen ist (Batch DE-SU-A, German Vorschule Sachthemen, Daily Teaching System, 2026-12-16; NEEDS de-su-5; German only). su-de-k.js mode 'ernte'. */
'use strict';
const { makeSuDeKType } = require('../_shared/su-de-k.js');
module.exports = makeSuDeKType({
  id: "K-964", slug: "harvest-festival-where-it-grew", mode: "ernte", exerciseType: "science-sort",
  i18n: { en: { title: "Harvest Festival: Where It Grew (German)", instruction: 'A German Vorschule page: an adult reads every word aloud.' } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-964'));
