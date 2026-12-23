/**
 * _nl-world-2-art5.js: pictures drawn in the fix round of batch nl-world-2 (2026-12-22): what the library shows differently
 * from the word on the page (a blue heron, a beech leaf with a smooth edge, one egg, a Christmas tree with lights, a winter
 * outfit) and what was missing. OWN 100 x 100 units, SC 160 x 120 units. Merged into _nl-world-2-art.js.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const M = require('./_fr-world-1-art.js');
const { SKIN } = require('./_sv-world-k-person.js');
const { R, E, L, F, G, person, sun, cloud, OUT, f1 } = A;
const { kid, big, LOOKS } = B;
const { RED, GREEN, DG, GOLD, WOOD, GREY, WATER, SOIL, SKY, ROAD } = M.C;
const D = require('./_nl-world-2-art.js');
const W1 = '#FFFFFF';
const rot = (x, y, a, inner) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${inner}</g>`;
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const waves = (x, y, n, c = W1, w = 2.4) => L(`M${x},${y} ` + range(n, () => 'q6,-6 12,0 q6,6 12,0 '), c, w);
const doorn = (x, y, a) => rot(x, y, a, F('M-2.4,0 L0,-7 L2.4,0 Z', '#8A4B3A', 1));
const blad3 = (x, y, s, a) => G(x, y, s, rot(0, 0, a, [[-34, 0.82], [34, 0.82], [0, 1]].map(([r, k]) => rot(0, 0, r, G(0, 0, k, F('M0,0 Q-12,-8 -9,-20 L-6,-22 L-5,-28 L0,-34 L5,-28 L6,-22 L9,-20 Q12,-8 0,0 Z', '#4F9A48', 1.8) + L('M0,-2 L0,-28 M0,-12 L-6,-18 M0,-12 L6,-18', '#2F6E33', 1.2)))).join('')));
const bes = (x, y, c, h) => [[0, -7], [-6, -3], [6, -3], [0, 0], [-6, 4], [6, 4], [0, 8]].map(([a, b]) => E(x + a, y + b, 4.4, 4.4, c, 1.3) + E(x + a - 1.4, y + b - 1.4, 1.1, 1.1, h, 0)).join('') + F(`M${x - 7},${y - 9} L${x},${y - 13} L${x + 7},${y - 9} L${x},${y - 7} Z`, '#6FAE58', 1.1);

const OWN = {
  /** what is left of an ice cube in the warmth: a puddle of water seen from above, a small round rest of ice in it */
  /** a beach parasol: a pole in the sand, a striped canopy, the shade under it (the library picture is a rain umbrella with a crook) */
  parasol: () => E(50, 88, 40, 8, '#F0DCA6', 2) + E(56, 88, 20, 4, '#D3BA7C', 0) + L('M50,16 L50,86', '#8A5A34', 4) + F('M8,50 Q12,12 50,12 Q88,12 92,50 Q82,43 71,50 Q61,43 50,50 Q39,43 29,50 Q18,43 8,50 Z', '#F4F0E4', 2.2) + F('M29,50 Q30,20 50,12 Q12,12 8,50 Q18,43 29,50 Z', '#D9442B', 1.8) + F('M50,50 Q61,43 71,50 Q70,20 50,12 Z', '#D9442B', 1.8) + E(50, 11, 3, 3, '#8A5A34', 1.6),
  /** what a skater wears: a helmet and a pair of knee pads */
  helmknie: () => F('M22,40 Q20,8 50,8 Q80,8 80,40 Q66,46 50,45 Q34,46 22,40 Z', '#D3222A', 2.4) + L('M38,14 Q34,26 36,36 M50,11 L50,37 M62,14 Q66,26 64,36', '#7E1218', 3) + L('M28,42 Q34,56 50,56 Q66,56 74,42', OUT, 2.2) + R(46, 53, 8, 6, '#3F4A56', 2, 1.4) + [14, 56].map((x) => R(x, 64, 30, 30, '#3F4A56', 8, 2.2) + E(x + 15, 79, 10, 10, '#F2C14E', 2.2) + L(`M${x + 9},79 L${x + 21},79`, OUT, 1.6) + R(x - 4, 68, 6, 6, '#8C97A3', 1, 1.4) + R(x - 4, 84, 6, 6, '#8C97A3', 1, 1.4) + R(x + 28, 68, 6, 6, '#8C97A3', 1, 1.4) + R(x + 28, 84, 6, 6, '#8C97A3', 1, 1.4)).join(''),
  plas: () => F('M8,62 Q8,46 28,46 Q36,36 54,42 Q76,36 82,50 Q96,56 90,68 Q84,80 64,78 Q48,86 34,78 Q10,80 8,62 Z', '#8CCBEB', 2.2) + L('M20,60 Q24,54 32,53 M66,70 Q76,70 80,64', '#FFFFFF', 2.6) + E(84, 86, 6, 3, '#8CCBEB', 1.8) + E(16, 86, 4, 2.2, '#8CCBEB', 1.6) + F('M38,58 Q37,46 44,43 L58,42 Q66,45 65,56 Q64,64 52,65 Q40,65 38,58 Z', '#E4F5FC', 2) + L('M41,50 Q50,54 62,49 M50,53 L50,63', '#A9D6EA', 1.6),
  /** blauwe reiger: grey back, white neck with black stripes, black crest, yellow-grey bill, long brown-grey legs */
  reiger: () => L('M52,66 L50,94 M60,66 L62,94 M50,94 l-9,1 M50,94 l6,2 M62,94 l-9,1 M62,94 l6,2', '#8C7B62', 3) + F('M40,54 Q42,38 58,38 Q78,40 94,64 Q82,66 74,70 Q48,74 40,54 Z', '#9FAFBC', 2.2) + F('M54,46 Q74,46 94,64 Q80,66 70,66 Q56,62 54,46 Z', '#7F909F', 1.6) + L('M62,52 Q74,54 84,62 M60,57 Q70,60 78,65', '#5E6E7C', 1.6) + F('M42,58 Q36,46 44,36 Q50,28 42,20 L34,22 Q38,30 32,38 Q26,50 34,60 Q40,66 42,58 Z', '#F4F6F7', 2) + L('M38,28 l1,5 M37,37 l-1,5 M35,46 l0,5', '#3A424C', 2) + F('M28,18 Q30,9 40,10 Q48,12 46,20 Q42,27 34,25 Q28,24 28,18 Z', '#F4F6F7', 2) + F('M36,14 Q43,10 48,15 Q56,19 64,19 Q54,22 45,19 Q41,16 36,14 Z', '#25262B', 1) + F('M30,17 L4,22 L30,23 Z', '#D9B24A', 1.8) + E(35, 17, 2.2, 2.2, '#F0C040', 1) + E(35, 17, 1, 1, OUT, 0),
  /** beech leaf: oval, the edge smooth and a little wavy, straight side veins */
  beukenblad: () => rot(50, 50, 24, L('M0,30 L0,48', '#7A8C3A', 3.6) + F('M0,-42 Q14,-33 20,-20 Q27,-8 26,2 Q24,18 14,26 Q7,31 0,33 Q-7,31 -14,26 Q-24,18 -26,2 Q-27,-8 -20,-20 Q-14,-33 0,-42 Z', '#6DB04C', 2.4) + L('M0,-39 L0,32 ' + [[22, 13, 14], [12, 19, 3], [2, 21, -7], [-8, 19, -17], [-18, 13, -26]].map(([y, x, e]) => `M0,${y} L${x},${e} M0,${y} L${-x},${e}`).join(' '), '#3F7F33', 1.6)),
  braamtak: () => L('M4,88 Q34,74 46,46 Q54,26 88,12', '#8A5A48', 5.4) + [[16, 82, -30], [30, 70, 130], [42, 54, -50], [47, 42, 110], [60, 26, -30], [74, 18, 150]].map((d) => doorn(...d)).join('') + blad3(34, 68, 0.62, -64) + blad3(66, 22, 0.7, -8) + L('M44,50 Q58,50 66,56 M52,34 Q70,34 80,44 M40,60 Q48,70 50,76', '#7A8C4A', 2.4) + bes(68, 66, '#3E2A52', '#9484B4') + bes(84, 54, '#3E2A52', '#9484B4') + bes(52, 86, '#C23A4B', '#F0A0A8'),
  kippenei: () => F('M50,12 C66,12 80,40 80,60 C80,80 67,91 50,91 C33,91 20,80 20,60 C20,40 34,12 50,12 Z', '#D9A06B', 2.6) + F('M39,26 Q29,40 29,54 Q35,40 45,26 Z', '#EBC49C', 0),
  mixsiroop: () => F('M26,16 L74,16 L69,90 L31,90 Z', '#F4FAFD', 0) + F('M29,44 L71,44 L69,90 L31,90 Z', '#CFE8F5', 0) + F('M50,20 Q58,32 50,37 Q42,32 50,20 Z', '#D3222A', 1.4) + F('M26,16 L74,16 L69,90 L31,90 Z', 'none', 2.2),
  skeeler: () => F('M34,12 L62,10 L62,40 Q86,46 88,62 L88,68 L30,68 Q26,40 34,12 Z', '#3C8CC8', 2.4) + F('M34,12 L62,10 L62,18 L33,20 Z', '#23262E', 1.6) + L('M44,28 L62,26 M44,38 L64,37 M50,48 L72,45', W1, 3.4) + F('M26,68 L92,68 L88,77 L30,77 Z', '#5B646D', 2) + [33, 50, 67, 84].map((x) => E(x, 84, 8, 8, GOLD, 2) + E(x, 84, 2.6, 2.6, OUT, 0)).join(''),
  step: () => L('M28,18 L40,78', '#5B646D', 5) + L('M16,20 L40,15', '#23262E', 5.4) + F('M36,72 L80,72 L80,79 L36,79 Z', RED, 2.2) + E(35, 84, 10, 10, '#3F4A56', 2) + E(35, 84, 4, 4, '#D5DBE0', 1.4) + E(82, 84, 10, 10, '#3F4A56', 2) + E(82, 84, 4, 4, '#D5DBE0', 1.4),
  winterpak: () => F('M28,40 Q50,30 72,40 L84,72 L74,77 L70,64 L70,94 L30,94 L30,64 L26,77 L16,72 Z', '#2F6FA8', 2.4) + L('M50,46 L50,94', '#1D4E7C', 2.4) + L('M31,58 L69,58 M31,72 L69,72 M31,85 L69,85', '#1D4E7C', 1.8) + F('M32,36 Q50,46 68,36 L70,46 Q50,56 30,46 Z', RED, 2) + F('M56,48 L68,46 L70,68 L58,68 Z', RED, 2) + L('M59,68 l0,5 M63,68 l0,5 M67,68 l0,5 M57,60 L70,59', '#8E1A22', 2) + F('M32,26 Q32,4 50,4 Q68,4 68,26 Z', '#F2C14E', 2.2) + R(29, 22, 42, 10, W1, 4, 2) + E(50, 5, 6, 6, W1, 1.8),
  lichtboom: () => R(44, 82, 12, 12, '#7A5230', 0, 1.8) + F('M50,10 L30,36 L38,36 L20,60 L30,60 L12,84 L88,84 L70,60 L80,60 L62,36 L70,36 Z', '#2F7A4C', 2.2) + L('M37,36 Q50,46 64,38 M29,60 Q48,70 71,60 M20,80 Q50,88 80,78', '#1F5436', 1.8) + [[41, 39], [50, 42], [59, 40], [33, 62], [43, 66], [54, 66], [65, 62], [25, 80], [38, 82], [52, 82], [66, 81], [77, 78]].map(([x, y]) => E(x, y, 5, 5, '#FFE98A', 0).replace('fill="#FFE98A"', 'fill="#FFE98A" fill-opacity="0.35"') + E(x, y, 2.6, 2.6, '#FFE27A', 0)).join('') + F('M50,2 L52.6,8 L59,8.6 L54,12.6 L55.6,19 L50,15.4 L44.4,19 L46,12.6 L41,8.6 L47.4,8 Z', '#FFD94A', 1.4),
};

