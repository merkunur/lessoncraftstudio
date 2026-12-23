/**
 * _no-themes-p-art.js: the drawings of the Norwegian theme year for the youngest children of the barnehage (batch no-themes-p,
 * Daily Teaching System, 2026-12-23), beside those of the Swedish and the Dutch year: the Norwegian flag to colour, vegetable
 * soup, the bun of fastelavn, "Ro, ro til fiskeskjær" and "Så går vi rundt om en enebærbusk". Names begin with "nop_"; they
 * join the tables OBJ and SC of the kit. Everybody in the rowing boat wears a life vest; only an adult irons. Scenes 160 x 120,
 * things 100 x 100.
 */
'use strict';
const A = require('./_sv-p-themes-art.js');
const { R, F, G, L, E, OUT, kid, big, rot, raw } = A;
const S = A.SC, O = A.OBJ;
const K8 = (n) => ((Number(n) % 8) + 8) % 8, GOLD = '#F4C542', RED = '#D9534F', WOOD = '#B07A48', GREY = '#9AA4AE', ORANGE = '#EF8433', GREEN = '#5FAF5B';

/* ---------------------------------------------------------------- the flag of Norway, 22 : 16 (6-1-2-1-12, 6-1-2-1-6), 15 to a part */
const FR = '#BA0C2F', FB = '#00205B';
const flagNO = (w, colour) => raw((colour ? R(0, 0, 330, 240, FR, 0, 0) + R(90, 0, 60, 240, '#FFFFFF', 0, 0) + R(0, 90, 330, 60, '#FFFFFF', 0, 0) + R(105, 0, 30, 240, FB, 0, 0) + R(0, 105, 330, 30, FB, 0, 0)
  : R(0, 0, 330, 240, '#FFFFFF', 0, 0) + L('M90,0 V90 H0 M150,0 V90 H330 M0,150 H90 V240 M330,150 H150 V240', OUT, 2.6) + L('M105,0 V105 H0 M135,0 V105 H330 M0,135 H105 V240 M330,135 H135 V240', OUT, 2.6)) + `<rect x="0" y="0" width="330" height="240" fill="none" stroke="${OUT}" stroke-width="4"/>`, w, Math.round((w * 244) / 334), '-2 -2 334 244', `data-svp-flag="${colour ? 'colour' : 'outline'}"`);

/* ---------------------------------------------------------------- vegetable soup */
const gulrot = (x, y, a, s = 1) => rot(x, y, a, G(0, 0, s, L('M-15,0 l-9,-6 M-15,0 l-11,0 M-15,0 l-9,6', '#4E9A4A', 3.4) + F('M-15,-6 Q-12,-8 -8,-7 L20,-1 Q22,0 20,1 L-8,7 Q-12,8 -15,6 Z', ORANGE, 2.2) + L('M-4,-5 l1,4 M4,5 l1,-4', '#C9641F', 1.4)));
const potet = (x, y, s = 1) => G(x, y, s, E(0, 0, 12, 9.4, '#D9AE62', 2.2) + [[-4, -2], [3, 3], [5, -3]].map(([a, b]) => E(a, b, 0.9, 0.9, '#8B6A3A', 0)).join(''));
const bit = { g: (x, y) => R(x - 5, y - 4, 10, 8, ORANGE, 2, 1.6), p: (x, y) => R(x - 5, y - 5, 10, 9, '#F3DC98', 2, 1.6), u: (x, y) => R(x - 4, y - 5, 8, 10, '#9CCB6B', 3, 1.6) };
const gryte = (inner) => inner + F('M18,40 L82,40 L76,86 Q75,92 68,92 L32,92 Q25,92 24,86 Z', '#C2CAD1', 2.6) + R(12, 34, 76, 10, '#9AA4AE', 4, 2.4) + L('M12,40 L3,40 M88,40 L97,40', OUT, 7);
O.nop_skyll = () => L('M20,8 L52,8 L52,22', OUT, 12) + L('M20,8 L52,8 L52,22', '#C2CAD1', 8) + L('M52,28 L52,50', '#7EC8E3', 6) + F('M8,58 L92,58 Q88,92 50,92 Q12,92 8,58 Z', '#EAF6FA', 2.8) + potet(30, 55) + gulrot(56, 52, -28, 1) + potet(76, 57, 0.95) + F('M10,66 L90,66 Q82,90 50,90 Q18,90 10,66 Z', '#BFE4F2', 0) + L('M20,72 q6,-4 12,0 t12,0 M56,78 q6,-4 12,0', '#FFFFFF', 2.4);
/** two hands of one adult: the left one holds the near end, the knife stands at the far end */
const hender = () => { const S2 = (d, c, w) => L(d, OUT, w + 4) + L(d, c, w), hud = '#C98B5E', erme = '#4A7BD0';
  return F('M58,36 L64,34 L66,70 L60,74 Q56,56 58,36 Z', '#E3E8EC', 2.2) + R(57, 14, 9, 22, '#4A3B32', 3, 2) + S2('M100,2 L80,18', erme, 18) + S2('M78,20 L68,24', hud, 12) + S2('M70,19 L58,20 M70,25 L58,27', hud, 4.6) + S2('M0,14 L14,38', erme, 18) + S2('M16,42 L22,50', hud, 13) + S2('M22,48 L31,52 M20,53 L29,58', hud, 4.8); };
