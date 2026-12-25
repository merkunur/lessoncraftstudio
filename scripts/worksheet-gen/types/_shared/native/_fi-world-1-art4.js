/**
 * _fi-world-1-art4.js: the drawings made in the correction round of batch fi-world-1: smelling, the tasting plates, the police car
 * with the Finnish word, the litter tray, the name label, the cream bun, the shower without a child, laughing at another's food,
 * the hug that is not wanted, reflectors in the beam of a car, big outlines for drawing reflectors on. Added to _fi-world-1-art.js.
 */
'use strict';
const D = require('./_fi-world-1-art.js');
const { NO } = D;
const { rot, kid, A, B } = NO;
const { R, E, L, F, G, TX, f1, person, room, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE } = NO.C;
const { OWN, SC } = D.mine;
const SKIN = '#EDBB92', FIB = '#24509A';

/* ---------------------------------------------------------------- the senses */
const purkki = (inside) => R(28, 26, 44, 62, '#EAF5FB', 6, 2.2) + inside + R(26, 14, 48, 14, TEAL, 3, 2) + [36, 46, 56, 66].map((x) => E(x, 20, 1.8, 1.8, OUT, 0)).join('');
Object.assign(OWN, {
  /** a face from the side: the nose takes in a scent */
  haistaa: () => F('M98,98 L98,20 Q88,4 66,6 Q44,8 42,28 L42,38 L24,58 Q22,64 30,65 L40,65 Q38,70 42,73 L39,77 Q42,79 42,83 Q42,92 54,92 L66,90 L66,98 Z', SKIN, 2.6) + F('M98,30 L98,20 Q88,2 64,4 Q44,7 42,26 Q58,26 64,20 Q66,36 78,40 Q80,60 98,66 Z', '#6B4630', 2.2) + L('M48,38 Q54,34 60,38', OUT, 2.6) + E(33, 61, 3.4, 2, '#A8683A', 0) + L('M42,73 L51,73', '#A8543F', 2.4) + ['M4,46 Q12,40 10,52 Q10,60 24,61', 'M2,62 Q9,56 12,64 Q15,70 25,65', 'M4,80 Q14,82 14,74 Q17,69 27,68'].map((d) => L(d, '#8E6CC5', 3)).join(''),
  purkki_kahvi: () => purkki(F('M32,50 L68,50 L68,82 Q50,86 32,82 Z', '#5B3520', 1.4) + [[38, 56], [48, 54], [59, 57], [43, 64], [54, 65], [64, 67], [37, 73], [49, 74], [60, 77]].map(([x, y], i) => rot(x, y, i * 37, E(0, 0, 4.6, 3.2, '#7A4A2B', 1.2) + L('M-3.6,0 Q0,1.6 3.6,0', '#3A2114', 1.1))).join('')),
  purkki_neulaset: () => purkki(L('M50,84 L50,34', '#8A5A34', 3.4) + Array.from({ length: 9 }, (_, i) => L(`M50,${78 - i * 5} l-14,-9 M50,${78 - i * 5} l14,-9`, i % 2 ? '#4E9A58' : DG, 2.6)).join('')),
  purkki_kukat: () => purkki([[40, 74, '#F29BB6'], [58, 76, '#F4D35E'], [48, 60, '#C9A8E0'], [61, 58, '#F29BB6'], [38, 52, '#F4D35E'], [52, 44, '#F7B9CC']].map(([x, y, c]) => [0, 1, 2, 3, 4].map((i) => rot(x, y, i * 72, E(0, -5, 3.6, 5, c, 1.2))).join('') + E(x, y, 2.6, 2.6, GOLD, 1)).join('')),
  porkkanapalat: () => E(50, 60, 44, 22, '#FFFFFF', 2.4) + E(50, 58, 33, 15, '#EEF1F4', 1.4) + [[32, 58], [46, 50], [62, 54], [52, 64], [70, 62], [38, 67]].map(([x, y]) => E(x, y, 8, 6.4, '#F0873A', 2) + E(x, y, 3.4, 2.6, '#F7B06A', 1)).join(''),
  juustopalat: () => E(50, 60, 44, 22, '#FFFFFF', 2.4) + E(50, 58, 33, 15, '#EEF1F4', 1.4) + [[26, 50], [44, 44], [60, 50], [38, 58], [55, 60]].map(([x, y]) => F(`M${x},${y} l6,-5 l12,0 l-6,5 Z`, '#FBE79A', 1.8) + R(x, y, 12, 9, '#F4CE4E', 0, 1.8) + F(`M${x + 12},${y} l6,-5 l0,9 l-6,5 Z`, '#DDB437', 1.8)).join(''),
  triangeli: () => L('M50,4 L50,22', OUT, 2) + L('M50,22 L84,82 L22,82', OUT, 9) + L('M50,22 L84,82 L22,82', '#C9D1D8', 5) + L('M50,22 L22,72', OUT, 9) + L('M50,22 L22,72', '#C9D1D8', 5) + L('M60,58 L94,34', OUT, 5) + L('M60,58 L94,34', '#E3B04B', 2.6) + L('M8,50 q-5,-8 0,-16 M92,66 q6,8 1,17', CORAL, 2.6),

/* ---------------------------------------------------------------- things */
  poliisiauto: () => F('M4,70 L4,50 Q6,44 20,42 L33,24 L67,24 L80,42 Q96,44 96,52 L96,70 Z', '#FFFFFF', 2.2) + F('M27,41 L37,28 L49,28 L49,41 Z M53,41 L53,28 L64,28 L73,41 Z', '#CDE9F8', 1.4) + F('M4,60 L96,60 L96,66 L4,66 Z', '#E8E23A', 0) + R(4, 47, 92, 13, '#1F3F7A', 0, 0) + L('M21,58 L21,49.6 L24.6,49.6 Q27.4,51.6 24.6,53.8 L21,53.8 M31,49.6 L36.4,49.6 L36.4,57.6 L31,57.6 Z M41,49.6 L41,57.6 L45.4,57.6 M50,49.2 L50,58 M55.6,49.2 L55.6,58 M66.4,49.8 L61,49.8 L61,53.6 L66,53.6 L66,57.6 L60.6,57.6 M71.6,49.2 L71.6,58', '#FFFFFF', 1.7) + E(24, 72, 10, 10, '#3F4A56', 2) + E(76, 72, 10, 10, '#3F4A56', 2) + E(24, 72, 4, 4, GREY, 1) + E(76, 72, 4, 4, GREY, 1) + R(41, 17, 18, 7, BLUE, 2, 1.6),
  /** the cat's litter tray: sand is seen in it, a slotted scoop stands in the sand */
  kissanhiekka: () => F('M6,44 L94,44 L86,86 L14,86 Z', '#4E93B8', 2.6) + F('M10,40 L90,40 L94,48 L6,48 Z', '#7DB6D3', 2.2) + F('M14,46 L86,46 Q70,38 54,41 Q34,36 14,46 Z', '#D9C6A0', 2) + [[26, 43], [36, 41], [46, 43.6], [56, 43], [66, 42.6], [76, 44], [31, 45], [61, 45]].map(([x, y]) => E(x, y, 1.6, 1.2, '#9E8758', 0)).join('') + rot(66, 26, 24, R(-3.4, -24, 6.8, 26, CORAL, 3, 2) + F('M-11,2 L11,2 L9,20 L-9,20 Z', CORAL, 2.2) + L('M-5,6 L-4,16 M0,6 L0,16 M5,6 L4,16', '#FFFFFF', 2)) + F('M22,72 q3,-8 8,-2 q5,-6 8,2 q-1,8 -8,8 q-7,0 -8,-8 Z', '#FFFFFF', 1.6),
  /** a mitten with a name label sewn into its cuff */
  nimilappu: () => F('M20,66 L20,36 Q20,8 42,8 Q60,8 62,32 Q78,20 84,34 Q86,46 64,60 L64,66 Z', RED, 2.4) + R(15, 64, 54, 27, '#F4E3C6', 5, 2.4) + R(20, 69, 44, 17, '#FFFFFF', 1, 1.8) + TX(42, 82.4, 'EINO', 14, FIB) + L('M20,72 l3,0 M20,82 l3,0 M61,72 l3,0 M61,82 l3,0', RED, 1.6),
  /** the Shrovetide bun: cut open, a thick layer of cream, icing sugar on the lid */
  laskiaispulla: () => E(50, 86, 44, 8, '#EEF1F4', 2) + F('M14,64 Q12,84 50,84 Q88,84 86,64 Z', '#D59A55', 2.4) + F('M10,58 Q6,68 18,70 Q26,76 36,70 Q46,77 56,70 Q66,76 76,70 Q92,70 90,58 Q88,44 74,46 L26,46 Q12,44 10,58 Z', '#FFFFFF', 2.4) + L('M24,58 q8,5 16,0 M52,60 q8,5 16,0', '#D9D3C4', 2.2) + F('M18,46 Q20,14 50,12 Q80,14 82,46 Q50,54 18,46 Z', '#C98440', 2.4) + F('M27,30 Q32,16 50,15 Q68,16 73,30 Q66,27 62,32 Q56,27 50,33 Q44,27 38,32 Q33,27 27,30 Z', '#FFFFFF', 0) + [[30, 38], [44, 40], [58, 39], [70, 38], [37, 43], [64, 44]].map(([x, y]) => E(x, y, 1.6, 1.3, '#FFFFFF', 0)).join(''),
  /** a reflector that hides in a pocket */
  taskuheijastin: () => R(6, 6, 88, 88, '#3E5C8A', 6, 2.4) + E(54, 36, 15, 15, '#FFFFFF', 2.2) + L('M54,28 L56,34 L62,34 L57,38 L59,44 L54,40 L49,44 L51,38 L46,34 L52,34 Z', '#AEB9C2', 1.6) + F('M20,38 L80,38 L80,70 Q66,84 50,86 Q34,84 20,70 Z', '#5577AA', 2.6) + L('M25,45 L75,45 M25,45 L25,68 Q38,79 50,80 Q62,79 75,68 L75,45', '#DCE6F2', 1.6, ' stroke-dasharray="4 3"'),
  kaksimukia: () => [[8, 24], [56, 24]].map(([x, y]) => F(`M${x},${y} L${x + 36},${y} L${x + 30},${y + 40} L${x + 6},${y + 40} Z`, '#F4E3C6', 2.4) + `<ellipse cx="${x + 18}" cy="${y}" rx="18" ry="5" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.2"/>` + L(`M${x + 3},${y + 16} L${x + 33},${y + 16}`, CORAL, 4)).join('') + L('M12,84 q8,-14 18,0 t18,0 t18,0 t18,0 q6,-8 8,2', '#8A5A34', 4),
});


