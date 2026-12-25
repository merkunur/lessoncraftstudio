/**
 * _fi-p-pages-art.js: the drawings of the Finnish theme year for children of 3 to 5 (batch fi-p-pages, Daily Teaching System,
 * 2026-12-25), beside those of the Swedish, Dutch and Norwegian years: vegetables of the Finnish harvest table one at a time,
 * närhi and käpytikka at the bird table, a glass bottle, peels that turn into soil, spring flowers seen from above, clothes of
 * a Finnish winter, the Lucia procession with tonttu and piparkakku, movement cards. Names begin with "fip_"; they join the
 * tables OBJ and SC of the kit. Scenes 160 x 120 units, things 100 x 100.
 */
'use strict';
const A = require('./_sv-p-themes-art.js');
const { R, F, G, L, E, OUT, kid, big, rot, raw, sit, crawl, chair, room, f1, person, look } = A;
const S = A.SC, O = A.OBJ;
const RED = '#D9534F', BLUE = '#4A7BD0', GREEN = '#5FAF5B', GOLD = '#F4C542', WOOD = '#B07A48', GREY = '#9AA4AE', ORANGE = '#EF8433', SOIL = '#5B3E29', PURPLE = '#8E6CC5';
const UP_R = [7, -7, 9, -17], UP_L = [-7, -7, -9, -17], OUT_R = [9, 0, 19, -3], OUT_L = [-9, 0, -19, -3];

/* ---------------------------------------------------------------- the harvest table: exactly one thing in each picture */
O.fip_punajuuri = () => G(8, 13, 0.85, L('M50,40 L36,8 M50,40 L52,4 M50,40 L68,12', '#9C2F5B', 5) + [[33, 12, -24], [52, 9, 0], [70, 14, 26]].map(([x, y, a]) => rot(x, y, a, E(0, 0, 9, 14, GREEN, 2) + L('M0,-8 L0,10', '#9C2F5B', 2))).join('') + F('M50,34 Q84,34 82,60 Q80,82 54,86 L50,98 L46,86 Q20,82 18,60 Q16,34 50,34 Z', '#8E2A55', 2.8) + L('M30,50 q6,-9 16,-9', '#C76A93', 4));
O.fip_kaali = () => E(50, 56, 41, 38, '#8CC66A', 2.8) + F('M12,62 Q8,36 30,24 Q34,50 22,80 Q14,74 12,62 Z', '#7DB95C', 2.4) + F('M88,62 Q92,36 70,24 Q66,50 78,80 Q86,74 88,62 Z', '#7DB95C', 2.4) + F('M50,16 Q82,24 74,58 Q66,84 50,92 Q34,84 26,58 Q18,24 50,16 Z', '#A6D984', 2.6) + L('M50,90 L50,32 M50,72 L34,56 M50,72 L66,56 M50,52 L38,40 M50,52 L62,40', '#E6F5D6', 3);
O.fip_lanttu = () => L('M50,32 L38,8 M50,32 L50,4 M50,32 L62,8', '#4E9A4A', 5) + F('M50,28 Q86,28 84,56 Q82,82 56,88 L50,98 L44,88 Q18,82 16,56 Q14,28 50,28 Z', '#E9C878', 2.8) + F('M17,50 Q18,28 50,28 Q82,28 83,50 Q66,40 50,44 Q34,40 17,50 Z', '#9A6BA8', 0) + L('M17,54 Q14,28 50,28 Q86,28 83,54', OUT, 2.8) + L('M30,66 h9 M60,74 h9', '#B8954C', 2.4);

/* ---------------------------------------------------------------- birds on their feet, looking to the left like those of the kit */
O.fip_harakka = () => L('M34,82 L32,95 M45,82 L45,95 M26,95 L36,95 M40,95 L51,95', OUT, 3) + F('M52,56 L97,80 Q100,86 93,88 L46,74 Z', '#1F4A4C', 2.2) + L('M60,66 L88,81', '#3E7F7C', 2) + F('M12,42 Q12,20 32,20 Q47,20 52,36 Q66,50 62,66 Q58,84 38,84 Q14,84 14,60 Z', '#FFFFFF', 2.4) + F('M12,42 Q12,20 32,20 Q47,20 52,36 Q60,45 62,56 Q52,52 44,56 Q30,64 14,56 Z', '#2B2D33', 2.2) + F('M40,48 Q58,46 68,68 Q50,76 40,62 Z', '#2F5FA8', 2) + F('M40,47 L54,50 L48,60 L40,58 Z', '#FFFFFF', 1.4) + E(25, 34, 4, 4, '#FFFFFF', 0) + E(25, 34, 2.2, 2.2, '#1E1E1E', 0) + F('M13,34 L0,41 L13,45 Z', '#3A3530', 1.4);
O.fip_narhi = () => L('M46,80 L44,94 M58,80 L58,94 M38,94 L48,94 M53,94 L64,94', OUT, 3) + F('M72,58 L99,74 L92,84 L66,72 Z', '#2F3238', 2) + F('M22,38 Q22,16 44,16 Q60,16 66,32 Q82,46 78,64 Q74,82 52,82 Q26,82 24,58 Z', '#C99A84', 2.4) + F('M50,44 Q74,44 82,70 Q62,76 50,62 Z', '#2F3238', 2) + F('M50,45 L64,48 L62,59 L51,58 Z', '#3F8FDB', 1.6) + L('M54,46 L54,58 M58,47 L58,59', '#1F4E86', 1.8) + F('M62,60 L76,66 L74,70 L61,67 Z', '#FFFFFF', 1.2) + L('M32,20 l4,-7 M38,17 l5,-6', '#6E4A3A', 2.4) + F('M22,40 L34,42 L30,54 L23,50 Z', '#2B2B2B', 1) + E(34, 30, 4, 4, '#DCE6F0', 1) + E(34, 30, 2, 2, OUT, 0) + F('M22,31 L7,37 L22,42 Z', '#3A3530', 1.4);
/* the great spotted woodpecker, grown up: black crown, red under the tail, big white patch on the wing */
O.fip_kapytikka = () => L('M46,80 L44,94 M58,80 L58,94 M38,94 L48,94 M53,94 L64,94', OUT, 3) + F('M70,60 L98,84 L88,92 L64,76 Z', '#26262A', 2) + F('M22,38 Q22,16 44,16 Q60,16 66,32 Q82,46 78,64 Q74,82 52,82 Q26,82 24,58 Z', '#F6EFE2', 2.4) + F('M48,81 Q70,82 77,66 L88,82 L74,86 Z', '#D8352E', 1.8) + F('M50,42 Q74,42 84,72 Q62,76 48,60 Z', '#26262A', 2) + F('M52,47 Q62,46 66,56 Q58,60 51,56 Z', '#FFFFFF', 1.4) + L('M66,66 l10,2 M64,61 l9,2', '#FFFFFF', 2.6) + F('M21,32 Q20,13 43,13 Q60,14 66,34 L58,40 Q54,24 38,22 Q28,22 21,32 Z', '#26262A', 1.6) + F('M54,18 Q64,22 66,33 L58,36 Q58,26 54,18 Z', '#D8352E', 1.2) + L('M24,42 Q38,48 52,44', '#26262A', 5) + E(34, 30, 3, 3, '#FFFFFF', 0.8) + E(34, 30, 2, 2, OUT, 0) + F('M22,29 L2,36 L22,41 Z', '#4A4A4A', 1.4);

/* the yellowhammer, as in the sister batch fi-world-1 */
O.fip_keltasirkku = () => L('M40,80 L38,92 M50,80 L50,92 M32,92 L42,92 M45,92 L55,92', OUT, 2.6) + F('M60,62 L93,70 L95,77 L88,80 L54,74 Z', '#8A5A34', 2) + F('M20,42 Q20,24 36,24 Q48,24 54,38 Q68,48 66,64 Q60,82 42,82 Q24,80 22,58 Z', '#F4D23E', 2.2) + F('M42,48 Q60,46 72,66 Q56,75 42,63 Z', '#A86A3A', 1.8) + L('M47,53 L62,63 M46,59 L58,67', '#5B3B22', 2) + L('M26,28 Q38,24 48,34 M28,44 Q38,48 46,42', '#9A8A3A', 2) + F('M21,35 L10,40 L21,44 Z', '#6B7078', 1.6) + L('M30,62 L32,70 M38,64 L39,73', '#C98A3A', 2) + E(31, 36, 2.6, 2.6, OUT, 0);

