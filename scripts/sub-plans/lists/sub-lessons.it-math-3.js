/** Italian substitute lessons, matematica, classe terza: the lessons for any day of a third of the year (it-units-math-3, 2027-01-01). Each third asks only what was taught before it begins (autumn: classe seconda; winter,
 *  from week 12: numbers to 1.000, columns, tables; spring, from week 23: multiplication and division in columns). [kind, minutes, point, type] */
'use strict';
module.exports = {
  typeCap: 4, capClosing: 4, late: 3,   // late: the packs of classe prima and seconda and those of italiano are live and keep their pages
 
  LESSONS: { math: {
    early: [['morning', 10, '3:latin-square-sudoku', 'G3-471'], ['math', 15, '2:two-step-word-problems', 'G2-511'], ['numbers', 10, '2:calendar', 'G2-296'], ['closing', 10, '1:find-the-differences', 'G1-412']],
    middle: [['morning', 10, '3:latin-square-sudoku', 'G3-348'], ['math', 15, '3:column-regrouping', 'G3-361'], ['numbers', 10, '3:rounding', 'G3-388'], ['closing', 10, '1:mazes', 'G1-424']],
    late: [['morning', 10, '2:logic-grid', 'G2-344'], ['math', 15, '3:muldiv-word-problems', 'G3-376'], ['numbers', 10, '3:commutative', 'G3-314'], ['closing', 10, '1:mazes', 'G1-425']],
  } },
};
