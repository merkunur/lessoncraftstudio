/** es-trial-medir.js: the words of the five Mexican pages on measuring, primer grado (batch es-trial, Daily Teaching System, 2026-12-30).
 *  Every noun stands with its article; no page puts a bare noun into a frame. */
'use strict';

/* ---- K-164, level 1: who walks. [picture, with article]; no two of them look alike beside a ribbon (no chick beside the duckling) */
const CAMINAN = [
  ['insects and bugs/ant', 'la hormiga'], ['insects and bugs/snail', 'el caracol'], ['insects and bugs/ladybug', 'la catarina'], ['insects and bugs/caterpillar', 'la oruga'],
  ['animals/rabbit', 'el conejo'], ['animals/turtle', 'la tortuga'], ['birds 2/duck', 'el patito'],
];
/** level 2, task 1: [drawing, with article, narrowest px, widest px] */
const MUEBLES = [['librero', 'el librero', 92, 130], ['mesa', 'la mesa', 110, 165], ['banca', 'la banca', 110, 170], ['caja', 'la caja', 80, 120], ['ropero', 'el mueble de dos puertas', 84, 125], ['cama', 'la cama', 120, 170]];
/** level 3, task 1: things nobody can carry side by side. [picture, name, side, cm; the strip shows them at the same scale] */
const MARCAS = [
  ['classroom/whiteboard', 'el pizarrón', 'de largo', 240], ['around the house/door', 'la puerta', 'de alto', 200], ['around the house/window', 'la ventana', 'de ancho', 110], ['furniture/bench', 'la banca', 'de largo', 150],
  ['furniture/table', 'la mesa', 'de ancho', 75], ['around the house/rug', 'el tapete', 'de largo', 175], ['classroom/desk', 'el pupitre', 'de ancho', 60],
];
/** level 3, task 2: two sentences, no picture; nobody knows beforehand whose is longer. [the thing, whose is the shortest, the middle one, the longest] */
const TERNAS = [
  ['listón', 'Itzel', 'Diego', 'Mateo'], ['popote', 'Santiago', 'Camila', 'Renata'], ['hilo', 'Emiliano', 'Sofía', 'Tadeo'], ['palito', 'Regina', 'Ángel', 'Citlali'], ['lápiz', 'Leonardo', 'Ximena', 'Valentina'],
  ['cordón', 'Yaretzi', 'Santiago', 'Sofía'], ['gis', 'Mateo', 'Itzel', 'Emiliano'], ['papalote', 'Camila', 'Tadeo', 'Regina'], ['collar', 'Diego', 'Valentina', 'Ángel'], ['pincel', 'Renata', 'Leonardo', 'Ximena'],
];

