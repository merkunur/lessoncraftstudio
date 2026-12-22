/**
 * _sv-world-1-art3.js: the drawings of batch sv-world-1 that the native review (2026-12-22) asked for: what the word says and
 * nothing else (a sow and her piglet, a mare and her foal, wool in a basket, a sheep being shorn, a pancake in the pan), and
 * the scenes about safety as the rule on the same page tells them (the bonfire far away, the child behind the crest of the
 * hill, bathing clothes in the shower). make(H): H = the helpers of _sv-world-1-art.js. Things 100 x 100, scenes 160 x 120.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const { R, E, L, F, G, TX, f1, person, spruce, room, table, OUT } = A;

/* ---------------------------------------------------------------- the figures */
const N1 = '(-?[\\d.]+)', CURL = `<circle cx="${N1}" cy="${N1}" r="${N1}" fill="(#\\w{6})" stroke="${OUT}" stroke-width="1.2"/>`;
const AFRO = new RegExp(`((?:<circle cx="-?[\\d.]+" cy="-?[\\d.]+" r="[\\d.]+" fill="#\\w{6}" stroke="${OUT}" stroke-width="1.2"/>){12})<circle cx="0" cy="${N1}" r="${N1}" fill="(#\\w{6})"/>`, 'g');
/** the big curly hair of the shared figure runs together under the chin and reads as a beard: here it ends at the ears, and
 *  the chin and the neck are free. Works on finished markup, so the shared figure kit stays as it is. */
function trim(svg) {
  return svg.replace(AFRO, (_, ring, cy, big, c) => {
    const r = Number(big) / 1.2, keep = [...ring.matchAll(new RegExp(CURL, 'g'))].filter((m) => Number(m[2]) <= 0).map((m) => m[0]).join('');
    return keep + `<path d="M${f1(-1.05 * r)},${f1(0.26 * r)} Q${f1(-1.25 * r)},${f1(-1.38 * r)} 0,${f1(-1.38 * r)} Q${f1(1.25 * r)},${f1(-1.38 * r)} ${f1(1.05 * r)},${f1(0.26 * r)} Z" fill="${c}"/>`;
  });
}
/** bare feet instead of the dark shoes of the figure */
const bare = (svg, skin) => svg.replace(/(<ellipse cx="[^"]+" cy="[^"]+" rx="4\.8" ry="2\.8") fill="#33302B"\/>/g, `$1 fill="${skin}" stroke="${OUT}" stroke-width="1"/>`);
/** a child in bathing clothes: bare arms, legs and feet */
function swimmer(look, o) { const c = '#2F6FB0', skin = person.skin(look.skin); return bare(person({ age: 'child', ...look, ...o, top: c, bottom: 'shorts', bottomColor: c }).svg.split(`stroke="${c}"`).join(`stroke="${skin}"`), skin); }

/* ---------------------------------------------------------------- animals */
const PIG = '#F2B6B8', PIGD = '#EC9CA0';
const pig = (sow) => F('M6,48 Q6,24 38,25 L62,27 Q82,30 82,52 Q82,71 66,71 L65,88 L56,88 L55,72 L31,72 L30,88 L21,88 L19,70 Q6,66 6,48 Z', PIG, 1.9) + (sow ? [30, 37, 44, 51].map((x) => E(x, 74, 2.4, 3.2, PIGD, 1.1)).join('') : '') +
  E(77, 45, 17, 16, '#F7C6C8', 1.9) + E(90.5, 50, 7, 6.4, PIGD, 1.5) + E(88.4, 50, 1.2, 1.7, OUT, 0) + E(92.8, 50, 1.2, 1.7, OUT, 0) + E(79, 41, 2.1, 2.5, OUT, 0) + F('M72,30 Q60,32 60,46 Q68,46 74,38 Z', PIGD, 1.5) + L('M7,42 q-6,-4 -2,-9 q5,-2 4,4', PIGD, 3);
