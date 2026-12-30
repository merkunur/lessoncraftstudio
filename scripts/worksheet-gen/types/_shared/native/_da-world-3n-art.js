/**
 * _da-world-3n-art.js: the drawings of the Danish 3. klasse pages of natur/teknologi (batch da-world-3n, Daily Teaching System,
 * 2026-12-30). OWN: single things (100 x 100 units), SC: scenes (160 x 120 units), big: wide drawings and maps ({ vb, fn }).
 * `nl`, `no3` and `fi` are the drawings of the Dutch, Norwegian and Finnish class 3 pages; their words are put into Danish by no() or by
 * _da-world-3n-ord.js. The maps are drawn from data/sach/da-world-3n-geo.js (Natural Earth, public domain). Pure functions.
 */
'use strict';
const nl = require('./_nl-world-3-art.js'), no3 = require('./_no-world-3-art.js'), fi = require('./_fi-world-3s-art.js');
const D = { ...nl, nl, no3, fi, OWN: {}, SC: {}, big: {}, no: no3.no };
module.exports = D;
for (const f of ['1', '2', '3']) { const p = './_da-world-3n-art' + f + '.js'; if (require('fs').existsSync(require('path').join(__dirname, p))) require(p); }