const fjol = () => R(4, 78, 92, 14, '#D9B27C', 5, 2.6);
O.nop_eple = () => fjol() + F('M24,78 Q18,46 46,46 Q74,46 70,78 Z', '#FBEFC8', 2.8) + L('M24,77 Q18,46 46,46 Q74,46 70,77', RED, 4.4) + E(47, 66, 2.2, 4, '#6B4426', 0) + F('M79,78 Q78,66 90,66 L92,78 Z', '#FBEFC8', 2.2) + L('M80,76 Q79,66 90,66', RED, 3.4) + hender();
O.nop_skjaer = () => fjol() + F('M14,76 Q12,56 26,54 L58,58 L60,78 L20,78 Q15,78 14,76 Z', ORANGE, 2.8) + L('M36,56 l1,6 M46,77 l1,-6', '#C9641F', 1.8) + bit.g(74, 73) + bit.p(87, 73) + bit.g(81, 64) + hender();
/** a glass full of water: a ring for every glass that goes in */
/** a pair of mittens without a cord (a cord goes round the neck): used wherever the pages say «vottene» */
O.nop_votter = () => `<g transform="translate(-8 20) scale(.62)">${A.mitten('#5FAF5B', '', false)}</g><g transform="translate(46 20) scale(.62)">${A.mitten('#5FAF5B', '', true)}</g>`;
O.nop_vann = () => F('M24,8 L76,8 L70,90 Q69,95 64,95 L36,95 Q31,95 30,90 Z', '#F2FAFD', 3) + F('M26.4,24 L73.6,24 L68.6,88 Q68,92 63,92 L37,92 Q32,92 31.4,88 Z', '#7EC8E3', 0) + E(50, 24, 23.6, 5, '#BFE4F2', 2) + L('M36,40 L39,78', '#FFFFFF', 3.4);
O.nop_koke = () => R(2, 92, 96, 7, '#4A4A4A', 2, 1.6) + gryte(bit.g(28, 30) + bit.p(42, 27) + bit.u(54, 29) + bit.g(66, 27) + bit.p(76, 31)) + L('M34,18 q-5,-6 0,-12 M50,16 q-5,-6 0,-12 M66,18 q-5,-6 0,-12', GREY, 3);
O.nop_bolle = () => rot(80, 26, 24, R(-3, -26, 6, 44, GREY, 3, 2)) + F('M8,50 L92,50 Q88,90 50,90 Q12,90 8,50 Z', '#4A7BD0', 2.8) + E(50, 50, 42, 13, '#F1C27A', 2.6) + bit.g(32, 50) + bit.p(46, 46) + bit.u(58, 53) + bit.g(68, 47) + bit.p(28, 45) + L('M34,28 q-5,-6 0,-12 M50,26 q-5,-6 0,-12', GREY, 3);
O.nop_buljong = () => R(24, 34, 52, 52, GOLD, 4, 2.8) + F('M24,34 L36,22 L88,22 L76,34 Z', '#F9DE8C', 2.6) + F('M76,34 L88,22 L88,74 L76,86 Z', '#D3A32E', 2.6) + G(50, 60, 1, bit.g(-12, 4) + bit.u(2, -4) + bit.p(12, 6));

