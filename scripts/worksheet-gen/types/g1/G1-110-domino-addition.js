/** G1-110 — Domino Math (array-tasks factory, mode domino-add) */
'use strict';
const { makeArrayType } = require('../_shared/array-tasks.js');
module.exports = Object.assign(makeArrayType({
  id: 'G1-110', slug: 'domino-addition', mode: 'domino-add',  gradeBand: 'G1',
  i18n: { en: { title: 'Domino Math', instruction: 'Count both sides of the domino. Write the sum.' } },
}), {
  // (fi, 2026-12-25) the sentence of the family (kertolasku) is not true of this page
  skillSentence: { fi: { short: 'Harjoittaa yhteenlaskua dominoilla.', full: 'Dominon kahden puolen laskeminen yhteen harjoittaa yhteenlaskua kuvan avulla.' } },
});
