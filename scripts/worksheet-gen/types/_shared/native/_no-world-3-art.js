/**
 * _no-world-3-art.js: the drawings of the Norwegian 3. trinn pages of naturfag, samfunnsfag and KRLE (batch no-world-3, Daily
 * Teaching System, 2026-12-23). OWN: single things (100 x 100 units), SC: scenes (160 x 120 units), big: wide drawings and maps
 * ({ vb, fn }). `nl` is the art of _nl-world-3-art*.js; its wide drawings are printed with Norwegian words through no(). Pure functions.
 */
'use strict';
const nl = require('./_nl-world-3-art.js');
const D = { ...nl, nl, OWN: {}, SC: {}, big: {} };
/** the markup of a sister drawing with its words changed; every pair has to be found */
D.no = (html, pairs) => pairs.reduce((t, [a, b]) => { if (!t.includes('>' + a + '<')) throw new Error('no-world-3: the drawing has no word ' + a); return t.split('>' + a + '<').join('>' + b + '<'); }, html);
module.exports = D;
for (const f of ['1', '2', '3', '4', '5']) { const p = './_no-world-3-art' + f + '.js'; if (require('fs').existsSync(require('path').join(__dirname, p))) require(p); }
