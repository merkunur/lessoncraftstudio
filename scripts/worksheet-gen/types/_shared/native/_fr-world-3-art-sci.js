/**
 * _fr-world-3-art-sci.js: science drawings of batch fr-world-3 (CE2), part 1: water at rest, containers, evaporation, the filter,
 * the hourglass, soil animals, the dead leaf, muscles and the cardboard arm, breathing, growing with and without moulting, the pea.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const M = require('./_fr-world-1-art.js');
const D1 = require('./_fr-world-1-art5.js');
const { R, E, L, F, G, sun, cloud, OUT, f1, room, lawn } = A;
const { kid, big } = require('./_sv-world-1-art.js');
const { tree, C } = M, mark = D1.mark;
const { RED, GREEN, DG, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE, SOIL } = C, W1 = '#FFFFFF', WB = '#5FAEDB';
const OWN = {}, SC = {};
const T = (x, y, t, s = 14, c = OUT, a = 'middle', w = 700) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-family="'Baloo 2',cursive" font-weight="${w}" font-size="${s}" fill="${c}">${t}</text>`;
const rot = (x, y, a, s) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${a})">${s}</g>`;
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const fleche = (x1, y1, x2, y2, c = OUT, w = 2.6) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (d, k) => `${f1(x2 - Math.cos(a + d) * k)},${f1(y2 - Math.sin(a + d) * k)}`; return L(`M${f1(x1)},${f1(y1)} L${f1(x2)},${f1(y2)}`, c, w) + `<path d="M${f1(x2)},${f1(y2)} L${p(0.5, 9)} L${p(-0.5, 9)} Z" fill="${c}"/>`; };

/* ================================================================ water at rest */
const BT = 'M-5,-36 L5,-36 L5,-25 Q14,-21 14,-10 L14,32 Q14,36 10,36 L-10,36 Q-14,36 -14,32 L-14,-10 Q-14,-21 -5,-25 Z';
/** a closed bottle, tilted by a degrees on a table. ok: the surface is level · ko: it follows the bottle · ko2: it leans the other way · vide: only the height is given */
function bouteille(a, mode) {
  const r = a * Math.PI / 180, low = Math.max(...[[-14, 36], [14, 36], [-6, -40], [6, -40], [-14, -10], [14, -10]].map(([x, y]) => x * Math.sin(r) + y * Math.cos(r))), cy = 88 - low, id = `n3b${a}${mode}`.replace('-', 'm'), y0 = cy + 3;
  const eau = mode === 'ok' ? R(0, y0, 100, 100, WB, 0, 0) : mode === 'vide' ? '' : rot(50, y0, mode === 'ko' ? a : -a, R(-80, 0, 160, 120, WB, 0, 0));
  const surf = mode === 'ok' ? L(`M0,${f1(y0)} h100`, '#1F5F88', 2.2) : mode === 'vide' ? '' : rot(50, y0, mode === 'ko' ? a : -a, L('M-80,0 h160', '#1F5F88', 2.2));
  const g = `transform="translate(50 ${f1(cy)}) rotate(${a})"`;
  return L('M2,90 h96', '#8A5E3C', 4) + `<clipPath id="${id}"><path ${g} d="${BT}"/></clipPath><path ${g} d="${BT}" fill="#F3FAFD"/><g clip-path="url(#${id})">${eau}${surf}</g><path ${g} d="${BT}" fill="none" stroke="${OUT}" stroke-width="2.4" stroke-linejoin="round"/>` + `<g ${g}>${R(-6.5, -42, 13, 8, RED, 1.5, 1.8)}</g>` + (mode === 'vide' ? (a === -90 ? `<path d="M99,${f1(y0 - 5)} L90,${f1(y0)} L99,${f1(y0 + 5)} Z" fill="${BLUE}"/>` : `<path d="M1,${f1(y0 - 5)} L10,${f1(y0)} L1,${f1(y0 + 5)} Z" fill="${BLUE}"/>`) : '');
}
for (const a of [0, 25, -25, 40, -40, 60, -60, 90, -90, 180, 155, -155]) for (const m of ['ok', 'ko', 'ko2', 'vide']) OWN[`niv${a}${m}`.replace('-', 'm')] = () => bouteille(a, m);
const niv = (a, m) => `~niv${a}${m}`.replace('-', 'm');
/** glasses of other shapes with the same water */
const vase = (d, id, y, ink = '') => `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#F3FAFD"/><g clip-path="url(#${id})">${R(0, y, 100, 100, WB, 0, 0)}${L(`M0,${y} h100`, '#1F5F88', 2)}</g><path d="${d}" fill="none" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>` + ink;
OWN.vhaut = () => vase('M38,8 L62,8 L60,92 L40,92 Z', 'n3v1', 26);
OWN.vlarge = () => vase('M8,42 L92,42 L88,92 L12,92 Z', 'n3v2', 73);
OWN.vmoyen = () => vase('M26,26 L74,26 L70,92 L30,92 Z', 'n3v3', 58);
OWN.vbol = () => vase('M8,46 L92,46 Q90,92 58,92 L42,92 Q10,92 8,46 Z', 'n3v4', 66);
OWN.saladier = () => F('M6,40 L94,40 Q90,88 62,90 L38,90 Q10,88 6,40 Z', '#DCEBF2', 2.6) + E(50, 40, 44, 8, '#F3FAFD', 2.4) + L('M20,56 Q24,74 36,82', W1, 3);
OWN.carafe = () => vase('M38,8 L62,8 L58,34 Q80,48 78,76 Q76,92 62,92 L38,92 Q24,92 22,76 Q20,48 42,34 Z', 'n3v5', 52);
OWN.pichet = () => vase('M26,16 L70,16 L76,92 L24,92 Z', 'n3v6', 40, L('M74,34 Q94,38 92,56 Q90,72 76,74', OUT, 5) + L('M74,34 Q94,38 92,56 Q90,72 76,74', '#CFE3EC', 2));
OWN.gourdecl = () => R(32, 24, 36, 68, TEAL, 9, 2.6) + R(40, 10, 20, 14, '#E8E4DA', 3, 2.2) + L('M40,40 v36', '#8FD0C6', 4);
OWN.verre = () => vase('M30,30 L70,30 L66,92 L34,92 Z', 'n3v7', 44);
OWN.tasseeau = () => vase('M22,40 L70,40 L66,88 L26,88 Z', 'n3v8', 52, L('M69,50 Q88,50 84,66 Q80,76 67,76', OUT, 4.6) + L('M69,50 Q88,50 84,66 Q80,76 67,76', '#CFE3EC', 1.8));
/** graduated jugs side by side, frame 675 x 200: L = [[value, max, step, label?]] ; w: how wide each jug is drawn */
function gradues(L0, ws = []) {
  const n = L0.length, cw = 675 / n; return R(0, 0, 675, 200, W1, 0, 0) + L0.map(([v, max, step, lab], i) => { const w = ws[i] || 92, x = cw * i + cw / 2 - w / 2 + 14, y0 = 168, H = 126, Y = (k) => y0 - k * H / max; let s = R(x, Y(v), w, y0 - Y(v), WB, 0, 0) + L(`M${x},${f1(Y(v))} h${w}`, '#1F5F88', 2.4); for (let k = step; k <= max; k += step) { const bigT = (k / step) % 2 === 0 || max / step <= 6; s += L(`M${x},${f1(Y(k))} h${bigT ? 16 : 9}`, OUT, bigT ? 2 : 1.4) + (bigT ? T(x - 7, Y(k) + 5, k, 14, OUT, 'end') : ''); } return s + L(`M${x},${y0 - H - 12} L${x},${y0} L${x + w},${y0} L${x + w},${y0 - H - 12}`, OUT, 3) + T(x + w / 2, y0 - H - 18, 'cL', 14) + (lab ? T(x + w / 2, 192, lab, 16) : ''); }).join('');
}
/* ---- a grain of sand, a heap */
OWN.loupesable = () => F('M4,92 Q26,66 46,70 Q70,72 96,92 Z', '#E3C27A', 2.2) + L('M66,66 L90,90', OUT, 9) + L('M66,66 L90,90', WOOD, 5) + E(44, 42, 34, 34, '#F3FAFD', 3.4) + [[30, 34, 8], [48, 26, 7], [60, 42, 9], [42, 46, 8], [28, 54, 7], [50, 62, 7]].map(([x, y, r], i) => F(`M${x - r},${y} L${x - r * 0.3},${y - r} L${x + r * 0.8},${y - r * 0.6} L${x + r},${y + r * 0.4} L${x},${y + r} Z`, ['#E9CF8E', '#D9B25C', '#F0DCA6'][i % 3], 1.5)).join('');
OWN.tassable = () => L('M4,88 h92', '#8A5E3C', 4) + F('M12,86 Q34,60 50,40 Q66,60 88,86 Z', '#E3C27A', 2.4) + range(12, (i) => E(30 + (i * 37) % 42, 66 + (i * 13) % 17, 1.3, 1.3, '#A9803F', 0));
OWN.flaqueeau = () => L('M4,88 h92', '#8A5E3C', 4) + F('M8,86 Q8,80 20,80 L80,80 Q92,80 92,86 Z', WB, 2.2) + L('M22,83 h22 M54,83 h12', W1, 1.8);
OWN.tasfarine = () => L('M4,88 h92', '#8A5E3C', 4) + F('M14,86 Q30,62 50,42 Q68,60 86,86 Z', '#FBF7EC', 2.4) + L('M34,72 Q42,66 48,58', '#DDD5C2', 2);

