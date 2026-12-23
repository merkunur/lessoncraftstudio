/** _no-units-world-2-checks-figs.js: the pictures of the check cards of the 2. trinn world units (no.units-world-2-checks.js): every figure
 *  string of _no-world-2-kit.js, library pictures ('theme/noun'), and small drawings of its own:
 *    sk:<skilt> a Norwegian road sign · st:<navn.n,…> votes as tally strokes · m:<full|voks|mink> the moon as we see it from Norway ·
 *    ko:<N|O|S|V> a compass rose with a question mark at that point, north marked */
'use strict';
const KIT = require('../de-check-kit.js');
const INK = '#3A3530', O = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const kit = () => require('./_no-world-2-kit.js'), sv = () => require('./_sv-world-1-kit.js');
const box = (vb, px, inner) => { const [w, h] = vb; return `<svg width="${Math.round(px * w / h)}" height="${px}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`; };
const tx = (x, y, s, t, a = 'middle', c = INK, w = 800) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="${w}" font-size="${s}" text-anchor="${a}" fill="${c}">${t}</text>`;
const skilt = (n, px) => { const { bank } = require('../../../lib/b5-common.js'), { roadSign } = require('../../../primitives/road-sign.js'), role = { gangfelt: 'crossing', barn: 'children', nosykkel: 'no-bikes', nogaa: 'no-pedestrians' }[n], s = bank('road-safety', 'no').signs[role]; return roadSign({ ...s, s: s.shape === 'plateCircle' ? Math.round(px / 1.2) : px, post: null, role }).svg; };
/** the lit side: the right one while the moon grows (northern hemisphere) */
const maane = (v, px) => box([100, 100], px, `<rect x="2" y="2" width="96" height="96" rx="12" fill="#22324F"/><circle cx="50" cy="50" r="33" fill="${v === 'full' ? '#F6E7B4' : '#4A5A78'}"/>` + (v === 'full' ? '' : `<path d="M50,17 A33,33 0 0 ${v === 'voks' ? 1 : 0} 50,83 Z" fill="#F6E7B4"/>`) + (v === 'mink' ? '' : '<circle cx="62" cy="40" r="5" fill="#E3D08F"/>') + (v === 'voks' ? '' : '<circle cx="36" cy="58" r="6" fill="#E3D08F"/>') + (v === 'voks' ? '<circle cx="58" cy="63" r="4" fill="#E3D08F"/>' : ''));
/** a compass rose: the orange tip is north, N is written, a question mark stands at one point */
const kompass = (v, px) => { const at = { N: [60, 19], O: [106, 67], S: [60, 114], V: [14, 67] }; return box([120, 120], px, `<circle cx="60" cy="60" r="35" fill="#FFFDF8" ${O}/>` + [0, 90, 180, 270].map((a) => `<path d="M60,30 L67,60 H53 Z" fill="${a ? '#9FB8CC' : '#E8743B'}" ${O} transform="rotate(${a} 60 60)"/>`).join('') + '<circle cx="60" cy="60" r="4" fill="#FFFFFF" stroke="#3A3530" stroke-width="2"/>' + tx(...at.N, 20, 'N') + `<circle cx="${at[v][0]}" cy="60" r="12" fill="#FFF1C9" ${O}/>` + tx(at[v][0], 67, 19, '?')); };
/** votes: a name and its strokes in fives, one row for each */
function stemmer(s) {
  const R = s.split(',').map((x) => x.split('.')), W = 214, H = 8 + R.length * 25; let o = `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="7" fill="#FFFDF8" ${O}/>`;
  R.forEach(([w, n], i) => { const y = 5 + i * 25; o += tx(10, y + 17, 14.5, w, 'start'); for (let k = 0; k < Number(n); k++) { const g = Math.floor(k / 5), j = k % 5, x = 92 + g * 46; o += j < 4 ? `<path d="M${x + j * 7},${y + 4} v16" ${O} stroke-width="2.4"/>` : `<path d="M${x - 4},${y + 17} L${x + 26},${y + 7}" ${O} stroke-width="2.4"/>`; } });
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`;
}
const OWN = { sk: skilt, st: (s) => stemmer(s), m: maane, ko: kompass };
const own = (p) => /^!?(sk|st|m|ko):(.+)$/.exec(p);
// the year on a drawn memorial is no number of the task: the check builder would read it as its size
const quiet = (h) => h.replace(/(<(?:text|tspan)[^>]*>)[^<]*\d{4}[^<]*(?=<)/g, '$1');
const pic = (p, px) => { const m = own(p); if (m) return OWN[m[1]](m[2], px); return quiet(/^(?!su\/)[^:!]+\//.test(p) ? KIT.picImg(p, px) : sv().fig(kit().fig(p), px)); };
/** scenes are wider than high; votes stand under the question at their own width */
const wide = (p) => { const m = own(p); if (m) return false; return !/^(?!su\/)[^:!]+\//.test(p) && sv().isScene(kit().fig(p)); };
const top = (p) => /^st:/.test(p);
module.exports = { pic, wide, top };
