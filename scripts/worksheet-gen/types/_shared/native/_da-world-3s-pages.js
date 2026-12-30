/**
 * _da-world-3s-pages.js: the register of batch da-world-3s (Danish 3. klasse, historie, kristendomskundskab, samfund, sundhed, faerdsel and job).
 * NATIVE: types that exist and get a Danish page of their own. NEW: the seventeen types that no language had. The pages themselves (title,
 * instructions, what the class does, facts, the three levels) are in _da-world-3s-a.js to _da-world-3s-k.js, a file for a unit.
 */
'use strict';
const K = require('./_da-world-3s-kit.js'), fs = require('fs'), path = require('path');
const ALL = {};
for (const f of 'abcdefghijkl'.split('').map((x) => '_da-world-3s-' + x + '.js').filter((f) => fs.existsSync(path.join(__dirname, f)))) for (const p of require('./' + f)(K)) { if (ALL[p.id]) throw new Error('da-world-3s: twice ' + p.id); const i = p.title.indexOf(': '), two = p.title.length > 25 && i > 0 && i < 29 && p.title.length - i - 2 < 29; ALL[p.id] = { ...(two ? { lines: [p.title.slice(0, i + 1), p.title.slice(i + 2)] } : {}), ...p, full: p.but, short: p.but }; }
const NEW = Object.fromEntries(Object.entries(ALL).filter(([, p]) => p.slug).sort()), NATIVE = Object.fromEntries(Object.entries(ALL).filter(([, p]) => !p.slug).sort());
module.exports = { ALL, NATIVE, NEW };
