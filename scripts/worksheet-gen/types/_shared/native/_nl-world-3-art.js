/**
 * _nl-world-3-art.js: the drawings of the Dutch groep 5 pages of oriëntatie op jezelf en de wereld (batch nl-world-3, Daily
 * Teaching System, 2026-12-22). OWN: single things (100 x 100 units), SC: scenes (160 x 120 units), in the files -art1 and
 * -art2; the maps and the wide drawings stand in -art3 and are drawn from data/sach/nl-world-3-geo.js. Pure functions.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const N2 = require('./_nl-world-2-art.js');
const M = require('./_fr-world-1-art.js');
const { R, E, L, F, G, OUT } = A;
const TX = (x, y, t, size, c = OUT, an = 'middle', w = 700) => `<text x="${A.f1(x)}" y="${A.f1(y)}" text-anchor="${an}" font-family="'Nunito',sans-serif" font-weight="${w}" font-size="${size}" fill="${c}">${t}</text>`;
/** a letter or a number in a round badge, with a line to the thing it names */
const mark = (x, y, t, px, py, r = 12) => (px !== undefined ? L(`M${x},${y} L${px},${py}`, OUT, 1.8) + E(px, py, 2.6, 2.6, OUT, 0) : '') + E(x, y, r, r, '#FFFFFF', 2) + `<text x="${x}" y="${y + r * 0.42}" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="${Math.round(r * 1.25)}" fill="${OUT}">${t}</text>`;
const D = { R, E, L, F, G, TX, OUT, mark, f1: A.f1, rot: N2.rot, range: N2.range, waves: N2.waves, C: M.C, OWN: {}, SC: {}, big: {} };
module.exports = D;
require('./_nl-world-3-art1.js');
require('./_nl-world-3-art2.js');
require('./_nl-world-3-art3.js');
