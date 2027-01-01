/** Drawings of the checks of matematica, classe terza (it-units-math-3, 2027-01-01). Everything of the lanes before stays as it is (classe seconda in Italian; the reviewed Danish lane of 2. and 3. klasse: bars and circles
 *  of fractions, rectangles with lengths, millimetre ruler, angles, pairs of lines, nets with letters); new: a net of the cube with letters, a strip without cuts, a square with four buildings, the children look at the fountain.
 *  Everything is drawn when a card is made, so the module loads without the picture cache. */
'use strict';
const F = require('./_it-units-math-2-checks-figs.js'), D = require('./_da-units-math-23-checks-figs.js'), { S, st, T, INK, TEAL, OR, SAND, SKY } = F;
/** the net of a cube: [[column, row, 'A'] …] */
const rete = (l, u = 27) => { const w = Math.max(...l.map((x) => x[0])) + 1, h = Math.max(...l.map((x) => x[1])) + 1; return S(w * u + 4, h * u + 4, l.map(([c, r, t]) => `<rect x="${2 + c * u}" y="${2 + r * u}" width="${u}" height="${u}" fill="${SAND}" ${st(1.8)}/>${T(2 + c * u + u / 2, 2 + r * u + u * 0.7, t, 16, INK)}`).join('')); };
/** a strip without cuts: the piece (orange) or a whole */
const striscia = (w, fill = '#FFFFFF') => S(w + 4, 24, `<rect x="2" y="2" width="${w}" height="20" fill="${fill}" ${st(2)}/>`);
/** the square: buildings N, E, S, O; a child stands on one side and looks at the fountain in the middle */
const piazza = (e, lato, nome) => { const P = { N: [130, 30], E: [196, 84], S: [130, 138], O: [64, 84] }, G = { N: 180, E: 270, S: 0, O: 90 }, Q = { N: [130, 18], E: [222, 89], S: [130, 158], O: [38, 89] }, [x, y] = P[lato];
  return F.frame(S(260, 168, `<circle cx="130" cy="84" r="17" fill="${SKY}" ${st(2)}/>${T(130, 117, 'fontana', 13, INK)}${Object.entries(e).map(([k, n]) => T(Q[k][0], Q[k][1], n, 15, TEAL)).join('')}<path d="M0 -10 L9 9 L0 4 L-9 9 Z" transform="translate(${x} ${y}) rotate(${G[lato]})" fill="${OR}" ${st(1.8)}/>${T(x + (lato === 'N' || lato === 'S' ? 34 : 0), y + (lato === 'N' || lato === 'S' ? 5 : -18), nome, 14, INK)}`)); };
module.exports = { ...F, rete, striscia, piazza, barra: D.bar, cerchio: D.rund, frazione: D.br, unita: D.nulen, misurato: D.maal, righello: D.mmlin, angolo: D.vinkel, rette: D.par, forma: D.form, vetta: D.skala, termometro: D.termo, magico: D.magisk };