/** the cyclist from behind on the right-hand side of the road. head 'f': straight on; 'l': the face turned over the left shoulder.
 * Both hands on the handlebar, unless the left arm points out */
const fietser = (x, y, s, head, hand) => {
  const lk = LOOKS[1], skin = SKIN[lk.skin] || '#C98A5A', yh = y - 41 * s;
  const face = ({ r, hy }) => E(f1(-r * 0.2), f1(hy), f1(r * 0.98), f1(r), skin, 1.8) + F(`M${f1(-r * 1.1)},${f1(hy)} l${f1(-r * 0.32)},${f1(r * 0.3)} l${f1(r * 0.36)},${f1(r * 0.1)} Z`, skin, 1.4) + E(f1(-r * 0.62), f1(hy - r * 0.05), 1.7, 2.1, OUT, 0) + L(`M${f1(-r * 0.86)},${f1(hy + r * 0.52)} l${f1(r * 0.34)},${f1(r * 0.04)}`, OUT, 1.6) + F(`M${f1(r * 0.35)},${f1(hy - r * 0.5)} Q${f1(r * 1.1)},${f1(hy)} ${f1(r * 0.5)},${f1(hy + r * 0.85)} Q${f1(r * 0.1)},${f1(hy + r * 0.3)} ${f1(r * 0.35)},${f1(hy - r * 0.5)} Z`, '#6B4426', 1.2) +
    F(`M${f1(-r * 1.3)},${f1(hy - r * 0.28)} Q${f1(-r * 1.2)},${f1(hy - r * 1.5)} ${f1(-r * 0.1)},${f1(hy - r * 1.5)} Q${f1(r * 1.0)},${f1(hy - r * 1.45)} ${f1(r * 0.95)},${f1(hy - r * 0.25)} Z`, '#D3222A', 2) + L(`M${f1(-r * 0.8)},${f1(hy - r * 1.1)} L${f1(-r * 0.62)},${f1(hy - r * 0.6)} M${f1(-r * 0.1)},${f1(hy - r * 1.32)} L${f1(-r * 0.05)},${f1(hy - r * 0.62)} M${f1(r * 0.55)},${f1(hy - r * 1.12)} L${f1(r * 0.5)},${f1(hy - r * 0.6)}`, W1, 1.8);
  const look = { ...lk, age: 'child', x, y: y - 16 * s, s: s * 0.92, back: true, ...(head === 'l' ? { over: face } : { helmet: 'red' }), toL: hand ? [x - 32 * s, y - 50 * s] : [x - 17 * s, yh], toR: [x + 17 * s, yh] };
  return L(`M${f1(x - 18 * s)},${f1(yh)} L${f1(x + 18 * s)},${f1(yh)}`, OUT, 3.6 * s) + R(x - 3 * s, y - 24 * s, 6 * s, 24 * s, '#3F4A56', 3 * s, 1.6) + person(look).svg + R(x - 7 * s, y - 38 * s, 14 * s, 5 * s, OUT, 2 * s, 0) + R(x - 3 * s, y - 34 * s, 6 * s, 32 * s, '#3F4A56', 3 * s, 1.6) + R(x - 4.6 * s, y - 30 * s, 9.2 * s, 6 * s, '#D3222A', 1, 1.4);
};
const weg = () => R(0, 0, 160, 120, '#9CCB7C', 0, 0) + F('M46,0 L114,0 L138,120 L22,120 Z', ROAD, 0) + L('M46,0 L22,120 M114,0 L138,120', W1, 2) + L('M80,2 L80,14 M80,26 L80,42 M80,56 L80,74 M80,90 L80,112', W1, 2.6);
const SC = {
  fkijk: () => weg() + fietser(108, 116, 1.05, 'l', false),
  fhand: () => weg() + fietser(108, 116, 1.05, 'f', true),
  fnog: () => weg() + fietser(108, 116, 1.05, 'l', true),
  /** the bus stop: a post with the sign, a shelter, two children well back from the kerb, the bus comes */
  halte: () => R(0, 0, 160, 66, SKY, 0, 0) + cloud(28, 14, 0.7) + R(0, 60, 160, 26, ROAD, 0, 0) + L('M4,73 h14 M30,73 h14', W1, 2.4) + R(0, 86, 160, 34, '#D8D3C6', 0, 0) + R(0, 84, 160, 5, '#F0ECE0', 0, 1.4) + L('M0,102 L160,102 M26,89 L22,120 M66,89 L64,120 M106,89 L108,120 M146,89 L152,120', '#B9B3A3', 1) +
    G(40, 80, 1, R(-34, -46, 68, 38, '#F2C14E', 5, 2.2) + R(-30, -41, 46, 16, '#CDE9F8', 2, 1.6) + R(20, -41, 11, 28, '#CDE9F8', 2, 1.6) + L('M-14,-41 L-14,-25 M1,-41 L1,-25', OUT, 1.6) + R(-34, -18, 52, 4, '#21468B', 0, 0) + E(-18, -7, 7, 7, '#3F4A56', 2) + E(16, -7, 7, 7, '#3F4A56', 2)) +
    L('M96,12 L96,104', '#5B646D', 4) + R(84, 8, 24, 24, '#F2C14E', 2, 2) + G(96, 20, 0.52, R(-16, -13, 32, 20, '#23262E', 3, 0) + R(-13, -10, 26, 8, '#F2C14E', 1, 0) + E(-8, 8, 4, 4, '#23262E', 0) + E(8, 8, 4, 4, '#23262E', 0)) + R(88, 38, 16, 22, W1, 1, 1.6) + L('M91,43 h10 M91,48 h10 M91,53 h10', '#7A8490', 1.4) +
    kid(0, 122, { y: 117, s: 1, turn: -1, mood: 'smile' }) + kid(2, 145, { y: 118, s: 1, turn: -1, mood: 'smile' }),
  /** the river land: a broad river, wet meadows with sheep, a green dike on each side, a house and an orchard behind it */
  rivierland: () => R(0, 0, 160, 40, SKY, 0, 0) + cloud(122, 13, 0.7) + sun(18, 14, 7) + R(0, 34, 160, 30, '#B7D98C', 0, 0) + G(120, 38, 0.6, R(-16, -14, 32, 14, '#F4E8D0', 0, 2) + F('M-20,-14 L0,-30 L20,-14 Z', '#C0504D', 2)) + [20, 36, 52].map((x) => G(x, 40, 0.42, R(-3, -14, 6, 14, SOIL, 0, 1.6) + E(0, -24, 14, 13, '#5DAA52', 2))).join('') +
    F('M0,58 L0,46 Q4,40 12,40 L148,40 Q156,40 160,46 L160,58 Z', '#5F9E4C', 1.8) + L('M10,42 L150,42', '#E3D9BF', 3) + F('M0,56 L160,56 L160,66 L0,66 Z', '#A6D27E', 0) + F('M0,66 Q80,58 160,66 L160,90 Q80,96 0,90 Z', WATER, 1.8) + waves(16, 84, 2, W1, 1.8) + waves(108, 72, 2, W1, 1.8) +
    G(76, 78, 0.86, F('M-40,0 L38,0 L46,-7 L50,-7 L41,11 L-35,11 Z', '#3F4A56', 2) + R(-33, -7, 50, 7, '#C98A4B', 0, 1.6) + R(21, -19, 15, 19, W1, 1, 1.8) + R(23, -15, 11, 6, '#CDE9F8', 0, 1.2)) + F('M0,90 Q80,96 160,90 L160,102 L0,102 Z', '#A6D27E', 0) + 
    F('M0,120 L0,108 Q4,100 14,100 L146,100 Q156,100 160,108 L160,120 Z', '#5F9E4C', 1.8) + L('M12,102 L148,102', '#E3D9BF', 3.4) + range(12, (i) => L(`M${8 + i * 13},116 l-2,-5 M${8 + i * 13},116 l2,-5`, '#3E7C3A', 1.4)) + [[30, 108], [52, 111], [128, 108]].map(([x, y]) => G(x, y, 0.4, L('M-9,8 L-9,16 M9,8 L9,16', OUT, 3) + E(0, 0, 17, 11, '#F7F2E4', 2.6) + E(-17, -4, 7, 6, OUT, 0))).join(''),
};
module.exports = {};
Object.assign(D.OWN, OWN); Object.assign(D.SC, SC);
