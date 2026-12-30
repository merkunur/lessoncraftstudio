/** Brazilian substitute lessons, matemática, 1º ano: the lessons for any day of the beginning, the middle or the end of the school year (pt-units-trial, 2026-12-30). Only sheets that no
 *  lesson of pt-math-1.json hands out. UM2 takes this file over (weeks, caps; beforePlan goes out when the plan of the year is placed). [kind, minutes, point, type] */
'use strict';
module.exports = {
  beforePlan: true,
  LESSONS: { math: {
    early: [['morning', 10, 'K:matrix-logic', 'K-068'], ['math', 15, 'K:compare-groups', 'K-641'], ['numbers', 10, 'K:count-sides', 'K-075'], ['closing', 10, '1:mazes', 'G1-423']],
    middle: [['morning', 10, '1:picture-sudoku', 'G1-158'], ['math', 15, 'K:count-on', 'K-444'], ['numbers', 10, 'K:take-away', 'K-451'], ['closing', 10, 'K:dot-to-dot-sequence', 'K-285']],
    late: [['morning', 10, '1:logic-picture-clues', 'G1-349'], ['math', 15, '1:true-false-equations', 'G1-443'], ['numbers', 10, '1:number-walls', 'G1-246'], ['closing', 10, '1:mazes', 'G1-421']],
  } },
};
