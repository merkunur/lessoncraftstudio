/**
 * _fi-world-3y-art.js: the drawings of the Finnish 3. luokka pages of yhteiskunta, historia and katsomusaineet (batch
 * fi-world-3y, Daily Teaching System, 2026-12-25). OWN: single things (100 x 100 units), SC: scenes (160 x 120 units), big: wide
 * drawings and maps ({ vb, fn }). The map is drawn from data/sach/fi-world-3s-geo.js (Tilastokeskus CC BY 4.0, Natural Earth).
 * The signs of the rock paintings are drawn after the types of figure the museums describe (elk, boat with its crew, human,
 * hand); they copy no single painting. Pure functions.
 */
'use strict';
const nl = require('./_nl-world-3-art.js'), no3 = require('./_no-world-3-art.js'), GEO = require('../../../data/sach/fi-world-3s-geo.js');
const D = { ...nl, nl, no3, OWN: {}, SC: {}, big: {}, no: no3.no };
module.exports = D;
const { R, E, L, F, TX, OUT, f1, mark, OWN, SC, big } = D, range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

/* ---------------------------------------------------------------- rock paintings: red ochre on grey rock */
const OK = '#A5402C', KIVI = '#C9C3B8', KIVI2 = '#B5AEA1';
const st = (d, w = 5) => `<path d="${d}" fill="none" stroke="${OK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, fi = (d) => `<path d="${d}" fill="${OK}" stroke="none"/>`;
/** the figures around 0,0; about 80 units wide */
const M = {
  hirvi: () => fi('M-36,-6 Q-26,-17 -8,-15 Q4,-28 17,-23 L25,-21 L24,-33 L30,-24 L35,-34 L36,-21 Q46,-17 51,-7 Q51,0 43,-1 L33,-4 L30,5 L27,-3 Q22,4 19,9 L-28,7 Q-36,2 -36,-6 Z') + st('M-28,4 L-24,16 L-29,35', 5) + st('M-19,6 L-17,35', 5) + st('M10,8 L9,35', 5) + st('M17,6 L21,18 L19,35', 5),
  vene: () => st('M-40,2 Q-34,18 -16,20 H16 Q34,18 40,2', 6) + range(6, (i) => st(`M${-22 + i * 9},18 V${i % 2 ? -4 : 0}`, 4)).join(''),
  ihminen: () => E(0, -28, 7, 8, OK, 0) + st('M0,-20 V8', 7) + st('M-22,-24 L-14,-10 L0,-14 L14,-10 L22,-24', 5) + st('M-16,34 L-12,20 L0,8 L12,20 L16,34', 5),
  kasi: () => fi('M-14,0 Q-16,24 0,28 Q16,26 15,2 Z') + st('M-11,2 L-17,-20', 7) + st('M-3,0 L-5,-30', 7) + st('M5,0 L6,-30', 7) + st('M12,3 L16,-20', 7) + st('M12,18 L27,2', 7),
  kuvio: () => st('M-34,-14 L-22,6 L-10,-14 L2,6 L14,-14 L26,6 L34,-8', 5) + st('M-30,22 H30', 5),
  jaljet: () => range(4, (i) => E(-28 + i * 19, i % 2 ? 8 : -8, 6, 5, OK, 0)).join(''),
};
const kallio = () => R(4, 6, 92, 88, KIVI, 10, 2) + `<path d="M8,30 Q30,22 52,32 T94,26 M8,74 Q34,68 60,78 T94,70" fill="none" stroke="${KIVI2}" stroke-width="3"/>`;
const kohta = (x, y, k, s) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k})">${s}</g>`;
for (const [k, n] of [['hirvi', 'k-hirvi'], ['vene', 'k-vene'], ['ihminen', 'k-ihminen'], ['kasi', 'k-kasi'], ['kuvio', 'k-kuvio'], ['jaljet', 'k-jaljet']]) OWN[n] = () => kallio() + kohta(k === 'hirvi' ? 45 : 50, 50, k === 'hirvi' ? 0.9 : 0.98, M[k]());
/** the wall over the water. at: { hirvi: 'A', … }: the letters stand beside the figures of this place */
const PAIKAT = { hirvi: [120, 92, 1.25], vene: [282, 142, 1.15], ihminen: [402, 88, 1.15], kasi: [520, 96, 0.95], kuvio: [596, 156, 0.8], jaljet: [168, 176, 0.8], hirvi2: [470, 160, 0.72], ihminen2: [66, 168, 0.7] };
big.kallio = { vb: [675, 262], nimet: ['hirvi', 'vene', 'ihminen', 'kasi', 'kuvio', 'jaljet'], fn: (at = {}, extra = []) => {
  let s = R(0, 0, 675, 262, '#DCEBF3', 0, 0) + F('M0,40 Q80,10 190,20 Q330,2 470,16 Q590,6 675,34 V222 H0 Z', KIVI, 2.2) + `<path d="M10,72 Q120,46 230,96 T470,58 T665,92 M0,190 Q160,170 330,200 T675,184 M250,30 L262,80 M560,24 L552,66" fill="none" stroke="${KIVI2}" stroke-width="4"/>`;
  s += R(0, 216, 675, 46, '#8CC7E8', 0, 0) + `<path d="M0,218 H675" stroke="${OUT}" stroke-width="2"/>` + range(6, (i) => `<path d="M${30 + i * 112},238 q14,-7 28,0 t28,0" fill="none" stroke="#FFFFFF" stroke-width="3"/>`).join('');
  for (const n of [...Object.keys(at), ...extra]) { const [x, y, k] = PAIKAT[n]; s += kohta(x, y, k, M[n.replace('2', '')]()); }
  for (const [n, l] of Object.entries(at)) { const [x, y, k] = PAIKAT[n]; s += mark(x + (n === 'jaljet' ? 0 : n === 'kuvio' ? 0 : 46 * k + 12), n === 'jaljet' ? y + 26 : n === 'kuvio' ? y - 36 : y - 16 * k, l, undefined, undefined, 13); }
  return s; } };

