'use strict';
/**
 * Spanish (Mexico): the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-28). A script of a week lesson names
 * only things its page shows. A noun of the picture library found in a script is allowed without the page when it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body
 *   homographs a form that is mostly not the picture ("como", "sobre", "vela")
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The teams write `examples`, `drawn` and `homographs` in a file of their own, lists/sub-words.<loc>-<lane>.js
 * (module.exports = { examples: {}, drawn: {}, homographs: [] }), never here. Never widen `direction` to silence a finding.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
const lanes = require('../lists/_lanes.js').words('es');
module.exports = {
  letter: '[a-záéíóúüñ]',
  letters: 'a-záéíóúüñ',
  generic: generic([
    'pizarrón', 'papel', 'hoja', 'hojas', 'lápiz', 'lápices', 'colores', 'crayón', 'crayones', 'crayola', 'crayolas', 'pluma', 'plumas', 'plumón',
    'plumones', 'goma', 'borrador', 'libro', 'libros', 'cuaderno', 'cuadernos', 'silla', 'sillas', 'mesa', 'mesas', 'banca', 'pupitre', 'pupitres',
    'puerta', 'puertas', 'ventana', 'ventanas', 'reloj', 'relojes', 'calendario', 'regla', 'reglas', 'tijeras', 'pegamento', 'lapicera', 'estuche',
    'mochila', 'caja', 'cajas', 'librero', 'mano', 'manos', 'dedo', 'dedos', 'pulgar', 'boca', 'labio', 'labios', 'diente', 'dientes', 'lengua', 'ojo',
    'ojos', 'oreja', 'orejas', 'oído', 'barbilla', 'brazo', 'brazos', 'rodilla', 'rodillas', 'cabeza', 'cuerpo', 'pie', 'pies', 'cubo', 'cubos']),
  direction: new Set([
    'círculo', 'círculos', 'anillo', 'anillos', 'cuadrado', 'cuadrados', 'rectángulo', 'rectángulos', 'triángulo', 'triángulos', 'rombo', 'rombos',
    'letra', 'letras', 'casilla', 'casillas', 'cuadro', 'cuadros', 'tarjeta', 'tarjetas', 'llave', 'cruz', 'rompecabezas', 'familia', 'familias',
    'línea', 'líneas', 'punto', 'puntos', 'página', 'páginas', 'dibujo', 'dibujos', 'imagen', 'imágenes', 'palabra', 'palabras', 'número', 'números',
    'balanza', 'balanzas', 'escalera', 'árbol', 'árboles', 'bandera', 'repisa', 'brújula', 'dado', 'dados', 'corazón', 'corazones', 'espejo', 'casa',
    'casas', 'resbaladilla', 'naranja', 'anaranjado', 'agua', 'planta', 'plantas', 'niño', 'niña', 'niños', 'bebé', 'hermano', 'hermana', 'mamá', 'papá',
    'madre', 'padre', 'abuela', 'abuelo', 'tía', 'tío', 'primo', 'prima', 'maestra', 'maestro', 'clase', 'escuela', 'cara', 'regalo', 'luz', 'comida',
    'pierna', 'cabello', 'hielo', 'torre', 'estrella', 'estrellas', 'piedra', 'piedras', 'calle', 'calles', 'camino', 'flecha', 'flechas', 'letrero',
    'tren', 'fila', 'filas', 'juego', 'moneda', 'monedas', 'billete', 'billetes', 'pelota', 'esfera', 'esferas', 'cilindro', 'pirámide', 'cono',
    'cuerda', 'máquina', 'esquina', 'esquinas', 'mitad', 'manecilla', 'manecillas', 'termómetro', 'columna', 'columnas', 'escalón', 'cadena', 'peso',
    'pesos', 'cuenta', 'cuentas', 'borde', 'marzo', 'marca', 'leer', 'escribir', 'dibujar', 'pintar', 'caminar', 'saltar', 'correr', 'sentarse', 'comer',
    'jugar', 'cantar', 'contar', 'dormir', 'beber', 'rojo', 'azul', 'verde', 'amarillo', 'negro', 'blanco', 'rosa', 'morado', 'café', 'gris']),
  homographs: new Set(['como', 'sobre', 'cerca', 'vela', 'cola', 'uno', 'sal', 'pasa', 'taza', 'sierra', 'cena', 'muñeca', 'tarde', 'nada', ...lanes.homographs]),
  examples: lanes.examples,
  drawn: lanes.drawn,
};