/* ================================================================ water that changes */
OWN.casserole3 = () => R(8, 84, 84, 8, GREY, 2, 1.8) + F('M34,84 q-5,-8 1,-14 q3,6 6,1 q5,7 0,13 Z M54,84 q-5,-8 1,-14 q3,6 6,1 q5,7 0,13 Z', '#F2994A', 1.4) + F('M18,44 L74,44 L70,70 L22,70 Z', '#C9D2D9', 2.4) + L('M74,50 L96,46', OUT, 6) + L('M74,50 L96,46', '#5A5F66', 3) + E(46, 44, 28, 5, WB, 2) + [[36, 43], [48, 45], [58, 42]].map(([x, y]) => E(x, y, 2.6, 2.2, W1, 1)).join('') + `<g opacity="0.92">${cloud(46, 14, 1.05, '#EEF3F6')}</g>`;
OWN.linge3 = () => L('M4,22 Q50,30 96,22', OUT, 2) + F('M18,24 L42,27 L40,70 L20,68 Z', '#8CC7E8', 2.2) + F('M54,27 L82,24 L78,68 L56,70 Z', CORAL, 2.2) + sun(86, 10, 6) + L('M26,78 q4,-5 0,-10 M68,82 q4,-5 0,-10', '#9FB8C6', 0);
OWN.vitrebuee = () => R(8, 8, 84, 80, '#B98A56', 2, 2.4) + R(15, 15, 70, 66, '#CFE0E8', 0, 1.8) + L('M50,15 v66', '#8A5E3C', 4) + [[24, 26], [36, 40], [28, 58], [42, 66], [60, 24], [72, 36], [62, 52], [76, 62], [44, 24], [58, 70]].map(([x, y]) => F(`M${x},${y - 4} Q${x + 4},${y + 2} ${x},${y + 4} Q${x - 4},${y + 2} ${x},${y - 4} Z`, W1, 1.2)).join('') + L('M36,44 v14 M72,40 v18', W1, 2);
OWN.eauverre = () => vase('M26,26 L74,26 L70,92 L30,92 Z', 'n3v9', 46);
OWN.glaconverre = () => F('M26,26 L74,26 L70,92 L30,92 Z', '#F3FAFD', 0) + R(34, 66, 22, 20, '#D9EFF9', 3, 2) + rot(54, 52, 14, R(-11, -10, 22, 20, '#E6F5FC', 3, 2)) + L('M38,70 l6,0 M48,46 l6,1', W1, 2.4) + L('M26,26 L74,26 L70,92 L30,92 Z', OUT, 2.6);
OWN.glaconfond = () => F('M10,84 Q8,74 26,74 L78,74 Q94,76 90,84 Q86,90 50,90 Q14,90 10,84 Z', WB, 2) + F('M32,78 L30,48 Q32,42 40,42 L62,40 Q70,42 70,50 L70,78 Q50,82 32,78 Z', '#DFF2FA', 2.4) + L('M38,50 L44,50 M38,56 v8', W1, 2.6) + F('M78,56 q5,8 0,11 q-5,-3 0,-11 Z', WB, 1.4);
OWN.glaconseul = () => F('M50,14 L88,30 L88,68 L50,88 L12,68 L12,30 Z', '#D9EFF9', 2.8) + L('M12,30 L50,46 L88,30 M50,46 V88', OUT, 2.2) + F('M50,14 L88,30 L50,46 L12,30 Z', '#F1FAFE', 2.2) + L('M22,42 v16 M62,52 l12,-6', W1, 3.4);
OWN.morsucre = () => F('M50,20 L86,34 L86,66 L50,82 L14,66 L14,34 Z', '#F4F1EA', 2.8) + L('M14,34 L50,48 L86,34 M50,48 V82', OUT, 2.2) + F('M50,20 L86,34 L50,48 L14,34 Z', '#FFFFFF', 2.2) + range(16, (i) => E(20 + (i * 17) % 26, 46 + (i * 7) % 20, 1, 1, '#C9C2B0', 0)) + range(12, (i) => E(56 + (i * 13) % 26, 50 + (i * 5) % 18, 1, 1, '#C9C2B0', 0));
OWN.bacgivre = () => R(8, 40, 84, 40, '#7FB9DD', 5, 2.4) + range(4, (i) => R(14 + i * 19, 46, 15, 28, '#E8F6FC', 3, 1.8)) + [[20, 24], [50, 18], [78, 26]].map(([x, y]) => L(`M${x - 7},${y} h14 M${x},${y - 7} v14 M${x - 5},${y - 5} l10,10 M${x + 5},${y - 5} l-10,10`, BLUE, 2)).join('');
/* ---- the puddle of the playground, five days: a chalk line round it each morning */
const FLQ = [44, 35, 26, 15, 0];
FLQ.forEach((r, i) => { OWN['flq' + (i + 1)] = () => R(2, 22, 96, 70, '#B7BCC1', 6, 2) + range(14, (k) => E(8 + (k * 29) % 84, 28 + (k * 17) % 58, 1.2, 1.2, '#8E959C', 0)) + FLQ.slice(0, i).map((q) => `<ellipse cx="50" cy="57" rx="${q}" ry="${f1(q * 0.62)}" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="4 3"/>`).join('') + (r ? E(50, 57, r - 1.5, r * 0.62 - 1.2, WB, 2) + L(`M${50 - r * 0.5},${57 - r * 0.18} h${f1(r * 0.4)}`, W1, 2) : ''); });
/** the filter, frame 620 x 300: letters on gravel, sand, cotton, clear water; or without letters */
function filtre(at = {}, noms = false) {
  let s = R(0, 0, 620, 300, '#F4F8FA', 0, 0) + R(0, 282, 620, 18, '#D9C29A', 0, 0) + L('M0,282 h620', OUT, 2);
  s += F('M232,18 L388,18 L388,150 L326,196 L326,214 L294,214 L294,196 L232,150 Z', '#EAF4F9', 0) + R(236, 36, 148, 22, '#B79A6B', 0, 0) + R(236, 58, 148, 38, '#C9C2B4', 0, 0) + range(26, (i) => E(244 + (i % 13) * 11 + (i > 12 ? 5 : 0), 66 + (i > 12 ? 15 : 0) + ((i * 7) % 5) * 1.6, 5.5, 4.6, ['#A8A195', '#8F897E', '#BDB6A9'][i % 3], 1.1)) + R(236, 96, 148, 40, '#E6C680', 0, 0) + range(40, (i) => E(242 + (i % 10) * 14 + (i * 5) % 9, 101 + Math.floor(i / 10) * 9 + (i * 3) % 6, 1.2, 1.2, '#A9803F', 0)) + F('M236,136 L384,136 L384,149 L324,193 L296,193 L236,149 Z', '#FBFBF7', 0) + range(9, (i) => L(`M${252 + i * 14},${142 + (i % 3) * 7} q7,-6 12,1`, '#C8C8C0', 1.6));
  s += L('M232,18 L232,150 L294,196 L294,214 M388,18 L388,150 L326,196 L326,214', OUT, 3) + L('M236,58 h148 M236,96 h148 M236,136 h148', '#8A7B62', 1.6) + F('M310,220 q5,8 0,11 q-5,-3 0,-11 Z', WB, 1.4) + F('M262,238 L358,238 L352,282 L268,282 Z', '#F3FAFD', 0) + F('M265,260 L355,260 L352,282 L268,282 Z', '#BFE3F2', 0) + L('M262,238 L268,282 L352,282 L358,238', OUT, 3);
  s += rot(150, 40, 62, F('M-26,-30 L26,-30 L20,34 L-20,34 Z', '#F3FAFD', 2.6) + F('M-23,-6 L24,-26 L20,34 L-20,34 Z', '#A88A5C', 0)) + F('M178,50 Q214,24 246,40 L246,48 Q214,34 184,60 Z', '#A88A5C', 1.4);
  const P = { 'l’eau trouble': [90, 60, 132, 46], 'le gravier': [452, 60, 386, 76], 'le sable': [452, 108, 386, 116], 'le coton': [452, 156, 370, 152], 'l’eau limpide': [452, 262, 350, 272] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 15)).join('') + (noms ? Object.keys(P).map((k, i) => L(i ? `M468,${P[k][1]} L${P[k][2] - 14},${P[k][3]}` : 'M84,86 L130,50', OUT, 1.8) + E(...(i ? [P[k][2] - 14, P[k][3]] : [130, 50]), 3, 3, OUT, 0) + T(i ? 474 : 22, i ? P[k][1] + 6 : 104, k, 17, OUT, 'start')).join('') : '');
}
/* ---- the hourglass of two bottles */
const pet = (x, y, s, dir, sand = 0) => G(x, y, s, `<g transform="scale(1 ${dir})">` + F('M-6,0 L6,0 L6,6 Q17,12 17,24 L17,46 Q17,50 13,50 L-13,50 Q-17,50 -17,46 L-17,24 Q-17,12 -6,6 Z', '#EEF7FB', 0) + (sand ? (dir > 0 ? F(`M-17,${50 - sand} L17,${50 - sand} L17,46 Q17,50 13,50 L-13,50 Q-17,50 -17,46 Z`, '#E3C27A', 0) : F(`M-6,0 L6,0 L6,6 Q${sand > 14 ? 17 : 12},${10} ${sand > 14 ? 17 : 13},${f1(8 + sand * 0.7)} L${sand > 14 ? -17 : -13},${f1(8 + sand * 0.7)} Q${sand > 14 ? -17 : -12},10 -6,6 Z`, '#E3C27A', 0)) : '') + L('M-6,0 L-6,6 Q-17,12 -17,24 L-17,46 Q-17,50 -13,50 L13,50 Q17,50 17,46 L17,24 Q17,12 6,6 L6,0 Z', OUT, 2.2) + '</g>');
OWN.sab1 = () => pet(30, 34, 1, 1, 24) + F('M44,14 L78,14 L66,30 L66,34 L56,34 L56,30 Z', '#C9D2D9', 0) + F('M18,6 L42,6 L33,22 L33,32 L27,32 L27,22 Z', '#C9D2D9', 2) + F('M52,30 L86,18 L92,34 L60,44 Z', '#E3C27A', 2.2) + L('M40,20 Q46,26 54,34', '#E3C27A', 3);
OWN.sab2 = () => pet(50, 42, 1.02, 1, 26) + R(40, 26, 20, 18, RED, 2, 2) + R(38, 32, 24, 6, '#D9D2C2', 1, 1.6) + fleche(80, 14, 66, 26);
OWN.sab3 = () => pet(34, 46, 0.86, -1) + pet(34, 54, 0.86, 1, 22) + R(26, 45, 16, 10, RED, 2, 1.8) + `<path d="M62,74 Q88,52 64,26" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><path d="M58,20 L72,22 L62,34 Z" fill="${OUT}"/>`;
OWN.sab4 = () => pet(50, 46, 0.86, -1, 30) + pet(50, 54, 0.86, 1, 6) + R(42, 44, 16, 12, RED, 2, 1.8) + L('M50,56 v36', '#E3C27A', 1.8);
OWN.sab5 = () => pet(34, 46, 0.8, -1, 20) + pet(34, 54, 0.8, 1, 16) + R(27, 45, 14, 10, RED, 2, 1.8) + L('M34,55 v32', '#E3C27A', 1.8) + E(76, 54, 18, 18, W1, 2.6) + R(72, 28, 8, 8, GREY, 1, 1.8) + L('M76,54 L76,42 M76,54 L84,58', OUT, 2.4);
/** the finished hourglass with letters, frame 620 x 250 */
function sablier(at = {}) {
  const s = R(0, 0, 620, 250, '#F8F4EA', 0, 0) + pet(310, 122, 2.1, -1, 30) + pet(310, 130, 2.1, 1, 12) + R(294, 112, 32, 28, RED, 3, 2.4) + R(290, 122, 40, 8, '#D9D2C2', 1, 1.8) + L('M310,140 v84', '#E3C27A', 3);
  const P = { 'la bouteille du haut': [200, 40, 276, 50], 'le sable': [430, 66, 330, 84], 'le ruban adhésif': [430, 126, 331, 126], 'les bouchons percés': [200, 116, 293, 118], 'la bouteille du bas': [200, 196, 276, 200] };
  return s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 14)).join('');
}

