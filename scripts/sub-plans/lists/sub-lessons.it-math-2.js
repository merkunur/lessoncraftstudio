/** Italian substitute lessons, matematica, classe seconda: the lessons for any day of a third of the year (it-units-math-2, 2027-01-01). Each third asks only what was taught before it begins (autumn: classe prima; winter,
 *  from week 12: the first three units; spring, from week 23: multiplication, charts). [kind, minutes, point, type] */
'use strict';
module.exports = {
  typeCap: 4, capClosing: 4, late: true,   // late: the packs of classe prima are live and keep their pages
 
  LESSONS: { math: {
    early: [['morning', 10, '1:picture-sudoku', 'G1-471'], ['math', 15, '1:fluency-within-20', 'G1-561'], ['numbers', 10, '1:hundreds-chart', 'G1-129'], ['closing', 10, '1:mazes', 'G1-424']],
    middle: [['morning', 10, '1:doubles-halves', 'G1-451'], ['math', 15, '1:mental-math-to-100', 'G2-504'], ['numbers', 10, '2:odd-even', 'G2-352'], ['closing', 10, '1:mazes', 'G1-425']],
    late: [['morning', 10, '2:logic-grid', 'G2-345'], ['math', 15, '2:equal-groups-times', 'G2-210'], ['numbers', 10, '2:bar-graphs', 'G2-237'], ['closing', 10, '2:skip-count-5-10-100', 'G2-392']],
  } },
};
