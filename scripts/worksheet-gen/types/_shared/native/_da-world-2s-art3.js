/**
 * _da-world-2s-art3.js: own drawings, part 2: the stories of the Bible (Abraham, Josef, Jonas, the good samaritan, Zakæus, the wise men, the
 * nativity play, pinse) and the churches. The figures are the kappe figures of the Norwegian class 2 batch. No blood, no weapon in use, God is
 * never drawn.
 */
'use strict';
const D = require('./_da-world-2s-art.js');
const { NO, TM, TS } = D;
const { rot, win, hus, tree, flower, kid, big, A } = NO;
const { R, E, L, F, G, TX, f1, sun, cloud, OUT } = A;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, DW, GREY, WATER, SNOW, BLUE, NIGHT, DR } = D.C;
const { kappe, flamme, stjerne } = require('./_no-world-2-art.js');
const { OWN, SC } = D.mine;
const faar = D.faar || D.D1.faar;

const SAND = '#E9D3A2', SKY = '#DCEFF8', LILLA = '#8E6BB8', HUD = ['#D9A47C', '#C98F68', '#B98A5A', '#8F5F3F'];
const orken = (sky = SKY, h = 78) => R(0, 0, 160, 120, sky, 0, 0) + F(`M0,${h} Q40,${h - 9} 84,${h - 1} T160,${h - 5} L160,120 L0,120 Z`, SAND, 1.4);
const nat = (h = 78) => R(0, 0, 160, 120, '#2B3A5C', 0, 0) + F(`M0,${h} Q40,${h - 9} 84,${h - 1} T160,${h - 5} L160,120 L0,120 Z`, '#B79F72', 1.4);
const st = (x, y, r = 2) => F(`M${x},${y - r * 1.8} L${x + r * 0.5},${y - r * 0.5} L${x + r * 1.8},${y} L${x + r * 0.5},${y + r * 0.5} L${x},${y + r * 1.8} L${x - r * 0.5},${y + r * 0.5} L${x - r * 1.8},${y} L${x - r * 0.5},${y - r * 0.5} Z`, '#FFF1B0', 0);
const himmel = [[14, 14], [34, 26], [52, 10], [70, 24], [88, 12], [106, 30], [122, 12], [142, 24], [24, 42], [60, 40], [96, 46], [134, 44], [150, 8], [8, 32], [78, 38], [116, 50]].map(([x, y], i) => st(x, y, i % 3 ? 1.8 : 2.6)).join('');
const telt = (x, y, s = 1, c = '#C79A5B') => G(x, y, s, F('M-32,0 L0,-40 L32,0 Z', c, 1.8) + F('M-9,0 L0,-30 L9,0 Z', '#5B4433', 1.4) + L('M0,-40 L-4,-47 M0,-40 L4,-47', OUT, 2.4));
const palme = (x, y, s = 1) => G(x, y, s, L('M0,0 Q4,-20 0,-44', DW, 5) + [-150, -118, -90, -58, -28].map((a) => rot(0, -44, a + 90, F('M0,0 Q7,-12 0,-24 Q-7,-12 0,0 Z', DG, 1.3))).join(''));
const aesel = (x, y, s, d = 1) => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})">` + L('M-15,-14 L-16,0 M-9,-14 L-8,0 M9,-14 L8,0 M15,-14 L16,0', OUT, 5) + L('M-15,-14 L-16,-1 M-9,-14 L-8,-1 M9,-14 L8,-1 M15,-14 L16,-1', '#A39A90', 3) + E(0, -20, 19, 9, '#A39A90', 1.5) + F('M12,-25 L22,-40 L30,-36 L20,-18 Z', '#A39A90', 1.5) + F('M21,-42 L38,-36 Q39,-30 33,-30 L24,-34 Z', '#A39A90', 1.5) + F('M22,-41 L18,-54 L25,-43 Z M26,-41 L26,-55 L30,-42 Z', '#8A8178', 1.2) + E(28.5, -38, 1, 1.2, '#33302B', 0) + L('M-18,-22 q-6,3 -5,11', '#6B635B', 2.2) + '</g>';
const kamel = (x, y, s, d = 1) => `<g transform="translate(${x} ${y}) scale(${s * d} ${s})">` + L('M-16,-20 L-17,0 M-9,-20 L-8,0 M9,-20 L8,0 M16,-20 L17,0', OUT, 5.4) + L('M-16,-20 L-17,-1 M-9,-20 L-8,-1 M9,-20 L8,-1 M16,-20 L17,-1', '#CFA05F', 3.4) + F('M-20,-22 Q-20,-34 -8,-35 Q0,-50 8,-35 Q20,-34 20,-24 Q18,-17 0,-17 Q-18,-17 -20,-22 Z', '#CFA05F', 1.6) + F('M17,-30 Q26,-30 27,-46 Q28,-56 36,-55 L44,-51 Q44,-46 37,-46 Q34,-24 19,-20 Z', '#CFA05F', 1.6) + E(35, -52, 1, 1.2, '#33302B', 0) + F('M31,-56 l1,-5 l3,4 Z', '#B98A48', 1) + L('M-20,-26 q-5,4 -4,10', '#9A7440', 2) + '</g>';
/** a figure lying on its side */
const ligger = (x, y, s, o) => rot(x, y, -90, kappe(0, 0, s, o));
const boble = (x, y, w, h, d = 1) => R(x, y, w, h, '#FFFFFF', 6, 1.6) + F(`M${x + w / 2 - 5},${y + h - 1} L${x + w / 2 + 6 * d},${y + h + 9} L${x + w / 2 + 5},${y + h - 1} Z`, '#FFFFFF', 1.6) + R(x + w / 2 - 7, y + h - 4, 14, 3, '#FFFFFF', 0, 0);

/* ---------------------------------------------------------------- Abraham and Sara */
const AB = { c: '#9A5B3C', skin: HUD[1], hair: '#E8E3D8', beard: '#E8E3D8' }, SA = { c: '#3E8F8A', skin: HUD[0], scarf: '#F4E3C6' };
Object.assign(SC, {
  abr1: () => orken() + sun(138, 20, 10) + telt(34, 86, 0.9) + kappe(82, 108, 0.98, { ...AB, arm: 'fram' }) + kappe(110, 108, 0.94, { ...SA, dir: -1 }) + faar(138, 112, 0.9, -1) + faar(24, 114, 0.9),
  abr2: () => orken() + sun(24, 20, 10) + kamel(38, 110, 0.96) + kappe(94, 110, 0.96, { ...AB, arm: 'fram' }) + kappe(120, 110, 0.92, SA) + L('M107,78 L107,112', DW, 3) + palme(148, 84, 0.8),
  abr3: () => nat(86) + himmel + kappe(76, 114, 1.12, { ...AB, arm: 'opp' }) + telt(134, 96, 0.72, '#8D7146'),
  abr4: () => orken() + telt(80, 92, 1.5) + kappe(58, 112, 1.02, { ...AB, arm: 'fram' }) + kappe(104, 112, 1, { ...SA, dir: -1 }) + F('M88,84 Q92,72 106,74 Q114,78 110,88 Q98,96 88,84 Z', '#FFFDF4', 1.5) + E(94, 80, 4.6, 5, HUD[0], 1.2) + L('M92,79.4 l1.6,1 M95.6,79.4 l1.6,1', '#33302B', 1),
});

