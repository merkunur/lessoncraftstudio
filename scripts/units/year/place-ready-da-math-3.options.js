'use strict';
// Matematik, 3. klasse (2026-12-29): 15 units, 91 lessons. See place-ready-units.js. Every choice was made with the pages in view.
const ONE = { planDays: 1 };
const OPT = {
  // 1. Tal til 1.000
  '3:thousand-bundled': { ...ONE },
  '3:mental-math-hundreds-tens': { tool: 'place-value-lab' },
  '2:round-to-ten': { tool: 'rounding-hill' },
  '3:rounding': { tool: 'rounding-hill' },
  // 2. Plus
  '2:column-method': { tool: 'exchange-machine' },
  '3:column-regrouping': { tool: 'exchange-machine' },
  'trecifret-plus-med-mente': { activity: 'place-value-regroup.add-compose-hundred.2-nbt-b-7' },
  '3:explain-written-addition': { ...ONE },
  // 3. Minus
  'minus-med-opstilling-veksl-en-tier': { ...ONE, tool: 'exchange-machine' },
  'minus-med-veksling-op-til-1': { tool: 'exchange-machine', activity: 'place-value-regroup.subtract-decompose.2-nbt-b-7' },
  'minus-hen-over-et-nul': { tool: 'exchange-machine', activity: 'place-value-regroup.subtract-decompose-hundred.2-nbt-b-7' },
  '3:choose-method-exact-or-estimate': { ...ONE },
  // 4. Tabellerne 2-5 og 10
  '3:mult-equal-groups': { activity: 'array.equal-groups.2-oa-c-4' },
  '3:mult-number-line': { ...ONE },
  '3:times-tables': { tool: 'baking-tray' },
  '5-tabellen-og-10-tabellen': { tool: 'baking-tray' },
  '3-tabellen': { tool: 'baking-tray' },
  '4-tabellen': { tool: 'folding-wall' },
  // 5. Tabellerne 6-9
  '6-tabellen-med-smarte-tricks': { tool: 'folding-wall' },
  '7-tabellen': { tool: 'folding-wall' },
  '8-tabellen': { tool: 'baking-tray' },
  '9-tabellen': { tool: 'folding-wall' },
  'brug-det-du-ved-tricks-i': { tool: 'folding-wall' },
  'del-et-svaert-gangestykke-op': { tool: 'folding-wall' },
  // 6. Division
  '3:division-repeated-subtraction': { ...ONE },
  '3:mult-div-relationship': {},
  'find-den-manglende-faktor': {},
  '3:division-remainder': { tool: 'lids', avoid: ['division-med-rest-svaer-sommer-g3380', 'division-med-rest-strand-g3380-2'] },
  '3:operation-words': { ...ONE },
  // 7. Statistik og chance
  '3:scaled-graphs': { avoid: ['diagrammer-svaer-strand-g3332'] },
  'naar-et-billede-betyder-fem': { ...ONE },
  '3:chance-more-likely': { tool: 'draw-bag' },
  '3:chance-experiments': {},
  // 8. Tid og temperatur
  '3:time-to-minute': { tool: 'learning-clock' },
  '3:time-12-24': { ...ONE, activity: 'clock-convert.12-24.2-md-c-7' },
  '3:thermometer': { ...ONE },
  // 9. Brøker
  'halve-tredjedele-og-fjerdedele': { tool: 'fraction-kitchen', activity: 'fractions.partition-thirds.2-g-a-3' },
  '3:partition-equal-areas': { ...ONE },
  '3:fraction-unit-build': { tool: 'fraction-kitchen' },
  // 10. Decimaltal
  '3:comma-notation-money-length': { tool: 'money-mat' },
  '3:add-subtract-prices': {},
  // 11. Længde og areal
  'millimeter-maal-og-tegn-praecist': { tool: 'ruler' },
  '3:perimeter': { tool: 'unroll-tape' },
  '3:same-perimeter': { ...ONE },
  '3:area-model': { tool: 'baking-tray' },
  '3:same-area': { ...ONE },
  // 12. Vægt og rumfang
  '3:weights-benchmarks-weighing': {},
  'aflaes-vaegt-og-maalebaeger': { tool: 'measurement-bench' },
  '3:volume-cubes': { ...ONE },
  // 13. Geometri
  '3:right-angles': { ...ONE, tool: 'shape-stretcher' },
  '3:classify-quadrilaterals': { tool: 'shape-stretcher' },
  '3:symmetry': { ...ONE, tool: 'folding-sheet' },
  'spejling-tegn-den-anden-halvdel': { tool: 'folding-sheet' },
  // 14. Mønstre
  '3:arithmetic-patterns': { tool: 'choral-counting' },
  '3:balance-equations': { ...ONE, tool: 'number-balance' },
  '3:parity-of-sums': { ...ONE },
  // 15. Store gangestykker
  'gang-med-tiere-4-30': { tool: 'baking-tray' },
  '3:multiply-in-steps': { tool: 'baking-tray' },
};
const F = 'da-math-3', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 2, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 2 }]));
module.exports = {
  lists: [F], grade: '3', UNITS, OPT,
  PLANS: [{
    id: 'plan-3-math', slug: 'aarsplan-matematik-3-klasse', grade: '3', subject: 'math',
    title: 'Matematik i 3. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for matematik i 3. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for matematik i 3. klasse: {units} forløb med tal til 1.000, opstilling, gangetabeller, division, brøker, decimaltal og areal fordelt på {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