/* ---------------------------------------------------------------- the reverse vending machine and the bins */
const label = (fruit) => R(27, 57, 46, 25, '#FFF6E2', 1, 2) + fruit;
/** a drink bottle: long neck, a label with a fruit, a crown cap (glass) or a screw cap (plastic) */
const pullo = (c, cap, fruit, shine) => F('M43,16 L57,16 L58,34 Q73,44 73,58 L73,90 Q73,97 66,97 L34,97 Q27,97 27,90 L27,58 Q27,44 42,34 Z', c, 2.8) + label(fruit) + cap + L('M34,54 Q36,47 43,42', shine, 3.6);
const crown = (c) => F('M41,16 L43,5 L57,5 L59,16 Z', c, 2.2) + L('M45,15 l1,-5 M50,15 v-5 M55,15 l-1,-5', '#FFFFFF', 1.4), screw = (c) => R(41, 5, 18, 12, c, 2, 2.2) + L('M45,8 v6 M50,8 v6 M55,8 v6', '#FFFFFF', 1.4);
const LEMON = E(50, 69, 10, 7, GOLD, 1.8) + L('M60,69 l3,0', OUT, 2), PEARS = F('M50,60 Q54,60 54,65 Q59,69 56,75 Q50,80 44,75 Q41,69 46,65 Q46,60 50,60 Z', '#C9CF55', 1.8) + L('M50,60 l2,-3', OUT, 1.8), ORANGES = E(50, 70, 8, 8, ORANGE, 1.8) + F('M50,62 q6,-6 10,-2 q-4,4 -10,2 Z', GREEN, 1.4);
O.fip_lasipullo = () => pullo('#7FB069', crown('#C2CAD1'), LEMON, '#D6E6B8');
O.fip_lasipullo2 = () => pullo('#B9814E', crown(BLUE), PEARS, '#EFD3B4');
O.fip_tolkki2 = () => F('M28,16 L72,16 L77,25 L77,86 L71,94 L29,94 L23,86 L23,25 Z', '#4A7BD0', 2.6) + E(50, 16, 22, 6, '#D7DCE1', 2.2) + F('M45,14 L57,14 L59,18 L45,18 Z', '#8E979F', 1.2) + R(23, 40, 54, 30, '#FFF6E2', 0, 2) + E(50, 55, 9, 9, RED, 1.8);
O.fip_muovipullo2 = () => pullo('#F9B567', screw(ORANGE), ORANGES, '#FDE3C2') + L('M35,87 V93 M45,87 V94 M55,87 V94 M65,87 V93', '#FFFFFF', 2);
/* beside the rings: an outline stands for EVERY bottle and every can, whatever its colour */
O.fip_viiva_pullo = () => `<g data-fip-merkki="pullo">` + F('M43,16 L57,16 L58,34 Q73,44 73,58 L73,90 Q73,97 66,97 L34,97 Q27,97 27,90 L27,58 Q27,44 42,34 Z', '#FFFFFF', 3.4) + R(41, 5, 18, 12, '#FFFFFF', 2, 3) + L('M27,60 H73 M27,82 H73', OUT, 2.4) + '</g>';
O.fip_viiva_tolkki = () => `<g data-fip-merkki="tolkki">` + F('M28,16 L72,16 L77,25 L77,86 L71,94 L29,94 L23,86 L23,25 Z', '#FFFFFF', 3.4) + E(50, 16, 22, 6, '#FFFFFF', 3) + L('M23,40 H77 M23,70 H77', OUT, 2.4) + '</g>';
/* five bins with a picture each: carton, plastic, paper, glass, food */
const bin = (x, y, c, sign) => G(x, y, 1, F('M1,9 L29,9 L26.4,44 L3.6,44 Z', c, 2) + R(-0.5, 3, 31, 7, c, 2.4, 2) + R(5.4, 13, 19.2, 25, '#FFFFFF', 2, 1.4) + G(15, 25.5, 1, sign));
const MAITO = F('M-6,-4 L-6,10 L6,10 L6,-4 L3,-8 L-3,-8 Z', '#FFFFFF', 1.4) + R(-3, -11, 6, 3.4, BLUE, 0.6, 1.2) + L('M-6,-4 H6', OUT, 1.2) + R(-6, 1, 12, 5, BLUE, 0, 1), KUPPI = F('M-7,-7 L7,-7 L4.6,9 L-4.6,9 Z', '#F7D9E3', 1.4) + R(-8.4, -10, 16.8, 3.6, '#FFFFFF', 1, 1.2), LEHTI = R(-7, -10, 14, 20, '#F4F1EA', 0.6, 1.4) + R(-5, -8, 10, 4, '#3F4A56', 0, 0) + L('M-5,-1 H5 M-5,2.6 H5 M-5,6.2 H2', '#7A828A', 1.3), PURKKI = R(-6.6, -6, 13.2, 16, '#BFE4F2', 3, 1.4) + R(-5.4, -10, 10.8, 4, GOLD, 1, 1.2) + L('M-3.6,-2 v7', '#FFFFFF', 1.8), RUOTO = F('M-5,-9 Q0,-5 5,-9 Q8,-6 6,-4 Q1.4,-1 1.8,1 Q2,4 6,7 Q6,10 3,10 Q0,7.4 -3,10 Q-6,10 -6,7 Q-2,4 -1.8,1 Q-1.4,-1 -6,-4 Q-8,-6 -5,-9 Z', '#FBE9A4', 1.4) + L('M0,-7 l1.6,-4', '#4A2E1A', 1.4) + E(0, 1, 0.9, 1.4, '#4A2E1A', 0);
const LAJIT = 'kartonki,muovi,paperi,lasi,biojäte';
O.fip_lajittelu = () => `<g data-fip-astiat="${LAJIT}">` + bin(2, 2, '#C99763', MAITO) + bin(35, 2, PURPLE, KUPPI) + bin(68, 2, BLUE, LEHTI) + bin(18, 52, '#4FA3A5', PURKKI) + bin(52, 52, GREEN, RUOTO) + '</g>';
O.fip_sanomalehti = () => rot(50, 50, -6, R(-38, -30, 76, 60, '#F4F1EA', 1, 2.6) + R(-32, -24, 64, 9, '#3F4A56', 0, 0) + R(-32, -10, 28, 22, '#B9C4CE', 0, 1.4) + L('M2,-8 H32 M2,-2 H32 M2,4 H32 M2,10 H32 M-32,18 H32 M-32,24 H18', '#8E979F', 2.2) + L('M-38,0 H38', '#D8D3C6', 1.4));

