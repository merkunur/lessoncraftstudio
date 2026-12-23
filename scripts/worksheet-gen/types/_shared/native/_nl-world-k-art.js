/**
 * _nl-world-k-art.js: what batch nl-world-k drew itself: SC = scenes (160 x 120), OBJ = things (100 x 100). Every entry is a
 * function of the text behind '#' in a picture key.
 */
'use strict';
const PARTS = [require('./_nl-world-k-art-1.js'), require('./_nl-world-k-art-2.js'), require('./_nl-world-k-art-3.js'), require('./_nl-world-k-art-4.js'), require('./_nl-world-k-art-5.js'), require('./_nl-world-k-art-6.js')];
// A later part may redraw a key on purpose only (it then calls the older drawing); any other double name would silently change another page.
const OPNIEUW = new Set(['heel', 'groei', 'kerk', 'zwemtas']), GEZIEN = {};
PARTS.forEach((q, i) => ['SC', 'OBJ'].forEach((s) => Object.keys(q[s] || {}).forEach((k) => { if (GEZIEN[k] !== undefined && !OPNIEUW.has(k)) throw new Error(`nl-world-k art: ${k} is drawn in part ${GEZIEN[k] + 1} and in part ${i + 1}`); GEZIEN[k] = i; })));
module.exports = { SC: Object.assign({}, ...PARTS.map((q) => q.SC)), OBJ: Object.assign({}, ...PARTS.map((q) => q.OBJ)), big: Object.assign({}, ...PARTS.map((q) => q.big || {})) };
