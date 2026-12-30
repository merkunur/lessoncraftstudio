'use strict';
// Matemáticas, primer grado (2026-12-30): TWO units of es-math-1.json, the first Mexican units (package es-trial): the pairs of the numbers to 10 (autumn) and measuring (April).
// The other units of the list belong to UM2, whose options name `only` (its own units) and the plan of the year (it may name these two). Every choice was made with the pages in view.
module.exports = {
  lists: ['es-math-1'], grade: '1', only: ['es1-mat-parejas-10', 'es1-mat-medir'],
  UNITS: {   // the list says “lecciones” and “fichas”; the site and TERMS.es.md say “sesiones” and “hojas”
    'es1-mat-parejas-10': { endDays: 1, metaTitle: 'Amigos del 10 primer grado: hojas para imprimir', metaDescription: 'Los amigos del 10 en primer grado: {L} sesiones en {W} semanas para separar los números del 5 al 9, hallar lo que falta para 10 y armar pirámides.' },
    'es1-mat-medir': { endDays: 1, metaDescription: 'Medir en primer grado: {L} sesiones en {W} semanas para comparar largos con un listón, con cuartas y con clips, y pesos con los brazos y la balanza.' },
  },
  OPT: {
    'separo-el-5-y-el-6': { planDays: 2, tool: 'part-whole-frame', activity: 'chuffer.rail-decompose.k-oa-a-3', exitType: 'K-414' },
    'separo-el-7-y-el-8': { planDays: 2, tool: 'rekenrek', exitType: 'K-416' },
    'el-9-encuentro-todas-las-maneras': { planDays: 2, activity: 'clunks-lost-lunch.make-total.k-oa-a-3', exitType: 'K-417' },
    // G1-106 has one sheet only; the last sheet of the lesson is one more maze
    '1:make-10': { planDays: 2, tool: 'ten-frame', activity: 'numberbond.make-ten.k-oa-a-4', exitType: 'G1-427' },
    'cuantos-estan-escondidos': { planDays: 1 },
    '1:number-walls': { planDays: 1 },
    '1:measure-length-units': { planDays: 1, activity: 'seriation.compare-length.1-md-a-1' },
    'K:compare-with-a-strip': { planDays: 1 },
    'cuartas-pies-y-pasos-primero-estimo': { planDays: 2, tool: 'unit-handle' },
    // the ribbons are the aim of the lesson: the last sheet is one more of them
    'mido-sin-dejar-huecos': { planDays: 2, tool: 'measurement-bench', activity: 'lay-units.measure.1-md-a-2', exitType: 'G1-574' },
    '1:units-give-different-numbers': { planDays: 1 },
    'K:heavy-light': { planDays: 1 },
    '1:compare-weights': { planDays: 1 },
  },
  PLANS: [],   // the plan of the year comes with UM2 (a plan has at least 3 units)
};
