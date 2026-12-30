/** _da-units-world-3-checks-figs.js: the pictures of the check cards of the 3. klasse world units (da.units-world-3-checks.js): every figure string of
 *  _da-world-1-kit.js, library pictures ('theme/noun'), and small drawings that stand in the reviewed Finnish and Norwegian checks as they are:
 *    tre:<del> a tree with an arrow at the part (without the '!' of the kit's own pictures: '!tre:rot') · plante:<del> the same for a plant ·
 *    sk:<skilt> a Danish road sign · st:<billede.n,…> votes as tally strokes beside pictures · rf:<lav|lomme> a jacket with a reflector ·
 *    kt:<tegn> a map symbol · kf:1 a map key · fam:<age>.<f|m> a person */
'use strict';
const KIT = require('../de-check-kit.js');
const INK = '#3A3530', O = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const kit = () => require('./_da-world-1-kit.js'), sv = () => require('./_sv-world-1-kit.js');
const box = (vb, px, inner) => { const [w, h] = vb; return `<svg width="${Math.round(px * w / h)}" height="${px}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`; };
const tx = (x, y, s, t, a = 'middle', c = INK, w = 800) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="${w}" font-size="${s}" text-anchor="${a}" fill="${c}">${t}</text>`;
/** a bold orange arrow whose tip is at x,y and which comes from the right (dir 1) or the left (-1) */
const pil = (x, y, d = 1) => `<path d="M${x},${y} l${12 * d},-9 v5.5 h${17 * d} v7 h${-17 * d} v5.5 Z" fill="#E8743B" ${O}/>`;
const TRE = `<path d="M10,96 H90" stroke="#B98A5A" stroke-width="3"/><path d="M45,94 q-5,9 -20,12 M47,95 q-2,11 -9,19 M53,95 q2,11 9,19 M55,94 q5,9 20,12" fill="none" stroke="#8A5A33" stroke-width="4.5" stroke-linecap="round"/><path d="M44,97 L46,58 L30,46 L33,42 L46,51 V38 H54 V97 Z" fill="#A97142" ${O}/><path d="M50,4 q-17,-1 -19,11 q-13,3 -10,16 q4,12 17,8 q12,8 24,0 q14,4 17,-8 q3,-13 -10,-16 q-2,-12 -19,-11 Z" fill="#6FB668" ${O}/>`;
const tre = (d, px) => box([104, 118], px, TRE + { rot: pil(72, 106), stamme: pil(56, 76), krone: pil(72, 22), grein: pil(34, 50, -1).replace('M34', 'M33') }[d]);
const PLANTE = `<path d="M8,92 H92" stroke="#B98A5A" stroke-width="3"/><path d="M50,92 v14 M50,96 q-8,5 -14,16 M50,96 q8,5 14,16" fill="none" stroke="#8A5A33" stroke-width="3.6" stroke-linecap="round"/><path d="M50,92 V34" stroke="#3F8F5B" stroke-width="5" stroke-linecap="round"/><path d="M50,74 Q28,72 22,54 Q44,52 50,74 Z M50,66 Q68,64 76,48 Q56,46 50,66 Z" fill="#6FB668" ${O}/>` + Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="13" rx="6.2" ry="10" fill="#F9C846" ${O} transform="rotate(${i * 45} 50 26)"/>`).join('') + `<circle cx="50" cy="26" r="7.5" fill="#B9682E" ${O}/>`;
const plante = (d, px) => (d === 'fro' ? box([104, 118], px, [[34, 46, -20], [66, 40, 25], [50, 72, 5]].map(([x, y, a]) => `<path d="M0,-15 q11,12 9,21 q-3,9 -9,9 q-6,0 -9,-9 q-2,-9 9,-21 Z" transform="translate(${x},${y}) rotate(${a})" fill="#C99A5B" ${O}/>`).join('')) : box([104, 118], px, PLANTE + { rot: pil(64, 106), stengel: pil(54, 84), blomst: pil(66, 24), blad: pil(24, 60, -1) }[d]));
const skilt = (n, px) => { const { bank } = require('../../../lib/b5-common.js'), { roadSign } = require('../../../primitives/road-sign.js'), role = { stopp: 'stop', gangfelt: 'crossing', sykkel: 'bike-path', barn: 'children' }[n], s = bank('road-safety', 'da').signs[role]; return roadSign({ ...s, s: s.shape === 'plateCircle' ? Math.round(px / 1.2) : px, post: null, role }).svg; };
/** votes: a picture and its strokes in fives, one row for each: 'k_fotboll.6,c_skog.4' (the picture's name with _ for :); no word, for the class does not read yet */
function stemmer(s) {
  const R = s.split(',').map((x) => x.split('.')); return `<div style="border:2px solid ${INK};border-radius:8px;background:#FFFDF8;padding:4px 8px;display:grid;grid-template-columns:auto auto;gap:3px 12px;align-items:center;justify-content:start;width:max-content">` + R.map(([k, n]) => {
    const N = Number(n), W = Math.ceil(N / 5) * 46; let o = '';
    for (let q = 0; q < N; q++) { const g = Math.floor(q / 5), j = q % 5, x = 6 + g * 46; o += j < 4 ? `<path d="M${x + j * 7},4 v20" ${O} stroke-width="2.6"/>` : `<path d="M${x - 4},20 L${x + 26},8" ${O} stroke-width="2.6"/>`; }
    return `<span style="line-height:0">${sv().fig(kit().fig(k.replace('_', ':')), 34)}</span><svg width="${W}" height="28" viewBox="0 0 ${W} 28" aria-hidden="true">${o}</svg>`; }).join('') + '</div>';
}
/** a jacket: the reflector hangs outside, low; or it lies in the pocket and only the string shows */
const refleks = (v, px) => box([100, 104], px, `<path d="M36,10 h28 l22,14 l8,46 l-14,3 l-7,-28 V96 H27 V45 l-7,28 l-14,-3 l8,-46 Z" fill="#33548C" ${O}/><path d="M36,10 q14,12 28,0 M50,16 V96" fill="none" stroke="#FFFFFF" stroke-width="2"/><rect x="55" y="62" width="15" height="16" rx="2" fill="#2A4573" ${O}/>` + (v === 'lav' ? `<path d="M63,64 q2,10 -1,18" fill="none" stroke="#FFFFFF" stroke-width="2"/><circle cx="62" cy="91" r="9" fill="#F2F25A" ${O}/><path d="M57,91 h10 M62,86 v10" stroke="#8E9A2A" stroke-width="2"/><path d="M76,80 l6,-5 M77,90 h8 M76,100 l5,3" stroke="#F4A62A" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M58,62 q0,-8 6,-8 q6,0 5,8" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M57.5,76 a6.5,6.5 0 0 1 10,0" fill="none" stroke="#F2F25A" stroke-width="2" stroke-dasharray="2.5 2.5"/>`));
const SYM = { benk: 'bench', tre: 'tree', busk: 'bush', bru: 'bridge', blomst: 'flowerBed' };
const tegn = (n, px) => { const M = require('../../../primitives/map-symbol.js'); const f = M.mapSymbol || M.symbol || M.mapSymbolSvg, r = f({ id: SYM[n], px, size: px, s: px }); return typeof r === 'string' ? r : r.svg; };
const forklaring = () => { const L = [['benk', 'bænk'], ['bru', 'bro'], ['tre', 'træ'], ['busk', 'busk']]; return `<div style="border:2px solid ${INK};border-radius:8px;background:#FFFDF8;padding:4px 8px;font-family:Nunito,sans-serif;font-weight:800;font-size:13.5px;color:${INK};line-height:1.2"><div style="text-align:center">Signaturforklaring</div><div style="display:grid;grid-template-columns:auto auto auto auto;gap:1px 7px;align-items:center">${L.map(([s, w]) => tegn(s, 36) + `<span>${w}</span>`).join('')}</div></div>`; };
/** S:<key> and N:<key>: a figure of the pages of the class (_da-world-3s-kit.js, _da-world-3n-kit.js) */
const S2 = (k, px) => sv().fig(require('./_da-world-3s-kit.js').fig(k), px), N2 = (k, px) => sv().fig(require('./_da-world-3n-kit.js').fig(k), px);
const OWN = { S: S2, N: N2, tre, plante, sk: skilt, st: (s) => stemmer(s), rf: refleks, kt: tegn, kf: forklaring, fam: (v, px) => require('./_fr-world-2-checks-figs.js').pic('fam:' + v, px) };
const own = (p) => /^!?(tre|plante|sk|st|rf|kt|kf|fam|S|N):(.+)$/.exec(p);
const pic = (p, px) => { const m = own(p); return m ? OWN[m[1]](m[2], px) : /^(?!su\/)[^:!]+\//.test(p) ? KIT.picImg(p, px) : sv().fig(kit().fig(p), px); };
/** scenes are wider than high; votes and a map key stand under the question at their own width */
const wide = (p) => (/^S:/.test(p) ? sv().isScene(require('./_da-world-3s-kit.js').fig(p.slice(2))) : /^N:/.test(p) ? sv().isScene(require('./_da-world-3n-kit.js').fig(p.slice(2))) : false) || !own(p) && !/^(?!su\/)[^:!]+\//.test(p) && sv().isScene(kit().fig(p));
const top = (p) => /^(st|kf):/.test(p);
module.exports = { pic, wide, top };
