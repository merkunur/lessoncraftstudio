'use strict';
// Tænkeopgaver, 3. klasse (2026-12-29). No year plan: the unit runs beside the mathematics of its weeks. See place-ready-units.js.
const OPT = { '3:two-attribute-sort': { tool: 'sorting-hoops' } };
const F = 'da-thinking', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
const MINE = LIST.units.filter((u) => u.grade === '3');
for (const u of MINE) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 2, ...(OPT[k] || {}) }; }
module.exports = { lists: [F], grade: '3', UNITS: Object.fromEntries(MINE.map((u) => [u.id, { endDays: 2 }])), OPT, PLANS: [] };
