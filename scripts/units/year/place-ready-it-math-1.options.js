'use strict';
// Matematica, classe prima (2026-12-31): the 14 units of it-math-1.json that UM2 writes and the class's thinking unit (it1-rag-indizi).
// it1-mat-amici-del-10 and it1-mat-misure stand already (packages it-amici, it-trial); the plan of the year names all 16. Every choice was made with the pages in view.
const PLAN = ['it1-mat-numeri-0-10', 'it1-mat-amici-del-10', 'it1-mat-piu-meno-10', 'it1-mat-problemi-10', 'it1-mat-spazio-linee', 'it1-mat-figure', 'it1-mat-decina-20', 'it1-mat-addizioni-20',
  'it1-mat-sottrazioni-20', 'it1-mat-problemi-20', 'it1-mat-misure', 'it1-mat-tempo', 'it1-mat-numeri-100', 'it1-mat-calcolo-100', 'it1-mat-euro', 'it1-mat-dati-caso'];
module.exports = {
  lists: ['it-math-1', 'it-thinking'], grade: '1', only: [...PLAN.filter((x) => !/amici|misure/.test(x)), 'it1-rag-indizi'],
  UNITS: {
    'it1-mat-numeri-0-10': { endDays: 1 }, 'it1-mat-problemi-10': { endDays: 1 }, 'it1-mat-spazio-linee': { endDays: 1 }, 'it1-mat-figure': { endDays: 1 }, 'it1-mat-problemi-20': { endDays: 1 },
    'it1-mat-tempo': { endDays: 1, metaTitle: 'UDA giorni, mesi e orologio, classe prima: lezioni e schede' }, 'it1-mat-numeri-100': { endDays: 1 }, 'it1-mat-calcolo-100': { endDays: 1 }, 'it1-mat-euro': { endDays: 1 }, 'it1-mat-dati-caso': { endDays: 1 }, 'it1-rag-indizi': { endDays: 1 },
  },
  OPT: {
    // 1. numeri da 0 a 10 (settimane 1-3)
    '1:write-digits-clearly': { planDays: 3 },
    '1:numbers-in-play-nature-music': { planDays: 1 },
    '1:quick-look-say-how': { planDays: 2 },
    '1:number-line-placement': { planDays: 2, tool: 'number-line', core: { 'G1-138': 1 }, noHard: ['G1-138'] },   // level 2 and 3 of G1-138 go to 20
    '1:compare-order-two-digit': { planDays: 2, activity: 'friendship-bridge.compare-balance.k-cc-c-6' },
    '1:count-on-back-hops': { planDays: 2, core: { 'G1-116': 1, 'G1-117': 1 }, noHard: ['G1-116', 'G1-117'] },   // level 1 stays within 10
    '1:ordinal-numbers': { planDays: 2, tool: 'the-queue' },
    // 2. più e meno entro il 10 (6-8)
    '1:add-within-10-models': { planDays: 2, noHard: ['G1-110'], prefer: ['g1110-2', 'g1110-3', 'g1110-4'], activity: 'numberbond.find-the-total.1-oa-a-1' },
    '1:write-the-equation': { planDays: 2, tool: 'missing-question' },
    '1:subtract-cross-out': { planDays: 2, activity: 'ten-frame.show-the-operation.k-oa-a-1' },
    'salti-avanti-e-salti-indietro-sulla': { planDays: 2, tool: 'number-line', core: { 'G1-118': 1, 'G1-119': 1 }, noHard: ['G1-118', 'G1-119'] },
    'lo-zero-nelle-operazioni': { planDays: 1 },
    '1:fact-families': { planDays: 2, tool: 'number-balance', activity: 'match-pairs.addition-and-subtraction-pairs.1-oa-d-7' },
    '1:missing-number-equations': { planDays: 1, tool: 'the-gap', activity: 'match-pairs.find-the-missing-number.1-oa-d-8' },
    '1:fluency-within-20': { planDays: 1 },
    // 3. primi problemi e primi grafici (9-10)
    '1:stories-for-number-sentences': { planDays: 1 },
    '1:word-problems': { planDays: 2, tool: 'part-whole-frame', core: { 'G1-213': 1 }, noHard: ['G1-213'], activity: 'ten-frame.solve-the-story.k-oa-a-2' },
    'aggiungo-o-tolgo-decido-io': { planDays: 2, core: { 'G1-238': 1, 'G1-239': 1 }, noHard: ['G1-238'], tool: 'missing-question' },
    '1:sort-three-groups': { planDays: 1, activity: 'mims-baskets.category-sort.l-k-5-a' },
    '1:picture-graphs-sort-count': { planDays: 1, activity: 'choice-board.sort-count.k-md-b-3' },
    '1:bar-graphs': { planDays: 2, tool: 'class-graph', activity: 'graph-it.bar-graph.2-md-d-10' },
    // 4. spazio, linee, percorsi (11-12)
    '1:position-words-in-pictures': { planDays: 2 },
    '1:open-closed-lines': { planDays: 1, types: ['G1-187'] },
    '1:plan-of-the-classroom': { planDays: 2 },
    '1:map-key': { planDays: 2, tool: 'arrow-strip', noHard: ['G1-528', 'G1-529'], prefer: ['g1528-4', 'g1528-2'] },
    '1:code-a-path': { planDays: 2 },
    // 5. figure (13-14)
    '1:shape-attributes': { planDays: 2, tool: 'shape-stretcher', activity: 'sort-bins.defining-attributes.1-g-a-1' },
    'scrivo-i-nomi-triangolo-quadrato-rettangolo': { planDays: 1 },
    '1:shapes-on-dot-paper': { planDays: 1 },
    '1:tangram-compose': { planDays: 2, activity: 'shapeforge.compose.1-g-a-2' },
    '1:solids-and-their-faces': { planDays: 1 },
    '1:build-from-a-model': { planDays: 1 },
    'l-altra-meta-disegno-la-figura': { planDays: 1, tool: 'folding-sheet' },
    // 6. la decina e i numeri fino a 20 (15-17)
    'dieci-unita-fanno-una-decina': { planDays: 2, tool: 'counting-cups', activity: 'bundle-bot.bundle-machine.1-nbt-b-2-a' },
    '1:abacus-tens-ones': { planDays: 2, types: ['G1-188'] },
    '1:tens-and-ones': { planDays: 1, tool: 'place-value-lab', activity: 'place-value.tens-and-ones.1-nbt-b-2' },
    '1:number-words': { planDays: 2 },
    'la-linea-dei-numeri-fino-a': { planDays: 1, tool: 'landing-strip' },
    '1:number-of-the-day': { planDays: 2, noHard: ['G1-255'], activity: 'ten-frame.teen-numbers.make-n' },   // the hard level asks 10 più and 10 meno
    '1:odd-even-pairs': { planDays: 2, tool: 'pair-gate', activity: 'choice-board.even-odd.2-oa-c-3' },
    'in-fila-quanti-sono-davanti-a': { planDays: 1, tool: 'the-queue' },
    // 7. addizioni entro il 20 (18-20)
    '1:doubles-halves': { planDays: 2, tool: 'doubling-mirror' },
    '1:near-doubles': { planDays: 1, tool: 'doubling-mirror', core: { 'G1-449': 1 } },
    'prima-arrivo-a-10-poi-vado': { planDays: 3, tool: 'rekenrek', core: { 'G1-439': 1 }, noHard: ['G1-439'], activity: 'numberbond.make-ten-to-add.1-oa-c-6' },
    'come-calcoli-7-8-confronto-le': { planDays: 2, tool: 'open-number-line' },
    'scambio-gli-addendi-3-9-e': { planDays: 1, core: { 'G1-562': 3 }, tool: 'number-balance', activity: 'match-pairs.add-it-both-ways.1-oa-b-3' },
    '1:add-three-addends': { planDays: 2, activity: 'numberbond.add-three.1-oa-a-2' },
    'mi-alleno-addizioni-entro-il-20': { planDays: 2, core: { 'G1-561': 1 }, noHard: ['G1-561'], activity: 'match-pairs.match-facts-to-20.2-oa-b-2' },
    // 8. sottrazioni entro il 20 (21-23)
    'tolgo-passando-dal-10': { planDays: 3, tool: 'open-number-line', core: { 'G1-556': 1 } },
    'penso-all-addizione-per-sottrarre': { planDays: 1, activity: 'numberbond.subtraction-unknown-addend.1-oa-b-4' },
    'la-differenza-conto-in-avanti-da': { planDays: 2, tool: 'number-line' },
    'la-meta-12-diviso-in-due': { planDays: 1, tool: 'doubling-mirror' },
    'famiglie-di-operazioni-fino-a-20': { planDays: 2 },
    '1:true-false-equations': { planDays: 2, tool: 'number-balance' },
    'trovo-il-numero-che-manca-fino': { planDays: 1, tool: 'lids', activity: 'fix-it-corner.missing-part.1-oa-d-8' },
    'mi-alleno-sottrazioni-entro-il-20': { planDays: 1, prefer: ['g1428-6', 'g1428-3', 'g1428-9'], activity: 'ten-stones.add-sub-within-20.1-oa-c-6' },
    // 9. problemi entro il 20 (24-25)
    'quale-parte-manca': { planDays: 1, noHard: ['G1-567'], tool: 'part-whole-frame' },
    'che-cosa-e-successo-quanti-erano': { planDays: 2, noHard: ['G1-568', 'G1-569'], tool: 'the-gap', activity: 'vet-diagnosis.word-problems.1-oa-a-1' },
    'quanti-in-piu-problemi-di-confronto': { planDays: 1, tool: 'comparison-planks' },
    '1:bar-model': { planDays: 1, core: { 'G1-448': 1 }, noHard: ['G1-448'] },
    'scrivo-la-domanda-disegno-e-rispondo': { planDays: 1, tool: 'missing-question' },
    'problemi-con-tre-numeri': { planDays: 1 },
    '1:two-step-word-problems': { planDays: 1 },
    '1:equal-group-stories': { planDays: 1 },
    // 10. giorni, mesi, orologio (28-29)
    '1:days-months-seasons': { planDays: 1, exitType: 'G1-322', noHard: ['G1-322'], tool: 'calendar-wall' },
    'i-dodici-mesi-dell-anno': { planDays: 1, tool: 'calendar-wall' },
    '1:days-months-seasons~season-wheel': { planDays: 1 },
    '1:time-read': { planDays: 2, tool: 'learning-clock', activity: 'clock-digital.read-hour.1-md-b-3' },
    'e-mezza-la-lancetta-corta-sta': { planDays: 1, tool: 'learning-clock', activity: 'clock-digital.read-half-hour.1-md-b-3', noEasy: ['G1-150'] },
    '1:time-set-hands': { planDays: 1, activity: 'clock.set-clock.1-md-b-3' },
    'l-ora-in-parole': { planDays: 1, core: { 'G1-477': 1 }, noHard: ['G1-477'] },
    'che-ora-e-quando': { planDays: 1 },
    // 11. numeri fino a 100 (30-31)
    '1:hundreds-chart': { planDays: 2, tool: 'number-hotel' },
    'conto-per-decine-10-20-30': { planDays: 1, tool: 'counting-cups' },
    'decine-e-unita': { planDays: 2, tool: 'place-value-lab', activity: 'bos-berry-pantry.slingshot-tens.1-nbt-b-2' },
    'venti-trenta-quaranta-i-numeri-in': { planDays: 1 },
    '1:one-ten-more-less': { planDays: 1, tool: 'number-hotel', noHard: ['G1-131', 'G1-132'], activity: 'choice-board.ten-more-less.1-nbt-c-5' },
    '1:skip-counting': { planDays: 1, tool: 'choral-counting' },
    'qual-e-il-numero-maggiore': { planDays: 1, activity: 'choice-board.compare-two-digit.1-nbt-b-3' },
    // 12. calcolo entro il 100 (32): five days, so the empty line shares the day of lesson 2 (one talk, two sheets)
    '1:mental-math-to-100': { planDays: 1, core: { 'G1-558': 3 }, tool: 'place-value-lab' },
    'aggiungo-e-tolgo-unita': { planDays: 1, core: { 'G1-559': 3 } },
    '1:open-number-line': { planDays: undefined, withLesson: 2, core: { 'G1-438': 1 }, tool: 'open-number-line' },
    'aggiungo-9-piu-10-meno-1': { planDays: 1 },
    'tolgo-da-una-decina-intera-50': { planDays: 1 },
    // 13. euro (33)
    '1:coins': { planDays: 1, tool: 'money-mat' },
    '1:change-money': { planDays: 1 },
    'quale-portafoglio-vale-di-piu': { planDays: 1 },
    'al-mercatino-compro-e-calcolo-il': { planDays: 1, tool: 'money-mat', activity: 'money.make-change.2-md-c-8' },
    // 14. dati e caso (34)
    'il-grafico-della-nostra-classe': { planDays: 1, tool: 'class-graph' },
    'conto-disegno-il-grafico-confronto': { planDays: 1 },
    '1:patterns-missing': { planDays: 1, tool: 'pattern-bench' },
    'certo-possibile-impossibile': { planDays: 1, tool: 'draw-bag' },
    // giochi di logica (18-20, accanto alla matematica)
    '1:find-the-differences': { planDays: 1 },
    '1:mazes': { planDays: 1 },
    '1:picture-sudoku': { planDays: 2 },
    '1:logic-picture-clues': { planDays: 1 },
    '1:secret-code': { planDays: 2 },
  },
  PLANS: [{
    id: 'plan-1-math', slug: 'programmazione-annuale-matematica-classe-prima', grade: '1', subject: 'math',
    title: 'Matematica in classe prima: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione annuale di matematica, classe prima',
    metaDescription: 'Programmazione annuale di matematica per la classe prima: {units} unità di apprendimento settimana per settimana, dai numeri fino a 10 agli euro, con verifiche.',
    units: PLAN,
  }],
};
