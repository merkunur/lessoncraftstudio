/**
 * _sv-world-2-art.js: the drawings of the Swedish årskurs 2 pages in NO, teknik, SO and idrott (batch sv-world-2,
 * 2026-12-22). OWN holds single things (100 x 100 units), OSC scenes (160 x 120 units); whatever is not here comes from
 * _sv-world-1-art.js, so a page may name a drawing of either file. Strokes, people and backgrounds are the same. Pure
 * functions that return markup.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const { R, E, L, F, G, TX, f1, person, sun, spruce, room, OUT } = A;
const { kid, big, rot, HILLS, UP_R, UP_L, FWD_R, FWD_L, bubble, house, win, flameP, candle } = B;
const { RED, GREEN, DGREEN, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, SOIL, NIGHT } = B.C;
const LEAF = '#4F9C5B', DLEAF = '#2F7A4A', ICE = '#D6ECF7', SAND = '#EFD9A6', BARK = '#8A6242';
const leaf = (x, y, a, s = 1, c = LEAF) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0,0 Q9,-10 0,-24 Q-9,-10 0,0 Z" fill="${c}" stroke="${OUT}" stroke-width="1.3" stroke-linejoin="round"/><path d="M0,-2 L0,-19" stroke="#CFE8CF" stroke-width="1" fill="none"/></g>`;
const berry = (x, y, r, c, hi = '#FFFFFF') => E(x, y, r, r, c, 1.4) + E(x - r * 0.32, y - r * 0.35, r * 0.24, r * 0.24, hi, 0);
const arrow = (x1, y1, x2, y2, c = CORAL, w = 3.4, h = 8) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${f1(x2 + h * Math.cos(a + d))},${f1(y2 + h * Math.sin(a + d))}`; return L(`M${x1},${y1} L${x2},${y2} M${p(2.5)} L${x2},${y2} L${p(-2.5)}`, c, w); };
const wave = (y, c = '#FFFFFF') => [8, 44, 80, 116].map((x) => L(`M${x},${y} q7,-5 14,0 q7,-5 14,0`, c, 2)).join('');
/* a spruce cone lying across the box: scales = how far along it is still covered */
const cone = (x, y, a, scales) => `<g transform="translate(${x} ${y}) rotate(${a})">` + F('M-38,0 Q-30,-15 0,-15 Q30,-13 39,0 Q30,13 0,15 Q-30,15 -38,0 Z', scales === 1 ? '#A8713F' : '#C79A66', 1.8) + scales + '</g>';
/* people in the water, seen from the side: the water covers what is under the surface */
const POOL = (top = 52) => R(0, 0, 160, 120, '#E3F0F4', 0, 0) + R(0, top, 160, 120 - top, WATER, 0, 0) + L(`M0,${top} L160,${top}`, '#5FA9D0', 2);
/* the pool seen from above: nothing is hidden */
const TOPVIEW = (edge) => R(0, 0, 160, 120, WATER, 0, 0) + wave(16) + wave(104) + L('M14,40 q7,-5 14,0 q7,-5 14,0 M118,82 q7,-5 14,0 q7,-5 14,0', '#FFFFFF', 2) + (edge ? R(0, 0, 20, 120, '#CFDCE2', 0, 1.6) : '');
const veil = (d) => `<path d="${d}" fill="${WATER}" fill-opacity="0.62"/>`;
const swim = { bottom: 'shorts', bottomColor: 'coral', top: 'coral' };
/** a figure that lies along the surface: head to the left; face = 'up' | 'side' */
/** a swimmer: no shoes in the water, the feet have the skin colour and an outline */
const swimmer = (o) => { const d = person(o), skin = /<circle [^>]*fill="(#\w+)"[^>]*data-sk-hand/.exec(d.svg)[1]; return { ...d, svg: d.svg.replace(/(<ellipse [^>]*ry="[\d.]+") fill="#3A3530"\/>/g, (m, a) => `${a} fill="${skin}" stroke="#3A3530" stroke-width="1.2"/>`) }; };
const lying = (v, x, y, o = {}) => rot(x, y, o.a === undefined ? -90 : o.a, swimmer({ age: 'child', ...B.LOOKS[((v % 7) + 7) % 7], ...swim, x: 0, y: 33, s: 1, ...o }).svg);
const tin = (x, y, s, c = '#F4F1EA') => G(x, y, s, F('M-13,-15 L13,-15 L10,15 L-10,15 Z', c, 1.7) + E(0, -15, 13, 3.4, '#FFFFFF', 1.5) + L('M-12,-4 L12,-4', RED, 3));
const pot = (x, y, w, c, kind) => { // kind: 'gron' | 'vissen' | 'blek'
  const g = kind === 'gron' ? '#4F9C5B' : kind === 'blek' ? '#E3E08A' : '#B09A5C';
  const stems = [-0.3, -0.1, 0.1, 0.3].map((k, i) => { const X = x + k * w, tall = kind === 'gron' ? 17 : kind === 'blek' ? 23 : 7, lean = kind === 'vissen' ? 7 * (i % 2 ? 1 : -1) : kind === 'blek' ? 5 * (i % 2 ? 1 : -1) : 0; return L(`M${f1(X)},${y - 16} Q${f1(X)},${y - 16 - tall * 0.6} ${f1(X + lean)},${f1(y - 16 - tall + (kind === 'vissen' ? 5 : 0))}`, g, 2) + E(X + lean - 2.4, y - 17 - tall + (kind === 'vissen' ? 5 : 0), 2.8, 1.9, g, 0.7) + E(X + lean + 2.4, y - 17 - tall + (kind === 'vissen' ? 5 : 0), 2.8, 1.9, g, 0.7); }).join('');
  return stems + F(`M${x - w / 2},${y - 17} L${x + w / 2},${y - 17} L${x + w / 2 - 4},${y + 4} L${x - w / 2 + 4},${y + 4} Z`, c, 1.7) + E(x, y - 17, w / 2 - 1, 3, '#6E4A2E', 1.2);
};