const HORSE = '#A8693C', MANE = '#4A2E1E';
const horse = (mare) => [['M30,60 L34,76 L31,92 L38,92 L41,76 L40,60 Z'], ['M60,58 L61,76 L60,92 L67,92 L68,76 L68,58 Z']].map(([d]) => F(d, '#8C5530', 1.5)).join('') +
  (mare ? F('M20,42 Q4,46 6,82 Q14,84 17,68 Q22,60 24,50 Z', MANE, 1.6) : F('M20,42 Q10,46 12,62 Q18,62 22,50 Z', MANE, 1.6)) +
  F('M20,48 Q20,36 38,37 Q54,40 62,34 L72,14 L74,6 L79,12 Q90,17 97,31 Q97,39 89,38 L81,32 Q79,42 75,50 Q74,59 68,62 L66,78 L68,92 L60,92 L58,78 L56,64 Q44,67 34,62 L30,78 L31,92 L23,92 L22,78 L24,66 Q19,58 20,48 Z', HORSE, 1.9) +
  (mare ? F('M75,8 Q62,12 59,28 Q56,38 50,44 Q60,50 66,42 Q68,50 73,42 Q74,30 78,20 Z', MANE, 1.4) + F('M76,9 Q83,14 82,24 Q77,20 74,14 Z', MANE, 1.1) : F('M75,8 Q66,12 63,26 Q61,33 57,37 Q64,39 68,32 Q72,24 77,16 Z', MANE, 1.4)) +
  E(83, 21, 1.8, 2.2, OUT, 0) + E(93, 32, 1.2, 1.5, OUT, 0) + ['M23,88 L31,88', 'M60,88 L68,88'].map((d) => L(d, OUT, 1)).join('') + [[27, 90], [64, 90]].map(([x, y]) => R(x - 4, y - 1.5, 8, 4, OUT, 1, 0)).join('');
const small = (s, inner) => G(50, 92, s, `<g transform="translate(-50 -92)">${inner}</g>`);
const WOOL = '#FBF7EC', tuft = (x, y, s) => G(x, y, s, F('M-24,12 Q-34,4 -26,-6 Q-28,-18 -15,-18 Q-8,-29 3,-22 Q15,-28 20,-16 Q32,-12 27,0 Q31,12 19,14 Q8,20 -3,15 Q-14,20 -24,12 Z', WOOL, 1.9) + L('M-15,2 q-1,-8 6,-8 q7,1 5,7 q-3,4 -6,0 M4,-6 q0,-8 7,-7 q6,2 4,8 q-4,3 -6,-1 M0,8 q5,-6 10,-1 M-18,-10 q4,-4 7,0', '#B9AE96', 1.9));

