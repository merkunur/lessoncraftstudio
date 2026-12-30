/**
 * pt.trial.js: the Brazilian pages of four worksheet types that exist in another language (batch pt-trial, Daily Teaching System, 2026-12-30):
 * the unit pt1-mat-medidas of the 1º ano (tira de papel, palmos, balança, capacidade). Page code: _pt-trial-medidas.js, kit _pt-trial-kit.js,
 * words data/math/pt-trial-medidas.js. GOAL: the class of the page and what the child learns to do. Gate: qa/verify-pt-trial.js.
 */
'use strict';
const K = require('./_pt-trial-kit.js');
const { PAGES } = require('./_pt-trial-medidas.js');
const GOAL = {
  'K-164': ['6-8', 'Comparar dois ou mais comprimentos com uma tira de papel marcada.'],
  'G1-675': ['6-8', 'Estimar um comprimento e medir com palmos, pés e passos.'],
  'G1-911': ['6-8', 'Ler uma balança de dois pratos e ordenar objetos pela massa.'],
  'K-885': ['6-8', 'Comparar a capacidade de recipientes contando xícaras e copos de água.'],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));
