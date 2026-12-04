/** G1-304 — Write the Word: Every Clue. nt20-B-VAR variation of G1-244. */
'use strict';
const base = require('./G1-244-write-the-word.js');
// One object for all three levels: the waves ship d2 only, so a face must
// render identically whichever level is asked for. Spreading the base entry
// (not a JSON literal) carries function-valued params through intact.
const D = { ...base.difficulty[2], ...{"bank":true,"starter":true,"boxes":true,"cards":6,"cols":2,"rows":3,"maxLetters":9} };
module.exports = {
  ...base,
  id: 'G1-304',
  slug: 'write-the-word-every-clue',
  // Level Set 2026-10-03: real easier / harder levels (level 2 = the published config); PDF only
  // level 3 (2026-12-04, the makers' collision gate): 8 cards under a word bank leave a 124 px card — the picture (64 px),
  // the gap (8) and the line (201) fit the card, and the row starts 18 px in, so no picture sits under the card's badge
  difficulty: { 1: { ...D, cards: 4, cols: 1, rows: 4, maxLetters: 5, pic: 120, glyphH: 40, rulingW: 380 }, 2: D, 3: { ...D, cards: 8, rows: 4, maxLetters: 12, pic: 64, gap: 8, rowPad: 18, rulingW: 201 } },
  i18n: { en: { title: "Write the Word: Every Clue", instruction: "Write each word using the bank, the boxes and the first letter." } },
};
