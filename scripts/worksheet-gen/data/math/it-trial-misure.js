/** it-trial-misure.js: the words of the four Italian pages on measuring, classe prima (batch it-trial, Daily Teaching System, 2026-12-29).
 *  Every noun stands with its article and the preposition it needs; no page puts a bare noun into a frame. */
'use strict';

/* ---- G1-675: what a class can measure with the body. [drawing of e2-math-art.js, name, side, about how many a child of six counts] */
const CLASSE = {
  spanna: [['table', 'il banco', 'lunghezza', 5], ['tableHeight', 'il banco', 'altezza', 4], ['notebook', 'il quaderno', 'altezza', 2], ['sill', 'il davanzale', 'lunghezza', 8], ['bench', 'la panca', 'lunghezza', 12]],
  piede: [['doorWidth', 'la porta', 'larghezza', 4], ['rug', 'il tappeto', 'lunghezza', 9], ['corridor', 'il corridoio', 'larghezza', 13]],
  passo: [['room', 'l’aula', 'lunghezza', 16], ['roomShort', 'l’aula', 'larghezza', 13], ['board', 'la lavagna', 'lunghezza', 5]],
};
const UNITA = { spanna: ['spanna', 'spanne', 'dal pollice al mignolo'], piede: ['piede', 'piedi', 'dal tallone alla punta'], passo: ['passo', 'passi', 'da un tallone all’altro'] };
/** level 1, task 1: the thing with the hands or feet laid along it. [name, colour, legs, unit, fewest, most, the question] */
const LUNGO = {
  banco: ['il banco', '#C98F55', 1, 'spanna', 4, 6, 'Quante spanne è lungo il banco?'],
  cattedra: ['la cattedra', '#A9743F', 1, 'spanna', 8, 10, 'Quante spanne è lunga la cattedra?'],
  scaffale: ['lo scaffale', '#D8B98A', 0, 'spanna', 5, 8, 'Quante spanne è lungo lo scaffale?'],
  tappeto: ['il tappeto', '#D9737A', 0, 'piede', 6, 9, 'Quanti piedi è lungo il tappeto?'],
  asse: ['l’asse di legno', '#C98F4C', 0, 'piede', 4, 7, 'Quanti piedi è lunga l’asse di legno?'],
};
/** level 2, task 1: what fits better in real life. [picture or drawing, name, spanne | passi] */
const CONVIENE = [
  ['classroom/notebook', 'un quaderno', 'spanne'], ['classroom/book', 'un libro', 'spanne'], ['classroom/backpack', 'uno zaino', 'spanne'], ['classroom/chair', 'una sedia', 'spanne'], ['toys/teddy_bear', 'un orsacchiotto', 'spanne'], ['furniture/cushion', 'un cuscino', 'spanne'],
  ['vehicles/bus', 'un autobus', 'passi'], ['vehicles/train', 'un treno', 'passi'], ['vehicles/truck', 'un camion', 'passi'], ['miscellaneous/house', 'una casa', 'passi'], ['e2:room', 'un’aula', 'passi'], ['vehicles/ship', 'una nave', 'passi'],
];
/** level 2, task 3: two children, one thing. [name, the thing, one count, the other child, count, what is asked, who] */
const MANI = [
  ['Omar', 'il banco', 6, 'Emma', 5, 'più grande', 'Emma'], ['Sofia', 'la panca', 11, 'Leonardo', 13, 'più piccola', 'Leonardo'], ['Aisha', 'la cattedra', 9, 'Pietro', 11, 'più grande', 'Aisha'],
  ['Mattia', 'il davanzale', 8, 'Ginevra', 7, 'più piccola', 'Mattia'], ['Ioana', 'lo scaffale', 10, 'Tommaso', 8, 'più grande', 'Tommaso'],
];
/** level 3, task 2: thinking about units. [text, options | null, key, kind and values for the gate] */
const RAGIONA = {
  numero: [
    ['Misuri il corridoio prima con i passi e poi con i piedi. Quale numero è più grande?', ['quello dei passi', 'quello dei piedi'], 'quello dei piedi', { u: ['passi', 'piedi'], q: 'max' }],
    ['Misuri il cortile prima con le spanne e poi con i passi. Quale numero è più piccolo?', ['quello delle spanne', 'quello dei passi'], 'quello dei passi', { u: ['spanne', 'passi'], q: 'min' }],
    ['Misuri l’aula prima con i passi e poi con le spanne. Quale numero è più grande?', ['quello dei passi', 'quello delle spanne'], 'quello delle spanne', { u: ['passi', 'spanne'], q: 'max' }],
    ['Misuri la palestra prima con i piedi e poi con i passi. Quale numero è più piccolo?', ['quello dei piedi', 'quello dei passi'], 'quello dei passi', { u: ['piedi', 'passi'], q: 'min' }],
    ['Misuri la lavagna prima con i passi e poi con le spanne. Quale numero è più piccolo?', ['quello dei passi', 'quello delle spanne'], 'quello dei passi', { u: ['passi', 'spanne'], q: 'min' }],
  ],
  adulto: [
    ['La maestra attraversa l’aula e conta 8 passi. Poi la attraversa Mattia. Conta più passi o meno passi?', ['più passi', 'meno passi'], 'più passi', { who: 'bambino' }],
    ['Aurora attraversa il corridoio e conta 6 passi. Poi lo attraversa il maestro. Conta più passi o meno passi?', ['più passi', 'meno passi'], 'meno passi', { who: 'adulto' }],
    ['Il maestro misura il tappeto e conta 7 piedi. Poi lo misura Blessing. Conta più piedi o meno piedi?', ['più piedi', 'meno piedi'], 'più piedi', { who: 'bambino' }],
    ['Andrei misura la cattedra e conta 10 spanne. Poi la misura la maestra. Conta più spanne o meno spanne?', ['più spanne', 'meno spanne'], 'meno spanne', { who: 'adulto' }],
    ['Il maestro attraversa l’atrio e conta 9 passi. Poi lo attraversa Lorenzo. Conta più passi o meno passi?', ['più passi', 'meno passi'], 'più passi', { who: 'bambino' }],
  ],
  conto: [
    ['Un tappeto è lungo 8 piedi. Metti due tappeti uguali in fila. Quanti piedi sono in tutto?', null, 16, { calc: '8 + 8', u: 'piedi' }],
    ['La panca è lunga 12 spanne. Chen ne ha già contate 9. Quante spanne mancano?', null, 3, { calc: '12 − 9', u: 'spanne' }],
    ['Il corridoio è lungo 20 passi. Giulia è arrivata a 14. Quanti passi mancano?', null, 6, { calc: '20 − 14', u: 'passi' }],
    ['Un banco è lungo 5 spanne. Metti tre banchi in fila. Quante spanne sono in tutto?', null, 15, { calc: '5 + 5 + 5', u: 'spanne' }],
    ['La cattedra è lunga 10 spanne, il banco 6. Quante spanne è più lunga la cattedra?', null, 4, { calc: '10 − 6', u: 'spanne' }],
  ],
};