const make = (H) => {
  const { LOOKS, BIG, bird, flameP, candle, box3, torch, rot, C, kid, FWD_R } = H, { RED, GREEN, DGREEN, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, SOIL, NIGHT } = C, lk = (v) => LOOKS[((v % 7) + 7) % 7], SKIN = '#F0C08F';
  const bud = (x, y, a) => rot(x, y, a, F('M-5,0 Q-9,-10 0,-21 Q9,-10 5,0 Z', '#8FBF5E', 1.4) + F('M-5,0 Q-9,-8 -4,-13 Q0,-7 4,-13 Q9,-8 5,0 Z', '#7A5230', 1.3));
  const OWN = {
    /* trees, birds, small animals */
    tallkotte: () => F('M50,33 Q66,36 67,52 Q66,68 50,70 Q34,68 33,52 Q34,36 50,33 Z', '#A5774A', 2) + [[42, 42], [58, 42], [50, 48], [37, 54], [63, 54], [50, 60], [42, 64], [58, 64]].map(([x, y]) => F(`M${x - 7},${y - 2} Q${x},${y + 8} ${x + 7},${y - 2} Q${x},${y - 6} ${x - 7},${y - 2} Z`, '#C99A62', 1.2)).join('') + L('M50,33 L50,25', '#7A5230', 4),
    knoppkvist: () => L('M12,92 Q40,64 86,16', '#8A5A34', 5.4) + bud(86, 17, 42) + bud(58, 46, -22) + bud(66, 39, 100) + bud(34, 71, -18) + bud(42, 63, 104),
    sadesarla: () => `<g transform="translate(3 13) scale(.78)">${bird({ back: '#9AA4AE', belly: '#FFFFFF', cap: '#25262B', bib: '#25262B', cheek: '#FFFFFF', wing: '#6B747E', bar: '#FFFFFF', tailc: '#25262B', tail: 47, drop: -2, thin: true })}<g transform="translate(2 4)">${F('M21.5,33 Q22,23 31,21 Q40,24 41,34 Q38,42 30,42 Q23,40 21.5,33 Z', '#FFFFFF', 0)}${E(29, 30, 2.7, 2.7, '#1E1A18', 0)}${L('M70,54 L116,60', '#FFFFFF', 1.8)}</g></g>`,
    nasselfjaril: () => { const half = F('M49,46 Q34,8 6,16 Q2,40 22,52 Q34,58 49,54 Z', '#E8702A', 1.8) + F('M48,54 Q20,50 14,66 Q14,86 32,86 Q44,80 49,62 Z', '#E8702A', 1.8) + F('M26,14 L34,24 L27,29 L20,16 Z M14,16 L22,30 L15,34 L9,20 Z', '#25262B', 0) + F('M36,25 L41,33 L35,36 L29,28 Z', GOLD, 0) + E(24, 41, 4, 3.4, '#25262B', 0) + F('M48,56 Q32,54 26,62 Q36,70 48,62 Z', '#4A2E1E', 0) + L('M7,17 Q3,38 21,50', '#25262B', 4.4) + L('M15,67 Q15,84 32,84', '#25262B', 4.4) + [[7, 25], [8, 33], [12, 41], [17, 73], [21, 80], [28, 83.6]].map(([x, y]) => E(x, y, 1.9, 1.9, '#5AA7E0', 0)).join('') + E(12, 20, 2.4, 1.8, '#FFFFFF', 0); return half + `<g transform="translate(100 0) scale(-1 1)">${half}</g>` + E(50, 54, 3.6, 19, '#3A2A1C', 1.4) + L('M49,36 Q44,22 38,16 M51,36 Q56,22 62,16', '#3A2A1C', 2); },
    kattrygg: () => { const c = '#A9ABB2', d = '#6B6E78'; return F('M75,52 Q92,46 87,20 Q86,8 94,8 Q101,14 99,30 Q98,54 80,62 Z', c, 1.8) + L('M90,18 l-6,-3 M89,28 l-6,-1 M89,38 l-6,2 M98,20 l4,-3 M98,32 l4,0 M95,44 l5,3', OUT, 2) +
      F('M28,90 L30,64 Q24,52 32,38 Q40,14 56,14 Q74,16 79,42 Q82,56 80,90 L71,90 L69,64 Q62,46 52,48 Q42,52 40,66 L37,90 Z', c, 1.9) + [[33, 32, -60], [38, 22, -42], [45, 15, -22], [53, 12, -4], [61, 13, 14], [68, 19, 36], [74, 28, 52]].map(([x, y, a]) => rot(x, y, a, L('M0,3 L-2,-7 M3,3 L4,-7', OUT, 2))).join('') + L('M46,22 L49,32 M56,20 L57,31 M66,26 L64,36', d, 3.4) +
      E(22, 52, 15, 13, c, 1.9) + F('M12,43 L2,36 L17,39 Z M31,42 L42,37 L27,38 Z', c, 1.6) + L('M12,47 L20,50 M32,47 L25,50', OUT, 2) + E(16.5, 51.5, 1.9, 2.3, OUT, 0) + E(28, 51.5, 1.9, 2.3, OUT, 0) + F('M15,57 Q22,54 29,57 Q28,66 22,66 Q16,66 15,57 Z', '#9B3B34', 1.4) + F('M17.5,56.6 L19,61 L20.6,56.2 Z M23.6,56.2 L25.2,61 L26.8,56.6 Z', '#FFFFFF', 0.6) + L('M6,72 L0,76 M12,76 L8,83', CORAL, 2.6); },
    sugga: () => pig(true), kulting: () => small(0.68, pig(false)), sto: () => horse(true), fol: () => small(0.7, horse(false)),
    /* wool, pancakes */
    ullkorg: () => tuft(50, 38, 1.28) + F('M14,54 L86,54 L77,92 L23,92 Z', WOOD, 2) + [62, 71, 80].map((y, i) => L(`M${16 + i * 2.2},${y} L${84 - i * 2.2},${y}`, '#8A5A34', 1.8)).join('') + [30, 43, 57, 70].map((x) => L(`M${x},56 L${50 + (x - 50) * 0.8},91`, '#8A5A34', 1.6)).join('') + R(10, 50, 80, 8, '#C98F56', 3, 1.8),
    farklipp: () => [24, 34, 56, 66].map((x) => R(x, 72, 6, 19, '#4A4038', 1, 1.2)).join('') + F('M16,60 Q8,52 16,43 Q16,32 28,33 Q36,24 46,31 Q58,24 64,34 Q78,34 75,48 Q82,58 73,66 Q70,77 58,73 Q48,81 38,74 Q24,79 22,69 Q14,68 16,60 Z', WOOL, 1.9) + L('M26,46 q5,-6 9,0 M32,60 q5,-6 9,0 M24,64 q4,-5 7,0', '#B9AE96', 1.8) +
      F('M48,34 Q60,28 66,36 Q76,38 73,50 Q78,56 70,62 Q54,58 48,34 Z', '#F3D9CC', 1.3) + E(12, 40, 9, 11, '#4A4038', 1.8) + F('M19,33 L29,29 L22,39 Z', '#4A4038', 1.3) + E(9, 38, 1.7, 1.9, '#FFFFFF', 0) + tuft(20, 90, 0.42) +
      F('M74,30 L48,48 L52,51 L78,38 Z', '#D8DEE4', 1.5) + F('M78,47 L48,50 L50,54 L80,54 Z', '#D8DEE4', 1.5) + L('M76,34 Q96,26 97,40 Q98,54 79,51', OUT, 6.4) + L('M76,34 Q96,26 97,40 Q98,54 79,51', '#B9C3CC', 3.8) + L('M100,18 L89,34', OUT, 15) + L('M100,18 L89,34', BLUE, 12) + E(86, 41, 9.5, 8.5, SKIN, 1.7) + L('M80,38 q-6,1 -7,5 M81,43 q-6,2 -6,6', SKIN, 4) + L('M79,40 q-5,1 -5,4', OUT, 1.2),
    smet: () => L('M70,8 L55,44', '#8A8F94', 5) + [[-12, 0], [-6, 0], [0, 0], [6, 0]].map(([a]) => L(`M57,40 Q${46 + a * 1.4},50 ${50 + a * 0.4},62`, '#9AA4AE', 2.2)).join('') + F('M8,46 L92,46 Q88,90 50,90 Q12,90 8,46 Z', '#7FB2C8', 2) + E(50, 46, 42, 13, '#5E93AA', 2) + E(50, 48, 37, 10, '#F6D977', 1.4) + L('M28,48 Q38,53 46,49 M62,51 Q70,50 74,46', '#E0B63E', 2.2) + L('M72,4 L58,38', '#5A4A3E', 7) + ['M57,38 Q44,42 50,52', 'M57,38 Q50,46 54,54', 'M57,38 Q60,46 58,54', 'M57,38 Q68,44 62,53'].map((d) => L(d, '#8A929A', 2.4)).join(''),
    pannkakspanna: () => L('M66,46 L97,20', '#5A4A3E', 8) + E(43, 58, 40, 27, '#3F4A56', 2.2) + E(43, 57, 33, 21, '#59646F', 1.2) + E(43, 57, 28, 17.5, '#EDBB5C', 1.8) + [[32, 52, 5, 3], [48, 50, 6, 3.4], [40, 61, 6.4, 3.6], [55, 61, 5, 3], [27, 61, 3.4, 2.2]].map(([x, y, a, b]) => E(x, y, a, b, '#CE8E35', 0)).join('') + L('M30,28 q4,-6 0,-12 M46,24 q4,-6 0,-12', GREY, 2.2),
    /* tools and things that open */
    spadelang: () => R(0, 74, 100, 26, SOIL, 0, 0) + L('M0,74 L100,74', '#6B4426', 2) + L('M40,8 L40,52', '#8A5A34', 6) + R(28, 3, 24, 7, '#8A5A34', 3, 1.6) + F('M26,50 L54,50 L54,76 Q52,88 40,92 Q28,88 26,76 Z', '#B9C3CC', 2) + L('M40,52 L40,80', '#8A929A', 2) + F('M68,-4 L90,-4 L84,30 L70,34 Z', '#4F6D9A', 1.9) + F('M68,28 L86,26 L86,44 Q74,50 48,50 Q44,42 54,39 Q66,38 68,28 Z', '#3F8F5B', 2) + L('M46,49 L86,49', '#2C6A42', 3),
    planteringsspade: () => F('M14,62 L62,62 L56,96 L20,96 Z', '#C9764A', 2) + R(10, 56, 56, 9, '#D98A5E', 2, 1.8) + E(38, 57, 24, 4.5, SOIL, 1.2) + rot(46, 46, 38, F('M-6,-6 L6,-6 L7,8 Q4,18 0,20 Q-4,18 -7,8 Z', '#B9C3CC', 1.8) + R(-2, -13, 4, 8, '#8A929A', 0, 1.2)) + L('M104,2 L76,22', OUT, 17) + L('M104,2 L76,22', BLUE, 14) + E(67, 27, 12, 10, SKIN, 1.8) + L('M58,24 q-5,4 -4,9 M63,33 q-4,3 -4,6', SKIN, 5) + L('M58,23 q-6,4 -5,10', OUT, 1.2),
    ryggsack: () => L('M36,18 Q36,6 50,6 Q64,6 64,18', OUT, 5) + F('M22,30 Q22,14 40,14 L60,14 Q78,14 78,30 L80,84 Q80,92 72,92 L28,92 Q20,92 20,84 Z', TEAL, 2) + R(27, 60, 46, 26, '#238478', 4, 1.6) + F('M22,30 Q22,14 40,14 L60,14 Q78,14 78,30 L78,46 Q50,56 22,46 Z', '#3DB3A4', 1.9) + [36, 64].map((x) => R(x - 3.6, 40, 7.2, 36, '#33302B', 0, 0) + R(x - 7, 50, 14, 14, GOLD, 2, 1.7) + L(`M${x - 4},57 L${x + 4},57`, OUT, 1.8)).join(''),
    spanne: () => R(2, 42, 30, 20, '#3F4A56', 1, 1.6) + R(72, 42, 28, 20, '#3F4A56', 1, 1.6) + R(50, 32, 28, 40, GOLD, 5, 2) + R(56, 44, 14, 16, '#C9971F', 2, 1.2) + F('M24,36 L34,36 L34,42 L46,34 L50,38 L42,48 L50,48 L50,56 L42,56 L50,66 L46,70 L34,62 L34,68 L24,68 Z', '#F7DB84', 1.9) + L('M14,82 L40,82 M40,82 l-7,-5 M40,82 l-7,5', CORAL, 3) + TX(68, 24, 'KLICK', 15, '#5A5F66'),
    kasse: () => L('M30,38 Q28,8 38,8 Q48,8 45,38 M55,38 Q52,8 62,8 Q72,8 70,38', OUT, 7) + L('M30,38 Q28,8 38,8 Q48,8 45,38 M55,38 Q52,8 62,8 Q72,8 70,38', '#CDE9F8', 4.2) + F('M18,34 Q50,44 82,34 L88,88 Q50,98 12,88 Z', '#CDE9F8', 2) + L('M30,50 Q34,66 28,82 M52,50 L52,86 M72,50 Q68,66 75,82', '#8FBBD2', 2),
    /* the tick: a grown-up takes it away with tweezers, close to the skin */
    pincett: () => F('M-2,80 Q50,66 102,82 L102,102 L-2,102 Z', SKIN, 1.8) + L('M22,68 l-6,-6 M22,72 l-8,-1 M34,66 l5,-7 M35,71 l8,-2', '#3F2E26', 1.8) + E(28, 65, 7.5, 9, '#7A3E30', 1.6) + L('M28,73 L28,78', '#3F2E26', 2.6) + [['M86,14 Q56,28 38.5,73', 1], ['M86,14 Q38,14 18.5,72', 1]].map(([d]) => L(d, OUT, 6) + L(d, '#C6CFD6', 3.4)).join('') + L('M106,-2 L88,14', OUT, 24) + L('M106,-2 L88,14', '#4A7BD0', 21) + E(78, 24, 14, 12, SKIN, 1.8) + L('M70,16 Q60,14 52,20', OUT, 9.4) + L('M70,16 Q60,14 52,20', SKIN, 7) + L('M74,34 Q66,40 58,39', OUT, 9.4) + L('M74,33 Q66,40 58,39', SKIN, 7),
    /* the dentist with a mirror and a tooth */
    tandlak: () => person({ ...BIG[2], coat: '#FFFFFF', x: 33, y: 172, s: 1.55, toR: [66, 62], toL: [22, 118] }).svg + F('M66,14 Q74,8 81,13 Q88,8 95,15 Q99,28 92,37 Q91,50 86,50 Q82,49 81,40 Q79,49 75,50 Q69,50 69,37 Q62,28 66,14 Z', '#FFFFFF', 2) + L('M71,18 q3,-4 7,-1', '#B9C9D4', 2) + L('M67,64 L76,52', '#8A929A', 3) + E(79, 48, 6.4, 5.4, '#D8ECF7', 1.6),
    laptop: () => R(17, 16, 66, 46, '#3F4A56', 4, 2) + R(21.5, 20.5, 57, 37, '#CFE8F5', 1, 1) + L('M30,32 L56,32 M30,40 L66,40 M30,48 L48,48', '#6FA3C4', 2.6) + F('M14,64 L86,64 L96,80 L4,80 Z', '#B9C3CC', 2) + F('M22,67 L78,67 L82,73 L18,73 Z', '#7E8791', 0) + R(4, 80, 92, 4, '#8A929A', 2, 1.4),
    ljudbok: () => L('M20,58 Q18,8 50,8 Q82,8 80,58', OUT, 9) + L('M20,58 Q18,8 50,8 Q82,8 80,58', '#E0564F', 6) + R(32, 26, 36, 66, '#3F4A56', 5, 2) + R(35.5, 32, 29, 52, '#E6F3F1', 1, 1) + F('M50,48 Q44,43 38,45 L38,60 Q44,58 50,63 Q56,58 62,60 L62,45 Q56,43 50,48 Z', '#FFFFFF', 1.5) + L('M50,48 L50,62', OUT, 1.2) + F('M46,68 L46,79 L56,73.5 Z', TEAL, 1.2) + R(12, 46, 15, 26, '#E0564F', 6, 1.9) + R(73, 46, 15, 26, '#E0564F', 6, 1.9),
  };
  const face = (v) => kid(v, 24, { y: 124, s: 1.12, turn: 1, mood: 'calm' }), look = L('M38,63 L52,64', CORAL, 2.6, ' stroke-dasharray="4 4"');
  const sko = (x, y, c, s = 1) => G(x, y, s, F('M-9,0 L-9,-10 Q-5,-11 -3,-7 Q3,-4 8,-3 Q11,-1 10,2 L-9,2 Z', c, 1.3) + R(-9.6, 1.4, 20.4, 3, '#FFFFFF', 1, 1.1) + L('M-3,-6 l3,-2 M0.4,-4.6 l3,-2 M3.6,-3.4 l2.6,-1.8', '#FFFFFF', 1.3));
  const jacka = (o, c) => person({ s: 0.47, y: 112, coat: c, ...o }).svg;
  const glas = (x, y) => F(`M${x - 4},${y - 12} L${x + 4},${y - 12} L${x + 3},${y} L${x - 3},${y} Z`, '#CDE9F8', 1.1) + L(`M${x - 3.4},${y - 7} L${x + 3.4},${y - 7}`, '#7FB9DA', 1.4);
  const OSC = {
    /* the child looks through the hole; the lid is shut and the hatch is shut, or the hatch is open and the torch shines in */
    lada0: (v) => room('#EFF3F6') + face(v) + table(16, 84, 122) + box3(48, 42, false) + look,
    lada1: (v) => room('#EFF3F6') + face(v) + table(16, 84, 122) + F('M94,29 L82,34 L106,34 Z', '#FBE9A6', 0) + box3(48, 42, true) + F('M88,24 L81,32 L100,32 L98,24 Z', '#FBE9A6', 0) + look + torch(93, -6),
    /* bathing clothes and bare feet */
    dusch: (v) => R(0, 0, 160, 120, '#E3F0F4', 0, 0) + [30, 60, 90].map((y) => L(`M0,${y} L160,${y}`, '#CFE1E8', 1)).join('') + R(0, 104, 160, 16, '#B9CDD6', 0, 0) + L('M112,104 L112,14 Q112,8 104,8 L90,8', GREY, 4.5) + R(72, 8, 24, 6, GREY, 2, 1.4) + [62, 74, 88, 100].map((x, i) => L(`M${x + 4},20 L${x},${40 + (i % 2) * 8}`, '#6BB4DC', 2.4)).join('') + swimmer(lk(v), { x: 82, y: 111, s: 1.08, la: [-6, -4, -2, -14], ra: [6, -4, 2, -14] }),
    hallskor: (v) => room('#F0ECE2') + R(80, 62, 74, 5, WOOD, 1, 1.4) + R(80, 92, 74, 5, WOOD, 1, 1.4) + R(80, 62, 4, 46, WOOD, 0, 1.2) + R(150, 62, 4, 46, WOOD, 0, 1.2) + sko(118, 57, BLUE) + sko(139, 57, BLUE) + sko(97, 87, GREEN) + sko(118, 87, GREEN) + kid(v, 46, { turn: 1, ra: [9, 3, 25, -1] }) + sko(82, 58, RED, 1.05),
    /* the child stands just before the crest; the car is on the other side, where the child cannot see it */
    backkron: (v) => { const top = 'M-4,112 Q34,106 58,74 Q74,50 90,50 Q106,50 118,74 Q134,104 164,110'; return R(0, 0, 160, 120, '#E4F2FA', 0, 0) + F(top + ' L164,124 L-4,124 Z', '#A9D08E', 0) + L(top, OUT, 11) + L(top, '#8D97A0', 8.6) + rot(134, 88, 52, R(-15, -11, 30, 10, RED, 3, 1.5) + F('M-9,-11 L-6,-19 L7,-19 L11,-11 Z', '#CDE9F8', 1.4) + E(-8, -1, 4, 4, '#3F4A56', 1.2) + E(8, -1, 4, 4, '#3F4A56', 1.2)) + kid(v, 55, { y: 75, s: 0.66, turn: 1 }); },
    /* a small fire far away, the family with jackets on */
    majbrasa: () => R(0, 0, 160, 120, '#3C4A6E', 0, 0) + F('M0,88 Q80,80 160,88 L160,120 L0,120 Z', '#4F6E4A', 0) + [[24, 14], [66, 10], [106, 22], [142, 12]].map(([x, y]) => E(x, y, 1.6, 1.6, '#FFF3B8', 0)).join('') + [[118, 86, 0.36], [98, 85, 0.3]].map(([x, y, s]) => spruce(x, y, s, '#35563F')).join('') + E(145, 101, 17, 4.6, '#7C8A4E', 0) + G(145, 100, 0.74, flameP(0, 0, 1) + flameP(-8, 1, 0.64) + flameP(8, 1, 0.66)) + L('M134,101 L156,97 M134,97 L156,101', '#7A5230', 4.4) + jacka({ ...BIG[1], x: 11 }, 'coral') + jacka({ ...BIG[0], x: 41 }, 'teal') + jacka({ age: 'child', ...LOOKS[0], x: 26, s: 0.52 }, 'red'),
    /* the sun has set: dark blue sky, a last orange edge; the glasses stand on the table */
    iftar: (v) => R(0, 0, 160, 120, '#F3D9C0', 0, 0) + R(54, 6, 52, 36, '#26345C', 0, 0) + R(54, 28, 52, 7, '#7A4E74', 0, 0) + R(54, 33, 52, 5, '#E98A5E', 0, 0) + F('M54,42 L54,38 Q80,35 106,38 L106,42 Z', '#33302B', 0) + [[64, 14], [92, 12], [98, 22]].map(([x, y]) => E(x, y, 1.3, 1.3, '#FFF3B8', 0)).join('') + R(54, 6, 52, 36, 'none', 0, 2) + L('M80,6 L80,42', OUT, 1.6) + R(0, 100, 160, 20, '#D9B98C', 0, 0) + person({ ...BIG[4], x: 26, y: 118, s: 0.82 }).svg + kid(5, 60, { y: 118, s: 0.95 }) + person({ ...BIG[3], x: 134, y: 118, s: 0.82 }).svg + kid(v, 98, { y: 118, s: 0.95 }) + R(8, 82, 144, 8, WOOD, 2, 1.5) + E(80, 80, 17, 5, '#FFFFFF', 1.3) + [[-9, 0], [-4, -4], [2, -1], [8, -3], [0, -6]].map(([a, b]) => E(80 + a, 77 + b, 4, 2.8, '#7A4A2C', 0.9)).join('') + [42, 116].map((x) => E(x, 80, 12, 4, '#E8C48A', 1.2)).join('') + glas(22, 83) + glas(138, 83),
    /* lucia with the crown and the red ribbon, two attendants with tinsel; the candles are held low in front of the body */
    luciakid: (v) => { const glitter = (d) => L(d, '#9AA4AE', 3.6) + L(d, '#F2F5F8', 2.2, ' stroke-dasharray="1.5 2.4"'); return R(0, 0, 160, 120, '#4A5578', 0, 0) + [[32, 0], [128, 2], [80, 4]].map(([x, i]) => { const mid = i === 4, s = mid ? 1.12 : 1, y = 117, hy = y - 56.4 * s, r = 9.6 * s, cy = y - 29 * s, hold = [x, cy]; return person({ age: 'child', ...lk(v + i), top: '#FFFFFF', bottom: 'dress', bottomColor: '#FFFFFF', x, y, s, toL: [x - 1.6, cy], toR: [x + 1.6, cy] }).svg +
      (mid ? F(`M${x - 8},${cy + 5} L${x + 8},${cy + 5} L${x + 8},${cy + 9} L${x - 8},${cy + 9} Z`, RED, 1.1) + L(`M${x + 3},${cy + 9} L${x + 5},${cy + 24}`, RED, 4) + F(`M${x - 10},${hy - 6} Q${x},${hy - 11} ${x + 10},${hy - 6} L${x + 10},${hy - 1.6} Q${x},${hy - 6.4} ${x - 10},${hy - 1.6} Z`, GREEN, 1.2) + [-7.5, -2.5, 2.5, 7.5].map((q) => G(x + q, hy - 8 - (Math.abs(q) < 4 ? 1 : 0), 0.62, candle(0, 0, 13))).join('') : glitter(`M${f1(x - r)},${f1(hy - 3)} Q${x},${f1(hy - 9)} ${f1(x + r)},${f1(hy - 3)}`) + glitter(`M${x - 8},${f1(cy + 7)} L${x + 8},${f1(cy + 7)}`)) + G(hold[0], hold[1] - 2, 0.6, candle(0, 0, 11)); }).join(''); },
  };
  return { OWN, OSC };
};
module.exports = { make, trim, bare };
