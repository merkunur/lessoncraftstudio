/** _fi-units-world-1-checks-figs.js: the pictures of the check cards of the 1. luokka units of ympäristöoppi, yhteiskunta and katsomusaineet (fi.units-world-1-checks.js): every figure
 *  string of _fi-world-1-kit.js, library pictures ('theme/noun'), and small drawings of its own:
 *    tre:<del> a tree with an arrow at the part (without the '!' of the kit's own pictures: '!tre:rot') · plante:<del> the same for a plant ·
 *    sk:<skilt> a Finnish road sign · st:<navn.n,…> votes as tally strokes · rf:<lav|lomme> a jacket with a reflector ·
 *    kt:<tegn> a map symbol · kf:1 a map key · rute:<o…>.<h|v…> a way on a grid from the flag · fam:<age>.<f|m> a person ·
 *    nro:<n> a telephone with a number · nuoli:<h|v|o|a> an arrow to the right, the left, up, down · tolkki:1 a can */
'use strict';
const KIT = require('../de-check-kit.js');
const INK = '#3A3530', O = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const kit = () => require('./_fi-world-1-kit.js'), sv = () => require('./_sv-world-1-kit.js');
const box = (vb, px, inner) => { const [w, h] = vb; return `<svg width="${Math.round(px * w / h)}" height="${px}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`; };
const tx = (x, y, s, t, a = 'middle', c = INK, w = 800) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="${w}" font-size="${s}" text-anchor="${a}" fill="${c}">${t}</text>`;
/** a bold orange arrow whose tip is at x,y and which comes from the right (dir 1) or the left (-1) */
const pil = (x, y, d = 1) => `<path d="M${x},${y} l${12 * d},-9 v5.5 h${17 * d} v7 h${-17 * d} v5.5 Z" fill="#E8743B" ${O}/>`;
const TRE = `<path d="M10,96 H90" stroke="#B98A5A" stroke-width="3"/><path d="M45,94 q-5,9 -20,12 M47,95 q-2,11 -9,19 M53,95 q2,11 9,19 M55,94 q5,9 20,12" fill="none" stroke="#8A5A33" stroke-width="4.5" stroke-linecap="round"/><path d="M44,97 L46,58 L30,46 L33,42 L46,51 V38 H54 V97 Z" fill="#A97142" ${O}/><path d="M50,4 q-17,-1 -19,11 q-13,3 -10,16 q4,12 17,8 q12,8 24,0 q14,4 17,-8 q3,-13 -10,-16 q-2,-12 -19,-11 Z" fill="#6FB668" ${O}/>`;
const tre = (d, px) => box([104, 118], px, TRE + { rot: pil(72, 106), stamme: pil(56, 76), krone: pil(72, 22), grein: pil(34, 50, -1).replace('M34', 'M33') }[d]);
const PLANTE = `<path d="M8,92 H92" stroke="#B98A5A" stroke-width="3"/><path d="M50,92 v14 M50,96 q-8,5 -14,16 M50,96 q8,5 14,16" fill="none" stroke="#8A5A33" stroke-width="3.6" stroke-linecap="round"/><path d="M50,92 V34" stroke="#3F8F5B" stroke-width="5" stroke-linecap="round"/><path d="M50,74 Q28,72 22,54 Q44,52 50,74 Z M50,66 Q68,64 76,48 Q56,46 50,66 Z" fill="#6FB668" ${O}/>` + Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="13" rx="6.2" ry="10" fill="#F9C846" ${O} transform="rotate(${i * 45} 50 26)"/>`).join('') + `<circle cx="50" cy="26" r="7.5" fill="#B9682E" ${O}/>`;
const plante = (d, px) => (d === 'fro' ? box([104, 118], px, [[34, 46, -20], [66, 40, 25], [50, 72, 5]].map(([x, y, a]) => `<path d="M0,-15 q11,12 9,21 q-3,9 -9,9 q-6,0 -9,-9 q-2,-9 9,-21 Z" transform="translate(${x},${y}) rotate(${a})" fill="#C99A5B" ${O}/>`).join('')) : box([104, 118], px, PLANTE + { rot: pil(64, 106), stengel: pil(54, 84), blomst: pil(66, 24), blad: pil(24, 60, -1) }[d]));
const skilt = (n, px) => { const { bank } = require('../../../lib/b5-common.js'), { roadSign } = require('../../../primitives/road-sign.js'), role = { stopp: 'stop', gangfelt: 'crossing', sykkel: 'bike-path', barn: 'children' }[n], s = bank('road-safety', 'fi').signs[role]; return roadSign({ ...s, s: s.shape === 'plateCircle' ? Math.round(px / 1.2) : px, post: null, role }).svg; };
/** votes: a name and its strokes in fives, one row for each */
function stemmer(s) {
  const R = s.split(',').map((x) => x.split('.')), W = 230, H = 8 + R.length * 25; let o = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="7" fill="#FFFDF8" ${O}/>`;
  R.forEach(([w, n], i) => { const y = 5 + i * 25; o += tx(10, y + 17, 14.5, w, 'start'); for (let k = 0; k < Number(n); k++) { const g = Math.floor(k / 5), j = k % 5, x = 108 + g * 46; o += j < 4 ? `<path d="M${x + j * 7},${y + 4} v16" ${O} stroke-width="2.4"/>` : `<path d="M${x - 4},${y + 17} L${x + 26},${y + 7}" ${O} stroke-width="2.4"/>`; } });
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
}
/** a jacket: the reflector hangs outside, low; or it lies in the pocket and only the string shows */
const refleks = (v, px) => box([100, 104], px, `<path d="M36,10 h28 l22,14 l8,46 l-14,3 l-7,-28 V96 H27 V45 l-7,28 l-14,-3 l8,-46 Z" fill="#33548C" ${O}/><path d="M36,10 q14,12 28,0 M50,16 V96" fill="none" stroke="#FFFFFF" stroke-width="2"/><rect x="55" y="62" width="15" height="16" rx="2" fill="#2A4573" ${O}/>` + (v === 'lav' ? `<path d="M63,64 q2,10 -1,18" fill="none" stroke="#FFFFFF" stroke-width="2"/><circle cx="62" cy="91" r="9" fill="#F2F25A" ${O}/><path d="M57,91 h10 M62,86 v10" stroke="#8E9A2A" stroke-width="2"/><path d="M76,80 l6,-5 M77,90 h8 M76,100 l5,3" stroke="#F4A62A" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M58,62 q0,-8 6,-8 q6,0 5,8" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M57.5,76 a6.5,6.5 0 0 1 10,0" fill="none" stroke="#F2F25A" stroke-width="2" stroke-dasharray="2.5 2.5"/>`));
const SYM = { benk: 'bench', tre: 'tree', busk: 'bush', bru: 'bridge', blomst: 'flowerBed' };
const tegn = (n, px) => { const M = require('../../../primitives/map-symbol.js'); const f = M.mapSymbol || M.symbol || M.mapSymbolSvg, r = f({ id: SYM[n], px, size: px, s: px }); return typeof r === 'string' ? r : r.svg; };
const forklaring = () => { const L = [['benk', 'penkki'], ['bru', 'silta'], ['tre', 'puu'], ['busk', 'pensas']]; return `<div style="border:2px solid ${INK};border-radius:8px;background:#FFFDF8;padding:4px 8px;font-family:Nunito,sans-serif;font-weight:800;font-size:13.5px;color:${INK};line-height:1.2"><div style="text-align:center">Merkkien selitys</div><div style="display:grid;grid-template-columns:auto auto auto auto;gap:1px 7px;align-items:center">${L.map(([s, w]) => tegn(s, 36) + `<span>${w}</span>`).join('')}</div></div>`; };
/** rute:oo.h = up twice, then once to the right, from the flag in the bottom row */
function rute(s, px) {
  const [a, b] = s.split('.'), C = 26, x0 = 2, y0 = 3, X = (c) => x0 + C * (c + 0.5), Y = (r) => y0 + C * (r + 0.5); let o = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) o += `<rect x="${x0 + c * C}" y="${y0 + r * C}" width="${C}" height="${C}" fill="${r === 3 && c === 2 ? '#FFF1C9' : '#FFFFFF'}" stroke="#B5A88F" stroke-width="1.6"/>`;
  let c = 2, r = 3, d = `M${X(2)},${Y(3) - 5}`; const step = (k) => { if (k === 'o') r--; if (k === 'h') c++; if (k === 'v') c--; d += ` L${X(c)},${Y(r)}`; return `<circle cx="${X(c)}" cy="${Y(r)}" r="3.2" fill="#E8743B"/>`; };
  const dots = [...a, ...b].map(step).join(''), q = b.endsWith('h') ? 0 : 180;
  o += `<path d="${d}" fill="none" stroke="#E8743B" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}<path d="M9,0 L-5,-8 V8 Z" fill="#E8743B" ${O} transform="translate(${X(c)},${Y(r)}) rotate(${q})"/><path d="M${X(2) - 6},${Y(3) + 11} V${Y(3) - 8}" stroke="${INK}" stroke-width="2.4"/><path d="M${X(2) - 6},${Y(3) - 9} l14,5 l-14,5 Z" fill="#D9534F" ${O}/>`;
  return box([134, 110], px, o);
}
/** a telephone: the number stands large on its screen */
const nro = (n, px) => box([72, 104], px, `<rect x="6" y="3" width="60" height="98" rx="10" fill="#4A5568" ${O}/><rect x="11" y="13" width="50" height="74" rx="3" fill="#EAF4FB"/><circle cx="36" cy="94" r="3.4" fill="#EAF4FB"/>` + tx(36, 45, 25, n) + `<circle cx="36" cy="70" r="10" fill="#4CA66A" ${O}/><path d="M31,67 q0,7 8,8 l2,-3 l-3.4,-2 l-1.6,1.2 q-1.7,-.8 -2,-2.4 l1.4,-1.4 l-1.6,-3 Z" fill="#FFFFFF"/>`);
const nuoli = (d, px) => box([100, 100], px, `<path d="M92,50 L58,20 V37 H10 V63 H58 V80 Z" fill="#E8743B" ${O} transform="rotate(${{ h: 0, a: 90, v: 180, o: 270 }[d]} 50 50)"/>`);
/** the can of the Swedish kit with a Finnish word on it */
const tolkki = (_, px) => sv().fig(CAN(), px);
const CAN = () => { const A = sv().ART.OWN; if (!A['fi1-check-can']) A['fi1-check-can'] = () => A.pantburk().replace('2 kr', 'LIMSA'); return { own: 'fi1-check-can' }; };
/** a child at home who has left the door wide open: the wrong answer to 'what do you do with the door?' (the kit has only the child who comes home and unlocks) */
const oviauki = () => { const { A, kid } = require('./_fi-world-1-art.js').NO, { R, E, L, F, room, OUT } = A, W = '#B07A48';
  return room('#F2EFE4', '#D6BC93') + R(88, 10, 44, 90, '#FFFFFF', 0, 2) + R(92, 14, 36, 82, '#CFE8F7', 0, 1.6) + F('M92,74 Q110,66 128,73 L128,96 L92,96 Z', '#A9D18E', 1.2) + F('M112,72 L120,72 L116,40 Z', '#4F9A5B', 1.4)
    + F('M128,14 L154,22 L154,110 L128,96 Z', '#5E8A6A', 2.2) + E(149, 68, 2.6, 3, '#F4C542', 1.4) + F('M92,96 L128,96 L136,106 L84,106 Z', '#EAD9B8', 0) + R(10, 34, 30, 5, W, 1, 1.6) + L('M16,39 L16,46 M26,39 L26,46 M35,39 L35,46', OUT, 2) + F('M10,46 L22,46 L22,72 L8,72 Z', '#4A7BD0', 1.8)
    + kid(1, 56, { s: 1.12, y: 114 }); };
/** on the ice of a lake in winter: with an adult, or alone (the kit's child with an adult stands at a zebra crossing) */
const jaa = () => { const { A } = require('./_fi-world-1-art.js').NO, { R, F, L, spruce } = A;
  return R(0, 0, 160, 120, '#DCEBF5', 0, 0) + [10, 34, 58, 104, 128, 150].map((x, i) => spruce(x, 58, 0.6 + (i % 2) * 0.18)).join('') + F('M0,60 Q80,53 160,60 L160,120 L0,120 Z', '#FFFFFF', 0) + F('M0,72 Q80,64 160,72 L160,120 L0,120 Z', '#B9DCEC', 1.4) + L('M12,90 q22,-6 44,0 M104,84 q20,-6 40,0 M100,112 q22,-6 44,0', '#FFFFFF', 2.4); };
/** a winter coat has long sleeves: the forearms of the shared figure are bare */
const hihat = (h, c) => { const { person } = require('./_fi-world-1-art.js').NO.A, m = /data-sk-skin="([^"]+)"/.exec(h); return m ? h.split('stroke="' + person.skin(m[1]) + '"').join('stroke="' + person.cloth(c) + '"') : h; };
const jaaKanssa = () => { const { kid, big } = require('./_fi-world-1-art.js').NO; return jaa() + hihat(big(3, 62, { y: 114, coat: 'blue', hat: 'red', mitt: 'red', la: [-5, 13, -7, 29], ra: [6, 13, 11, 29] }), 'blue') + hihat(kid(1, 100, { y: 114, coat: 'coral', hat: 'blue', mitt: 'blue', la: [-7, 5, -14, 2] }), 'coral'); };
const jaaYksin = () => { const { kid } = require('./_fi-world-1-art.js').NO; return jaa() + hihat(kid(1, 80, { y: 110, coat: 'coral', hat: 'blue', mitt: 'blue' }), 'coral'); };
const OWN = { nro, nuoli, tolkki, tre, plante, sk: skilt, st: (s) => stemmer(s), rf: refleks, kt: tegn, kf: forklaring, rute, fam: (v, px) => require('./_fr-world-1-checks-figs.js').pic('fam:' + v, px) };
const own = (p) => /^!?(tre|plante|sk|st|rf|kt|kf|rute|fam|nro|nuoli|tolkki):(.+)$/.exec(p);
// the year on a drawn memorial is no number of the task: the check builder would read it as its size
const quiet = (h) => h.replace(/(<(?:text|tspan)[^>]*>)[^<]*\d{4}[^<]*(?=<)/g, '$1');
const addScene = () => { const { SC } = require('./_fi-world-1-art.js').mine; if (!SC.oviauki) SC.oviauki = oviauki; if (!SC.jaakanssa) Object.assign(SC, { jaakanssa: jaaKanssa, jaayksin: jaaYksin }); };
const pic = (p, px) => { addScene(); const m = own(p); if (m) return OWN[m[1]](m[2], px); return quiet(/^(?!su\/)[^:!]+\//.test(p) ? KIT.picImg(p, px) : sv().fig(kit().fig(p), px)); };
/** scenes and grids are wider than high; votes and a map key stand under the question at their own width */
const wide = (p) => { addScene(); const m = own(p); if (m) return m[1] === 'rute'; return !/^(?!su\/)[^:!]+\//.test(p) && sv().isScene(kit().fig(p)); };
const top = (p) => /^(st|kf):/.test(p);
module.exports = { pic, wide, top };
