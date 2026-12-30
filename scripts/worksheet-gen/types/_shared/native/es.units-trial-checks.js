/**
 * es.units-trial-checks.js: the cards of the unit checks of es1-mat-parejas-10 and es1-mat-medir (primer grado, Mexico; es-trial, 2026-12-30). Written in Spanish for children who hear
 * the question. The mistakes of the notes are the wrong choices: the whole taken as a part, a pair that makes 9 or 11, the strip that ends furthest, the bigger number for the longer thing.
 * The engine sets the places of the right answers. The parts the teacher watches: rubrics/es.json.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_es-units-trial-checks-figs.js'), { E, W, FAST, C, L } = engine.H;
// --- juntar y separar
const part = (whole, a, b, n) => E(`Son ${whole} en total. ¿Qué número falta?`, '', n, '', { fig: () => `<div style="zoom:0.86">${F.bondQ(whole, a, b)}</div>` });
const tiles = (n, ...l) => C(`¿Cuál ficha de dominó tiene ${n} puntos en total?`, null, ...l.map(([a, b]) => [() => F.domino(a, b), `la ficha con ${a} y ${b}`]));
const under = (all, seen) => E(`Son ${all} fichas. ¿Cuántas no ves?`, '', all - seen, '', { fig: () => `<div style="zoom:0.7">${F.cup(seen)}</div>` });
// no + and no =: both signs are taught in the next unit of the year
const ten = (n) => E(`Aquí hay ${n}. ¿Cuántos faltan para llegar a 10?`, '', 10 - n, '', { fig: () => F.frame10(n) });
const pairs = (...l) => C('¿Qué pareja forma 10?', null, ...l.map(([a, b]) => [() => F.pair(a, b), `${a} y ${b}`]));
const mid = (rows, n) => E('¿Qué número falta?', '', n, '', { fig: () => `<div style="zoom:0.78">${F.wall(rows)}</div>` });
const top = (base, n) => E('¿Qué número va hasta arriba?', '', n, '', { fig: () => `<div style="zoom:0.78">${F.pyramid(base)}</div>` });
// --- medir
const tira = (q, l, right) => FAST(q, { fig: () => F.strips(l) }, right, ['A', 'B', 'C']);
const hueco = (m, rib, hole, right) => FAST(`¿Cabe ${m} en el hueco?`, { col: 1, fig: () => F.gap(rib, hole) }, right, ['Sí, y sobra lugar.', 'Sí, queda justo.', 'No cabe.']);
const good = [(k) => () => F.measured(k, 'oikein'), 'cuadros de orilla a orilla, sin huecos'], gaps = [(k) => () => F.measured(k, 'raot'), 'cuadros con huecos en medio'], late = [(k) => () => F.measured(k, 'alku'), 'cuadros que empiezan muy adelante'];
const which = (q, k, ...l) => L(q, ...l.map(([f, c]) => [f(k), c]));
const count = (q, k, n) => E(q, '', n, 'cuadros', { fig: () => F.frame(F.ruler(k, n)) });
const mas = (b, right) => W(`Mides una tira con clips. Luego mides la misma tira con ${b}s. ¿De qué necesitas más?`.replace('frijols', 'frijoles'), { fig: () => F.pieces('clip', b) }, right, 'clips', 'igual de los dos');
const largo = (q, a, b, ...o) => W(q, { fig: () => F.pieces(a, b) }, ...o);
const pic = (p, c, px = 44) => [() => F.P(p, px), c];
const pans = (q, a, b, down, right, wrong) => C(q, () => F.scale(a, b, down), pic(...right), pic(...wrong));
const says = (a, b, down, ...o) => W('¿Qué dice la balanza?', { col: 1, fig: () => F.scale(a, b, down) }, ...o);
module.exports = engine({ loc: 'es', name: 'units-trial', units: {
  'es1-mat-parejas-10': {
    'K-414': ['Mira el dibujo. Escribe el número o encierra la ficha correcta.',
      part(6, null, 2, 4), tiles(5, [4, 1], [5, 1], [2, 2]),
      part(6, null, 1, 5), tiles(6, [5, 1], [6, 1], [4, 1])],
    'K-416': ['Mira el dibujo y escribe el número que falta.',
      part(8, null, 3, 5), part(7, 5, null, 2),
      part(8, null, 2, 6), part(7, 4, null, 3)],
    'K-457': ['Hay fichas escondidas debajo del vaso. Escribe cuántas son.',
      under(10, 6), under(8, 6),
      under(10, 8), under(8, 5)],
    'G1-106': ['Escribe el número o encierra la pareja correcta.',
      ten(3), pairs([8, 2], [7, 2], [5, 6]),
      ten(4), pairs([7, 3], [5, 4], [8, 3])],
    'G1-266': ['Mira los ladrillos y escribe el número que falta.',
      mid([[null, 5], [6, 2, 3]], 8), top([5, 1, 2], 9),
      mid([[5, null], [2, 3, 4]], 7), top([3, 3, 1], 10)],
  },
  'es1-mat-medir': {
    'G1-140': ['Mira dónde empieza y dónde termina cada tira. Encierra la letra.',
      tira('¿Cuál tira es la más larga?', [[80, 120], [0, 160], [40, 100]], 'B'), tira('¿Cuál tira es la más corta?', [[90, 85], [0, 120], [20, 150]], 'A'),
      tira('¿Cuál tira es la más larga?', [[0, 165], [85, 125], [50, 95]], 'A'), tira('¿Cuál tira es la más corta?', [[10, 150], [0, 115], [100, 80]], 'C')],
    'K-164': ['El listón mide lo mismo que el mueble. Mira el hueco y encierra la respuesta.',
      hueco('la mesa', 150, 126, 'No cabe.'), hueco('el sillón', 96, 126, 'Sí, y sobra lugar.'),
      hueco('la cama', 100, 132, 'Sí, y sobra lugar.'), hueco('el librero', 156, 132, 'No cabe.')],
    'G1-574': ['Mira bien los cuadros. Encierra la medida bien hecha o escribe el número.',
      which('¿Dónde se midió bien el palito?', 'keppi', good, gaps, late), count('¿Cuántos cuadros mide el listón?', 'nauha', 7),
      which('¿Dónde se midió bien la bufanda?', 'huivi', good, late, gaps), count('¿Cuántos cuadros mide el lápiz?', 'kyna', 8)],
    'G1-676': ['Piensa en el largo de cada pieza. Encierra la respuesta correcta.',
      mas('frijol', 'frijoles'), largo('El lápiz de Ana mide 6 clips. El de Luis mide 6 frijoles. ¿Qué lápiz es más largo?', 'clip', 'frijol', 'el de Ana', 'el de Luis', 'son iguales'),
      mas('cubo', 'cubos'), largo('El popote de Hugo mide 5 cubos. El de Sara mide 5 clips. ¿Qué popote es más largo?', 'cubo', 'clip', 'el de Sara', 'el de Hugo', 'son iguales')],
    'G1-911': ['Mira la balanza y encierra la respuesta correcta.',
      pans('¿Qué pesa menos, el sombrero o el libro?', 'clothing/hat', 'classroom/book', -1, ['clothing/hat', 'el sombrero'], ['classroom/book', 'el libro']),
      says('clothing/shoe', 'accessories/sock', 1, 'El zapato pesa más.', 'El calcetín pesa más.', 'Pesan igual.'),
      pans('¿Qué pesa menos, el martillo o el guante?', 'tools/hammer', 'clothing/glove', 1, ['clothing/glove', 'el guante'], ['tools/hammer', 'el martillo']),
      says('classroom/crayon', 'vegetables/potato', -1, 'La papa pesa más.', 'El crayón pesa más.', 'Pesan igual.')],
  },
}, write: {
  'K-638': [['parejas-a', 'Separa 6 crayones en dos grupos. Encuentra todas las maneras y dilas en voz alta.'], ['parejas-b', 'Separa 7 taparroscas en dos grupos. Encuentra todas las maneras y dilas en voz alta.']],
  'G1-675': [['medir-a', 'Mide el largo de una mesa con cuartas y la raya del piso con pies.'], ['medir-b', 'Mide el largo del escritorio con cuartas y la raya del piso con pies.']],
} });
