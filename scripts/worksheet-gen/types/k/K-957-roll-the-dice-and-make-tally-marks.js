/** K-957 — Würfeln und Striche machen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'wuerfelstriche'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "K-957", slug: "roll-the-dice-and-make-tally-marks", mode: "wuerfelstriche", band: "K", exerciseType: "tally-counting",
  i18n: { en: { title: "Roll the dice and make tally marks (German)", instruction: "Read Lena’s tally chart and circle how often each number came up. Then roll 20 times and make a mark for each roll." } },
});
