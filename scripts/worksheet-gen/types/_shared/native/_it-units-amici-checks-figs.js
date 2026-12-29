/** Drawings of the unit check of the pairs of numbers (it-units-amici, 2026-12-29): those of the reviewed Danish lane as they stand (bond, wall); new: a domino tile and
 *  counters beside a cup that is turned over. */
'use strict';
const F = require('./_da-units-math-k1-checks-figs.js'), { S, st, INK, SAND, OR, SKY } = F;
const PIP = { 1: [[50, 50]], 2: [[27, 27], [73, 73]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[27, 27], [73, 27], [27, 73], [73, 73]], 5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]] };
const half = (n, x) => PIP[n].map(([a, b]) => `<circle cx="${x + a}" cy="${b}" r="10" fill="${INK}"/>`).join('');
/** a domino tile of a and b dots */
const domino = (a, b, w = 72) => S(w, w / 2 + 2, `<rect x="3" y="3" width="198" height="98" rx="14" fill="#FFFFFF" ${st(5)}/><path d="M102 8 V96" ${st(4)}/>${half(a, 2)}${half(b, 102)}`, '0 0 204 104');
/** n counters in rows of five beside a cup upside down (the others are under it) */
const cup = (n) => { const col = Math.min(n, 5), x0 = 14; return S(x0 + col * 30 + 104, 84, `${Array.from({ length: n }, (_, i) => `<circle cx="${x0 + (i % 5) * 30}" cy="${n > 5 ? 28 + Math.floor(i / 5) * 32 : 52}" r="12" fill="${OR}" ${st(2)}/><circle cx="${x0 + (i % 5) * 30}" cy="${n > 5 ? 28 + Math.floor(i / 5) * 32 : 52}" r="7.5" fill="none" ${st(1.2)}/>`).join('')}<g transform="translate(${x0 + col * 30 + 14} 0)"><path d="M14 8 H60 L74 78 H0 Z" fill="${SKY}" ${st(2.4)}/><path d="M-3 78 H77" ${st(5)}/><path d="M12 20 H62" ${st(1.4)}/></g>`); };
/** the pyramid of the sheet, with two empty bricks in the middle row; only the top is asked */
const pyramid = (base) => F.wall([[null], ['', ''], base]).replace(/fill="[^"]*"( [^>]*)?\/>(?=<text[^>]*><\/text>)/g, (m) => m.replace(/fill="[^"]*"/, 'fill="#FFFFFF"'));
/** the figure of the sheet; the missing part shows a question mark, the answer goes into the box below */
const bondQ = (whole, a, b) => F.bond(whole, a, b).replace('</svg>', `${F.T(a == null ? 36 : 114, 79, '?', 20)}</svg>`);
/** a frame of ten with n counters */
const frame10 = (n) => S(126, 52, Array.from({ length: 10 }, (_, i) => { const x = 2 + (i % 5) * 24.4, y = 2 + Math.floor(i / 5) * 24; return `<rect x="${x}" y="${y}" width="24.4" height="24" fill="#FFFFFF" ${st(2)}/>${i < n ? `<circle cx="${x + 12.2}" cy="${y + 12}" r="8.4" fill="${F.TEAL}"/>` : ''}`; }).join(''));
/** two number cards side by side; their numbers are written by the style sheet (.fkm-w), because the words of a drawn answer must not be "46" */
const pair = (a, b) => `<div style="display:flex;gap:4px">${[a, b].map((n) => `<span class="fkm-w" data-w="${n}" style="box-sizing:border-box;display:block;width:31px;height:38px;border:2px solid ${INK};border-radius:6px;background:#FFFFFF;text-align:center;font:800 21px/34px Nunito,sans-serif;color:${INK}"></span>`).join('')}</div>`;
module.exports = { ...F, domino, cup, pyramid, bondQ, frame10, pair };