/* ================================================================ life in the soil */
OWN.collembole = () => F('M20,58 Q18,44 34,42 Q58,34 80,46 Q90,54 80,62 Q56,70 34,68 Q22,68 20,58 Z', '#B9A6C9', 2.4) + E(22, 52, 11, 10, '#A48FB8', 2.2) + L('M38,43 q3,12 0,24 M52,40 q3,14 0,28 M66,41 q3,14 0,27', '#7D6A92', 1.8) + L('M18,43 L6,30 M24,42 L16,26', OUT, 2.4) + L('M36,68 L32,80 M46,69 L46,82 M56,69 L60,81', OUT, 2.6) + L('M80,62 Q74,78 60,88', OUT, 2.6) + E(18, 50, 1.8, 1.8, OUT, 0);
OWN.mycelium = () => R(2, 30, 96, 66, '#8B5E3C', 6, 2) + R(2, 26, 96, 12, '#B98A56', 4, 1.6) + L('M10,48 Q30,42 44,56 Q60,70 90,58 M20,48 Q26,66 14,82 M44,56 Q40,76 52,90 M64,63 Q74,78 86,84 M30,45 Q38,38 50,44 M56,66 Q58,52 72,48', '#F7F3E8', 2.2) + F('M58,26 Q60,8 72,8 Q84,8 86,26 Z', '#C8694A', 2) + R(68, 24, 8, 8, '#F3E8D2', 1, 1.6);
const bocal = (mix) => R(16, 16, 68, 78, '#F3FAFD', 8, 0) + (mix ? R(18, 34, 64, 58, '#8B5E3C', 6, 0) + range(16, (i) => L(`M${22 + (i * 23) % 52},${40 + (i * 13) % 48} q6,-3 11,1`, i % 2 ? '#E3C27A' : '#4E3524', 3)) + L('M28,36 Q34,56 26,74 M58,36 Q52,60 66,84 M44,50 Q48,66 42,88', '#F0E2C8', 3.4) + L('M40,60 Q48,54 54,62 Q60,70 66,64', '#D98C86', 5) + L('M26,76 Q32,84 38,78', '#D98C86', 5) + L('M30,34 q4,-3 8,0', '#B9702E', 3) : [['#4E3524', 0], ['#E3C27A', 1], ['#4E3524', 2], ['#E3C27A', 3]].map(([c, i]) => R(18, 38 + i * 13.5, 64, 13.5, c, i === 3 ? 6 : 0, 0)).join('') + F('M20,38 Q30,28 42,34 Q54,26 64,33 Q74,28 80,38 Z', '#C98B3A', 1.8)) + R(14, 8, 72, 86, 'none', 8, 2.8) + R(12, 4, 76, 10, '#D9D2C2', 3, 2) + range(5, (i) => E(26 + i * 12, 9, 1.4, 1.4, OUT, 0));
OWN.bocal1 = () => bocal(0); OWN.bocal2 = () => bocal(1);
/* ---- the dead leaf becomes humus */
const FEUIL = 'M50,10 Q60,14 60,24 Q74,22 74,34 Q88,36 82,50 Q90,60 76,66 Q72,80 58,74 Q54,82 50,84 Q46,82 42,74 Q28,80 24,66 Q10,60 18,50 Q12,36 26,34 Q26,22 40,24 Q40,14 50,10 Z';
const nerv = (c = '#8A5A2C') => L('M50,16 L50,94 M50,38 L64,28 M50,38 L36,28 M50,54 L74,42 M50,54 L26,42 M50,68 L68,62 M50,68 L32,62', c, 2.2);
OWN.lf1 = () => F(FEUIL, '#C98B3A', 2.4) + nerv();
OWN.lf2 = () => F(FEUIL, '#A8713A', 2.4) + nerv('#6B4522') + [[36, 46, 6, 5], [62, 36, 5, 4], [64, 58, 7, 5], [42, 66, 5, 4], [30, 58, 4, 3]].map((a) => E(...a, W1, 1.8)).join('');
OWN.lf3 = () => `<path d="${FEUIL}" fill="none" stroke="#7A5230" stroke-width="2" stroke-dasharray="9 5"/>` + nerv('#7A5230') + L('M57,33 L62,44 M43,33 L38,44 M62,48 L66,56 M38,48 L34,56 M60,65 L62,72 M40,65 L38,72 M30,46 L30,56 M70,46 L70,56 M36,28 L38,20 M64,28 L62,20', '#7A5230', 1.4);
OWN.lf4 = () => F('M4,84 Q30,74 50,76 Q74,74 96,84 L96,92 L4,92 Z', '#8B5E3C', 2) + range(15, (i) => rot(12 + (i * 31) % 78, 62 + (i * 11) % 20, i * 47, F('M-6,0 L0,-4 L6,1 L1,4 Z', ['#A8713A', '#7A5230', '#8F6234'][i % 3], 1.4)));
OWN.lf5 = () => R(4, 40, 92, 52, '#7A5230', 8, 2) + F('M4,58 Q4,40 14,40 L86,40 Q96,40 96,58 Q72,64 50,60 Q26,66 4,58 Z', '#3E2A1C', 2) + L('M34,40 L34,20 M34,28 Q24,26 22,16 Q32,16 34,28 M34,24 Q44,22 46,12 Q36,12 34,24', DG, 3) + L('M34,40 L34,58 M34,46 L26,56 M34,46 L42,56', '#E8D8B8', 2.2) + L('M62,52 q8,-6 14,1', '#D98C86', 4.4);
OWN.ruban = () => R(18, 34, 64, 36, '#6FB7E0', 6, 2.4) + rot(50, 52, 0, L('M28,46 h44 M28,58 h30', W1, 3)) + E(82, 40, 5, 5, W1, 1.6);     // a plastic bag, folded
OWN.sacplast = () => F('M24,34 L76,34 L82,90 L18,90 Z', '#8CC7E8', 2.4) + L('M34,34 Q32,10 42,10 Q50,12 46,34 M54,34 Q50,12 58,10 Q68,10 66,34', OUT, 4.6) + L('M34,34 Q32,10 42,10 Q50,12 46,34 M54,34 Q50,12 58,10 Q68,10 66,34', '#8CC7E8', 2) + L('M32,48 L36,80 M62,50 L60,72', W1, 2.4);