/* ---- G1-675: what a class can measure with the body. [drawing of e2-math-art.js, name, side, about how many a child of six counts] */
const SALON = {
  cuarta: [['table', 'la mesa', 'largo', 5], ['tableHeight', 'la mesa', 'alto', 4], ['notebook', 'el cuaderno', 'alto', 2], ['sill', 'la ventana', 'ancho', 8], ['bench', 'la banca', 'largo', 12]],
  pie: [['doorWidth', 'la puerta', 'ancho', 5], ['rug', 'el tapete', 'largo', 9], ['corridor', 'el pasillo', 'ancho', 11]],
  paso: [['room', 'el salón', 'largo', 16], ['roomShort', 'el salón', 'ancho', 13], ['board', 'el pizarrón', 'largo', 5]],
};
const UNIDAD = { cuarta: ['cuarta', 'cuartas', 'del pulgar al meñique'], pie: ['pie', 'pies', 'del talón a la punta'], paso: ['paso', 'pasos', 'de un talón al otro'] };
/** level 1, task 1: the thing with the hands or feet laid along it. [name, colour, legs, unit, fewest, most, the question] */
const LARGO = {
  mesa: ['la mesa', '#C98F55', 1, 'cuarta', 4, 6, '¿Cuántas cuartas mide la mesa?'],
  escritorio: ['el escritorio', '#A9743F', 1, 'cuarta', 8, 10, '¿Cuántas cuartas mide el escritorio?'],
  repisa: ['la repisa', '#D8B98A', 0, 'cuarta', 5, 8, '¿Cuántas cuartas mide la repisa?'],
  tapete: ['el tapete', '#D9737A', 0, 'pie', 6, 9, '¿Cuántos pies mide el tapete?'],
  tabla: ['la tabla', '#C98F4C', 0, 'pie', 4, 7, '¿Cuántos pies mide la tabla?'],
};
/** level 2, task 1: what suits better in real life. [picture or drawing, name, cuartas | pasos] */
const CONVIENE = [
  ['classroom/notebook', 'un cuaderno', 'cuartas'], ['classroom/book', 'un libro', 'cuartas'], ['classroom/backpack', 'una mochila', 'cuartas'], ['classroom/chair', 'una silla', 'cuartas'], ['toys/teddy_bear', 'un oso de peluche', 'cuartas'], ['around the house/pillow', 'una almohada', 'cuartas'],
  ['vehicles/bus', 'un autobús', 'pasos'], ['vehicles/train', 'un tren', 'pasos'], ['vehicles/truck', 'un camión de carga', 'pasos'], ['miscellaneous/house', 'una casa', 'pasos'], ['e2:room', 'un salón', 'pasos'], ['vehicles/ship', 'un barco', 'pasos'],
];
/** level 2, task 3: two children, one thing. [name, the thing, one count, the other child, count, what is asked, who] */
const MANOS = [
  ['Diego', 'la mesa', 6, 'Regina', 5, 'más grande', 'Regina'], ['Sofía', 'la banca', 11, 'Leonardo', 13, 'más chica', 'Leonardo'], ['Itzel', 'el escritorio', 9, 'Mateo', 11, 'más grande', 'Itzel'],
  ['Emiliano', 'la repisa', 8, 'Camila', 7, 'más chica', 'Emiliano'], ['Yaretzi', 'el librero', 10, 'Tadeo', 8, 'más grande', 'Tadeo'],
];
/** level 3, task 2: thinking about units. [text, options | null, key, kind and values for the gate] */
const RAZONA = {
  numero: [
    ['Mides el pasillo primero con pasos y luego con pies. ¿Qué número sale mayor?', ['el de los pasos', 'el de los pies'], 'el de los pies', { q: 'max' }],
    ['Mides el patio primero con cuartas y luego con pasos. ¿Qué número sale menor?', ['el de las cuartas', 'el de los pasos'], 'el de los pasos', { q: 'min' }],
    ['Mides el salón primero con pasos y luego con cuartas. ¿Qué número sale mayor?', ['el de los pasos', 'el de las cuartas'], 'el de las cuartas', { q: 'max' }],
    ['Mides la cancha primero con pies y luego con pasos. ¿Qué número sale menor?', ['el de los pies', 'el de los pasos'], 'el de los pasos', { q: 'min' }],
    ['Mides el pizarrón primero con pasos y luego con cuartas. ¿Qué número sale menor?', ['el de los pasos', 'el de las cuartas'], 'el de los pasos', { q: 'min' }],
  ],
  adulto: [
    ['La maestra cruza el salón y cuenta 8 pasos. Luego lo cruza Santiago. ¿Cuenta más pasos o menos pasos?', ['más pasos', 'menos pasos'], 'más pasos', {}],
    ['Valentina cruza la biblioteca y cuenta 6 pasos. Luego la cruza el maestro. ¿Cuenta más pasos o menos pasos?', ['más pasos', 'menos pasos'], 'menos pasos', {}],
    ['El maestro mide el tapete y cuenta 6 pies. Luego lo mide Renata. ¿Cuenta más pies o menos pies?', ['más pies', 'menos pies'], 'más pies', {}],
    ['Ángel mide el escritorio y cuenta 10 cuartas. Luego lo mide la maestra. ¿Cuenta más cuartas o menos cuartas?', ['más cuartas', 'menos cuartas'], 'menos cuartas', {}],
    ['El maestro cruza la biblioteca y cuenta 9 pasos. Luego la cruza Ximena. ¿Cuenta más pasos o menos pasos?', ['más pasos', 'menos pasos'], 'más pasos', {}],
  ],
  cuenta: [
    ['Un tapete mide 8 pies de largo. Pones dos tapetes iguales en fila. ¿Cuántos pies miden juntos?', null, 16, { calc: '8 + 8', u: 'pies' }],
    ['La banca mide 12 cuartas. Citlali ya contó 9. ¿Cuántas cuartas le faltan?', null, 3, { calc: '12 − 9', u: 'cuartas' }],
    ['El pasillo mide 20 pasos de largo. Mateo va en el paso 14. ¿Cuántos pasos le faltan?', null, 6, { calc: '20 − 14', u: 'pasos' }],
    ['Una mesa mide 5 cuartas. Pones tres mesas iguales en fila. ¿Cuántas cuartas miden juntas?', null, 15, { calc: '5 + 5 + 5', u: 'cuartas' }],
    ['El escritorio mide 10 cuartas y la mesa mide 6. ¿Cuántas cuartas más mide el escritorio?', null, 4, { calc: '10 − 6', u: 'cuartas' }],
  ],
};