/* ---------------------------------------------------------------- peels and leaves: whole, in the soil, soil, a new plant */
const kierre = (list, ulko, sisa) => list.map(([x, y, q, n]) => { const p = 28, b = 11, H = 17, nauha = (x0, d, c) => F(`M${f1(x0)},${y - d * H} C${f1(x0 + p * 0.2)},${y - d * H} ${f1(x0 + p * 0.3)},${y + d * H} ${f1(x0 + p / 2)},${y + d * H} L${f1(x0 + p / 2 + b)},${y + d * H} C${f1(x0 + p * 0.3 + b)},${y + d * H} ${f1(x0 + p * 0.2 + b)},${y - d * H} ${f1(x0 + b)},${y - d * H} Z`, c, 2.2), m = Math.round(n * 2); return `<g transform="rotate(${q} 50 ${y})">` + [1, 0].map((back) => Array.from({ length: m }, (_, k) => (k % 2 === back ? nauha(x + (k * p) / 2, back ? -1 : 1, back ? sisa : ulko) : '')).join('')).join('') + '</g>'; }).join('');
const PEEL = {
  banaani: () => F('M50,14 L56,14 L57,34 Q84,44 92,74 Q74,72 62,56 Q62,78 50,92 Q38,78 40,56 Q26,74 8,74 Q18,44 46,34 L47,14 Z', '#F4C93A', 2.8) + F('M57,38 Q80,48 88,70 Q72,66 60,48 Z M44,38 Q22,48 13,70 Q30,66 42,48 Z', '#FBE9A4', 1.4) + L('M50,40 L50,82', '#C99A1E', 2.6) + R(48, 8, 8, 8, '#6B4A32', 1, 1.8),
  // two thin peels that curl like a corkscrew: orange outside, pale inside, and a tuft of green on the first
  porkkana: () => (([d]) => L(d, OUT, 5.4) + L(d, GREEN, 3))(['M10,24 Q4,14 6,3 M10,24 Q12,12 19,4 M10,24 Q20,16 31,14 M10,24 Q3,20 1,13 M7,12 l-4,-4 M14,12 l-2,-7 M20,17 l5,-7']) + kierre([[6, 36, 4, 3], [17, 79, 3, 2.5]], ORANGE, '#FCD3A6'),
  lehti: () => F('M50,94 L50,76 L30,84 L32,70 L10,66 L20,54 L6,38 L24,38 L24,22 L38,34 L50,6 L62,34 L76,22 L76,38 L94,38 L80,54 L90,66 L68,70 L70,84 L50,76 Z', '#E08A3A', 2.8) + L('M50,94 L50,26 M50,66 L24,58 M50,66 L76,58 M50,48 L32,36 M50,48 L68,36', '#A85A1E', 2.6),
  omena: () => O.skal(),
  // two long peels that curl like a corkscrew: brown and speckled outside, pale yellow inside
  peruna: () => kierre([[3, 27, -7, 3], [16, 74, 5, 2.5]], '#A87B49', '#F6E3A0'),
};
const worm = (x, y, a = 0) => rot(x, y, a, L('M-11,0 q5.5,-8 11,0 t11,0', OUT, 6.6) + L('M-11,0 q5.5,-8 11,0 t11,0', '#C9696B', 4.2) + L('M-7.4,-5.4 l2,3.6 M-2.2,-4.2 l3.6,1.4 M2.4,4 l3.4,-2 M6.2,5.6 l1.6,-3.6', '#8E3F45', 1.4));
/** the ground cut open: grass above, the peel lies in the dark soil, worms beside it */
const ground = (inner) => R(4, 26, 92, 68, SOIL, 6, 2.8) + F('M4,32 Q4,22 14,22 L86,22 Q96,22 96,32 L96,36 L4,36 Z', '#8CC47A', 2.4) + L('M14,22 l-3,-9 M20,22 l1,-11 M80,22 l3,-10 M86,22 l-1,-8 M48,22 l-3,-8 M54,22 l3,-9', '#5FAF5B', 2.6) + inner;
const dim = { banaani: 0.44, porkkana: 0.38, lehti: 0.42, omena: 0.44, peruna: 0.44 };
for (const k of Object.keys(PEEL)) {
  O['fip_kuori_' + k] = PEEL[k];
  O['fip_maassa_' + k] = () => ground(G(50 - 50 * dim[k], 65 - 50 * dim[k], dim[k], PEEL[k]()) + worm(20, 50, -18) + worm(80, 82, 14) + worm(80, 50, 24) + worm(18, 84, 10));
  // the same cut through the ground, weeks later: the peel is gone, only crumbs as brown as the soil are left of it
  O['fip_uusimulta_' + k] = () => ground([[38, 58], [47, 66], [57, 58], [62, 70], [42, 76], [53, 79], [34, 68], [66, 62]].map(([x, y], i) => rot(x, y, i * 41, E(0, 0, 3.4, 2.2, '#8A6440', 0))).join('') + worm(20, 50, -18) + worm(80, 82, 14) + worm(80, 50, 24) + worm(18, 84, 10) + worm(50, 50, 6));
}
/* a plain carrier bag that stands upright, with a picture on it */
O.fip_muovipussi = () => F('M22,34 L78,34 L84,94 L16,94 Z', '#FFFFFF', 2.8) + L('M34,34 L34,18 Q34,8 42,8 L43,8 Q50,8 50,18 L50,34 M50,34 L50,18', OUT, 0.01) + F('M28,34 L30,14 Q31,6 38,6 L62,6 Q69,6 70,14 L72,34 L63,34 L62,18 Q61,14 57,14 L43,14 Q39,14 38,18 L37,34 Z', '#FFFFFF', 2.6) + E(50, 64, 17, 17, RED, 2.2) + F('M50,53 l3.4,7 l7.6,1 l-5.6,5.4 l1.4,7.6 l-6.8,-3.8 l-6.8,3.8 l1.4,-7.6 l-5.6,-5.4 l7.6,-1 Z', GOLD, 1.6) + L('M26,40 L22,88 M74,40 L78,88', '#C9D3DA', 2.2);
O.fip_taimi = () => ground('') + L('M50,36 L50,8', '#3C7D3A', 4.4) + rot(38, 14, -34, E(0, 0, 14, 7, GREEN, 2.2)) + rot(62, 14, 34, E(0, 0, 14, 7, GREEN, 2.2)) + E(50, 6, 5, 7, '#8CC66A', 2) + L('M50,38 L50,72 M50,48 L36,62 M50,52 L64,66 M50,62 L42,80 M50,62 L58,82', '#EAD9BE', 3.4);

/* ---------------------------------------------------------------- flowers seen from above, for the wreath */
const petals = (n, r, len, w, c, a0 = 0) => Array.from({ length: n }, (_, i) => rot(50, 50, a0 + (360 / n) * i, E(0, -r, w, len, c, 1.8))).join('');
A.FLOWER.sinivuokko = () => petals(3, 30, 8, 5, '#5FAF5B', 30) + petals(7, 23, 18, 10, '#5566D6') + Array.from({ length: 12 }, (_, i) => rot(50, 50, i * 30, L('M0,-6 L0,-14', '#FFFFFF', 1.8) + E(0, -15, 1.8, 1.8, '#FFFFFF', 0))).join('') + E(50, 50, 7, 7, '#C9E29A', 1.6);
A.FLOWER.valkovuokko = () => petals(3, 34, 12, 6, '#5FAF5B', 30) + petals(6, 22, 18, 12, '#FFFFFF') + Array.from({ length: 12 }, (_, i) => rot(50, 50, i * 30, L('M0,-6 L0,-13', '#D9A514', 1.6) + E(0, -14, 2, 2, GOLD, 0))).join('') + E(50, 50, 6.4, 6.4, '#8CC66A', 1.6);
A.FLOWER.leskenlehti = () => petals(24, 29, 15, 3, '#F7CF2E') + petals(18, 18, 11, 3, '#F2B91E', 10) + E(50, 50, 12, 12, '#E59A1B', 2) + [[45, 47], [54, 46], [50, 54], [57, 54], [43, 54]].map(([x, y]) => E(x, y, 1.6, 1.6, '#A8650F', 0)).join('');
/* the harebell from the side: a bell never opens to the sky */
A.FLOWER.kissankello = () => L('M50,30 Q52,10 34,6', '#4E8F3F', 4) + F('M28,80 Q20,72 26,58 Q30,34 50,30 Q70,34 74,58 Q80,72 72,80 L64,72 L58,86 L50,74 L42,86 L36,72 Z', '#7C82E0', 2.6) + L('M50,34 L50,72 M38,40 Q34,56 36,70 M62,40 Q66,56 64,70', '#5A5FC4', 2) + F('M40,33 L36,24 L46,28 L50,20 L54,28 L64,24 L60,33 Z', '#5FAF5B', 1.8);
for (const k of ['sinivuokko', 'valkovuokko', 'leskenlehti', 'kissankello', 'prastkrage', 'klover']) O['fip_k_' + k] = A.FLOWER[k];

/* ---------------------------------------------------------------- clothes */
O.fip_alusasu = () => F('M34,6 L44,6 Q50,12 56,6 L66,6 L88,38 L78,44 L68,28 L68,52 L32,52 L32,28 L22,44 L12,38 Z', '#9FC7E8', 2.6) + F('M33,56 L67,56 L69,96 L54,96 L50,72 L46,96 L31,96 Z', '#9FC7E8', 2.6) + L('M33,61 L67,61 M32,91 L46,91 M54,91 L68,91 M14,36 L24,42 M86,36 L76,42', '#FFFFFF', 2.6) + L('M38,20 V46 M46,22 V46 M54,22 V46 M62,20 V46', '#CFE3F3', 2);
/* a tube scarf: one closed ring of cloth, nothing hangs from it */
O.fip_kauluri = () => F('M14,34 Q14,22 50,22 Q86,22 86,34 L90,72 Q90,86 50,86 Q10,86 10,72 Z', '#5FAF5B', 2.8) + E(50, 34, 36, 11, '#3F7F3C', 2.6) + L('M12,56 Q50,72 88,56 M11,66 Q50,82 89,66', '#F4E3A0', 3.6);
O.fip_talvikengat = () => ['', 'x'].map((_, i) => `<g transform="translate(${i ? 40 : -2} ${i ? 10 : 2}) scale(.6)">` + F('M28,8 L66,8 L66,52 Q94,56 94,78 L94,90 L28,90 Z', '#7A5230', 3.4) + R(24, 4, 46, 16, '#F1EFE8', 6, 3) + R(25, 86, 72, 10, '#3A3530', 4, 1) + L('M42,34 L62,34 M42,46 L62,46', GOLD, 5) + '</g>').join('');
O.fip_sukat = () => sock(RED, '', false, 'translate(-6 2) scale(.72)') + sock(RED, '', false, 'translate(30 24) scale(.72)');
/** a woollen sock with a pattern on the leg, the way of boot() and mitten() */
function sock(c, pat = '', flip = false, tr = '') { return `<g transform="${flip ? 'translate(100 0) scale(-1 1)' : ''}${tr}">` + F('M28,8 L66,8 L66,50 Q92,58 90,76 Q88,92 66,90 L44,88 Q28,86 28,68 Z', c, 3) + pat + F('M70,56 Q92,60 90,76 Q88,92 70,90 Q80,72 70,56 Z', '#FFFFFF', 2.4) + R(25, 6, 44, 14, '#FFFFFF', 3, 2.6) + L('M34,8 V18 M43,8 V18 M52,8 V18 M61,8 V18', GREY, 2) + '</g>'; }

