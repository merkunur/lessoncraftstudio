/**
 * _no-world-k-art-5.js: drawings of batch no-world-k made after the review of 2026-12-23: things that were not to be recognised
 * (millipede, reflector, station, a crossing with lights, neck gaiter, noodles from the wok), the place then and now with other
 * things that stayed on every copy, and the scenes of danger with a serious or startled child instead of a laughing one.
 */
'use strict';
const Q = require('./_fr-world-k-art-base.js'), FW = require('./_fr-world-k-art.js'), S0 = require('./_sv-p-themes-art.js'), P3 = require('./_no-world-k-art-3.js');
const { A, B, R, E, L, F, G, OUT, r, e, p, l, rot, range, TX } = Q, { kid } = A, { room } = B, C = Q.C;
const SC = {}, OBJ = {};
/* ------------------------------------------------ things */
/* a real millipede: a long thin body of rings, two short feelers, a great many pairs of thin legs */
OBJ.tusenbein = () => {
  const at = (t) => [8 + 84 * t, 50 + 20 * Math.sin(t * 6.6 + 0.5)], n = 24, legs = [], body = [];
  for (let i = 0; i < n; i++) { const t = i / (n - 1), [x, y] = at(t), [x2, y2] = at(t + 0.01), a = Math.atan2(y2 - y, x2 - x), nx = -Math.sin(a), ny = Math.cos(a), q = i === 0 || i === n - 1 ? 0.7 : 1;
    if (i < n - 1) for (const d of [-1, 1]) legs.push(`M${(x + nx * d * 4).toFixed(1)},${(y + ny * d * 4).toFixed(1)} l${(nx * d * 9 * q + Math.cos(a) * -1.5).toFixed(1)},${(ny * d * 9 * q + Math.sin(a) * -1.5).toFixed(1)}`);
    body.push([x, y, 5.6 * q + (i === n - 1 ? 2.6 : 0)]); }
  const [hx, hy] = at(1);
  return l(legs.join(' '), OUT, 1.7) + body.map(([x, y, q], i) => e(x, y, q, q, i === n - 1 ? '#8A4B2A' : i % 2 ? '#A5673C' : '#8A4B2A', 1.5)).join('') + l(`M${hx + 4},${hy - 5} l5,-7 M${hx + 7},${hy - 1} l7,-3`, OUT, 1.8) + e(hx + 3, hy - 1.5, 1.4, 1.4, '#FFFFFF', 0.6);
};
/* a reflector on a string, without any rays: it does not give light of its own */
OBJ.refleks = () => l('M50,8 V40', '#5B6B7A', 2.6) + p('M28,6 H70 q5,0 5,4 q0,4 -5,4 H30', 'none', 2.4) + e(29, 8, 4, 4, '#C3CBD1', 2) + e(50, 64, 27, 27, '#E9EEF2', 2.8) + e(50, 64, 21, 21, '#D6DDE3', 1.4) + p('M50,46 L55.4,57.6 L68,59 L58.6,67.6 L61.2,80 L50,73.6 L38.8,80 L41.4,67.6 L32,59 L44.6,57.6 Z', '#F6F8FA', 2) + e(50, 40.5, 2.6, 2.6, '#FFFFFF', 1.6);
/* a neck gaiter: what children wear round the neck in the barnehage */
OBJ.hals = () => p('M14,98 Q14,80 36,77 L64,77 Q86,80 86,98 Z', '#D9DDE0', 2.8) + e(50, 34, 25, 27, '#F6D3B3', 2.8) + p('M25,30 Q25,5 50,5 Q75,5 75,30 Q62,20 50,20 Q36,20 25,30 Z', '#8A5A34', 2.8) + e(41, 36, 2.6, 3.2, '#2B2B2B', 0) + e(59, 36, 2.6, 3.2, '#2B2B2B', 0) + p('M24,46 Q36,54 50,54 Q64,54 76,46 L82,80 Q66,90 50,90 Q34,90 18,80 Z', '#4A76CF', 2.8) + l('M23,58 Q36,66 50,66 Q64,66 77,58', '#F2C43A', 3.6) + l('M21,69 Q35,78 50,78 Q65,78 79,69', '#FFFFFF', 3.6);
/* noodles from the wok: a wok pan with vegetables and noodles, and chopsticks */
OBJ.wok = () => l('M78,46 L98,34', '#3E3A36', 7) + l('M78,46 L98,34', '#8A5A33', 4) + p('M8,48 H82 Q80,84 54,86 H36 Q10,84 8,48 Z', '#4C535C', 2.8) + e(45, 48, 37, 12, '#6B747E', 2.6) + l('M16,48 q8,-9 15,0 t15,0 t15,0 t13,-1 M20,53 q8,-8 14,0 t14,0 t14,0 M24,44 q8,-7 14,0 t14,0 t14,0', OUT, 5) + l('M16,48 q8,-9 15,0 t15,0 t15,0 t13,-1 M20,53 q8,-8 14,0 t14,0 t14,0 M24,44 q8,-7 14,0 t14,0 t14,0', '#F2D58A', 3.2) + [[30, 42, C.GREEN], [58, 44, C.RED], [44, 52, C.ORANGE], [66, 51, C.GREEN], [24, 51, C.RED]].map(([x, y, c]) => e(x, y, 4, 3, c, 1.3)).join('') + l('M50,44 L78,6 M56,46 L88,10', OUT, 5) + l('M50,44 L78,6 M56,46 L88,10', '#D9A05B', 2.8);

