'use strict';
// Matematica, classe prima (2026-12-29): ONE unit of it-math-1.json, the pairs of the numbers from 5 to 10 (package it-amici), the second Italian unit. UM2 takes the other 14 units
// (`only`) and the plan of the year. Every choice was made with the 67 live pages in view.
module.exports = {
  lists: ['it-math-1'], grade: '1', only: ['it1-mat-amici-del-10'], before: 'it1-mat-misure',
  UNITS: { 'it1-mat-amici-del-10': { endDays: 1 } },
  OPT: {
    'scompongo-il-5-e-il-6': { planDays: 2, tool: 'part-whole-frame', activity: 'chuffer.rail-decompose.k-oa-a-3', exitType: 'K-414' },
    'scompongo-il-7-e-l-8': { planDays: 2, tool: 'rekenrek', exitType: 'K-416' },
    'il-9-trovo-tutti-i-modi': { planDays: 2, exitType: 'K-417' },
    // G1-106 has one sheet only; the last sheet of the lesson is one more maze
    '1:make-10': { planDays: 2, tool: 'ten-frame', exitType: 'G1-427' },
    '1:number-walls': { planDays: 1 },
  },
  PLANS: [],   // the plan of the year comes with UM2
};