/* ---------------------------------------------------------------- pots, food */
const flowerpot = (w, h) => F(`M${50 - w / 2},${96 - h} L${50 + w / 2},${96 - h} L${50 + w * 0.36},96 L${50 - w * 0.36},96 Z`, '#D9774A', 2.8) + R(50 - w * 0.56, 96 - h - h * 0.18, w * 1.12, h * 0.24, '#E58A5C', 3, 2.8);
O.fip_ruukku = () => flowerpot(78, 74);
O.fip_ruukku_korkea = () => F('M34,16 L66,16 L62,96 L38,96 Z', '#D9774A', 2.8) + R(30, 5, 40, 13, '#E58A5C', 3, 2.8);
O.fip_ruukku_matala = () => F('M8,70 L92,70 L80,96 L20,96 Z', '#D9774A', 2.4) + R(3, 59, 94, 12, '#E58A5C', 3, 2.4);
/* vessels to fill: all of them empty, seen a little from above, none of glass */
O.fip_muki = () => F('M70,38 Q95,36 93,58 Q90,78 68,76 L69,67 Q82,68 84,57 Q85,46 70,47 Z', '#4A7BD0', 2.6) + F('M14,26 L72,26 L69,88 Q68,95 60,95 L26,95 Q18,95 17,88 Z', '#4A7BD0', 2.8) + E(43, 26, 29, 9, '#E3E8EC', 2.6) + F('M17,28 Q43,42 69,28 Q60,35 43,35 Q26,35 17,28 Z', '#B9C4CE', 0);
O.fip_muovilasi = () => F('M22,14 L78,14 L70,90 Q69,96 62,96 L38,96 Q31,96 30,90 Z', '#5FAF5B', 2.8) + E(50, 14, 28, 8, '#E4F2E1', 2.6) + F('M25,16 Q50,28 75,16 Q66,22 50,22 Q34,22 25,16 Z', '#A9CFA5', 0) + L('M27,46 H73 M28.6,60 H71.4', '#FFFFFF', 4);
O.fip_mehukannu = () => F('M72,34 Q99,32 96,58 Q93,82 70,80 L71,70 Q85,71 87,57 Q88,43 73,44 Z', '#F2C53D', 2.6) + F('M10,18 L2,12 L22,14 L76,20 L72,88 Q71,96 62,96 L26,96 Q17,96 16,88 Z', '#F2C53D', 2.8) + F('M2,12 Q40,2 76,20 Q50,32 16,24 Z', '#FFF3C4', 2.6) + L('M24,50 H70 M24,64 H69', '#FFFFFF', 3.4);
O.fip_kattila = () => L('M14,50 L2,50 M86,50 L98,50', OUT, 8) + F('M14,38 L86,38 L84,84 Q83,93 74,93 L26,93 Q17,93 16,84 Z', '#C2CAD1', 2.8) + E(50, 38, 36, 11, '#EEF1F4', 2.8) + F('M17,41 Q50,58 83,41 Q72,49 50,49 Q28,49 17,41 Z', '#9AA4AE', 0) + L('M28,58 V82', '#FFFFFF', 4.4);
/* a sand mould in the form of a fish, the hollow side up, and the sand beside it */
O.fip_kalamuotti = () => F('M2,96 Q14,80 30,84 Q50,76 68,84 Q86,78 98,96 Z', '#E9C98A', 2.4) + [[20, 90], [44, 88], [62, 91], [82, 90]].map(([x, y]) => E(x, y, 1.4, 1.2, '#B98C4E', 0)).join('') + F('M4,30 L20,44 Q36,20 60,20 Q88,22 96,46 L95,56 Q86,80 60,80 Q36,80 20,62 L6,78 Z', '#C8472F', 2.6) + F('M4,30 L20,44 Q36,20 60,20 Q88,22 96,46 Q86,70 60,70 Q36,70 20,52 L6,66 Q12,48 4,30 Z', '#EF6F4F', 2.6) + F('M14,42 L24,50 Q38,29 60,29 Q80,30 87,46 Q79,61 60,61 Q38,61 24,47 L15,55 Q18,48 14,42 Z', '#9E3322', 1.8) + L('M44,36 Q38,46 44,55 M56,33 Q50,46 56,58', '#C8472F', 2.6) + E(75, 42, 3.4, 3.4, '#EF6F4F', 1.4);
O.fip_hillopurkki = () => R(20, 20, 60, 74, '#E6F3F8', 13, 2.8) + R(26, 26, 7, 50, '#FFFFFF', 3.5, 0) + R(33, 46, 40, 30, '#FFF8E4', 4, 2.2) + E(48, 62, 7, 7, '#D9534F', 1.8) + E(59, 60, 7, 7, '#D9534F', 1.8) + R(24, 8, 52, 14, '#F2C53D', 4, 2.8);
O.fip_jogurttipurkki = () => F('M20,14 L80,14 L70,94 L30,94 Z', '#F7F4EC', 2.8) + F('M22.6,34 L77.4,34 L72.6,72 L27.4,72 Z', '#8FC7E3', 0) + E(50, 53, 12, 12, '#F7D9E3', 1.8) + R(15, 8, 70, 9, '#EDE8DA', 3, 2.6);
const star5 = (cx, cy, r, q) => Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, z = i % 2 ? r * 0.55 : r; return `${i ? 'L' : 'M'}${f1(cx + z * Math.cos(a))},${f1(cy + z * q * Math.sin(a))}`; }).join(' ') + ' Z';
// a sand mould that stands open: rim, the hollow inside, the wall below
O.fip_hiekkamuotti = () => { const D = Array.from({ length: 25 }, (_, i) => 24 - i).map((d) => star5(50, 38 + d, 45 - d * 0.22, 0.74)); return D.map((d) => F(d, '#6A4FA0', 5)).join('') + D.map((d) => F(d, '#6A4FA0', 0)).join('') + F(D[24], PURPLE, 2.6) + F(star5(50, 40, 31, 0.72), '#43306B', 2); };
const bowl = (c) => F('M8,50 L92,50 Q88,92 50,92 Q12,92 8,50 Z', c, 2.8);
const steam = 'M34,24 q-5,-6 0,-12 M50,22 q-5,-6 0,-12 M66,24 q-5,-6 0,-12';
const pear = (x, y, s, c) => F(`M${x},${y - 14 * s} Q${x + 7 * s},${y - 14 * s} ${x + 7 * s},${y - 4 * s} Q${x + 15 * s},${y + 4 * s} ${x + 9 * s},${y + 13 * s} Q${x},${y + 18 * s} ${x - 9 * s},${y + 13 * s} Q${x - 15 * s},${y + 4 * s} ${x - 7 * s},${y - 4 * s} Q${x - 7 * s},${y - 14 * s} ${x},${y - 14 * s} Z`, c, 2.4) + L(`M${x},${y - 14 * s} l2,-6`, '#4A2E1A', 2.6);
O.fip_pese_hedelmat = () => L('M20,8 L52,8 L52,22', OUT, 12) + L('M20,8 L52,8 L52,22', '#C2CAD1', 8) + L('M52,28 L52,48', '#7EC8E3', 6) + bowl('#EAF6FA') + pear(28, 54, 0.95, '#E3D25A') + E(72, 55, 13, 12, '#F39C40', 2.4) + pear(50, 58, 0.95, '#C9CF55') + F('M10,66 L90,66 Q82,90 50,90 Q18,90 10,66 Z', '#BFE4F2', 0) + L('M20,74 q6,-4 12,0 t12,0 M56,80 q6,-4 12,0', '#FFFFFF', 2.4);
O.fip_leikkaa_hedelmat = () => O.nop_eple().replace('M24,78 Q18,46 46,46 Q74,46 70,78 Z', 'M24,78 Q18,60 37,57 Q38,44 47,44 Q56,44 57,57 Q76,60 70,78 Z').replace('M24,77 Q18,46 46,46 Q74,46 70,77', 'M24,77 Q18,60 37,57 Q38,44 47,44 Q56,44 57,57 Q76,60 70,77').split(RED).join('#C6BE3C');
const bits = () => [[26, 50, ORANGE], [40, 46, '#FBE9A4'], [54, 50, '#DDE07A'], [68, 46, '#FBE9A4'], [78, 51, ORANGE], [34, 55, '#DDE07A'], [60, 56, ORANGE], [47, 56, '#FBE9A4']].map(([x, y, c]) => R(x - 5, y - 5, 10, 9, c, 3, 1.6)).join('');
O.fip_sekoita = () => rot(74, 30, 26, R(-3.4, -28, 7, 48, WOOD, 3, 2.2)) + E(50, 50, 42, 11, '#E9EEF2', 2.6) + bits() + bowl('#4A7BD0') + L('M18,28 A36,14 0 0 1 60,18 M60,18 l-9,-3 M60,18 l-4,8', '#F2784B', 3.4);
O.fip_annokset = () => [[28, 30], [2, 56], [54, 56]].map(([x, y]) => G(x, y - 18, 0.44, E(50, 50, 42, 13, '#E9EEF2', 5) + bits() + bowl(GOLD))).join('');
O.fip_hiutaleet = () => F('M22,24 L78,24 L72,88 Q71,92 66,92 L34,92 Q29,92 28,88 Z', '#EAF6FA', 2.8) + F('M25,46 Q50,36 75,46 L71,86 Q70,89 66,89 L34,89 Q30,89 29,86 Z', '#EBD5A4', 1.6) + [[36, 54], [48, 50], [60, 56], [42, 66], [56, 68], [38, 78], [50, 80], [62, 78]].map(([x, y], i) => rot(x, y, i * 37, E(0, 0, 4.6, 2.8, '#D2B478', 1))).join('') + F('M78,32 Q98,34 94,56 Q90,68 74,68 L75,60 Q86,58 87,50 Q88,40 77,40 Z', '#EAF6FA', 2.2) + [[40, 12], [54, 8], [62, 16]].map(([x, y], i) => rot(x, y, i * 50, E(0, 0, 5, 3, '#EBD5A4', 1.4))).join('');
O.fip_puurokattila = () => R(2, 92, 96, 7, '#4A4A4A', 2, 1.6) + E(50, 36, 34, 8, '#EFE0B8', 2.4) + F('M18,40 L82,40 L76,86 Q75,92 68,92 L32,92 Q25,92 24,86 Z', '#C2CAD1', 2.6) + R(12, 36, 76, 8, '#9AA4AE', 4, 2.4) + L('M12,42 L3,42 M88,42 L97,42', OUT, 7) + rot(66, 24, 22, R(-3, -24, 6, 34, WOOD, 3, 2)) + L('M30,24 q-5,-6 0,-12 M44,22 q-5,-6 0,-12', GREY, 3);
O.fip_puurolautanen = () => E(50, 64, 46, 24, '#FFFFFF', 2.8) + E(50, 60, 34, 15, '#EFE0B8', 2.4) + L('M34,58 q6,-4 12,0 t12,0', '#D8C48E', 2.4) + L(steam.replace(/24/g, '40').replace(/22/g, '38'), GREY, 3);
O.fip_puuro_marjat = () => E(50, 64, 46, 24, '#FFFFFF', 2.8) + E(50, 60, 34, 15, '#EFE0B8', 2.4) + [[34, 57], [48, 52], [51, 66], [65, 58]].map(([x, y]) => F(`M${x - 6},${y - 4} Q${x},${y - 8} ${x + 6},${y - 4} Q${x + 6},${y + 4} ${x},${y + 8} Q${x - 6},${y + 4} ${x - 6},${y - 4} Z`, RED, 1.8) + L(`M${x - 4},${y - 6} L${x},${y - 3} L${x + 4},${y - 6}`, GREEN, 2.6)).join('') + L(steam.replace(/24/g, '36').replace(/22/g, '34'), GREY, 3);
/* one measure of water: the cup is full to its upper line */
O.fip_mitta_vesi = () => F('M24,26 L76,26 L71,88 Q70,92 65,92 L35,92 Q30,92 29,88 Z', '#EAF6FA', 2.8) + F('M25,38 L75,38 L70.6,86 Q70,89 65,89 L35,89 Q30,89 29.4,86 Z', '#8FC7E8', 1.4) + E(50, 38, 25, 4.6, '#BFE4F2', 1.4) + L('M26,38 h12 M27,54 h8 M28.2,70 h8', OUT, 2.8) + F('M76,34 Q96,36 92,58 Q88,70 72,70 L73,62 Q84,60 85,52 Q86,42 75,42 Z', '#EAF6FA', 2.2);