/* ---------------------------------------------------------------- sowing and planting: the soil is cut open, as in the radish pictures */
const MU = '#8B6340', TU = '#5E3F28', maa = (y = 46) => R(5, y, 90, 94 - y, MU, 4, 2.4), ruukku = (y = 40) => F(`M26,${y + 10} L74,${y + 10} L68,94 L32,94 Z`, '#CB7040', 2.4) + R(20, y, 60, 13, '#DB8450', 3, 2.4);
const lehti = (x, y, a, s = 1, c = '#4E9A58') => rot(x, y, a, F(`M0,0 C${-6 * s},${-7 * s} ${-5 * s},${-16 * s} 0,${-20 * s} C${5 * s},${-16 * s} ${6 * s},${-7 * s} 0,0 Z`, c, 1.8));
const taimi = (x, y, h = 26) => L(`M${x},${y} L${x},${y - h}`, DG, 3.4) + lehti(x, y - h * 0.45, -62) + lehti(x, y - h * 0.45, 62) + lehti(x, y - h + 2, -24) + lehti(x, y - h + 2, 24);
const herne = (x, y) => E(x, y, 6.4, 6.4, '#9CC76B', 2), juuri = (x, y) => L(`M${x},${y} q-3,8 1,20 M${x},${y + 8} q6,3 9,9 M${x},${y + 8} q-6,3 -9,8`, '#F1E4CB', 2.4), nuoli = (x, y, h = 16) => L(`M${x},${y} L${x},${y + h} M${x - 6},${y + h - 7} L${x},${y + h} L${x + 6},${y + h - 7}`, CORAL, 4);
const kannu = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + F('M-14,-14 L14,-14 L14,16 L-14,16 Z', TEAL, 2.4) + L('M-14,-9 Q-27,-8 -25,4 Q-23,12 -14,11', OUT, 6.4) + L('M-14,-9 Q-27,-8 -25,4 Q-23,12 -14,11', TEAL, 2.6) + F('M14,4 L31,-13 L35,-9 L14,12 Z', TEAL, 2.2) + F('M28,-19 L41,-8 L38,-4 L25,-15 Z', TEAL, 2.2) + '</g>';
const varsi = (h, kukka, palko) => L(`M50,50 C44,${50 - h * 0.35} 57,${50 - h * 0.65} 50,${50 - h}`, DG, 3.2) + [[0.2, -58], [0.34, 60], [0.55, -60], [0.72, 58], [0.98, -26], [0.98, 26]].map(([k, a]) => lehti(50 + (k < 0.5 ? -1 : 1), 50 - h * k, a, 0.72)).join('') + (kukka ? [[36, 26], [64, 20], [40, 10]].map(([x, y]) => E(x - 4, y, 5, 5.6, '#FFFFFF', 1.8) + E(x + 4, y, 5, 5.6, '#FFFFFF', 1.8) + E(x, y + 3, 3.4, 3.6, '#F7D9E6', 1.4)).join('') : '') + (palko ? [[33, 30, 18], [67, 24, -18], [38, 12, 24]].map(([x, y, a]) => rot(x, y, a, F('M0,-3 Q8,10 0,22 Q-8,10 0,-3 Z', '#7DB85A', 2) + E(0, 5, 2, 2, '#A9D47F', 0) + E(0, 10, 2.2, 2.2, '#A9D47F', 0) + E(0, 15, 2, 2, '#A9D47F', 0))).join('') : '');
Object.assign(OWN, {
  istutus: () => maa() + F('M28,46 L72,46 L66,76 L34,76 Z', TU, 2.2) + R(40, 48, 20, 22, '#7A5233', 3, 2) + L('M44,54 q3,5 0,11 M50,53 q-3,6 0,13 M56,54 q-3,5 0,11', '#F1E4CB', 1.6) + taimi(50, 49, 27),
  painallus: () => maa(54) + F('M24,54 Q50,42 76,54 Z', '#9B6F48', 2.2) + taimi(50, 49, 27) + nuoli(18, 24) + nuoli(82, 24),
  hernemaa: () => maa() + F('M30,46 L70,46 Q66,68 50,68 Q34,68 30,46 Z', TU, 2.2) + herne(50, 60) + nuoli(50, 12, 26),
  herneitaa: () => maa(30) + juuri(50, 66) + L('M50,60 Q50,50 56,46 Q61,43 58,39', '#C9DFA0', 4) + herne(50, 62),
  hernetaimi: () => maa(56) + juuri(50, 72) + L('M50,68 L50,54', '#C9DFA0', 3.6) + herne(50, 70) + taimi(50, 57, 30),
  hernekukka: () => maa(62) + juuri(50, 66) + `<g transform="translate(0,12)">${varsi(44, true, false)}</g>`,
  hernepalko: () => maa(62) + juuri(50, 66) + `<g transform="translate(0,12)">${varsi(44, false, true)}</g>`,
  taimirivi: () => maa(56) + [24, 50, 76].map((x) => L(`M${x},58 q-1,8 0,14`, '#F1E4CB', 2) + L(`M${x},57 L${x},44`, '#7DB85A', 3) + lehti(x, 45, -52, 0.6, '#6DB35A') + lehti(x, 45, 52, 0.6, '#6DB35A')).join(''),
  kannuhana: () => L('M50,4 L50,14', OUT, 5) + R(38, 2, 24, 6, GREY, 3, 2) + F('M44,12 L68,12 Q78,12 78,24 L78,32 L68,32 L68,24 Q68,22 64,22 L44,22 Z', GREY, 2.2) + [38, 44, 50].map((y) => E(73, y, 1.8, 3, WATER, 1)).join('') + `<g transform="translate(26,14)">${kannu(44, 62, 1)}</g>`,
  kannuhylly: () => R(6, 74, 88, 9, WOOD, 2, 2.4) + L('M18,83 L18,95 M82,83 L82,95', DW, 5) + kannu(42, 55, 1.15),
  multaruukku: () => ruukku(46) + F('M28,46 Q50,30 72,46 Z', TU, 2.2) + rot(66, 20, 40, R(-3.5, -20, 7, 18, WOOD, 3, 2) + F('M-9,-2 L9,-2 L7,14 Q0,20 -7,14 Z', '#AEB9C2', 2.2)) + [[50, 26], [44, 32], [54, 34]].map(([x, y]) => E(x, y, 2.6, 2.2, TU, 1)).join(''),
  siemenruukku: () => ruukku(46) + F('M28,46 Q50,40 72,46 Z', TU, 2.2) + rot(62, 14, 28, F('M-13,-12 L13,-12 L13,10 L-13,10 Z', '#F4E3C6', 2.2) + R(-13, -12, 26, 7, GREEN, 0, 2) + E(0, 2, 4, 4, CORAL, 1.4)) + [[46, 28], [52, 34], [42, 36], [48, 42]].map(([x, y]) => E(x, y, 2.6, 2, '#E9D9B2', 1.2)).join(''),
  taimiruukku: () => ruukku(50) + F('M28,50 Q50,44 72,50 Z', TU, 2.2) + F('M48.4,47 L48.8,27 L51.2,27 L51.6,47 Z', GREEN, 1.6) + F('M50,34 Q30,34 24,20 Q44,16 50,34 Z', GREEN, 2.2) + F('M50,26 Q70,26 76,11 Q56,8 50,26 Z', GREEN, 2.2),
});

