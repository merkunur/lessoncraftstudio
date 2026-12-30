/**
 * es.trial.js: the Mexican pages of five worksheet types that exist in another language (batch es-trial, Daily Teaching System, 2026-12-30):
 * the unit es1-mat-medir of primer grado (listón, cuartas, clips y frijoles, brazos, balanza). Page code: _es-trial-medir.js, kit
 * _es-trial-kit.js, words data/math/es-trial-medir.js. GOAL: the class of the page and what the child learns to do. Gate: qa/verify-es-trial.js.
 */
'use strict';
const K = require('./_es-trial-kit.js');
const { PAGES } = require('./_es-trial-medir.js');
const GOAL = {
  'K-164': ['6-8', 'Comparar la longitud de cosas que no se pueden juntar usando un listón.'],
  'G1-675': ['6-8', 'Estimar una longitud y medirla con cuartas, pies y pasos.'],
  'G1-676': ['6-8', 'Explicar por qué una misma cosa da números distintos con unidades distintas.'],
  'K-165': ['6-8', 'Comparar el peso de dos cosas cargando una en cada mano.'],
  'G1-911': ['6-8', 'Leer una balanza de dos platos y ordenar cosas por su peso.'],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));