/* ------------------------------------------------ in the town: a big station, a crossing with many lights */
SC.togstasjon = () => { const vogn = (x, w, c = '#D7282F') => R(x, 44, w, 40, c, 3, 1.7) + range(Math.floor((w - 6) / 13), (i) => R(x + 6 + i * 13, 51, 9, 12, '#CFE9F6', 1, 1.1)) + R(x, 68, w, 4, '#FFFFFF', 0, 0.8);
  return R(0, 0, 160, 120, '#E4F2FA', 0, 0) + F('M0,22 L80,3 L160,22 L160,31 L80,12 L0,31 Z', '#5B6B7A', 1.6) + [16, 80, 144].map((x) => L(`M${x},${x === 80 ? 12 : 28} V92`, OUT, 3.6) + L(`M${x},${x === 80 ? 12 : 28} V92`, '#8D979E', 1.6)).join('')
    + vogn(-8, 46) + vogn(41, 46) + F('M90,44 H126 Q146,50 152,76 V84 H90 Z', '#D7282F', 1.7) + range(3, (i) => R(95 + i * 12, 51, 8, 12, '#CFE9F6', 1, 1.1)) + F('M130,52 Q140,56 144,66 H130 Z', '#CFE9F6', 1.2) + L('M90,70 H149', '#FFFFFF', 3.4)
    + [4, 28, 52, 76, 102, 134].map((x) => E(x, 87, 4.4, 4.4, '#3E3A36', 1.2)).join('') + L('M0,92 H160', '#6E757C', 2.4) + R(0, 97, 160, 23, '#D5DBE0', 0, 1.4) + L('M0,101 H160', '#F2C43A', 2.6) + E(80, 26, 8.5, 8.5, '#FFFFFF', 1.7) + L('M80,26 V20.5 M80,26 H84', OUT, 1.5)
    + big2(30, 118) + kid(4, 48, { y: 118, s: 0.4 }) + kid(2, 118, { y: 118, s: 0.42 }) + R(128, 108, 9, 9, '#4A76CF', 1.4, 1.2) + L('M130,108 v-5 h5 v5', OUT, 1.1); };
const big2 = (x, y) => Q.big(0, x, { y, s: 0.42 });
SC.lyskryss = () => { const gf = (x, y, w, h, n, vert) => range(n, (i) => (vert ? R(x, y + i * (h / n), w, h / n - 3, '#FFFFFF', 0, 0) : R(x + i * (w / n), y, w / n - 3, h, '#FFFFFF', 0, 0)));
  const lys = (x, y, on) => L(`M${x},${y} V${y + 36}`, OUT, 3.4) + L(`M${x},${y} V${y + 36}`, '#9AA3AB', 1.4) + R(x - 7.5, y - 25, 15, 31, '#34383F', 3, 1.4) + [[-18, '#E5392F', 'r'], [-9.5, '#F2B233', 'g'], [-1, '#4DB45E', 'v']].map(([d, c, k]) => E(x, y + d, 3.6, 3.6, k === on ? c : '#5A6069', 0.7)).join('');
  return R(0, 0, 160, 120, '#CBE3B4', 0, 0) + R(0, 44, 160, 38, '#8D949B', 0, 0) + R(60, 0, 40, 120, '#8D949B', 0, 0) + L('M0,63 H36 M124,63 H160', '#FFFFFF', 1.6, ' stroke-dasharray="8 5"') + L('M80,0 V22 M80,104 V120', '#FFFFFF', 1.6, ' stroke-dasharray="8 5"') + gf(62, 30, 38, 10, 5, false) + gf(62, 86, 38, 10, 5, false) + gf(45, 46, 11, 36, 5, true) + gf(104, 46, 11, 36, 5, true)
    + `<g transform="translate(22 60) scale(.5)">${Q.car(0, 0, 1, C.BLUE)}</g><g transform="translate(140 80) scale(.5)">${Q.car(0, 0, 1, C.GOLD)}</g>` + lys(40, 30, 'r') + lys(120, 30, 'v') + lys(40, 88, 'v') + lys(120, 88, 'r'); };