/* ---------------------------------------------------------------- the Lucia procession: battery candles, everybody in every part */
/** kind: kynttila (white gown, silver sash, a battery candle), tahti (cone hat, star on a stick), tonttu, pipari */
const PIP = '#A8653A';
function kulkija(v, kind, w, h) {
  if (kind === 'kynttila' || kind === 'tahti') return A.tarna(v, kind === 'kynttila' ? 'ljus' : 'stjarna', w, h);
  const q = look(v), skin = person.skin(q.skin);
  const over = ({ B, r, hy }) => { const t = -B.shY;
    if (kind === 'tonttu') return F(`M-8.6,${t} L8.6,${t} L12,${t + 30} L-12,${t + 30} Z`, '#9AA4AE', 1.7) + R(-11.4, t + 19, 22.8, 4, '#3A3530', 0, 1.2) + R(-3, t + 18, 6, 6, GOLD, 1, 1.2) + F(`M${f1(-r * 1.02)},${f1(hy - r * 0.34)} Q${f1(-r * 0.7)},${f1(hy - r * 1.9)} ${f1(r * 0.6)},${f1(hy - r * 2.5)} Q${f1(r * 0.5)},${f1(hy - r * 1.4)} ${f1(r * 1.02)},${f1(hy - r * 0.34)} Q0,${f1(hy - r * 0.86)} ${f1(-r * 1.02)},${f1(hy - r * 0.34)} Z`, '#C8313E', 1.7)
      + R(-6, t + 24, 12, 11, '#F7E7B0', 2, 1.6) + L(`M-6,${t + 24} Q0,${t + 17} 6,${t + 24}`, OUT, 1.6) + E(0, t + 29.6, 3, 3.4, '#FFC933', 0.8);
    return F(`M-9,${t} L9,${t} L13,-4 L-13,-4 Z`, PIP, 1.7) + L(`M-12.6,-7 l3.6,-3 l3.6,3 l3.6,-3 l3.6,3 l3.6,-3 l3.6,3 l3.6,-3`, '#FFFFFF', 1.8) + [8, 16, 24].map((d) => E(0, t + d, 2.2, 2.2, '#FFFFFF', 0.8)).join('') + L(`M${f1(-r * 0.95)},${f1(hy - r * 0.42)} Q0,${f1(hy - r * 0.9)} ${f1(r * 0.95)},${f1(hy - r * 0.42)}`, OUT, 6) + L(`M${f1(-r * 0.95)},${f1(hy - r * 0.42)} Q0,${f1(hy - r * 0.9)} ${f1(r * 0.95)},${f1(hy - r * 0.42)}`, PIP, 4) + G(0, hy - r * 1.12, 0.42, F('M0,14 C-22,-2 -12,-18 0,-7 C12,-18 22,-2 0,14 Z', PIP, 3.4) + L('M-7,-4 Q0,4 7,-4', '#FFFFFF', 2.6)); };
  void skin;
  const arms = kind === 'tonttu' ? { la: [-5, 8, 3, 14], ra: [5, 8, -3, 14] } : { la: [-6, 7, -9, 16], ra: [6, 7, 9, 16] };
  return raw(`<g transform="translate(23 74)">${person({ age: 'child', ...q, x: 0, y: 0, s: 1, top: kind === 'tonttu' ? '#C8313E' : PIP, bottomColor: kind === 'tonttu' ? '#5D6771' : PIP, ...arms, over }).svg}</g>`, w, h, '0 -13 46 91', `data-svp-light="${kind}"`);
}

/* ---------------------------------------------------------------- lanterns with a battery candle on a window sill: tall and low */
const lyhty = (c, tall) => { const y = tall ? 4 : 46, h = 96 - y - 8; return R(26, 90, 48, 8, '#6B4A32', 2, 2.6) + R(30, y + 14, 40, h - 14, c, 3, 3) + F(`M26,${y + 16} L38,${y + 2} L62,${y + 2} L74,${y + 16} Z`, '#6B4A32', 2.6) + (c === '#FFFFFF' ? '' : R(42, 66, 16, 23, '#FFFDF6', 2, 2) + E(50, 65, 5, 7, '#FFC933', 1.8) + R(47, 76, 6, 6, '#3A3530', 1, 0)); };

