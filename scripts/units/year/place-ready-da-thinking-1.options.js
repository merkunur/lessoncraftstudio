'use strict';
// Tænkeopgaver, 1. klasse (2026-12-29). No year plan: the unit runs beside the mathematics of its weeks. See place-ready-units.js.
// copies that the substitute lessons of dansk and matematik do not use (they were live before this unit)
const OPT = {
  '1:find-the-differences': { prefer: ['find-fem-fejl-g1413-17', 'find-fem-fejl-g1413-15', 'find-fem-fejl-g1413-16', 'find-fem-fejl-g1415-12'] },
  '1:mazes': { prefer: ['labyrintopgaver-g1422-7'], titles: { 'G1-422': 'Find den korteste vej' } },
  '1:picture-sudoku': { avoid: ['visuel-logik-let-vinter-g1158'] },};
const F = 'da-thinking', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
const MINE = LIST.units.filter((u) => u.grade === '1');
for (const u of MINE) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 2, ...(OPT[k] || {}) }; }
module.exports = { lists: [F], grade: '1', UNITS: Object.fromEntries(MINE.map((u) => [u.id, { endDays: 2 }])), OPT, PLANS: [] };