/* ---------------------------------------------------------------- the state */
OWN.eduskuntatalo = () => R(6, 24, 88, 54, '#D9B8A4', 0, 2) + R(4, 18, 92, 8, '#C9A48F', 0, 2) + R(18, 32, 64, 46, '#7C6A60', 0, 1.6) + range(8, (i) => R(20 + i * 8, 32, 4.6, 46, '#EBD5C6', 1, 1.2)).join('') + range(3, (i) => R(12 - i * 3, 78 + i * 4, 76 + i * 6, 4, '#C9C3B8', 0, 1.2)).join('');
OWN.aanestyslippu = () => R(16, 10, 68, 80, '#FFFFFF', 3, 2.2) + TX(50, 26, 'Äänestyslippu', 9) + E(50, 56, 23, 23, '#FFFFFF', 2.4) + TX(50, 65, '14', 26, '#2F4FA0');
OWN.aanestyskoppi = () => R(14, 14, 72, 72, '#CFE0EE', 3, 2) + R(24, 24, 52, 62, '#F7F4EC', 0, 1.8) + R(24, 56, 52, 6, '#C08A53', 0, 1.8) + R(40, 47, 14, 9, '#FFFFFF', 0, 1.4) + L('M56,55 L64,44', '#2F4FA0', 3);
OWN.abckiria = () => R(18, 10, 64, 80, '#8A5A34', 3, 2.4) + R(24, 16, 52, 68, '#F3E7C6', 1, 1.8) + `<text x="50" y="34" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="11" fill="${OUT}">ABC</text>` + `<text x="50" y="47" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="11" fill="${OUT}">KIRIA</text>` + range(4, (i) => L(`M31,${56 + i * 7} H${i === 3 ? 56 : 69}`, '#6B5B40', 2)).join('');
OWN.veroraha = () => E(50, 50, 38, 38, '#F2C84B', 2.4) + E(50, 50, 30, 30, '#F7DB7E', 1.6) + `<text x="50" y="65" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="42" fill="${OUT}">€</text>`;
/** an open letter of parliament: the declaration */
OWN.julistus = () => R(18, 8, 64, 84, '#F7EED3', 2, 2.2) + TX(50, 25, '6.12.1917', 11) + range(6, (i) => L(`M27,${36 + i * 7} H${i === 5 ? 54 : 73}`, '#6B5B40', 2)).join('') + E(68, 80, 7, 7, '#B5482F', 1.6);

