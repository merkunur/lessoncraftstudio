/** G3-455 — Eine Fabel als Comic erzählen (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'fabelcomic'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-455", slug: "telling-a-fable-as-a-comic", mode: "fabelcomic", band: "G3", exerciseType: "story-sequencing",
  i18n: { en: { title: "Telling a Fable as a Comic (German)", instruction: "Read the fable. Circle who says or thinks it. Draw two pictures." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-455'));
