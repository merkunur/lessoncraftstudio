/**
 * _no-world-k-art.js: what batch no-world-k drew itself: SC = scenes (160 x 120), OBJ = things (100 x 100). Every entry is a
 * function of the text behind '#' in a picture key. A key may stand in one part only.
 */
'use strict';
const fs = require('fs'), path = require('path');
const PARTS = [1, 2, 3, 4, 5].filter((i) => fs.existsSync(path.join(__dirname, `_no-world-k-art-${i}.js`))).map((i) => require(`./_no-world-k-art-${i}.js`));
const SEEN = {};
PARTS.forEach((q, i) => ['SC', 'OBJ'].forEach((s) => Object.keys(q[s] || {}).forEach((k) => { if (SEEN[k] !== undefined) throw new Error(`no-world-k art: ${k} is drawn in part ${SEEN[k] + 1} and in part ${i + 1}`); SEEN[k] = i; })));
module.exports = { SC: Object.assign({}, ...PARTS.map((q) => q.SC)), OBJ: Object.assign({}, ...PARTS.map((q) => q.OBJ)) };