/* ---- G1-676: [drawing, with article, fewest px, most px]; a frijol is 28 px long, a cubo 56, a clip 84 */
const COSAS = [['pencil', 'el lápiz', 168, 504], ['brush', 'el pincel', 252, 504], ['crayon', 'el crayón', 168, 252], ['spoon', 'la cuchara', 168, 420], ['toothbrush', 'el cepillo', 252, 420], ['popote', 'el popote', 252, 504], ['liston', 'el listón', 168, 504], ['palito', 'el palito', 168, 420]];
const PZ = { frijol: ['frijol', 'frijoles', 28, 'm'], cubo: ['cubo', 'cubos', 56, 'm'], clip: ['clip', 'clips', 84, 'm'] };
/** level 2, the reason: [question, right, wrong, wrong] */
const PORQUE = [
  ['¿Por qué se necesitan más frijoles que clips?', 'porque el frijol es más corto', 'porque el frijol es de comer', 'porque los frijoles pesan más'],
  ['¿Por qué se necesitan menos clips que cubos?', 'porque el clip es más largo', 'porque el clip es de metal', 'porque los cubos son más altos'],
  ['¿Por qué se necesitan más cubos que clips?', 'porque el cubo es más corto', 'porque el cubo es de colores', 'porque los clips son delgados'],
  ['¿Por qué se necesitan menos cubos que frijoles?', 'porque el cubo es más largo', 'porque el cubo es cuadrado', 'porque los frijoles son negros'],
  ['¿Por qué se necesitan menos clips que frijoles?', 'porque el clip es más largo', 'porque el clip se dobla', 'porque los clips son nuevos'],
];
/** level 3, task 2: a number without its unit tells nothing. [child, number, child, number, whose thing] */
const SIN_UNIDAD = [['Ángel', 12, 'Regina', 4, 'lápiz'], ['Itzel', 6, 'Mateo', 15, 'popote'], ['Tadeo', 9, 'Ximena', 3, 'palito'], ['Sofía', 5, 'Emiliano', 14, 'listón'], ['Diego', 10, 'Citlali', 7, 'crayón']];
/** level 3, task 3: the same number, two units. [child, unit, child, unit, how many, whose thing] */
const MISMO_NUMERO = [['Renata', 'clip', 'Diego', 'frijol', 5, 'pincel'], ['Leonardo', 'frijol', 'Camila', 'cubo', 7, 'listón'], ['Yaretzi', 'cubo', 'Santiago', 'clip', 4, 'popote'], ['Mateo', 'cubo', 'Valentina', 'frijol', 6, 'lápiz'], ['Itzel', 'frijol', 'Tadeo', 'clip', 3, 'palito']];

