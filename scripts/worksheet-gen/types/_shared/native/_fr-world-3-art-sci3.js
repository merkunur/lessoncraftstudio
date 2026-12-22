/**
 * _fr-world-3-art-sci3.js: science drawings of batch fr-world-3 (CE2), part 3: pulse, food label, a day by half hours, the clothes
 * peg and the pen taken apart, lamps, ropes, bicycle bell, torch, levers and gears, paper bridges, routes on a grid, machines with a
 * sensor, the computer, the keyboard, a made-up page of results.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const M = require('./_fr-world-1-art.js');
const D1 = require('./_fr-world-1-art5.js');
const Q = require('./_fr-world-3-art-sci.js');
const { R, E, L, F, G, sun, OUT, f1, room } = A;
const { kid, big } = require('./_sv-world-1-art.js');
const { C, tree } = M, mark = D1.mark, { T, rot, range, fleche } = Q;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, SOIL } = C, W1 = '#FFFFFF', SK = '#F2D6B8', ST = '#C9D2D9';
const OWN = {}, SC = {};
OWN.taupe = () => F('M8,66 Q10,40 40,36 Q76,32 88,56 Q92,74 74,78 L26,78 Q10,78 8,66 Z', '#4F4640', 2.6) + F('M8,62 Q0,60 2,68 Q6,74 14,70 Z', '#E8A79C', 2) + F('M20,72 Q10,82 16,90 L22,84 L26,92 L31,84 L37,90 Q40,80 34,72 Z', '#E8B9A6', 2.2) + F('M70,76 q-2,10 6,12 q6,-4 4,-12 Z', '#E8B9A6', 1.8) + E(22, 54, 1.6, 1.6, W1, 0) + L('M88,58 Q96,54 96,46', '#4F4640', 4);
OWN.courtiliere = () => F('M30,50 Q50,38 78,46 Q92,54 78,62 Q50,70 30,60 Z', '#A9793F', 2.4) + E(26, 54, 13, 11, '#8F6432', 2.4) + F('M22,62 Q6,66 6,80 L12,76 L14,86 L20,78 L25,86 Q34,76 30,64 Z', '#8F6432', 2.2) + L('M46,64 L42,80 M60,64 L66,82', OUT, 3) + L('M50,42 L52,66 M60,42 L62,67 M70,45 L71,65', '#6E4A20', 1.8) + L('M18,46 L4,30 M24,44 L18,26 M88,54 L99,46 M88,57 L99,64', OUT, 1.8) + E(18, 51, 2, 2, OUT, 0);
OWN.poulspoignet = () => L('M4,40 L96,52', OUT, 27) + L('M4,40 L96,52', SK, 22) + L('M36,96 L52,60', OUT, 15) + L('M50,96 L62,62', OUT, 14) + L('M36,96 L52,60', '#D9A77C', 11) + L('M50,96 L62,62', '#D9A77C', 10) + E(53, 57, 7, 6, '#D9A77C', 2) + E(63, 59, 6.4, 6, '#D9A77C', 2) + L('M48,30 q5,-9 11,0 q-6,10 -11,12 q-10,-6 -8,-13 q5,-7 8,1 Z', RED, 0) + F('M54,22 Q48,10 40,18 Q36,26 54,36 Q72,26 68,18 Q60,10 54,22 Z', RED, 1.8);
OWN.poulscou = () => E(50, 34, 24, 26, SK, 2.4) + F('M26,30 Q24,6 50,6 Q76,6 74,30 Q62,18 50,20 Q36,18 26,30 Z', '#4A3A28', 2) + E(42, 34, 2.2, 2.6, OUT, 0) + E(58, 34, 2.2, 2.6, OUT, 0) + L('M44,46 q6,4 12,0', '#A3473C', 2.2) + R(41, 56, 18, 16, SK, 0, 2) + F('M14,98 Q14,72 42,70 L58,70 Q86,72 86,98 Z', TEAL, 2.4) + L('M88,96 L70,72 L58,64', OUT, 11) + L('M88,96 L70,72', TEAL, 7) + L('M70,72 L58,64', SK, 7) + E(57, 63, 4.6, 4, SK, 1.8);
OWN.saute = () => `<g transform="translate(0 -8)">${kid(1, 50, { y: 88, s: 0.72 })}</g>` + L('M24,92 h52', DG, 3) + L('M24,80 v8 M76,80 v8', OUT, 2.4);
/** a made-up food label, frame 620 x 250 */
function etiquette({ nom, ingr, vals, gras = [] }) {
  const line = (t, i) => { let x = 24; return `<text x="24" y="${92 + i * 24}" font-family="Nunito,Arial" font-size="16" fill="${OUT}">${t.split(/(\*[^*]+\*)/).map((s) => (s[0] === '*' ? `<tspan font-weight="900">${s.slice(1, -1)}</tspan>` : s)).join('')}</text>`; };
  return R(4, 4, 612, 242, '#FFFDF6', 12, 2.6) + R(4, 4, 612, 40, '#F2B65A', 12, 2.6) + T(310, 32, nom, 21) + T(24, 68, 'Ingrédients', 16, '#8A3F2A', 'start') + ingr.map(line).join('') + R(384, 56, 214, 146, W1, 8, 2) + T(491, 76, 'pour 100 g', 15, '#8A3F2A') + vals.map(([k, v], i) => L(`M384,${86 + i * 29} h214`, '#C9BFA6', 1.4) + T(396, 106 + i * 29, k, 15, OUT, 'start') + T(588, 106 + i * 29, v, 15, OUT, 'end')).join('');
}
/** a day as a strip, frame 675 x 120: B = [[start, end, label, colour]] in hours; from h0 to h1 */
function journee(B, { h0 = 6, h1 = 22, pas = 1 } = {}) {
  const X = (h) => 14 + (h - h0) * 646 / (h1 - h0); let s = R(0, 0, 675, 120, W1, 0, 0);
  s += B.map(([a, b, t, c]) => { const w = X(b) - X(a), fs = Math.min(15, (w - 6) / (Math.max(...t.split('/').map((x) => x.length)) * 0.56)); return R(X(a), 22, w, 56, c, 0, 2) + t.split('/').map((l, i, L0) => T(X(a) + w / 2, 55 + (i - (L0.length - 1) / 2) * 16, l, fs)).join(''); }).join('');
  for (let h = h0; h <= h1; h += 0.5) s += L(`M${f1(X(h))},78 v${h % 1 ? 6 : 12}`, OUT, h % 1 ? 1.2 : 2) + (h % pas === 0 ? T(X(h), 106, h + ' h', 13) : '');
  return s;
}
const COLJ = { repas: '#F9D27A', ecole: '#CFE3F5', sport: '#BFE3B5', ecran: '#D9C7EE', libre: '#FBE1D8', sommeil: '#8FA3CC', soin: '#CDEEF0' };
/* ================================================================ objects taken apart */
const branche = (x, y, dir) => G(x, y, 1, `<g transform="scale(1 ${dir})">` + F('M-60,0 L60,0 L60,-9 Q30,-13 10,-10 L2,-4 L-6,-10 L-60,-12 Z', '#D9A662', 2.2) + L('M-52,-6 h38 M22,-6 h30', '#B4823E', 1.6) + '</g>');
const ressort = (x, y, s = 1) => G(x, y, s, L('M-26,-12 L4,-10 M-26,12 L4,10', '#6F7880', 4) + range(5, (i) => `<ellipse cx="${-4 + i * 4}" cy="0" rx="5" ry="13" fill="none" stroke="#6F7880" stroke-width="2.6"/>`) + L('M12,-10 L28,-14 M12,10 L28,14', '#6F7880', 4));
OWN.pince1 = () => rot(50, 52, -30, `<g transform="scale(0.74)">${rot(0, -6, 5, branche(0, 0, 1))}${rot(0, 6, -5, branche(0, 0, -1))}${ressort(2, 0, 0.8)}</g>`);
OWN.pinceb = () => rot(50, 52, -20, G(0, 6, 0.76, branche(0, 0, 1)));
OWN.pincer = () => ressort(48, 50, 1.4);
OWN.stylo = () => rot(50, 50, -38, F('M-34,-7 L24,-7 L38,-2 L38,2 L24,7 L-34,7 Z', BLUE, 2.2) + R(-44, -4, 11, 8, OUT, 2, 1.4) + L('M38,0 h7', OUT, 2.6) + L('M-28,-8 L-28,-13 L4,-12', GREY, 3));
OWN.stylocorps = () => rot(50, 50, -38, R(-34, -8, 64, 16, BLUE, 4, 2.2) + L('M-26,-3 h46', '#A9CDEE', 2.4) + E(30, 0, 3, 8, '#2F5E8A', 1.8));
OWN.stylorecharge = () => rot(50, 50, -38, R(-36, -4, 58, 8, '#F4F1EA', 3, 2) + R(-20, -2.4, 40, 4.8, '#2F5E8A', 1, 0) + F('M22,-4 L36,-1.6 L36,1.6 L22,4 Z', GOLD, 1.8) + E(38, 0, 2.6, 2.6, '#7D848C', 1.4));
OWN.styloressort = () => rot(50, 50, -38, range(9, (i) => L(`M${-26 + i * 6},8 L${-22 + i * 6},-8`, '#6F7880', 3)) + range(8, (i) => L(`M${-22 + i * 6},-8 L${-20 + i * 6},8`, '#A9B2BA', 2)));
OWN.stylobouton = () => R(36, 38, 28, 40, OUT, 5, 2) + R(42, 22, 16, 18, '#5A5F66', 4, 2) + L('M42,48 v22', '#8F969E', 3);
OWN.stylopointe = () => rot(50, 50, -38, F('M-22,-9 L4,-9 L30,-3 L30,3 L4,9 L-22,9 Z', ST, 2.4) + L('M-14,-9 v18 M-7,-9 v18', '#8F969E', 2));
/** the objects in pieces, in a row, frame 620 x 170 */
function eclatePince(at = {}) {
  const s = R(0, 0, 620, 170, '#F8F4EA', 0, 0) + L('M60,90 H560', '#C9BFA6', 2) + G(150, 52, 1.2, branche(0, 0, 1)) + ressort(316, 88, 1.35) + G(480, 128, 1.2, branche(0, 0, -1));
  const P = { 'une branche': [54, 66, 96, 46], 'le ressort': [316, 30, 316, 66], 'l’autre branche': [574, 104, 528, 134] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 14)).join('');
}
function eclateStylo(at = {}) {
  const s = R(0, 0, 620, 170, '#F8F4EA', 0, 0) + L('M24,96 H600', '#C9BFA6', 2) + R(30, 86, 34, 20, OUT, 4, 2) + R(18, 90, 14, 12, '#5A5F66', 3, 1.8) + R(84, 80, 196, 32, BLUE, 7, 2.6) + L('M98,90 h160', '#A9CDEE', 3.4) + R(300, 90, 136, 12, '#F4F1EA', 3, 2) + R(330, 93, 104, 6, '#2F5E8A', 1, 0) + F('M436,90 L456,94 L456,98 L436,102 Z', GOLD, 1.8) + E(459, 96, 3.4, 3.4, '#7D848C', 1.4) + range(7, (i) => L(`M${478 + i * 7},108 L${483 + i * 7},84`, '#6F7880', 3)) + F('M546,82 L570,82 L600,92 L600,100 L570,110 L546,110 Z', ST, 2.4);
  const P = { 'le bouton-poussoir': [44, 40, 46, 84], 'le corps': [182, 40, 182, 78], 'la recharge': [372, 40, 372, 88], 'le ressort': [500, 40, 502, 84], 'la pointe': [578, 40, 578, 84] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 14)).join('');
}
OWN.lampefront = () => E(50, 44, 26, 28, SK, 2.4) + F('M24,40 Q22,14 50,14 Q78,14 76,40 Q64,28 50,30 Q34,28 24,40 Z', '#4A3A28', 2) + L('M24,34 Q50,24 76,34', RED, 6) + R(41, 21, 18, 14, OUT, 3, 1.8) + E(50, 28, 5, 5, '#FFF3B0', 1.6) + L('M36,18 L28,8 M50,14 V4 M64,18 L72,8', GOLD, 3) + E(41, 46, 2.2, 2.6, OUT, 0) + E(59, 46, 2.2, 2.6, OUT, 0) + L('M43,58 q7,5 14,0', '#A3473C', 2.2) + F('M18,98 Q18,76 42,72 L58,72 Q82,76 82,98 Z', TEAL, 2.4);
OWN.lampebureau = () => E(36, 88, 22, 6, OUT, 0) + L('M36,86 L24,50 L56,26', OUT, 6) + L('M36,86 L24,50 L56,26', ST, 2.6) + E(24, 50, 4, 4, GREY, 1.8) + rot(62, 26, 34, F('M-8,-12 L8,-12 L20,14 L-20,14 Z', CORAL, 2.4)) + F('M52,48 L80,30 L96,84 L44,84 Z', '#FFF3B0', 0) + rot(62, 26, 34, F('M-8,-12 L8,-12 L20,14 L-20,14 Z', CORAL, 2.4)) + R(48, 84, 46, 5, WOOD, 1, 1.6);
OWN.veilleuse3 = () => R(4, 10, 92, 80, '#46568A', 6, 0) + E(50, 48, 30, 30, '#7D8FC4', 0) + F('M40,30 Q30,48 44,64 Q58,72 68,60 Q50,60 48,46 Q48,34 54,28 Q46,26 40,30 Z', '#FFE79A', 2.4) + R(40, 70, 24, 8, W1, 3, 1.8) + [[20, 26], [80, 22], [78, 66]].map(([x, y]) => E(x, y, 2, 2, '#FFE79A', 0)).join('');
OWN.bougie3 = () => E(50, 88, 26, 6, GREY, 2) + R(40, 44, 20, 42, '#FBF3DE', 3, 2.4) + L('M50,44 v-6', OUT, 2.4) + F('M50,12 Q62,28 50,38 Q38,28 50,12 Z', '#F2A93B', 2) + F('M50,22 Q56,30 50,36 Q44,30 50,22 Z', '#FFE79A', 0);
const poign = (x, y, a, c) => rot(x, y, a, R(-5, -14, 10, 28, c, 4, 2));
OWN.corde1 = () => L('M22,40 Q10,92 50,92 Q90,92 78,40', OUT, 6) + L('M22,40 Q10,92 50,92 Q90,92 78,40', RED, 3) + poign(22, 28, 8, WOOD) + poign(78, 28, -8, WOOD);
OWN.corde2 = () => L('M22,40 Q10,92 50,92 Q90,92 78,40', OUT, 6) + L('M22,40 Q10,92 50,92 Q90,92 78,40', TEAL, 3) + poign(22, 28, 8, '#5A5F66') + poign(78, 28, -8, '#5A5F66') + R(14, 58, 14, 9, GOLD, 2, 1.8) + R(72, 58, 14, 9, GOLD, 2, 1.8) + fleche(38, 40, 38, 24, OUT, 2) + fleche(62, 24, 62, 40, OUT, 2);
OWN.corde3 = () => L('M20,16 Q8,90 50,92 Q92,90 80,16', OUT, 7) + L('M20,16 Q8,90 50,92 Q92,90 80,16', '#C9A56A', 4) + E(20, 14, 6, 6, '#C9A56A', 2.4) + E(80, 14, 6, 6, '#C9A56A', 2.4);
OWN.potpeinture = () => F('M18,34 L82,34 L76,92 L24,92 Z', ST, 2.6) + E(50, 34, 32, 9, GREY, 2.6) + E(50, 35, 26, 6, '#4A8CC7', 1.6) + `<path d="M18,38 Q50,-14 82,38" fill="none" stroke="${OUT}" stroke-width="2.6"/>` + F('M28,52 L72,52 L69,80 L31,80 Z', W1, 2) + F('M40,58 q10,-8 20,0 v12 h-20 Z', '#4A8CC7', 0) + F('M66,40 q2,18 6,18 q4,-2 3,-18 Z', '#4A8CC7', 1.4);
OWN.huile3 = () => R(40, 4, 20, 12, RED, 2, 2.2) + F('M38,16 L62,16 L64,30 Q78,38 78,52 L78,94 L22,94 L22,52 Q22,38 36,30 Z', '#F4D98B', 2.6) + R(22, 54, 56, 26, W1, 0, 2) + T(50, 72, 'huile', 17) + L('M30,44 q6,-6 12,-8', W1, 3);
OWN.lingette3 = () => F('M14,30 Q30,20 48,30 T86,28 L84,84 Q66,92 48,82 T16,86 Z', '#F6FAFC', 2.6) + L('M24,42 q12,-6 24,0 t26,0 M24,56 q12,-6 24,0 t26,0 M24,70 q12,-6 24,0 t26,0', '#BFD3DD', 2.2) + L('M30,16 q4,-6 0,-10 M44,16 q4,-6 0,-10', '#8CC7E8', 0);
OWN.nichoir3 = () => L('M50,4 V96', '#8A5A38', 9) + F('M28,40 L72,40 L72,84 L28,84 Z', WOOD, 2.6) + F('M20,42 L50,16 L80,42 Z', '#A5552F', 2.6) + E(50, 58, 8, 8, OUT, 0) + L('M50,72 v0', OUT, 4) + R(47, 70, 6, 4, '#8A5A38', 1, 1.6);
OWN.lampadaire3 = () => R(2, 2, 96, 96, '#2F3B66', 6, 0) + F('M66,30 L96,96 L34,96 Z', '#FFF0A8', 0) + L('M30,96 V24 Q30,14 42,14 H62', OUT, 7) + L('M30,96 V24 Q30,14 42,14 H62', GREY, 3.4) + F('M54,14 L78,14 L74,28 L58,28 Z', '#5A5F66', 2.4) + E(66, 29, 8, 4, '#FFE27A', 1.6) + [[14, 14], [88, 10], [88, 40]].map(([x, y]) => E(x, y, 1.8, 1.8, W1, 0)).join('');
SC.passagefaune3 = () => R(0, 0, 160, 120, '#DDF0FA', 6, 0) + F('M0,40 Q30,30 60,38 T160,34 V120 H0 Z', '#A9CF8E', 0) + F('M52,120 L74,44 L86,44 L108,120 Z', '#7D848C', 2) + L('M80,50 v8 M80,64 v10 M80,102 v14', W1, 3) + F('M14,92 Q40,58 80,58 Q120,58 146,92 L128,92 Q112,76 80,76 Q48,76 32,92 Z', '#8E9AA3', 2.4) + F('M10,90 Q40,50 80,50 Q120,50 150,90 L146,92 Q120,59 80,59 Q40,59 14,92 Z', '#5FA052', 2.2) + [[26, 32], [134, 30], [148, 62], [10, 60]].map(([x, y]) => L(`M${x},${y + 12} v8`, '#8A5A38', 4) + E(x, y + 4, 10, 11, '#3F8A4A', 2)).join('') + G(80, 47, 0.62, F('M-20,-12 L12,-12 L16,-22 L24,-22 L22,-12 L16,-4 L-18,-2 Z', '#B9743A', 2.4) + L('M-15,-4 V10 M-9,-4 V10 M8,-4 V10 M13,-5 V10', '#8A5024', 3.4) + L('M19,-22 l-3,-10 m3,10 l5,-9', '#8A5024', 2.4));
OWN.ciseaux3 = () => (F('M50,56 L30,8 Q26,14 28,22 L44,60 Z', ST, 2.4) + F('M50,56 L70,8 Q74,14 72,22 L56,60 Z', '#DCE3E8', 2.4) + `<ellipse cx="32" cy="76" rx="13" ry="16" fill="none" stroke="${OUT}" stroke-width="11" transform="rotate(28 32 76)"/><ellipse cx="32" cy="76" rx="13" ry="16" fill="none" stroke="${RED}" stroke-width="6.4" transform="rotate(28 32 76)"/><ellipse cx="68" cy="76" rx="13" ry="16" fill="none" stroke="${OUT}" stroke-width="11" transform="rotate(-28 68 76)"/><ellipse cx="68" cy="76" rx="13" ry="16" fill="none" stroke="${RED}" stroke-width="6.4" transform="rotate(-28 68 76)"/>` + E(50, 52, 4.4, 4.4, GOLD, 2));
OWN.montre3 = () => F('M36,4 L64,4 L68,32 L32,32 Z M36,96 L64,96 L68,68 L32,68 Z', TEAL, 2.6) + R(76, 45, 7, 10, GREY, 2, 2) + E(50, 50, 28, 28, ST, 2.6) + E(50, 50, 22, 22, W1, 2) + range(12, (i) => rot(50, 50, i * 30, L('M0,-20 v4', OUT, i % 3 ? 1.4 : 2.6))) + L('M50,50 V37', OUT, 3.4) + L('M50,50 L60,56', OUT, 2.6) + E(50, 50, 2.6, 2.6, RED, 0);
OWN.minuteur3 = () => F('M50,14 Q86,20 86,62 Q84,92 50,92 Q16,92 14,62 Q14,20 50,14 Z', RED, 2.6) + L('M14,58 H86', W1, 5) + L('M14,55 H86 M14,61 H86', OUT, 1.4) + E(50, 58, 21, 21, W1, 2.4) + range(12, (i) => rot(50, 58, i * 30, L('M0,-19 v4', OUT, 1.6))) + F('M47,58 L50,42 L53,58 Z', OUT, 0) + E(50, 58, 4, 4, RED, 1.6) + L('M50,14 V7', DG, 4);
/* ================================================================ how it works */
/** the bicycle bell opened, frame 300 x 220 */
function sonnette(at = {}) {
  const gear = (x, y, r, n, c) => range(n, (i) => rot(x, y, i * 360 / n, R(-3.4, -r - 5, 6.8, 8, c, 1, 1.6))) + E(x, y, r, r, c, 2.2) + E(x, y, 4, 4, OUT, 0);
  let s = R(0, 0, 300, 220, '#F8F4EA', 0, 0) + F('M60,150 Q60,46 150,44 Q240,46 240,150 Z', '#DCE3E8', 3) + F('M76,150 Q78,62 150,60 Q222,62 224,150 Z', '#F8F4EA', 2) + R(52, 150, 196, 12, GREY, 4, 2.4) + R(20, 176, 260, 18, OUT, 9, 0) + R(132, 160, 36, 20, GREY, 2, 2) + gear(128, 118, 17, 10, GOLD) + gear(172, 112, 24, 14, '#E3A33A') + L('M172,112 L204,86', OUT, 4) + E(206, 84, 7, 7, RED, 2.2) + rot(104, 134, 24, R(-68, -6, 74, 12, RED, 6, 2.2));
  const P = { 'le levier': [24, 70, 48, 108], 'les roues dentées': [278, 116, 198, 112], 'le marteau': [266, 40, 211, 80], 'le timbre': [70, 26, 96, 66] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 13)).join('');
}
/** the torch opened, frame 620 x 170 ; on: the switch is closed */
function torche(at = {}, on = true, lit = on, flip = false) {
  let s = R(0, 0, 620, 170, '#F8F4EA', 0, 0) + (lit ? F('M470,58 L612,14 L612,156 L470,112 Z', '#FFF3B0', 0) : '') + F('M60,56 L392,56 L462,36 L470,36 L470,134 L462,134 L392,114 L60,114 Z', '#C9D2D9', 3) + F('M70,64 L388,64 L456,46 L456,124 L388,106 L70,106 Z', W1, 2);
  s += [[112, 0], [246, 1]].map(([x]) => R(x, 68, 116, 34, '#E2574C', 4, 2.4) + R(flip && x > 200 ? x - 9 : x + 116, 78, 9, 14, GOLD, 1, 1.8) + T(x + 16, 91, flip && x > 200 ? '+' : '−', 20, W1) + T(x + 100, 91, flip && x > 200 ? '−' : '+', 20, W1)).join('') + L('M112,85 L104,76 L98,94 L90,76 L84,94 L76,85', '#6F7880', 3) + E(416, 85, 18, 18, lit ? '#FFE27A' : '#EFEFEA', 2.4) + R(378, 76, 22, 18, GOLD, 2, 2) + L('M408,90 L412,78 L418,90 L424,78', OUT, 2);
  s += L('M76,62 V50 H200 M262,50 H392 V74', '#3F6EA8', 3.4) + (on ? L('M200,50 H262', '#3F6EA8', 5) : L('M200,50 L254,32', '#3F6EA8', 5)) + R(212, on ? 34 : 22, 40, 12, RED, 4, 2);
  const P = { 'l’interrupteur': [300, 22, 254, on ? 40 : 30], 'les piles': [180, 146, 180, 104], 'l’ampoule': [416, 150, 416, 104], 'le ressort': [44, 24, 88, 76] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 13)).join('');
}
const roueD = (x, y, r, n, c, a = 0) => range(n, (i) => rot(x, y, a + i * 360 / n, R(-0.55 * Math.PI * r / n, -r - r * 0.2, 1.1 * Math.PI * r / n, r * 0.28, c, 1, 1.8))) + E(x, y, r, r, c, 2.4) + E(x, y, r * 0.2, r * 0.2, W1, 2);
const arcF = (x, y, r, sens, c = RED) => { const a0 = sens > 0 ? -130 : -50, a1 = sens > 0 ? -40 : -140, p = (a, q = r) => [x + Math.cos(a * Math.PI / 180) * q, y + Math.sin(a * Math.PI / 180) * q], [x0, y0] = p(a0), [x1, y1] = p(a1), t = (a1 + (sens > 0 ? 90 : -90)) * Math.PI / 180; return `<path d="M${f1(x0)},${f1(y0)} A${r},${r} 0 0 ${sens > 0 ? 1 : 0} ${f1(x1)},${f1(y1)}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M${f1(x1 + Math.cos(t) * 10)},${f1(y1 + Math.sin(t) * 10)} L${f1(x1 + Math.cos(t + 2) * 8)},${f1(y1 + Math.sin(t + 2) * 8)} L${f1(x1 + Math.cos(t - 2) * 8)},${f1(y1 + Math.sin(t - 2) * 8)} Z" fill="${c}"/>`; };
/** a row of toothed wheels, frame 620 x 190; sens: 1 = clockwise for the first wheel; montre: how many arrows are drawn */
function engrenages(n = 2, sens = 1, montre = 1, tailles = null) {
  const Z = tailles || Array.from({ length: n }, () => 46), tot = Z.reduce((a, r) => a + 2 * r * 1.08, 0); let x = 310 - tot / 2, s = R(0, 0, 620, 190, '#F8F4EA', 0, 0);
  Z.forEach((r, i) => { x += r * 1.08; s += roueD(x, 92, r, Math.round(r / 3.2), ['#F2B65A', '#9CC6E0', '#A9CF8E', '#E9A79C'][i], i % 2 ? 180 / Math.round(r / 3.2) : 0) + T(x, 92 + r * 1.13 + 20, 'ABCD'[i], 18) + (i < montre ? arcF(x, 92, r * 1.4, i % 2 ? -sens : sens) : ''); x += r * 1.08; });
  return s;
}
OWN.rouedroite = () => roueD(50, 60, 26, 9, '#F2B65A') + arcF(50, 60, 40, 1);
OWN.rouegauche = () => roueD(50, 60, 26, 9, '#F2B65A') + arcF(50, 60, 40, -1);
OWN.essoreuse = () => F('M14,40 L86,40 L78,88 Q50,96 22,88 Z', '#DDF0F5', 2.6) + range(6, (i) => L(`M${24 + i * 10},50 L${27 + i * 8.6},84`, '#8CC7E8', 2)) + E(50, 40, 38, 9, TEAL, 2.6) + R(44, 26, 12, 12, TEAL, 2, 2.2) + L('M50,28 L76,20', OUT, 6) + L('M50,28 L76,20', '#E8E4DA', 3) + E(78, 16, 6, 7, RED, 2);
OWN.cassenoix = () => L('M12,50 L88,24 M12,54 L88,80', OUT, 11) + L('M12,50 L88,24 M12,54 L88,80', ST, 6) + E(14, 52, 8, 8, GREY, 2.4) + E(34, 52, 9, 10, '#B9743A', 2.2) + L('M34,43 v18', '#8A5024', 1.8) + L('M62,33 L88,24 M62,71 L88,80', RED, 6);
OWN.decapsuleur = () => R(22, 62, 26, 34, '#7FB06A', 3, 2.2) + R(27, 44, 16, 20, '#7FB06A', 2, 2.2) + R(23, 36, 24, 9, GOLD, 2, 2) + rot(34, 34, -24, R(-10, -7, 68, 12, ST, 5, 2.4) + E(0, -1, 5, 4, W1, 1.8) + R(24, -6, 34, 10, RED, 4, 1.8));
OWN.batteurmain = () => R(44, 4, 12, 24, WOOD, 4, 2.2) + E(50, 40, 15, 15, GOLD, 2.4) + range(10, (i) => rot(50, 40, i * 36, R(-2, -18, 4, 5, GOLD, 0, 1.2))) + L('M50,40 L72,34', OUT, 5) + E(74, 33, 5, 6, RED, 2) + L('M42,54 V62 M58,54 V62', OUT, 4) + `<ellipse cx="40" cy="78" rx="9" ry="18" fill="none" stroke="#6F7880" stroke-width="3"/><ellipse cx="60" cy="78" rx="9" ry="18" fill="none" stroke="#6F7880" stroke-width="3"/>` + L('M40,60 V96 M60,60 V96', '#6F7880', 2.4);
OWN.brouette3 = () => F('M22,34 L78,34 L68,62 L34,62 Z', '#5FA052', 2.6) + L('M70,58 L98,42 M34,62 L24,74', OUT, 6) + E(24, 78, 13, 13, '#5A5F66', 2.6) + E(24, 78, 4, 4, W1, 1.8) + L('M64,62 L66,90', OUT, 4.6);
OWN.balancoire3 = () => F('M42,88 L50,60 L58,88 Z', '#5A5F66', 2.4) + rot(50, 58, -14, R(-46, -4, 92, 8, WOOD, 3, 2.4) + L('M-34,-4 v-10 M34,-4 v-10', OUT, 3.4));
/* ================================================================ paper bridges, frame 160 x 120 */
const PLOT = R(4, 62, 34, 52, '#C98B5E', 2, 2.2) + R(122, 62, 34, 52, '#C98B5E', 2, 2.2) + L('M0,115 h160', OUT, 2.4), PC = (x, y) => E(x, y, 6, 3.4, GOLD, 1.5);
const pont = (k, pieces) => { const load = (y) => range(pieces, (i) => PC(80 + (i % 3 - 1) * 14, y - 3 - Math.floor(i / 3) * 5)); return PLOT + (k === 'plat' ? L('M8,61 Q80,104 152,61', OUT, 4) + L('M8,61 Q80,104 152,61', W1, 1.6) + load(82) : k === 'u' ? F('M8,50 L152,50 L152,62 L8,62 Z', W1, 2.2) + L('M8,54 h144', '#C9C2B0', 1.6) + load(50) : k === 'acc' ? F('M8,62 L8,50 L152,50 L152,62 Z', '#EDE7D8', 2.2) + range(12, (i) => L(`M${12 + i * 12},50 v12`, OUT, 1.6)) + range(12, (i) => R(12 + i * 12, 50, 6, 12, W1, 0, 1)) + load(50) : R(8, 49, 144, 13, W1, 6, 2.4) + E(12, 55.5, 4, 5.4, '#D9D2C2', 1.8) + L('M22,53 h120', '#C9C2B0', 1.6) + load(49)); };
for (const [n, k] of [['plat', 'plat'], ['u', 'u'], ['acc', 'acc'], ['roule', 'r']]) for (const p of [0, 3, 6, 9]) SC[`pont${n}${p}`] = () => R(0, 0, 160, 120, '#EAF4F9', 6, 0) + pont(k, p);
/* ================================================================ routes on a grid: cells 44, frame w x h of the grid */
/** g = { n, m, x, y, dir 0 up 1 right 2 down 3 left, bx, by, murs: [[x, y]] } */
function grille(g, { c = 44 } = {}) {
  const w = g.n * c, h = g.m * c; let s = R(1, 1, w - 2, h - 2, '#F3FAEE', 0, 2.6); for (let i = 1; i < g.n; i++) s += L(`M${i * c},2 V${h - 2}`, '#A9B89C', 1.4); for (let j = 1; j < g.m; j++) s += L(`M2,${j * c} H${w - 2}`, '#A9B89C', 1.4);
  s += (g.murs || []).map(([x, y]) => R(x * c + 4, y * c + 4, c - 8, c - 8, '#B9835A', 4, 2) + L(`M${x * c + 4},${y * c + c / 2} h${c - 8} M${x * c + c / 2},${y * c + 4} v${c / 2 - 4}`, '#8A5A38', 1.6)).join('');
  s += G(g.bx * c + c / 2, g.by * c + c / 2, c / 44, L('M-8,16 V-16', OUT, 3) + F('M-8,-16 L14,-10 L-8,-3 Z', RED, 2));
  return s + rot(g.x * c + c / 2, g.y * c + c / 2, g.dir * 90, `<g transform="scale(${c / 44})">` + R(-12, -10, 24, 24, TEAL, 6, 2.2) + F('M0,-20 L9,-9 L-9,-9 Z', GOLD, 2) + E(-5, 2, 3, 3, W1, 1) + E(5, 2, 3, 3, W1, 1) + '</g>');
}
/** runs a programme; ['A', 'D', 'G'] or ['A3']; returns the last place or null when a wall or the edge is hit */
function joue(g, prog) {
  let { x, y, dir } = g; const pas = (d) => [[0, -1], [1, 0], [0, 1], [-1, 0]][d];
  for (const o of prog) { if (o === 'D') dir = (dir + 1) % 4; else if (o === 'G') dir = (dir + 3) % 4; else for (let k = 0; k < Number(o.slice(1) || 1); k++) { x += pas(dir)[0]; y += pas(dir)[1]; if (x < 0 || y < 0 || x >= g.n || y >= g.m || (g.murs || []).some(([a, b]) => a === x && b === y)) return null; } }
  return { x, y, dir };
}
/* ================================================================ machines with a sensor */
OWN.portail3 = () => R(6, 20, 12, 74, '#C98B5E', 2, 2.4) + R(82, 20, 12, 74, '#C98B5E', 2, 2.4) + R(18, 38, 40, 48, TEAL, 2, 2.4) + range(4, (i) => L(`M${26 + i * 9},38 v48`, '#CDEEF0', 2.4)) + fleche(70, 62, 54, 62, OUT, 2.8) + E(88, 32, 4, 4, RED, 1.8) + L('M84,34 L60,46 M84,36 L62,58', RED, 0) + L('M4,95 h92', OUT, 2.4) + L('M80,32 h-10 M80,37 l-9,4', RED, 2);
OWN.ascenseur3 = () => R(16, 6, 68, 88, '#DCE3E8', 3, 2.6) + R(24, 26, 25, 66, GREY, 0, 2.2) + R(51, 26, 25, 66, GREY, 0, 2.2) + R(38, 11, 24, 11, OUT, 2, 0) + T(50, 20, '3', 11, '#FFE27A') + E(90, 56, 3, 3, GOLD, 1.6) + E(90, 66, 3, 3, W1, 1.6) + F('M46,50 L30,50 M54,50 L70,50', '#fff', 0) + L('M44,58 h-10 M56,58 h10', OUT, 2.6);
OWN.porteauto = () => R(8, 10, 84, 84, '#EDE7D8', 2, 2.6) + R(16, 24, 26, 68, '#CFE9F5', 0, 2.2) + R(58, 24, 26, 68, '#CFE9F5', 0, 2.2) + R(38, 14, 24, 7, OUT, 2, 0) + E(50, 17.5, 2.4, 2.4, RED, 0) + L('M46,24 L36,44 M54,24 L64,44', RED, 1.8) + fleche(38, 60, 24, 60, OUT, 2.4) + fleche(62, 60, 76, 60, OUT, 2.4);
OWN.arrosage3 = () => R(8, 72, 84, 20, SOIL, 3, 2) + L('M20,72 V44 M50,72 V44 M80,72 V44', DG, 3.4) + [20, 50, 80].map((x) => F(`M${x},52 Q${x - 14},48 ${x - 12},38 Q${x},38 ${x},52 Q${x},38 ${x + 12},38 Q${x + 14},48 ${x},52 Z`, GREEN, 1.8)).join('') + L('M6,18 H94', '#5A5F66', 6) + [24, 50, 76].map((x) => L(`M${x},24 l-6,9 M${x},24 v11 M${x},24 l6,9`, WATER, 2.6)).join('') + R(60, 78, 8, 18, RED, 1, 1.8);
OWN.lampecapteur = () => R(40, 8, 20, 10, OUT, 2, 0) + F('M34,18 L66,18 L74,38 L26,38 Z', ST, 2.4) + F('M26,38 L74,38 L94,92 L6,92 Z', '#FFF3B0', 0) + E(50, 40, 10, 6, '#FFE27A', 2) + `<g transform="translate(0 6)">${kid(2, 50, { y: 86, s: 0.5 })}</g>`;
/* ================================================================ the computer, the keyboard, the results */
/** the parts of a computer, frame 640 x 260 */
const ORDI = { 'l’écran': [150, 22, 210, 50], 'le clavier': [180, 236, 226, 212], 'la souris': [404, 236, 372, 214], 'le microphone': [84, 96, 118, 150], 'l’unité centrale': [470, 24, 446, 60], 'l’imprimante': [604, 60, 570, 108], 'le haut-parleur': [36, 214, 60, 196] };
function ordi(at = {}) {
  let s = R(0, 0, 640, 260, '#F1F6FA', 0, 0) + R(0, 206, 640, 54, '#D9C29A', 0, 0) + L('M0,206 h640', OUT, 2) + R(180, 40, 210, 132, '#3E454D', 8, 2.6) + R(190, 50, 190, 108, '#DDF0FA', 2, 1.6) + R(204, 62, 90, 10, BLUE, 2, 0) + L('M204,86 h150 M204,100 h130 M204,114 h142', '#8FA3B5', 4) + F('M270,172 L300,172 L306,196 L264,196 Z', '#5A636C', 2) + R(242, 194, 86, 8, '#3E454D', 3, 2);
  s += R(416, 44, 60, 158, '#4A525B', 5, 2.6) + R(426, 56, 40, 10, '#2F353B', 1, 1.2) + R(426, 72, 40, 6, '#2F353B', 1, 1.2) + E(446, 100, 6, 6, '#8CD07A', 1.6) + range(5, (i) => L(`M428,${140 + i * 9} h36`, '#2F353B', 2.4)) + F('M176,212 L344,212 L352,232 L168,232 Z', '#E3E7EA', 2.4) + range(3, (j) => range(12, (i) => R(180 + i * 13.4 - j * 1.6, 214.5 + j * 5.6, 10, 4, W1, 1, 0.8))) + F('M366,212 Q380,206 388,214 Q394,226 384,232 L368,232 Q360,222 366,212 Z', '#E3E7EA', 2.4) + L('M377,210 v9', OUT, 1.6);
  s += L('M128,200 V160', OUT, 4) + E(128, 201, 18, 5, '#4A525B', 2) + R(118, 132, 20, 34, GREY, 10, 2.4) + L('M118,144 h20 M118,152 h20', OUT, 1.6) + R(42, 150, 44, 54, '#4A525B', 5, 2.6) + E(64, 165, 7, 7, '#8FA3B5', 1.8) + E(64, 187, 12, 12, '#8FA3B5', 1.8) + E(64, 187, 4, 4, OUT, 0) + R(504, 120, 116, 78, '#E3E7EA', 6, 2.6) + F('M524,120 L530,84 L594,84 L600,120 Z', W1, 2.2) + L('M540,96 h44 M538,106 h48', '#8FA3B5', 2.4) + R(518, 158, 88, 10, '#3E454D', 2, 1.6) + F('M526,166 L598,166 L604,194 L520,194 Z', W1, 2) + L('M536,176 h50 M536,184 h40', '#8FA3B5', 2.4) + E(606, 134, 3, 3, '#8CD07A', 1.2);
  return s + Object.keys(ORDI).filter((k) => at[k]).map((k) => mark(...ORDI[k].slice(0, 2), at[k], ...ORDI[k].slice(2), 14)).join('');
}
OWN.oecran = () => R(8, 14, 84, 58, '#3E454D', 5, 2.4) + R(14, 20, 72, 44, '#DDF0FA', 1, 1.6) + L('M22,30 h40 M22,40 h52 M22,50 h44', '#8FA3B5', 3.4) + F('M42,72 L58,72 L62,86 L38,86 Z', '#5A636C', 2) + R(26, 85, 48, 6, '#3E454D', 2, 1.8);
OWN.oclavier = () => F('M10,34 L90,34 L98,70 L2,70 Z', '#E3E7EA', 2.6) + range(4, (j) => range(9, (i) => R(13 + i * 8.4 - j * 1.6 + (i * j) * 0.2, 38 + j * 7.4, 6.6, 5.4, W1, 1, 1)));
OWN.osouris = () => F('M32,30 Q50,18 68,30 Q80,58 70,84 Q50,96 30,84 Q20,58 32,30 Z', '#E3E7EA', 2.8) + L('M50,22 V50 M24,52 Q50,60 76,52', OUT, 2) + R(46, 30, 8, 14, GREY, 4, 1.8) + L('M50,22 Q50,8 70,6', OUT, 2.8);
OWN.omicro = () => R(36, 8, 28, 46, GREY, 14, 2.6) + L('M36,24 h28 M36,34 h28 M50,10 v42', OUT, 1.6) + L('M26,40 Q26,68 50,68 Q74,68 74,40', OUT, 4) + L('M50,68 V86', OUT, 4) + R(32, 85, 36, 7, OUT, 3, 0);
OWN.ounite = () => R(26, 6, 48, 88, '#4A525B', 5, 2.6) + R(34, 16, 32, 8, '#2F353B', 1, 1.4) + R(34, 28, 32, 5, '#2F353B', 1, 1.4) + E(50, 48, 5, 5, '#8CD07A', 1.6) + range(4, (i) => L(`M35,${66 + i * 7} h30`, '#2F353B', 2.4));
OWN.oimprim = () => R(8, 40, 84, 42, '#E3E7EA', 5, 2.6) + F('M24,40 L28,12 L72,12 L76,40 Z', W1, 2.2) + L('M36,22 h28 M35,30 h30', '#8FA3B5', 2.4) + R(18, 58, 64, 7, '#3E454D', 1, 1.4) + F('M24,64 L76,64 L80,90 L20,90 Z', W1, 2.2) + L('M32,72 h34 M32,80 h28', '#8FA3B5', 2.4);
OWN.ohp = () => R(26, 8, 48, 84, '#4A525B', 5, 2.6) + E(50, 30, 10, 10, '#8FA3B5', 2) + E(50, 64, 17, 17, '#8FA3B5', 2) + E(50, 64, 6, 6, OUT, 0);
OWN.ocasque = () => `<path d="M20,58 Q18,14 50,14 Q82,14 80,58" fill="none" stroke="${OUT}" stroke-width="9"/><path d="M20,58 Q18,14 50,14 Q82,14 80,58" fill="none" stroke="${CORAL}" stroke-width="5"/>` + R(10, 52, 20, 32, '#4A525B', 7, 2.4) + R(70, 52, 20, 32, '#4A525B', 7, 2.4);
OWN.ocamera = () => E(50, 42, 30, 30, '#4A525B', 2.6) + E(50, 42, 16, 16, '#8FA3B5', 2.4) + E(50, 42, 7, 7, OUT, 0) + E(46, 37, 2.6, 2.6, W1, 0) + F('M36,74 L64,74 L72,92 L28,92 Z', '#3E454D', 2.2);
/** the French keyboard, frame 675 x 210; keys to be named carry a letter; vis: labels printed on them */
function clavier(at = {}, vis = true) {
  const K = 42, G0 = 3, X0 = 12; let s = R(0, 0, 675, 210, '#D9DEE2', 12, 2.6);
  const key = (x, y, w, t, o = {}) => R(x, y, w - G0, 34, o.c || W1, 5, 1.8) + (t ? T(x + (w - G0) / 2, y + 23, t, o.s || 16) : '') + (o.l ? mark(x + (w - G0) / 2, y + 17, o.l, undefined, 0, 13) : '');
  const row = (list, x, y) => { let r = ''; for (const [t, w, o] of list) { r += key(x, y, w, t, o); x += w; } return r; }, sp = (n, t, s1) => ({ c: '#F6E3B8', l: at[n], s: s1 });
  const lab = (n, t) => (at[n] || !vis ? '' : t);
  s += row([['²', 34], ['1', K], ['é', K, sp('é', 'é')], ['3', K], ['4', K], ['5', K], ['6', K], ['è', K, sp('è')], ['8', K], ['ç', K, sp('ç')], ['à', K, sp('à')], [')', K], ['=', K], [lab('retour arrière', '←'), 72, sp('retour arrière', '', 20)]].map((k) => (at[k[0]] ? ['', k[1], k[2]] : k)), X0, 12);
  s += row([['', 52], ...'AZERTYUIOP'.split('').map((k) => [k, K]), ['^', K], ['$', K], [lab('entrée', 'entrée'), 90, sp('entrée', '', 15)]], X0, 50);
  s += row([['', 62], ...'QSDFGHJKLM'.split('').map((k) => [k, K]), ['ù', K], ['*', K], [lab('entrée2', ''), 80, { c: '#F6E3B8' }]], X0, 88);
  s += row([[lab('majuscule', 'maj ⇧'), 74, sp('majuscule', '', 14)], ...'<WXCVBN'.split('').map((k) => [k === '<' ? '&lt;' : k, K]), [',', K], [';', K], [':', K], ['!', K], [lab('maj2', ''), 110, { c: W1 }]], X0, 126);
  return s + row([['', 56], ['', 56], [lab('espace', 'espace'), 276, sp('espace', '', 15)], ['', 56], ['', 50], [lab('flèches', '←'), 40, sp('flèches', '', 17)], [lab('fl2', '→'), 40, { c: '#F6E3B8', s: 17 }]], X0 + 24, 166);
}
/** a made-up page of results, frame 640 x h: L = [{ t, s, d, ad }] */
function resultats(mots, L0) {
  const h = 56 + L0.length * 74; return R(2, 2, 636, h - 4, W1, 10, 2.6) + R(2, 2, 636, 44, '#E7F0F7', 10, 2.4) + R(20, 11, 470, 26, W1, 13, 2) + T(36, 30, mots, 16, OUT, 'start') + E(520, 23, 8, 8, W1, 2.6) + L('M526,29 L534,37', OUT, 3.4) + L0.map((r, i) => { const y = 60 + i * 74; return E(30, y + 26, 14, 14, '#FBF3DE', 2) + T(30, y + 31, i + 1, 15) + T(56, y + 18, r.t, 17, '#1F5F88', 'start') + (r.ad ? R(540, y + 2, 82, 22, '#F6E3B8', 5, 1.6) + T(581, y + 18, 'annonce', 14) : '') + T(56, y + 38, r.s, 14, '#4F7F3A', 'start') + T(56, y + 57, r.d, 14, OUT, 'start') + (i < L0.length - 1 ? L(`M20,${y + 68} h600`, '#D9D2C2', 1.4) : ''); }).join('');
}
module.exports = { OWN, SC, etiquette, journee, COLJ, eclatePince, eclateStylo, sonnette, torche, engrenages, grille, joue, ordi, ORDI, clavier, resultats };
