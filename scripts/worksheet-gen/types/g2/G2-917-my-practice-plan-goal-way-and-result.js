/** G2-917 — Mein Übeplan: Ziel, Übeweg und Ergebnis (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4uebeplan'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-917", slug: "my-practice-plan-goal-way-and-result", mode: "c4uebeplan", band: "G2", exerciseType: "calendar",
  i18n: { en: { title: "My Practice Plan: Goal, Way and Result (German)", instruction: "Read the plan, circle how to practise and fill in your own practice plan." } },
  skillSentence: { de: { full: "Die Kinder lesen einen Übeplan, wählen zu einem Ziel den passenden Übeweg und vergleichen ihr Ergebnis mit dem eines Partners.", short: "Ein Ziel setzen und planen, wie ich übe." } },
});