const OWN = {
  /* berries: the plant as it stands in the forest */
  lingon: () => L('M50,94 Q48,60 54,26', BARK, 2.6) + [[50, 84, -70], [50, 80, 72], [49, 66, -62], [50, 62, 64], [51, 48, -56], [52, 44, 60], [54, 28, -20], [54, 28, 28]].map(([x, y, a], i) => leaf(x, y, a, 0.95, i % 2 ? '#3F8F5B' : DLEAF)).join('') + [[64, 60], [74, 66], [66, 72], [77, 77], [69, 83]].map(([x, y]) => berry(x, y, 6, '#D6353B')).join('') + L('M56,52 Q66,52 70,60', BARK, 1.8),
  hjortron: () => L('M48,96 Q46,70 52,44', '#7B8F4A', 3) + F('M46,86 Q22,92 12,76 Q18,72 14,62 Q24,64 28,56 Q36,62 42,58 Q44,72 46,86 Z', LEAF, 1.6) + F('M50,80 Q70,88 86,74 Q80,68 84,58 Q74,60 68,54 Q60,60 54,62 Z', DLEAF, 1.6) + L('M46,84 L20,68 M44,76 L34,62 M52,78 L78,64 M56,72 L68,60', '#CFE8CF', 1.1) + F('M36,42 Q30,46 28,54 L52,46 L76,54 Q72,46 66,42 Z', '#8CB05A', 1.4) + [[42, 38], [52, 40], [62, 37], [37, 28], [47, 28], [57, 28], [67, 27], [43, 18], [53, 17], [62, 18]].map(([x, y]) => berry(x, y, 7.2, '#F2A33A', '#FFE3AE')).join(''),
  smultron: () => L('M46,94 Q44,70 30,48 M46,94 Q50,66 68,46 M46,94 Q58,80 74,80', '#6E9A4A', 2.4) + [[20, 44, -36], [30, 40, 0], [40, 46, 36]].map(([x, y, a]) => leaf(x + 4, y + 8, a, 1.15)).join('') + [[62, 48, 0.62], [78, 82, 0.66]].map(([x, y, s]) => G(x, y, s, F('M-13,-4 Q-14,14 0,26 Q14,14 13,-4 Q0,-10 -13,-4 Z', RED, 2) + [[-6, 4], [4, 2], [-2, 12], [6, 11]].map(([a, b]) => E(a, b, 1.3, 1.8, GOLD, 0)).join('') + F('M-14,-5 L-6,-8 L0,-15 L6,-8 L14,-5 L4,-1 L0,-5 L-4,-1 Z', LEAF, 1.6))).join('') + G(80, 40, 0.8, [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-9" rx="6" ry="7" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.4" transform="rotate(${a})"/>`).join('') + E(0, 0, 4.6, 4.6, GOLD, 1.2)) + L('M72,56 Q74,48 78,46', '#6E9A4A', 2),
  hallon: () => L('M50,96 Q46,60 34,18', '#B98A5E', 3) + [[48, 78], [46, 62], [41, 40]].map(([x, y]) => L(`M${x},${y} l-5,-2 M${x + 1},${y + 7} l5,-2`, '#8A5A34', 1.4)).join('') + [[44, 50, -78, 1.25], [36, 26, -50, 1.1], [36, 24, 20, 1.15], [47, 72, 74, 1.2], [44, 50, 44, 1.2]].map(([x, y, a, s]) => leaf(x, y, a, s)).join('') + [[74, 44, 1], [62, 78, 0.9]].map(([x, y, s]) => G(x, y, s, [[-6, -4], [2, -6], [9, -3], [-8, 4], [0, 3], [8, 5], [-4, 11], [4, 12]].map(([a, b]) => berry(a, b, 5.6, '#D8436A', '#F7C1D0')).join('') + F('M-10,-9 L0,-14 L11,-8 L4,-5 L0,-8 L-4,-5 Z', LEAF, 1.2))).join('') + L('M46,56 Q62,44 72,34 M48,80 Q54,74 60,68', '#B98A5E', 2),
  liljekonvalj: () => F('M46,96 Q10,72 22,16 Q46,36 48,94 Z', DLEAF, 1.8) + F('M50,96 Q88,70 74,22 Q52,44 48,94 Z', LEAF, 1.8) + L('M46,90 Q30,60 25,28 M50,90 Q68,60 71,34', '#CFE8CF', 1.2) + L('M49,94 Q52,60 58,20', '#6E9A4A', 2.4) + [[60, 30], [49, 42], [62, 50], [48, 58]].map(([x, y], i) => L(`M${i % 2 ? 54 : 55},${y - 7} L${x},${y - 4}`, '#6E9A4A', 1.6) + berry(x, y + 2, 6.2, '#E2542B')).join(''),
  trolldruva: () => L('M50,96 Q50,60 54,22', '#6E9A4A', 3) + [[50, 80, -72, 1.35], [50, 80, 72, 1.35], [50, 66, -46, 1.3], [50, 66, 50, 1.3]].map(([x, y, a, s]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">` + F('M0,0 L7,-4 L5,-9 L11,-12 L6,-17 L7,-22 L0,-28 L-7,-22 L-6,-17 L-11,-12 L-5,-9 L-7,-4 Z', LEAF, 1.2) + L('M0,-2 L0,-22', '#CFE8CF', 0.9) + '</g>').join('') + [[54, 16], [46, 23], [62, 23], [47, 34], [61, 34], [54, 42], [54, 28]].map(([x, y]) => berry(x, y, 6.4, '#2B2A33', '#AEB2C8')).join(''),
  /* who has been here */
  kottmus: () => cone(50, 50, -14, F('M12,-15 Q32,-13 39,0 Q32,13 12,15 Q18,0 12,-15 Z', '#A8713F', 1.5) + L('M20,-12 Q24,-4 20,4 M28,-10 Q32,0 28,10', '#6E4A2E', 1.5) + [-28, -20, -12, -4, 4].map((x) => L(`M${x},-8 q3,3 0,6 M${x + 3},2 q3,3 0,6`, '#A07743', 1.3)).join('') + E(-37, 0, 3.4, 8, '#E6CBA0', 1.2)),
  kottekorre: () => cone(48, 50, -14, F('M16,-15 Q32,-13 39,0 Q32,13 16,15 Q22,0 16,-15 Z', '#A8713F', 1.5) + [[-30, -11, -36, -18], [-20, -13, -25, -21], [-10, -14, -13, -23], [0, -14, 0, -22], [-26, 12, -33, 19], [-15, 14, -19, 22], [-4, 15, -6, 23], [6, 14, 8, 21]].map(([a, b, c, d]) => L(`M${a},${b} L${c},${d}`, '#A07743', 2)).join('') + F('M-38,0 L-49,-3 L-41,-6 L-48,-10 L-36,-9 Z', '#E6CBA0', 1.2) + [-24, -14, -4, 6].map((x) => L(`M${x},-7 l3,5 M${x + 2},4 l3,5`, '#8A6242', 1.4)).join('')),
  kotthack: () => cone(50, 50, -14, [[-28, -10], [-16, -13], [-4, -14], [8, -14], [20, -12], [-26, 10], [-14, 13], [-2, 14], [10, 14], [22, 11]].map(([x, y], i) => F(`M${x - 5},${y} L${x + (i % 2 ? 7 : -3)},${y + (y < 0 ? -13 : 13)} L${x + 5},${y} Z`, i % 3 ? '#A8713F' : '#8A5A34', 1.3)).join('') + L('M-26,0 l6,3 M-12,-3 l6,4 M4,2 l6,-4 M18,-1 l6,3', '#6E4A2E', 1.7)),
  stubbhal: () => R(0, 84, 100, 16, '#A9C98A', 0, 0) + F('M24,90 L30,28 L38,18 L46,26 L54,14 L64,24 L72,30 L78,90 Z', '#9A7350', 2) + L('M36,34 L34,84 M64,34 L68,84', '#7A5638', 1.6) + E(51, 54, 11, 17, '#4A3422', 1.8) + [[22, 92], [34, 95], [60, 94], [76, 93], [86, 96], [48, 96]].map(([x, y], i) => F(`M${x},${y} l9,${i % 2 ? -3 : 1} l-1,4 l-8,0 Z`, '#E3C08E', 1)).join(''),
  harplutt: () => R(0, 58, 100, 42, '#B7CF95', 0, 0) + [[28, 70], [40, 62], [52, 72], [66, 64], [74, 76], [46, 84], [32, 84], [60, 86]].map(([x, y]) => E(x, y, 6, 5.4, '#9A7B4F', 1.4) + L(`M${x - 3},${y - 1} l3,2`, '#6E5432', 1)).join('') + L('M10,58 l3,-14 M14,58 l-3,-10 M88,60 l-2,-14 M84,60 l5,-9', LEAF, 2.2),
  algplutt: () => R(0, 52, 100, 48, '#B7CF95', 0, 0) + [[30, 78, 10], [46, 70, -20], [62, 76, 30], [38, 62, 60], [54, 58, 0], [70, 63, -30], [46, 86, 15], [64, 90, -10], [80, 80, 40]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">${E(x, y, 9.6, 6.4, '#6B4A2E', 1.5)}${E(x - 3, y - 2, 2.4, 1.2, '#A07C56', 0)}</g>`).join('') + L('M12,52 l3,-14 M16,52 l-3,-9', LEAF, 2.2),
  bavertrad: () => R(0, 86, 100, 14, '#A9C98A', 0, 0) + F('M32,-4 L68,-4 L66,38 L54,56 L66,74 L70,92 L30,92 L34,74 L46,56 L34,38 Z', '#9A7350', 2) + F('M34,38 L66,38 L54,56 L66,74 L34,74 L46,56 Z', '#F0D9AE', 1.7) + L('M39,44 L48,44 M52,48 L60,44 M42,67 L50,65 M54,69 L62,70 M46,51 L52,51', '#C79A66', 1.6) + [[16, 92], [26, 95], [74, 94], [84, 91]].map(([x, y]) => F(`M${x},${y} l9,-2 l-1,4 l-8,1 Z`, '#F0D9AE', 1)).join(''),
  /* the body inside */
  lungor: () => R(46, 6, 8, 28, '#E8A9A0', 3, 1.6) + L('M50,32 L38,44 M50,32 L62,44', '#C9776B', 4) + F('M42,30 Q18,34 14,70 Q14,90 30,86 Q46,82 44,62 Z', '#F0AFA6', 1.9) + F('M58,30 Q82,34 86,70 Q86,90 70,86 Q54,82 56,62 Z', '#F0AFA6', 1.9) + L('M38,46 L28,56 M34,50 L32,66 M62,46 L72,56 M66,50 L68,66', '#C9776B', 2),
  magsack: () => F('M40,4 L50,4 L50,24 Q64,14 78,26 Q92,46 74,70 Q58,90 34,84 L22,92 L16,84 L28,72 Q44,72 48,58 Q42,44 40,28 Z', '#E9A79B', 2) + L('M56,34 Q70,36 70,50 M54,46 Q62,50 58,64', '#C9776B', 2),
  tarmar: () => L('M22,80 L22,26 Q24,16 38,18 L64,18 Q78,16 78,28 L78,74 Q76,86 60,84 L54,92', '#C9776B', 16) + L('M22,80 L22,26 Q24,16 38,18 L64,18 Q78,16 78,28 L78,74 Q76,86 60,84 L54,92', '#F0B9A8', 12.4) + L('M38,36 L60,34 Q66,40 58,44 L40,46 Q34,52 42,55 L60,54 Q66,60 58,64 L40,66 Q36,72 44,75', '#C9776B', 9.4) + L('M38,36 L60,34 Q66,40 58,44 L40,46 Q34,52 42,55 L60,54 Q66,60 58,64 L40,66 Q36,72 44,75', '#F6D0BF', 6.2),
  /* the moving card */
  pasnit: () => E(50, 28, 22, 11, GOLD, 2) + E(45, 25, 7, 3, '#FBE9A6', 0) + F('M44,38 L49,38 L36,90 L29,88 Z', '#E0B23A', 1.7) + F('M51,38 L56,38 L71,88 L64,90 Z', '#E0B23A', 1.7),
  remsa: () => `<g transform="rotate(-18 50 50)">${R(8, 40, 84, 20, '#C98F56', 3, 2)}${E(24, 50, 3.4, 3.4, '#FFFFFF', 1.6)}${E(76, 50, 3.4, 3.4, '#FFFFFF', 1.6)}</g>`,
  /* the dance program */
  stegh: () => F('M22,30 Q34,24 38,40 L38,58 Q28,64 20,58 Z', BLUE, 1.8) + R(20, 63, 18, 13, BLUE, 5, 1.8) + arrow(50, 52, 86, 52, CORAL, 6, 14),
  stegv: () => F('M78,30 Q66,24 62,40 L62,58 Q72,64 80,58 Z', BLUE, 1.8) + R(62, 63, 18, 13, BLUE, 5, 1.8) + arrow(50, 52, 14, 52, CORAL, 6, 14),
  hoppsteg: () => arrow(50, 74, 50, 16, CORAL, 6, 14) + F('M18,66 Q28,60 32,74 L32,86 Q24,92 16,86 Z', BLUE, 1.6) + F('M82,66 Q72,60 68,74 L68,86 Q76,92 84,86 Z', BLUE, 1.6) + L('M12,94 L88,94', GREY, 3),
  /* staying well, protecting the senses */
  horselkapa: () => L('M18,56 Q16,12 50,12 Q84,12 82,56', '#3F4A56', 7) + L('M18,56 Q16,12 50,12 Q84,12 82,56', '#8E99A6', 3) + R(8, 46, 20, 38, RED, 8, 2) + R(72, 46, 20, 38, RED, 8, 2) + R(26, 50, 8, 30, '#3F4A56', 4, 1.6) + R(66, 50, 8, 30, '#3F4A56', 4, 1.6),
  skyddsglas: () => F('M8,40 Q28,32 48,42 L52,42 Q72,32 92,40 L90,62 Q74,74 56,62 L50,54 L44,62 Q26,74 10,62 Z', '#CFEAF6', 2.4) + L('M8,42 L2,36 M92,42 L98,36', '#3F4A56', 4) + L('M22,44 L32,58 M66,44 L76,58', '#FFFFFF', 3),
  handskar: () => ['0', '46'].map((x) => `<g transform="translate(${x} 0)">` + F('M12,92 L12,58 Q6,48 8,42 Q14,40 18,50 L18,24 Q22,18 25,24 L26,20 Q30,14 33,20 L34,24 Q38,20 40,26 L42,58 L40,92 Z', GREEN, 1.8) + R(10, 78, 33, 14, '#3F8F5B', 2, 1.5) + '</g>').join(''),
  bonor: () => F('M14,42 L86,42 Q84,84 50,84 Q16,84 14,42 Z', TEAL, 2) + E(50, 42, 36, 10, '#5A3626', 1.8) + [[30, 40], [42, 36], [54, 40], [66, 37], [40, 44], [60, 45], [74, 42]].map(([x, y], i) => `<g transform="rotate(${i * 37 % 90 - 40} ${x} ${y})">${E(x, y, 6.4, 3.8, i % 3 ? '#9E4B3A' : '#7A3428', 1)}</g>`).join(''),
  linser: () => F('M14,42 L86,42 Q84,84 50,84 Q16,84 14,42 Z', '#8E6CC5', 2) + E(50, 42, 36, 10, '#E08A3C', 1.8) + [[28, 41], [36, 37], [45, 42], [52, 36], [60, 42], [68, 38], [74, 43], [40, 46], [55, 47]].map(([x, y]) => E(x, y, 3.8, 2.6, '#F2A95C', 0.8)).join(''),
  havredryck: () => F('M24,28 L38,12 L74,12 L74,92 L24,92 Z', '#EFE6D2', 2) + F('M24,28 L38,12 L74,12 L62,28 Z', '#D9C79E', 1.6) + R(62, 28, 12, 64, '#DCCDA8', 0, 1.4) + TX(43, 54, 'HAVRE', 11) + TX(43, 67, 'DRYCK', 10) + L('M34,84 Q36,76 34,72 M42,84 Q44,76 42,72 M50,84 Q52,76 50,72', '#B99A5C', 2.2),
  /* melting and setting */
  smorfast: () => E(50, 78, 42, 9, '#FFFFFF', 1.8) + F('M26,54 L62,54 L74,46 L40,46 Z', '#FBE38A', 1.7) + F('M26,54 L62,54 L62,76 L26,76 Z', '#F7D452', 1.7) + F('M62,54 L74,46 L74,68 L62,76 Z', '#E8C03A', 1.7),
  smorsmalt: () => E(50, 74, 42, 11, '#FFFFFF', 1.8) + F('M20,72 Q26,62 44,65 Q62,60 78,68 Q84,78 62,79 Q38,84 20,72 Z', '#F7D452', 1.5) + L('M32,71 Q42,67 52,70', '#FDF2B8', 2.4) + L('M34,48 q5,-7 0,-14 M50,46 q5,-7 0,-14 M66,48 q5,-7 0,-14', '#E9A07A', 2.6),
  isbit: () => F('M18,40 L46,26 L82,38 L82,72 L54,88 L18,74 Z', ICE, 2) + L('M18,40 L54,52 L82,38 M54,52 L54,88', '#7FB4D2', 1.8) + L('M28,54 L28,66 M64,56 L74,50', '#FFFFFF', 3),
  vattenpol: () => F('M10,70 Q18,56 40,60 Q56,52 74,60 Q94,62 90,76 Q70,90 44,84 Q14,86 10,70 Z', WATER, 2) + L('M28,72 q7,-5 14,0 M54,70 q7,-5 14,0', '#FFFFFF', 2.4) + E(50, 40, 5, 5, WATER, 1.4) + F('M45,38 L50,26 L55,38 Z', WATER, 1.3),
  chokladfast: () => F('M16,34 L84,34 L84,76 L16,76 Z', '#6B3E26', 2) + [33, 50, 67].map((x) => L(`M${x},34 L${x},76`, '#4A2A19', 2)).join('') + L('M16,55 L84,55', '#4A2A19', 2) + [20, 37, 54, 71].map((x) => L(`M${x},38 l8,0`, '#94603F', 2)).join(''),
  chokladsmalt: () => F('M14,46 L86,46 Q84,84 50,84 Q16,84 14,46 Z', '#FFFFFF', 2) + E(50, 46, 36, 10, '#6B3E26', 1.8) + L('M34,46 Q46,40 58,47 Q66,50 72,45', '#94603F', 2.6) + L('M36,28 q5,-6 0,-12 M52,28 q5,-6 0,-12 M68,28 q5,-6 0,-12', '#E9A07A', 2.4),
  stearinfast: () => R(34, 34, 32, 52, '#FFFDF4', 3, 2) + E(50, 34, 16, 4.6, '#F6EFD9', 1.6) + L('M50,34 L50,24', OUT, 2.4) + E(50, 88, 26, 5, '#C6CFD6', 1.6),
  stearinsmalt: () => R(34, 48, 32, 38, '#FFFDF4', 3, 2) + E(50, 48, 16, 5, '#FBE9A6', 1.6) + L('M50,48 L50,38', OUT, 2.4) + F('M50,12 Q60,26 50,38 Q40,26 50,12 Z', '#F39C40', 1.5) + F('M34,56 Q28,60 30,74 Q33,80 36,74 Z M66,62 Q72,66 70,78 Q67,84 64,78 Z', '#FBE9A6', 1.4) + E(50, 88, 26, 5, '#C6CFD6', 1.6),
  brod: () => F('M12,52 Q10,28 34,30 L70,30 Q92,30 88,54 L86,78 L14,78 Z', '#C98544', 2) + L('M32,34 L26,48 M50,32 L44,48 M68,34 L62,48', '#F0C68E', 3),
  /* sound */
  harfon: () => F('M14,26 L56,22 Q74,24 74,42 Q72,60 54,60 L14,54 Z', '#8E6CC5', 2) + R(6, 24, 10, 32, '#3F4A56', 2, 1.6) + F('M46,58 L60,58 L66,90 L52,90 Z', '#6C4FA0', 1.8) + E(58, 41, 8, 8, '#C9B6E6', 1.5) + L('M0,32 l-6,0 M0,40 l-8,0 M0,48 l-6,0', GREY, 2.6),
  motorsag: () => F('M6,40 L44,40 L44,72 L6,72 Z', '#F39C40', 2) + F('M12,40 Q14,24 30,24 L38,24 L38,31 L30,31 Q22,31 21,40 Z', '#3F4A56', 1.6) + R(44, 50, 50, 14, '#C6CFD6', 6, 1.8) + L('M46,48 L90,48 M46,66 L90,66', '#3F4A56', 3.4) + E(18, 58, 6, 6, '#3F4A56', 1.4),
  vackarklocka: () => E(50, 54, 30, 30, '#FFFFFF', 3) + L('M50,54 L50,36 M50,54 L62,60', OUT, 3.4) + TX(50, 34, '12', 9) + TX(50, 81, '6', 9) + TX(73, 58, '3', 9) + TX(27, 58, '9', 9) + L('M30,82 L24,92 M70,82 L76,92', OUT, 4),
  loven: () => L('M10,86 Q50,60 92,14', BARK, 3.4) + [[24, 77, -50], [36, 68, 60], [48, 58, -40], [60, 47, 66], [72, 35, -36], [84, 22, 50], [90, 16, 10]].map(([x, y, a], i) => leaf(x, y, a, 0.95, i % 2 ? LEAF : '#7DB35C')).join('') + L('M12,40 q8,-6 16,0 M8,52 q8,-6 16,0', '#9CC3D8', 2.4),
  flaska: (lv = 0.5) => { const top = 88 - 50 * lv; return F('M43,8 L57,8 L57,26 Q70,34 70,46 L70,84 Q70,92 62,92 L38,92 Q30,92 30,84 L30,46 Q30,34 43,26 Z', '#F3FAFD', 0) + F(`M30,${f1(top)} L70,${f1(top)} L70,84 Q70,92 62,92 L38,92 Q30,92 30,84 Z`, '#6BB4DC', 0) + F('M43,8 L57,8 L57,26 Q70,34 70,46 L70,84 Q70,92 62,92 L38,92 Q30,92 30,84 L30,46 Q30,34 43,26 Z', 'none', 2.2) + L(`M30,${f1(top)} L70,${f1(top)}`, '#3B7BA3', 1.6); },
  flaska1: () => OWN.flaska(0.15), flaska2: () => OWN.flaska(0.45), flaska3: () => OWN.flaska(0.78),
  sugror: () => `<g transform="rotate(24 50 50)">${R(44, 6, 12, 88, '#FFFFFF', 2, 2)}${[16, 32, 48, 64, 80].map((y) => F(`M44,${y} L56,${y - 7} L56,${y} L44,${y + 7} Z`, RED, 0)).join('')}</g>`,
  grasstra: () => F('M20,92 Q32,40 78,10 Q50,48 34,94 Z', '#5FAF5B', 1.8) + L('M28,90 Q42,48 72,16', '#CFE8CF', 1.6),
  ballong: () => F('M50,10 Q82,12 80,44 Q76,66 54,72 L46,72 Q24,66 20,44 Q18,12 50,10 Z', RED, 2) + F('M46,72 L54,72 L58,80 L42,80 Z', '#B83E3A', 1.6) + E(38, 30, 6, 10, '#F3A6A2', 0) + L('M64,86 l10,4 M62,92 l6,6 M36,86 l-10,4', GREY, 2.6),
  /* materials */
  ullvante: () => F('M28,92 L28,44 Q28,14 50,14 Q72,14 72,44 L72,54 Q86,46 88,58 Q86,72 72,78 L72,92 Z', '#C94F4F', 2) + R(25, 80, 50, 14, '#F3E2B5', 4, 1.6) + L('M36,40 l5,6 l5,-6 l5,6 l5,-6 l5,6 M36,56 l5,6 l5,-6 l5,6 l5,-6 l5,6', '#F3E2B5', 2.2),
  planka: () => `<g transform="rotate(-12 50 50)">${R(4, 38, 92, 24, '#D9A66E', 1, 2)}${L('M12,46 Q40,42 88,47 M12,55 Q50,50 88,55', '#B07A48', 1.6)}${E(60, 51, 6, 3.6, '#B07A48', 1.2)}</g>`,
  plastmugg: () => F('M24,20 L76,20 L68,90 L32,90 Z', '#4A9FD8', 2) + E(50, 20, 26, 6, '#BFE3F5', 1.8) + L('M34,40 L38,80', '#BFE3F5', 4),
  laderbalte: () => L('M10,60 Q30,40 50,58 Q72,76 90,50', '#5A3626', 17) + L('M10,60 Q30,40 50,58 Q72,76 90,50', '#9A5B33', 13) + L('M14,56 Q30,42 48,57', '#E0B98C', 1.6, ' stroke-dasharray="4 4"') + R(76, 36, 20, 24, 'none', 3, 0) + `<rect x="78" y="38" width="18" height="22" rx="3" fill="none" stroke="#8E99A6" stroke-width="4"/>` + [58, 66].map((x) => E(x, x === 58 ? 63 : 66, 1.8, 1.8, '#3A2216', 0)).join(''),
  tygbit: () => F('M12,24 Q34,18 52,26 Q72,34 88,24 L86,78 Q68,84 50,76 Q32,68 14,78 Z', '#E98AB0', 2) + [[28, 38], [50, 42], [72, 42], [34, 58], [58, 60], [76, 62]].map(([x, y]) => E(x, y, 4, 4, '#FFFFFF', 0)).join(''),
  galon: () => F('M12,24 Q34,18 52,26 Q72,34 88,24 L86,78 Q68,84 50,76 Q32,68 14,78 Z', '#F4C542', 2) + L('M22,34 Q34,30 44,34 M58,68 Q70,72 78,68', '#FDF0BC', 4) + [[36, 50], [56, 48], [70, 56]].map(([x, y]) => E(x, y, 5, 4, '#BFE3F5', 1.2)).join(''),
  pappersark: () => F('M22,10 L64,10 L80,26 L80,90 L22,90 Z', '#FFFFFF', 2) + F('M64,10 L64,26 L80,26 Z', '#E3DDD0', 1.6),
  ullbit: () => F('M12,24 Q34,18 52,26 Q72,34 88,24 L86,78 Q68,84 50,76 Q32,68 14,78 Z', '#F3EBDD', 2) + [28, 38, 48, 58, 68].map((y, i) => L(`M18,${y} q6,5 12,0 q6,-5 12,0 q6,5 12,0 q6,-5 12,0 q6,5 12,0`, '#CDBFA6', 1.7)).join(''),
  /* tools */
  kniv: () => `<g transform="rotate(-34 50 50)">${F('M46,42 L90,42 Q96,50 86,56 L46,56 Z', '#D6DDE3', 1.9)}${F('M4,40 Q24,34 46,42 L46,56 Q24,64 4,58 Q0,50 4,40 Z', '#D9A66E', 2)}${R(43, 40, 5, 18, '#8E99A6', 1, 1.5)}</g>`,
  knivslida: () => `<g transform="rotate(-34 50 50)">${F('M4,40 Q20,35 34,41 L34,57 Q20,63 4,58 Q0,50 4,40 Z', '#D9A66E', 2)}${F('M34,38 L84,40 Q96,49 84,58 L34,60 Z', '#5A3626', 2)}${L('M40,43 L82,45 M40,55 L82,53', '#C99A6B', 1.4, ' stroke-dasharray="4 4"')}</g>`,
  nal: () => `<g transform="rotate(30 50 50)">${F('M48,4 L52,4 L51.4,84 L50,94 L48.6,84 Z', '#C6CFD6', 1.6)}${E(50, 14, 1.4, 5, '#FFFFFF', 1.1)}</g>` + L('M64,18 Q84,20 78,40 Q70,60 90,72', RED, 3),
  symaskin: () => F('M14,78 L88,78 L88,90 L14,90 Z', '#8E99A6', 2) + F('M64,78 L64,40 L36,40 L36,58 L22,58 L22,22 Q22,14 32,14 L80,14 Q86,14 86,22 L86,78 Z', '#F4F6F8', 2) + L('M29,58 L29,76', OUT, 2.6) + E(76, 32, 6, 6, BLUE, 1.5),
  /* cress */
  pottA: () => sun(80, 18, 9) + pot(42, 78, 54, '#C8714A', 'gron'),
  pottB: () => sun(80, 18, 9) + pot(42, 78, 54, '#C8714A', 'vissen'),
  /* flowers */
  midsommarblomster: () => L('M50,96 Q48,66 40,44 M50,72 Q58,56 68,40', '#6E9A4A', 2.6) + F('M50,90 Q26,96 14,80 L26,80 L16,68 L30,72 L28,60 L40,72 Z', LEAF, 1.5) + F('M51,88 Q74,94 88,78 L76,78 L84,66 L72,70 L72,60 L60,72 Z', DLEAF, 1.5) + [[38, 32, 1], [70, 30, 0.86]].map(([x, y, s]) => G(x, y, s, [0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})"><path d="M0,0 Q13,-8 9,-20 Q0,-26 -9,-20 Q-13,-8 0,0 Z" fill="#A06CC0" stroke="${OUT}" stroke-width="1.5"/><path d="M0,-4 L0,-18 M-3,-6 L-5,-16 M3,-6 L5,-16" stroke="#6C3F90" stroke-width="1" fill="none"/></g>`).join('') + E(0, 0, 4, 4, '#E9D9F2', 1.2))).join(''),
  /* joining */
  lim: () => F('M34,34 L66,34 L70,88 Q70,94 62,94 L38,94 Q30,94 30,88 Z', '#FFFFFF', 2) + R(36, 26, 28, 9, BLUE, 2, 1.7) + F('M44,26 L47,8 L53,8 L56,26 Z', BLUE, 1.7) + R(32, 50, 36, 22, GOLD, 2, 1.4) + TX(50, 66, 'LIM', 14),
  tvatyg: () => F('M8,30 L56,24 L56,70 L8,76 Z', '#E98AB0', 1.9) + F('M44,36 L92,30 L92,76 L44,82 Z', '#7EC8E3', 1.9) + [[20, 42], [32, 40], [20, 58], [32, 56]].map(([x, y]) => E(x, y, 3, 3, '#FFFFFF', 0)).join(''),
  tvapapper: () => F('M10,20 L52,16 L56,66 L14,70 Z', '#FFFFFF', 1.9) + F('M42,36 L84,32 L90,82 L46,86 Z', '#FBE38A', 1.9),
  tvaplankor: () => R(8, 50, 84, 13, '#D9A66E', 1, 1.9) + R(52, 12, 13, 74, '#C98F56', 1, 1.9) + L('M14,57 L46,56 M58,18 L58,44', '#A0733F', 1.3),
  tvakartong: () => R(10, 22, 44, 52, '#C98F56', 1, 1.9) + `<g transform="rotate(24 62 50)">${R(46, 42, 46, 15, '#B07A48', 2, 1.9)}</g>` + L('M16,28 L48,28 M16,68 L48,68', '#A9783F', 1.2),
  tvapinnar: () => L('M14,82 L84,20', '#6E4A2E', 9) + L('M14,82 L84,20', '#A9783F', 6) + L('M16,22 L86,80', '#6E4A2E', 9) + L('M16,22 L86,80', '#B98A5E', 6),
  spikar: () => [[28, 0], [50, -8], [72, 4]].map(([x, a]) => `<g transform="rotate(${a} ${x} 50)">${R(x - 8, 16, 16, 4, '#8E99A6', 1, 1.5)}${F(`M${x - 2.4},20 L${x + 2.4},20 L${x + 2.4},74 L${x},84 L${x - 2.4},74 Z`, '#C6CFD6', 1.4)}</g>`).join(''),
  /* rotting */
  applekarna: () => F('M32,14 Q50,24 68,14 Q72,28 58,40 Q54,52 60,64 Q74,74 68,88 Q50,80 32,88 Q26,74 40,64 Q46,52 42,40 Q28,28 32,14 Z', '#F6E7B8', 2) + F('M32,14 Q50,24 68,14 Q70,20 66,27 Q50,34 34,27 Q30,20 32,14 Z', RED, 1.6) + F('M32,88 Q50,80 68,88 Q71,81 66,74 Q50,70 34,74 Q29,81 32,88 Z', RED, 1.6) + E(48, 50, 2.4, 4, '#5A3626', 0) + L('M50,20 Q52,8 58,5', BARK, 3),
  lovbrunt: () => F('M50,8 Q70,14 66,28 Q86,30 82,48 Q92,58 76,68 Q66,78 54,72 L52,94 L48,94 L47,72 Q34,78 24,68 Q8,58 18,48 Q14,30 34,28 Q30,14 50,8 Z', '#C98544', 2) + L('M50,18 L50,72 M50,40 L68,34 M50,54 L72,56 M50,40 L32,34 M50,54 L28,56', '#8A5A34', 1.8),
  plastpase: () => F('M24,34 L30,8 L38,8 L36,30 Q50,38 64,30 L62,8 L70,8 L76,34 L82,92 L18,92 Z', '#DDEFF6', 2) + L('M34,46 L30,84 M66,46 L70,84 M48,50 L50,84', '#A9CBDA', 1.8),
  papperstuss: () => F('M20,44 L34,22 L52,28 L70,18 L84,40 L78,60 L84,76 L60,84 L42,78 L24,82 L16,62 Z', '#FFFFFF', 2) + L('M34,22 L44,46 L20,44 M44,46 L62,50 L84,40 M62,50 L60,84 M44,46 L42,78 M62,50 L52,28', '#B9B2A4', 1.6),
  svamp: () => F('M12,46 Q18,16 50,16 Q82,16 88,46 Q50,58 12,46 Z', '#B5703F', 2) + F('M40,50 Q50,53 60,50 L64,88 Q50,96 36,88 Z', '#F6E9CF', 2) + L('M40,66 l8,2 M42,76 l10,1', '#D9C7A0', 1.5),
  bakterier: () => E(50, 50, 40, 40, '#EAF5F9', 3) + [[36, 40, 20], [58, 34, -30], [64, 56, 60], [40, 62, -10], [52, 72, 30]].map(([x, y, a], i) => `<g transform="rotate(${a} ${x} ${y})">${R(x - 9, y - 4, 18, 8, i % 2 ? '#8CC08A' : '#7FA8D6', 4, 1.3)}</g>`).join('') + L('M79,79 L95,95', OUT, 7),
  jordhog: () => F('M6,84 Q18,44 50,42 Q82,44 94,84 Z', '#6E4A2E', 2) + [[30, 66], [46, 58], [62, 64], [74, 74], [40, 76], [56, 78]].map(([x, y]) => E(x, y, 3, 2, '#A07C56', 0)).join('') + L('M36,46 Q38,34 34,30 M56,43 Q58,32 64,30', '#7DB35C', 2.4),
  groddplanta: () => F('M14,72 L86,72 L86,92 L14,92 Z', '#6E4A2E', 1.8) + L('M50,74 L50,34', '#5FAF5B', 3.6) + leaf(50, 46, -58, 1.3, '#7DB35C') + leaf(50, 40, 56, 1.4, '#5FAF5B'),
  /* breathing, sleeping */
  lampslackt: () => R(0, 0, 100, 100, NIGHT, 8, 0) + E(72, 24, 13, 13, '#F6E7B8', 0) + E(66, 20, 12, 12, NIGHT, 0) + R(10, 62, 80, 24, WOOD, 3, 1.8) + F('M30,60 Q32,48 52,50 Q80,46 88,64 L88,74 L30,74 Z', BLUE, 1.8) + F('M12,58 L30,58 L32,72 L12,72 Z', '#FFFFFF', 1.5) + E(24, 56, 9, 9, '#F0C08F', 1.6) + F('M15,54 Q16,45 25,46 Q33,48 33,54 Q24,50 15,54 Z', '#5A3626', 0) + L('M20,58 q2,2 4,0 M27,58 q2,2 4,0', OUT, 1.4),
};

const spant = (sag) => (sag ? 'M46,70 Q82,104 116,70' : 'M46,70 L116,70');
const phone = (v, sag, extra = '') => R(0, 0, 160, 120, '#E4F2FA', 0, 0) + R(0, 100, 160, 20, '#B9DDA0', 0, 0) + kid(v, 26, { ra: [6, 4, 11, -10], turn: 1, mood: 'open' }) + kid(v + 3, 136, { la: [-6, 4, -11, -10], turn: -1 }) + L(spant(sag), '#8A6242', 2) + rot(42, 68, 90, tin(0, 0, 0.5)) + rot(120, 68, -90, tin(0, 0, 0.5)) + extra;
const cardstage = (inner) => R(0, 0, 160, 120, '#F6F0E2', 0, 0) + inner;
const fisk = (x, y, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a})">${F('M-18,0 Q-6,-14 10,-5 L22,-12 L20,0 L22,12 L10,5 Q-6,14 -18,0 Z', CORAL, 1.7)}${E(-9, -2, 2, 2, OUT, 0)}</g>`;
const seacard = (fy, arm = 0) => R(30, 14, 100, 78, '#FFFFFF', 3, 1.8) + F('M31,62 q12,-8 24,0 q12,-8 24,0 q12,-8 25,0 q12,-8 25,0 L129,91 L31,91 Z', WATER, 1.2);

const OSC = {
  /* the moving card, four steps */
  kort1: () => cardstage(R(22, 18, 74, 60, '#FFFFFF', 3, 1.8) + F('M23,56 q9,-7 18,0 q9,-7 18,0 q9,-7 18,0 q9,-7 18,0 L95,77 L23,77 Z', WATER, 1.2) + `<g transform="rotate(-6 80 100)">${R(28, 92, 104, 13, '#C98F56', 3, 1.8)}</g>` + fisk(122, 40)),
  kort2: () => cardstage(seacard() + E(80, 74, 4, 4, '#FFFFFF', 2) + `<g transform="rotate(38 124 34)">${R(106, 28, 40, 9, '#C6CFD6', 2, 1.6)}</g>` + F('M112,54 L88,72 L93,75 Z', '#8E99A6', 1.4) + arrow(98, 50, 86, 66, CORAL, 3, 7)),
  kort3: () => cardstage(seacard() + `<g transform="rotate(-8 80 74)">${R(24, 68, 112, 12, '#C98F56', 3, 1.8)}</g>` + E(80, 74, 6, 6, GOLD, 1.8) + G(136, 26, 0.34, `<g transform="translate(-50 -50)">${OWN.pasnit()}</g>`) + arrow(124, 38, 92, 66, CORAL, 3, 7)),
  kort4: () => cardstage(seacard() + `<g transform="rotate(-26 80 74)">${R(18, 68, 112, 12, '#C98F56', 3, 1.8)}</g>` + E(80, 74, 6, 6, GOLD, 1.8) + fisk(124, 46, -26) + arrow(20, 74, 20, 108, CORAL, 3.6, 8) + arrow(148, 66, 148, 30, CORAL, 3.6, 8)),
  /* the string telephone */
  burkspant: (v) => phone(v, false), burkslak: (v) => phone(v, true),
  burkstol: (v) => phone(v, false, R(74, 72, 5, 34, WOOD, 0, 1.5) + R(95, 88, 5, 18, WOOD, 0, 1.5) + R(74, 84, 26, 5, WOOD, 1, 1.5) + R(73, 58, 6, 28, WOOD, 1, 1.5) + E(76.5, 70, 6, 6, 'none', 0) + L('M68,60 l-6,-6 M66,68 l-8,-2', RED, 2.6)),
  burkhal: () => cardstage(tin(56, 66, 2) + F('M96,96 L62,92 L96,89 Z', '#8E99A6', 1.5) + R(96, 87, 34, 11, BLUE, 4, 1.7) + arrow(120, 72, 92, 84, CORAL, 3, 7)),
  burktrad: () => cardstage(rot(50, 60, 90, tin(0, 0, 1.7)) + L('M26,60 Q14,60 16,84 Q30,104 70,100 Q110,96 146,104', '#8A6242', 2.6) + E(50, 60, 3, 3, OUT, 0) + TX(116, 58, 'knut', 17) + arrow(104, 60, 60, 60, CORAL, 3, 7)),
  /* cress in the light and in the dark */
  krasseA: () => HILLS('#E4F2FA', '#E4F2FA') + R(12, 8, 136, 84, '#D6EDF9', 2, 2) + sun(124, 30, 11) + R(0, 96, 160, 24, '#E5CFA8', 0, 0) + pot(76, 100, 58, '#C8714A', 'gron') + F('M20,84 Q26,72 32,84 Q32,92 26,92 Q20,92 20,84 Z', WATER, 1.5),
  krasseB: () => HILLS('#E4F2FA', '#E4F2FA') + R(12, 8, 136, 84, '#D6EDF9', 2, 2) + sun(124, 30, 11) + R(0, 96, 160, 24, '#E5CFA8', 0, 0) + pot(76, 100, 58, '#C8714A', 'gron') + F('M20,84 Q26,72 32,84 Q32,92 26,92 Q20,92 20,84 Z', '#FFFFFF', 1.5) + L('M16,94 L36,72', RED, 3),
  krasseC: () => R(0, 0, 160, 120, '#5B5550', 0, 0) + R(0, 96, 160, 24, '#7A6A58', 0, 0) + pot(76, 100, 58, '#A9623F', 'gron') + F('M20,84 Q26,72 32,84 Q32,92 26,92 Q20,92 20,84 Z', WATER, 1.5),
  krasseD: () => R(0, 0, 160, 120, '#5B5550', 0, 0) + R(0, 96, 160, 24, '#7A6A58', 0, 0) + pot(76, 100, 58, '#A9623F', 'gron') + F('M20,84 Q26,72 32,84 Q32,92 26,92 Q20,92 20,84 Z', '#FFFFFF', 1.5) + L('M16,94 L36,72', '#FF8A7A', 3),
  /* tools, right and wrong */
  taljbra: (v) => HILLS() + R(44, 92, 44, 14, WOOD, 3, 1.6) + kid(v, 66, { y: 104, ll: [6, 7, 9, 18], rl: [8, 5, 14, 17], ra: [9, 5, 19, 3], la: [-3, 9, 10, 12], mood: 'calm' }) + L('M66,70 L122,58', '#B98A5E', 5) + F('M88,58 L104,50 L107,54 L92,63 Z', '#D6DDE3', 1.3) + arrow(112, 46, 140, 40, GREEN, 3.4, 8),
  taljfel: (v) => HILLS() + kid(v, 60, { ra: [16, 0, 36, -10], la: [2, 9, 12, 8], ll: [-6, 9, -10, 20], rl: [6, 9, 10, 20], mood: 'open' }) + L('M66,76 L132,76', '#8A6242', 6.4) + L('M68,74.5 L130,74.5', '#C9A077', 1.6) + `<g transform="translate(112 62) rotate(72)">${F('M0,-4.5 L22,-4.5 Q30,-1 22,4.5 L0,4.5 Z', '#E3E9EE', 1.5)}${R(-22, -5, 22, 10, '#D9A66E', 4, 1.6)}</g>` + arrow(112, 90, 84, 90, RED, 3.4, 8) + L('M24,60 l-10,0 M24,72 l-12,0', GREY, 2.4),
  saga: (v) => room('#F1EADB') + R(66, 80, 78, 9, WOOD, 1, 1.7) + R(74, 89, 8, 26, WOOD, 0, 1.4) + R(130, 89, 8, 26, WOOD, 0, 1.4) + R(90, 70, 66, 10, '#D9A66E', 1, 1.6) + R(92, 60, 10, 28, '#5A6B7A', 2, 1.5) + kid(v, 52, { ra: [10, 2, 24, -2], turn: 1 }) + F('M72,64 L122,74 L122,78 L74,74 Z', '#D6DDE3', 1.4),
  hamra: (v) => room('#F1EADB') + R(70, 84, 76, 9, WOOD, 1, 1.7) + R(78, 93, 8, 24, WOOD, 0, 1.4) + R(132, 93, 8, 24, WOOD, 0, 1.4) + R(84, 74, 50, 10, '#D9A66E', 1, 1.5) + R(107, 60, 3, 15, '#8E99A6', 0, 1) + kid(v, 52, { ra: [10, -2, 24, -10], turn: 1 }) + `<g transform="rotate(20 84 46)">${R(74, 46, 30, 5, '#B98A5E', 2, 1.3)}${R(100, 38, 10, 20, '#6B747E', 2, 1.5)}</g>`,
  springsax: (v) => room('#F1EADB') + kid(v, 74, { lean: 12, turn: 1, ra: [8, 4, 17, -2], la: [-9, 4, -14, 12], ll: [-6, 9, -18, 10], rl: [9, 8, 12, 21] }) + `<g transform="translate(104 58)">${L('M0,0 L20,-8 M0,-4 L20,4', '#8E99A6', 3)}${E(-4, -5, 4, 3.4, 'none', 0)}<ellipse cx="-4" cy="-6" rx="4" ry="3.4" fill="none" stroke="${RED}" stroke-width="2.6"/><ellipse cx="-4" cy="4" rx="4" ry="3.4" fill="none" stroke="${RED}" stroke-width="2.6"/></g>` + L('M36,44 l-14,0 M36,58 l-18,0 M36,72 l-14,0', GREY, 2.4),
  /* in the water */
  bubblor: (v) => POOL(56) + `<g>${swimmer({ age: 'child', ...B.LOOKS[v % 7], ...swim, x: 74, y: 122, s: 1.15, la: [-9, 5, -20, 3], ra: [9, 5, 20, 3], mood: 'open' }).svg}</g>` + veil('M0,66 L160,66 L160,120 L0,120 Z') + [[92, 64, 4], [100, 58, 3], [98, 68, 3], [108, 65, 4.4], [114, 57, 2.6]].map(([x, y, r]) => E(x, y, r, r, '#FFFFFF', 1.2)).join('') + wave(96),
  doppa: (v) => POOL(40) + swimmer({ age: 'child', ...B.LOOKS[v % 7], ...swim, x: 78, y: 126, s: 1.1, la: [-9, 6, -20, 6], ra: [9, 6, 20, 6], mood: 'calm' }).svg + veil('M0,40 L160,40 L160,120 L0,120 Z') + [[78, 34, 3], [86, 28, 2.4], [72, 26, 2.2]].map(([x, y, r]) => E(x, y, r, r, '#FFFFFF', 1.1)).join('') + arrow(126, 24, 126, 62, CORAL, 3.6, 8) + wave(108),
  flytrygg: (v) => TOPVIEW() + lying(v, 80, 60, { la: [-9, 3, -19, 4], ra: [9, 3, 19, 4], ll: [-4, 9, -6, 19], rl: [4, 9, 6, 19], mood: 'happy' }),
  glid: (v) => TOPVIEW(true) + `<g transform="translate(160 0) scale(-1 1)">${lying(v, 74, 60, { back: true, la: [-3, -8, -3, -18], ra: [3, -8, 3, -18], ll: [-1, 9, -2, 20], rl: [1, 9, 2, 20] })}</g>` + arrow(118, 26, 148, 26, CORAL, 3.6, 8),
  simmage: (v) => TOPVIEW() + `<g transform="translate(160 0) scale(-1 1)">${lying(v, 78, 60, { back: true, la: [-10, -2, -16, 7], ra: [10, -2, 16, 7], ll: [-7, 6, -13, 14], rl: [7, 6, 13, 14] })}</g>` + arrow(112, 26, 146, 26, CORAL, 3.6, 8),
  simrygg: (v) => TOPVIEW() + lying(v, 82, 60, { la: [-9, -4, -16, -14], ra: [9, 4, 17, 10], ll: [-4, 9, -7, 18], rl: [3, 9, 5, 20], mood: 'calm' }) + arrow(48, 24, 14, 24, CORAL, 3.6, 8),
  /* five activities */
  bollek: (v) => B.GYM() + kid(v, 40, { ra: UP_R, mood: 'open' }) + kid(v + 2, 122, { la: UP_L, ra: UP_R }) + E(82, 34, 9, 9, RED, 1.6) + L('M58,46 Q68,34 72,33', CORAL, 2.6),
  dansar: (v) => B.GYM() + [38, 82, 126].map((x, i) => kid(v + i, x, { ra: i % 2 ? FWD_R : UP_R, la: i % 2 ? UP_L : FWD_L, ll: [-6, 9, -9, 20] })).join('') + TX(20, 34, '♪', 24, CORAL) + TX(146, 30, '♫', 24, TEAL),
  skogsgang: (v) => HILLS() + [16, 38, 118, 146].map((x, i) => spruce(x, 74 + (i % 2) * 6, 0.95)).join('') + kid(v, 74, { ll: [-5, 9, -9, 20], rl: [6, 9, 9, 20], turn: 1, backpack: 'red' }) + kid(v + 1, 104, { ll: [-5, 9, -9, 20], rl: [6, 9, 9, 20], turn: 1 }),
  /* helmet, kickbike */
  kickbike: (v) => HILLS('#E4F2FA', '#C9CDD2') + `<g>${E(48, 104, 13, 13, '#FFFFFF', 3.4)}${E(114, 104, 11, 11, '#FFFFFF', 3.4)}${L('M48,104 L62,96 L98,96 L108,54 L114,104', RED, 4.4)}${L('M98,52 L116,56', OUT, 4)}</g>` + person({ age: 'child', ...B.LOOKS[v % 7], x: 78, y: 95, s: 1, ra: [10, -1, 27, -4], la: [6, 4, 24, -2], turn: 1, helmet: 'blue' }).svg,
};
/* things of årskurs 1 that this file does not redraw */
const own = (name, px) => { if (!OWN[name]) return B.own(name, px); return `<div data-w1-own="${name}" style="line-height:0;flex-shrink:0;border-radius:6px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="${Math.floor(px)}" height="${Math.floor(px)}" viewBox="0 0 100 100" style="display:block" data-lcs-prim="ns-art">${OWN[name]()}</svg></div>`; };
const scene = (name, w, h, v = 0) => { if (!OSC[name]) return B.scene(name, w, h, v); return `<div data-w1-scene="${name}" style="line-height:0;border-radius:8px;overflow:hidden;width:${Math.floor(w)}px;height:${Math.floor(h)}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${Math.floor(w)}" height="${Math.floor(h)}" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" style="display:block" data-lcs-prim="ns-art">${OSC[name](v)}</svg></div>`; };
module.exports = { ...B, OWN: { ...B.OWN, ...OWN }, OSC: { ...B.OSC, ...OSC }, MINE: [Object.keys(OWN), Object.keys(OSC)], add: (o, s) => { Object.assign(OWN, o); Object.assign(OSC, s); }, own, scene, arrow, leaf, berry, pot, tin, ICE, SAND, BARK, LEAF, DLEAF };