/* ---------------------------------------------------------------- four candles on a round wreath */
const kranssi = (n, w) => raw(Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2; return rot(120 + Math.cos(a) * 92, 104 + Math.sin(a) * 30, i * 57, E(0, 0, 19, 9, i % 2 ? '#4E8F4B' : '#6BAF5B', 1.4)); }).join('') + [[60, 92], [180, 92], [84, 122], [158, 122]].map(([x, y]) => E(x + (x < 120 ? -14 : 14), y + 6, 5, 5, RED, 1.4)).join('') + [[78, 88], [162, 88], [54, 112], [186, 112]].map(([x, y], i) => R(x - 9, y - 52, 18, 58, '#FFFFFF', 2, 2.6) + R(x - 4, y - 22, 8, 10, '#3A3530', 1, 0) + (i < n ? F(`M${x},${y - 54} Q${x - 12},${y - 68} ${x},${y - 86} Q${x + 12},${y - 68} ${x},${y - 54} Z`, '#F9B233', 2.4) + F(`M${x},${y - 57} Q${x - 5},${y - 65} ${x},${y - 72} Q${x + 5},${y - 65} ${x},${y - 57} Z`, '#FFF3B8', 0) : L(`M${x},${y - 53} l0,-7`, OUT, 2.6))).join(''), w, Math.round((w * 146) / 240), '0 0 240 158', `data-svp-stake="${n}"`);

/* ---------------------------------------------------------------- movement cards */
const hall = () => room('#EEF3EA');
const line = (d, c = '#F2784B', w = 3.4) => L(d, c, w);
const squat = (v, x, g0, o = {}) => sit(v, x, g0, { ll: [-8, 2, -6, 10], rl: [8, 2, 6, 10], ...o, s: o.s || 1.2 });
/* 2: the way of a bird */
S.fip_siivet = (v) => hall() + kid(v, 80, { s: 1.35, y: 114, mood: 'open', la: OUT_L, ra: OUT_R, ll: [-1, 12, -3, 22], rl: [6, 9, 3, 17] }) + line('M38,52 q-8,8 -2,18 M122,52 q8,8 2,18');
S.fip_oksalta = (v) => hall() + [22, 80, 138].map((x) => R(x - 20, 104, 40, 8, '#8B5E3C', 4, 1.8)).join('') + kid(v, 52, { s: 1.15, y: 92, mood: 'open', la: OUT_L, ra: OUT_R, ll: [-6, 8, -4, 17], rl: [6, 8, 4, 17] }) + line('M70,70 Q90,48 116,84 M116,84 l-11,-3 M116,84 l2,-11');
S.fip_nokkii = (v) => hall() + squat(v, 62, 104, { ra: [8, 9, 20, 18], la: [-6, 8, -4, 16], turn: 1 }) + [[104, 108], [114, 112], [122, 106], [112, 102], [132, 112]].map(([x, y]) => E(x, y, 3.4, 2.4, '#4A3B32', 1)).join('') + E(116, 113, 26, 4, '#E7DFC9', 0) + [[104, 108], [114, 111], [122, 107], [112, 104], [132, 110]].map(([x, y]) => E(x, y, 3.4, 2.4, '#4A3B32', 1)).join('');
S.fip_pesa = (v) => hall() + sit(v, 80, 98, { s: 1.25, la: [-7, 8, -4, 14], ra: [7, 8, 4, 14] }) + E(80, 106, 52, 11, '#A9783F', 2) + L('M32,104 l20,8 M44,99 l24,14 M66,97 l26,18 M92,97 l22,15 M112,99 l12,10 M124,104 l-26,10 M104,99 l-34,16 M82,96 l-34,14', '#7A5230', 2.4);
S.fip_kaartaa = (v) => hall() + F('M112,70 L124,108 L100,108 Z', '#F07C2C', 1.8) + L('M106,90 L118,90', '#FFFFFF', 3.4) + kid(v, 52, { s: 1.2, y: 112, turn: 1, lean: 8, mood: 'open', la: OUT_L, ra: OUT_R, ll: [-7, 9, -13, 16], rl: [8, 9, 9, 20] }) + line('M80,116 Q132,124 138,92 Q138,66 112,60 M112,60 l10,-3 M112,60 l5,9');
S.fip_yhdella = (v) => hall() + kid(v, 80, { s: 1.35, y: 112, la: OUT_L, ra: OUT_R, ll: [-1, 12, -1, 23], rl: [8, 5, 0, 10] }) + E(80, 114, 16, 3, '#D9CFB8', 0);
/* 3: the traffic course, on foot, with a scooter and in a wheelchair */
const road = () => R(0, 0, 160, 120, '#E4F0E2', 0, 0) + R(0, 84, 160, 36, '#8C949C', 0, 0);
const helmet = (c) => ({ r, hy }) => F(`M${f1(-r * 1.06)},${f1(hy - r * 0.22)} Q${f1(-r)},${f1(hy - r * 1.34)} 0,${f1(hy - r * 1.36)} Q${f1(r)},${f1(hy - r * 1.34)} ${f1(r * 1.06)},${f1(hy - r * 0.22)} Q0,${f1(hy - r * 0.6)} ${f1(-r * 1.06)},${f1(hy - r * 0.22)} Z`, c, 1.8) + L(`M${f1(-r * 0.4)},${f1(hy - r * 1.24)} L${f1(-r * 0.3)},${f1(hy - r * 0.6)} M${f1(r * 0.4)},${f1(hy - r * 1.24)} L${f1(r * 0.3)},${f1(hy - r * 0.6)}`, '#FFFFFF', 1.8) + L(`M${f1(-r * 0.92)},${f1(hy + r * 0.1)} Q0,${f1(hy + r * 1.3)} ${f1(r * 0.92)},${f1(hy + r * 0.1)}`, OUT, 1.4);
const HELM = [RED, BLUE, GREEN, PURPLE, '#EF8433'];
/** a child on a scooter that goes to the right: both feet on the board, the hands on the bar */
const potku = (v, x, y, s = 1, o = {}) => G(x, y, s, L('M-20,-4 L16,-4 L24,-44', OUT, 6) + L('M-20,-4 L16,-4 L24,-44', '#4A7BD0', 3.4) + E(-21, 0, 5, 5, '#3A3530', 1.4) + E(20, 0, 5, 5, '#3A3530', 1.4) + kid(v, 0, { y: -6, s: 1, turn: 1, toR: [24, -43], toL: [21, -41], over: helmet(HELM[((v % 5) + 5) % 5]), ...o }) + L('M18,-45 L30,-43', OUT, 4.4));
const post = (x, c, inner) => L(`M${x},106 L${x},50`, OUT, 5) + L(`M${x},106 L${x},50`, GREY, 2.8) + R(x - 14, 22, 28, 28, c, 3, 2) + inner;
S.fip_seis = (v) => road() + L('M118,112 L118,44', OUT, 6) + L('M118,112 L118,44', GREY, 3.2) + R(105, 14, 26, 46, '#3A3530', 5, 2) + E(118, 26, 8, 8, '#E2412F', 1.6) + E(118, 47, 8, 8, '#55605A', 1.6) + R(90, 84, 7, 36, '#FFFFFF', 0, 0) + potku(v, 54, 110, 1.12);
S.fip_kartiot = (v) => road() + [[24, 98], [136, 104]].map(([x, y]) => F(`M${x},${y - 30} L${x + 10},${y} L${x - 10},${y} Z`, '#F07C2C', 1.8) + L(`M${x - 5},${y - 12} L${x + 5},${y - 12}`, '#FFFFFF', 3.4)).join('') + line('M6,112 Q34,122 52,100 M110,100 Q128,122 154,112', '#FFFFFF', 3) + chair(v, 82, 108, { s: 1.2, la: [-7, 8, -11, 17], ra: [7, 8, 11, 17], over: helmet(HELM[(v + 2) % 5]) });
S.fip_suojatie = (v) => R(0, 0, 160, 120, '#E4F0E2', 0, 0) + R(0, 78, 160, 42, '#8C949C', 0, 0) + [6, 38, 70, 102, 134].map((x) => R(x, 80, 18, 38, '#FFFFFF', 0, 0)).join('') + G(66, 110, 1.02, A.hands(v)) + R(124, 16, 30, 30, BLUE, 3, 2) + F('M139,20 L150,42 L128,42 Z', '#FFFFFF', 0) + L('M139,27 l-2,7 l-3,6 M137,34 l4,6 M133,31 l10,2', OUT, 1.8) + L('M139,46 L139,80', OUT, 4);
S.fip_silta = (v) => R(0, 0, 160, 120, '#E4F0E2', 0, 0) + F('M4,112 L44,86 L116,86 L156,112 Z', '#D9B27C', 2.2) + L('M22,100 L138,100', '#A9783F', 2) + potku(v, 78, 84, 1.02) + line('M126,62 l16,0 M142,62 l-7,-5 M142,62 l-7,5');
S.fip_tunneli = (v) => road() + F('M56,112 L56,62 Q56,30 100,30 L136,30 Q156,32 156,62 L156,112 Z', '#8E6CC5', 2) + E(66, 76, 24, 38, '#4F3A78', 2) + crawl(v, 54, 114, -1, 1.02);
S.fip_parkki = (v) => road() + L('M20,86 L20,118 M74,86 L74,118 M128,86 L128,118', '#FFFFFF', 4) + potku(v, 46, 112, 0.98) + R(110, 12, 34, 34, BLUE, 3, 2) + F('M121,38 L121,18 L130,18 Q138,18 138,25 Q138,32 130,32 L126,32 L126,38 Z M126,22 L126,28 L130,28 Q133,28 133,25 Q133,22 130,22 Z', '#FFFFFF', 0) + L('M127,46 L127,84', OUT, 4);
/* 5: like the animals */
const tag = (inner) => E(134, 28, 23, 23, '#FFFFFF', 2) + inner;
const HARE = () => G(134, 32, 0.9, E(-5, -14, 3.6, 10, '#C9A98A', 1.4) + E(5, -14, 3.6, 10, '#C9A98A', 1.4) + E(0, 1, 11, 10, '#C9A98A', 1.6) + E(-4, -1, 1.6, 1.8, OUT, 0) + E(4, -1, 1.6, 1.8, OUT, 0) + E(0, 4, 2, 1.5, '#D98A8A', 0.8));
const BEAR = () => G(134, 30, 0.95, E(-10, -9, 5, 5, '#8B5E3C', 1.5) + E(10, -9, 5, 5, '#8B5E3C', 1.5) + E(0, 1, 13, 12, '#8B5E3C', 1.6) + E(0, 5, 6, 4.6, '#D9B99A', 1) + E(-5, -2, 1.7, 1.9, OUT, 0) + E(5, -2, 1.7, 1.9, OUT, 0) + E(0, 3.6, 2.2, 1.6, OUT, 0));
const CRANE = () => G(134, 30, 0.95, L('M-2,16 L-4,4 M3,16 L2,4', OUT, 1.8) + E(0, 0, 11, 6, '#AEB7BF', 1.6) + L('M-9,-2 Q-13,-10 -9,-16', OUT, 5) + L('M-9,-2 Q-13,-10 -9,-16', '#FFFFFF', 2.8) + E(-8, -17, 3, 2.8, '#3A3530', 0.8) + L('M-10,-17 L-18,-15', '#6B5B3E', 2.2) + E(-7, -19.4, 1.8, 1.2, RED, 0));
const FROG = () => G(134, 30, 0.95, E(0, 2, 13, 9, '#7DB95C', 1.6) + E(-6, -7, 4.4, 4.4, '#7DB95C', 1.5) + E(6, -7, 4.4, 4.4, '#7DB95C', 1.5) + E(-6, -7, 2, 2, OUT, 0) + E(6, -7, 2, 2, OUT, 0) + L('M-7,4 Q0,9 7,4', OUT, 1.8));
const FOX = () => G(134, 30, 0.95, F('M-12,-14 L-4,-8 L-13,-2 Z M12,-14 L4,-8 L13,-2 Z', '#E07B34', 1.6) + F('M-12,-5 Q0,-13 12,-5 Q9,6 0,13 Q-9,6 -12,-5 Z', '#E07B34', 1.6) + F('M-9,2 Q-4,3 0,12 Q4,3 9,2 Q6,8 0,13 Q-6,8 -9,2 Z', '#FFFFFF', 0) + E(-5, -2, 1.6, 1.8, OUT, 0) + E(5, -2, 1.6, 1.8, OUT, 0) + E(0, 11, 2, 1.6, OUT, 0));
const FLY = () => G(134, 30, 0.95, F('M0,-2 Q6,-16 15,-12 Q18,0 6,2 Q16,6 11,14 Q4,14 0,4 Q-4,14 -11,14 Q-16,6 -6,2 Q-18,0 -15,-12 Q-6,-16 0,-2 Z', '#F2C230', 1.6) + L('M0,-6 L0,10', OUT, 3) + L('M0,-6 l-4,-7 M0,-6 l4,-7', OUT, 1.4));
S.fip_jänis = (v) => hall() + kid(v, 62, { s: 1.2, y: 94, mood: 'open', la: [-6, 4, -5, -8], ra: [6, 4, 5, -8], ll: [-6, 8, -4, 17], rl: [6, 8, 4, 17] }) + line('M22,112 Q38,84 52,110 M74,110 Q90,84 106,112 M106,112 l-10,-3 M106,112 l1,-11') + tag(HARE());
S.fip_karhu = (v) => hall() + crawl(v, 50, 112, 1, 1.3) + tag(BEAR());
S.fip_kurki = (v) => hall() + kid(v, 62, { s: 1.3, y: 112, la: OUT_L, ra: OUT_R, ll: [-1, 12, -1, 23], rl: [8, 5, 0, 10] }) + tag(CRANE());
S.fip_sammakko = (v) => hall() + squat(v, 62, 98, { s: 1.35, la: [-4, 10, -5, 20], ra: [4, 10, 5, 20], mood: 'open' }) + line('M96,104 Q112,72 134,102 M134,102 l-11,-2 M134,102 l0,-11') + tag(FROG());
S.fip_kettu = (v) => hall() + kid(v, 62, { s: 1.25, y: 112, turn: 1, mood: 'calm', lean: 8, la: [-6, 6, 2, 4], ra: [8, 5, 14, 0], ll: [-6, 10, -10, 20], rl: [7, 8, 10, 20] }) + [[22, 115], [40, 117], [96, 116], [114, 118]].map(([x, y]) => E(x, y, 6, 2.6, '#B9B2A0', 0)).join('') + tag(FOX());
S.fip_perhonen = (v) => hall() + kid(v, 62, { s: 1.3, y: 112, mood: 'open', la: [-10, -6, -18, 2], ra: [10, -6, 18, 2], ll: [-1, 12, -3, 22], rl: [5, 10, 6, 20] }) + line('M22,66 q-7,8 0,16 M102,66 q7,8 0,16') + tag(FLY());