/* ---------------------------------------------------------------- scenes, 160 x 120 */
const laukku = (x, y) => E(x, y, 13, 4.4, '#FFFFFF', 1.6);
Object.assign(SC, {
  /** the shower and the soap of the washing room; nobody is in the picture */
  suihku: () => R(0, 0, 160, 120, '#E3F0F4', 0, 0) + [24, 48, 72, 96].map((y) => L(`M0,${y} L160,${y}`, '#CFE1E8', 1.2)).join('') + [32, 64, 96, 128].map((x) => L(`M${x},0 L${x},108`, '#CFE1E8', 1.2)).join('') + R(0, 108, 160, 12, '#B9CDD6', 0, 0) + L('M112,108 L112,20 Q112,10 102,10 L70,10', OUT, 8) + L('M112,108 L112,20 Q112,10 102,10 L70,10', '#C9D1D8', 5) + F('M44,20 L84,20 L78,10 L50,10 Z', '#AEB9C2', 2.2) + [46, 55, 64, 73, 82].map((x, i) => L(`M${x},27 l-2,12 M${x - 3},${48 + (i % 2) * 5} l-2,12 M${x - 5},${72 + (i % 2) * 6} l-2,12`, '#5FAEDB', 3)).join('') + E(112, 62, 7, 7, '#AEB9C2', 2) + R(124, 66, 32, 5, '#AEB9C2', 1, 1.8) + R(129, 50, 17, 16, '#8FD0B4', 5, 2) + E(134, 46, 3.4, 3.4, '#FFFFFF', 1.2) + E(141, 43, 4.4, 4.4, '#FFFFFF', 1.2) + E(147, 48, 2.6, 2.6, '#FFFFFF', 1),
  /** one child points at the plate of another and laughs; the other is sad */
  nauraaruoalle: () => room('#F6F1E6', '#D9CDB8') + kid(0, 46, { s: 1.24, y: 122, mood: 'open', eyes: 'laugh', ra: [14, 6, 30, 10] }) + kid(2, 122, { s: 1.24, y: 122, mood: 'sad', tear: true }) + R(0, 92, 160, 8, '#D9A866', 1, 2) + R(0, 100, 160, 20, '#B9874A', 0, 1.8) + R(100, 84, 44, 9, '#C98F5A', 3, 1.8) + laukku(122, 84) + E(118, 82, 5, 3, GREEN, 1.4) + E(127, 82, 5, 3, '#F0D48A', 1.4) + R(16, 84, 36, 9, '#C98F5A', 3, 1.8) + laukku(34, 84) + TX(58, 20, 'HA HA', 17, CORAL),
  /** a child leans away and holds up a hand: this hug is not wanted */
  eihalausta: () => room('#EEF3EA', '#D6BC93') + R(112, 12, 30, 22, '#FFFFFF', 0, 2) + F('M114,32 L122,20 L129,28 L134,23 L140,32 Z', '#8CC96A', 0) + person({ age: 'adult', skin: 's2', hair: 'short', hairColor: 'brown', top: 'teal', bottomColor: 'navy', x: 108, y: 114, s: 1.04, lean: -8, la: [-14, 6, -29, 8], ra: [-6, 10, -22, 16] }).svg + `<g transform="rotate(-11 40 114)">${kid(4, 42, { s: 1.06, y: 114, mood: 'sad', ra: [11, -2, 17, -13], la: [-9, 9, -12, 17] })}</g>`,
  /** the child speaks into the cup; the string goes out of the picture */
  purkkipuhe: () => room('#EAF1F6') + kid(1, 56, { s: 1.24, y: 122, mood: 'open', ra: [14, 0, 22, -13] }) + rot(82, 56, 90, F('M-10,-9 L10,-9 L7,13 L-7,13 Z', '#F4E3C6', 2.2) + L('M-9,-2 L9,-2', CORAL, 3)) + L('M69,56 Q100,58 116,74 T160,84', '#8A5A34', 3) + F('M104,14 L146,14 Q152,14 152,20 L152,38 Q152,44 146,44 L116,44 L104,53 L107,44 Q98,44 98,38 L98,20 Q98,14 104,14 Z', '#FFFFFF', 2) + TX(125, 36, 'Hei!', 18),
});

