/**
 * _fr-world-3-art.js: every drawing of batch fr-world-3 (French CE2) in one place. OWN: things (100 x 100 units) · SC: scenes (160 x 120)
 * · the rest: wide drawings and maps, functions that return the inner markup of their own frame.
 */
'use strict';
const fs = require('fs'), path = require('path'), OWN = {}, SC = {}, out = {};
for (const n of ['map', 'sci', 'sci2', 'sci3', 'soc', 'soc2', 'soc3', 'soc4', 'soc5', 'lieux', 'rev']) { const f = path.join(__dirname, `_fr-world-3-art-${n}.js`); if (!fs.existsSync(f)) continue; const m = require(f); for (const [k, v] of Object.entries(m)) { if (k === 'OWN' || k === 'SC') { for (const [a, b] of Object.entries(v)) { if (OWN[a] || SC[a]) throw new Error('fr-world-3-art: twice ' + a); (k === 'OWN' ? OWN : SC)[a] = b; } } else out[k] = v; } }
module.exports = { ...out, OWN, SC };
