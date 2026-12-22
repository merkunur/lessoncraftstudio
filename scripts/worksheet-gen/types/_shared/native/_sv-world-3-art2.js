/**
 * _sv-world-3-art2.js: the large drawings of batch sv-world-3 that a page asks about: the way of the air, a day of 24 boxes,
 * the pendulum, the orbits, four bridges, the torch cut open, the compass, the map of a school yard, the long barrow and the
 * passage grave, the lorry and its blind spots, the map of Sweden (with Gotland and Öland), the scale map, the time line, the
 * way to America. Every function takes the width; L = { place: letter }.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const N2 = require('../noso-sv-2-kit.js');
const { R, E, L: P, F, G, TX, person, sun, spruce, OUT } = A;
const { RED, GREEN, DGREEN, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE } = B.C;
const wrap = (w, vw, vh, inner, name) => `<div data-dk-box data-w3-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${Math.round(w)}px;height:${Math.round(w * vh / vw)}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w)}" height="${Math.round(w * vh / vw)}" viewBox="0 0 ${vw} ${vh}" data-lcs-prim="ns-art">${inner}</svg></div>`;
const mark = (x, y, s, r = 12) => (s ? E(x, y, r, r, '#FFFFFF', 2) + TX(x, y + r * 0.42, s, r * 1.3) : '');
const lead = (x, y, x2, y2, s, r = 12) => (s ? P(`M${x},${y} L${x2},${y2}`, OUT, 1.6) + E(x, y, 2.4, 2.4, OUT, 0) + mark(x2, y2, s, r) : '');
const txt = (x, y, s, z = 14, a = 'middle', c = OUT, w = 800) => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="'Nunito',sans-serif" font-weight="${w}" font-size="${z}" fill="${c}">${s}</text>`;
const arrow = (x1, y1, x2, y2, c = RED, w = 3.4) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (t) => `${(x2 - Math.cos(a + t) * 11).toFixed(1)},${(y2 - Math.sin(a + t) * 11).toFixed(1)}`; return P(`M${x1},${y1} L${x2},${y2} M${q(0.45)} L${x2},${y2} L${q(-0.45)}`, c, w); };

/* ------------------------------------------------------------ the body */
function lungs(w, L) {
  let b = R(0, 0, 300, 262, '#F3F7FA', 0, 0) + F('M58,262 Q56,176 92,160 Q122,152 126,136 L126,120 Q98,108 98,70 Q98,24 146,20 Q194,20 198,66 L206,84 L197,90 L196,104 Q194,120 170,122 L170,138 Q176,152 206,160 Q242,176 242,262 Z', '#F2CDAE', 2.2);
  b += F('M99,72 Q92,18 148,14 Q196,14 200,56 Q170,44 150,46 Q128,48 126,72 L120,86 L110,84 Z', '#6B4A32', 1.8) + E(178, 66, 3.4, 4, '#2A211C', 0) + P('M172,56 L184,55', '#6B4A32', 2.6) + P('M180,103 Q188,104 193,101', '#B5564C', 2.6);
  // the way of the air: nose, throat, windpipe, two branches
  b += P('M201,84 Q170,80 158,94 Q150,104 150,122 L150,184', '#4F93C8', 10) + P('M201,84 Q170,80 158,94 Q150,104 150,122 L150,184', '#CFE8F8', 6);
  b += F('M138,176 Q100,164 84,206 Q76,244 92,250 Q128,250 138,232 Z', '#F0A5A0', 2) + F('M162,176 Q200,164 216,206 Q224,244 208,250 Q172,250 162,232 Z', '#F0A5A0', 2);
  b += P('M150,180 Q148,190 132,198 L112,214 M132,198 L122,222 M150,180 Q152,190 168,198 L188,214 M168,198 L178,222', '#4F93C8', 7) + P('M150,180 Q148,190 132,198 L112,214 M132,198 L122,222 M150,180 Q152,190 168,198 L188,214 M168,198 L178,222', '#CFE8F8', 3.6);
  b += arrow(236, 84, 212, 84, '#4F93C8');
  return wrap(w, 300, 262, b + lead(200, 80, 238, 58, L.nasa) + lead(150, 150, 62, 126, L.strupe) + lead(164, 194, 262, 168, L.ror) + lead(96, 230, 32, 216, L.lunga), 'lungor');
}
/** 24 boxes, from seven in the morning to seven the next morning, two rows of twelve; with a key to colour */
function dayStrip(w, key) {
  const bw = (w - 8) / 12; let b = '';
  for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const h = (7 + r * 12 + i) % 24, x = 4 + i * bw, y = 24 + r * 58; b += `<rect x="${x.toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="32" fill="#FFFFFF" stroke="#8C857A" stroke-width="1.6"/>` + txt((x + 1).toFixed(1), y - 5, String(h), 13.5, i ? 'middle' : 'start'); }
  [0, 1].forEach((r) => { b += txt(w - 4, 24 + r * 58 - 5, String(r ? 7 : 19), 13.5, 'end'); });
  const kw = (w - 8) / key.length; key.forEach((k, i) => { b += `<rect x="${(4 + i * kw).toFixed(1)}" y="126" width="26" height="26" rx="4" fill="#FFFFFF" stroke="#33302B" stroke-width="2"/>` + txt((38 + i * kw).toFixed(1), 144, k, 15.5, 'start'); });
  return wrap(w, w, 160, b, 'dygn');
}
/* ------------------------------------------------------------ forces */
const bookTable = (w) => wrap(w, 300, 150, R(0, 0, 300, 150, '#F6F1E6', 0, 0) + R(40, 80, 220, 10, WOOD, 2, 2) + R(56, 90, 10, 60, WOOD, 0, 1.6) + R(234, 90, 10, 60, WOOD, 0, 1.6) + R(110, 60, 80, 20, '#5F8FB8', 2, 2) + R(114, 64, 76, 12, '#FFFFFF', 0, 1.2) + R(110, 60, 80, 6, '#5F8FB8', 2, 1.6), 'bok');
function pendulum(w) {
  const x = 104, y = 24, r = 104, at = (a) => [x + Math.sin(a) * r, y + Math.cos(a) * r], [p, q] = [at(-0.42), at(0.42)];
  return wrap(w, 300, 176, R(0, 0, 300, 176, '#F3F7FA', 0, 0) + R(0, 6, 150, 12, WOOD, 2, 1.8) + P(`M${x},${y - 6} L${p[0]},${p[1]}`, '#C9BFAE', 2, ' stroke-dasharray="5 5"') + E(p[0], p[1], 11, 11, '#E6E1D6', 1.4) + P(`M${x},${y - 6} L${q[0]},${q[1]}`, OUT, 2.2) + E(q[0], q[1], 12, 12, '#AEB8C0', 2) + E(q[0], q[1], 5, 5, '#F3F7FA', 1.6) + P(`M${p[0] + 4},${p[1] + 24} Q${x},${y + r + 34} ${q[0] - 4},${q[1] + 24}`, RED, 2.8) + P(`M${p[0] + 14},${p[1] + 24} L${p[0] + 3},${p[1] + 23} L${p[0] + 8},${p[1] + 34} M${q[0] - 14},${q[1] + 24} L${q[0] - 3},${q[1] + 23} L${q[0] - 8},${q[1] + 34}`, RED, 2.8) + txt(172, 70, 'snöre 40 cm', 15, 'start') + txt(172, 112, 'en mutter', 15, 'start') + txt(172, 146, 'fram och tillbaka', 14, 'start', RED) + txt(172, 163, '= en svängning', 14, 'start', RED), 'pendel');
}
/* ------------------------------------------------------------ sun and earth */
/** hours of daylight, from the latitude and the day of the year (sun 0.833 degrees below the horizon, as in the almanac) */
const hours = (lat, day) => { const r = Math.PI / 180, d = Math.asin(Math.sin(23.44 * r) * Math.sin((2 * Math.PI / 365.24) * (day - 81) + 0.0334 * Math.sin((2 * Math.PI / 365.24) * (day - 3)))), c = (Math.sin(-0.833 * r) - Math.sin(lat * r) * Math.sin(d)) / (Math.cos(lat * r) * Math.cos(d)); return c >= 1 ? 0 : c <= -1 ? 24 : 24 / Math.PI * Math.acos(c); };
function orbits(w, L) {
  let b = R(0, 0, 400, 224, '#26304A', 0, 0) + [[30, 30], [84, 196], [350, 24], [376, 120], [236, 18], [18, 120], [330, 206]].map(([x, y]) => E(x, y, 1.6, 1.6, '#FFF3B8', 0)).join('');
  b += `<ellipse cx="170" cy="112" rx="140" ry="86" fill="none" stroke="#E9EEF2" stroke-width="2" stroke-dasharray="7 6"/>` + `<circle cx="300" cy="144" r="42" fill="none" stroke="#E9EEF2" stroke-width="1.8" stroke-dasharray="4 4"/>`;
  b += Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return P(`M${(170 + Math.cos(a) * 40).toFixed(1)},${(112 + Math.sin(a) * 40).toFixed(1)} L${(170 + Math.cos(a) * 49).toFixed(1)},${(112 + Math.sin(a) * 49).toFixed(1)}`, GOLD, 3.4); }).join('') + E(170, 112, 34, 34, GOLD, 2);
  b += E(300, 144, 18, 18, '#6FB3DC', 2) + F('M288,136 Q296,130 302,136 Q300,146 292,146 Z M302,150 Q310,146 314,150 Q310,158 303,158 Z', '#7CBF6A', 1) + E(334, 119, 7.4, 7.4, '#D8DEE4', 1.7);
  b += arrow(76, 48, 60, 58, '#FFFFFF', 2.6) + arrow(264, 122, 258, 134, '#FFFFFF', 2.4);
  return wrap(w, 400, 224, b + mark(170, 112, L.sol, 14) + lead(290, 156, 262, 196, L.jord, 13) + lead(338, 116, 372, 90, L.mane, 13), 'banor');
}
/* ------------------------------------------------------------ technology */
const deck = (y) => R(6, y, 318, 7, '#6B747E', 0, 1.6), bank = F('M0,60 L34,60 L46,120 L0,120 Z M330,60 L296,60 L284,120 L330,120 Z', '#A9C98A', 1.6);
const BRONAMN = { balk: 'balkbro', bage: 'bågbro', fack: 'fackverksbro', hang: 'hängbro' };
const BRO = {
  balk: () => deck(56) + [118, 206].map((x) => R(x, 63, 11, 48, '#B9C4CE', 0, 1.6)).join(''),
  bage: () => P('M44,104 Q165,-6 286,104', '#7A8590', 9) + P('M44,104 Q165,-6 286,104', '#C6CFD6', 5.5) + deck(56) + [92, 238].map((x) => P(`M${x},62 L${x},76`, '#7A8590', 3)).join('') + [128, 165, 202].map((x) => P(`M${x},56 L${x},${x === 165 ? 50 : 54}`, '#7A8590', 3)).join(''),
  fack: () => deck(62) + P('M40,62 L65,26 L265,26 L290,62 M65,26 L90,62 L115,26 L140,62 L165,26 L190,62 L215,26 L240,62 L265,26', '#5C6873', 4.4),
  hang: () => P('M4,50 L92,10 Q165,76 238,10 L326,50', '#5C6873', 3.4) + [110, 128, 146, 165, 184, 202, 220].map((x) => { const t = (x - 92) / 146, y = 10 * (1 - t) * (1 - t) + 2 * t * (1 - t) * 76 + 10 * t * t; return P(`M${x},${y.toFixed(1)} L${x},58`, '#5C6873', 1.8); }).join('') + deck(58) + [92, 238].map((x) => R(x - 6, 6, 12, 104, '#C8705A', 1, 1.8)).join(''),
};
function bridges(w, L) {
  const cw = (w - 12) / 2, h = 126, order = Object.keys(BRO).sort((x, y) => String(L[x]).localeCompare(String(L[y]))); let b = '';
  order.forEach((k, i) => { const x = (i % 2) * (cw + 12), y = Math.floor(i / 2) * (h + 10); b += `<g data-w3-one="${BRONAMN[k]}" transform="translate(${x} ${y})"><clipPath id="br${i}"><rect width="${cw}" height="${h}" rx="9"/></clipPath><g clip-path="url(#br${i})">${R(0, 0, cw, h, '#E4F2FA', 0, 0)}<g transform="translate(${(cw - 330) / 2} 8)">${F('M-20,94 Q60,88 165,94 T350,94 L350,130 L-20,130 Z', WATER, 0)}${bank}${BRO[k]()}</g></g>${`<rect width="${cw}" height="${h}" rx="9" fill="none" stroke="#CDBFA4" stroke-width="2"/>`}${mark(18, 18, L[k], 13)}</g>`; });
  return wrap(w, w, 262, b, 'broar');
}
function torch(w, L) {
  let b = R(0, 0, 560, 158, '#F3F7FA', 0, 0) + F('M54,52 L372,52 L424,30 L456,30 L456,132 L424,132 L372,110 L54,110 Q42,110 42,98 L42,64 Q42,52 54,52 Z', '#D8DEE4', 2.4) + R(60, 60, 312, 42, '#FFFFFF', 3, 1.4);
  b += P('M62,81 L68,66 L76,96 L84,66 L92,96 L98,81', OUT, 5) + P('M62,81 L68,66 L76,96 L84,66 L92,96 L98,81', '#C6CFD6', 2.8);
  b += [102, 224].map((x) => R(x, 64, 112, 34, GOLD, 3, 2) + R(x, 64, 30, 34, '#3F4A56', 3, 1.6) + R(x + 112, 74, 7, 14, '#C6CFD6', 1, 1.5) + TX(x + 98, 87, '+', 20) + TX(x + 15, 86, '−', 18, '#FFFFFF')).join('');
  b += R(210, 42, 50, 11, RED, 4, 2) + F('M384,81 Q388,46 446,36 L446,126 Q388,116 384,81 Z', '#EAF4F8', 2.2) + R(362, 72, 26, 18, '#C6CFD6', 1, 1.6) + E(400, 81, 13, 13, '#FFF3B8', 2) + P('M394,88 L397,78 q3,-5 5,0 L406,88', OUT, 1.5);
  b += [[470, 50], [474, 81], [470, 112]].map(([x, y]) => P(`M${x},${y} L${x + 52},${y + (y - 81) * 0.35}`, GOLD, 4)).join('');
  return wrap(w, 560, 158, b + lead(80, 92, 80, 138, L.fjader) + lead(200, 92, 200, 138, L.batteri) + lead(236, 44, 290, 18, L.knapp) + lead(400, 84, 372, 138, L.lampa) + lead(432, 42, 400, 16, L.spegel), 'ficklampa');
}
function compass(w, L) {
  const at = { N: [125, 26], O: [226, 125], S: [125, 226], V: [24, 125] }; let b = E(125, 125, 84, 84, '#FFFFFF', 5) + E(125, 125, 76, 76, '#FBF7EC', 1.4);
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; b += P(`M${(125 + Math.cos(a) * 74).toFixed(1)},${(125 + Math.sin(a) * 74).toFixed(1)} L${(125 + Math.cos(a) * (i % 6 ? 68 : 60)).toFixed(1)},${(125 + Math.sin(a) * (i % 6 ? 68 : 60)).toFixed(1)}`, OUT, i % 6 ? 1.4 : 3); }
  b += F('M125,66 L136,125 L114,125 Z', RED, 1.8) + F('M125,184 L136,125 L114,125 Z', '#FFFFFF', 1.8) + E(125, 125, 5, 5, GOLD, 1.6);
  for (const k of Object.keys(at)) b += mark(at[k][0], at[k][1], L[k], 17);
  return wrap(w, 250, 250, b, 'kompass');
}
/** the map of a school yard with a start, five controls and the finish; the signs are those of a sprint map */
function schoolMap(w) {
  const V = '#B0287F', ctl = (x, y, n, tx, ty) => `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${V}" stroke-width="3"/>` + txt(tx, ty, n, 19, 'middle', V), ln = (a, b2) => { const d = Math.hypot(b2[0] - a[0], b2[1] - a[1]), ux = (b2[0] - a[0]) / d, uy = (b2[1] - a[1]) / d; return P(`M${a[0] + ux * 20},${a[1] + uy * 20} L${b2[0] - ux * 20},${b2[1] - uy * 20}`, V, 2.4); };
  let b = R(0, 0, 440, 250, '#FDF3D2', 0, 0) + R(20, 18, 150, 92, '#F9C94A', 0, 0) + F('M250,28 L372,28 L372,74 L330,74 L330,104 L250,104 Z', '#8D8D8D', 3) + R(36, 176, 66, 46, '#8D8D8D', 0, 3);
  b += P('M8,142 Q110,120 190,150 Q260,176 330,150 T436,170', '#222222', 3, ' stroke-dasharray="10 6"') + P('M400,12 L400,120', '#222222', 3) + [30, 56, 82, 108].map((y) => P(`M400,${y} l9,4`, '#222222', 2.6)).join('') + E(96, 44, 8, 8, '#111111', 0) + [[300, 212], [196, 60], [236, 222], [150, 204]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="none" stroke="#2E8F4B" stroke-width="5"/>`).join('');
  const S = [212, 126], C = [[250, 92], [96, 44], [150, 204], [400, 100], [330, 150]]; C[0] = [264, 104];
  b += `<path d="M${S[0]},${S[1] - 17} L${S[0] + 16},${S[1] + 11} L${S[0] - 16},${S[1] + 11} Z" fill="none" stroke="${V}" stroke-width="3"/>` + [S, ...C].slice(0, 5).map((p, i) => ln(p, [S, ...C][i + 1])).join('') + ln(C[4], [372, 220]);
  b += ctl(C[0][0], C[0][1], '1', 292, 126) + ctl(C[1][0], C[1][1], '2', 68, 38) + ctl(C[2][0], C[2][1], '3', 122, 214) + ctl(C[3][0], C[3][1], '4', 424, 118) + ctl(C[4][0], C[4][1], '5', 306, 180) + `<circle cx="372" cy="220" r="17" fill="none" stroke="${V}" stroke-width="3"/><circle cx="372" cy="220" r="11.5" fill="none" stroke="${V}" stroke-width="3"/>`;
  b += arrow(420, 236, 420, 200, OUT, 2.6) + txt(420, 194, 'N', 14);
  return wrap(w, 440, 250, b + `<rect x="1" y="1" width="438" height="248" rx="9" fill="none" stroke="#CDBFA4" stroke-width="2"/>`, 'karta');
}
module.exports = { lungs, dayStrip, bookTable, pendulum, hours, orbits, bridges, torch, compass, schoolMap, wrap, mark, lead, txt, arrow, N2, ...require('./_sv-world-3-art3.js').make({ A, B, N2, wrap, mark, lead, txt, arrow }) };