/* ---------------------------------------------------------------- games in pictures */
/* the ring game: everybody goes round, one goes into the middle, shows a movement, everybody does the same */
const ringOf = (v, pose, mid) => room('#F6EDF6') + [[46, 84, 1], [80, 80, 2], [114, 84, 3]].map(([x, y, q]) => kid(v + q, x, { y, s: 0.8, mood: 'open', ...pose })).join('') + (mid || '') + [[22, 104, 4], [138, 104, 5]].map(([x, y, q]) => kid(v + q, x, { y, s: 0.9, mood: 'open', ...pose })).join('');
const HOLD = { la: [-8, 5, -16, 7], ra: [8, 5, 16, 7] }, REST = { la: [-2, 9, -4, 18], ra: [2, 9, 4, 18] }, TOP = { la: UP_L, ra: UP_R };
S.fip_piiri1 = (v) => S.ringdans(v);
S.fip_piiri2 = (v) => ringOf(v, HOLD, kid(v + 6, 80, { y: 116, s: 1.12, ...REST })) + line('M118,114 Q108,120 98,112 M98,112 l3,8 M98,112 l9,-1');
S.fip_piiri3 = (v) => ringOf(v, REST, kid(v + 6, 80, { y: 116, s: 1.12, mood: 'open', ...TOP })) + line('M58,72 l-6,-6 M102,72 l6,-6');
S.fip_piiri4 = (v) => ringOf(v, TOP, kid(v + 6, 80, { y: 116, s: 1.12, mood: 'open', ...TOP }));
/* a seed grows */
const soilFloor = () => R(0, 0, 160, 120, '#EAF4FA', 0, 0) + R(0, 98, 160, 22, '#D9C09A', 0, 0);
const sprig = (n) => G(134, 96, 1, F('M-12,0 L12,0 L9,18 L-9,18 Z', '#D9774A', 2) + (n > 0 ? L(`M0,0 L0,${-10 * n}`, '#3C7D3A', 3.4) + E(-6, -10 * n + 3, 7, 3.6, GREEN, 1.4) + E(6, -10 * n + 3, 7, 3.6, GREEN, 1.4) : E(0, 6, 4, 3, '#F0D9A8', 1.4)) + (n > 3 ? [0, 72, 144, 216, 288].map((a) => rot(0, -10 * n - 6, a, E(0, -7, 4.6, 6.4, '#E98AB0', 1.4))).join('') + E(0, -10 * n - 6, 4.4, 4.4, GOLD, 1.4) : ''));
S.fip_siemen1 = (v) => soilFloor() + E(66, 106, 36, 7, '#C7A877', 0) + sit(v, 66, 98, { s: 1.2, eyes: 'closed', lean: 10, mood: 'calm', la: [-4, 8, 4, 12], ra: [4, 8, -4, 12] }) + A.TX(100, 50, 'z', 13, '#5D7FA8') + A.TX(110, 38, 'z', 17, '#5D7FA8') + sprig(0);
S.fip_siemen2 = (v) => soilFloor() + squat(v, 66, 98, { s: 1.25, la: [-6, 3, -4, -8], ra: [6, 3, 4, -8] }) + line('M34,70 L34,52 M34,52 l-6,8 M34,52 l6,8') + sprig(1.4);
S.fip_siemen3 = (v) => soilFloor() + kid(v, 66, { s: 1.3, y: 112, la: [-8, 1, -13, -8], ra: [8, 1, 13, -8] }) + line('M24,80 L24,48 M24,48 l-6,8 M24,48 l6,8') + sprig(2.8);
S.fip_siemen4 = (v) => soilFloor() + kid(v, 66, { s: 1.4, y: 113, mood: 'open', la: [-9, -8, -16, -18], ra: [9, -8, 16, -18] }) + line('M36,26 l-7,-7 M96,26 l7,-7 M66,14 l0,-9') + sprig(4.2);
/* the weather on the hands and feet */
S.fip_sade1 = (v) => room('#E8EEF6') + sit(v, 80, 102, { s: 1.35, la: [-6, 8, -9, 17], ra: [6, 8, 9, 17], mood: 'calm' }) + [[36, 26], [80, 14], [124, 26]].map(([x, y]) => F(`M${x},${y - 7} q6,7 0,12 q-6,-5 0,-12 Z`, '#7EC8E3', 1.4)).join('');
S.fip_sade2 = (v) => room('#DDE6F0') + kid(v, 80, { s: 1.35, y: 114, mood: 'open', la: [-5, 10, 6, 8], ra: [5, 10, -5, 8] }) + [[20, 20], [34, 44], [18, 70], [44, 18], [116, 18], [140, 26], [126, 46], [142, 70]].map(([x, y]) => L(`M${x},${y} l-5,14`, '#5BA7D0', 3.4)).join('');
S.fip_sade3 = (v) => room('#C9D3E2') + kid(v, 80, { s: 1.35, y: 110, mood: 'open', la: [-8, 3, -12, -6], ra: [8, 3, 12, -6], rl: [9, 4, 9, 14] }) + [[28, 18], [134, 20]].map(([x, y]) => F(`M${x},${y} l-10,22 l8,0 l-6,20 l18,-26 l-9,0 l7,-16 Z`, GOLD, 1.8)).join('') + line('M58,115 l-9,3 M106,92 l9,-5');
S.fip_sade4 = (v) => room('#FFF6DC') + E(80, 40, 34, 34, '#FBE08A', 0) + kid(v, 80, { s: 1.3, y: 114, mood: 'open', la: [-9, -6, -5, -19], ra: [9, -6, 5, -19] }) + [[30, 40, -1], [130, 40, 1]].map(([x, y, d]) => line(`M${x},${y} l${d * 14},-6 M${x},${y + 16} l${d * 14},4 M${x + d * 2},${y - 18} l${d * 10},-12`, '#E8A21C')).join('');
/* the train */
const juna = (v, xs, o = {}) => xs.map((x, i) => kid(v + i, x, { y: 112, s: 1.08, turn: 1, mood: 'open', la: [6, 5, 14, 2], ra: [8, 4, 17, 0], ...(i === xs.length - 1 ? { la: [-5, 6, 3, 10], ra: [7, 6, 12, 10] } : {}), ...o })).join('');
S.fip_juna1 = (v) => room('#EAF0F4') + R(0, 14, 160, 8, WOOD, 0, 1.4) + E(130, 42, 15, 15, '#FFFFFF', 2.4) + L('M130,42 L130,33 M130,42 L137,46', OUT, 2.6) + juna(v, [28, 58, 88], { ll: [-1, 12, -2, 22], rl: [1, 12, 2, 22] });
S.fip_juna2 = (v) => room('#EAF0F4') + juna(v, [30, 66, 102], { ll: [-6, 9, -10, 18], rl: [7, 9, 8, 21] }) + line('M126,92 L150,92 M150,92 l-8,-6 M150,92 l-8,6') + [[118, 30, 6], [104, 22, 8], [86, 16, 10]].map(([x, y, r]) => E(x, y, r, r * 0.8, '#FFFFFF', 1.6)).join('');
S.fip_juna3 = (v) => room('#EAF0F4') + kid(v, 16, { y: 112, s: 1.02, turn: 1, mood: 'open', la: [6, 5, 14, 2], ra: [8, 4, 17, 0], ll: [-6, 9, -10, 18], rl: [7, 9, 8, 21] }) + kid(v + 1, 104, { y: 112, s: 0.92, turn: 1, mood: 'open', la: [-5, 6, 3, 10], ra: [7, 6, 12, 10], ll: [-6, 9, -10, 18], rl: [7, 9, 8, 21] }) + kid(v + 5, 62, { y: 115, s: 1.28, mood: 'open', toL: [100, 22], toR: [103, 26] }) + kid(v + 2, 142, { y: 115, s: 1.28, mood: 'open', toL: [101, 26], toR: [104, 22] });
S.fip_juna4 = (v) => room('#EAF0F4') + [28, 80, 132].map((x, i) => sit(v + i, x, 102, { s: 1.2, mood: 'open', ...(i === 1 ? { ra: [6, -8, 12, -14] } : {}) })).join('');

