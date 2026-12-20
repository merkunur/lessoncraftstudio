/** G3-437 — Denkschritte: Ich beobachte, ich vermute, ich schließe (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4denkschritte'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-437", slug: "thinking-steps-i-observe-i-guess-i-conclude", mode: "c4denkschritte", band: "G3", exerciseType: "logic-puzzles",
  i18n: { en: { title: "Thinking Steps: I Observe, I Guess, I Conclude (German)", instruction: "Solve the puzzle, sort the thinking steps and describe how you solved it." } },
  skillSentence: { de: { full: "Die Kinder lösen Knobelaufgaben und beschreiben ihre Denkschritte: Ich beobachte, ich vermute, ich ziehe den Schluss.", short: "Denkschritte beim Knobeln beschreiben." } },
});