OWN.kunnantalo = () => R(14, 40, 72, 44, '#EBD9B4', 0, 2) + F('M8,40 L50,16 L92,40 Z', '#8C5A46', 2) + E(50, 31, 6, 6, '#FFFFFF', 1.6) + L('M50,31 V27 M50,31 H53', OUT, 1.4) + R(43, 60, 14, 24, '#7A4E2E', 0, 1.6) + [22, 66].map((x) => R(x, 50, 13, 13, '#CFE7F4', 0, 1.6) + R(x, 68, 13, 11, '#CFE7F4', 0, 1.6)).join('') + L('M50,16 V2', OUT, 2) + R(50, 2, 18, 11, '#FFFFFF', 0, 1) + R(55, 2, 3, 11, '#1F4FA0', 0, 0) + R(50, 6, 18, 3, '#1F4FA0', 0, 0);
OWN.patsas = () => R(24, 72, 52, 18, '#B5AEA1', 1, 2) + R(31, 62, 38, 10, '#C9C3B8', 0, 2) + E(50, 18, 8, 9, '#7D9A86', 2) + F('M36,62 L40,32 Q50,24 60,32 L64,62 Z', '#7D9A86', 2) + L('M60,36 L70,48', '#5E7867', 5) + R(66, 42, 9, 12, '#8FB09A', 1, 1.6);
OWN.katukyltti = () => R(46, 34, 7, 58, '#8A8F96', 0, 1.8) + R(8, 14, 84, 26, '#2F5FA8', 3, 2.2) + TX(50, 32, 'Myllytie', 16, '#FFFFFF');
/* ---------------------------------------------------------------- places */
/** the first people: a kota of poles and hides on a green shore, birches, water, no house */
SC.kotaranta = () => R(0, 0, 160, 120, '#CFE7F4', 0, 0) + F('M0,58 Q40,46 84,54 T160,50 V88 H0 Z', '#A9CF86', 1.4) + F('M0,84 Q60,76 160,88 V120 H0 Z', '#7FB8D9', 1.8)
  + [[16, 40], [32, 46], [142, 42]].map(([x, y]) => R(x - 2, y, 4, 34, '#F4F1E8', 0, 1.2) + L(`M${x - 2},${y + 10} h2 M${x},${y + 19} h2`, '#4A443C', 1.6) + E(x, y - 6, 12, 15, '#7DB45E', 1.6)).join('')
  + L('M84,20 L92,34 M100,18 L92,34 M92,16 V34', '#6B4A2E', 2.6) + F('M92,28 L62,82 Q92,88 122,82 Z', '#B98A5A', 2.2) + L('M92,30 L78,83 M92,30 L108,83', '#8A6238', 1.6) + F('M92,54 L84,84 H101 Z', '#4A3524', 1.6)
  + range(4, (i) => `<path d="M${10 + i * 38},104 q8,-5 16,0 t16,0" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>`).join('');
SC.suomenlinna = () => R(0, 0, 160, 120, '#CFE7F4', 0, 0) + R(0, 82, 160, 38, '#7FB8D9', 0, 0) + F('M10,84 L22,50 H62 L70,60 H104 L112,46 H146 L154,84 Z', '#A79C8C', 2) + F('M16,50 Q40,34 66,50 Z', '#8DB56B', 1.6) + F('M108,46 Q128,32 150,46 Z', '#8DB56B', 1.6)
  + [[30, 64], [48, 64], [120, 60], [136, 60]].map(([x, y]) => `<path d="M${x},${y + 10} v-7 q4,-5 8,0 v7 Z" fill="#4A443C"/>`).join('') + `<path d="M78,84 V72 q9,-10 18,0 V84 Z" fill="#4A443C"/>` + range(3, (i) => L(`M${14 + i * 3},${58 + i * 9} H${66 + i * 2}`, '#8D8272', 1.4)).join('')
  + L('M24,50 V44 H36', '#33302B', 3) + E(24, 50, 3, 3, '#33302B', 0) + range(4, (i) => `<path d="M${10 + i * 38},102 q8,-5 16,0 t16,0" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>`).join('');