/* ---------------------------------------------------------------- Josef and his brothers */
const striber = (x, y, s) => G(x, y, s, F('M-12,0 L-8,-36 Q0,-42 8,-36 L12,0 Z', '#F4C542', 1.5) + F('M-7,-34 L-4,-37 L-6,0 L-11,0 Z', RED, 0.6) + F('M-2,-39 L2,-39 L2,0 L-2,0 Z', BLUE, 0.6) + F('M7,-34 L4,-37 L6,0 L11,0 Z', GREEN, 0.6));
const JO = { c: '#F4C542', skin: HUD[1], hair: '#3A2A20' }, josef = (x, y, s, o = {}) => { const k = kappe(x, y, s, { ...JO, ...o }), h = G(x, y, s, E(0, -47, 7.6, 8.6, HUD[1], 1.4) + F('M-8.4,-46 Q-9,-58 0,-58 Q9,-58 8.4,-46 Q5,-52 0,-52 Q-5,-52 -8.4,-46 Z', '#3A2A20', 1.2) + (o.trist ? L('M-2.6,-41 q2.6,-2.4 5.2,0', '#8C4236', 1.1) : L('M-2.4,-42.6 q2.4,2 4.8,0', '#8C4236', 1.1)) + E(-2.8, -47.5, 1, 1.3, '#33302B', 0) + E(2.8, -47.5, 1, 1.3, '#33302B', 0)); return k + striber(x, y, s) + h; };
const BR = [{ c: '#7E8F6A', skin: HUD[1], hair: '#4B3A2E', beard: '#4B3A2E' }, { c: '#A8624A', skin: HUD[2], hair: '#2E2118', beard: '#2E2118' }, { c: '#6F7FA5', skin: HUD[0], hair: '#6B4A2B', beard: '#6B4A2B' }];
const korn = (x, y, s = 1) => G(x, y, s, L('M0,0 L0,-20', '#C79A3A', 2.4) + [-9, -14, -19].map((v) => E(-3.2, v, 2, 3.6, GOLD, 0.8) + E(3.2, v, 2, 3.6, GOLD, 0.8)).join('') + E(0, -23, 2, 3.8, GOLD, 0.8));
const saek = (x, y, s = 1) => G(x, y, s, F('M-11,0 Q-14,-16 -6,-22 L6,-22 Q14,-16 11,0 Z', '#D8BD8A', 1.6) + F('M-7,-22 Q0,-29 7,-22 Z', GOLD, 1.2) + L('M-7,-21 L7,-21', DW, 2.2));
const soejle = (x) => R(x, 24, 14, 74, '#E4C98F', 0, 1.8) + R(x - 4, 16, 22, 9, '#C79A5B', 0, 1.6) + R(x - 4, 97, 22, 7, '#C79A5B', 0, 1.6);
Object.assign(SC, {
  jo1: () => orken() + telt(30, 88, 0.86) + kappe(64, 110, 1.04, { c: '#8A6A4C', skin: HUD[1], hair: '#E8E3D8', beard: '#E8E3D8', arm: 'fram' }) + josef(98, 110, 0.96, { dir: -1 }) + kappe(130, 104, 0.8, BR[0]) + kappe(149, 104, 0.8, BR[1]),
  jo2: () => orken() + F('M42,118 L46,66 Q80,54 114,66 L118,118 Z', '#A99B86', 1.8) + E(80, 68, 33, 9, '#4A4038', 1.8) + josef(80, 104, 0.9, { arm: 'opp', trist: true }) + F('M46,70 Q80,84 114,70 L118,118 L42,118 Z', '#B9AB95', 1.8) + L('M44,88 L116,88 M43,104 L117,104 M64,77 L63,88 M96,77 L97,88 M80,88 L80,104 M60,104 L59,118 M100,104 L101,118', '#8C7F6B', 1.6) + kappe(22, 100, 0.86, { ...BR[0] }) + kappe(140, 100, 0.86, { ...BR[1], dir: -1 }),
  jo3: () => orken() + sun(136, 18, 10) + F('M96,72 L116,46 L136,72 Z M124,73 L138,55 L154,73 Z', '#D9BE86', 1.4) + kamel(46, 110, 1.05) + kappe(92, 112, 0.96, { c: LILLA, skin: HUD[2], hair: '#FFFDF4', beard: '#2E2118', arm: 'fram' }) + kappe(122, 112, 0.94, { ...JO, c: '#E9DDC4', dir: -1 }),
  jo4: () => R(0, 0, 160, 120, '#F6E6C4', 0, 0) + R(0, 100, 160, 20, '#D9B77E', 0, 1.4) + soejle(6) + soejle(140) + boble(34, 4, 92, 40, -0.4) + [46, 60, 74].map((x) => korn(x, 40, 1.05)).join('') + [90, 102, 114].map((x) => L(`M${x},40 L${x},20 M${x},28 l-4,-4 M${x},28 l4,-4 M${x},22 l-3,-4`, '#A08A5C', 2)).join('') + kappe(62, 112, 1, { c: '#FFFDF4', skin: HUD[2], scarf: BLUE, belt: GOLD }) + kappe(104, 112, 0.98, { ...JO, c: '#E9DDC4', arm: 'fram', dir: -1 }),
  jo5: () => R(0, 0, 160, 120, '#F6E6C4', 0, 0) + R(0, 100, 160, 20, '#D9B77E', 0, 1.4) + soejle(6) + [[112, 100], [134, 100], [123, 80]].map(([x, y]) => saek(x, y, 1)).join('') + kappe(50, 112, 1.04, { ...JO, c: '#FFFDF4', belt: GOLD, arm: 'fram' }) + saek(84, 112, 0.86) + korn(132, 60, 0.9) + korn(144, 62, 0.8),
  jo6: () => R(0, 0, 160, 120, '#F6E6C4', 0, 0) + R(0, 100, 160, 20, '#D9B77E', 0, 1.4) + soejle(140) + kappe(66, 112, 1.06, { ...JO, c: '#FFFDF4', belt: GOLD, arm: 'fram' }) + kappe(90, 112, 1, { ...BR[0], arm: 'fram', dir: -1 }) + kappe(118, 108, 0.92, BR[1]) + kappe(28, 108, 0.92, BR[2]) + F('M78,30 q-5,-6 -9,-1 q-3,5 9,12 q12,-7 9,-12 q-4,-5 -9,1 Z', CORAL, 1.5),
  jo7: () => orken() + josef(108, 110, 1.04) + kappe(28, 108, 0.94, { ...BR[0] }) + kappe(52, 110, 0.94, { ...BR[1] }) + L('M44,46 L50,49 M61,46 L55,49 M20,46 L26,48 M36,46 L30,48', '#2E2118', 2) + [[64, 22], [36, 18]].map(([x, y]) => L(`M${x - 6},${y} q3,-5 6,0 t6,0`, RED, 2)).join(''),
});
OWN.kjortel = () => F('M34,16 L18,26 L6,56 L20,62 L26,48 L24,92 L76,92 L74,48 L80,62 L94,56 L82,26 L66,16 Q50,26 34,16 Z', GOLD, 2.2) + F('M36,20 L44,22 L44,92 L32,92 L33,40 Z', RED, 1) + F('M46,22 L54,22 L54,92 L46,92 Z', BLUE, 1) + F('M64,20 L56,22 L56,92 L68,92 L67,40 Z', GREEN, 1) + F('M10,47 L22,52 L20,60 L7,55 Z M90,47 L78,52 L80,60 L93,55 Z', LILLA, 1);