/* ---- G1-910: the things that lie on the ruler (drawn in the page file): [kind, name, the question] */
const COSE = [['nastro', 'il nastro', 'È lungo'], ['matita', 'la matita', 'È lunga'], ['bastoncino', 'il bastoncino', 'È lungo'], ['bruco', 'il bruco', 'È lungo'], ['spago', 'lo spago', 'È lungo']];
/** level 3, task 2: the ruler was laid badly. [child, thing, where it begins, how long it is] */
const SBAGLIO = [['Omar', 'nastro', 2, 7], ['Emma', 'matita', 1, 8], ['Edoardo', 'spago', 3, 6], ['Aisha', 'bastoncino', 2, 9], ['Lorenzo', 'nastro', 4, 5]];

/* ---- G1-909: [picture, 'la lunghezza della …' (level 1), cm | m, 'Quanto è lunga …?' (level 2), how long about, two lengths that cannot be] */
const LUNGHEZZE = [
  ['classroom/pencil', 'la lunghezza della matita', 'cm', 'Quanto è lunga una matita?', '15 cm', ['15 m', '1 m']],
  ['classroom/eraser', 'la lunghezza della gomma', 'cm', 'Quanto è lunga una gomma?', '4 cm', ['4 m', '1 m']],
  ['classroom/scissors', 'la lunghezza delle forbici', 'cm', 'Quanto sono lunghe le forbici?', '13 cm', ['13 m', '2 m']],
  ['around the house/toothbrush', 'la lunghezza dello spazzolino', 'cm', 'Quanto è lungo uno spazzolino?', '17 cm', ['17 m', '2 m']],
  ['kitchen tools/spoon', 'la lunghezza del cucchiaio', 'cm', 'Quanto è lungo un cucchiaio?', '20 cm', ['20 m', '2 m']],
  ['vegetables/carrot', 'la lunghezza della carota', 'cm', 'Quanto è lunga una carota?', '16 cm', ['16 m', '1 m']],
  ['fruits/banana', 'la lunghezza della banana', 'cm', 'Quanto è lunga una banana?', '18 cm', ['18 m', '2 m']],
  ['around the house/key', 'la lunghezza della chiave', 'cm', 'Quanto è lunga una chiave?', '6 cm', ['6 m', '1 m']],
  ['insects and bugs/ant', 'la lunghezza della formica', 'cm', 'Quanto è lunga una formica?', '1 cm', ['1 m', '20 cm']],
  ['classroom/book', 'la lunghezza del libro', 'cm', 'Quanto è lungo un libro?', '20 cm', ['20 m', '2 m']],
  ['vehicles/bus', 'la lunghezza dell’autobus', 'm', 'Quanto è lungo un autobus?', '12 m', ['12 cm', '1 m']],
  ['vehicles/car', 'la lunghezza dell’automobile', 'm', 'Quanto è lunga un’automobile?', '4 m', ['4 cm', '20 cm']],
  ['e2:room', 'la lunghezza dell’aula', 'm', 'Quanto è lunga un’aula?', '8 m', ['8 cm', '1 m']],
  ['miscellaneous/house', 'l’altezza della casa', 'm', 'Quanto è alta una casa?', '7 m', ['7 cm', '20 cm']],
  ['tree/oak', 'l’altezza della quercia', 'm', 'Quanto è alta una quercia molto vecchia?', '20 m', ['20 cm', '2 cm']],
  ['vehicles/truck', 'la lunghezza del camion', 'm', 'Quanto è lungo un camion?', '8 m', ['8 cm', '1 m']],
  ['zoo animals/giraffe', 'l’altezza della giraffa', 'm', 'Quanto è alta una giraffa?', '5 m', ['5 cm', '20 cm']],
  ['around the house/door', 'l’altezza della porta', 'm', 'Quanto è alta una porta?', '2 m', ['2 cm', '20 cm']],
  ['vehicles/train', 'la lunghezza del treno', 'm', null, null, null],
  ['around the house/bed', null, null, 'Quanto è lungo un letto?', '2 m', ['2 cm', '20 m']],
];
/** level 3: true or false. [sentence, true, how the gate works it out: two lengths in cm and what is said of them] */
const VF = [
  ['2 m sono più di 90 cm.', 1, [200, '>', 90]], ['Una penna è più corta di 1 m.', 1, [15, '<', 100]], ['Un autobus è più lungo di 2 m.', 1, [1200, '>', 200]],
  ['Un letto è lungo circa 2 m.', 1, [200, '=', 200]], ['1 m è più di 50 cm.', 1, [100, '>', 50]], ['Una porta è più alta di 1 m.', 1, [200, '>', 100]], ['10 cm sono meno di 1 m.', 1, [10, '<', 100]],
  ['Un letto è lungo 20 cm.', 0, [200, '=', 20]], ['Una formica è lunga 1 m.', 0, [1, '=', 100]], ['20 cm sono più di 1 m.', 0, [20, '>', 100]], ['Una matita è lunga 15 m.', 0, [15, '=', 1500]],
  ['Un’aula è lunga 8 cm.', 0, [800, '=', 8]], ['1 m è uguale a 10 cm.', 0, [100, '=', 10]], ['Un banco è alto 6 m.', 0, [65, '=', 600]], ['1 m è meno di 90 cm.', 0, [100, '<', 90]],
];
/** level 3: lengths to put in order; [child, pieces of 10 cm used from a ribbon of 1 m, and then again] */
const ORDINE = [['1 m', '30 cm', '2 m', '80 cm'], ['20 cm', '3 m', '1 m', '60 cm'], ['2 m', '90 cm', '10 cm', '1 m'], ['70 cm', '1 m', '40 cm', '5 m'], ['3 m', '50 cm', '2 m', '15 cm']];
const NASTRO = [['Sofia', 3, 2], ['Omar', 4, 4], ['Emma', 2, 1], ['Chen', 5, 1], ['Pietro', 6, 3]];

