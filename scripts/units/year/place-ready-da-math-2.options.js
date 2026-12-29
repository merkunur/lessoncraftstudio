'use strict';
// Matematik, 2. klasse (2026-12-29): 13 units, 84 lessons. See place-ready-units.js. Every choice was made with the pages in view.
const OPT = {
  // 1. Tallene til 100
  'kan-du-det-endnu-plus-og': { tool: 'rekenrek', activity: 'ten-stones.add-sub-within-20.1-oa-c-6' },
  'det-dobbelte-og-det-halve-til': { tool: 'doubling-mirror' },
  '2:bundle-ten-ones': { tool: 'counting-cups', activity: 'bundle-bot.bundle-machine.1-nbt-b-2-a' },
  'tal-og-talord-igen': { tool: 'place-value-lab' },
  '2:number-dictation-danish': { },
  '2:hundreds-chart-moves': { noHard: ['G2-321', 'G2-322'], tool: 'number-hotel', activity: 'choice-board.ten-more-less.1-nbt-c-5' },
  '2:number-line-not-from-zero': { noHard: ['G2-395'], tool: 'landing-strip' },
  '2:odd-even': { noHard: ['G2-218'], tool: 'pair-gate', activity: 'choice-board.even-odd.2-oa-c-3' },
  // 2. Plus og minus til 100
  '1:mental-math-to-100': { tool: 'place-value-lab' },
  'over-den-naeste-tier-38-5': { tool: 'open-number-line' },
  '1:open-number-line': { tool: 'open-number-line' },
  'minus-med-hop-paa-den-tomme': { tool: 'open-number-line' },
  'tiere-for-sig-enere-for-sig': { tool: 'place-value-lab' },
  '2:add-with-blocks': { activity: 'place-value-regroup.add-compose-ten.1-nbt-c-4' },
  '2:subtract-with-blocks': { tool: 'exchange-machine' },
  // 3. Regnehistorier
  '2:two-step-word-problems': { tool: 'missing-question' },
  'hvor-mange-flere-sammenlign-med-to': { tool: 'comparison-planks' },
  // 4. Talmønstre
  '2:skip-count-5-10-100': { tool: 'choral-counting' },
  'hvor-langt-er-der-mellem-tallene': { tool: 'number-hotel' },
  // 5. Former
  '2:2d-attributes': { },
  '2:solids-in-real-life': { activity: 'choice-board.flat-solid.k-g-a-3' },
  '2:symmetry-line': { prefer: ['geometri-morgenmad-g2248-2', 'geometri-let-rundt-i-huset-g2248-2', 'geometri-svaer-toj-g2248-2', 'geometri-skovdyr-g2248-5'], tool: 'folding-sheet' },
  'tegn-spejlbilledet-faerdigt': { tool: 'folding-sheet' },
  // 6. Gange
  '2:equal-groups-times': { activity: 'array.equal-groups.2-oa-c-4', avoid: ['gange-tabel-let-strand-g2213'] },
  '2:arrays': { tool: 'baking-tray', activity: 'array.build-array.2-oa-c-4' },
  'hvor-mange-kvadrater-regn-med-gange': { tool: 'baking-tray' },
  'tael-i-grupper-paa-to-fem': { tool: 'choral-counting' },
  '2:skip-count-3-4': { noHard: ['G2-207', 'G2-208'], tool: 'choral-counting' },
  // 7. Dele
  '2:share-and-group': { activity: 'winter-piles.draw-partition.2-oa-c-4' },
  'hvor-mange-grupper-kan-vi-lave': { tool: 'lids' },
  '2:equal-shares-shapes': { tool: 'fraction-kitchen', activity: 'fractions.partition-equal-shares.1-g-a-3' },
  'hvilken-figur-er-skaaret-rigtigt': { planDays: 1 },
  // 8. Statistik og chance
  '2:bar-graphs': { tool: 'class-graph', activity: 'graph-it.bar-graph.2-md-d-10', avoid: ['diagrammer-let-strand-g2239'] },
  'klassens-eget-diagram': { tool: 'class-graph' },
  'chanceeksperiment-traek-fra-posen-og-tael': { tool: 'draw-bag' },
  // 9. Klokken
  'tegn-viserne-kvart-over-og-kvart': { tool: 'learning-clock' },
  '2:time-5-min-quarter': { tool: 'learning-clock', activity: 'clock-digital.read-quarter-hour.2-md-c-7' },
  'fem-minutter-ad-gangen': { tool: 'learning-clock' },
  '2:calendar': { tool: 'calendar-wall' },
  // 10. Måling
  '2:estimate-lengths': { tool: 'ruler' },
  '2:measure-with-ruler': { tool: 'ruler' },
  '2:compare-lengths': { activity: 'span-length-gap.how-much-longer.2-md-a-4' },
  '2:mass-grams': { tool: 'measurement-bench' },
  '2:read-jugs': { tool: 'measurement-bench' },
  // 11. Penge
  'betal-det-praecise-beloeb': { tool: 'money-mat', activity: 'money.count-out.2-md-c-8' },
  'hvor-meget-faar-du-tilbage': { tool: 'money-mat', activity: 'money.make-change.2-md-c-8' },
  'betal-med-sedler': { tool: 'money-mat' },
  '2:kroner-and-50-oere': { },
  // 12. Tal til 1.000
  '2:read-build-3-digit': { tool: 'place-value-lab', activity: 'place-value.hundreds-tens-and-ones.2-nbt-a-1' },
  '2:expanded-form-digit-value': { activity: 'match-pairs.three-ways-to-show-a-number.2-nbt-a-3' },
  '2:compare-order-3-digit': { activity: 'match-pairs.compare-three-digit-numbers.2-nbt-a-4' },
  '2:hundred-more-less': { activity: 'comet-kangaroo.tens-hundreds.2-nbt-b-8' },
  // 13. Kort og koordinater
  '2:program-a-path': { },
};
const F = 'da-math-2', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 2, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 2 }]));
module.exports = {
  lists: [F], grade: '2', UNITS, OPT,
  PLANS: [{
    id: 'plan-2-math', slug: 'aarsplan-matematik-2-klasse', grade: '2', subject: 'math',
    title: 'Matematik i 2. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for matematik i 2. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for matematik i 2. klasse: {units} forløb med plus og minus til 100, gange, dele, klokken, måling, penge og tal til 1.000 fordelt på {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
