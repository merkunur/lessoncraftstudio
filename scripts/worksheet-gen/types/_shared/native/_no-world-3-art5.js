/**
 * _no-world-3-art5.js: drawings made for the fix round of batch no-world-3: the great auk with its thick, grooved bill, the harebell
 * that hangs from a thin stalk (Campanula rotundifolia), a net pen with salmon, the larva of a mayfly.
 */
'use strict';
const A = require('./_no-world-3-art.js');
const { R, E, L, F, G, OUT, range, OWN } = A;
const W = '#FFFFFF', SEA = '#BFE0EE';
// great auk: head and back black, a large white patch before the eye, a deep bill with pale grooves, legs far back (snl.no/geirfugl)
OWN.geirfugl = () => F('M34,22 Q40,8 54,9 Q63,10 66,17 L88,21 Q95,25 90,34 Q80,37 66,33 Q63,41 66,52 Q71,66 64,78 Q58,88 44,90 L20,95 L25,85 Q17,72 20,56 Q23,42 33,34 Q31,27 34,22 Z', '#2B2927', 2.6)
  + F('M58,37 Q68,54 63,72 Q57,86 43,87 Q50,70 50,56 Q51,43 58,37 Z', W, 1.6) + E(62, 17, 5.4, 4.2, W, 1) + E(53, 20, 2, 2, '#F2D9A8', 0) + E(53, 20, 1.1, 1.1, '#111', 0)
  + L('M75,21 L73,33 M80,22 L78,34 M85,23 L83,34', '#E9E4DA', 1.8) + F('M34,42 Q24,54 29,72 Q38,66 42,50 Q41,43 34,42 Z', '#4A4642', 2)
  + F('M36,89 L33,97 L49,97 L44,89 Z', '#3A3734', 1.6) + L('M38,96 l1,-4 M43,96 l0,-4', '#6B665E', 1.2);
// harebell: thin stalks, the flowers nod
const bell = (x, y, k, r = 0) => G(x, y, k, `<g transform="rotate(${r})">` + F('M-9,2 Q-11,16 -15,25 L-8,22 L-5,28 L0,22 L5,28 L8,22 L15,25 Q11,16 9,2 Q0,-6 -9,2 Z', '#8B8FE0', 2.4) + L('M-3,4 Q-4,14 -5,22 M3,4 Q4,14 5,22', '#6F73C9', 1.6) + L('M-7,2 L-12,-3 M7,2 L12,-3 M0,-2 L0,-6', '#5C8F4A', 2.2) + '</g>');
OWN.blaaklokke = () => L('M52,98 Q50,60 46,34 Q44,16 32,14 Q24,14 23,20', '#5C8F4A', 2.6) + L('M48,46 Q54,26 66,24 Q75,24 76,31', '#5C8F4A', 2.4) + L('M50,66 Q58,54 64,54 Q69,54 70,58', '#5C8F4A', 2.2)
  + bell(23, 22, 1.02, 4) + bell(76, 33, 0.94, -4) + bell(70, 60, 0.62, -2) + L('M51,80 Q40,74 32,62 M51,86 Q62,82 72,86 M52,92 Q42,90 34,86', '#5C8F4A', 2.4);
// a net pen: ring with a rail on the water, the net below, salmon inside
const laks = (x, y, k, f = 1) => `<g transform="translate(${x},${y}) scale(${k * f},${k})">` + F('M-20,0 Q-6,-9 12,-3 L21,-9 L19,0 L21,9 L12,4 Q-6,9 -20,0 Z', '#C3CDD4', 2) + F('M-20,0 Q-6,-9 12,-3 Q-2,-3 -20,0 Z', '#5F7C90', 0) + E(-13, -1, 1.3, 1.3, OUT, 0) + '</g>';
OWN.merd = () => R(2, 2, 96, 96, '#E8F4FA', 6, 0) + F('M2,34 Q14,30 26,34 T50,34 T74,34 T98,34 V92 Q98,98 92,98 H8 Q2,98 2,92 Z', SEA, 0) + F('M12,38 Q14,82 50,88 Q86,82 88,38 Z', '#A9D3E6', 2)
  + range(7, (i) => L(`M${20 + i * 10},40 Q${26 + i * 8},70 ${36 + i * 4.6},${86 - Math.abs(3 - i) * 1.5}`, '#6E95A8', 1)) + [50, 61, 72, 81].map((y, i) => L(`M${14 + i * i * 1.9 + i * 1.6},${y} Q50,${y + 6} ${86 - i * i * 1.9 - i * 1.6},${y}`, '#6E95A8', 1)).join('')
  + laks(36, 53, 0.72) + laks(64, 60, 0.72, -1) + laks(46, 72, 0.66)
  + E(50, 37, 40, 7, 'none', 5) + E(50, 37, 40, 7, 'none', 0) + range(7, (i) => L(`M${14 + i * 12},${i % 6 ? 42 - Math.abs(3 - i) * 0.6 : 38} V${i % 6 ? 28 : 24}`, '#4B5B66', 2)) + L('M14,24 Q50,34 86,24', '#4B5B66', 2);
// larva of a mayfly: six legs, gills along the belly, three tails
OWN.dognfluelarve = () => F('M38,24 Q50,16 62,24 L60,34 H40 Z', '#B58A55', 2.4) + F('M37,34 H63 Q66,46 60,50 H40 Q34,46 37,34 Z', '#A87B48', 2.4) + F('M41,50 H59 Q58,68 52,78 H48 Q42,68 41,50 Z', '#C39A63', 2.4) + range(4, (i) => L(`M42,${55 + i * 6} H58`, '#8A6236', 1.4)) + range(4, (i) => L(`M41,${54 + i * 5} l-7,4 M59,${54 + i * 5} l7,4`, '#8A6236', 2.2))
  + L('M50,78 V97 M48,78 Q42,88 34,95 M52,78 Q58,88 66,95', '#8A6236', 1.8) + L('M38,36 L22,28 L16,34 M37,42 L18,46 L14,54 M40,49 L24,60 L22,68 M62,36 L78,28 L84,34 M63,42 L82,46 L86,54 M60,49 L76,60 L78,68', '#8A6236', 2.4) + L('M43,20 Q38,8 28,6 M57,20 Q62,8 72,6', '#8A6236', 1.6) + E(43, 25, 2.6, 2.6, OUT, 0) + E(57, 25, 2.6, 2.6, OUT, 0);
