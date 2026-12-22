/**
 * _fr-world-k-art-base.js: the pencils of batch fr-world-k: the helpers of sv-world-k with the line widths of a 100 x 100 thing,
 * and small figures used in more than one drawing. Things are drawn in a 100 x 100 box, scenes in a 160 x 120 box.
 */
'use strict';
const A = require('./_sv-p-themes-art.js');
const B = A.A0;
const { R, E, L, F, G, TX, OUT, f1, kid, big, look, person, svg } = B;
const C = { RED: '#D9534F', BLUE: '#4A7BD0', GREEN: '#5FAF5B', GOLD: '#F4C542', WOOD: '#B07A48', LW: '#D9A86C', GREY: '#9AA4AE', LG: '#D5DBE0', WATER: '#8CC7E8', ICE: '#D3EEF9', PURPLE: '#8E6CC5', ORANGE: '#F08A3C', PINK: '#EFA0B4', WHITE: '#FFFFFF', PAPER: '#FFFDF6', DARK: '#4A4A4A', TEAL: '#2A9D8F', CREAM: '#FBF1DF', SKIN: '#F0C6A0', BRICK: '#C8694A', SLATE: '#6F7C8C', SKY: '#DDEFF9', GRASS: '#A9D48C' };
const r = (x, y, w, h, c, rx = 0, sw = 2.2) => R(x, y, w, h, c, rx, sw), e = (x, y, rx, ry, c, sw = 2.2) => E(x, y, rx, ry, c, sw), p = (d, c, sw = 2.2) => F(d, c, sw), l = (d, c = OUT, w = 2.4) => L(d, c, w);
/** a thick line with an outline: rods, ropes, straps */
const t = (d, c, w, o = 3) => L(d, OUT, w + o) + L(d, c, w);
const rot = (x, y, a, s) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${s}</g>`;
const flip = (s, w = 100) => `<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const poly = (pts) => 'M' + pts.map((q) => q.map(f1).join(',')).join(' L') + ' Z';
const UP = [7, -7, 9, -17], FWD = [9, 3, 18, 0], STOP = [8, 0, 17, -8], HIP = [9, 6, 1, 12];
/** a child in a 100 x 100 thing; feet at y = 96 */
const k100 = (v, x, o = {}) => kid(v, x, { s: 1.32, y: 96, ...o });
const ground = (y = 96, c = '#D8C7A4') => l(`M8,${y} L92,${y}`, c, 3);
const steam = (x, y) => l(`M${x},${y} q-5,-6 0,-12 q5,-6 0,-12`, '#B9C3CC', 2.6);
const wind = (x, y, w) => l(`M${x},${y} h${w} q6,0 6,-5 q0,-4 -4,-4 M${x + 6},${y + 8} h${w * 0.7} q5,0 5,4`, '#9CC4DE', 2.6);
const no = (s) => s + e(50, 50, 44, 44, 'none', 0) + L('M20,80 L80,20', '#FFFFFF', 9) + L('M20,80 L80,20', C.RED, 5.5);
const arrow = (x1, y1, x2, y2, c = C.ORANGE, w = 4.5) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (d) => `${f1(x2 + Math.cos(a + d) * 10)},${f1(y2 + Math.sin(a + d) * 10)}`; return L(`M${x1},${y1} L${x2},${y2} M${q(2.5)} L${x2},${y2} L${q(-2.5)}`, c, w); };
/** trees */
const crown = (x, y, s, c, dots = '') => G(x, y, s, F('M0,-26 Q14,-32 20,-20 Q34,-16 28,-2 Q34,12 20,16 Q10,24 0,18 Q-12,24 -20,15 Q-34,10 -28,-4 Q-32,-18 -18,-20 Q-12,-32 0,-26 Z', c, 2) + dots);
const oak = (x, y, s = 1, c = '#6DB25C') => R(x - 4 * s, y - 24 * s, 8 * s, 24 * s, '#8B5E3C', 0, 1.6) + crown(x, y - 40 * s, s * 0.85, c);
const bare = (x, y, s = 1) => G(x, y, s, L('M0,0 L0,-34 M0,-24 L-14,-42 M0,-28 L13,-46 M0,-34 L-4,-56 M0,-34 L6,-58 M-9,-35 L-20,-38 M8,-39 L20,-42', OUT, 6) + L('M0,0 L0,-34 M0,-24 L-14,-42 M0,-28 L13,-46 M0,-34 L-4,-56 M0,-34 L6,-58 M-9,-35 L-20,-38 M8,-39 L20,-42', '#8B5E3C', 3.4));
const flower = (x, y, s, c, stem = 14) => L(`M${x},${y} L${x},${y + stem * s}`, '#4E9A4B', 2.4 * s) + range(5, (i) => { const a = i * 1.257; return E(x + Math.cos(a) * 4 * s, y + Math.sin(a) * 4 * s, 3.2 * s, 3.2 * s, c, 0.8); }) + E(x, y, 2.4 * s, 2.4 * s, C.GOLD, 0.8);
/** a car seen from the side, wheels on y */
const car = (x, y, s = 1, c = C.RED) => G(x, y, s, F('M-30,-6 L-30,-16 Q-28,-20 -20,-20 L-12,-32 L12,-32 L20,-20 Q30,-19 30,-14 L30,-6 Z', c) + F('M-15,-20 L-9,-28 L-1,-28 L-1,-20 Z M3,-20 L3,-28 L10,-28 L15,-20 Z', '#DDF1FA', 1.2) + [-17, 17].map((q) => E(q, -6, 6.5, 6.5, C.DARK, 1.4) + E(q, -6, 2.6, 2.6, '#D5DBE0', 0.8)).join(''));
const plate = (x, y, q, c = '#FFFFFF') => E(x, y, q, q * 0.94, c, 2) + E(x, y, q * 0.68, q * 0.62, 'none', 1.2);
const heart = (x, y, s, c = C.RED) => G(x, y, s, F('M0,9 C-14,-1 -9,-12 0,-5 C9,-12 14,-1 0,9 Z', c, 1.8 / s));
const face = (x, y, q, m, skin = '#F7CE9B') => E(x, y, q, q, skin, 2.2) + [-1, 1].map((d) => E(x + d * q * 0.36, y - q * 0.15, q * 0.09, q * 0.12, OUT, 0)).join('') + L({ smile: `M${x - q * 0.4},${y + q * 0.25} Q${x},${y + q * 0.68} ${x + q * 0.4},${y + q * 0.25}`, flat: `M${x - q * 0.32},${y + q * 0.38} L${x + q * 0.32},${y + q * 0.38}`, sad: `M${x - q * 0.36},${y + q * 0.5} Q${x},${y + q * 0.18} ${x + q * 0.36},${y + q * 0.5}`, o: `M${x},${y + q * 0.3} a4,5 0 1 0 0.1,0` }[m], OUT, 2.4);
/** a real picture inside a drawing */
const uriOf = (key) => { const i = key.indexOf('/'), th = key.slice(0, i), n = key.slice(i + 1); if (th === 'su') return require('../../../lib/colour-art.js').pageArtUri('sachunterricht', n); return require('../../../image-cache/resolve.js').fileUri(th, n); };
const img = (key, x, y, w, h = w, ex = '') => `<image href="${uriOf(key)}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" preserveAspectRatio="xMidYMid meet"${ex}/>`;
module.exports = { A, B, R, E, L, F, G, TX, OUT, f1, kid, big, look, person, svg, C, r, e, p, l, t, rot, flip, range, poly, UP, FWD, STOP, HIP, k100, ground, steam, wind, no, arrow, crown, oak, bare, flower, car, plate, heart, face, img, uriOf };