/* ---------------------------------------------------------------- the reflectors of the lesson: seen because the light of a car meets them */
const yo = () => R(0, 0, 160, 120, '#27324F', 0, 0) + R(0, 96, 160, 24, '#3B4258', 0, 0) + L('M6,108 L28,108 M44,108 L66,108 M82,108 L104,108 M120,108 L142,108', '#8089A0', 2.4);
const keila = (y1, y2) => F(`M0,78 L112,${y1} L112,${y2} L0,86 Z`, '#F7E9A0', 0) + R(0, 72, 7, 20, '#4A5470', 2, 1.6) + E(6, 82, 5, 6, '#FFF8D8', 1.8);
const tumma = (x) => person({ age: 'child', skin: 's2', hair: 'short', hairColor: 'dark', top: '#2B3350', bottomColor: '#232A42', x, y: 108, s: 1.12 }).svg;
const loiste = (x, y, r = 10) => Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return L(`M${f1(x + Math.cos(a) * r)},${f1(y + Math.sin(a) * r)} L${f1(x + Math.cos(a) * (r + 6))},${f1(y + Math.sin(a) * (r + 6))}`, '#FFFFFF', 2.2); }).join('');
Object.assign(SC, {
  valo_heijastin: () => yo() + keila(54, 106) + tumma(112) + L('M100,80 L98,90', '#FFFFFF', 1.8) + E(97, 95, 6, 6, '#FFFFFF', 2) + loiste(97, 95, 8.6),
  valo_liivi: () => yo() + keila(40, 106) + tumma(112) + F('M101,62 L108,60 L112,66 L116,60 L123,62 L124,86 L100,86 Z', '#E8F04A', 2) + L('M101,72 L123.6,72 M100.6,80 L124,80', '#FFFFFF', 3.4) + loiste(112, 74, 17),
  valo_tumma: () => yo() + F('M0,78 L74,66 L74,98 L0,86 Z', '#8F9076', 0) + R(0, 72, 7, 20, '#4A5470', 2, 1.6) + E(6, 82, 5, 6, '#FFF8D8', 1.8) + `<g opacity="0.55">${tumma(112)}</g>`,
});