/* ================================================================ the arm */
/** an arm with biceps and triceps, frame 300 x 220: plie = bent; at letters; col = colour the working muscle */
function bras(plie, { at = {}, col = true } = {}) {
  const S0 = [64, 40], Cx = [118, 164], M0 = plie ? [196, 82] : [262, 196], sk = '#F2D6B8', os = '#FBF6EA';
  const seg = (a, b, w, c, sw = 2.4) => L(`M${a} L${b}`, OUT, w + sw * 2) + L(`M${a} L${b}`, c, w);
  const l2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const ux = (Cx[0] - S0[0]) / 135, uy = (Cx[1] - S0[1]) / 135, nx = uy, ny = -ux, mid = (k, d) => { const p = l2(S0, Cx, k); return [p[0] + nx * d, p[1] + ny * d]; };
  let s = L(`M${S0} L${Cx} L${M0}`, OUT, 76) + L(`M${S0} L${Cx} L${M0}`, sk, 71) + E(M0[0] + (plie ? 8 : 12), M0[1] + (plie ? -14 : 8), 20, 20, sk, 0);
  const bic = plie ? [20, 13] : [28, 7], tri = plie ? [28, 7] : [22, 12], ang = Math.atan2(Cx[1] - S0[1], Cx[0] - S0[0]) * 180 / Math.PI, pb = mid(0.5, 17), pt = mid(0.52, -17), att = l2(Cx, M0, 0.24);
  s += seg(S0, Cx, 11, os) + E(...S0, 11, 11, os, 2.2) + seg([Cx[0] + 2, Cx[1] - 2], M0, 6, os) + seg([Cx[0] - 6, Cx[1] + 6], [M0[0] - 4, M0[1] + 8], 5, os) + E(Cx[0], Cx[1], 9, 9, os, 2.2);
  s += L(`M${mid(0.06, 8).map(f1)} L${pb.map(f1)} L${att.map(f1)}`, OUT, 5.4) + L(`M${mid(0.06, 8).map(f1)} L${pb.map(f1)} L${att.map(f1)}`, W1, 2.8) + L(`M${mid(0.06, -8).map(f1)} L${pt.map(f1)} L${(Cx[0] - 12)},${Cx[1] + 6}`, OUT, 5.4) + L(`M${mid(0.06, -8).map(f1)} L${pt.map(f1)} L${(Cx[0] - 12)},${Cx[1] + 6}`, W1, 2.8);
  s += rot(...pb, ang, E(0, 0, bic[0], bic[1], col ? '#D9534F' : W1, 2.4) + (col ? L(`M${-bic[0] + 7},${-bic[1] * 0.35} Q0,${-bic[1] * 0.7} ${bic[0] - 7},${-bic[1] * 0.35}`, '#F0A8A4', 1.8) : '')) + rot(...pt, ang, E(0, 0, tri[0], tri[1], col ? '#4A7BD0' : W1, 2.4) + (col ? L(`M${-tri[0] + 7},${-tri[1] * 0.35} Q0,${-tri[1] * 0.7} ${tri[0] - 7},${-tri[1] * 0.35}`, '#A9C2EE', 1.8) : ''));
  const P = plie ? { 'le biceps': [170, 28, 106, 92], 'le triceps': [18, 146, 70, 112], 'l’humérus': [22, 86, 78, 78], 'un tendon': [196, 168, 132, 144], 'le radius et le cubitus': [240, 118, 176, 108] } : { 'le biceps': [170, 40, 108, 92], 'le triceps': [18, 146, 72, 112], 'l’humérus': [22, 90, 82, 82], 'un tendon': [204, 118, 148, 158], 'le radius et le cubitus': [150, 208, 196, 180] };
  return R(0, 0, 300, 220, '#F8F4EA', 6, 0) + G(12, 2, 0.92, s + Object.keys(P).filter((k) => at[k]).map((k) => mark(...P[k].slice(0, 2), at[k], ...P[k].slice(2), 14)).join(''));     // 0.92: the stretched arm is 234 high, the panel 220
}
/** two drawings of the arm side by side, frame 620 x 226 */
const deuxBras = (o = {}) => G(0, 3, 1, bras(true, { ...o, at: o.at || {} })) + G(320, 3, 1, bras(false, { ...o, at: o.at2 || {} })) + mark(20, 24, '1', undefined, 0, 14) + mark(340, 24, '2', undefined, 0, 14);
/* ---- the cardboard arm step by step */
const carton = (x, y, a, w, h = 15) => rot(x, y, a, R(0, -h / 2, w, h, '#D9B27C', 7, 2.2)), pari = (x, y) => E(x, y, 3.6, 3.6, GOLD, 1.8);
OWN.cb1 = () => carton(10, 34, 0, 78) + carton(10, 66, 0, 70) + L('M16,34 h2 M80,34 h2 M16,66 h2', OUT, 3) + rot(74, 86, -30, R(-14, -3, 28, 6, GREY, 2, 1.6)) + R(18, 82, 24, 10, W1, 2, 1.6);
OWN.cb2 = () => carton(18, 18, 66, 66) + carton(44, 78, -8, 48) + pari(44, 78) + fleche(74, 34, 52, 68);
const bc = (p) => carton(26, 12, 72, 66) + carton(46, 74, p ? -62 : -6, 50) + pari(46, 74);
OWN.cb3 = () => bc(0) + L('M32,20 Q58,40 62,72', RED, 3) + L('M26,24 Q18,58 36,80 L42,78', BLUE, 3) + pari(32, 20) + pari(62, 72);
OWN.cb4 = () => bc(1) + L('M32,20 L56,58', RED, 4.6) + L('M26,24 Q12,60 34,84 L42,78', BLUE, 2.6) + pari(56, 58) + fleche(86, 78, 74, 40, OUT, 2.6);
/* ---- breathing: the chest, frame 300 x 230 */
function torse(plein, at = {}) {
  const k = plein ? 1 : 0.8, sk = '#F2D6B8', w = plein ? 92 : 80;
  let s = R(0, 0, 300, 230, '#F4F8FA', 6, 0) + F(`M${150 - w},230 L${150 - w},120 Q${150 - w},92 118,86 L134,80 L134,60 L166,60 L166,80 L182,86 Q${150 + w},92 ${150 + w},120 L${150 + w},230 Z`, sk, 2.6) + E(150, 40, 30, 32, sk, 2.4) + E(140, 36, 2.4, 2.8, OUT, 0) + E(160, 36, 2.4, 2.8, OUT, 0) + F('M120,34 Q120,4 150,6 Q180,4 180,34 Q166,20 150,22 Q132,20 120,34 Z', '#4A3A28', 2) + L('M150,40 L147,48 L152,48', '#8A5A3C', 1.8) + (plein ? L('M143,57 h14', '#A3473C', 2.2) : E(150, 58, 5, 4, '#8A3A34', 1.6));
  s += L('M150,66 L150,108 M150,106 L128,122 M150,106 L172,122', OUT, 9) + L('M150,66 L150,108 M150,106 L128,122 M150,106 L172,122', '#F6E3C8', 5);
  s += `<g transform="translate(150 ${plein ? 152 : 146}) scale(${k})">` + F('M-10,-38 Q-34,-48 -48,-8 Q-60,34 -44,44 Q-22,46 -10,26 Z', '#EFA6A0', 2.6) + F('M10,-38 Q34,-48 48,-8 Q60,34 44,44 Q22,46 10,26 Z', '#EFA6A0', 2.6) + L('M-14,-24 Q-30,-6 -34,18 M14,-24 Q30,-6 34,18', '#B8615B', 2.2) + '</g>';
  s += plein ? fleche(206, 40, 180, 47, BLUE, 3.4) + fleche(208, 60, 182, 54, BLUE, 3.4) + fleche(44, 150, 26, 150, OUT, 2.4) + fleche(256, 150, 274, 150, OUT, 2.4) : fleche(182, 52, 208, 42, CORAL, 3.4) + fleche(182, 60, 210, 62, CORAL, 3.4) + fleche(40, 150, 62, 150, OUT, 2.4) + fleche(260, 150, 238, 150, OUT, 2.4);
  const P = { 'le nez': [96, 28, 146, 47], 'la bouche': [98, 62, 144, 58], 'la trachée': [214, 92, 154, 90], 'les poumons': [252, 206, 182, 172] };
  return s + Object.keys(P).filter((n) => at[n]).map((n) => mark(...P[n].slice(0, 2), at[n], ...P[n].slice(2), 13)).join('');
}
const deuxTorses = (at = {}, at2 = {}) => torse(true, at) + G(320, 0, 1, torse(false, at2)) + mark(20, 22, '1', undefined, 0, 14) + mark(340, 22, '2', undefined, 0, 14);