SC.puurauma = () => { const talo = (x, w, c, r, n) => R(x, 46, w, 48, c, 0, 1.8) + range(Math.floor(w / 5), (i) => L(`M${x + 4 + i * 5},47 V93`, 'rgba(0,0,0,0.13)', 1)).join('') + F(`M${x - 3},46 L${x + 8},24 H${x + w - 8} L${x + w + 3},46 Z`, r, 1.8) + range(n, (i) => R(x + 6 + i * ((w - 8) / n), 58, 11, 16, '#EAF4FA', 0, 0).replace('/>', ' stroke="#FFFFFF" stroke-width="3"/>') + L(`M${x + 11.5 + i * ((w - 8) / n)},58 v16 M${x + 6 + i * ((w - 8) / n)},64 h11`, '#7A6A55', 1.2)).join('');
  return R(0, 0, 160, 120, '#CFE7F4', 0, 0) + talo(4, 48, '#E9C46A', '#8C4A3A', 2) + talo(56, 46, '#A9C6A0', '#5F5A52', 2) + talo(106, 50, '#D98F7A', '#8C4A3A', 2) + F('M0,94 H160 V120 H0 Z', '#B9B1A4', 1.6) + range(18, (i) => E(6 + (i % 9) * 18 + (i > 8 ? 9 : 0), i > 8 ? 113 : 103, 6, 3.4, '#CFC8BC', 0.8)).join(''); };
/** the map of Finland with places. Longitude and latitude become map units by a fit over fourteen known places of the map */
const S = GEO.suomi, LL = { Helsinki: [24.94, 60.17], Turku: [22.27, 60.45], Tampere: [23.76, 61.5], Oulu: [25.47, 65.01], 'Jyväskylä': [25.75, 62.24], Kuopio: [27.68, 62.89], Lahti: [25.66, 60.98], Rovaniemi: [25.72, 66.5], Vaasa: [21.62, 63.1], Joensuu: [29.76, 62.6] };
const fit = (() => { const ks = Object.keys(LL).filter((k) => S.pt[k]), fx = (lo, la) => [1, lo - 26, la - 64, (lo - 26) * (la - 64), (lo - 26) ** 2]; const solve = (c) => { const A = ks.map((k) => fx(...LL[k])), n = 5, m = range(n, (i) => range(n + 1, (j) => A.reduce((t, r, q) => t + r[i] * (j < n ? r[j] : S.pt[ks[q]][c]), 0)));
  for (let i = 0; i < n; i++) { let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r; [m[i], m[p]] = [m[p], m[i]]; for (let r = 0; r < n; r++) if (r !== i) { const q = m[r][i] / m[i][i]; for (let j = i; j <= n; j++) m[r][j] -= q * m[i][j]; } } return m.map((r, i) => r[n] / r[i]); }; const cx = solve(0), cy = solve(1);
  return (lo, la) => { const f = fx(lo, la); return [f.reduce((t, v, i) => t + v * cx[i], 0), f.reduce((t, v, i) => t + v * cy[i], 0)]; }; })();
