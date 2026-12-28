/**
 * _da-lit-k-sider.js: all native pages of batch da-lit-k in one list. build() makes one level with its page for the adult.
 */
'use strict';
const fs = require('fs'), path = require('path');
const K = require('./_da-lit-k-kit.js');
const { side } = require('./_da-lit-k-deler.js');
const ALL = {};
for (const part of ['a', 'b', 'c', 'd', 'e', 'f']) if (fs.existsSync(path.join(__dirname, `_da-lit-k-sider-${part}.js`))) for (const [id, p] of Object.entries(require(`./_da-lit-k-sider-${part}.js`))) { if (ALL[id]) throw new Error('da-lit-k: two pages for ' + id); ALL[id] = { id, ...p }; }
const build = (id, difficulty, ctx) => K.root(ALL[id].mode, (lv, rng, c) => side(ALL[id], lv, rng, c), difficulty, ctx);
module.exports = { ALL, NATIVE: ALL, build };
