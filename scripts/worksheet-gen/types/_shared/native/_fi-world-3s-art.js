/**
 * _fi-world-3s-art.js: the drawings of the Finnish 3. luokka pages of ympäristöoppi (batch fi-world-3s, Daily Teaching System,
 * 2026-12-25). OWN: single things (100 x 100 units), SC: scenes (160 x 120 units), big: wide drawings and maps ({ vb, fn }).
 * `nl` and `no3` are the drawings of _nl-world-3-art*.js and _no-world-3-art*.js. The maps are drawn from
 * data/sach/fi-world-3s-geo.js (Tilastokeskus CC BY 4.0, Natural Earth). Pure functions.
 */
'use strict';
const nl = require('./_nl-world-3-art.js'), no3 = require('./_no-world-3-art.js');
const D = { ...nl, nl, no3, OWN: {}, SC: {}, big: {}, no: no3.no };
module.exports = D;
require('./_fi-world-3s-art1.js');
require('./_fi-world-3s-art2.js');
require('./_fi-world-3s-art3.js');
require('./_fi-world-3s-art4.js');
