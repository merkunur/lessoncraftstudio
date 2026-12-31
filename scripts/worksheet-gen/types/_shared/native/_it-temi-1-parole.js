/** _it-temi-1-parole.js: names of the children, of the figures on the coat hooks and small helpers of batch it-temi-1. */
'use strict';
/** the cast: figures 2, 3, 4 and 6 are girls */
const NOME = ['Luca', 'Andrea', 'Sofia', 'Amina', 'Giulia', 'Omar', 'Ioana', 'Samuel'];
const VISO = ['noe', 'ines', 'jeanne', 'awa', 'lea', 'karim', null, 'malo'];
const viso = (n) => [NOME[n], `o:tete-${VISO[n]}`], intero = (n) => [NOME[n], `x:barn#${n}`];
const lei = (n) => [2, 3, 4, 6].includes(n), un = (n) => (lei(n) ? 'una bambina' : 'un bambino'), il = (n) => (lei(n) ? 'la bambina' : 'il bambino'), o = (n) => (lei(n) ? 'a' : 'o');
/** a figure for a coat hook: name with its article, picture, the word in capitals */
const FIG = {
  sole: ['il sole', 'weather/sun', 'SOLE'], barca: ['la barca', 'toys/boat', 'BARCA'], gatto: ['il gatto', 'pets/cat', 'GATTO'], mela: ['la mela', 'fruits/apple', 'MELA'], casa: ['la casa', 'g:hus', 'CASA'],
  palla: ['la palla', 'toys/ball', 'PALLA'], pesce: ['il pesce', 'ocean life/fish', 'PESCE'], stella: ['la stella', 'christmas/star', 'STELLA'], ombrello: ['l’ombrello', 'weather/umbrella', 'OMBRELLO'], cane: ['il cane', 'pets/dog', 'CANE'],
  auto: ['la macchinina', 'toys/car', 'MACCHININA'], pera: ['la pera', 'fruits/pear', 'PERA'], libro: ['il libro', 'classroom/book', 'LIBRO'], lumaca: ['la lumaca', 'forest creatures/snail', 'LUMACA'], carota: ['la carota', 'vegetables/carrot', 'CAROTA'],
};
const per = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const CIFRE = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei'];
module.exports = { NOME, viso, intero, lei, un, il, o, FIG, per, CIFRE };
