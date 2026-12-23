/** G3-152: Four Norwegian Past Tense Endings (Batch no-lit-3, Daily Teaching System, 2026-12-22; Norwegian 3. trinn, the lesson no3-nor-verb#3). types/_shared/no-lit-3-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-3-new.js');

module.exports = makeType({
  id: 'G3-152', slug: 'past-tense-endings-et-te-de-dde-norwegian', exerciseType: 'verb-forms',
  i18n: { en: { title: "Four Norwegian Past Tense Endings", instruction: "Which ending does the verb have?" }, no: { title: "Hoppet, leste, levde, bodde: fire endelser i preteritum", instruction: "Hvilken ending har verbet? Sett ring." } },
  skillSentence: { no: { full: "Eleven skriver regelmessige verb i preteritum med -et, -te, -de og -dde og skriver en liten tekst om fra nåtid til fortid.", short: "Skrive verb i fortid med riktig ending." } },
});
