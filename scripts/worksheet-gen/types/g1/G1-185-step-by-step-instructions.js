/** G1-185: Anna tarkka ohje, testaa ja korjaa (batch fi-math-1, Daily Teaching System, 2026-12-24; Finnish only, 1. luokka). Page: native/_fi-math-1-g1-b.js, mode 'tarkka-ohje'. */
'use strict';
const K = require('../_shared/native/_fi-math-1-kit.js');
const { PAGES } = require('../_shared/native/_fi-math-1-g1-b.js');
module.exports = {
  id: 'G1-185', slug: 'step-by-step-instructions', gradeBand: 'G1', assetClass: 'worksheet', exerciseType: 'read-and-do',
  themeAxis: { applicable: false }, onlyLocales: ['fi'], difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "Step-by-Step Instructions", instruction: "Draw what the instruction says. Then find the line that is wrong." }, fi: { title: "Anna tarkka ohje, testaa ja korjaa", instruction: "Piirrä ohjeen mukaan. Etsi sitten ohje, joka on väärin." } },
  skillSentence: { fi: { full: "Noudattaa vaiheittaista ohjetta ja kirjoittaa ohje, jota kaveri testaa.", short: "Noudattaa vaiheittaista ohjetta ja kirjoittaa ohje, jota kaveri testaa." } }, ageRangeByLocale: { fi: '6-8' },
  build: (args, ctx) => K.build(PAGES['G1-185'], args, ctx), levelSetWords: K.levelSetWords, verify: K.verify,
};
