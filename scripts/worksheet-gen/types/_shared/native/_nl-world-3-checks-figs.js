/** _nl-world-3-checks-figs.js: the pictures of the check cards of the Dutch groep 5 world units (nl.world-3-checks.js): every figure
 *  string of _nl-world-3-kit.js, library pictures ('theme/noun'), and small drawings of its own:
 *    th:<n> a thermometer · bal:<l|r|e> a balance leaning left, right, level · pl:<…> the plan of a room · cal:<…> a month ·
 *    fam:<elder|adult|child>.<f|m> a person of a generation · fl:<n|e|s|o> a compass rose · jn: the Earth in the light and the dark ·
 *    st:<l|r|op|onder|naast|tussen|voor|achter> a red ball and a table or boxes · nlk: the map of the Netherlands ·
 *    sg:<sign> a Dutch road sign · lf:<animal>.<stage> a stage of a frog or a butterfly · bank:<digits> bars of a graph */
'use strict';
const KIT = require('../de-check-kit.js');
const INK = '#3A3530', O = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
let K = null; const kit = () => { if (!K) { K = require('./_nl-world-3-kit.js'); require('./_nl-world-3-pages.js'); } return K; };
let S = null; const sv = () => (S = S || require('./_sv-world-1-kit.js'));
const box = (vb, px, inner) => { const [w, h] = vb; return `<svg width="${Math.round(px * w / h)}" height="${px}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`; };
const tx = (x, y, s, t, a = 'middle', c = INK, w = 800) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="${w}" font-size="${s}" text-anchor="${a}" fill="${c}">${t}</text>`;
/** a plan of a room seen from above: letters T board, P door, B desk, A cupboard, L reading corner, each with a side (h b g d) or a corner (hg …);
 *  I<n> islands of four, R<n> rows; x<place> the star asked about */
function plan(s, px) {
  const at = { h: [70, 13], b: [70, 95], g: [16, 54], d: [124, 54], hg: [26, 26], hd: [114, 26], bg: [26, 84], bd: [114, 84], c: [70, 54] };
  let o = `<rect x="3" y="3" width="134" height="102" rx="3" fill="#FFFDF8" ${O}/>`;
  for (const t of s.split('.')) {
    const k = t[0], p = at[t.slice(1)];
    if (k === 'T') { const v = /^[gd]$/.test(t[1]); o += v ? `<rect x="${t[1] === 'g' ? 6 : 128}" y="30" width="6" height="48" fill="#3F8F5B"/>` : `<rect x="42" y="${t[1] === 'h' ? 6 : 96}" width="56" height="6" fill="#3F8F5B"/>`; }
    if (k === 'P') { const v = /^[gd]/.test(t[1]), q = t[1]; o += v ? `<rect x="${q === 'g' ? 0 : 134}" y="70" width="6" height="24" fill="#FFFFFF"/><path d="M${q === 'g' ? 3 : 137},70 q${q === 'g' ? 22 : -22},2 ${q === 'g' ? 22 : -22},24" fill="none" ${O}/>` : `<rect x="20" y="${q === 'h' ? 0 : 102}" width="24" height="6" fill="#FFFFFF"/><path d="M20,${q === 'h' ? 3 : 105} q2,${q === 'h' ? 22 : -22} 24,${q === 'h' ? 22 : -22}" fill="none" ${O}/>`; }
    if (k === 'I') for (let i = 0; i < Number(t[1]); i++) { const x = 36 + (i % 3) * 34, y = 34 + Math.floor(i / 3) * 32; o += `<rect x="${x - 12}" y="${y - 8}" width="24" height="16" fill="#F3D9A4" ${O}/><path d="M${x},${y - 8} v16 M${x - 12},${y} h24" ${O}/>`; }
    if (k === 'R') for (let i = 0; i < Number(t[1]); i++) o += `<rect x="28" y="${30 + i * 20}" width="36" height="10" fill="#F3D9A4" ${O}/><rect x="76" y="${30 + i * 20}" width="36" height="10" fill="#F3D9A4" ${O}/>`;
    if (k === 'x') o += `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#E8743B" ${O}/>`;
  }
  return box([140, 108], px, o);
}
const balance = (d, px) => { const a = d === 'l' ? -12 : d === 'r' ? 12 : 0, dy = 26 * Math.sin(a * Math.PI / 180) * 2; const pan = (x, y, c) => `<path d="M${x},${y} l-15,24 h30 Z" fill="none" ${O}/><path d="M${x - 17},${y + 24} h34 q-4,10 -17,10 q-13,0 -17,-10 Z" fill="#D9DDE0" ${O}/>${x < 75 ? `<rect x="${x - 8}" y="${y + 8}" width="16" height="16" fill="${c}" ${O}/>` : `<circle cx="${x}" cy="${y + 15}" r="8.5" fill="${c}" ${O}/>`}`;
  return box([150, 100], px, `<path d="M75,20 V88 M52,92 H98" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M23,${26 - dy} L127,${26 + dy}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${pan(25, 27 - dy, '#4A7BD0')}${pan(125, 27 + dy, '#D9534F')}`); };