D.fit = fit;
const PL = (d, fill, w = 1, s = '#5B5344') => `<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pohja = () => R(0, 0, S.vb[0], S.vb[1], '#CDE6F2', 0, 0) + Object.values(S.nap).map((d) => PL(d, '#E6E2D8', 0.8, '#BDB5A3')).join('') + PL(Object.values(S.maa).join(''), '#FBF3D9', 0.5, '#D9CDB0') + `<path d="${S.jarvet}" fill="#7FBEDC" stroke="none"/>`;
/** points on the map: { name: [longitude, latitude, dx, dy] } and the letters or names that stand there */
const PISTE = { Savonlinna: [28.88, 61.87, 26, -14], Helsinki: [24.98, 60.15, 26, 8], Rauma: [21.51, 61.13, -20, -14], 'Petäjävesi': [25.19, 62.25, -24, -14], Ristiina: [27.1, 61.45, 24, 16], Hossa: [29.4, 65.5, -22, -12], Turku: [22.27, 60.45, -18, 14], Kirkkonummi: [24.4, 60.12, -10, 18], Utsjoki: [27.03, 69.91, -22, 8], Inari: [27.03, 68.91, -24, 12], 'Enontekiö': [23.63, 68.38, 26, 14], Vuotso: [27.1, 68.1, 26, 10] };
big.suomi = { vb: S.vb, paikat: Object.keys(PISTE), fn: (at = {}) => pohja() + Object.entries(at).map(([n, l]) => { const [lo, la, dx, dy] = PISTE[n], [x, y] = fit(lo, la); return mark(x + dx, y + dy, l, x, y, 11); }).join('') };
/** the home area of the Sámi: Enontekiö, Inari, Utsjoki and the north of Sodankylä are not in the data as areas, so only the points are drawn */

/* ---------------------------------------------------------------- the circles of three religions */
big.kehat = { vb: [675, 392], fn: (nimet, kortit = []) => { const C = [[283, 140, '#F6D58A'], [392, 140, '#B9C6E8'], [337.5, 236, '#A9D3A0']]; return R(0, 0, 675, 392, '#FFFFFF', 0, 0) + C.map(([x, y, c]) => E(x, y, 118, 118, c, 0).replace('/>', ' fill-opacity="0.5"/>') + E(x, y, 118, 118, 'none', 2.4)).join('') + TX(252, 16, nimet[0], 17) + TX(424, 16, nimet[1], 17) + TX(337.5, 378, nimet[2], 17)
  + kortit.map((k, i) => { const l = i < 6, x = l ? 2 : 511, y = 26 + (i % 6) * 59; return R(x, y, 162, 38, '#FFFDF6', 8, 1.8) + E(x + 18, y + 19, 12, 12, '#2F6B5E', 0) + TX(x + 18, y + 25, String(i + 1), 15, '#FFFFFF') + TX(x + 34, y + 25, k, 15, OUT, 'start'); }).join(''); } };
/** a wall of a medieval church: a vault with painted vines and a painted ship; no holy person is drawn */
OWN.seinamaalaus = () => R(6, 6, 88, 88, '#EFE6D3', 6, 2) + `<path d="M14,90 V50 Q50,2 86,50 V90" fill="#F8F1E0" stroke="#A5402C" stroke-width="4"/>` + `<path d="M22,88 Q18,60 34,46 Q46,34 50,22 M78,88 Q82,60 66,46 Q54,34 50,22" fill="none" stroke="#5E7F4E" stroke-width="3"/>` + [[24, 70], [30, 53], [42, 38], [76, 70], [70, 53], [58, 38]].map(([x, y]) => E(x, y, 4.4, 4.4, '#A5402C', 0)).join('') + F('M36,72 H64 L59,82 H41 Z', '#8A5A34', 1.8) + L('M50,72 V50', '#33302B', 2.4) + F('M51,51 L64,68 H51 Z', '#F2C84B', 1.4);
/** a star pattern of eight points */
OWN.tahtikuvio = () => R(6, 6, 88, 88, '#DDEBF5', 6, 2) + [[28, 28], [72, 28], [28, 72], [72, 72], [50, 50]].map(([x, y], i) => { const r = i === 4 ? 19 : 14, c = i === 4 ? '#2F6FA8' : '#4E9A94'; return `<rect x="${x - r * 0.72}" y="${y - r * 0.72}" width="${r * 1.44}" height="${r * 1.44}" fill="${c}"/><rect x="${x - r * 0.72}" y="${y - r * 0.72}" width="${r * 1.44}" height="${r * 1.44}" fill="${c}" transform="rotate(45 ${x} ${y})"/>` + E(x, y, r * 0.4, r * 0.4, '#F2C84B', 1); }).join('');
OWN.bodhipuu = () => R(45, 50, 10, 34, '#7A4E2E', 2, 2) + F('M14,46 Q10,24 32,20 Q44,4 62,16 Q86,16 86,40 Q88,56 66,56 H30 Q16,56 14,46 Z', '#6FA05A', 2.2) + [[30, 36], [48, 28], [66, 36], [40, 46], [60, 47]].map(([x, y]) => F(`M${x},${y - 6} Q${x + 7},${y - 2} ${x},${y + 8} Q${x - 7},${y - 2} ${x},${y - 6} Z`, '#8DBB74', 1)).join('') + `<path d="M16,86 H84" stroke="#8DB56B" stroke-width="5" stroke-linecap="round"/>`;
/** a palace of the south of Asia: a high arched gate, round domes, a garden; no towers, no flags */
OWN.palatsi = () => R(4, 80, 92, 14, '#A9CF86', 0, 1.6) + R(12, 48, 76, 34, '#EBCB8B', 0, 2) + F('M34,40 Q32,20 50,14 Q68,20 66,40 Z', '#E9E2D0', 2.2) + [21, 79].map((x) => F(`M${x - 8},48 Q${x - 9},34 ${x},30 Q${x + 9},34 ${x + 8},48 Z`, '#E9E2D0', 2)).join('') + R(32, 38, 36, 44, '#D9A95F', 0, 2) + F('M40,82 V60 Q42,48 50,45 Q58,48 60,60 V82 Z', '#7A4E2E', 2) + [18, 76].map((x) => F(`M${x},76 V64 Q${x + 3},58 ${x + 6},64 V76 Z`, '#7A4E2E', 1.4)).join('') + [10, 90].map((x) => R(x - 2, 72, 4, 14, '#7A4E2E', 0, 1.2) + E(x, 66, 8, 10, '#6FA05A', 1.6)).join('');
/** a plain cross */
OWN.risti = () => F('M42,8 H58 V32 H80 V48 H58 V92 H42 V48 H20 V32 H42 Z', '#B9793F', 2.8);
/* ---------------------------------------------------------------- old things of the house (drawn after museum photos: the shape of the thing, no copy) */
/** milk churn: a tall can of metal with a narrow neck, a lid and two handles */
OWN.maitotonkka = () => F('M30,92 V44 Q30,34 38,28 V22 H62 V28 Q70,34 70,44 V92 Z', '#B9C2C9', 2.6) + R(34, 11, 32, 11, '#D3DADF', 3, 2.4) + R(44, 5, 12, 6, '#8E9AA3', 2, 2) + `<path d="M31,46 Q16,46 18,60 Q20,68 30,66 M69,46 Q84,46 82,60 Q80,68 70,66" fill="none" stroke="#2B2B2B" stroke-width="3.4"/>` + L('M30,54 H70 M30,82 H70', '#7C8891', 2) + `<path d="M38,50 V78" stroke="#EEF2F4" stroke-width="4" stroke-linecap="round"/>`;
/** coffee mill: a wooden box with a drawer, a metal bowl on top and a crank */
OWN.kahvimylly = () => R(22, 50, 56, 38, '#B9793F', 2, 2.6) + R(16, 86, 68, 7, '#8A5528', 2, 2.4) + R(18, 45, 64, 7, '#8A5528', 2, 2.4) + R(32, 64, 36, 18, '#D29A5E', 1, 2.2) + E(50, 73, 3.4, 3.4, '#F2C84B', 1.6) + F('M32,45 Q34,28 50,28 Q66,28 68,45 Z', '#C9CDD1', 2.4) + L('M50,28 V16 H78', '#2B2B2B', 4.4) + L('M50,28 V16 H78', '#9AA3AA', 2) + E(80, 13, 5.4, 6.4, '#8A5528', 2) ;
/** spinning wheel: the big wheel, the slanted bench on three legs, the bobbin and the distaff with wool */
/** one child speaks, two grown-ups listen: a right to say what one thinks, with no schoolroom round it */
OWN.mielipide = () => { const h = (x, y, r, c, hair) => E(x, y, r, r * 1.1, c, 2) + F(`M${x - r},${y - 1} Q${x - r},${y - r * 1.5} ${x},${y - r * 1.45} Q${x + r},${y - r * 1.5} ${x + r},${y - 1} Q${x + r * 0.5},${y - r * 0.75} ${x},${y - r * 0.6} Q${x - r * 0.5},${y - r * 0.75} ${x - r},${y - 1} Z`, hair, 1.6) + E(x - r * 0.36, y + 1, 1.2, 1.4, '#2B2B2B', 0) + E(x + r * 0.36, y + 1, 1.2, 1.4, '#2B2B2B', 0);
  return F('M4,96 Q4,72 20,72 Q36,72 36,96 Z', '#E8A13A', 2) + h(20, 58, 12, '#F3CFA6', '#7A4E2E') + E(20, 64, 3, 2.4, '#8A3F2A', 1.2)
    + F('M40,96 Q40,58 56,58 Q71,58 71,96 Z', '#5B9BD0', 2) + h(56, 42, 11, '#C98F5E', '#2B2B2B') + L('M51,48 Q56,52 61,48', '#8A3F2A', 1.6) + F('M69,96 Q69,60 83,60 Q97,60 97,96 Z', '#6DAA5B', 2) + h(83, 45, 11, '#F3CFA6', '#B5AEA1') + L('M78,51 Q83,55 88,51', '#8A3F2A', 1.6)
    + F('M6,8 Q6,4 10,4 H38 Q42,4 42,8 V28 Q42,32 38,32 H26 L20,42 L18,32 H10 Q6,32 6,28 Z', '#FFFFFF', 2) + L('M12,13 H36 M12,20 H30', '#6B6558', 2.2); };
OWN.kuivausrumpu = () => R(18, 8, 64, 84, '#EEF1F3', 4, 2.4) + R(18, 8, 64, 16, '#C9D3DA', 3, 2) + E(30, 16, 3.4, 3.4, '#B5482F', 1.6) + R(44, 12, 30, 8, '#FFFFFF', 2, 1.6) + E(50, 58, 25, 25, '#B9C2C9', 2.4) + E(50, 58, 18, 18, '#FFF3D6', 2) + F('M40,62 Q46,50 53,58 Q60,66 63,55 Q64,72 50,73 Q40,72 40,62 Z', '#E8A13A', 1.8) + L('M44,52 q-3,-4 0,-8 M51,50 q-3,-4 0,-8 M58,51 q-3,-4 0,-8', '#D2694A', 2.4);
OWN.pyykkilauta = () => R(24, 8, 9, 86, '#B9793F', 2, 2) + R(67, 8, 9, 86, '#B9793F', 2, 2) + R(31, 12, 38, 16, '#D29A5E', 2, 2) + R(31, 30, 38, 50, '#C9D3DA', 2, 2) + L('M35,37 H65 M35,45 H65 M35,53 H65 M35,61 H65 M35,69 H65 M35,75 H65', '#7C8A94', 2.6);
OWN.rukki = () => L('M20,64 L82,54', '#2B2B2B', 8.4) + L('M20,64 L82,54', '#B9793F', 5.4) + L('M28,64 L20,92 M42,62 L52,92 M76,56 L84,92', '#2B2B2B', 5.4) + L('M28,64 L20,92 M42,62 L52,92 M76,56 L84,92', '#A9672F', 3) + E(34, 42, 26, 26, 'none', 6.4) + `<circle cx="34" cy="42" r="26" fill="none" stroke="#D29A5E" stroke-width="3.4"/>` + [0, 45, 90, 135].map((a) => `<path d="M34,18 V66" stroke="#8A5528" stroke-width="2.2" transform="rotate(${a} 34 42)"/>`).join('') + E(34, 42, 4.4, 4.4, '#8A5528', 1.6) + L('M78,54 V18', '#2B2B2B', 4.8) + L('M78,54 V18', '#A9672F', 2.6) + F('M71,30 Q66,14 78,8 Q90,14 85,30 Q78,35 71,30 Z', '#F3EEE2', 2.2) + R(58, 44, 18, 7, '#F3EEE2', 2, 2) + L('M56,47.5 H78', OUT, 1.6) + L('M34,16 L62,44 M36,68 L62,51', '#6B4A2A', 1.2);
/** counting frame: a frame with rows of ten beads */
OWN.helmitaulu = () => R(10, 14, 80, 74, '#B9793F', 4, 2.6) + R(17, 21, 66, 60, '#FFFDF6', 1, 2) + [0, 1, 2, 3, 4].map((r) => { const y = 28 + r * 11.5, k = [10, 7, 4, 10, 0][r], c = ['#D8453B', '#F2C84B', '#2F6FA8', '#4E9A4E', '#D8453B'][r]; return L(`M17,${y} H83`, '#55504A', 1.4) + Array.from({ length: 10 }, (_, i) => E(i < k ? 20.6 + i * 4.9 : 79.4 - (9 - i) * 4.9, y, 2.35, 4.4, c, 0.8)).join(''); }).join('');
/** oil lamp: a glass chimney, a burner and a round base with oil */
OWN.petroolilamppu = () => F('M42,48 Q34,36 42,24 L44,8 H56 L58,24 Q66,36 58,48 Z', '#EAF4F7', 2.2) + F('M50,46 Q41,38 50,24 Q59,38 50,46 Z', '#F6A93B', 1.4) + F('M50,45 Q46,40 50,33 Q54,40 50,45 Z', '#FFE9A0', 0.2) + R(38, 47, 24, 8, '#C9A14A', 2, 2) + E(65, 51, 3.4, 3.4, '#C9A14A', 1.6) + F('M34,58 Q30,72 42,76 H58 Q70,72 66,58 Q60,54 50,54 Q40,54 34,58 Z', '#7FB0C9', 2.2) + R(45, 75, 10, 9, '#C9A14A', 0, 2) + F('M30,92 Q32,83 50,83 Q68,83 70,92 Z', '#C9A14A', 2.2);
/** a flat wooden bat for beating the wash */
OWN.karttu = () => F('M34,8 Q50,4 66,8 L62,62 H38 Z', '#D29A5E', 2.6) + R(44.5, 61, 11, 32, '#B9793F', 4, 2.4) + L('M44,14 L45,54 M55,13 L54,54', '#B07A42', 1.6);
/** a big wash pot built into a small brick stove, with fire below */
OWN.muuripata = () => R(16, 40, 68, 52, '#C46A4A', 2, 2.6) + [50, 60, 70, 80].map((y, i) => L(`M16,${y} H84`, '#8F4731', 1.4) + [0, 1, 2].map((k) => L(`M${27 + k * 18 + (i % 2) * 9},${y} v10`, '#8F4731', 1.4)).join('')).join('') + F('M36,92 V76 Q50,62 64,76 V92 Z', '#33302B', 2.2) + F('M50,91 Q38,86 47,74 Q49,80 53,72 Q62,86 50,91 Z', '#F6A93B', 1.2) + E(50, 40, 34, 9, '#55504A', 2.6) + E(50, 39, 28, 6, '#CFE4EE', 1.6) + [[38, 20], [52, 14], [64, 22]].map(([x, y]) => `<path d="M${x},${y + 10} q-5,-5 0,-10 q5,-5 0,-10" fill="none" stroke="#A9B4BB" stroke-width="2.6" stroke-linecap="round"/>`).join('') + F('M34,39 Q42,30 50,38 Q58,31 64,39 Q50,46 34,39 Z', '#FFFFFF', 1.4);
/** a mangle: two rollers in a frame, a crank and a sheet between them */
OWN.mankeli = () => R(18, 18, 8, 74, '#8A5528', 2, 2.4) + R(66, 18, 8, 74, '#8A5528', 2, 2.4) + R(14, 88, 64, 6, '#8A5528', 2, 2.2) + F('M30,52 H62 V84 Q54,88 46,84 Q38,80 30,84 Z', '#FFFFFF', 2) + L('M36,58 V78 M46,58 V80 M56,58 V80', '#C9D6DD', 1.6) + R(22, 24, 48, 13, '#E3C08F', 6, 2.4) + R(22, 39, 48, 13, '#E3C08F', 6, 2.4) + L('M74,31 H84 V48 H92', OUT, 5) + L('M74,31 H84 V48 H92', '#9AA3AA', 2.4) + E(92, 48, 4, 5.4, '#8A5528', 1.8);
/** an older washing machine: a round drum on legs with a wringer on top (someone has to stand by it) */
OWN['vanha-pesukone'] = () => L('M30,76 L24,94 M70,76 L76,94', OUT, 6) + L('M30,76 L24,94 M70,76 L76,94', '#9AA3AA', 3) + F('M24,38 H76 L72,78 Q50,84 28,78 Z', '#E9EEF0', 2.6) + E(50, 38, 26, 7, '#C9D6DD', 2.4) + E(50, 38, 20, 4.4, '#8FC1DA', 1.2) + L('M70,40 V12', OUT, 5) + L('M70,40 V12', '#9AA3AA', 2.4) + R(34, 10, 38, 7, '#E3C08F', 3, 2) + R(34, 18, 38, 7, '#E3C08F', 3, 2) + F('M38,20 L30,36 H46 L50,20 Z', '#FFFFFF', 1.6) + E(50, 60, 6, 6, '#2F6FA8', 1.8) + `<path d="M76,62 Q92,64 88,80 Q86,90 94,92" fill="none" stroke="#2B2B2B" stroke-width="2.8"/>`;
