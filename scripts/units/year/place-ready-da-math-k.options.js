'use strict';
// Matematik, børnehaveklassen (0. klasse) (2026-12-29): 12 units, 74 lessons. See place-ready-units.js. Every choice was made with the pages in view.
const OPT = {
  // 1. Hvor er den, og hvor stor
  'K:position-words': { activity: 'parking-tower.place-by-relation.k-g-a-1' },
  'lang-og-kort-og-find-alle': { activity: 'choice-board.compare-length.k-md-2' },
  'K:classify-count-kinds': { planDays: 2, activity: 'choice-board.sort-count.k-md-b-3' },
  // 2. Antal 0-10
  'K:one-to-one': { tool: 'ten-frame', activity: null },
  'K:count-how-many': { planDays: 2, activity: 'ten-frame.how-many.0-10.animals' },
  'K:subitize': { tool: 'number-talk-easel', activity: 'choice-board.how-many-group.k-c-c-b-5' },
  'K:count-out-n': { planDays: 2, activity: 'ten-frame.count-to-10.make-n.animals' },
  'K:conservation': { tool: 'the-queue' },
  // 3. Flere, færre
  'hvor-er-der-flest-hvor-er': { planDays: 2, activity: 'choice-board.which-more.k-c-c-6' },
  'lige-mange-grupper-og-navne': { planDays: 2 },
  'K:compare-groups': { prefer: ['flest-faerrest-dessert-s-h-k641', 'flest-faerrest-let-camping-k641', 'flest-faerrest-svaer-desserter-og-slik-k641-5', 'flest-faerrest-objekter-sh-k641-5'] },   // no beach in October
  'K:one-more-one-less': { tool: 'ten-frame', prefer: ['tael-billeder-dessert-s-h-k443', 'tael-billeder-let-camping-k443', 'tael-billeder-svaer-desserter-og-slik-k443-5', 'tael-billeder-objekter-sh-k443-5'] },
  'K:estimate': { tool: 'estimation-jar' },
  // 4. Former
  'K:shape-naming': { planDays: 2, tool: 'shape-stretcher', activity: 'choice-board.shape-id.k-g-a-2' },
  'K:count-sides': { activity: 'choice-board.count-sides.k-g-b-4' },
  'K:compose-shapes': { planDays: 2 },
  'kasse-kugle-og-daase-hvad-kan': { activity: 'choice-board.flat-solid.k-g-a-3' },
  'K:mirror-image': { tool: 'folding-sheet' },
  // 5. Mønstre
  'K:patterns': { planDays: 2, tool: 'pattern-bench' },
  'moenstre-der-vokser': { planDays: 2, tool: 'pattern-bench' },
  'K:arrow-code-paths': { planDays: 2 },
  // 6. Tallene skrives
  'K:numeral-formation': { planDays: 2, core: { 'K-467': 1 }, noHard: ['K-467'] }   /* level 2 of K-467 traces 6 to 10, which the next lesson teaches */,
  'skriv-tallene-fra-5-til-9': { planDays: 2 },
  'hvilket-tal-mangler-talraekken-til-10': { tool: 'choral-counting', activity: 'choice-board.next-number.k-cc-a-2' },
  'K:dot-to-dot-sequence': { activity: null },
  'K:before-after-back': { tool: 'number-line', core: { 'K-021': 1, 'K-022': 1 }, noHard: ['K-021', 'K-022'] }   /* the numbers stay within 10: 11 to 20 have their own unit in spring */,
  'K:ordinal-position': { tool: 'the-queue' },
  // 7. Talvenner
  'del-et-antal-paa-mange-maader': { planDays: 2, tool: 'rekenrek', core: { 'K-454': 1, 'K-636': 1 } }   /* first 5, 6 and 7 shared out by the given numbers; to ten stands one level up */,
  'hvor-mange-gemmer-sig-i-haanden': { tool: 'part-whole-frame' },
  'talhuse-hvem-bor-sammen': { planDays: 2, core: { 'K-456': 1 } },
  'ti-ting-paa-bordet-hvor-mange': { tool: 'ten-frame', noHard: ['K-457'], activity: 'numberbond.make-ten.k-oa-a-4' }   /* level 3 hides from 12 to 16 */,
  // 8. Læg til
  'K:combine-groups': { activity: 'ten-frame.show-the-operation.k-oa-a-1' },
  'K:take-away': { tool: 'ten-frame' },
  'smaa-regnehistorier-leg-tegn-og-fortael': { planDays: 2 },
  'en-til-dig-en-til-mig': { planDays: 2 },
  'K:whole-and-half': {},
  'K:explain-how-i-solved': { planDays: 2 },
  // 9. Mål
  'K:estimate-with-hands-and-feet': { planDays: 2 },
  'K:measure-fair': { planDays: 2 },
  'K:weigh-with-a-balance': { planDays: 2 },
  'K:which-holds-more': { planDays: 2 },
  // 10. Dag, uge, data
  'K:days-of-week': { planDays: 2, tool: 'calendar-wall', core: { 'K-337': 1 } },
  'K:make-a-picture-graph': { planDays: 2 },
  // 11. 11-20
  'elleve-tolv-tretten-tael-til-20': { planDays: 2, tool: 'the-queue' },
  'K:teen-numbers': { planDays: 2, tool: 'counting-cups' },
  'skriv-tallene-fra-11-til-20': { planDays: 2 },
  'hvilket-tal-mangler-talraekken-til-20': { tool: 'choral-counting' },
  'K:count-on': { planDays: 2, prefer: ['tael-billeder-mad-sh-3-k444-5', 'tael-billeder-let-ting-der-flyver-k444', 'tael-billeder-svaer-musik-k444', 'tael-billeder-fugle-s-h-k444-3'] },   // no winter pictures in April
  // 12. Spil og butik
  'K:moves-on-a-track': { planDays: 2 },
  'K:odd-even-pairing': { tool: 'pair-gate' },
  'K:dice-tally-which-more-often': { planDays: 2 },
  'K:pay-with-whole-euros': { planDays: 2 },
};
const F = 'da-math-k', LIST = require('fs').existsSync(__dirname + '/../../../frontend/content/units/lists/' + F + '.json') ? require('../../../frontend/content/units/lists/' + F + '.json') : { units: [] };
for (const u of LIST.units) for (const p of u.points) { const k = p.id || p.point; OPT[k] = { planDays: 1, ...(OPT[k] || {}) }; }
const UNITS = Object.fromEntries(LIST.units.map((u) => [u.id, { endDays: 1 }]));
module.exports = {
  lists: [F], grade: 'K', UNITS, OPT,
  PLANS: [{
    id: 'plan-k-math', slug: 'aarsplan-matematik-boernehaveklassen', grade: 'K', subject: 'math',
    title: 'Matematik i børnehaveklassen: årsplan for {weeks} skoleuger',
    metaTitle: 'Årsplan for matematik i 0. klasse: {units} forløb',
    metaDescription: 'Årsplan for matematik i børnehaveklassen: {units} forløb med antal, former, mønstre, tallene til 20, måling og butiksleg fordelt på {weeks} skoleuger, med leg først.',
    units: LIST.units.map((u) => u.id),
  }],
};