/* the block tower with the missing block, without the white oval of the older drawing */
SC.leteklosser = () => room('#F2F4E6') + kid(6, 56, { s: 1.35, y: 118, mood: 'sad', ra: [9, 6, 17, 4], la: [-9, 6, -17, 4] }) + range(3, (i) => R(108, 94 - i * 18, 18, 18, [C.RED, C.GOLD, C.BLUE][i], 1, 1.8)) + '<rect x="108.8" y="40.8" width="16.4" height="16.4" rx="2" fill="none" stroke="#F08A3C" stroke-width="2" stroke-dasharray="4 3"/>' + TX(117, 55, '?', 14, C.ORANGE);

/* ------------------------------------------------ one place, then and now: stedtid#<copy>f and stedtid#<copy>n */
const STED = {   // what stays, what was there before only, what is new: other things on every copy
  1: [['fjell', 'kirke', 'vann'], ['hus', 'gjerde', 'kjerre'], ['blokk', 'butikk', 'bil']],
  2: [['fjell', 'hus', 'gjerde'], ['tre', 'kjerre'], ['blokk', 'butikk', 'bil']],
  3: [['kirke', 'hus', 'tre'], ['gjerde', 'kjerre'], ['blokk', 'butikk', 'bil']],
  4: [['vann', 'tre', 'hus'], ['gjerde', 'kjerre'], ['blokk', 'butikk', 'bil']],
  5: [['kirke', 'gjerde', 'fjell'], ['hus', 'kjerre'], ['blokk', 'butikk', 'bil']],
};
const vogn = () => { const X = 58, Y = 74, h = '#9C6B3F'; return p(`M${X - 4},${Y - 24} q12,-6 26,-2 l8,-14 q6,-4 10,2 l6,8 -5,4 -8,-3 -4,12 q0,6 -4,8 l1,13 h-5 l-2,-12 h-14 l-1,12 h-5 l0,-14 q-4,-5 -3,-14 Z`, h, 2.2) + l(`M${X - 4},${Y - 22} q-7,3 -6,12 M${X + 30},${Y - 40} q-6,6 -7,14`, '#5B3A21', 3) + e(X + 41, Y - 35, 1.2, 1.2, OUT, 0) + l(`M${X - 40},${Y - 14} H${X + 10}`, '#6B4426', 3) + p(`M${X - 56},${Y - 30} H${X - 16} L${X - 20},${Y - 12} H${X - 52} Z`, '#C98F58', 2.2) + p(`M${X - 52},${Y - 30} q6,-12 16,-6 q10,-8 18,6 Z`, '#E8CD6A', 2) + e(X - 37, Y - 6, 10, 10, '#F1E7D3', 2.6) + l(`M${X - 47},${Y - 6} h20 M${X - 37},${Y - 16} v20`, '#7B5230', 1.8); };
OBJ.stedting = (k) => (k === 'tre' ? r(43, 58, 14, 36, '#8A5A33', 1, 2.6) + p('M50,6 q20,-2 24,16 q16,6 10,24 q-6,18 -24,14 q-10,8 -20,0 q-20,4 -24,-14 q-6,-18 10,-24 q4,-18 24,-16 Z', '#5FAF5B', 2.8) : k === 'kjerre' ? vogn() : P3.OBJ.sted(k));
const PLASS = { kirke: [4, 34, 0.42], hus: [44, 47, 0.36], tre: [74, 40, 0.42], blokk: [101, 30, 0.44], butikk: [122, 45, 0.4], gjerde: [3, 66, 0.3], kjerre: [60, 72, 0.52], bil: [54, 76, 0.42] };
SC.stedtid = (arg) => { const [stay, old, neu] = STED[Number(arg[0])], naa = arg[1] === 'n', har = stay.concat(naa ? neu : old), put = (k) => `<g transform="translate(${PLASS[k][0]} ${PLASS[k][1]}) scale(${PLASS[k][2]})">${OBJ.stedting(k)}</g>`;
  return R(0, 0, 160, 120, '#E4F2FA', 0, 0) + (har.includes('fjell') ? F('M-2,56 L34,12 L52,34 L66,22 L98,56 Z', '#8FA6B8', 1.5) + F('M34,12 L25,23 L31,21.5 L35,26 L40,20.6 L42.4,21.6 Z M66,22 L58.6,28.4 L63,28 L67,32 L71,29 L73,29 Z', '#FFFFFF', 0.9) : F('M0,52 Q30,34 62,48 Q100,30 160,46 V62 H0 Z', '#9CCB8E', 1))
    + (har.includes('vann') ? F('M0,50 H160 V68 H0 Z', '#8CC6E8', 1.2) + L('M12,58 q5,-4 10,0 t10,0 M66,57 q5,-4 10,0 t10,0 M138,58 q5,-4 10,0 t10,0', '#FFFFFF', 1.6) : '') + F(`M0,${har.includes('vann') ? 66 : 54} Q80,${har.includes('vann') ? 61 : 48} 160,${har.includes('vann') ? 66 : 54} V120 H0 Z`, '#B7DB94', 1)
    + (naa ? F('M0,94 H160 V116 H0 Z', '#7D858C', 1.4) + L('M6,105 H154', '#FFFFFF', 1.8, ' stroke-dasharray="12 8"') : F('M0,96 Q80,90 160,96 V112 Q80,106 0,112 Z', '#D8BF92', 1.3)) + ['tre', 'blokk', 'kirke', 'hus', 'butikk', 'gjerde', 'kjerre', 'bil'].filter((k) => har.includes(k)).map(put).join(''); };
