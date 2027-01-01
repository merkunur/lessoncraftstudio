/** Italian substitute lessons, scienze and storia e geografia, classe prima: the lessons for any day of a third of the year (it-units-world-1, 2027-01-01). [kind, minutes, point, type]: autumn with what the class knows from the
 *  scuola dell'infanzia, winter with the units of autumn, spring with those of winter. */
'use strict';
const { pointOf } = require('./sub-pool.it-world-1.js');
const L = (s, t) => ['morning', s, 'logic', 'closing'].map((k, i) => [k, [10, 15, 10, 10][i], pointOf(t[i]), t[i]]);
module.exports = {
  typeCap: 4, capClosing: 4, late: 3,   // after matematica and italiano of the same class: they keep their pages
  LESSONS: {
    science: { early: L('science', ['K-097', 'K-964', 'K-205', 'K-420']), middle: L('science', ['K-322', 'G1-772', 'G1-065', 'K-426']), late: L('science', ['G1-363', 'G1-204', 'G1-637', 'K-967']) },
    social: { early: L('social', ['K-173', 'K-981', 'K-779', 'K-770']), middle: L('social', ['K-305', 'G1-084', 'G1-091', 'K-213']), late: L('social', ['K-105', 'G1-759', 'G1-191', 'K-716']) },
  },
};
