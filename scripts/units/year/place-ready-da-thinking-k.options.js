'use strict';
// Tænkeopgaver, børnehaveklassen (2026-12-29). No year plan: the unit runs beside the mathematics of its weeks. See place-ready-units.js.
// copies that the substitute lessons of dansk and matematik do not use (they were live before this unit)
const OPT = {
  'K:spot-the-difference': { prefer: ['find-fem-fejl-k397-19', 'find-fem-fejl-k399-14'] },
  'K:shadow-closure': { prefer: ['find-forskellen-morgenmad-k069-5'] },
  'K:mazes': { prefer: ['labyrintopgaver-k405-17', 'labyrintopgaver-k405-15', 'labyrintopgaver-k405-16', 'labyrintopgaver-let-k406-5', 'labyrintopgaver-svaer-k406-13'], titles: { 'K-405': 'Find vej i labyrinten', 'K-406': 'Følg den brede vej' } },
};
const F = 'da-thinking', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
const MINE = LIST.units.filter((u) => u.grade === 'K');
for (const u of MINE) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 1, ...(OPT[k] || {}) }; }
module.exports = { lists: [F], grade: 'K', UNITS: Object.fromEntries(MINE.map((u) => [u.id, { endDays: 1 }])), OPT, PLANS: [] };
