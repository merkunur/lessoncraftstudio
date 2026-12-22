/**
 * _sv-world-1-art2.js: the large drawings of batch sv-world-1 that a page asks about: the gym with letters, the frozen
 * lake with letters, the kitchen of about 1920, the map of Sweden (with Gotland and Öland), the classroom from above, the
 * child with letters on the body, the moon row and the bars for the length of the day. Every function takes the width.
 */
'use strict';
const A = require('./_sv-world-k-art.js');
const B = require('./_sv-world-1-art.js');
const { R, E, L, F, G, TX, person, sun, spruce, ball, OUT } = A;
const { RED, GREEN, TEAL, CORAL, GOLD, WOOD, GREY, WATER, BLUE } = B.C;
const N2 = require('../noso-sv-2-kit.js');
const wrap = (w, h, vb, inner, name) => `<div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${w}px;height:${h}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}" style="display:block" data-lcs-prim="ns-art">${B.trim(inner)}</svg></div>`;
const mark = (x, y, s, r = 11) => E(x, y, r, r, '#FFFFFF', 2) + TX(x, y + r * 0.44, s, r * 1.3);
const inset = (name, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${B.OWN[name]()}</g>`;

/* ---------------------------------------------------------------- the gym: five things to put right */
const GYMSPOT = { sko: [172, 72], matta: [300, 210], kvar: [420, 96], boll: [96, 210], troja: [574, 200] };
function gym(w, letters) {
  const kid = B.kid;
  let b = R(0, 0, 675, 250, '#FBF1DF', 0, 0) + R(0, 130, 675, 120, '#E8C08C', 0, 0) + L('M0,130 L675,130', '#C9AC80', 2) + L('M20,236 L655,236 M20,146 L655,146', '#C98F56', 2);
  b += [18, 52].map((x) => R(x, 10, 6, 116, WOOD, 1, 1.4)).join('') + [18, 32, 46, 60, 74, 88, 102].map((y) => R(18, y, 40, 4, '#D9A66E', 1, 1)).join('');
  // A shoe lace hangs loose: a big shoe in a ring, and the child it belongs to
  b += `<g transform="translate(134 196) scale(1.15)">${person({ age: 'child', ...B.LOOKS[1], x: 0, y: 0, s: 1, mood: 'calm' }).svg}</g>` + E(210, 118, 33, 33, '#FFFFFF', 2) + `<g transform="translate(180 88) scale(0.62)">` + F('M8,66 L8,34 Q20,28 32,40 Q46,54 74,56 Q86,60 84,70 Z', TEAL, 2.6) + R(6, 66, 80, 10, '#FFFFFF', 4, 2) + L('M34,42 L26,24 M40,48 Q56,30 66,44 M34,42 Q20,52 10,86 M40,48 Q50,78 64,92', OUT, 3) + '</g>' + L('M184,140 L150,188', GREY, 2);
  // two mats with a gap between them, one lies askew
  b += F('M240,186 L318,186 L318,206 L240,206 Z', BLUE, 2) + F('M336,176 L414,196 L408,216 L330,196 Z', '#3D68B8', 2) + L('M326,178 L326,214', RED, 3) ;
  // a child still lies on the mat while the next one jumps
  b += F('M420,206 L560,206 L560,218 L420,218 Z', BLUE, 2) + `<g transform="translate(486 204) rotate(-90)">${person({ age: 'child', ...B.LOOKS[0], x: 0, y: 32, s: 1, la: [-3, 8, -4, 18], ra: [3, 8, 4, 18] }).svg}</g>` + kid(3, 494, { y: 146, s: 1.05, la: B.UP_L, ra: B.UP_R, ll: [-6, 9, -5, 19], rl: [6, 9, 5, 19] }) + L('M452,176 Q462,148 474,134', CORAL, 3);
  // a ball on the running lane, a child runs
  b += ball(46, 222, 12, RED) + '';
  b += F('M590,208 Q600,196 622,200 L650,196 Q660,206 648,214 Q628,224 600,220 Z', '#8E6CC5', 2) + L('M606,206 Q620,212 638,206', '#6C4FA0', 2.4);
  const at = { sko: [252, 92], matta: [326, 164], kvar: [440, 190], boll: [72, 204], troja: [636, 180] };
  for (const [k, l] of Object.entries(letters)) b += mark(at[k][0], at[k][1], l, 13);
  return wrap(w, Math.round(w * 250 / 675), '0 0 675 250', b, 'gympa');
}
/* ---------------------------------------------------------------- the lake: ice, reeds, a jetty, the mouth of a brook */
const ICEAT = { vass: [120, 150], brygga: [494, 170], back: [356, 72], sno: [250, 190], strand: [600, 96] };
function lake(w, letters) {
  let b = R(0, 0, 675, 240, '#E4EEF4', 0, 0) + F('M0,60 Q160,30 340,52 T675,40 L675,240 L0,240 Z', '#FFFFFF', 0);
  b += F('M60,130 Q70,74 220,70 Q360,58 520,76 Q640,92 626,150 Q610,214 380,216 Q120,220 60,130 Z', '#CFE6F2', 2.4) + L('M160,120 L230,112 M300,150 L392,142 M200,176 L262,170 M440,118 L520,112', '#FFFFFF', 3);
  // the brook runs out into the lake
  b += F('M330,0 Q344,28 336,46 Q330,62 344,74 L376,72 Q368,56 372,40 Q378,20 362,0 Z', '#5B9FC4', 2) + L('M344,14 q8,8 2,18 M352,40 q8,8 2,20', '#FFFFFF', 2);
  // the reeds
  b += [78, 88, 98, 108, 118, 128, 140].map((x, i) => L(`M${x},${160 + (i % 3) * 8} Q${x + 2},${126 + (i % 2) * 8} ${x + (i % 2 ? 6 : -4)},${100 + (i % 3) * 6}`, '#A98F4E', 3) + E(x + (i % 2 ? 6 : -4), 98 + (i % 3) * 6, 3, 8, '#7A5230', 1)).join('');
  // the jetty
  b += F('M520,236 L500,150 L528,144 L556,232 Z', WOOD, 2.2) + [160, 176, 192, 208, 224].map((y) => L(`M${503 + (y - 160) * 0.25},${y} L${533 + (y - 160) * 0.32},${y - 5}`, '#7A5230', 1.6)).join('');
  // snow on the ice, spruces, a child and a grown-up on the shore
  b += F('M250,178 Q262,162 286,168 Q312,160 322,176 Q316,190 284,190 Q256,192 250,178 Z', '#FFFFFF', 1.6);
  b += [[24, 90, 1], [48, 80, 0.8], [600, 70, 0.9], [640, 78, 1.1], [456, 60, 0.7], [200, 62, 0.7]].map(([x, y, s]) => spruce(x, y, s) + G(x, y, s, ['M0,-66 L-8,-51 Q-4,-54 0,-50 Q4,-54 8,-51 Z', 'M-6,-41 L-13,-30 Q-8,-34 -3,-29 Q2,-33 7,-29 Q10,-32 13,-30 L7,-41 Q0,-37 -6,-41 Z', 'M-8,-23 L-17,-11 Q-11,-15 -5,-10 Q1,-15 7,-10 Q12,-14 17,-11 L9,-23 Q0,-18 -8,-23 Z'].map((d) => F(d, '#FFFFFF', 0.8)).join(''))).join('') + F('M0,216 Q90,206 190,222 Q330,234 470,224 Q600,196 675,206 L675,240 L0,240 Z', '#F4F8FB', 0) + L('M560,214 q18,-6 34,0 M30,226 q18,-6 34,0 M250,232 q18,-6 34,0', '#C9D8E2', 2);
  b += person({ ...B.BIG[0], x: 630, y: 230, s: 0.9, coat: 'coral', hat: 'coral', mitt: 'navy' }).svg + person({ age: 'child', ...B.LOOKS[0], x: 594, y: 232, s: 0.96, hair: 'short', coat: 'blue', hat: 'blue', mitt: 'red' }).svg;
  const at = { vass: [160, 150], brygga: [484, 186], back: [392, 60], mitt: [420, 160] };
  for (const [k, l] of Object.entries(letters)) b += mark(at[k][0], at[k][1], l, 13);
  return wrap(w, Math.round(w * 240 / 675), '0 0 675 240', b, 'isen');
}
/* ---------------------------------------------------------------- a kitchen about 1920 */
const KOK = { vedspis: [20, 58, 1.45], fotogen: [214, 74, 0.6], vattenhink: [174, 146, 0.72], soffa: [276, 88, 1.32], tvattbalja: [430, 148, 0.76], utedass: [548, 34, 0.62] };
function kitchen(w, letters = {}) {
  let b = R(0, 0, 675, 230, '#EFE2C4', 0, 0) + R(0, 190, 675, 40, '#C9A06A', 0, 0) + L('M0,190 L675,190', '#A9783F', 2) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => L(`M${i * 70},192 L${i * 72 - 10},230`, '#B58C58', 1.4)).join('');
  // the window: the privy and a birch outside
  b += R(520, 22, 118, 92, '#DCEFF9', 0, 3) + F('M521.5,92 Q580,82 636.5,92 L636.5,112.5 L521.5,112.5 Z', '#A9D08E', 0) + inset('utedass', 548, 34, 0.62) + L('M579,22 L579,42', '#FFFFFF', 0) + R(514, 112, 130, 8, WOOD, 1, 1.8);
  // a table with the lamp
  b += R(184, 132, 88, 8, WOOD, 1, 1.8) + R(190, 140, 7, 58, '#8A6242', 0, 1.4) + R(258, 140, 7, 58, '#8A6242', 0, 1.4) + inset('fotogen', 214, 80, 0.6);
  b += inset('vedspis', 16, 58, 1.42) + inset('vattenhink', 186, 146, 0.62) + inset('soffa', 284, 88, 1.32) + inset('tvattbalja', 432, 134, 0.84);
  const at = { vedspis: [152, 72], fotogen: [272, 98], vattenhink: [252, 214], soffa: [350, 98], tvattbalja: [520, 152], utedass: [624, 38] };
  for (const [k, l] of Object.entries(letters)) b += mark(at[k][0], at[k][1], l, 13);
  return wrap(w, Math.round(w * 230 / 675), '0 0 675 230', b, 'kok');
}
/* ---------------------------------------------------------------- Sweden: land and sea stay white (the child colours them) */
const at = ([lon, lat]) => [(lon - 10) * 11.28, (69.6 - lat) * 24];
const f1 = (n) => (Math.round(n * 10) / 10).toString();
const poly = (pts, fill = '#FFFFFF', sw = 2.2) => `<path d="M${pts.map((p) => at(p).map(f1).join(' ')).join('L')}Z" fill="${fill}" stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round"/>`;
/** the four towns: lon, lat, and where the letter sits (map units from the dot) */
const TOWNS = { Kiruna: [20.23, 67.86, -13, -2], Stockholm: [18.07, 59.33, 13, -4], Göteborg: [11.97, 57.71, -9, -11], Malmö: [13.0, 55.6, -14, 3] };
const DK_IS = [[[11.1, 55.7], [11.7, 55.95], [12.15, 55.95], [12.2, 55.6], [11.9, 55.15], [11.2, 55.2]], [[9.85, 55.5], [10.6, 55.6], [10.8, 55.1], [10.1, 55.0]]];
function sweden(h, letters, color = false) {
  const vw = 176, vh = 364, w = Math.round(h * vw / vh), land = color ? '#CBE3B4' : '#FFFFFF', NB = '#DDD8CE';
  let b = R(-6, -8, vw, vh, color ? '#BFDDF2' : '#FFFFFF', 0, 0) + ['Norge', 'Finland', 'Danmark'].map((c) => poly(N2.COUNTRIES[c], NB, 1.1)).join('') + DK_IS.map((p) => poly(p, NB, 1.1)).join('') + poly(N2.COUNTRIES.Sverige, land) + N2.SE_ISLANDS.map((p) => poly(p, land, 1.8)).join('');
  for (const [city, l] of Object.entries(letters)) { const [lon, lat, dx, dy] = TOWNS[city], [x, y] = at([lon, lat]); b += E(x, y, 3.2, 3.2, RED, 1.1); if (l) b += mark(x + dx, y + dy, l, 8.4); }
  return wrap(w, h, `-6 -8 ${vw} ${vh}`, b + `<rect x="-5" y="-7" width="${vw - 2}" height="${vh - 2}" rx="8" fill="none" stroke="#CFC8BC" stroke-width="2"/>`, 'sverige');
}
const compass = (px) => `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 100 100" data-lcs-prim="ns-art">${E(50, 50, 33, 33, '#FFFFFF', 2)}${F('M50,20 L58,50 L42,50 Z', RED, 1.4)}${F('M50,80 L58,50 L42,50 Z', '#FFFFFF', 1.4)}${TX(50, 14, 'N', 15)}${TX(50, 98, 'S', 15)}${TX(91, 55, 'Ö', 15)}${TX(9, 55, 'V', 15)}</svg></div>`;
/* ---------------------------------------------------------------- a child with letters on the body (bathing clothes) */
const BODY = { huvud: [100, 30, 40, 24], axel: [79, 89, 24, 76], armbage: [145, 104, 182, 104], mage: [102, 124, 182, 146], kna: [89, 194, 24, 176], fot: [114, 218, 180, 206] };
function body(h, letters, v = 0) {
  const lk = B.LOOKS[[0, 1, 2, 3, 6][v % 5]];
  let b = R(-4, -9, 212, 245, '#F3F8FA', 10, 0) + person({ age: 'child', ...lk, top: 'teal', bottom: 'shorts', bottomColor: 'teal', x: 100, y: 222, s: 3.05, la: [-6, 9, -9, 19], ra: [9, 3, 13, -9] }).svg.replace(/$/, SHORTS('#2A9D8F')); b = B.bare(b, person.skin(lk.skin));
  for (const [k, l] of Object.entries(letters)) { const [x, y, mx, my] = BODY[k]; b += L(`M${mx},${my} L${x},${y}`, OUT, 1.8) + E(x, y, 2.6, 2.6, OUT, 0) + mark(mx, my, l, 13); }
  return wrap(Math.round(h * 204 / 236), h, '-4 -9 212 245', b, 'kropp');
}
/* ---------------------------------------------------------------- where ticks like to sit: rings on the body */
const TICKAT = { armhala: [80, 97, 22, 120], knaveck: [90, 191, 24, 176], harfaste: [104, 71, 182, 48] };
/** loose shorts over the short legs of the figure, so that nobody stands in underwear */
function SHORTS(c) { return `<path d="M79,157 L121.5,157 L124,176 L102,176 L100.3,168 L98.6,176 L77,176 Z" fill="${c}" stroke="#33302B" stroke-width="3" stroke-linejoin="round"/>`; }
function tickBody(h, letters, v = 0) {
  const lk = B.LOOKS[[0, 1, 5, 6][v % 4]];
  let b = R(-4, -9, 212, 245, '#EFF6E8', 10, 0) + person({ age: 'child', ...lk, back: true, top: 'yellow', bottom: 'shorts', bottomColor: 'blue', x: 100, y: 222, s: 3.05, la: [-9, -3, -12, -13], ra: [9, -3, 12, -13] }).svg + SHORTS('#4A7AD0');
  for (const [k, l] of Object.entries(letters)) { const [x, y, mx, my] = TICKAT[k]; b += `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${RED}" stroke-width="3"/>` + L(`M${mx},${my} L${x + (mx < x ? -9 : 9)},${y}`, OUT, 1.8) + mark(mx, my, l, 13); }
  return wrap(Math.round(h * 204 / 236), h, '-4 -9 212 245', b, 'fastingkoll');
}
/* ---------------------------------------------------------------- the bars of the day: months, hours to colour */
function dayBars(w, h, months, { from = 0, to = 18, guess = null } = {}) {
  const x0 = 46, top = 16, bot = h - 34, n = months.length + (guess ? 1 : 0), step = (w - x0 - 8) / n, y = (t) => bot - (t - from) / (to - from) * (bot - top);
  let b = '';
  for (let t = from; t <= to; t += 2) b += L(`M${x0},${f1(y(t))} L${w - 4},${f1(y(t))}`, '#D8CFBC', 1.4) + TX(24, f1(y(t) + 5.5), String(t), 15);
  for (let t = from + 1; t < to; t += 2) b += L(`M${x0},${f1(y(t))} L${w - 4},${f1(y(t))}`, '#EDE6D8', 1);
  months.concat(guess ? [guess] : []).forEach((m, i) => { const bw = Math.min(step - 18, 78), x = x0 + step * i + (step - bw) / 2; b += R(x, top, bw, bot - top, 'none', 0, guess && i === n - 1 ? 0 : 1.7) + (guess && i === n - 1 ? `<rect x="${f1(x)}" y="${top}" width="${f1(bw)}" height="${bot - top}" fill="none" stroke="${CORAL}" stroke-width="2" stroke-dasharray="6 5"/>` : '') + Array.from({ length: to - from - 1 }, (_, k) => L(`M${f1(x)},${f1(y(from + k + 1))} l${f1(bw)},0`, '#B9B09C', 0.9)).join('') + TX(f1(x + bw / 2), h - 12, m, 16); });
  b += L(`M${x0},${bot} L${w - 4},${bot}`, OUT, 2);
  return `<div data-dk-box style="line-height:0;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="ns-art">${b}</svg></div>`;
}
module.exports = { TOWNS, gym, lake, kitchen, sweden, compass, body, tickBody, dayBars, mark, wrap };