/* ---- G1-911: [picture, noun, with article, 'della mela', 'come la mela', m | f, grams, plural, 'una mela'] */
const PESI = {
  foglia: ['spring/leaf', 'foglia', 'la foglia', 'della foglia', 'f', 1, 'foglie', 'una foglia'],
  matita: ['classroom/pencil', 'matita', 'la matita', 'della matita', 'f', 6, 'matite', 'una matita'],
  pastello: ['classroom/crayon', 'pastello', 'il pastello', 'del pastello', 'm', 6, 'pastelli', 'un pastello'],
  dado: ['toys/dice', 'dado', 'il dado', 'del dado', 'm', 6, 'dadi', 'un dado'],
  calzino: ['accessories/sock', 'calzino', 'il calzino', 'del calzino', 'm', 30, 'calzini', 'un calzino'],
  carota: ['vegetables/carrot', 'carota', 'la carota', 'della carota', 'f', 85, 'carote', 'una carota'],
  mandarino: ['fruits/clementine', 'mandarino', 'il mandarino', 'del mandarino', 'm', 85, 'mandarini', 'un mandarino'],
  mela: ['fruits/apple', 'mela', 'la mela', 'della mela', 'f', 170, 'mele', 'una mela'],
  pera: ['fruits/pear', 'pera', 'la pera', 'della pera', 'f', 170, 'pere', 'una pera'],
  patata: ['vegetables/potato', 'patata', 'la patata', 'della patata', 'f', 170, 'patate', 'una patata'],
  libro: ['classroom/book', 'libro', 'il libro', 'del libro', 'm', 500, 'libri', 'un libro'],
  pentola: ['kitchen tools/pot', 'pentola', 'la pentola', 'della pentola', 'f', 1200, 'pentole', 'una pentola'],
  martello: ['tools/hammer', 'martello', 'il martello', 'del martello', 'm', 900, 'martelli', 'un martello'],
  zucca: ['vegetables/pumpkin', 'zucca', 'la zucca', 'della zucca', 'f', 4000, 'zucche', 'una zucca'],
  zaino: ['classroom/backpack', 'zaino', 'lo zaino', 'dello zaino', 'm', 4500, 'zaini', 'uno zaino'],
};
/** two different things that weigh about the same: the scale has to be read, the pictures do not tell it */
const PARI = [['mela', 'pera'], ['patata', 'mela'], ['matita', 'pastello'], ['dado', 'matita'], ['carota', 'mandarino'], ['pera', 'patata'], ['pastello', 'dado']];
/** level 3: two small ones weigh as much as one big one, and something is heavier than the big one: [small, big, heaviest] */
const DOPPIO = [['mandarino', 'mela', 'zucca'], ['carota', 'pera', 'libro'], ['mandarino', 'patata', 'zaino'], ['carota', 'mela', 'martello'], ['mandarino', 'pera', 'pentola']];

module.exports = { CLASSE, UNITA, LUNGO, CONVIENE, MANI, RAGIONA, COSE, SBAGLIO, LUNGHEZZE, VF, ORDINE, NASTRO, PESI, PARI, DOPPIO };