/* ---------------------------------------------------------------- outlines to draw reflectors on, 660 x 230 */
const kehys = (inner, note) => R(0, 0, 660, 230, '#FFFFFF', 0, 0) + `<rect x="2" y="2" width="656" height="226" rx="6" fill="#F4F6FA" stroke="#B9C2D2" stroke-width="2"/>` + inner + (note || []).map(([x, t]) => TX(x, 218, t, 18)).join('');
const Vk = '#FFFFFF';
D.reppujatakki = () => kehys(
  F('M120,34 Q150,20 180,34 L226,62 L250,150 L222,158 L204,104 L204,196 L96,196 L96,104 L78,158 L50,150 L74,62 Z', Vk, 3) + F('M120,34 Q150,56 180,34 Q176,10 150,10 Q124,10 120,34 Z', Vk, 3) + L('M150,46 L150,196', OUT, 2.6) + L('M108,150 L138,150 M162,150 L192,150', OUT, 2.4) +
  F('M430,60 Q430,22 500,22 Q570,22 570,60 L578,196 L422,196 Z', Vk, 3) + L('M478,24 Q478,6 500,6 Q522,6 522,24', OUT, 4) + `<rect x="446" y="112" width="108" height="66" rx="10" fill="#fff" stroke="${OUT}" stroke-width="3"/>` + L('M446,130 L554,130 M446,66 Q500,82 554,66', OUT, 2.6) + L('M424,90 Q402,96 404,180 M576,90 Q598,96 596,180', OUT, 4), [[150, 'takki'], [500, 'reppu']]);
