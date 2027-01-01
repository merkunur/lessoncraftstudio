/** Drawings of the observations of numeri, forme e misure, 5 anni (it-units-math-k, 2026-12-31): those of the reviewed Finnish, Danish and Italian lanes as they stand (towers, frames of ten, scales, recipients, boxes, shadows, glasses, euro).
 *  Everything is drawn when a card is made, so the file loads without the picture cache. */
'use strict';
const F = require('./_it-units-math-1-checks-figs.js'), K = require('./_fi-units-math-k-checks-figs.js');
/** a frame of ten with n dots: an amount without a written figure */
const punti = (n) => F.ten(n, 14);
/** a little flag: a triangle lying on its side, nobody's in the other observations */
const bandierina = (px = 78) => K.shape('kolmio', px).replace('M14 84 L38 12 L90 70 Z', 'M12 14 L92 50 L12 86 Z');
/** a rhombus: four sides, lower than wide */
const rombo = (px = 78) => K.shape('nelio2', px).replace('M50 8 L92 50 L50 92 L8 50 Z', 'M50 22 L96 50 L50 78 L4 50 Z');
/** loose dots from one to seven (the Finnish drawing begins at three) */
const dots = (n, px) => { if (n > 2) return K.dots(n, px); let i = 0; return K.dots(3, px).replace(/<circle [^>]*r="8"[^>]*\/>/g, (c) => (i++ < n ? c : '')); };
module.exports = { ...K, ...F, punti, dots, bandierina, rombo, shape: K.shape, tally: K.tally, stacks: K.stacks, scale: K.scale, vessel: K.vessel, glass: F.glass, priced: K.priced };   // priced: the label in euro, not in kroner
