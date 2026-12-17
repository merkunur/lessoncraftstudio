/** G2-961 — Rechenfragen finden und Sachaufgaben erfinden (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'rechenfragen'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G2-961", slug: "finding-maths-questions-and-making-up-word-problems", mode: "rechenfragen", band: "G2", exerciseType: "word-problems",
  i18n: { en: { title: "Finding maths questions and making up word problems (German)", instruction: "Circle which questions you can answer by calculating. Work it out. Write your own maths question." } },
});
