/**
 * it.units-trial-checks.js: the cards of the unit check of it1-mat-misure (classe prima, measures; it-trial, 2026-12-29). Written in Italian for children who hear the question.
 * No thing of a card stands with the same measure on a sheet of the unit. The engine sets the places of the right answers. The part the teacher watches: rubrics/it.json.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-trial-checks-figs.js'), { E, W, C, L } = engine.H;
const pic = (p, c, px = 44) => [() => F.P(p, px), c];
const good = [(k) => () => F.measured(k, 'oikein'), 'quadretti da un capo all’altro, senza spazi'], gaps = [(k) => () => F.measured(k, 'raot'), 'quadretti con degli spazi in mezzo'], late = [(k) => () => F.measured(k, 'alku'), 'quadretti che cominciano troppo avanti'];
const which = (q, k, ...l) => L(q, ...l.map(([f, c]) => [f(k), c]));
const count = (q, k, n) => E(q, '', n, 'quadretti', { fig: () => F.frame(F.ruler(k, n)) });
const cm = (q, k, n) => E(q, '', n, 'cm', { wide: 1, fig: () => F.ruler10(k, n) });   // the ruler at true size: 1 cm = 10 mm on paper
const start = (k, what) => C('Dove è messo bene il righello?', null, [() => F.laid(k, 0), `${what} comincia dallo 0`], [() => F.laid(k, 1), `${what} comincia dall’1`], [() => F.laid(k, 'bordo'), `${what} comincia dal bordo di plastica`]);
const pans = (q, a, b, down, right, wrong) => C(q, () => F.scale(a, b, down), pic(...right), pic(...wrong));
const says = (a, b, down, ...o) => W('Che cosa dice la bilancia?', { col: 1, fig: () => F.scale(a, b, down) }, ...o);
module.exports = engine({ loc: 'it', name: 'units-trial', units: { 'it1-mat-misure': {
  'G1-574': ['Guarda bene i quadretti. Cerchia la misura fatta bene o scrivi il numero.',
    which('Dove è misurata bene la sciarpa?', 'huivi', good, gaps, late), count('Quanti quadretti è lunga la matita?', 'kyna', 9),
    which('Dove è misurato bene il bastoncino?', 'keppi', good, late, gaps), count('Quanti quadretti è lungo il nastro?', 'nauha', 8)],
  'G1-910': ['Guarda bene il righello. Scrivi quanti centimetri sono o cerchia la figura giusta.',
    cm('Quanti centimetri è lunga la sciarpa della bambola?', 'huivi', 8), start('kyna', 'la matita'),
    cm('Quanti centimetri è lungo il nastro?', 'nauha', 9), start('keppi', 'il bastoncino')],
  'G1-909': ['Pensa alle cose vere, non al disegno. Cerchia la risposta giusta.',
    C('Che cosa è più lungo di 1 metro?', null, pic('vehicles/boat', 'una barca'), pic('vegetables/cucumber', 'un cetriolo'), pic('clothing/glove', 'un guanto')),
    W('Quanto può essere lunga la scarpa di un bambino?', { fig: () => F.P('clothing/shoe', 50) }, '20 cm', '2 cm', '20 m'),
    C('Che cosa è più corto di 1 metro?', null, pic('kitchen tools/fork', 'una forchetta'), pic('vehicles/helicopter', 'un elicottero'), pic('farm animals/horse', 'un cavallo')),
    W('Quanto può essere lunga una bicicletta?', { fig: () => F.P('vehicles/bicycle', 50) }, '2 m', '2 cm', '20 m')],
  'G1-911': ['Guarda la bilancia e cerchia la risposta giusta.',
    pans('Che cosa pesa di meno, il calzino o il libro?', 'accessories/sock', 'classroom/book', -1, ['accessories/sock', 'il calzino'], ['classroom/book', 'il libro']),
    says('fruits/lemon', 'vegetables/tomato', 0, 'Pesano uguale.', 'Il limone pesa di più.', 'Il pomodoro pesa di più.'),
    pans('Che cosa pesa di meno, il cappello o il martello?', 'clothing/hat', 'tools/hammer', -1, ['clothing/hat', 'il cappello'], ['tools/hammer', 'il martello']),
    says('clothing/shoe', 'clothing/glove', 1, 'La scarpa pesa di più.', 'Il guanto pesa di più.', 'Pesano uguale.')],
} }, write: { 'G1-675': [['misure-a', 'Misura il banco con le spanne e la lunghezza del tappeto con i piedi.'], ['misure-b', 'Misura la cattedra con le spanne e la lunghezza della lavagna con i piedi.']] } });