const stedet = (v) => STED[(v - 1) % 5 + 1];

/* ------------------------------------------------ danger: the same scenes, but nobody laughs */
const NUL = '-?[\\d.]+', PT = `(${NUL}),(${NUL})`, SMIL = new RegExp(`<path d="M${PT} Q${PT} ${PT} Q${PT} ${PT} Q${PT} ${PT} Z" fill="#9B3B34"[^>]*/>(?:<path d="M${NUL},${NUL} L${NUL},${NUL}" stroke="#FFFFFF"[^>]*/>)?`, 'g');
const uten = (how) => (s) => { let n = 0; const t = s.replace(SMIL, (m, ...a) => { n++; const [x0, y0, , , x1, , , , , yb] = a.map(Number), w = (x1 - x0) / 2, cx = (x0 + x1) / 2, cy = (y0 + yb) / 2, f = (q) => q.toFixed(1); return how === 'o' ? `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(w * 0.5)}" ry="${f(w * 0.62)}" fill="#8C2F2B" stroke="#3A3530" stroke-width="0.8"/>` : `<path d="M${f(cx - w * 0.68)},${f(cy + 0.4)} Q${f(cx)},${f(cy - 0.9)} ${f(cx + w * 0.68)},${f(cy + 0.4)}" fill="none" stroke="#3A3530" stroke-width="1.2" stroke-linecap="round"/>`; }); if (!n) throw new Error('no-world-k art: no smile to take away'); return t; };
const fra = (k) => (FW.SC[k] ? FW.SC[k] : S0.SC[k] || S0.A0.SC[k]);
for (const [k, how] of [['tv-rougecourt', 'o'], ['tv-entrevoitures', 'o'], ['tv-telephone', 'flat'], ['eq-sombre', 'flat'], ['eq-bras', 'flat'], ['eq-casquemal', 'flat'], ['brygga', 'flat'], ['bygge', 'flat'], ['vag', 'o'], ['parking', 'o'], ['grilleouverte', 'flat'], ['velotete', 'flat']]) SC['uro-' + k] = (a) => uten(how)(fra(k)(Number(a || 0)));
/* in the car: standing, holding on to the seats, not cheering */
SC['uro-eq-debout'] = (a) => fra('eq-debout')(Number(a || 0));
module.exports = { SC, OBJ, STED, stedet };