/* ---------------------------------------------------------------- the bun of fastelavn: cut, jam, cream, lid with icing sugar */
const halv = () => F('M14,62 Q14,84 34,84 L66,84 Q86,84 86,62 Z', '#D99A4E', 2.6);
const krem = (y) => F(`M12,${y + 14} Q8,${y} 22,${y} Q26,${y - 12} 38,${y - 6} Q50,${y - 18} 62,${y - 6} Q76,${y - 12} 80,${y} Q92,${y} 88,${y + 14} Z`, '#FFFDF5', 2.2);
const syltet = () => F('M14,62 Q16,54 30,55 Q50,48 70,55 Q84,54 86,62 Q82,70 74,66 Q68,74 58,67 Q48,73 38,67 Q28,73 24,66 Q16,69 14,62 Z', '#C4303C', 2.2);
O.nop_sylt = () => halv() + syltet() + E(38, 60, 2, 1.6, '#F2A0A6', 0) + E(60, 59, 2, 1.6, '#F2A0A6', 0);
O.nop_krem = () => halv() + syltet() + krem(44);
O.nop_lokk = () => halv() + syltet() + krem(44) + G(6, 2, 0.88, F('M14,50 Q16,20 50,20 Q84,20 86,50 Z', '#D99A4E', 2.6)) + F('M26,28 Q34,18 50,18 Q66,18 74,28 Q68,26 62,31 Q55,27 49,32 Q42,27 37,31 Q31,27 26,28 Z', '#FFFFFF', 2);

