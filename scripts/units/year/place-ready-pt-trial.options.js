'use strict';
// Matemática, 1º ano (2026-12-30): TWO units of pt-math-1.json, the pairs of the numbers from 5 to 10 and the measures (package pt-trial), the first Brazilian units. UM2 takes the other
// units (`only`) and the plan of the year. Every choice was made with all live pages of the lessons in view.
module.exports = {
  lists: ['pt-math-1'], grade: '1', only: ['pt1-mat-amigos-do-10', 'pt1-mat-medidas'],
  UNITS: { 'pt1-mat-amigos-do-10': { endDays: 1 }, 'pt1-mat-medidas': { endDays: 2 } },
  OPT: {
    'separo-o-5-e-o-6': { planDays: 2, tool: 'part-whole-frame', activity: 'chuffer.rail-decompose.k-oa-a-3', exitType: 'K-414' },
    'separo-o-7-e-o-8': { planDays: 2, tool: 'rekenrek', exitType: 'K-416' },
    'o-9-acho-todos-os-jeitos': { planDays: 2, exitType: 'K-417' },
    // G1-106 has one sheet only; the last sheet of the lesson is one more maze
    '1:make-10': { planDays: 1, tool: 'ten-frame', exitType: 'G1-427' },
    // the harder sheets hide a part of 11 to 16: numbers of the second half of the year. One easier sheet shows the Fourth of July
    'quantas-estao-escondidas': { planDays: 1, noHard: ['K-457'], avoid: ['decomposicao-de-numeros-facil-4-de-julho-k457-5'] },
    '1:number-walls': { planDays: 1 },
    '1:measure-length-units': { planDays: 1 },
    'K:compare-with-a-strip': { planDays: 1 },
    'palmos-pes-e-passos-primeiro-estimo': { planDays: 2, tool: 'unit-handle' },
    // no snow, no Easter and no Fourth of July in a Brazilian October
    'meco-sem-deixar-espaco': { planDays: 2, tool: 'measurement-bench', activity: 'lay-units.measure.1-md-a-2', exitType: 'G1-574', avoid: ['medidas-inverno-g1139-3', 'medidas-pascoa-pb-g1139-6', 'medidas-facil-4-de-julho-g1139-5'] },
    '1:compare-weights': { planDays: 1 },
    // “cabe mais, cabe menos” stands in EF01MA15 itself: the lesson teaches it, the row of the kindergarten point only prepares it
    'K:which-holds-more': { planDays: 1, standards: ['EF01MA15'], standardsRel: { EF01MA15: 'teaches' } },
  },
  PLANS: [],   // the plan of the year comes with UM2 (a plan has at least 3 units)
};