const koira = (x, y, s) => G(x, y, s, L('M-28,10 L-30,44 M-16,12 L-16,44 M22,12 L22,44 M32,8 L34,44', OUT, 9) + L('M-28,10 L-30,44 M-16,12 L-16,44 M22,12 L22,44 M32,8 L34,44', Vk, 5) + F('M-36,-4 Q-34,-20 -10,-18 L22,-20 Q42,-20 42,0 Q42,18 20,18 L-20,18 Q-38,16 -36,-4 Z', Vk, 3) + F('M34,-16 Q34,-44 58,-44 Q70,-44 74,-34 L90,-30 Q92,-18 76,-18 L60,-14 Q52,2 38,0 Z', Vk, 3) + F('M46,-42 Q36,-36 42,-18 Q52,-20 54,-38 Z', '#DDE3EA', 2.4) + E(68, -32, 2.6, 2.6, OUT, 0) + E(89, -28, 3, 3, OUT, 0) + L('M-36,-6 Q-54,-14 -52,-34', OUT, 5) + L('M36,-10 Q44,0 56,-6', RED, 5));
D.koiranulkoiluttaja = () => kehys(L('M10,196 L650,196', '#8089A0', 3) +
  L('M196,130 L186,190 M222,130 L236,190', OUT, 25) + L('M196,130 L186,188 M222,130 L236,188', Vk, 19) + F('M174,190 L200,190 L200,200 L164,200 Q164,192 174,190 Z M226,190 L250,190 Q260,192 260,200 L226,200 Z', '#DDE3EA', 2.4) + F('M180,72 Q208,60 236,72 L244,142 L174,142 Z', Vk, 3) + L('M182,80 L164,128', OUT, 19) + L('M182,80 L164,127', Vk, 13) + L('M236,80 L274,112', OUT, 19) + L('M236,80 L273,111', Vk, 13) + E(278, 115, 7, 7, SKIN, 2.4) + E(208, 42, 23, 24, SKIN, 2.6) + F('M184,38 Q184,12 208,12 Q232,12 232,38 Q208,28 184,38 Z', '#6B4630', 2.4) + E(214, 43, 2.4, 2.4, OUT, 0) + E(226, 43, 2.4, 2.4, OUT, 0) + L('M212,53 Q219,58 226,53', OUT, 2.4) +
  koira(424, 150, 1) + L('M280,116 Q380,104 470,146', RED, 4));
