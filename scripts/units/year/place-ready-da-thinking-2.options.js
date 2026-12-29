'use strict';
// Tænkeopgaver, 2. klasse (2026-12-29). No year plan: the unit runs beside the mathematics of its weeks. See place-ready-units.js.
// copies that the substitute lessons of dansk and matematik do not use (they were live before this unit)
const OPT = {
  '2:find-differences': { prefer: ['find-fem-fejl-g2389-12'], titles: { 'G2-388': 'Find ti fejl' } },
};
const F = 'da-thinking', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
const MINE = LIST.units.filter((u) => u.grade === '2');
for (const u of MINE) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 2, ...(OPT[k] || {}) }; }
module.exports = { lists: [F], grade: '2', UNITS: Object.fromEntries(MINE.map((u) => [u.id, { endDays: 2 }])), OPT, PLANS: [] };
