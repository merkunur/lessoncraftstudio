/** G3-460 — Einen Vortrag vorbereiten: Haltung und Stichwörter (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'vortrag'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-460", slug: "preparing-a-talk-posture-and-key-words", mode: "vortrag", band: "G3", exerciseType: "sorting-categories",
  i18n: { en: { title: "Preparing a Talk: Posture and Key Words (German)", instruction: "Tick what helps. Tick the good cue card. Write your own." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-460'));