D.pyora = () => { const w = (x) => E(x, 138, 56, 56, Vk, 4) + E(x, 138, 47, 47, 'none', 2) + Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return L(`M${x},138 L${f1(x + Math.cos(a) * 47)},${f1(138 + Math.sin(a) * 47)}`, '#8089A0', 1.4); }).join('') + E(x, 138, 6, 6, GREY, 2);
  const fr = 'M210,138 L278,68 L402,68 L330,142 Z M330,142 L270,52 M210,138 L330,142 M402,68 L448,138 M402,68 L394,36';
  return kehys(L('M10,196 L650,196', '#8089A0', 3) + w(210) + w(448) + L(fr, OUT, 10) + L(fr, '#7DB6D3', 5.4) + F('M244,46 Q270,38 300,48 Q290,58 262,56 Z', '#3F4A56', 2) + L('M394,36 L424,28 Q440,30 436,42', OUT, 6) + E(330, 142, 15, 15, Vk, 3) + L('M330,142 L346,170 M336,172 L358,168 M330,142 L314,114 M304,116 L324,112', OUT, 5)); };
D.HEIJ = [['Piirrä heijastimet lapselle niin, että kuljettaja näkee hänet edestä ja takaa.', 'lapsi', (no) => D.heijastinlapset(no), 'heijastimet molemmille puolille, mieluiten polven korkeudelle, ja yksi reppuun'],
  ['Piirrä heijastimet koululaisen takkiin ja reppuun.', 'takkireppu', () => D.reppujatakki(), 'takin molemmille puolille alas ja hihoihin, reppuun taakse ja sivuille'],
  ['Piirrä heijastimet aikuiselle, joka ulkoiluttaa koiraa. Koirakin tarvitsee.', 'koira', () => D.koiranulkoiluttaja(), 'aikuiselle molemmille puolille polven korkeudelle; koiralle pantaan tai liiviin'],
  ['Piirrä pyörään valo eteen ja taakse. Piirrä myös heijastimet.', 'pyora', () => D.pyora(), 'edessä valkoinen valo ja taakse punainen valo; heijastimet eteen, taakse, polkimiin ja pinnoihin']];
