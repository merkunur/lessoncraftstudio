/** What the class does together without a sheet in the Mexican substitute lessons, matemáticas, primer grado (es-units-trial, 2026-12-30): a game to begin with, a minute of movement
 *  after the first sheet, a game to end with. Nobody is out, nobody is compared, nothing asks about home. (grade, subject, week or time of year, kind) → text or null. UM2 adds its weeks. */
'use strict';
const morning = {
  early: 'El eco: aplaude varias veces, no más de diez, sin decir cuántas. Los alumnos escuchan con los ojos cerrados y enseñan el número con los dedos. Aplaude otra vez más rápido. Después de tres rondas aplaude un alumno.',
  middle: 'El número secreto: escribe un número del 1 al 20 en un papel y guárdalo. El grupo hace preguntas que se contestan con sí o no: “¿Es menor que 10?” Ve tachando en una tira del pizarrón los que ya no pueden ser.',
  late: '¿De cuántas formas se dice 15? Escribe el 15 en el pizarrón. En parejas buscan sumas y restas que den ese número. Junten seis u ocho y léanlas en voz alta. Al final escojan la que más los sorprendió.',
};
const closing = {
  early: 'La fila cambia: pasan cinco alumnos al frente. El grupo los mira y cierra los ojos mientras dos cambian de lugar. ¿Quiénes se movieron? ¿En qué lugar estaban y en cuál quedaron?',
  middle: 'Lluvia de palmadas: el grupo cuenta del 1 al 20, y en los números que dices al empezar no se habla, se aplaude. Empieza con uno solo, por ejemplo el 10. Luego agrega otros dos.',
  late: 'Dibujo a ciegas: di cuatro instrucciones cortas, una por una, y que cada quien las dibuje sin ver lo de los demás: un cuadrado grande, un círculo adentro, dos líneas arriba, un punto a un lado. Comparen: ¿en qué se parecen y en qué no?',
};
const pause = {
  early: '¡De pie! Di un número hasta el 5: todos dan esa cantidad de saltos en su lugar, sin hacer ruido al caer. Terminen contando del 5 al 0 mientras se sientan.',
  middle: 'Marchen en su lugar: veinte pasos contados en voz alta. En el 20 todos se quedan como estatuas y respiran hondo.',
  late: 'Estírense: primero muy altos, luego muy anchos y al final hechos bolita. Tres respiraciones lentas y a sentarse.',
};
const mine = (g, s) => String(g) === '1' && s === 'math';
module.exports = (g, s, when, kind) => (mine(g, s) && { morning, closing }[kind] && { morning, closing }[kind][when]) || null;
module.exports.pause = (g, s, when, kind) => (mine(g, s) && kind === 'math' && pause[when]) || null;
