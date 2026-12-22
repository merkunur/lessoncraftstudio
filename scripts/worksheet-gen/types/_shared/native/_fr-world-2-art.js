/**
 * _fr-world-2-art.js: every drawing of batch fr-world-2 (French CE1, sciences, histoire, géographie, EMC) in one place.
 * OWN: things (100 x 100 units) · SC: scenes (160 x 120 units) · the rest: wide drawings of one page, functions that return
 * the inner markup of their own frame. Pure functions; the strokes and the people are those of the Swedish and CP batches.
 */
'use strict';
const A = require('./_fr-world-2-art-sci.js'), B = require('./_fr-world-2-art-soc.js');
for (const k of Object.keys(B.OWN)) if (A.OWN[k]) throw new Error('fr-world-2-art: twice ' + k);
for (const k of Object.keys(B.SC)) if (A.SC[k]) throw new Error('fr-world-2-art: twice ' + k);
module.exports = { ...A, ...B, OWN: { ...A.OWN, ...B.OWN }, SC: { ...A.SC, ...B.SC } };
