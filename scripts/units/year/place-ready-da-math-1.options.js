'use strict';
// Matematik, 1. klasse (2026-12-29): 14 units, 85 lessons. See place-ready-units.js. Every choice was made with the pages in view.
const OPT = {
  // 1. Tal til 10
  '1:compare-order-two-digit': { activity: 'friendship-bridge.compare-balance.k-cc-c-6' },
  'K:number-bonds-k': { tool: 'rekenrek', exitType: 'K-414' },
  'talvenner-til-7-og-8': { activity: 'match-pairs.make-the-number.k-oa-a-3' },
  'talvenner-til-9-find-alle-maader': { tool: 'part-whole-frame' },
  '1:make-10': { tool: 'ten-frame', activity: 'numberbond.make-ten.k-oa-a-4', exitType: 'G1-427' },
  // 2. Plus og minus til 10
  '1:add-within-10-models': { activity: 'ten-frame.show-the-operation.k-oa-a-1', prefer: ['gange-tabel-g1110-2', 'gange-tabel-g1110-3', 'gange-tabel-g1110-4'], noHard: ['G1-110'] }   /* sums of ten at most */,
  '1:subtract-cross-out': { activity: null },
  '1:write-the-equation': { tool: 'missing-question', noEasy: ['G1-444'] }   /* the easier level asks for plus, the page itself for minus */,
  'nul-i-et-regnestykke': { activity: null },
  '1:count-on-back-hops': { tool: 'number-line', core: { 'G1-116': 1, 'G1-117': 1 }, noHard: ['G1-116', 'G1-117'] }   /* level 1 counts within 10 */,
  '1:fact-families': { tool: 'number-balance', activity: 'match-pairs.addition-and-subtraction-pairs.1-oa-d-7' },
  '1:missing-number-equations': { tool: 'the-gap', activity: 'match-pairs.find-the-missing-number.1-oa-d-8' },
  '1:fluency-within-20': { activity: null },
  // 3. Regnehistorier og diagrammer
  '1:word-problems': { tool: 'part-whole-frame', core: { 'G1-238': 1, 'G1-213': 1 }, noHard: ['G1-213'] }   /* numbers within 10; level 2 of G1-238 goes to 12 */,
  'regnehistorier-nogle-gaar-vaek': { core: { 'G1-239': 1 } },
  '1:sort-three-groups': { activity: 'mims-baskets.category-sort.l-k-5-a' },
  '1:picture-graphs-sort-count': { activity: 'choice-board.sort-count.k-md-b-3' },
  '1:bar-graphs': { planDays: 2, tool: 'class-graph', activity: 'graph-it.bar-graph.2-md-d-10' },
  // 4. Tal til 20
  '1:tens-and-ones': { tool: 'counting-cups', activity: 'bundle-bot.bundle-machine.1-nbt-b-2-a' },
  '1:number-line-placement': { tool: 'landing-strip', activity: null },
  '1:number-of-the-day': { noHard: ['G1-255']  /* 10 more, 10 less: not taught yet */, activity: 'ten-frame.teen-numbers.make-n' },
  '1:odd-even-pairs': { tool: 'pair-gate', activity: 'choice-board.even-odd.2-oa-c-3' },
  '1:ordinal-numbers': { planDays: 1, tool: 'the-queue' },
  // 5. Former
  '1:shape-attributes': { tool: 'wodb', activity: 'sort-bins.defining-attributes.1-g-a-1' },
  'skriv-formens-navn-trekant-kvadrat-rektangel': { tool: 'shape-stretcher', activity: null },
  '1:tangram-compose': { planDays: 3, activity: 'shapeforge.compose.1-g-a-2' },
  '1:build-from-a-model': { planDays: 3 },
  '2:symmetry-complete': { tool: 'folding-sheet' },
  // 6. Plus til 20
  '1:doubles-halves': { tool: 'doubling-mirror' },
  '1:near-doubles': { tool: 'doubling-mirror', core: { 'G1-449': 1 } }   /* the double is given; the page where the child writes it itself stands one level up */,
  'foerst-til-tieren-saa-resten': { planDays: 3, tool: 'rekenrek', core: { 'G1-439': 1 }, noHard: ['G1-439']  /* the core level mixes plus and minus */, activity: 'numberbond.make-ten-to-add.1-oa-c-6' },
  'hvordan-regnede-du-7-8-sammenlign': { planDays: 3, tool: 'open-number-line', activity: null },
  'byt-om-paa-tallene-3-9': { tool: 'number-balance', activity: 'match-pairs.add-it-both-ways.1-oa-b-3' },
  '1:add-three-addends': { activity: 'numberbond.add-three.1-oa-a-2' },
  'oev-plus-til-20': { activity: 'match-pairs.match-facts-to-20.2-oa-b-2' },
  // 7. Minus til 20
  'minus-ned-over-tieren': { planDays: 3, tool: 'open-number-line', core: { 'G1-556': 1 }, activity: null },
  'taenk-plus-naar-du-traekker-fra': { activity: 'numberbond.subtraction-unknown-addend.1-oa-b-4' },
  'forskellen-tael-op-fra-8-til': { tool: 'number-line', activity: null },
  'det-halve-12-delt-i-to': { tool: 'doubling-mirror' },
  'talfamilier-til-20': { activity: null },
  '1:true-false-equations': { tool: 'number-balance' },
  'find-det-manglende-tal-til-20': { tool: 'lids', activity: 'fix-it-corner.missing-part.1-oa-d-8' },
  'oev-minus-til-20': { prefer: ['labyrintopgaver-g1428-6', 'labyrintopgaver-svaer-g1428-9', 'labyrintopgaver-let-g1428-3'], activity: 'ten-stones.add-sub-within-20.1-oa-c-6' },
  // 8. Regnehistorier til 20
  'hvilken-del-mangler': { planDays: 1, noHard: ['G1-567'], tool: 'part-whole-frame' },
  'hvad-skete-der-i-midten': { planDays: 1, noHard: ['G1-568'], activity: 'vet-diagnosis.word-problems.1-oa-a-1' },
  'hvor-mange-flere-sammenlign': { planDays: 2, tool: 'comparison-planks' },
  '1:bar-model': { planDays: 1, core: { 'G1-448': 1 }, noHard: ['G1-448'] }   /* level 2 prints whole tens to 100, taught in spring */,
  'find-paa-spoergsmaalet-tegn-og-regn': { tool: 'missing-question' },
  'regnehistorier-med-tre-tal': { planDays: 1, activity: null },
  // 9. Klokken
  '1:number-walls': { planDays: 1 },
  '1:days-months-seasons~season-wheel': { planDays: 1 },
  '1:days-months-seasons': { tool: 'calendar-wall' },
  '1:time-read': { tool: 'learning-clock', activity: 'clock-digital.read-hour.1-md-b-3' },
  'halv-tre-er-2-30': { tool: 'learning-clock', activity: 'clock-digital.read-half-hour.1-md-b-3', noEasy: ['G1-150'] }   /* the easier level of G1-150 has hours only, the lesson is half past */,
  '1:time-set-hands': { activity: 'clock.set-clock.1-md-b-3' },
  'klokken-i-ord': { core: { 'G1-477': 1 }, noHard: ['G1-477'] }   /* level 2 has »kvart over«, work of 2. klasse */,
  // 10. Længde og vægt
  '1:measure-length-units': { tool: 'measurement-bench', activity: 'lay-units.measure.1-md-a-2' },
  'fra-kortest-til-laengst': { activity: 'seriation.compare-length.1-md-a-1' },
  'centimeter-maal-og-tegn-med-lineal': { tool: 'unit-handle' },
  // 11. Penge
  '1:coins': { tool: 'money-mat', activity: null },
  'hvilken-pung-har-flest-penge': { tool: 'money-mat' },
  '1:change-money': { planDays: 2 },
  '2:shopping-money': { planDays: 2 },
  // 12. Tal til 100
  'K:count-forward-missing': { tool: 'choral-counting', activity: null },
  '1:hundreds-chart': { tool: 'number-hotel' },
  'tael-i-tiere-10-20-30': { planDays: 1, tool: 'counting-cups' },
  'tiere-og-enere': { tool: 'place-value-lab', activity: 'bos-berry-pantry.slingshot-tens.1-nbt-b-2' },
  '1:one-ten-more-less': { tool: 'number-hotel', noHard: ['G1-131', 'G1-132']  /* level 3 passes 100 */, activity: 'choice-board.ten-more-less.1-nbt-c-5' },
  '1:skip-counting': { tool: 'choral-counting', noHard: ['G1-123'], activity: 'posy-egg-cartons.count-tens.k-cc-a-1' }   /* the hardest level of G1-123 passes 100 */,
  'hvilket-tal-er-stoerst': { activity: 'choice-board.compare-two-digit.1-nbt-b-3' },
  // 13. Talnavne
  'hele-tiere-med-ord': { planDays: 1 },
  'tal-og-talord-til-50': { planDays: 1, tool: 'place-value-lab' },
  // 14. Veje og chance
  '1:map-key': { tool: 'arrow-strip' },
  '1:code-a-path': { planDays: 3 },
  '1:patterns-missing': { planDays: 1, tool: 'pattern-bench' },
  '2:chance-certain-possible': { planDays: 1, tool: 'draw-bag' },
};
const F = 'da-math-1', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 2, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 2 }]));
module.exports = {
  lists: [F], grade: '1', UNITS, OPT,
  PLANS: [{
    id: 'plan-1-math', slug: 'aarsplan-matematik-1-klasse', grade: '1', subject: 'math',
    title: 'Matematik i 1. klasse: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for matematik i 1. klasse: {units} forløb uge for uge',
    metaDescription: 'Årsplan for matematik i 1. klasse: {units} forløb med talvenner, plus og minus til 20, former, klokken, mønter og de danske talord til 100 fordelt på {weeks} skoleuger.',
    units: LIST.units.map((u) => u.id),
  }],
};
