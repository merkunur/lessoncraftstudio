/** G3-154: When a Double Consonant Becomes Single (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-rettskriving#4). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-154', slug: 'double-consonant-lost-before-ending-norwegian', exerciseType: 'spelling-rules',
  i18n: { en: { title: "When a Double Consonant Becomes Single", instruction: "Find the word that is spelled right." }, no: { title: "Kalle og kalte: når dobbel konsonant blir enkel", instruction: "Finn ordet som er skrevet riktig." } },
  skillSentence: { no: { full: "Eleven lærer at to like konsonanter blir til én når det kommer en ny konsonant rett etter, og bruker regelen i setninger.", short: "Skrive ord som spilte, sykler og grønt." } },
});
