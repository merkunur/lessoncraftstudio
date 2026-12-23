/** _fr-world-1-checks-figs.js: the pictures of the check cards of the French CP world units (fr.world-1-checks.js): every figure
 *  string of _fr-world-1-kit.js, library pictures ('theme/noun'), and small drawings of its own:
 *    th:<n> a thermometer · bal:<l|r|e> a balance leaning left, right, level · pl:<…> the plan of a room · cal:<…> a month ·
 *    fam:<age>.<f|m> a person of a generation · bleuet:1 the flower · arb a family tree · frise:<…> a strip of the year · fl:<n|s|e|o> a compass rose */
'use strict';
const KIT = require('../de-check-kit.js');
const INK = '#3A3530', O = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
let K = null; const kit = () => { if (!K) { K = require('./_fr-world-1-kit.js'); require('./_fr-world-1-pages.js'); } return K; };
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
  'LMMJVSD'.split('').forEach((c, i) => { o += tx(15 + i * 26, 17, 13, c, 'middle', '#1F6F8B'); });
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
const OWN = { th: (v, px) => `<div style="line-height:0">${thermo(Number(v), px)}</div>`, bal: balance, pl: plan, cal, fl: rose, jn: jourNuit,
  fam: (v, px) => { const { person } = require('./_sv-world-k-art.js'), [age, sex] = v.split('.'); return box([58, 104], px * 1.45, person({ ...FAM[age + sex], age, x: 29, y: 102, s: 0.95 }).svg); },
  bleuet: (v, px) => box([64, 100], px, `<path d="M32,40 V97" fill="none" stroke="#3F8F5B" stroke-width="4" stroke-linecap="round"/><path d="M32,78 Q14,74 10,56 Q28,60 32,78 Z M32,88 Q48,84 54,68 Q36,70 32,88 Z" fill="#6FB668" ${O}/>` + Array.from({ length: 10 }, (_, i) => `<path d="M0,0 L-8,-25 L-3,-21 L0,-27 L3,-21 L8,-25 Z" transform="translate(32,30) rotate(${i * 36})" fill="#2F6FD6" ${O}/>`).join('') + `<circle cx="32" cy="30" r="8" fill="#23419A" ${O}/>`) };
/** a liquid thermometer from -10 to 40 °C, a number every ten degrees */
function thermo(t, px) { const y = (v) => 108 - (v + 10) * 1.9; let o = `<rect x="34" y="6" width="12" height="108" rx="6" fill="#FFFFFF" ${O}/><circle cx="40" cy="120" r="11" fill="#D9534F" ${O}/><rect x="37.4" y="${y(t)}" width="5.2" height="${116 - y(t)}" fill="#D9534F"/>`; for (let v = -10; v <= 40; v += 5) o += `<path d="M48,${y(v)} h${v % 10 ? 4 : 8}" stroke="${INK}" stroke-width="1.6"/>` + (v % 10 ? '' : tx(59, y(v) + 4, 11, (v < 0 ? '−' + -v : v), 'start')); return box([84, 134], px * 1.75, o); }
const own = (p) => { const m = /^(th|bal|pl|cal|fl|jn|fam|bleuet):(.+)$/.exec(p); return m; };
// the years on the memorial are no number of the task: the check builder would read them as its size
const quiet = (p, h) => (p === '!monument' ? h.replace(/(<(?:text|tspan)[^>]*>)[^<]*\d[^<]*(?=<)/g, '$1') : h);
const pic = (p, px) => quiet(p, draw(p, px));
const draw = (p, px) => { const m = own(p); if (m) return OWN[m[1]](m[2], px); return /^(?!su\/)[^:!]+\//.test(p) ? KIT.picImg(p, px) : sv().fig(kit().fig(p), px); };
/** scenes and plans are wider than high; a month stands under the question at its own width */
const wide = (p) => { const m = own(p); if (m) return /^(bal|pl|jn)$/.test(m[1]); return !/^(?!su\/)[^:!]+\//.test(p) && sv().isScene(kit().fig(p)); };
const top = (p) => /^cal:/.test(p);
module.exports = { pic, wide, top };