/* ================================================================ growing */
/** a line chart, frame 620 x 250. S0 = [{ pts: [[x, y]], c, escalier, nom }]; vide = only the grid (the child draws) */
function graphe(S0, { maxX = 6, maxY = 35, pasY = 5, unit = 'taille en cm', bas = 'semaines', x0 = 0, vide = false, pasX = 1, nomsX = null } = {}) {
  const X = (v) => 66 + (v - x0) * 510 / (maxX - x0), Y = (v) => 212 - v * 182 / maxY; let s = R(0, 0, 620, 250, W1, 0, 0);
  for (let v = 0; v <= maxY; v += pasY) s += L(`M66,${f1(Y(v))} h516`, v ? '#D9D0BE' : OUT, v ? 1.2 : 2.4) + T(58, Y(v) + 5, v, 14, OUT, 'end');
  for (let v = x0; v <= maxX; v += pasX) s += L(`M${f1(X(v))},26 V212`, '#EAE4D6', 1.2) + T(X(v), 230, nomsX ? nomsX[v - x0] : v, 14);
  s += L('M66,20 V212', OUT, 2.4) + T(70, 16, unit, 14, OUT, 'start') + T(612, 248, bas, 14, OUT, 'end');
  if (vide) return s;
  return s + S0.map((g) => { const d = g.escalier ? 'M' + g.pts.map(([a, b], i) => (i ? `${f1(X(a))},${f1(Y(g.pts[i - 1][1]))} L` : '') + `${f1(X(a))},${f1(Y(b))}`).join(' L') : 'M' + g.pts.map(([a, b]) => `${f1(X(a))},${f1(Y(b))}`).join(' L'); return L(d, g.c || CORAL, 3.4) + (g.escalier ? '' : g.pts.map(([a, b]) => E(X(a), Y(b), 4.6, 4.6, g.c || CORAL, 1.6)).join('')) + (g.nom ? T(X(g.pts[g.pts.length - 1][0]) + 10, Y(g.pts[g.pts.length - 1][1]) + 5, g.nom, 16, g.c || CORAL, 'start') : ''); }).join('');
}
/** two small charts A and B without numbers: a slope and a staircase, frame 620 x 210 */
function penteEscalier(aGauche = true) {
  const box = (x, t, stair) => R(x, 6, 296, 198, W1, 8, 2) + mark(x + 22, 28, t, undefined, 0, 14) + L(`M${x + 46},26 V166 H${x + 280}`, OUT, 2.6) + T(x + 52, 24, 'taille', 14, OUT, 'start') + T(x + 280, 186, 'temps', 14, OUT, 'end') + (stair ? L(`M${x + 46},150 h46 v-26 h46 v-26 h46 v-26 h46 v-26 h40`, '#8A4FB0', 4) : L(`M${x + 46},150 Q${x + 150},116 ${x + 276},52`, TEAL, 4));
  return box(6, 'A', !aGauche) + box(318, 'B', aGauche);
}
OWN.criquetmue = () => L('M6,90 h88', DG, 4) + G(30, 46, 0.9, F('M-20,20 Q-20,6 -4,4 L22,10 Q28,16 18,22 L-10,26 Q-20,26 -20,20 Z', '#EFE7D2', 1.8) + L('M-8,24 L-14,40 M4,24 L4,40 M12,20 L22,4 L26,38 M-18,8 L-26,-6', '#A89A7C', 2) + L('M-14,8 Q0,-2 16,8', '#A89A7C', 2)) + G(64, 64, 1.1, F('M-22,18 Q-22,4 -6,2 L24,8 Q30,14 20,20 L-12,24 Q-22,24 -22,18 Z', '#7DB65A', 2) + L('M-10,22 L-16,24 M6,22 L6,24 M14,18 L24,-4 L28,24 M-20,6 L-28,-8', '#4F7F3A', 2.4) + F('M-4,4 L22,8 L18,14 L-4,12 Z', '#5F9A48', 1.4) + E(-16, 12, 2.4, 2.4, OUT, 0));
/* ---- the pea: seed, seedling, plant, flower, bee, pod, peas, falling seeds */
const vrille = (x, y, h, n, more = '') => L(`M${x},${y} Q${x - 6},${y - h * 0.5} ${x + 2},${y - h}`, DG, 3.2) + range(n, (i) => { const k = (i + 1) / (n + 0.4), yy = y - h * k, d = i % 2 ? 1 : -1; return F(`M${x},${f1(yy)} Q${x + d * 10},${f1(yy - 14)} ${x + d * 22},${f1(yy - 5)} Q${x + d * 12},${f1(yy + 6)} ${x},${f1(yy)} Z`, GREEN, 1.6); }) + more;
const solp = () => R(4, 78, 92, 16, SOIL, 4, 1.8), fleurp = (x, y, s = 1) => G(x, y, s, F('M0,4 Q-16,2 -14,-12 Q-6,-20 0,-12 Q6,-20 14,-12 Q16,2 0,4 Z', '#F3E6F6', 1.8) + F('M0,4 Q-7,0 -5,-8 Q0,-12 5,-8 Q7,0 0,4 Z', '#D9A9E0', 1.6) + L('M0,4 v6', DG, 2.4));
const gousse = (x, y, s = 1, open = false) => G(x, y, s, F('M-30,0 Q-20,-14 4,-12 Q26,-10 32,2 Q18,14 -4,12 Q-22,10 -30,0 Z', '#7DB65A', 2.2) + (open ? F('M-24,0 Q-16,-8 4,-7 Q20,-6 26,2 Q14,8 -4,7 Q-18,6 -24,0 Z', '#D7EDBE', 1.6) + [-14, -4, 6, 16].map((k) => E(k, 0.4, 5, 5, '#9CCB5E', 1.6)).join('') : L('M-22,-1 Q2,-6 26,1', '#5A8F3E', 1.8)) + L('M-30,0 l-8,-4', DG, 3));
OWN.pois1 = () => E(50, 52, 20, 19, '#D9C27A', 2.6) + L('M42,46 q5,-5 10,-2', W1, 3) + E(58, 60, 3, 2, '#8F7A3C', 0);
OWN.pois2 = () => R(4, 34, 92, 60, SOIL, 5, 2) + E(48, 58, 10, 9, '#D9C27A', 2) + L('M50,66 Q54,78 48,90', '#F3EAD2', 3.4) + L('M46,50 Q42,38 50,28', '#A9CF8E', 4) + F('M50,28 Q40,26 40,16 Q50,16 50,28 Q52,14 62,18 Q60,28 50,28 Z', GREEN, 1.6);
OWN.pois3 = () => solp() + vrille(50, 78, 58, 5);
OWN.pois4 = () => solp() + vrille(50, 78, 62, 5, fleurp(64, 24, 0.8) + fleurp(34, 40, 0.7));
OWN.pois5 = () => fleurp(40, 62, 1.9) + `<g transform="translate(66 28)">` + E(8, -10, 9, 5, '#E9F5FB', 1.4) + E(-1, -11, 8, 5, '#E9F5FB', 1.4) + E(2, 0, 14, 9, GOLD, 2) + L('M-3,-8 v16 M4,-9 v18 M10,-7 v14', OUT, 3) + E(-14, 0, 6.4, 6, OUT, 0) + [[-6, 10], [2, 12], [-16, 9]].map(([x, y]) => E(x, y, 1.6, 1.6, '#F2A93B', 0)).join('') + '</g>';
OWN.pois6 = () => L('M50,8 v18', DG, 4) + gousse(50, 44, 1.2) + `<g opacity="0.95">${F('M22,72 q8,-6 13,2 q-7,8 -13,-2 Z M60,78 q8,-7 14,1 q-7,8 -14,-1 Z', '#E9D3EE', 1.4)}</g>`;
OWN.pois7 = () => gousse(50, 50, 1.36, true);
OWN.pois8 = () => solp() + rot(50, 30, -14, gousse(0, 0, 0.9, true)) + [[28, 58], [48, 66], [66, 60], [38, 72], [80, 72]].map(([x, y]) => E(x, y, 4.4, 4.4, '#D9C27A', 1.6)).join('') + L('M28,48 v5 M48,54 v6 M66,48 v6', '#8F7A3C', 1.6);
/** a flower cut in half, frame 620 x 260 */
function fleurCoupe(at = {}) {
  let s = R(0, 0, 620, 260, '#F6FAF2', 0, 0) + L('M310,260 V206', DG, 12) + F('M250,204 Q180,190 190,96 Q236,96 268,176 Z M370,204 Q440,190 430,96 Q384,96 352,176 Z', '#F6C6D2', 2.6) + F('M262,206 Q286,192 310,206 Q334,192 358,206 Q340,222 310,220 Q280,222 262,206 Z', GREEN, 2.4);
  s += F('M282,202 Q276,164 304,152 L304,96 L316,96 L316,152 Q344,164 338,202 Q310,212 282,202 Z', '#B9DD9A', 2.6) + E(310, 92, 13, 7, '#8FBF6A', 2.2) + [[298, 182], [322, 182], [310, 170], [310, 194]].map(([x, y]) => E(x, y, 6.4, 6, W1, 1.8)).join('');
  s += [[262, 110, 280, 200], [358, 110, 340, 200]].map(([x, y, a, b]) => L(`M${a},${b} Q${(a + x) / 2 + (x < 310 ? -8 : 8)},150 ${x},${y + 8}`, '#7DB65A', 4) + E(x, y, 9, 12, GOLD, 2.2)).join('');
  const P = { 'un pétale': [130, 120, 196, 126], 'le pistil': [470, 70, 322, 100], 'les ovules': [480, 196, 324, 184], 'une étamine': [150, 60, 256, 104] };
  return s + Object.keys(P).filter((n) => at[n]).map((n) => mark(...P[n].slice(0, 2), at[n], ...P[n].slice(2), 14)).join('');
}
/** paper strips glued side by side: heights in cm, frame 620 x 230 */
function bandes(H, { noms = null } = {}) {
  const max = Math.max(...H), w = 500 / H.length; let s = R(0, 0, 620, 230, W1, 0, 0); for (let v = 0; v <= 35; v += 5) if (v <= max + 5) s += L(`M70,${f1(190 - v * 164 / 35)} h516`, v ? '#E3DBC9' : OUT, v ? 1.2 : 2.4) + T(60, 195 - v * 164 / 35, v, 14, OUT, 'end');
  return s + T(14, 16, 'cm', 14, OUT, 'start') + H.map((h, i) => (h ? R(84 + i * w, 190 - h * 164 / 35, w * 0.5, h * 164 / 35, ['#F2B08E', '#A9CF8E', '#9CC6E0', '#F2D27A', '#C9B2DE', '#F2784B'][i % 6], 0, 2) : '') + T(84 + i * w + w * 0.25, 212, noms ? noms[i] : 'semaine ' + i, 14)).join('');
}
module.exports = { OWN, SC, niv, bouteille, gradues, filtre, sablier, bras, deuxBras, torse, deuxTorses, graphe, penteEscalier, fleurCoupe, bandes, fleche, rot, range, T };
