/** Mexican substitute lessons, matemáticas, primer grado: the lessons for any day of a third of the year (es-units-trial, 2026-12-30). Only sheets that no lesson of es-math-1.json hands
 *  out; each revises something that every class has had by then. UM2 takes this file over (weeks, caps; beforePlan goes out when the plan of the year is placed). [kind, minutes, point, type] */
'use strict';
module.exports = {
  beforePlan: true,
  LESSONS: { math: {
    early: [['morning', 10, 'K:matrix-logic', 'K-068'], ['math', 15, 'K:count-forward-missing', 'K-019'], ['numbers', 10, 'K:compare-groups', 'K-641'], ['closing', 10, '1:mazes', 'G1-423']],
    middle: [['morning', 10, '1:picture-sudoku', 'G1-158'], ['math', 15, '1:fluency-within-20', 'G1-214'], ['numbers', 10, 'K:count-forward-missing', 'K-020'], ['closing', 10, 'K:dot-to-dot-sequence', 'K-285']],
    late: [['morning', 10, '1:picture-analogies', 'G1-157'], ['math', 15, '1:true-false-equations', 'G1-443'], ['numbers', 10, '1:bar-graphs', 'G1-144'], ['closing', 10, '1:mazes', 'G1-421']],
  } },
};
