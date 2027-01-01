'use strict';
// Matematica, 5 anni (2026-12-31, UM1): il campo di esperienza dei numeri, 12 units, the whole year of 34 weeks. The reasoning unit has its own file (place-ready-it-rag-k.options.js), the five weeks for 3 and 4 years
// stand in the theme year (place-ready-themes.js). Every choice was made with the text and the picture of the pages in view. Three short proposals a week; a proposal of two days is the circle first and the small group after it.
const D1 = { planDays: 1 }, D2 = { planDays: 2 };
const K = ['itk-mat-dove-sono', 'itk-mat-quanti-sono', 'itk-mat-piu-meno', 'itk-mat-forme', 'itk-mat-ritmi', 'itk-mat-numeri', 'itk-mat-numeri-nascosti', 'itk-mat-aggiungo-tolgo', 'itk-mat-misuro', 'itk-mat-tempo-dati', 'itk-mat-oltre-dieci', 'itk-mat-giochi-bottega'];
// what a teacher of the sezione looks for: attività and never lezioni; the counting unit speaks of quantities, the unit of January of the written numbers, so two searches stay two pages; classe prima has «in classe prima» in every title
const WORDS = {
  'itk-mat-dove-sono': { metaDescription: 'Concetti topologici, 5 anni: {L} attività in {W} settimane con giochi e schede su sopra e sotto, dentro e fuori, destra e sinistra, grande e piccolo, lungo e corto.' },
  'itk-mat-quanti-sono': { metaTitle: 'Contare fino a 10 a 5 anni: attività e schede infanzia', metaDescription: 'Contare alla scuola dell’infanzia: {L} attività in {W} settimane per contare amici, salti e cose, vedere quanti sono senza contare e scoprire lo zero.' },
  'itk-mat-piu-meno': { title: 'Di più, di meno, lo stesso numero', metaTitle: 'Di più, di meno, uguale: schede infanzia, 5 anni', metaDescription: 'Confrontare le quantità a 5 anni: {L} attività in {W} settimane per fare le coppie, dire di più, di meno o lo stesso numero e scoprire che cosa è cambiato.' },
  'itk-mat-forme': { title: 'Cerchi, quadrati e costruzioni', metaTitle: 'Forme geometriche infanzia, 5 anni: UDA e schede', metaDescription: 'Forme geometriche alla scuola dell’infanzia: {L} attività in {W} settimane con cerchio, quadrato, triangolo e rettangolo, tangram, timbri e lo specchio.' },
  'itk-mat-ritmi': { metaDescription: 'Ritmi e sequenze a 5 anni: {L} attività in {W} settimane per continuare e inventare una fila con foglie, colori e gesti, e guidare un’ape con le frecce.' },
  'itk-mat-numeri': { metaTitle: 'Numeri da 0 a 10 infanzia: UDA, giochi e schede', metaDescription: 'Numeri da 0 a 10 alla scuola dell’infanzia: {L} attività in {W} settimane per cercare i numeri per strada, tracciarli in grande e metterli in fila.' },
  'itk-mat-numeri-nascosti': { metaDescription: 'Scomporre i numeri a 5 anni: {L} attività in {W} settimane con bottoni nascosti nella mano, la casetta dei topini e dieci dita da dividere in due gruppi.' },
  'itk-mat-aggiungo-tolgo': { metaDescription: 'Aggiungere e togliere a 5 anni, senza segni: {L} attività in {W} settimane con birilli, rane e storie da recitare, e una focaccia da dividere a metà.' },
  'itk-mat-misuro': { metaDescription: 'Misurare e pesare alla scuola dell’infanzia: {L} attività in {W} settimane con mani, piedi e mattoncini, la bilancia della gruccia e i travasi con l’acqua.' },
  'itk-mat-tempo-dati': { metaTitle: 'La giornata e i primi grafici: UDA infanzia 5 anni', metaDescription: 'Il tempo alla scuola dell’infanzia: {L} attività in {W} settimane con il giorno e la notte, i nomi dei giorni, le stanghette e il primo grafico.' },
  'itk-mat-oltre-dieci': { metaDescription: 'Oltre il 10 per gioco, a 5 anni: {L} attività in {W} settimane per contare passi e tappi, vedere dieci e ancora un po’ e allungare la fila dei numeri.' },
  'itk-mat-giochi-bottega': { metaDescription: 'Giochi con i numeri a 5 anni: {L} attività in {W} settimane con il gioco dell’oca, i dadi, le coppie e una bottega dove si paga con gli euro.' },
};
module.exports = {
  lists: ['it-math-k'], grade: 'K', only: K,
  UNITS: Object.fromEntries(K.map((id) => [id, { endDays: 1, ...WORDS[id] }])),
  OPT: {
    // 1. dove sono, quanto sono grande (settimane 1-3)
    'K:position-words': { ...D1, activity: 'parking-tower.place-by-relation.k-g-a-1' }, 'dentro-e-fuori-destra-e-sinistra': D1, 'K:gym-course-on-paper': D1, 'P:build-like-the-picture': D1,
    'K:compare-size-extremes': D1, 'lungo-e-corto-trovo-tutti-i': { ...D1, activity: 'choice-board.compare-length.k-md-2' }, 'K:order-by-size': D1, 'K:classify-count-kinds': { ...D1, activity: 'choice-board.sort-count.k-md-b-3' },
    // 2. quanti sono (4-6)
    'P:how-many-are-we': D1, 'K:one-to-one': D1, 'K:count-how-many': { ...D1, tool: 'ten-frame', activity: 'ten-frame.how-many.0-10.animals' }, 'K:move-and-count': D1, 'K:subitize': { ...D1, tool: 'number-talk-easel', activity: 'choice-board.how-many-group.k-c-c-b-5' },
    'K:count-out-n': { ...D1, activity: 'ten-frame.count-to-10.make-n.animals' }, 'K:conservation': { ...D1, tool: 'the-queue' }, 'K:zero': D1,
    // 3. di più, di meno (7-8)
    'K:compare-groups': D1, 'dove-sono-di-piu-dove-sono': { ...D1, activity: 'choice-board.which-more.k-c-c-6' }, 'K:one-more-one-less': { ...D1, tool: 'ten-frame' }, 'K:find-the-change': D1, 'K:estimate': { ...D1, tool: 'estimation-jar' },
    // 4. forme (9-11)
    'K:shape-naming': { ...D2, noHard: ['K-368'], tool: 'shape-stretcher', activity: 'choice-board.shape-id.k-g-a-2' }, 'K:scene-search': D1, 'K:count-sides': { ...D1, activity: 'choice-board.count-sides.k-g-b-4' }, 'K:compose-shapes': D1, 'K:faces-of-solids': D1, 'K:mirror-image': { ...D1, tool: 'folding-sheet' }, 'K:draw-shapes': D1,
    // 5. ritmi (12-14)
    'K:patterns': { ...D2, tool: 'pattern-bench' }, 'completo-la-sequenza': { ...D1, tool: 'pattern-bench' }, 'grande-e-piccolo-su-e-giu': D1, 'P:nature-pattern-mat': D1, 'K:patterns-around-us': D1, 'K:arrow-code-paths': D2,
    // 6. numeri da 0 a 10 (15-18)
    'K:numbers-around-us': D2, 'K:numeral-formation': { ...D2, core: { 'K-467': 1 }, noHard: ['K-467'] },   // level 2 of K-467 traces 6 to 10, which the next lesson holds
    'traccio-i-numeri-da-5-a': { ...D2, noEasy: ['K-237'], noHard: ['K-237'] },   // the easy and the hard K-237 hold one single numeral
    'K:count-forward-missing': { ...D2, tool: 'choral-counting', activity: 'choice-board.next-number.k-cc-a-2' }, 'K:before-after-back': { ...D1, core: { 'K-021': 1, 'K-022': 1 }, noHard: ['K-021', 'K-022'], tool: 'number-line' }, 'conto-all-indietro-dieci-nove-otto': D1, 'K:ordinal-position': { ...D1, tool: 'the-queue' },   // before, after and between stay within 10: 11 to 20 come in spring
    // 7. numeri nascosti (19-20)
    'K:number-bonds-k': { ...D2, core: { 'K-454': 1, 'K-636': 1 }, noHard: ['K-454'], tool: 'rekenrek' }, 'quanti-sono-nascosti-nella-mano': { ...D1, tool: 'part-whole-frame' }, 'le-casette-dei-numeri': { ...D1, core: { 'K-456': 1 }, noHard: ['K-456'] }, 'dieci-dita-quante-sono-piegate': { ...D1, noHard: ['K-457'], activity: 'numberbond.make-ten.k-oa-a-4' },
    // 8. aggiungo, tolgo, divido (21-23)
    'K:combine-groups': D1, 'K:take-away': { ...D1, noHard: ['K-451'], tool: 'ten-frame' }, 'piccole-storie-con-i-numeri': D2, 'uno-a-te-uno-a-me': D1, 'K:whole-and-half': D1, 'K:explain-how-i-solved': D2,
    // 9. misuro (24-26)
    'K:estimate-with-hands-and-feet': D2, 'K:measure-fair': D1, 'K:heavy-light': D1, 'K:weigh-with-a-balance': D2, 'K:which-holds-more': D2,
    // 10. tempo e raccolte (27-29)
    'K:my-day': D1, 'K:days-of-week': { ...D2, core: { 'K-337': 1 }, noHard: ['K-321', 'K-337'], tool: 'calendar-wall' }, 'K:simple-calendar': D1, 'K:how-long-does-it-take': D1, 'K:tally-marks': D1, 'K:make-a-picture-graph': D2,
    // 11. oltre il dieci (30-32)
    'undici-dodici-tredici-conto-fino-a': { ...D2, tool: 'the-queue' }, 'K:teen-numbers': { ...D2, tool: 'counting-cups' }, 'traccio-i-numeri-da-11-a': D1, 'quale-numero-manca-la-fila-fino': { ...D1, tool: 'choral-counting' }, 'K:count-on': D2,
    // 12. giochi e bottega (33-34)
    'K:moves-on-a-track': D1, 'K:odd-even-pairing': { ...D1, tool: 'pair-gate' }, 'K:dice-tally-which-more-often': D1, 'K:pay-with-whole-euros': D2,
  },
  PLANS: [{
    id: 'plan-k-math', slug: 'programmazione-annuale-matematica-infanzia-5-anni', grade: 'K', subject: 'math',
    title: 'Numeri, forme e misure, 5 anni: programmazione annuale di {weeks} settimane',
    metaTitle: 'Programmazione matematica infanzia 5 anni, per settimane',
    metaDescription: 'Matematica alla scuola dell’infanzia, 5 anni: programmazione di {weeks} settimane con {units} unità, dal contare i presenti alle forme, alle misure, alla bottega.',
    units: K,
  }],
};
