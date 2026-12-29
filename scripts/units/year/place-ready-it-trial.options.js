'use strict';
// Matematica, classe prima (2026-12-29): ONE unit of it-math-1.json, the measures (package it-trial). The other 15 units of the list belong to UM2, whose
// options name `only` (its own units) and the plan of the year (it may name it1-mat-misure). Every choice was made with the pages in view.
module.exports = {
  lists: ['it-math-1'], grade: '1', only: ['it1-mat-misure'],
  UNITS: { 'it1-mat-misure': { endDays: 2 } },
  OPT: {
    '1:measure-length-units': { planDays: 2, tool: 'unit-handle' },
    // the ribbons are the aim of the lesson: the last sheet is one more of them
    'misuro-senza-spazi-e-senza-sovrapposizioni': { planDays: 2, tool: 'measurement-bench', activity: 'lay-units.measure.1-md-a-2', exitType: 'G1-574' },
    'il-righello-centimetri': { planDays: 2 },
    '1:metre-and-centimetre': { planDays: 1 },
    '1:compare-weights': { planDays: 1 },
  },
  PLANS: [],   // the plan of the year comes with UM2 (a plan has at least 3 units)
};
