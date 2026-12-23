/**
 * _no-world-3-pages.js: the register of batch no-world-3 (Norwegian 3. trinn: naturfag, samfunnsfag, KRLE, mat og helse and
 * livsmestring). NATIVE: types that exist and get a Norwegian page of their own. NEW: G3-083 to G3-100, which no language had. The
 * pages themselves (title, instructions, what the class does, facts, the three levels) are in _no-world-3-nat-*.js,
 * _no-world-3-sam-*.js and _no-world-3-krle-*.js.
 */
'use strict';
const K = require('./_no-world-3-kit.js');
const ALL = {};
for (const f of ['nat-a', 'nat-b', 'nat-c', 'nat-d', 'nat-e', 'sam-a', 'sam-b', 'sam-c', 'sam-d', 'sam-e', 'krle-a', 'krle-b'].map((x) => './_no-world-3-' + x + '.js').filter((f) => require('fs').existsSync(require('path').join(__dirname, f))).map((f) => require(f))) for (const p of f(K)) { if (ALL[p.id]) throw new Error('no-world-3: twice ' + p.id); ALL[p.id] = { ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
