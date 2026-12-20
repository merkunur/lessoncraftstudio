/** K-181 — Würfeln mit Strichliste: Welche Zahl kommt öfter? (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'wuerfelrunden'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "K-181", slug: "dice-and-tally-marks-which-number-comes-up-more-often", mode: "wuerfelrunden", band: "K", exerciseType: "tally-counting",
  i18n: { en: { title: "Dice and tally marks: which number comes up more often? (German)", instruction: "Compare Mia's and Ben's tally marks. Then roll 20 times yourself and make tally marks." } },
  skill: { full: "Die Kinder würfeln, führen eine Strichliste und finden heraus, welche Zahl am häufigsten kam.", short: "Würfeln, Striche machen und vergleichen." },
});
