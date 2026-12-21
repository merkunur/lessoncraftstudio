/** G3-210 — Wir programmieren: Befehle für den Roboter (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'programm'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-210", slug: "we-program-commands-for-the-robot", mode: "programm", band: "G3", exerciseType: "logic-puzzles",
  i18n: { en: { title: "We Program: Commands for the Robot (German)", instruction: "Follow the programs. Tick where the robot arrives and which program leads to the star." } },
  skillSentence: { de: { full: "Die Kinder lesen und schreiben Pfeilprogramme für einen Roboter auf einem Feld, führen sie aus und finden einen falschen Befehl.", short: "Eine Befehlsfolge programmieren." } },
});