/* ---- K-165 and G1-911: [picture, noun, with article, m | f, grams, plural, 'una pera'] */
const PESOS = {
  hoja: ['spring/leaf', 'hoja', 'la hoja', 'f', 1, 'hojas', 'una hoja'],
  'lápiz': ['classroom/pencil', 'lápiz', 'el lápiz', 'm', 6, 'lápices', 'un lápiz'],
  'crayón': ['classroom/crayon', 'crayón', 'el crayón', 'm', 6, 'crayones', 'un crayón'],
  dado: ['toys/dice', 'dado', 'el dado', 'm', 6, 'dados', 'un dado'],
  'calcetín': ['accessories/sock', 'calcetín', 'el calcetín', 'm', 30, 'calcetines', 'un calcetín'],
  zanahoria: ['vegetables/carrot', 'zanahoria', 'la zanahoria', 'f', 85, 'zanahorias', 'una zanahoria'],
  mandarina: ['fruits/clementine', 'mandarina', 'la mandarina', 'f', 85, 'mandarinas', 'una mandarina'],
  pera: ['fruits/pear', 'pera', 'la pera', 'f', 170, 'peras', 'una pera'],
  manzana: ['fruits/apple', 'manzana', 'la manzana', 'f', 170, 'manzanas', 'una manzana'],
  papa: ['vegetables/potato', 'papa', 'la papa', 'f', 170, 'papas', 'una papa'],
  libro: ['classroom/book', 'libro', 'el libro', 'm', 500, 'libros', 'un libro'],
  martillo: ['tools/hammer', 'martillo', 'el martillo', 'm', 700, 'martillos', 'un martillo'],
  olla: ['kitchen tools/pot', 'olla', 'la olla', 'f', 1200, 'ollas', 'una olla'],
  'piña': ['fruits/pineapple', 'piña', 'la piña', 'f', 1500, 'piñas', 'una piña'],
  calabaza: ['vegetables/pumpkin', 'calabaza', 'la calabaza', 'f', 4000, 'calabazas', 'una calabaza'],
};
/** two different things that weigh about the same: the scale has to be read, the pictures do not tell it */
const PARES = [['manzana', 'pera'], ['papa', 'manzana'], ['lápiz', 'crayón'], ['dado', 'lápiz'], ['zanahoria', 'mandarina'], ['pera', 'papa'], ['crayón', 'dado']];
/** level 3: two small ones weigh as much as one big one, and something is heavier than the big one: [small, big, heaviest] */
const DOBLE = [['mandarina', 'pera', 'piña'], ['zanahoria', 'manzana', 'libro'], ['mandarina', 'papa', 'calabaza'], ['zanahoria', 'pera', 'martillo'], ['mandarina', 'manzana', 'olla']];
/** K-165, level 2: big and light beside small and heavy, or the other way round. [picture, with article, how big it is drawn (px)] light → heavy */
const GRANDE = { globo: ['toys/balloon', 'el globo', 96], pelota: ['beach/beach_ball', 'la pelota de playa', 92], papalote: ['beach/kite', 'el papalote', 96], sombrero: ['beach/hat', 'el sombrero', 86] };
const CHICA = { martillo: ['tools/hammer', 'el martillo', 62], libro: ['classroom/book', 'el libro', 62], olla: ['kitchen tools/pot', 'la olla', 60], piña: ['fruits/pineapple', 'la piña', 66] };
const NORMAL = [[['vegetables/pumpkin', 'la calabaza', 92], ['fruits/strawberry', 'la fresa', 40]], [['music/guitar', 'la guitarra', 96], ['toys/dice', 'el dado', 36]], [['furniture/bench', 'la banca', 96], ['classroom/crayon', 'el crayón', 42]], [['music/drum', 'el tambor', 90], ['At the Supermarket/cookie', 'la galleta', 38]], [['vehicles/bicycle', 'la bicicleta', 98], ['accessories/sock', 'el calcetín', 42]]];
/** K-165, level 3: said about hefting. [sentence, true, what the gate checks it with] */
const DICHO = [
  ['Una cosa grande puede pesar poco.', 1], ['Una cosa chica puede pesar más que una grande.', 1], ['Si los brazos quedan parejos, las dos cosas pesan igual.', 1], ['El brazo que baja lleva la cosa que pesa más.', 1], ['Dos cajas del mismo tamaño pueden pesar diferente.', 1],
  ['La cosa más grande siempre pesa más.', 0], ['El brazo que sube lleva la cosa que pesa más.', 0], ['Dos cosas del mismo tamaño siempre pesan igual.', 0], ['Una caja vacía pesa lo mismo que una caja llena de libros.', 0], ['Con solo ver una caja cerrada sé cuánto pesa.', 0],
];

module.exports = { CAMINAN, MUEBLES, MARCAS, TERNAS, SALON, UNIDAD, LARGO, CONVIENE, MANOS, RAZONA, COSAS, PZ, PORQUE, SIN_UNIDAD, MISMO_NUMERO, PESOS, PARES, DOBLE, GRANDE, CHICA, NORMAL, DICHO };
