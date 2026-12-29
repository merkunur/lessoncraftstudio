/**
 * it.trial.js: the Italian pages of four worksheet types that exist in another language (batch it-trial, Daily Teaching System, 2026-12-29):
 * the unit it1-mat-misure of classe prima (spanne, righello, metro, bilancia). Page code: _it-trial-misure.js, kit _it-trial-kit.js,
 * words data/math/it-trial-misure.js. GOAL: the class of the page and what the child learns to do. Gate: qa/verify-it-trial.js.
 */
'use strict';
const K = require('./_it-trial-kit.js');
const { PAGES } = require('./_it-trial-misure.js');
const GOAL = {
  'G1-675': ['6-8', 'Stimare una lunghezza e misurarla con spanne, piedi e passi.'],
  'G1-910': ['6-8', 'Misurare e disegnare segmenti con il righello in centimetri interi.'],
  'G1-909': ['6-8', 'Scegliere tra metro e centimetro e riconoscere una misura possibile.'],
  'G1-911': ['6-8', 'Leggere una bilancia a due piatti e ordinare gli oggetti per peso.'],
};
module.exports = Object.fromEntries(Object.entries(GOAL).map(([id, [age, goal]]) => [id, K.entry(PAGES[id], age, goal)]));
