/**
 * _sv-world-2-art2.js: the large drawings of batch sv-world-2 that a page asks about: the body seen from the front with five
 * organs, the thermometer, the mirror, the kickbike course, the orienteering map, the map of Sweden with a number in each
 * landskap and the shoreline of the land that rises. Every function takes the width or the height it gets.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-2-art.js');
const W1 = require('./_sv-world-1-art2.js');
const N2 = require('../noso-sv-2-kit.js');
const { R, E, L, F, G, TX, f1, person, sun, spruce, OUT } = A;
const { RED, GREEN, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE } = B.C;
const { arrow } = B;
const { wrap, mark } = W1;
const INNER = (name, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${B.OWN[name]()}</g>`;

/* ---------------------------------------------------------------- the organs. The heart lies almost in the middle, a little to the left of the body's owner */
const ORG = { hjarna: { at: [120, 34], m: [34, 26] }, hjarta: { at: [128, 128], m: [222, 104] }, lungor: { at: [96, 118], m: [20, 104] }, magsack: { at: [136, 166], m: [222, 166] }, tarmar: { at: [112, 206], m: [20, 206] } };
function organs(h, letters, { quiet = false } = {}) {
  let b = R(0, 0, 240, 272, '#F3F8FA', 10, 0);
  const skin = '#F2D3B8';
  // the outline: head, neck, trunk, arms, and shorts at the bottom
  b += F('M100,70 L100,84 Q74,86 62,100 Q48,118 44,168 Q42,196 38,218 L52,222 Q60,196 64,170 L70,140 L72,200 L70,236 L170,236 L168,200 L170,140 L176,170 Q180,196 188,222 L202,218 Q198,196 196,168 Q192,118 178,100 Q166,86 140,84 L140,70 Z', skin, 2.4);
  b += E(120, 42, 36, 40, skin, 2.4) + E(84, 46, 5, 8, skin, 2) + E(156, 46, 5, 8, skin, 2);
  b += F('M66,226 L174,226 L180,270 L126,270 L120,250 L114,270 L60,270 Z', BLUE, 2.4);
  // the brain in the upper half of the head, the face below it
  b += F('M92,38 Q86,24 98,18 Q102,8 114,10 Q122,4 130,10 Q142,8 144,20 Q154,26 148,38 Q134,44 120,42 Q104,44 92,38 Z', '#E8A0A0', 1.9) + L('M120,8 Q116,20 122,28 Q118,36 120,42 M102,20 Q110,22 106,32 M134,18 Q128,24 136,32', '#B5646A', 1.7);
  b += E(107, 54, 2.6, 2.6, OUT, 0) + E(133, 54, 2.6, 2.6, OUT, 0) + L('M111,67 Q120,73 129,67', OUT, 2.2);
  b += R(116, 84, 8, 24, '#E8A9A0', 3, 1.5) + F('M112,98 Q84,100 80,136 Q78,156 94,154 Q112,150 113,132 Z', '#F0AFA6', 1.9) + F('M128,98 Q156,100 160,136 Q162,156 146,154 Q128,150 127,132 Z', '#F0AFA6', 1.9);
  b += F('M122,112 Q136,108 140,120 Q142,134 126,146 Q112,138 112,124 Q113,114 122,112 Z', '#C9454B', 1.9) + L('M122,112 L120,104 M129,110 L132,103', '#C9454B', 4);
  b += F('M124,154 Q140,150 152,160 Q160,172 148,182 Q134,188 122,180 L114,184 L111,178 L120,174 Q130,172 128,164 Z', '#E9A79B', 1.9);
  b += L('M88,222 L88,196 Q88,190 96,190 L146,192 Q153,192 153,200 L153,222', '#C9776B', 11) + L('M88,222 L88,196 Q88,190 96,190 L146,192 Q153,192 153,200 L153,222', '#F0B9A8', 8) + L('M102,202 L138,202 Q144,207 138,211 L104,211 Q98,216 104,220 L138,220', '#C9776B', 7.4) + L('M102,202 L138,202 Q144,207 138,211 L104,211 Q98,216 104,220 L138,220', '#F6D0BF', 4.6);
  if (!quiet) for (const [k, l] of Object.entries(letters)) { const o = ORG[k]; b += L(`M${o.m[0]},${o.m[1]} L${o.at[0]},${o.at[1]}`, OUT, 2) + E(o.at[0], o.at[1], 3, 3, OUT, 0) + mark(o.m[0], o.m[1], l, 14); }
  return wrap(Math.round(h * 240 / 272), Math.round(h), '0 0 240 272', b, 'organ');
}
/* ---------------------------------------------------------------- the thermometer: from -20 to 30 degrees Celsius */
function thermo(h, t, { empty = false } = {}) {
  const top = 14, bot = 176, y = (v) => bot - (v + 20) / 50 * (bot - top), red = t === null || empty ? null : t;
  let b = R(4, 2, 92, 216, '#FFFFFF', 12, 2) + R(38, 8, 16, 184, '#FFFFFF', 8, 1.8) + E(46, 198, 14, 14, '#D9534F', 1.8);
  if (red !== null) b += R(41, y(red), 10, 190 - y(red), '#D9534F', 0, 0); else b += R(41, bot, 10, 14, '#D9534F', 0, 0);
  for (let v = -20; v <= 30; v++) { const ten = v % 10 === 0, five = v % 5 === 0; b += L(`M56,${f1(y(v))} L${ten ? 68 : five ? 65 : 61},${f1(y(v))}`, OUT, ten ? 1.8 : 0.9); if (ten) b += `<text x="71" y="${f1(y(v) + 4)}" font-family="'Baloo 2',cursive" font-weight="700" font-size="12" fill="${OUT}">${String(v).replace('-', '−')}</text>`; }
  b += TX(20, 22, '°C', 13) + `<path d="M34,${f1(y(0))} L58,${f1(y(0))}" stroke="${BLUE}" stroke-width="2"/>`;
  return wrap(Math.round(h * 100 / 220), Math.round(h), '0 0 100 220', b, 'termometer');
}
/* ---------------------------------------------------------------- the mirror: the torch shines along the line, the mirror sends the light to the star */
const VEC = { v: [1, 0], h: [-1, 0], u: [0, 1], n: [0, -1] };       // where the light goes: from the left, from the right, from above, from below
/** scene from = where the torch stands ('v' left, 'h' right, 'u' top, 'n' bottom), to = where the star is; mirror '/' | '\\' | null */
function spegel(px, from, to, { mirror = null, ray = false } = {}) {
  const P = { v: [16, 50], h: [84, 50], u: [50, 16], n: [50, 84] }, a = { v: 0, h: 180, u: 90, n: -90 }[from], [x, y] = P[from], [sx, sy] = P[to];
  let b = R(1, 1, 98, 98, '#FBF6EA', 8, 1.8) + (ray ? L(`M${x},${y} L50,50 L${sx},${sy}`, GOLD, 5) : L(`M${x},${y} L50,50`, GOLD, 5));
  b += `<g transform="translate(${x} ${y}) rotate(${a})">${R(-13, -5, 13, 10, BLUE, 1.5, 1.4)}${F('M0,-5 L7,-8 L7,8 L0,5 Z', '#3F4A56', 1.4)}</g>`;
  b += G(sx, sy, 0.62, F('M0,-17 L5,-5 L17,-5 L8,3 L11,15 L0,8 L-11,15 L-8,3 L-17,-5 L-5,-5 Z', GOLD, 2.4));
  b += mirror ? L(mirror === '/' ? 'M35,65 L65,35' : 'M35,35 L65,65', '#3F4A56', 7) + L(mirror === '/' ? 'M34,63 L63,34' : 'M37,34 L66,63', '#CFE8F5', 2.6) : `<rect x="36" y="36" width="28" height="28" rx="3" fill="#FFFFFF" stroke="${OUT}" stroke-width="1.6" stroke-dasharray="4 3"/>${TX(50, 57, '?', 20)}`;
  return `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" data-lcs-prim="ns-art">${b}</svg></div>`;
}
/** which mirror sends the light from the torch to the star */
const rightMirror = (from, to) => { const d = VEC[from], o = { v: [-1, 0], h: [1, 0], u: [0, -1], n: [0, 1] }[to]; /* '/' turns (1,0) into (0,-1) */ const s = [-d[1], -d[0]]; return s[0] === o[0] && s[1] === o[1] ? '/' : '\\'; };
const mirrorOnly = (px, m) => `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" data-lcs-prim="ns-art">${L(m === '/' ? 'M16,84 L84,16' : m === '\\' ? 'M16,16 L84,84' : m === '|' ? 'M50,8 L50,92' : 'M8,50 L92,50', '#3F4A56', 13)}${L(m === '/' ? 'M14,81 L81,14' : m === '\\' ? 'M19,14 L86,81' : m === '|' ? 'M47,8 L47,92' : 'M8,47 L92,47', '#CFE8F5', 5)}</svg></div>`;
/* ---------------------------------------------------------------- the kickbike course in the school yard, from above */
const BANA = { start: [50, 186], slalom: [214, 196], smal: [420, 186], svang: [606, 172], stopp: [330, 62], mal: [66, 62] };
function bana(w, letters) {
  const cone = (x, y) => F(`M${x - 8},${y + 9} L${x},${y - 11} L${x + 8},${y + 9} Z`, '#F39C40', 1.7) + L(`M${x - 5},${y + 2} L${x + 5},${y + 2}`, '#FFFFFF', 2.4);
  let b = R(0, 0, 675, 250, '#D5D8DB', 0, 0) + R(8, 8, 659, 234, 'none', 12, 0) + `<rect x="8" y="8" width="659" height="234" rx="14" fill="none" stroke="#FFFFFF" stroke-width="4"/>`;
  b += L('M58,214 L58,158 M26,214 L26,158', '#FFFFFF', 5) + TX(42, 240, 'START', 15);
  b += `<path d="M70,186 L128,186 Q152,146 176,186 T224,186 T272,186 T330,186 L560,186 Q628,186 628,124 Q628,62 560,62 L96,62" fill="none" stroke="${BLUE}" stroke-width="3.6" stroke-dasharray="10 7"/>`;
  b += [152, 200, 248, 296].map((x) => cone(x, 186)).join('') + L('M356,168 L484,168 M356,204 L484,204', '#7A6A4A', 4) + [356, 484].map((x) => L(`M${x},168 L${x},204`, '#7A6A4A', 2)).join('');
  b += arrow(604, 212, 640, 176, CORAL, 4, 10) + L('M330,36 L330,88', RED, 7) + F('M318,16 L330,8 L342,16 L342,28 L330,36 L318,28 Z', RED, 1.8);
  b += R(32, 36, 8, 52, '#FFFFFF', 0, 1.6) + [36, 49, 62, 75].map((y, i) => R(32, y, 8, 6.5, i % 1 ? '#FFF' : OUT, 0, 0)).join('') + TX(70, 38, 'MÅL', 15);
  const at = { start: [92, 214], slalom: [224, 146], smal: [420, 146], svang: [588, 150], stopp: [368, 40], mal: [104, 92] };
  for (const [k, l] of Object.entries(letters)) b += mark(at[k][0], at[k][1], l, 14);
  return wrap(w, Math.round(w * 250 / 675), '0 0 675 250', b, 'bana');
}
/* ---------------------------------------------------------------- the orienteering map: white forest, yellow meadow, blue lake, black paths and stones, brown curves */
const ORT = { bro: [318, 150], sten: [126, 196], stuga: [540, 60], brygga: [414, 222], rastplats: [228, 62], stigskal: [452, 128], angen: [586, 196], hojden: [82, 82] };
function karta(w, controls = [], { h0 = 280, route = null, start = [34, 246] } = {}) {
  const stig = (d) => `<path d="${d}" fill="none" stroke="#33302B" stroke-width="2.8" stroke-dasharray="11 6"/>`;
  let b = R(0, 0, 675, h0, '#FFFFFF', 0, 0) + F('M520,150 Q600,140 668,158 L668,250 Q590,260 520,236 Z', '#F7CE5B', 0) + F('M150,20 Q210,8 280,30 Q300,70 262,92 Q190,100 158,78 Z', '#F7CE5B', 0);
  b += [[82, 82, 60, 44], [82, 82, 42, 29], [82, 82, 23, 15]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#B5763A" stroke-width="1.8"/>`).join('') + L('M480,30 Q520,14 590,20 Q650,30 664,70 M500,46 Q540,30 590,36 Q630,46 646,76', '#B5763A', 1.8);
  b += F('M352,206 Q392,180 446,196 Q486,214 470,248 Q420,270 364,254 Q336,232 352,206 Z', '#7EC4E8', 1.6) + L('M352,212 Q318,180 318,150 Q316,96 352,54 Q366,30 360,4', '#4A9FD0', 5);
  b += stig(`M34,246 Q90,232 126,170 Q170,142 228,146 L318,150 L452,128 Q520,110 540,74`) + stig('M452,128 Q500,170 586,196') + stig('M228,146 Q236,110 228,84');
  b += L('M306,142 L306,158 M330,142 L330,158 M302,138 L306,142 M302,162 L306,158 M334,138 L330,142 M334,162 L330,158', OUT, 2.6);
  b += E(126, 196, 5, 5, OUT, 0) + R(532, 52, 17, 13, OUT, 0, 0) + L('M414,216 L414,198 M406,216 L422,216', OUT, 3) + F('M220,72 L228,58 L236,72 Z', OUT, 0) + L('M214,76 L242,76', OUT, 2.4);
  if (route) b += L(route, '#B02A8F', 3);
  b += F(`M${start[0]},${start[1] - 13} L${start[0] + 12},${start[1] + 8} L${start[0] - 12},${start[1] + 8} Z`, 'none', 0) + `<path d="M${start[0]},${start[1] - 13} L${start[0] + 12},${start[1] + 8} L${start[0] - 12},${start[1] + 8} Z" fill="none" stroke="#B02A8F" stroke-width="3"/>`;
  controls.forEach((k, i) => { const [x, y] = ORT[k], up = y > 60 ? -1 : 1; b += `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="#B02A8F" stroke-width="3"/>` + `<text x="${x + 24}" y="${y + (up > 0 ? 24 : -10)}" font-family="'Baloo 2',cursive" font-weight="800" font-size="25" fill="#B02A8F" stroke="#FFFFFF" stroke-width="5" paint-order="stroke">${i + 1}</text>`; });
  b += `<g transform="translate(648 30)">${F('M0,-20 L8,8 L0,2 L-8,8 Z', OUT, 0)}${TX(0, 26, 'N', 15)}</g>` + `<rect x="1.5" y="1.5" width="672" height="${h0 - 3}" rx="9" fill="none" stroke="#CFC8BC" stroke-width="3"/>`;
  return wrap(w, Math.round(w * h0 / 675), `0 0 675 ${h0}`, b, 'orientering');
}
const SYMB = { bro: () => L('M6,50 L94,50', '#4A9FD0', 14) + L('M34,14 L34,86 M66,14 L66,86 M20,4 L34,14 M20,96 L34,86 M80,4 L66,14 M80,96 L66,86', OUT, 6), sten: () => E(50, 50, 13, 13, OUT, 0), stuga: () => R(28, 34, 44, 32, OUT, 0, 0), stig: () => `<path d="M4,70 Q40,64 52,44 T96,26" fill="none" stroke="${OUT}" stroke-width="6" stroke-dasharray="18 10"/>`, sjo: () => F('M8,54 Q18,24 52,26 Q90,24 92,54 Q86,80 48,78 Q14,80 8,54 Z', '#7EC4E8', 2), ang: () => F('M8,20 Q50,10 92,22 L90,80 Q50,90 10,78 Z', '#F7CE5B', 0), hojd: () => [[44, 34], [30, 23], [15, 11]].map(([a, b]) => `<ellipse cx="50" cy="50" rx="${a}" ry="${b}" fill="none" stroke="#B5763A" stroke-width="4"/>`).join(''), rast: () => F('M34,58 L50,30 L66,58 Z', OUT, 0) + L('M22,68 L78,68', OUT, 5), skog: () => R(8, 14, 84, 72, '#FFFFFF', 3, 1.6) };
const symb = (k, px) => `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" data-lcs-prim="ns-art">${SYMB[k]()}</svg></div>`;
/* ---------------------------------------------------------------- Sweden with a number in every landskap (the number stands about in the middle of it) */
const f = (n) => (Math.round(n * 10) / 10).toString(), at = ([lon, lat]) => [(lon - 10) * 11.28, (69.6 - lat) * 24];
const LAND = { Skåne: [13.55, 55.9], Blekinge: [15.0, 56.3], Halland: [12.75, 56.95], Småland: [14.95, 57.15], Öland: [16.75, 56.75], Gotland: [18.55, 57.5], Västergötland: [13.0, 57.95], Bohuslän: [11.6, 58.4], Dalsland: [12.3, 58.9], Östergötland: [15.5, 58.35], Närke: [15.0, 59.1], Södermanland: [16.7, 59.05], Värmland: [13.1, 59.85], Västmanland: [15.9, 59.8], Uppland: [17.7, 60.05], Dalarna: [14.2, 61.1], Gästrikland: [16.7, 60.75], Hälsingland: [16.1, 61.6], Härjedalen: [13.4, 62.3], Medelpad: [16.4, 62.55], Jämtland: [14.4, 63.4], Ångermanland: [17.6, 63.45], Västerbotten: [19.9, 64.4], Lappland: [17.6, 66.3], Norrbotten: [22.0, 66.3] };
/** marks: { Skåne: '1', … }; ring: landskap whose number stands in colour */
function landskap(h, marks, { ring = [], from = 55, to = 69.4, ms = 1 } = {}) {
  const vw = 176, y0 = at([0, to])[1] - 6, vh = at([0, from])[1] - y0 + 4, w = Math.round(h * vw / vh);
  const poly = (pts, fill, sw) => `<path d="M${pts.map((p) => at(p).map(f).join(' ')).join('L')}Z" fill="${fill}" stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  let b = R(-6, y0, vw, vh, '#D6EAF6', 0, 0) + ['Norge', 'Finland', 'Danmark'].map((c) => poly(N2.COUNTRIES[c], '#E6E0D4', 0.9)).join('') + poly(N2.COUNTRIES.Sverige, '#FFFFFF', 1.8) + N2.SE_ISLANDS.map((p) => poly(p, '#FFFFFF', 1.4)).join('');
  for (const [k, l] of Object.entries(marks)) { const [x, y] = at(LAND[k]), on = ring.includes(k); b += E(x, y, 6.4 * ms, 6.4 * ms, on ? '#FBE38A' : '#FFFFFF', on ? 1.5 : 0.9) + TX(f(x), f(y + 2.9 * ms), l, f(8.2 * ms)); }
  return wrap(w, Math.round(h), `-6 ${f(y0)} ${vw} ${f(vh)}`, b, 'landskap');
}
/* ---------------------------------------------------------------- the frame around a row of small symbols */
module.exports = { ORG, organs, thermo, spegel, rightMirror, mirrorOnly, BANA, bana, ORT, karta, SYMB, symb, LAND, landskap, wrap, mark, INNER, compass: W1.compass };
