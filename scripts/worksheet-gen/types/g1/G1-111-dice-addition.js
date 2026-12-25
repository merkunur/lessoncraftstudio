/** G1-111 — Roll and Add (array-tasks factory, mode dice-add) */
'use strict';
const { makeArrayType } = require('../_shared/array-tasks.js');
module.exports = Object.assign(makeArrayType({
  id: 'G1-111', slug: 'dice-addition', mode: 'dice-add',  gradeBand: 'G1',
  i18n: { en: { title: 'Roll and Add', instruction: 'Count the dots on both dice. Write the sum.' } },
}), {
  // (fi, 2026-12-25) the sentence of the family (kertolasku) is not true of this page
  skillSentence: { fi: { short: 'Harjoittaa yhteenlaskua nopilla.', full: 'Kahden nopan pisteiden laskeminen yhteen harjoittaa yhteenlaskua kuvan avulla.' } },
});