/** the flag to colour: 'puoli' = the left half is drawn, the child goes on; 'kehys' = only the frame, with marks for the ends of the cross */
D.lippu2 = (tapa) => { const u = 15.4, x0 = 330 - 9 * u, y0 = 12, X = (a) => f1(x0 + a * u), Y = (b) => f1(y0 + b * u), l = (a, b, t, s = 22) => TX(x0 + a * u, y0 + b * u + s * 0.36, t, s, '#6B665E');
  const merkit = L(`M${X(18)},${Y(4)} l-10,0 M${X(18)},${Y(7)} l-10,0` + (tapa === 'kehys' ? ` M${X(0)},${Y(4)} l10,0 M${X(0)},${Y(7)} l10,0 M${X(5)},${Y(0)} l0,10 M${X(8)},${Y(0)} l0,10 M${X(5)},${Y(11)} l0,-10 M${X(8)},${Y(11)} l0,-10` : ''), OUT, 2.4);
  return R(0, 0, 660, 196, '#FFFFFF', 0, 0) + `<rect x="${X(0)}" y="${Y(0)}" width="${f1(18 * u)}" height="${f1(11 * u)}" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.8"/>` + merkit + (tapa === 'puoli' ? L(`M${X(0)},${Y(4)} L${X(5)},${Y(4)} L${X(5)},${Y(0)} M${X(8)},${Y(0)} L${X(8)},${Y(4)} L${X(9)},${Y(4)} M${X(9)},${Y(7)} L${X(8)},${Y(7)} L${X(8)},${Y(11)} M${X(5)},${Y(11)} L${X(5)},${Y(7)} L${X(0)},${Y(7)}`, OUT, 2.4) + l(2.5, 2, 'V') + l(2.5, 9, 'V') + l(6.5, 5.5, 'S') : ''); };
/** four thermometers, the name of the month in the middle under each one, 660 x 182 */
D.asteet = (L4) => R(0, 0, 660, 182, '#F4F8FB', 0, 0) + L4.map(([m, t], i) => { const x = i * 165 + 62, y = (v) => 114 - (v + 10) * 3.2, c = t < 0 ? BLUE : '#C4473F'; return R(x - 13, 6, 26, 126, '#FFFFFF', 13, 2.2) + E(x, 130, 15, 15, c, 2.2) + R(x - 4.5, y(t), 9, 128 - y(t), c, 0, 0) + [-10, 0, 10, 20].map((v) => L(`M${x + 15},${f1(y(v))} L${x + 23},${f1(y(v))}`, v ? OUT : BLUE, v ? 1.6 : 3) + `<text x="${x + 27}" y="${f1(y(v) + 5)}" font-family="'Baloo 2',cursive" font-weight="700" font-size="14" fill="${v ? OUT : BLUE}">${v < 0 ? '−' + -v : v}</text>`).join('') + TX(x + 74, 76, `${t < 0 ? '−' + -t : t}°`, 27, c) + TX(x, 173, m, 17); }).join('');
module.exports = D;