/* ---------------------------------------------------------------- signs to move by: one big figure on plain ground */
const card = (c, inner) => R(0, 0, 160, 120, c, 0, 0) + inner;
S.fip_m_askel = () => card('#E3F1FA', rot(80, 64, 10, '<g data-fip-jalki="1">' + F('M-4,46 Q-20,44 -17,24 Q-13,6 -21,-10 Q-24,-26 -6,-28 Q16,-29 20,-12 Q22,4 14,18 Q18,44 -4,46 Z', BLUE, 2.6) + [[-18, -38, 7.6, 9], [-5, -43, 5.4, 6.8], [6, -41, 4.8, 6], [15, -35, 4.4, 5.4], [22, -26, 4, 4.8]].map(([x, y, rx, ry]) => E(x, y, rx, ry, BLUE, 2.4)).join('') + '</g>'));
S.fip_m_hyppy = (v) => card('#FDEBD9', kid(v, 80, { s: 1.35, y: 98, mood: 'open', la: UP_L, ra: UP_R, ll: [-6, 8, -4, 17], rl: [6, 8, 4, 17] }) + L('M50,112 L110,112', GREY, 4) + line('M44,96 L44,74 M44,74 l-7,9 M44,74 l7,9 M116,96 L116,74 M116,74 l-7,9 M116,74 l7,9'));
S.fip_m_kaanny = () => card('#EDE6F7', L('M52,84 A34,34 0 1 1 112,78', OUT, 17) + L('M52,84 A34,34 0 1 1 112,78', PURPLE, 11) + F('M94,72 L130,72 L112,98 Z', PURPLE, 2.6));
S.fip_m_taputa = () => card('#FFF6DC', [[58, 14], [102, -14]].map(([x, a], i) => rot(x, 66, a, `<g${i ? ' transform="scale(-1 1)"' : ''}>` + R(-13, -6, 26, 36, '#F1C7A0', 9, 2.4) + [-10, -3.4, 3.2, 9.8].map((q, j) => R(q - 3.4, [-28, -34, -33, -25][j], 6.8, 30, '#F1C7A0', 3.4, 2)).join('') + R(-10.4, -10, 21, 12, '#F1C7A0', 0, 0) + rot(12, 10, 42, R(-4, -20, 8, 22, '#F1C7A0', 4, 2)) + '</g>')).join('') + line('M80,22 l0,-12 M64,26 l-7,-10 M96,26 l7,-10', '#E8A21C'));
S.fip_m_kyykky = (v) => card('#E6F4E3', squat(v, 80, 96, { s: 1.4 }) + line('M34,40 L34,66 M34,66 l-7,-9 M34,66 l7,-9 M126,40 L126,66 M126,66 l-7,-9 M126,66 l7,-9'));
S.fip_m_seis = () => card('#FBE3E1', rot(80, 66, 0, R(-22, -4, 44, 42, '#F1C7A0', 13, 2.8) + [-17, -5.8, 5.6, 17].map((q, j) => R(q - 5.4, [-38, -48, -46, -34][j], 10.8, 46, '#F1C7A0', 5.4, 2.6)).join('') + R(-17.6, -10, 35, 20, '#F1C7A0', 0, 0) + rot(21, 16, 44, R(-6, -30, 12, 34, '#F1C7A0', 6, 2.6)) + R(-10, 6, 28, 22, '#F1C7A0', 6, 0)));

module.exports = { kulkija, sock, lyhty, kranssi, helmet, potku, card };