/** cal:<first weekday 1-7>.<days>.<marked>: a page of a month, Monday first; the marked day in a yellow box */
function cal(s, px) {
  const [f, n, m] = s.split('.').map(Number), W = 7 * 26 + 4, R = Math.ceil((f - 1 + n) / 7), H = 24 + R * 21 + 3; let o = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="5" fill="#FFFFFF" ${O}/><rect x="2" y="2" width="${W - 4}" height="20" fill="#DCEFF7"/>`;
  'MDWDVZZ'.split('').forEach((c, i) => { o += tx(15 + i * 26, 17, 13, c, 'middle', '#1F6F8B'); });
  for (let d = 1; d <= n; d++) { const i = f - 2 + d, x = 15 + (i % 7) * 26, y = 38 + Math.floor(i / 7) * 21; o += (d === m ? `<rect x="${x - 12}" y="${y - 15}" width="24" height="20" rx="4" fill="#F9C846"/>` : '') + tx(x, y, 13.5, d, 'middle', INK, 700); }
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
}
/** fl:<deg>: a compass rose turned by deg, the orange tip is the north; fl:<deg>.<n|e|s|o> marks one arm with a star */
function rose(s, px) { const [d, m] = s.split('.'), k = { n: 0, e: 90, s: 180, o: 270 }[m]; const star = k === undefined ? '' : `<circle cx="50" cy="8" r="7" fill="#F9C846" ${O} transform="rotate(${k} 50 50)"/>`;
  return box([100, 100], px, `<g transform="rotate(${d} 50 50)"><circle cx="50" cy="50" r="33" fill="#FFFDF8" ${O}/><path d="M50,50 L43,43 L50,17 L57,43 Z" fill="#E8743B" ${O}/>${[90, 180, 270].map((a) => `<path d="M50,50 L43,43 L50,17 L57,43 Z" fill="#FFFFFF" ${O} transform="rotate(${a} 50 50)"/>`).join('')}${star}</g>`); }
/** jn: the Earth lit from one side, a pin in the light (jn:jour) or in the dark (jn:nuit); side g or d of the sun */
function jourNuit(s, px) { const [w, side] = s.split('.'), g = side === 'g', sx = g ? 22 : 148, ex = g ? 105 : 65, pin = ex + ((w === 'jour') === g ? -17 : 17); return box([170, 80], px, `<circle cx="${sx}" cy="40" r="11" fill="#F9C846" ${O}/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M${sx},24 v-5" stroke="#F4A62A" stroke-width="3" transform="rotate(${a} ${sx} 40)"/>`).join('')}<circle cx="${ex}" cy="40" r="34" fill="#8CC7E8" ${O}/><path d="M${ex},6 a34,34 0 0 ${g ? 1 : 0} 0,68 Z" fill="#33415C" ${O}/><path d="M${pin},44 l-6,-13 a6.5,6.5 0 1 1 12,0 Z" fill="#D9534F" stroke="#FFFFFF" stroke-width="1.8"/>`); }
/** three generations: every person in the same colours of clothing range, so that only the age tells them apart */
const FAM = {
  elderf: { skin: 's1', hair: 'bun', hairColor: 'white', top: 'lilac', bottomColor: 'navy', glasses: true }, elderm: { skin: 's1', hair: 'bald', hairColor: 'grey', top: 'green', bottomColor: 'khaki', glasses: true },
  adultf: { skin: 's1', hair: 'long', hairColor: 'brown', top: 'coral', bottomColor: 'denim' }, adultm: { skin: 's1', hair: 'short', hairColor: 'brown', top: 'sky', bottomColor: 'navy', beard: true },
  childf: { skin: 's1', hair: 'long', hairColor: 'brown', top: 'yellow', bottomColor: 'teal' }, childm: { skin: 's1', hair: 'short', hairColor: 'brown', top: 'red', bottomColor: 'denim' },
};
/** st: a red ball left or right of, on, under a table; beside, between, in front of, behind boxes */
function stand(w, px) {
  const ball = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D9534F" ${O}/>`, floor = `<path d="M4,86 H136" ${O}/>`;
  const table = `<rect x="42" y="42" width="56" height="8" rx="2" fill="#D9A65B" ${O}/><path d="M48,50 V86 M92,50 V86" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  const doos = (x, W = 34, H = 34) => `<rect x="${x - W / 2}" y="${86 - H}" width="${W}" height="${H}" fill="#E7C998" ${O}/><path d="M${x - W / 2},${86 - H + 10} h${W}" ${O}/>`;
  const d = { l: table + ball(20, 75), r: table + ball(120, 75), op: table + ball(70, 31), onder: table + ball(70, 75), tussen: doos(30) + doos(110) + ball(70, 75), naast: doos(30) + doos(72) + ball(118, 75), voor: doos(70, 56, 52) + ball(70, 78, 13), achter: ball(70, 32, 15) + doos(70, 56, 52) }[w];
  if (!d) throw new Error('st:' + w); return box([140, 92], px, (w === 'voor' ? floor + d : d + floor));
}
/** mn: the moon as we see it from the Netherlands: first quarter lit on the right, last quarter on the left */
function moon(w, px) { const lit = { eerste: '<path d="M50,8 a42,42 0 0 1 0,84 Z" fill="#F7E7A6"/>', laatste: '<path d="M50,8 a42,42 0 0 0 0,84 Z" fill="#F7E7A6"/>', vol: '<circle cx="50" cy="50" r="42" fill="#F7E7A6"/>', nieuw: '' }[w]; if (lit === undefined) throw new Error('mn:' + w);
  return box([100, 100], px, `<rect x="0" y="0" width="100" height="100" rx="12" fill="#22304F"/><circle cx="50" cy="50" r="42" fill="#3C4A69"/>${lit}<circle cx="50" cy="50" r="42" fill="none" stroke="#8793AD" stroke-width="2"/>`); }
/** krt: a map of squares, 4 columns (A-D) and 3 rows (1-3); a small drawing in a square */
const ICO = {
  huis: `<path d="M-13,2 L0,-12 L13,2 Z" fill="#C8553D" ${O}/><rect x="-10" y="2" width="20" height="13" fill="#FFF3DC" ${O}/><rect x="-3" y="6" width="6" height="9" fill="#8A5A3B"/>`,
  kerk: `<path d="M-14,15 V0 L-7,-15 L0,0 V15 Z" fill="#D9DDE0" ${O}/><path d="M0,15 V3 H14 V15 Z" fill="#FFF3DC" ${O}/><path d="M-7,-15 V-20 M-10,-18 H-4" ${O}/>`,
  boom: `<rect x="-2.5" y="4" width="5" height="12" fill="#8A5A3B"/><circle cx="0" cy="-3" r="11" fill="#5DA657" ${O}/>`,
  molen: `<path d="M-7,15 L-4,-3 H4 L7,15 Z" fill="#B9855A" ${O}/><path d="M-13,-16 L13,10 M13,-16 L-13,10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-3" r="3" fill="${INK}"/>`,
  kast: `<rect x="-15" y="-7" width="30" height="14" fill="#B9855A" ${O}/><path d="M0,-7 V7" ${O}/>`, tafel: `<rect x="-13" y="-10" width="26" height="20" rx="2" fill="#F3D9A4" ${O}/>`,
  deur: `<path d="M-11,11 V-11 A22,22 0 0 1 11,11 Z" fill="#FFFDF8" ${O}/>`, bord: `<rect x="-16" y="-4" width="32" height="8" fill="#3F8F5B" ${O}/>`,
};
function kaart(s) {
  const C = 46, L = 20, R = 38, W = L + 4 * C + 2, H = L + 3 * R + 2, at = Object.fromEntries(s.split(',').map((x) => x.split('.'))); let o = `<rect x="${L}" y="${L}" width="${4 * C}" height="${3 * R}" fill="#F4FAEF" ${O}/>`;
  for (let i = 0; i < 4; i++) o += tx(L + i * C + C / 2, 15, 14, 'ABCD'[i]) + (i ? `<path d="M${L + i * C},${L} v${3 * R}" stroke="#9AA79A" stroke-width="1.5"/>` : ''); for (let j = 0; j < 3; j++) o += tx(10, L + j * R + 24, 14, j + 1) + (j ? `<path d="M${L},${L + j * R} h${4 * C}" stroke="#9AA79A" stroke-width="1.5"/>` : '');
  for (const [v, n] of Object.entries(at)) { if (!ICO[n]) throw new Error('krt ' + n); const i = 'ABCD'.indexOf(v[0]), j = Number(v[1]) - 1; o += `<g transform="translate(${L + i * C + C / 2} ${L + j * R + R / 2 + (/huis|kerk|boom|molen/.test(n) ? 2 : 0)}) scale(${/huis|kerk|boom|molen/.test(n) ? 0.9 : 1})">${ICO[n]}</g>`; }
  const key = Object.values(at).map((n, k) => `<g transform="translate(${W + 16} ${30 + k * 27}) scale(0.62)">${ICO[n]}</g>` + tx(W + 32, 35 + k * 27, 13, n, 'start', INK, 700)).join('');
  return `<svg width="${W + 74}" height="${H}" viewBox="0 0 ${W + 74} ${H}" aria-hidden="true">${o}${key}</svg>`;
}
/** tl: a line of 0 to 8 years, what happened at some of them under it */
function tijdlijn(s) { const X = (n) => 16 + n * 33, it = s.split(',').map((x) => x.split('=')); let o = `<path d="M10,40 H290" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; for (let i = 0; i <= 8; i++) o += `<path d="M${X(i)},34 v12" stroke="${INK}" stroke-width="2.4"/>` + tx(X(i), 62, 13, i, 'middle', INK, 700);
  it.forEach(([n, w]) => { const x = X(Number(n)); o += `<circle cx="${x}" cy="40" r="6" fill="#E8743B" ${O}/><path d="M${x},33 V24" stroke="#E8743B" stroke-width="2"/>` + tx(n === '8' ? 298 : Math.max(x, 26), 18, 13, w, n === '8' ? 'end' : 'middle', '#1F6F8B'); }); return `<svg width="300" height="68" viewBox="0 0 300 68" aria-hidden="true">${o}</svg>`; }
/** tu: what was chosen and its tallies */
function turf(s) { const it = s.split(',').map((x) => x.split('=')), H = it.length * 25 + 4; let o = `<rect x="1" y="1" width="248" height="${H - 2}" rx="6" fill="#FFFFFF" ${O}/>`;
  it.forEach(([w, n], i) => { const y = 2 + i * 25; o += (i ? `<path d="M2,${y} H248" stroke="#CFC6B4" stroke-width="1.5"/>` : '') + tx(9, y + 17, 13.5, w, 'start', INK, 700); for (let k = 0; k < Number(n); k++) { const g = Math.floor(k / 5), m = k % 5, x = 106 + g * 44; o += m < 4 ? `<path d="M${x + m * 7},${y + 5} v15" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` : `<path d="M${x - 5},${y + 18} L${x + 26},${y + 7}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`; } }); return `<svg width="250" height="${H}" viewBox="0 0 250 ${H}" aria-hidden="true">${o}<path d="M94,2 V${H - 2}" stroke="#CFC6B4" stroke-width="1.5"/></svg>`; }
/** wk: a week after school */
function week(s) { const it = s.split('.'), D = ['maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag'], H = 5 * 20 + 4; let o = `<rect x="1" y="1" width="228" height="${H - 2}" rx="6" fill="#FFFFFF" ${O}/><rect x="2" y="2" width="92" height="${H - 4}" fill="#DCEFF7"/>`; it.forEach((w, i) => { const y = 2 + i * 20; o += (i ? `<path d="M2,${y} H228" stroke="#CFC6B4" stroke-width="1.3"/>` : '') + tx(9, y + 15, 13, D[i], 'start', '#1F6F8B') + tx(102, y + 15, 13, w, 'start', INK, 700); }); return `<svg width="230" height="${H}" viewBox="0 0 230 ${H}" aria-hidden="true">${o}</svg>`; }
const SIGN = { voetpad: { shape: 'circle', rim: 'white', field: 'blue', glyph: 'walker', text: '' }, nietlopen: { shape: 'circle', rim: 'red', field: 'white', glyph: 'walker', text: '' }, nietfietsen: { shape: 'circle', rim: 'red', field: 'white', glyph: 'bicycle', text: '' }, licht: { shape: 'triUp', rim: 'red', field: 'white', glyph: 'trafficLightMini', text: '' } };
const OWN = { mn: moon, krt: (v) => kaart(v), tl: (v) => tijdlijn(v), tu: (v) => turf(v), wk: (v) => week(v), st: stand, nlk: (v, px) => box([440, 400], px * 1.5, require('./_nl-world-1-art4.js').nlkaart({}, true)), th: (v, px) => `<div style="line-height:0">${thermo(Number(v), px)}</div>`, bal: balance, pl: plan, cal, fl: rose, jn: jourNuit,
  fam: (v, px) => { const { person } = require('./_sv-world-k-art.js'), [age, sex] = v.split('.'); return box([58, 104], px * 1.45, person({ ...FAM[age + sex], age, x: 29, y: 102, s: 0.95 }).svg); },
  sg: (v, px) => { const { roadSign } = require('../../../primitives/road-sign.js'); const D = { stop: { shape: 'octagon', rim: 'white', field: 'red', glyph: 'text', text: 'STOP' }, dicht: { shape: 'circle', rim: null, field: 'red', glyph: 'bar', text: '' }, fiets: { shape: 'circle', rim: 'white', field: 'blue', glyph: 'bicycle', text: '' }, zebra: { shape: 'square', rim: 'white', field: 'blue', glyph: 'crossingTriangle', text: '' }, voorrang: { shape: 'triDown', rim: 'red', field: 'white', glyph: 'none', text: '' }, kinderen: { shape: 'triUp', rim: 'red', field: 'white', glyph: 'twoChildren', text: '' }, ...SIGN }[v]; return roadSign({ slash: false, s: px, post: null, role: v, ...D }).svg.replace(/ data-lcs-[a-z-]+="[^"]*"/g, ''); },
  lf: (v, px) => { const { lifeStage } = require('../../../primitives/life-stage.js'), [animal, stage] = v.split('.'); const r = lifeStage({ animal, stage, size: 100, id: 'nlw' + animal + stage }); return r.svg.replace(/ data-lcs-[a-z-]+="[^"]*"/g, '').replace(/width="100" height="100"/, `width="${px * 1.3}" height="${px * 1.3}"`); },
  bank: (v, px) => box([170, 80], px, `<path d="M0,78 H170" stroke="${INK}" stroke-width="2"/>` + v.split('').map((c, i) => `<rect x="${12 + i * 40}" y="${78 - Number(c) * 12}" width="26" height="${Number(c) * 12}" fill="${['#4A7BD0', '#E8743B', '#6FB668', '#F9C846'][i]}" ${O}/>`).join('')) };
/** a liquid thermometer from -10 to 40 °C, a number every ten degrees */
function thermo(t, px) { const y = (v) => 108 - (v + 10) * 1.9; let o = `<rect x="34" y="6" width="12" height="108" rx="6" fill="#FFFFFF" ${O}/><circle cx="40" cy="120" r="11" fill="#D9534F" ${O}/><rect x="37.4" y="${y(t)}" width="5.2" height="${116 - y(t)}" fill="#D9534F"/>`; for (let v = -10; v <= 40; v += 5) o += `<path d="M48,${y(v)} h${v % 10 ? 4 : 8}" stroke="${INK}" stroke-width="1.6"/>` + (v % 10 ? '' : tx(59, y(v) + 4, 11, (v < 0 ? '−' + -v : v), 'start')); return box([84, 134], px * 1.75, o); }
const own = (p) => { const m = /^(st|nlk|th|bal|pl|cal|fl|jn|fam|sg|lf|bank|mn|krt|tl|tu|wk):(.*)$/.exec(p); return m; };
/** the Swedish drawings carry Swedish words: the Dutch ones, as _nl-world-3-kit.js does for the worksheets */
const inDutch = (svg) => String(svg).replace(/>STOPP(!?)</g, '>STOP$1<').replace(/>Hej!</g, '>Hoi!<').replace(/>MJÖLK</g, '>MELK<');
const pic = (p, px) => inDutch(picOf(p, px));
const picOf = (p, px) => { const m = own(p); if (m) return OWN[m[1]](m[2], px); return /^(?!su\/)[^:!]+\//.test(p) ? KIT.picImg(p, px) : sv().fig(kit().fig(p), px); };
/** scenes and plans are wider than high; a month stands under the question at its own width */
const wide = (p) => { const m = own(p); if (m) return /^(st|bal|pl|jn|bank)$/.test(m[1]); return !/^(?!su\/)[^:!]+\//.test(p) && sv().isScene(kit().fig(p)); };
const top = (p) => /^(cal|krt|tl|tu|wk):/.test(p);
module.exports = { pic, wide, top };
