'use strict';
// Matematica, classe seconda (2027-01-01): the 14 units of it-math-2.json and the class's thinking unit (it2-rag-prova). Every choice was made with the pages in view.
const PLAN = ['it2-mat-ripartiamo', 'it2-mat-calcolo-mentale', 'it2-mat-colonna', 'it2-mat-problemi', 'it2-mat-figure', 'it2-mat-dati', 'it2-mat-moltiplicazione', 'it2-mat-tabelline', 'it2-mat-divisione', 'it2-mat-oltre-100', 'it2-mat-misure',
  'it2-mat-tempo', 'it2-mat-euro', 'it2-mat-percorsi'];
module.exports = {
  lists: ['it-math-2', 'it-thinking'], grade: '2', only: [...PLAN, 'it2-rag-prova'],
  UNITS: Object.fromEntries([...PLAN, 'it2-rag-prova'].map((id) => [id, { endDays: 1 }])),
  OPT: {
    // 1. numeri fino a 100 (settimane 1-3)
    'me-lo-ricordo-ancora-calcolo-fino': { planDays: 1, tool: 'rekenrek', activity: 'ten-stones.add-sub-within-20.1-oa-c-6' },
    'il-doppio-e-la-meta-fino': { planDays: 2, tool: 'doubling-mirror', noHard: ['G1-451'] },   // level 3 of G1-451 goes to 96
    '2:bundle-ten-ones': { planDays: 2, tool: 'counting-cups', activity: 'bundle-bot.bundle-machine.1-nbt-b-2-a' },
    'numeri-in-parole-ventotto-trentatre': { planDays: 2, tool: 'place-value-lab' },
    'il-numero-del-giorno-fino-a': { planDays: 1 },
    '2:hundreds-chart-moves': { planDays: 2, noHard: ['G2-321', 'G2-322'], tool: 'number-hotel', activity: 'choice-board.ten-more-less.1-nbt-c-5' },   // level 3 goes over 100
    '2:number-line-not-from-zero': { planDays: 2, tool: 'landing-strip' },
    '2:odd-even': { planDays: 2, noHard: ['G2-218'], tool: 'pair-gate', activity: 'choice-board.even-odd.2-oa-c-3' },   // level 3 of G2-218 has three digits
    // 2. calcolo a mente (4-6)
    '2:addition-tables-both-ways': { planDays: 2 },
    '1:bonds-to-100': { planDays: 2 },
    'passo-la-decina-38-5': { planDays: 2, tool: 'open-number-line' },
    'addizioni-a-salti-sulla-linea-vuota': { planDays: 2, tool: 'open-number-line' },
    'sottrazioni-a-salti-sulla-linea-vuota': { planDays: 2, tool: 'open-number-line' },
    'decine-con-decine-unita-con-unita': { planDays: 1, tool: 'place-value-lab' },
    '2:explain-strategies': { planDays: 2, tool: 'place-value-lab' },
    'mi-alleno-calcolo-a-mente-fino': { planDays: 1 },
    // 3. in colonna (7-9)
    '2:column-method': { planDays: 2 },
    '2:add-with-blocks': { planDays: 2, activity: 'place-value-regroup.add-compose-ten.1-nbt-c-4' },
    '1:column-addition-with-a-carry': { planDays: 2 },
    'addizioni-in-colonna-con-il-riporto': { planDays: 2, core: { 'G3-359': 1 }, noHard: ['G3-359'], tool: 'exchange-machine' },   // level 1 stays within 100
    '2:subtract-with-blocks': { planDays: 2, tool: 'exchange-machine' },
    'sottrazioni-in-colonna-prestito-entro-il-100': { planDays: 3, tool: 'exchange-machine' },
    'tre-e-quattro-addendi-in-colonna': { planDays: 1 },
    // 4. problemi (10-12)
    '2:two-step-word-problems': { planDays: 2, tool: 'missing-question' },
    'disegno-il-problema-con-le-barre': { planDays: 2 },
    'quanti-erano-all-inizio': { planDays: 2, tool: 'missing-question' },
    'quanti-in-piu-quanti-in-meno': { planDays: 3, tool: 'comparison-planks' },
    'problemi-con-due-operazioni': { planDays: 3 },
    '2:ask-and-write-story-problems': { planDays: 2 },
    // 5. figure (13-15)
    '2:lines-parallel-perpendicular': { planDays: 2 },
    '2:2d-attributes': { planDays: 2, activity: 'sort-bins.sort-by-sides.2-g-a-1' },
    '2:draw-shapes-on-grid': { planDays: 2 },
    '2:solids-in-real-life': { planDays: 1, activity: 'choice-board.flat-solid.k-g-a-3' },
    '2:3d-faces-edges-vertices': { planDays: 2 },
    '2:cube-buildings-plans': { planDays: 2 },
    '2:symmetry-line': { planDays: 2, tool: 'folding-sheet' },
    '2:symmetry-complete': { planDays: 1, tool: 'folding-sheet' },
    // 6. dati (16-17)
    '2:bar-graphs': { planDays: 2, tool: 'class-graph', activity: 'graph-it.bar-graph.2-md-d-10' },
    '2:chart-words-and-own-questions': { planDays: 1 },
    '2:scaled-pictograph': { planDays: 1 },
    '2:what-the-graph-tells': { planDays: 2 },
    '2:find-the-sorting-rule': { planDays: 2 },
    '2:chance-certain-possible': { planDays: 1, tool: 'draw-bag' },
    // 7. moltiplicazione (18-19)
    '2:equal-groups-times': { planDays: 2, activity: 'array.equal-groups.2-oa-c-4' },
    'dall-addizione-alla-moltiplicazione-il-segno': { planDays: 2 },
    '2:arrays': { planDays: 2, tool: 'baking-tray', activity: 'array.build-array.2-oa-c-4' },
    'quanti-quadrati-uso-la-moltiplicazione': { planDays: 1 },
    'giro-lo-schieramento-3-5-e': { planDays: 1, tool: 'folding-wall' },
    '2:math-vocabulary': { planDays: 1 },
    // 8. tabelline (20-22)
    '3:mult-number-line': { planDays: 2, noHard: ['G3-308'] },   // level 3: the tables of 6, 7 and 8
    'la-tabellina-del-2': { planDays: 2, tool: 'baking-tray' },
    'la-tabellina-del-10-e-quella': { planDays: 2, tool: 'baking-tray' },
    '2:skip-count-3-4': { planDays: 2, noHard: ['G2-207', 'G2-208'], tool: 'choral-counting' },   // level 3 leaves the tables (67, 70, 73)
    'la-tabellina-del-3': { planDays: 2, tool: 'baking-tray' },
    'la-tabellina-del-4': { planDays: 2, tool: 'folding-wall' },
    '2:tables-1-to-5-and-10-mixed': { planDays: 2 },
    // 9. divisione (23-24)
    '2:share-and-group': { planDays: 2, tool: 'lids', activity: 'winter-piles.draw-partition.2-oa-c-4' },
    'raggruppo-quanti-gruppi-vengono': { planDays: 2, tool: 'lids' },
    '3:division-sharing': { planDays: 2 },
    'moltiplicazione-e-divisione-sono-legate': { planDays: 1 },
    '2:choose-the-operation': { planDays: 2 },
    // 10. misure (25-27)
    '2:estimate-with-my-body': { planDays: 2 },
    '2:measure-with-ruler': { planDays: 1, tool: 'ruler' },
    '2:estimate-lengths': { planDays: 2, tool: 'ruler' },
    '2:compare-lengths': { planDays: 2, activity: 'span-length-gap.how-much-longer.2-md-a-4' },
    '2:mass-grams': { planDays: 2, tool: 'measurement-bench' },
    'il-peso-in-grammi': { planDays: 1, noHard: ['G2-261'], tool: 'measurement-bench' },
    '2:read-jugs': { planDays: 2, tool: 'measurement-bench' },
    '2:choose-units': { planDays: 2, core: { 'G2-160': 1 }, noHard: ['G2-160'] },
    // 11. orologio e calendario (28-29)
    'disegno-le-lancette-i-quarti-d': { planDays: 1, tool: 'learning-clock' },
    '2:time-5-min-quarter': { planDays: 2, tool: 'learning-clock', activity: 'clock-digital.read-quarter-hour.2-md-c-7' },
    'di-cinque-in-cinque-minuti': { planDays: 1, tool: 'learning-clock' },
    'che-ora-e': { planDays: 1, tool: 'learning-clock' },
    '2:calendar': { planDays: 1, tool: 'calendar-wall' },
    'trovo-la-data-e-conto-i': { planDays: 1, tool: 'calendar-wall' },
    'quanto-dura-dall-inizio-alla-fine': { planDays: 2 },
    // 12. euro (30-31)
    '2:shopping-money': { planDays: 1, tool: 'money-mat', activity: 'money.count-out.2-md-c-8' },
    'il-borsellino-euro-e-centesimi': { planDays: 1, tool: 'money-mat' },
    '2:price-with-a-comma': { planDays: 2 },
    'quanto-resto-bastano-i-soldi': { planDays: 2, tool: 'money-mat', activity: 'money.make-change.2-md-c-8' },
    'pago-con-le-banconote-e-controllo': { planDays: 1, tool: 'money-mat' },
    '2:convert-money-time-units': { planDays: 2 },
    // 13. oltre il 100 (32-33)
    '2:abacus-hundreds': { planDays: 2 },
    '2:read-build-3-digit': { planDays: 2, tool: 'place-value-lab', activity: 'place-value.hundreds-tens-and-ones.2-nbt-a-1' },
    '2:expanded-form-digit-value': { planDays: 2, tool: 'place-value-lab', activity: 'match-pairs.three-ways-to-show-a-number.2-nbt-a-3' },
    'quanto-vale-questa-cifra': { planDays: 1 },
    '2:compare-order-3-digit': { planDays: 1, activity: 'match-pairs.compare-three-digit-numbers.2-nbt-a-4' },
    '2:hundred-more-less': { planDays: 1, activity: 'comet-kangaroo.tens-hundreds.2-nbt-b-8' },
    // 14. percorsi (34)
    '2:routes-on-a-plan': { planDays: 1 },
    '2:program-a-path': { planDays: 1 },
    'correggo-il-programma-di-frecce': { planDays: 1, tool: 'arrow-strip' },
    '2:grid-coordinates': { planDays: 1 },
    // giochi di ragionamento (20-21, accanto alle tabelline)
    '2:find-differences': { planDays: 1 },
    '2:logic-grid': { planDays: 1 },
    'si-no-oppure-indizi-piu-difficili': { planDays: 1 },
    '2:find-all-combinations': { planDays: 1 },
    '2:guess-and-check': { planDays: 1 },
  },
  PLANS: [{
    id: 'plan-2-math', slug: 'programmazione-annuale-matematica-classe-seconda', grade: '2', subject: 'math',
    title: 'Matematica in classe seconda: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale di matematica, classe seconda',
    metaDescription: 'Programmazione annuale di matematica per la classe seconda: {units} unità di apprendimento settimana per settimana, dal calcolo entro il 100 alle tabelline, con verifiche.',
    units: PLAN,
  }],
};
