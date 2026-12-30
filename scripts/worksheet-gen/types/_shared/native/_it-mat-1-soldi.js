/** _it-mat-1-soldi.js: euro coins and notes for batch it-mat-1. Coins: the value side as a simple drawing, true relative sizes, no national side.
 *  Notes: a coloured slip with its number, smaller than a real one and never like a copy. Values in cents. */
'use strict';
const T = require('../../../primitives/_tokens.js').color, INK = T.ink;
const MM = { 1: 16.25, 2: 18.75, 5: 21.25, 10: 19.75, 20: 22.25, 50: 24.25, 100: 23.25, 200: 25.75 };
const NOTE = { 500: ['#CFCCC4', '#6F6B63', 120], 1000: ['#EDB4AE', '#A8463C', 127], 2000: ['#AFCAED', '#3B67A3', 133], 5000: ['#F5CC9C', '#B4752A', 140] };
const f1 = (x) => Math.round(x * 10) / 10;
const txt = (x, y, s, fs, f = "'Baloo 2'") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${f}" font-weight="800" font-size="${fs}" fill="#2E2A25">${s}</text>`;
const svg = (w, h, vb, b, attr) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb}" data-lcs-prim="sk-art" data-im-box style="display:block;flex-shrink:0"${attr}>${b}</svg>`;
/** k = px of a millimetre, the same for every coin of a page */
function coin(c, k = 2.3) {
  if (!MM[c]) throw new Error('it-mat-1: no coin of ' + c);
  const d = MM[c] * k, [ring, face, edge] = c <= 5 ? ['#C27B4C', '#DDA27B', '#8A4F29'] : c <= 50 ? ['#DDB54A', '#EFD27F', '#9A7622'] : c === 100 ? ['#DDB54A', '#E4E6E8', '#9A7622'] : ['#CDD2D6', '#EFD27F', '#737A80'];
  const no = String(c < 100 ? c : c / 100);
  return svg(d, d, '0 0 100 100', `<circle cx="50" cy="50" r="48" fill="${ring}" stroke="${edge}" stroke-width="2.6"/><circle cx="50" cy="50" r="${c >= 100 ? 35 : 41}" fill="${face}" stroke="${edge}" stroke-width="1.2"/>` + (c < 100 ? txt(50, 57, no, no.length > 1 ? 42 : 48) + txt(50, 78, 'cent', 21, 'Nunito') : txt(37, 65, no, 46) + txt(64, 64, '€', 38, 'Nunito')), ` data-im-money="${c}" data-im-mm="${MM[c]}" role="img" aria-label="${c < 100 ? c + ' centesimi' : c / 100 + ' euro'}"`);
}
function note(c, h = 54) {
  const [f, e, mm] = NOTE[c], W = 100 * mm / 66, w = h * mm / 66;
  return svg(w, h, `0 0 ${f1(W)} 100`, `<rect x="2" y="2" width="${f1(W - 4)}" height="96" rx="5" fill="${f}" stroke="${e}" stroke-width="3"/><rect x="10" y="10" width="${f1(W - 20)}" height="80" rx="3" fill="none" stroke="${e}" stroke-width="1.6"/>` + txt(f1(W / 2), 64, `${c / 100}\u00a0€`, 44), ` data-im-money="${c}" role="img" aria-label="banconota da ${c / 100} euro"`);
}
const soldo = (c, s = 1) => (c >= 500 ? note(c, 52 * s) : coin(c, 2.3 * s));
module.exports = { coin, note, soldo, MM };