/* ---------------------------------------------------------------- Ro, ro til fiskeskjær */
const sjo = (y) => R(0, 0, 160, 120, '#DDEFF8', 0, 0) + F(`M0,${y - 6} L22,${y - 26} L44,${y - 10} L70,${y - 30} L98,${y - 8} L128,${y - 24} L160,${y - 6} L160,${y + 2} L0,${y + 2} Z`, '#A9BCC9', 0) + R(0, y, 160, 120 - y, '#7EC0E6', 0, 0);
const bolger = (list) => L(list.map(([x, y]) => `M${x},${y} q6,-5 12,0 t12,0`).join(' '), '#FFFFFF', 2.4);
const fisk = (x, y, s, c = '#8FA9BC', a = 0) => rot(x, y, a, G(0, 0, s, F('M12,0 L24,-9 L22,0 L24,9 Z', c, 2) + F('M-16,0 Q-8,-11 6,-9 Q14,-6 14,0 Q14,6 6,9 Q-8,11 -16,0 Z', c, 2.2) + F('M-12,3 Q-2,8 8,6 Q2,9 -4,8 Z', '#E8F0F4', 0) + E(-8, -2, 1.9, 1.9, OUT, 0) + L('M-2,-5 q3,5 0,10', OUT, 1.4)));
/** the rowing boat from the side; people in it are drawn first, the hull hides their legs */
const skrog = (x, y, w) => F(`M${x},${y} L${x + w},${y} Q${x + w - 6},${y + 26} ${x + w - 26},${y + 26} L${x + 26},${y + 26} Q${x + 6},${y + 26} ${x},${y} Z`, '#FFFFFF', 2.4) + L(`M${x + 4},${y + 8} L${x + w - 4},${y + 8}`, RED, 3.4);
const aare = (x, y, a) => rot(x, y, a, R(-2, -26, 4, 50, WOOD, 1, 1.6) + F('M-4,22 L4,22 L5,42 Q0,46 -5,42 Z', '#D9B27C', 1.8));
const VS = () => ({ over: A.vest(1) });
const skjaer = (x, y, s = 1) => G(x, y, s, F('M-30,10 Q-26,-8 -12,-10 Q-4,-22 10,-14 Q24,-12 30,10 Z', '#A7ABB0', 2.4) + L('M-12,-4 q8,-6 16,-2', '#D8DCE0', 2.4) + F('M-30,10 Q-20,5 -8,9 T14,8 T30,10 L30,12 L-30,12 Z', '#FFFFFF', 0));
S.nop_ro = (v) => sjo(62) + skjaer(140, 66, 0.72) + aare(96, 78, -84) + big(K8(v + 2), 74, { s: 0.94, y: 124, mood: 'smile', la: [-7, 10, 2, 16], ra: [8, 9, 13, 16], ...VS() }) + kid(K8(v), 34, { s: 0.98, y: 117, mood: 'open', ...VS() }) + R(0, 88, 160, 32, '#7EC0E6', 0, 0) + aare(98, 84, -42) + skrog(10, 82, 104) + bolger([[4, 114], [66, 115], [130, 88], [124, 108]]);   // everybody sits: the hull hides the legs
S.nop_fisk = () => sjo(40) + skjaer(80, 46, 1.35) + fisk(34, 76, 0.95, '#8FA9BC') + fisk(82, 82, 0.95, '#7FB08A') + fisk(128, 74, 0.95, '#C7A36A') + fisk(56, 104, 0.95, '#C7A36A') + fisk(108, 106, 0.95, '#8FA9BC') + bolger([[4, 58], [132, 56], [72, 64]]);
S.nop_del = (v) => R(0, 0, 160, 120, '#DDEFF8', 0, 0) + R(0, 84, 160, 36, '#D9B27C', 0, 0) + L('M0,96 H160 M0,108 H160', '#C49A62', 1.8) + [[30, 0, '#8FA9BC'], [80, 3, '#7FB08A'], [130, 5, '#C7A36A']].map(([x, q, c]) => kid(K8(v + q), x, { s: 1.08, y: 114, mood: 'smile', la: [-6, 7, -9, 14], ra: [8, 2, 15, -2], ...VS() }) + fisk(x + 15, 56, 0.72, c, 90)).join('');
S.nop_to = (v) => R(0, 0, 160, 120, '#DDEFF8', 0, 0) + R(0, 84, 160, 36, '#D9B27C', 0, 0) + L('M0,96 H160 M0,108 H160', '#C49A62', 1.8) + kid(K8(v + 1), 80, { s: 1.4, y: 116, mood: 'open', la: [-8, 2, -17, -4], ra: [8, 2, 17, -4], ...VS() }) + fisk(48, 44, 1.05, '#8FA9BC', 90) + fisk(112, 44, 1.05, '#8FA9BC', 90) + L('M26,24 l-7,-6 M24,38 h-9 M134,24 l7,-6 M136,38 h9', GOLD, 3.2);

