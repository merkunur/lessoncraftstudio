/** Drawings of the observations of scienze and of vita insieme, 5 anni (it-units-world-k, 2027-01-01): the pictures of the pages themselves (_it-world-k-kit.js: library pictures and the drawings of the batch).
 *  Everything is drawn when a card is made, so the file loads without the picture cache. */
'use strict';
const kit = () => require('./_it-world-k-kit.js'), F = () => require('./_it-units-math-1-checks-figs.js');
/** a thing in a square: a picture of another shape stands in the middle, so that every answer has the same frame */
const cosa = (key, px) => `<div style="width:${px}px;height:${px}px;display:flex;align-items:center;justify-content:center;line-height:0">${kit().pic(key, px)}</div>`;
/** a scene 4 : 3 */
const scena = (key, w) => `<div style="line-height:0">${kit().pic(key, w, Math.round(w * 0.75))}</div>`;
/** the same size for scenes and things in one row: a thing stands in a frame as large as a scene */
const mista = (key, w) => (kit().isScene(key) ? scena(key, w) : `<div style="width:${w}px;height:${Math.round(w * 0.75)}px;display:flex;align-items:center;justify-content:center;line-height:0">${kit().pic(key, Math.round(w * 0.75))}</div>`);
/** dots in a frame of ten: an amount without a written figure */
const punti = (n) => F().ten(n, 14);
module.exports = { cosa, scena, mista, punti };