/* ---------------------------------------------------------------- Jonas */
const JN = { c: '#5F8FB4', skin: HUD[1], hair: '#4B3A2E', beard: '#4B3A2E' };
const hav = (y, c = '#4F9CC4') => R(0, y, 160, 120 - y, c, 0, 0) + [0, 1, 2].map((i) => L(`M${4 + i * 8},${y + 13 + i * 13} q8,-6 16,0 t16,0 t16,0 M${84 + i * 6},${y + 10 + i * 13} q8,-6 16,0 t16,0 t16,0`, '#CFE8F5', 2)).join('');
const skib = (x, y, s = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + L('M0,-14 L0,-66', DW, 4) + F('M3,-62 Q34,-50 30,-20 L3,-20 Z', '#FFF4DC', 1.8) + F('M-44,-16 L44,-16 Q36,6 20,6 L-20,6 Q-38,6 -44,-16 Z', WOOD, 1.8) + L('M-40,-7 L40,-7', DW, 1.8) + '</g>';
const fisken = (x, y, s = 1, o = {}) => G(x, y, s, F('M-58,-6 Q-50,-40 -4,-40 Q40,-38 52,-10 L74,-30 Q80,-6 72,18 L52,2 Q34,30 -10,30 Q-52,28 -58,-6 Z', '#3F6F93', 2.2) + F('M-57,2 Q-20,18 38,14 Q20,30 -10,30 Q-48,28 -57,2 Z', '#C9DFE9', 1.4) + (o.gab ? F('M-58,-8 L-24,-4 L-56,10 Z', '#8C3B45', 1.6) : L('M-57,0 Q-44,6 -32,2', OUT, 2)) + E(-34, -16, 4, 4.6, '#FFFFFF', 1.4) + E(-35, -16, 1.8, 2.2, OUT, 0) + F('M2,10 Q10,26 24,24 Q22,12 14,6 Z', '#335C7B', 1.6) + (o.sprojt ? L('M-8,-42 q-2,-12 -12,-12 M-6,-42 q2,-12 12,-12', '#8CC7E8', 3) : ''));
Object.assign(SC, {
  jn1: () => R(0, 0, 160, 120, SKY, 0, 0) + hav(76) + F('M0,68 L58,72 L66,120 L0,120 Z', SAND, 1.6) + skib(112, 88, 0.8) + kappe(36, 110, 1.02, { ...JN, arm: 'fram' }) + L('M12,84 l-8,1 M14,92 l-10,2 M12,100 l-8,2', CORAL, 2.4),
  jn2: () => R(0, 0, 160, 120, '#6B7C93', 0, 0) + F('M4,26 Q10,6 34,14 Q52,0 70,14 Q92,2 108,16 Q136,6 150,28 Q120,38 80,32 Q34,40 4,26 Z', '#4C5A6E', 1.6) + L('M126,30 L116,48 L126,48 L114,68', GOLD, 3) + hav(84, '#3A7396') + skib(74, 88, 0.92, -11) + kappe(52, 78, 0.6, { ...JN, arm: 'opp' }) + F('M0,96 Q24,72 48,94 Q74,112 100,92 Q130,74 160,96 L160,120 L0,120 Z', '#3A7396', 1.6) + L('M10,96 q14,-14 28,0 M104,98 q18,-14 36,0', '#CFE8F5', 2.2) + [[20, 44], [44, 50], [92, 44], [146, 50], [66, 42]].map(([x, y]) => L(`M${x},${y} l-4,9`, '#BFD4E2', 2)).join(''),
  jn3: () => R(0, 0, 160, 34, SKY, 0, 0) + hav(32) + fisken(100, 78, 0.92, { gab: true }) + rot(24, 76, 62, kappe(0, 18, 0.62, { ...JN, arm: 'opp' })) + [[16, 50], [30, 46], [40, 102]].map(([x, y]) => E(x, y, 3, 3, '#DDF1FA', 1)).join(''),
  jn4: () => R(0, 0, 160, 120, '#2F5673', 0, 0) + F('M6,60 Q10,8 80,8 Q150,8 154,60 Q150,114 80,114 Q10,114 6,60 Z', '#8C5A66', 2.2) + [34, 57, 80, 103, 126].map((x, i) => L(`M${x},${[24, 15, 12, 15, 24][i]} Q${x + (x - 80) * 0.24},52 ${x},${[82, 88, 90, 88, 82][i]}`, '#EAD9CF', 4)).join('') + F('M18,88 Q80,78 142,88 Q132,110 80,112 Q28,110 18,88 Z', '#6E9DB8', 1.4) + kappe(80, 98, 1.02, { ...JN, arm: 'fram' }),
  jn5: () => R(0, 0, 160, 120, SKY, 0, 0) + hav(70) + fisken(40, 74, 0.52, { sprojt: true }) + F('M160,74 Q104,74 72,120 L160,120 Z', SAND, 1.6) + kappe(116, 112, 1.04, { ...JN, arm: 'opp' }) + sun(136, 20, 10) + L('M98,100 l-6,4 M102,92 l-8,1', '#8CC7E8', 2.6),
  jn6: () => orken() + R(76, 30, 84, 56, '#D9BE86', 0, 1.8) + [80, 96, 112, 128, 144].map((x) => R(x, 22, 9, 9, '#D9BE86', 0, 1.6)).join('') + F('M104,86 L104,58 Q117,44 130,58 L130,86 Z', '#7A5A3C', 1.8) + kappe(40, 112, 1.04, { ...JN, arm: 'fram' }) + kappe(88, 110, 0.86, { c: GREEN, skin: HUD[2], hair: '#2E2118', dir: -1 }) + kappe(110, 112, 0.84, { c: CORAL, skin: HUD[0], scarf: '#F4E3C6', dir: -1 }) + kappe(134, 110, 0.86, { c: LILLA, skin: HUD[1], hair: '#2E2118', beard: '#2E2118', dir: -1 }),
});
OWN.hval = () => G(46, 56, 0.6, fisken(0, 0, 1, { sprojt: true }));

/* ---------------------------------------------------------------- the good samaritan (Luke 10) */
const SAM = { c: '#C2503F', skin: HUD[2], hair: '#2E2118', beard: '#2E2118' }, MAND = { c: '#B7A98F', skin: HUD[1], hair: '#4B3A2E', beard: '#4B3A2E' };
const vej = () => orken() + F('M58,74 L84,74 L150,120 L10,120 Z', '#D3B679', 1.2), plast = (x, y, a = 0) => rot(x, y, a, R(-5, -1.8, 10, 3.6, '#F6D3B0', 1.6, 0.9));
const kro = (x, y) => R(x, y - 50, 62, 50, '#D9BE86', 0, 1.8) + R(x - 4, y - 57, 70, 8, '#B98A48', 0, 1.6) + F(`M${x + 34},${y} L${x + 34},${y - 24} Q${x + 44},${y - 34} ${x + 54},${y - 24} L${x + 54},${y} Z`, '#7A5A3C', 1.6) + R(x + 8, y - 36, 14, 12, '#FFE9A8', 0, 1.5);
Object.assign(SC, {
  sm1: () => vej() + palme(140, 82, 0.8) + ligger(104, 104, 0.92, MAND) + plast(58, 97, 70) + L('M60,86 l-4,-6 M68,84 l0,-7', CORAL, 2),
  sm2: () => vej() + ligger(82, 104, 0.88, MAND) + kappe(112, 86, 0.76, { c: '#FFFDF4', skin: HUD[1], hair: BLUE, beard: '#8C8C8C', belt: BLUE }) + kappe(142, 90, 0.8, { c: '#5E7A95', skin: HUD[1], hair: '#4B3A2E', beard: '#4B3A2E' }) + L('M128,46 l8,0 M130,54 l6,0', OUT, 2),
  sm3: () => vej() + aesel(132, 92, 0.84, -1) + kappe(66, 96, 0.92, { ...SAM, arm: 'fram', dir: -1 }) + R(41, 65, 12, 5, '#FFFDF4', 1, 1.2) + ligger(88, 106, 0.92, MAND) + plast(42, 99, 70),
  sm4: () => vej() + palme(18, 80, 0.8) + aesel(70, 110, 1.2) + G(66, 90, 0.8, kappe(0, 0, 1, MAND)) + plast(63, 47, 0) + kappe(122, 112, 1.02, { ...SAM, dir: -1, arm: 'fram' }),
  sm5: () => orken() + kro(88, 100) + kappe(60, 112, 1.02, { ...SAM, arm: 'fram' }) + kappe(100, 112, 0.98, { c: '#6F8A5A', skin: HUD[1], hair: '#8A8178', beard: '#8A8178', dir: -1, arm: 'fram' }) + E(80, 80, 4, 4, GOLD, 1.4) + E(80, 73, 4, 4, GOLD, 1.4),
});

/* ---------------------------------------------------------------- Zakæus (Luke 19) */
const ZA = { c: LILLA, skin: HUD[1], hair: '#4B3A2E', beard: '#4B3A2E', belt: GOLD }, JE = { c: '#FFFDF4', skin: HUD[1], hair: '#6B4A2B', beard: '#6B4A2B', belt: '#B98A48' };
const figen = (x, y) => F(`M${x - 7},${y} L${x - 5},${y - 44} L${x + 5},${y - 44} L${x + 8},${y} Z`, DW, 1.8) + L(`M${x - 2},${y - 38} L${x - 22},${y - 56} M${x + 2},${y - 38} L${x + 22},${y - 58}`, DW, 6) + E(x - 24, y - 70, 22, 16, GREEN, 1.8) + E(x + 24, y - 72, 22, 16, GREEN, 1.8) + E(x, y - 86, 26, 17, GREEN, 1.8);
Object.assign(SC, {
  za1: () => orken() + R(84, 78, 60, 8, WOOD, 1, 1.8) + L('M90,86 L88,110 M138,86 L140,110', DW, 4) + kappe(118, 104, 0.96, { ...ZA, dir: -1, arm: 'fram' }) + R(84, 78, 60, 8, WOOD, 1, 1.8) + [[96, 74], [102, 74], [99, 69]].map(([x, y]) => E(x, y, 4, 3, GOLD, 1.2)).join('') + kappe(56, 112, 1, { c: GREEN, skin: HUD[2], hair: '#2E2118', arm: 'fram' }) + kappe(28, 112, 0.96, { c: CORAL, skin: HUD[0], scarf: '#F4E3C6' }),
  za2: () => orken() + figen(118, 112) + kappe(118, 58, 0.62, { ...ZA, dir: -1, arm: 'fram' }) + kappe(30, 112, 0.98, { ...JE, arm: 'fram' }) + kappe(56, 108, 0.84, { c: BLUE, skin: HUD[2], hair: '#2E2118' }) + kappe(76, 112, 0.84, { c: CORAL, skin: HUD[0], scarf: '#F4E3C6' }),
  za3: () => R(0, 0, 160, 120, '#F3E2C0', 0, 0) + R(0, 98, 160, 22, '#CDA66A', 0, 1.4) + R(112, 18, 30, 28, '#8FC3DE', 0, 2) + kappe(50, 104, 1.02, { ...JE, arm: 'fram' }) + kappe(110, 104, 1, { ...ZA, dir: -1, arm: 'fram' }) + R(34, 78, 92, 9, WOOD, 1, 1.8) + L('M42,87 L40,114 M118,87 L120,114', DW, 4) + E(66, 75, 11, 5, '#D79B57', 1.5) + F('M88,64 L98,64 L96,77 L90,77 Z', '#B98A48', 1.4),
  za4: () => orken() + kappe(56, 112, 1.04, { ...ZA, arm: 'fram' }) + saek(84, 104, 0.62) + E(80, 80, 4, 3.4, GOLD, 1.2) + E(85, 85, 4, 3.4, GOLD, 1.2) + kappe(108, 112, 0.98, { c: GREEN, skin: HUD[2], hair: '#2E2118', dir: -1, arm: 'opp' }) + kappe(136, 112, 0.94, { c: CORAL, skin: HUD[0], scarf: '#F4E3C6', dir: -1 }),
});

/* ---------------------------------------------------------------- the wise men and the star (Matthew 2, as the hymn tells it) */
const VM = [{ c: LILLA, skin: HUD[0], hair: '#E8E3D8', beard: '#E8E3D8', crown: 1 }, { c: TEAL, skin: HUD[3], hair: '#241A14', crown: 1 }, { c: DR, skin: HUD[2], hair: '#3A2A20', beard: '#3A2A20', crown: 1 }];
const stor = (x, y, r = 9) => L(`M${x},${y + r} L${x - 4},${y + r + 22} M${x + 5},${y + r} L${x + 9},${y + r + 18}`, '#F9E7A0', 2.4) + F(Array.from({ length: 16 }, (_, i) => { const q = i % 2 ? r * 0.42 : (i % 4 ? r * 0.9 : r * 1.5), a = (i * Math.PI) / 8; return `${i ? 'L' : 'M'}${f1(x + q * Math.sin(a))},${f1(y - q * Math.cos(a))}`; }).join(' ') + ' Z', GOLD, 1.5);
const gave = (x, y, c) => R(x - 5, y - 7, 10, 8, c, 1, 1.3) + R(x - 6, y - 10, 12, 3.6, GOLD, 1, 1.2);
Object.assign(SC, {
  vm1: () => nat(90) + [[14, 14], [40, 30], [62, 12], [112, 16], [148, 38], [22, 48]].map(([x, y]) => st(x, y)).join('') + stor(92, 24, 10) + VM.map((o, i) => kappe([28, 56, 126][i], 114, 1, { ...o, arm: 'opp', dir: i === 2 ? -1 : 1 })).join(''),
  vm2: () => nat(82) + [[20, 14], [48, 28], [70, 12], [96, 34]].map(([x, y]) => st(x, y)).join('') + stor(138, 20, 8) + [30, 78, 126].map((x, i) => kamel(x, 114, 0.9) + G(x - 1, 76, 0.56, kappe(0, 0, 1, VM[i]))).join(''),
  vm3: () => R(0, 0, 160, 120, '#F6E6C4', 0, 0) + R(0, 100, 160, 20, '#D9B77E', 0, 1.4) + soejle(4) + soejle(142) + R(100, 58, 34, 46, '#A8433A', 3, 1.8) + kappe(117, 106, 1.02, { c: '#6B4A7A', skin: HUD[1], hair: '#3A2A20', beard: '#3A2A20', crown: 1, dir: -1, arm: 'fram' }) + VM.map((o, i) => kappe([32, 54, 76][i], 112, 0.88, o)).join(''),
  vm4: () => nat(88) + [[16, 16], [44, 34], [70, 14]].map(([x, y]) => st(x, y)).join('') + stor(118, 18, 10) + F('M84,96 L84,64 L118,44 L152,64 L152,96 Z', '#A9774A', 1.8) + F('M80,68 L118,42 L156,68', 'none', 4) + R(106, 70, 24, 26, '#FFE9A8', 0, 1.8) + VM.map((o, i) => kappe([16, 38, 60][i], 114, 0.84, { ...o, arm: i === 2 ? 'opp' : undefined })).join(''),
  vm5: () => R(0, 0, 160, 120, '#5B4A3A', 0, 0) + [0, 1, 2, 3, 4].map((i) => L(`M${i * 34 + 12},0 L${i * 34 + 12},84`, '#4A3A2C', 2.4)).join('') + stor(118, 16, 8) + F('M0,84 L160,84 L160,120 L0,120 Z', '#D9B25C', 0) + kappe(126, 108, 1, { c: '#3F6FB0', skin: HUD[0], scarf: '#DCEBF7', dir: -1 }) + F('M88,106 L112,106 L108,92 L92,92 Z', WOOD, 1.6) + E(100, 90, 10, 5, '#FFFDF4', 1.4) + E(94, 88, 4, 4, HUD[0], 1.2) + VM.map((o, i) => kappe([18, 42, 66][i], 112, 0.88, { ...o, arm: 'fram' })).join('') + gave(35, 90, RED) + gave(59, 90, TEAL) + gave(83, 90, LILLA),
});
OWN.stjernen = () => G(50, 44, 2.5, stor(0, 0, 9));
OWN.slot = () => R(12, 40, 76, 48, '#D9BE86', 0, 2.2) + [12, 28, 44, 60, 76].map((x) => R(x, 30, 12, 12, '#D9BE86', 0, 2)).join('') + R(36, 14, 28, 28, '#C79A5B', 0, 2.2) + F('M34,14 L50,2 L66,14 Z', LILLA, 2) + F('M40,88 L40,64 Q50,52 60,64 L60,88 Z', '#7A5A3C', 2) + win(20, 52, 10) + win(70, 52, 10);
OWN.vismand = () => G(50, 96, 1.42, kappe(0, 0, 1, VM[0]));
OWN.stald = () => F('M10,92 L10,48 L50,16 L90,48 L90,92 Z', '#A9774A', 2.2) + L('M4,52 L50,14 L96,52', DW, 5) + R(34, 54, 32, 38, '#FFE9A8', 0, 2) + F('M40,90 L60,90 L57,78 L43,78 Z', WOOD, 1.6) + E(50, 77, 8, 4, '#FFFDF4', 1.3);

/* ---------------------------------------------------------------- the parts of the nativity play: children in costume */
const rolle = (o, ex = '') => G(50, 97, 1.44, kappe(0, 0, 1, o)) + ex;
Object.assign(OWN, {
  'r-maria': () => rolle({ c: '#3F6FB0', skin: '#F3CDB0', scarf: '#DCEBF7' }),
  'r-josef': () => rolle({ c: '#8A6242', skin: '#D9A47C', hair: '#4B3A2E' }, L('M78,96 L78,30', DW, 4)),
  'r-vaert': () => rolle({ c: '#6F8A5A', skin: '#C98F68', hair: '#2E2118' }, F('M36,60 L64,60 L67,92 L33,92 Z', '#FFFDF4', 1.6) + E(80, 52, 7, 8, '#FFE27A', 1.8) + L('M76,44 Q80,36 84,44', OUT, 2)),
  'r-hyrde': () => rolle({ c: '#B7A98F', skin: '#8F5F3F', scarf: '#C2503F' }, L('M80,96 L80,34 Q80,22 70,24 Q64,28 68,34', DW, 4)),
  'r-engel': () => F('M36,52 Q6,34 10,70 Q22,80 38,68 Z M64,52 Q94,34 90,70 Q78,80 62,68 Z', '#FFFFFF', 1.8) + rolle({ c: '#FFFDF4', skin: '#F3CDB0', hair: '#D9A33F', belt: GOLD }) + `<ellipse cx="50" cy="9" rx="13" ry="4" fill="none" stroke="${GOLD}" stroke-width="3"/>`,
  'r-vis': () => rolle({ c: DR, skin: '#B98A5A', hair: '#3A2A20', crown: 1 }, G(78, 70, 1.6, gave(0, 0, TEAL))),
  'r-faar': () => G(44, 82, 1.7, faar(0, 0)),
  'r-lys': () => R(40, 20, 22, 34, '#3F4A56', 4, 2) + F('M38,54 L64,54 L70,64 L32,64 Z', '#6E7A85', 1.8) + F('M32,66 L70,66 L88,96 L14,96 Z', '#FFF1B0', 0) + L('M51,20 L51,8', OUT, 4),
});

/* ---------------------------------------------------------------- pinse (Acts 2) */
const VEN = [{ c: '#6F8A5A', skin: HUD[1], hair: '#4B3A2E', beard: '#4B3A2E' }, { c: '#3F6FB0', skin: HUD[0], scarf: '#DCEBF7' }, { c: '#A8624A', skin: HUD[2], hair: '#2E2118', beard: '#2E2118' }, { c: LILLA, skin: HUD[1], hair: '#6B4A2B' }, { c: TEAL, skin: HUD[3], hair: '#241A14' }];
const rum = () => R(0, 0, 160, 120, '#F3E2C0', 0, 0) + R(0, 98, 160, 22, '#CDA66A', 0, 1.4) + F('M66,46 L66,22 Q80,8 94,22 L94,46 Z', '#8FC3DE', 1.8);
Object.assign(SC, {
  pi1: () => rum() + VEN.map((o, i) => kappe([20, 50, 80, 110, 140][i], 108 + (i % 2) * 5, 0.9, o)).join(''),
  pi2: () => rum() + VEN.map((o, i) => kappe([20, 50, 80, 110, 140][i], 108 + (i % 2) * 5, 0.9, o)).join('') + L('M8,20 Q30,8 44,20 Q50,30 40,32 Q34,31 37,26 M96,36 Q120,22 138,34 Q146,44 136,47 Q128,46 132,40 M14,44 Q30,36 46,42 M110,14 Q130,6 152,14', '#7FA8C4', 3.4),
  pi3: () => rum() + VEN.map((o, i) => kappe([20, 50, 80, 110, 140][i], 110 + (i % 2) * 5, 0.84, o)).join('') + VEN.map((_, i) => flamme([20, 50, 80, 110, 140][i], 58 + (i % 2) * 5, 0.5)).join(''),
  pi4: () => orken() + hus(4, 76, 34, 38, '#D9BE86', '#C79A5B', 4) + kappe(54, 112, 1.02, { ...VEN[0], arm: 'opp' }) + kappe(92, 112, 0.94, { c: CORAL, skin: HUD[3], hair: '#241A14', dir: -1 }) + kappe(116, 108, 0.92, { c: GOLD, skin: HUD[0], scarf: '#F4E3C6', belt: DR, dir: -1 }) + kappe(140, 112, 0.94, { c: BLUE, skin: HUD[2], hair: '#2E2118', beard: '#2E2118', dir: -1 }) + boble(66, 14, 74, 24, -2) + L('M76,22 L92,22 M98,22 L112,22 M118,22 L130,22 M76,30 L84,30 M90,30 L110,30 M116,30 L126,30', TEAL, 2.4),
});
/** flames and a dove to colour in: outlines only */
D.pinse = () => { const fl = (x, s) => `<g transform="translate(${x} 150) scale(${s})"><path d="M0,0 Q-24,-18 -10,-46 Q-8,-32 0,-32 Q-6,-58 12,-74 Q10,-48 24,-36 Q32,-14 0,0 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M2,-3 Q-10,-14 0,-32 Q12,-20 12,-10 Q10,-3 2,-3 Z" fill="#FFFFFF" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/></g>`;
  return [50, 118, 542, 610].map((x, i) => fl(x, [1.35, 1.6, 1.6, 1.35][i])).join('') + `<g transform="translate(330 78)" fill="#FFFFFF" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"><path d="M-8,6 Q-60,-62 -140,-64 Q-160,-50 -134,-40 Q-150,-26 -120,-20 Q-132,-4 -102,-2 Q-108,14 -78,13 Q-50,24 -14,26 Z"/><path d="M8,6 Q60,-62 140,-64 Q160,-50 134,-40 Q150,-26 120,-20 Q132,-4 102,-2 Q108,14 78,13 Q50,24 14,26 Z"/><path d="M0,-38 Q18,-36 16,-16 Q26,10 12,36 L34,66 L12,60 L0,72 L-12,60 L-34,66 L-12,36 Q-26,10 -16,-16 Q-18,-36 0,-38 Z"/><path d="M-5,-30 L0,-20 L5,-30 Z"/></g>` + E(323, 44, 1.8, 2.2, OUT, 0) + E(337, 44, 1.8, 2.2, OUT, 0); };

/** the white dove with a twig, small */
OWN.due = () => F('M10,54 L30,50 Q24,30 38,14 Q50,26 52,42 Q66,34 74,38 Q84,40 82,48 Q84,66 58,72 Q36,76 26,62 L8,66 Z', '#FFFFFF', 2.4) + F('M82,44 L92,47 L82,50 Z', '#E8A23A', 1.4) + E(75, 45, 2, 2.2, OUT, 0) + L('M34,24 Q42,40 50,46', '#B9C2CA', 2) + L('M88,48 L96,60', '#6B8E3D', 2.6) + F('M91,52 q8,-4 9,2 q-6,4 -9,-2 Z M94,57 q-8,0 -8,6 q7,1 8,-6 Z', GREEN, 1.2);
OWN.sivkurv = () => F('M10,50 L90,50 Q86,84 66,86 L34,86 Q14,84 10,50 Z', '#C79A5B', 2.4) + L('M13,60 L87,60 M18,72 L82,72 M30,50 L34,86 M50,50 L50,86 M70,50 L66,86', '#8A6236', 1.8) + F('M22,50 Q26,30 50,32 Q74,30 78,50 Z', '#DCEBF7', 2) + E(38, 42, 9, 9, '#D9A47C', 1.8) + L('M34,42 l3,1.4 M39.6,42.6 l3,-1.4', OUT, 1.6);
OWN.stjernehimmel = () => R(8, 14, 84, 72, '#2B3A5C', 8, 2.2) + [[24, 30], [44, 24], [66, 32], [80, 24], [30, 52], [52, 46], [74, 54], [20, 72], [44, 70], [64, 74], [82, 72]].map(([x, y], i) => st(x, y, i % 2 ? 3 : 4)).join('');

/* ---------------------------------------------------------------- the past: the school photo of about 1955, the classroom of about 1925, horse and wagon */
/** every colour to the tones of an old photo */
const sepia = (s) => s.replace(/#([0-9A-Fa-f]{6})\b/g, (_, h) => { const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)), l = (r * 0.3 + g * 0.59 + b * 0.11) / 255; return '#' + [[58, 252], [44, 244], [30, 226]].map(([a, z]) => Math.round(a + (z - a) * l).toString(16).padStart(2, '0')).join(''); });
/** a pupil of the 1950s, standing on y: short trousers or skirt, knee socks; o.b braids, o.c cap */
const elev = (x, y, o = {}) => { const S1 = o.skin || '#F0CBAE', h = o.hair || '#6B4A2B', sk = !!o.skirt; return G(x, y, o.s || 1,
  L('M-4.4,-22 L-4.4,-2 M4.4,-22 L4.4,-2', OUT, 6) + L('M-4.4,-22 L-4.4,-12 M4.4,-22 L4.4,-12', S1, 3.8) + L('M-4.4,-11 L-4.4,-2 M4.4,-11 L4.4,-2', '#D9DDE2', 3.8) + E(-5, -1, 4.4, 2.6, OUT, 0) + E(5, -1, 4.4, 2.6, OUT, 0)
  + (sk ? F('M-8,-38 L8,-38 L13,-17 L-13,-17 Z', o.top || '#8A5A6A', 1.6) : F('M-9,-31 L9,-31 L9.6,-18 L1,-18 L0,-24 L-1,-18 L-9.6,-18 Z', '#4C5560', 1.6)) + L('M-9,-44 L-13,-29 M9,-44 L13,-29', OUT, 6) + L('M-9,-44 L-13,-29.6 M9,-44 L13,-29.6', o.top || '#7D93A8', 3.8) + E(-13.4, -27, 2.4, 2.6, S1, 1) + E(13.4, -27, 2.4, 2.6, S1, 1)
  + F('M-9.4,-30 L-9.4,-43 Q-8,-49 0,-49 Q8,-49 9.4,-43 L9.4,-30 Z', o.top || '#7D93A8', 1.6) + (sk ? F('M-5,-48 L0,-43 L5,-48 Z', '#FFFFFF', 1) : L('M-5,-48 L-5,-31 M5,-48 L5,-31', '#4C5560', 2))
  + (o.b ? L('M-9,-60 q-6,8 -3,17 M9,-60 q6,8 3,17', OUT, 5.4) + L('M-9,-60 q-6,8 -3,17 M9,-60 q6,8 3,17', h, 3.4) + E(-12, -43, 2.6, 1.8, '#C8102E', 0.8) + E(12, -43, 2.6, 1.8, '#C8102E', 0.8) : '') + E(0, -59, 9.6, 10.4, S1, 1.6)
  + F(o.b ? 'M-10,-58 Q-11,-72 0,-72 Q11,-72 10,-58 Q6,-66 0,-66.5 Q-6,-66 -10,-58 Z' : 'M-10,-60 Q-11,-72 0,-72 Q11,-72 10,-60 Q7,-65 -3,-66 Q-8,-65 -10,-60 Z', h, 1.4) + E(-3.4, -58.6, 1.1, 1.4, OUT, 0) + E(3.4, -58.6, 1.1, 1.4, OUT, 0) + L('M-3,-53.4 q3,2.4 6,0', '#7A3E32', 1.2)); };
const kittel = (x, y, s = 1) => G(x, y, s, L('M-6,-24 L-6,-2 M6,-24 L6,-2', OUT, 8) + L('M-6,-24 L-6,-3 M6,-24 L6,-3', '#4C5560', 5.4) + F('M-14,-14 L-12,-58 Q-10,-66 0,-66 Q10,-66 12,-58 L14,-14 Z', '#CBB692', 1.8) + F('M-5,-65 L0,-56 L5,-65 Z', '#FFFFFF', 1.2) + L('M0,-58 L0,-15', OUT, 1.4) + L('M0,-63 L0,-57', '#33302B', 3) + L('M-12,-58 L-17,-32 M12,-58 L17,-32', OUT, 8) + L('M-12,-58 L-17,-33 M12,-58 L17,-33', '#CBB692', 5.4) + E(-17.4, -30, 3, 3.2, '#F0CBAE', 1.2) + E(17.4, -30, 3, 3.2, '#F0CBAE', 1.2) + E(0, -78, 11, 12, '#F0CBAE', 1.7) + F('M-11.4,-79 Q-12,-92 0,-92 Q12,-92 11.4,-79 Q8,-86 0,-86.5 Q-8,-86 -11.4,-79 Z', '#7A7A7A', 1.4) + L('M-8,-78 L8,-78', OUT, 1.2) + E(-4.4, -77.6, 3.4, 3.4, 'none', 1.4) + E(4.4, -77.6, 3.4, 3.4, 'none', 1.4) + E(-4.4, -77.6, 1, 1.3, OUT, 0) + E(4.4, -77.6, 1, 1.3, OUT, 0) + L('M-3,-71 q3,1.6 6,0', '#7A3E32', 1.2));
D.skolefoto = () => { const row = (n, x0, dx, y, list) => list.slice(0, n).map((o, i) => elev(x0 + i * dx, y, o)).join('');
  const back = [{ hair: '#C9A55B' }, { skirt: 1, b: 1, hair: '#5A3B24', top: '#A9526A' }, { hair: '#3A2A20', top: '#55708C' }, { skirt: 1, b: 1, hair: '#D9B85F', top: '#5E8C6A' }, { hair: '#8A5A32', top: '#9A8F7A' }, { skirt: 1, hair: '#3A2A20', b: 1, top: '#C98A3A' }, { hair: '#D9B85F', top: '#6C6C8C' }];
  const fr = [{ skirt: 1, b: 1, hair: '#8A5A32', top: '#7C6AA5' }, { hair: '#3A2A20', top: '#A9714A' }, { skirt: 1, b: 1, hair: '#C9A55B', top: '#3E8F8A' }, { hair: '#C9A55B', top: '#7D93A8' }, { skirt: 1, b: 1, hair: '#3A2A20', top: '#B8584A' }];
  return R(1, 1, 438, 238, '#FFFDF6', 2, 2) + sepia(R(12, 12, 416, 216, '#B98A6A', 0, 1.6) + Array.from({ length: 9 }, (_, i) => L(`M12,${34 + i * 14} L428,${34 + i * 14}`, '#A37455', 1.2)).join('') + win(62, 30, 54) + win(196, 30, 54) + win(304, 30, 54) + F('M12,158 L428,158 L428,228 L12,228 Z', '#CDBB96', 1.6)
    + R(60, 150, 290, 9, '#8A6236', 1, 1.8) + L('M76,158 L76,180 M334,158 L334,180', OUT, 5) + row(7, 82, 41, 152, back)
    + R(76, 204, 256, 8, '#8A6236', 1, 1.8) + fr.map((o, i) => elev(104 + i * 50, 222, o)).join('') + R(76, 196, 256, 0.1, 'none', 0, 0) + kittel(388, 222, 1.22)); };
/** the village classroom of about 1925 with letters at the things (Danish names in at) */
D.skolestue = (at = {}) => { const mk = (x, y, n, tx, ty) => (at[n] ? L(`M${x},${y} L${tx},${ty}`, OUT, 1.8) + E(x, y, 11.5, 11.5, '#FFF7D6', 2) + D.TM(x, y + 5.4, at[n], 15.5) : '');
  const pult = (x, y) => F(`M${x - 40},${y} L${x + 40},${y} L${x + 46},${y + 12} L${x - 46},${y + 12} Z`, '#A9774A', 2) + R(x - 42, y + 12, 7, 30, '#8A6236', 0, 1.8) + R(x + 35, y + 12, 7, 30, '#8A6236', 0, 1.8) + R(x - 42, y + 32, 84, 7, '#8A6236', 1, 1.8);
  const ryg = (x, y, h, b, c) => G(x, y, 1.05, F('M-13,20 L-12,-2 Q-10,-10 0,-10 Q10,-10 12,-2 L13,20 Z', c, 1.7) + (b ? L('M-6,-16 q-4,10 -3,20 M6,-16 q4,10 3,20', OUT, 5.4) + L('M-6,-16 q-4,10 -3,20 M6,-16 q4,10 3,20', h, 3.4) : '') + E(0, -20, 10.4, 11, h, 1.7) + E(-10.6, -18, 2, 3, '#F0CBAE', 1) + E(10.6, -18, 2, 3, '#F0CBAE', 1));
  return R(2, 2, 436, 236, '#E9E0C8', 8, 2.4) + F('M2,150 L438,150 L438,230 Q438,238 430,238 L10,238 Q2,238 2,230 Z', '#C49A68', 2)
    + R(150, 24, 140, 74, '#7A5A3C', 2, 2.2) + R(156, 30, 128, 62, '#2F3B3A', 0, 1.4) + D.TM(220, 58, 'Aa  Bb  Cc', 19, '#FFFFFF') + D.TM(220, 82, '7 · 3 = 21', 15, '#FFFFFF')
    + R(330, 18, 84, 62, '#FBF3DC', 1, 2) + L('M324,18 L420,18 M324,80 L420,80', '#7A5A3C', 5) + G(372, 74, 0.66, F('M-30,0 L-30,-18 L-34,-34 L22,-36 L36,-46 L46,-40 L42,-28 L28,-24 L26,0 L18,0 L16,-14 L-20,-14 L-22,0 Z', '#B5734A', 2.4) + F('M-14,-35 q8,14 20,0 Z', '#FFFFFF', 1.4) + E(40, -38, 1.6, 1.8, OUT, 0))
    /* the stove */ + R(30, 6, 13, 66, '#33302B', 0, 1.8) + R(12, 70, 50, 84, '#3A3F45', 3, 2.4) + R(20, 110, 34, 24, '#1F2226', 2, 1.8) + G(37, 132, 0.62, F('M0,0 Q-10,-8 -4,-18 Q-3,-12 0,-12 Q-2,-22 5,-28 Q4,-18 9,-14 Q12,-5 0,0 Z', '#F08A3C', 1)) + R(68, 134, 34, 20, '#8A6236', 1, 1.8) + L('M72,134 l6,-8 M82,134 l4,-10 M92,134 l6,-8', '#8A6236', 5)
    /* the counting frame */ + R(84, 40, 48, 58, 'none', 0, 3.4) + [50, 62, 74, 86].map((y, r) => L(`M86,${y} L130,${y}`, OUT, 1.4) + [0, 1, 2, 3, 4].map((i) => E(92 + i * 6 + (i > 2 - (r % 2) ? 10 : 0), y, 3, 4, [RED, BLUE, GOLD, GREEN][r], 0.9)).join('')).join('')
    + kittel(314, 156, 1.16) + ryg(120, 172, '#C9A55B', 1, '#A9526A') + ryg(158, 172, '#3A2A20', 0, '#55708C') + pult(140, 186) + ryg(232, 172, '#8A5A32', 0, '#5E8C6A') + ryg(270, 172, '#D9B85F', 1, '#7C6AA5') + pult(252, 186)
    /* clogs by the door */ + [[346, 214], [374, 218], [402, 214]].map(([x, y]) => G(x, y, 0.8, F('M-13,6 L-13,-6 Q-6,-8 -2,-4 Q8,-6 14,2 Q14,7 8,7 Z', '#D9A968', 1.8) + E(-7, -5, 5, 2.2, '#7A5A3C', 1.2))).join('')
    + mk(306, 34, 'tavlen', 280, 44) + mk(82, 106, 'kakkelovnen', 58, 96) + mk(70, 22, 'kuglerammen', 88, 42) + mk(394, 100, 'planchen', 384, 76) + mk(374, 186, 'træskoene', 374, 208); };
/** horse and wagon */
OWN.hestevogn = () => D.G(50, 78, 0.98, L('M-28,-20 L10,-20', DW, 3) + F('M-46,-42 L-8,-42 L-12,-22 L-42,-22 Z', WOOD, 2) + L('M-44,-32 L-10,-32', DW, 1.4) + [-38, -16].map((x) => E(x, -12, 10, 10, 'none', 3) + L(`M${x - 10},-12 L${x + 10},-12 M${x},-22 L${x},-2`, OUT, 1.6)).join('') + L('M10,-20 L9,-2 M16,-20 L17,-2 M30,-22 L29,-2 M36,-22 L38,-2', OUT, 5.4) + L('M10,-20 L9,-3 M16,-20 L17,-3 M30,-22 L29,-3 M36,-22 L38,-3', '#8A5A3A', 3.2) + E(23, -26, 17, 9.5, '#8A5A3A', 2) + F('M32,-30 L38,-50 L48,-42 L46,-35 L40,-36 L38,-22 Z', '#8A5A3A', 2) + F('M34,-34 L36,-52 L41,-51 L36,-30 Z', '#3A2A20', 1.2) + E(42.5, -43, 1.2, 1.4, OUT, 0) + L('M7,-28 q-6,4 -4,13', '#3A2A20', 3));
D.G = G;
/** the living room of about 1965 with letters; the room is the Norwegian drawing, the names of the things are Danish */
D.stue65 = (at = {}) => require('./_no-world-2-art.js').stue60({ vedovnen: at['kakkelovnen'], radioen: at['radioen'], fjernsynet: at['fjernsynet'], telefonen: at['telefonen'], melkeflaska: at['mælkeflasken'], platespilleren: at['pladespilleren'] });
/** a timeline 1930-2020, one mark for every ten years; ev = [[year, text]] ('' = an empty box to write in), boxes in turn above and below; o.tom = years left out */
D.tidslinje90 = (ev, o = {}) => { const x = (y) => 40 + (y - 1930) / 90 * 560, box = (t) => { const r = ['']; for (const w of String(t).split(' ')) { if ((r[r.length - 1] + ' ' + w).trim().length > 16) r.push(w); else r[r.length - 1] = (r[r.length - 1] + ' ' + w).trim(); } return r; };
  return L('M16,100 L632,100', OUT, 4) + F('M630,91 L650,100 L630,109 Z', OUT, 1) + Array.from({ length: 10 }, (_, i) => { const y = 1930 + i * 10, big1 = i % 3 === 0; return L(`M${f1(x(y))},${big1 ? 88 : 93} L${f1(x(y))},${big1 ? 112 : 107}`, OUT, big1 ? 3 : 1.8) + ((o.tom || []).includes(y) ? R(x(y) - 24, 114, 48, 24, '#FFFFFF', 3, 1.8) : D.TM(x(y), 131, y, big1 ? 18 : 14)); }).join('')
    + ev.map(([y, t], i) => { const w = 142, X = Math.max(6, Math.min(660 - w - 6, x(y) - w / 2)); return L(`M${f1(x(y))},64 L${f1(x(y))},88`, OUT, 1.8) + R(X, 8, w, 56, t ? ['#FDE6E0', '#E4F0FA', '#FFF6D8', '#E3F3E1'][i % 4] : '#FFFFFF', 5, 1.8) + box(t).map((l, k, T) => D.TM(X + w / 2, 41 - (T.length - 1) * 9 + k * 18, l, 15)).join(''); }).join(''); };
/** the child's own timeline from 0 to 8 years, with four empty boxes at 0, 3, 5 and 8 */
D.minlinje = () => { const x = (y) => 40 + y * 70; return L('M16,100 L632,100', OUT, 4) + F('M630,91 L650,100 L630,109 Z', OUT, 1) + Array.from({ length: 9 }, (_, y) => { const b = [0, 3, 5, 8].includes(y); return L(`M${x(y)},${b ? 88 : 93} L${x(y)},${b ? 112 : 107}`, OUT, b ? 3 : 1.8) + D.TM(x(y), 131, y + ' år', b ? 18 : 14); }).join('') + [0, 3, 5, 8].map((y) => { const w = 134, X = Math.max(6, Math.min(660 - w - 6, x(y) - w / 2)); return L(`M${x(y)},64 L${x(y)},88`, OUT, 1.8) + R(X, 8, w, 56, '#FFFFFF', 5, 1.8); }).join(''); };
/** a small village church as it was built about 800 years ago: stone, small windows high up, no tower */
SC.kirkefoer = () => R(0, 0, 160, 120, SKY, 0, 0) + F('M0,92 Q60,84 160,90 L160,120 L0,120 Z', '#BFDDA0', 1.2) + R(30, 52, 70, 50, '#C9C3B6', 0, 2) + F('M26,54 L36,28 L94,28 L104,54 Z', '#8A7A62', 2) + R(100, 64, 34, 38, '#C9C3B6', 0, 2) + F('M100,65 L100,44 L126,44 L138,65 Z', '#8A7A62', 2) + L('M30,64 L100,64 M30,76 L100,76 M30,89 L100,89 M40,52 L40,64 M58,52 L58,64 M78,52 L78,64 M48,64 L48,76 M68,64 L68,76 M88,64 L88,76 M38,76 L38,89 M80,76 L80,89 M100,78 L134,78 M100,90 L134,90 M112,65 L112,78 M124,78 L124,90', '#9A9384', 1.3) + [66, 86, 112].map((x) => F(`M${x},70 L${x},61 Q${x + 3},56 ${x + 6},61 L${x + 6},70 Z`, '#4A5A66', 1.4)).join('') + F('M42,102 L42,84 Q49,75 56,84 L56,102 Z', '#6B4A2B', 1.6);
/** the same church with a tower and porch of brick, whitewashed */
SC.kirkenu = () => R(0, 0, 160, 120, SKY, 0, 0) + F('M0,92 Q60,84 160,90 L160,120 L0,120 Z', '#BFDDA0', 1.2) + R(56, 56, 62, 46, '#FDFBF4', 0, 2) + F('M52,58 L60,34 L112,34 L122,58 Z', '#C2553F', 2) + R(118, 66, 30, 36, '#FDFBF4', 0, 2) + F('M118,67 L118,48 L140,48 L152,67 Z', '#C2553F', 2) + R(18, 32, 38, 70, '#FDFBF4', 0, 2) + F('M16,34 L16,26 L23,26 L23,18 L30,18 L30,10 L44,10 L44,18 L51,18 L51,26 L58,26 L58,34 Z', '#FDFBF4', 2) + F('M30,52 L30,42 Q33,37 36,42 L36,52 Z M39,52 L39,42 Q42,37 45,42 L45,52 Z', '#4A423A', 1.2) + R(66, 72, 24, 30, '#FDFBF4', 0, 1.8) + F('M63,73 L78,60 L93,73 Z', '#C2553F', 1.8) + F('M72,102 L72,86 Q78,79 84,86 L84,102 Z', '#6B4A2B', 1.6) + [98, 126].map((x) => F(`M${x},90 L${x},74 Q${x + 5},66 ${x + 10},74 L${x + 10},90 Z`, '#8FC3DE', 1.6)).join('');
/** five children of the same age (eight years): different heights, glasses, freckles, a plaster, a hearing aid */
D.otteaar = (no = 0) => { const K5 = [[2, 0.98], [0, 1.16], [5, 0.92], [1, 1.24], [4, 1.06]], o = Array.from({ length: 5 }, (_, i) => K5[(i + no) % 5]); return R(0, 0, 620, 190, '#F3F7EC', 10, 0) + F('M0,158 Q180,148 330,156 T620,152 L620,190 L0,190 Z', '#BFDDA0', 0) + o.map(([v, s], i) => { const x = 70 + i * 120; return `<g transform="translate(${x} 176) scale(${f1(s * 1.86)})">` + kid(v, 0, { y: 0, s: 1 }) + '</g>'; }).join(''); };

/* ---------------------------------------------------------------- work and the summer party of the football club */
OWN.grill = () => L('M34,56 L22,92 M66,56 L78,92 M50,58 L50,92', OUT, 4.4) + F('M16,40 L84,40 Q80,64 50,64 Q20,64 16,40 Z', '#4A525B', 2.2) + L('M14,39 L86,39', OUT, 4) + [30, 46, 62].map((x) => R(x, 29, 12, 8, '#B5613A', 4, 1.6)).join('') + L('M36,22 q-5,-6 0,-11 M52,20 q-5,-6 0,-11 M68,22 q-5,-6 0,-11', '#AEB6BD', 2.6);
OWN.billet = () => rot(50, 50, -10, G(-50, -50, 1, F('M12,32 L88,32 L88,44 Q80,50 88,56 L88,68 L12,68 L12,56 Q20,50 12,44 Z', '#FFE08A', 2.2) + L('M66,33 L66,67', OUT, 1.6) + D.TM(39, 55, 'BILLET', 13.5) + D.TM(76, 55, '7', 14)));
OWN.kost = () => L('M50,8 L50,58', WOOD, 5) + F('M34,58 L66,58 L74,92 L26,92 Z', GOLD, 2.2) + R(34, 54, 32, 8, '#C8102E', 2, 1.8) + L('M38,68 L34,90 M46,68 L44,90 M54,68 L56,90 M62,68 L66,90', '#A97B22', 1.6);
OWN.hoejttaler = () => R(24, 14, 52, 74, '#3F4A56', 5, 2.4) + E(50, 36, 12, 12, '#8A949E', 2) + E(50, 36, 5, 5, OUT, 0) + E(50, 66, 17, 17, '#8A949E', 2) + E(50, 66, 7, 7, OUT, 0) + L('M84,30 q6,10 0,20 M16,30 q-6,10 0,20', TEAL, 2.6);

/* ---------------------------------------------------------------- the feasts of life */
const farv = (s, m) => Object.entries(m).reduce((t, [k, v]) => t.split(k).join(v), s), TOP5 = { '#E98AB0': '#FFFFFF', '#34405A': '#FFFFFF' }, TOP4 = { '#4A7BD0': '#2F3F5E', '#7A5230': '#2F3F5E' }, TOPB = { '#F4C542': '#FFFFFF', '#34405A': '#FFFFFF' }, TOPM = { '#7EC8E3': '#2F3F5E', '#7A5230': '#2F3F5E' };
const nederdel = (x, y, s) => G(x, y, s, F('M-6.4,-25 L6.4,-25 L14,-5 L-14,-5 Z', '#FFFFFF', 1.6));
Object.assign(SC, {
  konf: () => SC.kirkenu() + farv(kid(5, 60, { y: 114, s: 1.02 }), TOP5) + nederdel(60, 114, 1.02) + farv(kid(4, 96, { y: 114, s: 1.08 }), TOP4) + L('M146,114 L146,40', '#EDEDED', 3) + R(120, 42, 25, 17, '#C8102E', 0, 1.2) + R(135, 42, 4, 17, '#FFFFFF', 0, 0) + R(120, 48.5, 25, 4, '#FFFFFF', 0, 0),
  bryl: () => SC.kirkenu() + farv(big(1, 58, { y: 115, s: 0.98 }), TOPB) + nederdel(58, 115, 1.4) + farv(big(3, 98, { y: 115, s: 0.98 }), TOPM) + [[42, 24], [46, 10], [70, 8], [78, 22], [80, 38], [84, 12], [112, 8], [116, 24], [38, 38], [118, 40]].map(([x, y]) => rot(x, y, x * 7, E(0, 0, 2.4, 1.2, '#FFFDF4', 0.8))).join('') + flower(79, 92, '#E98A7C', 0.8),
  gravfoelge: () => R(0, 0, 160, 120, '#E8EEF2', 0, 0) + F('M0,84 Q60,76 160,82 L160,120 L0,120 Z', '#A9CB91', 1.2) + G(118, 100, 1.1, F('M-16,0 L-16,-26 Q-16,-40 0,-40 Q16,-40 16,-26 L16,0 Z', '#B9BEC4', 2) + L('M0,-33 L0,-15 M-6,-26 L6,-26', '#6B7078', 2.4)) + [96, 110, 126, 140].map((x, i) => flower(x, 112 - (i % 2) * 2, [CORAL, '#FFFFFF', GOLD, LILLA][i], 1)).join('') + big(1, 34, { y: 113, s: 0.94, mood: 'trist' }) + kid(2, 66, { y: 113, s: 0.98, mood: 'trist' }),
});
/** the same church then and now, side by side */
D.tokirker = () => [[10, 'kirkefoer', 'før'], [340, 'kirkenu', 'nu']].map(([x, n, t]) => `<g transform="translate(${x} 4) scale(1.9)">` + SC[n]() + R(0, 0, 160, 120, 'none', 0, 1.4) + '</g>' + R(x + 6, 10, t === 'før' ? 52 : 40, 28, '#FFFFFF', 5, 1.8) + D.TM(x + (t === 'før' ? 32 : 26), 30, t, 17)).join('');