/* ---------------------------------------------------------------- Så går vi rundt om en enebærbusk: the washing */
const rom = (c = '#F4EEF8') => R(0, 0, 160, 120, c, 0, 0) + R(0, 100, 160, 20, '#E3C9A2', 0, 0);
const balje = (x, y, c = '#4A7BD0') => F(`M${x - 30},${y} L${x + 30},${y} L${x + 24},${y + 26} L${x - 24},${y + 26} Z`, c, 2.4) + E(x, y, 30, 7, '#CDEAF5', 2.2);
const skum = (x, y) => [[-20, -2, 6], [-9, -6, 8], [4, -5, 7], [15, -3, 7], [23, 0, 5], [-2, 0, 6]].map(([a, b, r]) => E(x + a, y + b, r, r * 0.86, '#FFFFFF', 1.8)).join('');
const troye = (x, y, s, c) => G(x, y, s, F('M-9,-12 Q0,-7 9,-12 L20,-6 L16,4 L11,2 L11,18 L-11,18 L-11,2 L-16,4 L-20,-6 Z', c, 2.2));
S.nop_vask = (v) => rom() + kid(K8(v), 80, { s: 1.3, y: 112, mood: 'open', la: [-7, 8, -9, 19], ra: [7, 8, 9, 19] }) + balje(80, 80) + skum(80, 80) + [[46, 60, 4], [118, 54, 5], [126, 70, 3.4], [38, 46, 3]].map(([x, y, r]) => E(x, y, r, r, '#E9F7FC', 1.6)).join('');
S.nop_skyll = (v) => rom() + kid(K8(v + 3), 52, { s: 1.3, y: 112, mood: 'smile', turn: 1, la: [-5, 8, 6, 14], ra: [8, 5, 20, 4] }) + balje(106, 84, '#5FAF9B') + L('M106,20 H132 M106,20 V34', OUT, 12) + L('M106,20 H132 M106,20 V34', '#C2CAD1', 8) + L('M106,40 V56', '#7EC8E3', 6) + troye(100, 66, 0.95, GOLD) + L('M92,86 l-2,8 M108,86 l0,8', '#7EC8E3', 3);
S.nop_heng = (v) => R(0, 0, 160, 120, '#DDEFF8', 0, 0) + F('M0,86 Q60,78 160,84 L160,120 L0,120 Z', '#A7CF93', 0) + R(10, 16, 5, 84, WOOD, 1, 2) + R(145, 16, 5, 84, WOOD, 1, 2) + L('M13,22 Q80,32 148,22', OUT, 2.4) + troye(38, 40, 0.92, RED) + troye(124, 40, 0.92, '#4A7BD0') + troye(82, 42, 0.92, GOLD) + [[30, 25], [46, 26], [116, 26], [132, 24], [74, 28], [90, 28]].map(([x, y]) => R(x - 1.6, y - 4, 3.2, 9, '#C99763', 1, 1.2)).join('') + kid(K8(v + 5), 82, { s: 1.12, y: 116, back: true, la: [-7, -6, -8, -16], ra: [7, -6, 8, -16] });
S.nop_stryk = (v) => rom('#FBEDE4') + big(K8(v + 2), 64, { s: 0.98, y: 112, mood: 'smile', turn: 1, ra: [10, 8, 24, 5], la: [-6, 8, 4, 13] }) + L('M50,84 L118,114 M118,84 L50,114', OUT, 5) + L('M50,84 L118,114 M118,84 L50,114', GREY, 2.6) + F('M22,76 L128,76 Q146,78 148,84 L22,84 Z', '#CFE0EE', 2.4) + F('M76,76 L76,71 L118,71 L118,76 Z', GOLD, 2) + F('M80,70 L112,70 Q108,56 92,56 L82,56 Z', '#E2574C', 2.4) + L('M86,56 Q86,47 96,47 L104,50', OUT, 4.4) + L('M122,60 q4,-5 0,-10 M130,62 q4,-5 0,-10', GREY, 2.4);
S.nop_ring = (v) => rom('#F6EDF6') + R(76, 82, 8, 12, '#8B5E3C', 0, 1.8) + ['M80,16 L62,44 L98,44 Z', 'M80,30 L56,64 L104,64 Z', 'M80,48 L50,86 L110,86 Z'].map((d) => F(d, '#3F8F5B', 2.2)).join('') + [[72, 54, RED], [88, 58, GOLD], [80, 38, '#4A7BD0'], [66, 76, GOLD], [92, 78, RED]].map(([x, y, c]) => E(x, y, 3.4, 3.4, c, 1.4)).join('') + [[26, 100, 4, 1], [134, 100, 5, -1]].map(([x, y, q]) => kid(K8(v + q), x, { y, s: 0.92, mood: 'open', la: [-7, 5, -14, 8], ra: [7, 5, 14, 8] })).join('') + [[56, 118, 6], [104, 118, 7]].map(([x, y, q]) => kid(K8(v + q), x, { y, s: 0.92, back: true, la: [-8, 4, -17, 4], ra: [8, 4, 17, 4] })).join('');

const ART = require('./_nl-themes-p-art.js');
module.exports = { flagNO, mask: ART.mask, slinger: ART.slinger };
