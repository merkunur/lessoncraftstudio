/** G2-976 — Beobachten und vermuten (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'beobachten'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G2-976", slug: "observe-and-guess", mode: "beobachten", band: "G2", exerciseType: "logic-puzzles",
  i18n: { en: { title: "Observe and Guess (German)", instruction: "Read two scenes. Tick: see or guess? Circle the best guess." } },
});
