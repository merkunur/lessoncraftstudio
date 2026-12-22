/** noso-sv-3-no.js — the pages of Batch NOSO-3 (Swedish åk 3, 2026-12-21), the NO half. mode(level, rng, ctx) -> { html, meta, extraPages }.
 *  Bank: data/noso/noso-sv-3-no.js. Parts: PARTS of noso-sv-2-modes.js. Level 1 numbers, ticks and draws, level 2 writes words
 *  and measures more, level 3 writes a sentence with a reason. Small drawings in code are registered as «n3-…» (NS_PAL only). */
'use strict';
const path = require('path');
const N = require('./noso-sv-2-kit.js');
const S2 = require('./su-de-2-kit.js');
const S3 = require('./su-de-3-kit.js');
const { K, W, esc, S } = N;
const { take, pick, unsorted, page, tp, facit, saf, fill, lines, joinF, turn, askPart, orderPart, stepPart, matchPart, numbered, wordBoxes } = require('./noso-sv-2-modes.js').PARTS;
const PARTS2 = require('./noso-sv-2-modes.js').PARTS;
const B = () => require(path.join(__dirname, '..', '..', 'data', 'noso', 'noso-sv-3-no.js'));

const MODES = {};
const WAITS = new Set();   // modes whose bank still names a drawing to make ({ slot })

/* ================================================================ drawings in code */
const INK = '#3A3530', GREY = '#6B6B73', SKIN = '#F2C9A8';
const art = (name, w, h, vw, vh, body) => `<div data-dk-box style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px"><svg width="${w}" height="${h}" viewBox="0 0 ${vw} ${vh}" data-lcs-prim="ns-art" data-s1-icon="${name}" xmlns="http://www.w3.org/2000/svg">${body}</svg></div>`;
const txt = (x, y, s, size = 14, anchor = 'middle', fill = INK) => `<text x="${x}" y="${y}" font-family="Nunito,sans-serif" font-weight="800" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;
const rect = (x, y, w, h, fillC, r = 0, sw = 2, st = INK) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fillC}" stroke="${st}" stroke-width="${sw}"/>`;
const circ = (x, y, r, fillC, sw = 2, st = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fillC}" stroke="${st}" stroke-width="${sw}"/>`;
const pth = (d, fillC, sw = 2, st = INK) => `<path d="${d}" fill="${fillC}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;

const light = (on) => () => rect(30, 4, 40, 92, '#2E2E33', 8, 2) + [['r', 21, '#D33A2C'], ['y', 50, '#F2C94C'], ['g', 79, '#3E9A4B']].map(([k, y, c]) => circ(50, y, 12, on === '' ? '#FFFFFF' : on.includes(k) ? c : '#5B5B5B', 1.5, '#C9C2B6')).join('');
const SYMS = {
  'n3-lj-r': light('r'), 'n3-lj-ry': light('ry'), 'n3-lj-g': light('g'), 'n3-lj-y': light('y'), 'n3-lj-tom': light(''),
  // the parts of a computer
  'n3-mus': () => pth('M50 30 Q50 10 66 8', 'none', 3, GREY) + rect(28, 28, 44, 64, '#EEF3F7', 22, 2.5) + `<line x1="50" y1="28" x2="50" y2="56" stroke="${INK}" stroke-width="2"/><line x1="28" y1="56" x2="72" y2="56" stroke="${INK}" stroke-width="2"/>` + rect(46.5, 36, 7, 13, '#3B6FB6', 3.5, 1),
  'n3-mikrofon': () => rect(36, 6, 28, 46, '#9FB4C4', 14, 2.5) + [16, 24, 32, 40].map((y) => `<line x1="38" y1="${y}" x2="62" y2="${y}" stroke="${GREY}" stroke-width="2"/>`).join('') + pth('M27 38 Q27 62 50 62 Q73 62 73 38', 'none', 4) + `<line x1="50" y1="62" x2="50" y2="84" stroke="${INK}" stroke-width="5"/>` + rect(30, 84, 40, 9, '#3B6FB6', 4, 2),
  'n3-webbkamera': () => circ(50, 40, 30, '#3B6FB6', 2.5) + circ(50, 40, 18, '#F4F8FB', 2) + circ(50, 40, 10, '#2E2E33', 1) + circ(46, 36, 3, '#FFFFFF', 0.5) + pth('M36 68 L28 92 L72 92 L64 68 Z', '#9FB4C4', 2.5),
  'n3-skarm': () => rect(6, 12, 88, 58, '#2E2E33', 5, 2) + rect(12, 18, 76, 46, '#BFE3F7', 2, 1) + pth('M12 64 L34 42 L48 55 L64 34 L88 60 L88 64 Z', '#7DB65A', 1, '#4E8A33') + circ(28, 29, 5, '#F2C94C', 1, '#8A6A3A') + pth('M42 70 L58 70 L61 86 L39 86 Z', '#9FB4C4', 2) + rect(28, 86, 44, 6, '#9FB4C4', 3, 2),
  'n3-hogtalare': () => rect(24, 5, 52, 90, '#8A6A3A', 5, 2.5) + circ(50, 28, 12, '#2E2E33', 2) + circ(50, 28, 4, '#9FB4C4', 1) + circ(50, 66, 20, '#2E2E33', 2) + circ(50, 66, 11, '#5B5B5B', 1.5) + circ(50, 66, 4, '#9FB4C4', 1),
  'n3-skrivare': () => rect(28, 8, 44, 32, '#FFFFFF', 1, 2) + rect(10, 36, 80, 36, '#9FB4C4', 6, 2.5) + circ(79, 46, 3.5, '#5DBB63', 1) + rect(24, 58, 52, 34, '#FFFFFF', 1, 2) + [68, 75, 82].map((y) => `<line x1="31" y1="${y}" x2="${y === 82 ? 54 : 69}" y2="${y}" stroke="${GREY}" stroke-width="2.5"/>`).join(''),
  'n3-horlurar': () => pth('M18 62 Q14 14 50 14 Q86 14 82 62', 'none', 7, '#2E2E33') + rect(9, 54, 20, 34, '#E85D4A', 9, 2.5) + rect(71, 54, 20, 34, '#E85D4A', 9, 2.5),
  'n3-usb': () => rect(32, 38, 36, 56, '#3B6FB6', 7, 2.5) + rect(37, 8, 26, 30, '#C8D6E2', 1, 2.5) + rect(42, 16, 6, 8, INK, 0, 0.5) + rect(52, 16, 6, 8, INK, 0, 0.5) + circ(50, 82, 4, '#F4F8FB', 1.5),
  'n3-harddisk': () => rect(14, 8, 72, 84, '#9FB4C4', 7, 2.5) + circ(50, 42, 27, '#EEF3F7', 2) + circ(50, 42, 7, '#6B6B73', 1.5) + pth('M76 82 L54 46', 'none', 5, '#5B5B5B') + circ(76, 82, 6, '#5B5B5B', 1.5) + [[20, 14], [80, 14], [20, 86]].map(([x, y]) => circ(x, y, 2.4, '#6B6B73', 0.5)).join(''),
  'n3-minneskort': () => pth('M22 8 L64 8 L80 24 L80 92 L22 92 Z', '#3B6FB6', 2.5) + [30, 40, 50, 60].map((x) => rect(x, 14, 6, 14, '#E0B44C', 1, 0.8, '#8A6A3A')).join('') + rect(30, 46, 42, 34, '#F4F8FB', 3, 1.5),
  'n3-robotklippare': () => `<rect x="2" y="76" width="96" height="16" fill="#7DB65A"/>` + [6, 14, 22, 30, 40, 50, 60, 70, 80, 90].map((x) => `<path d="M${x} 78 l2 -7 l2 7 Z" fill="#4E8A33"/>`).join('') + pth('M12 70 Q12 44 40 40 Q74 34 88 56 L90 70 Z', '#5B5B5B', 2.5) + pth('M30 44 Q50 32 72 44 L66 52 L36 54 Z', '#F28C38', 2) + circ(28, 72, 11, '#2E2E33', 2) + circ(28, 72, 4, '#C9C2B6', 1) + circ(76, 74, 7, '#2E2E33', 2),
  // electricity
  'n3-uttag': () => rect(10, 10, 80, 80, '#F4F1EA', 9, 2.5) + circ(50, 50, 28, '#FFFFFF', 2.5, GREY) + circ(39, 50, 4.5, INK, 0.5) + circ(61, 50, 4.5, INK, 0.5) + rect(46, 21, 8, 6, '#9FB4C4', 1, 1) + rect(46, 73, 8, 6, '#9FB4C4', 1, 1),
  'n3-kontakt': () => pth('M50 92 Q50 80 50 72', 'none', 7, '#5B5B5B') + pth('M28 34 L72 34 L68 62 Q64 74 50 74 Q36 74 32 62 Z', '#F4F1EA', 2.5) + rect(36, 10, 6, 24, '#C9C2B6', 3, 1.5) + rect(58, 10, 6, 24, '#C9C2B6', 3, 1.5),
  'n3-sladd': () => pth('M6 62 Q24 30 42 50', 'none', 9, '#5B5B5B') + pth('M58 52 Q76 74 94 40', 'none', 9, '#5B5B5B') + [['M42 50 L52 44', '#B5492E'], ['M43 52 L54 53', '#3B6FB6'], ['M42 54 L50 62', '#E0B44C']].map(([d, c]) => pth(d, 'none', 3, c)).join('') + pth('M46 34 L50 26 M55 34 L61 28 M40 32 L36 25', 'none', 2.5, '#F28C38'),
  // by the lake
  'n3-vass': () => `<rect x="4" y="78" width="92" height="16" fill="#9CC3E6"/>` + [[22, 30], [36, 14], [50, 22], [64, 10], [78, 28]].map(([x, t]) => `<path d="M${x} 88 L${x} ${t + 12}" stroke="#7A9A4A" stroke-width="3" fill="none"/><path d="M${x} ${t + 34} Q${x + 11} ${t + 26} ${x + 13} ${t + 14}" stroke="#7DB65A" stroke-width="3" fill="none"/><path d="M${x} ${t + 48} Q${x - 10} ${t + 42} ${x - 12} ${t + 30}" stroke="#7DB65A" stroke-width="3" fill="none"/><path d="M${x} ${t + 16} Q${x - 6} ${t + 8} ${x + 3} ${t - 6} Q${x + 8} ${t + 6} ${x} ${t + 16} Z" fill="#8A6A3A"/>`).join(''),
  'n3-kaveldun': () => `<rect x="4" y="80" width="92" height="14" fill="#9CC3E6"/>` + [[30, 24], [52, 10], [72, 30]].map(([x, t]) => `<path d="M${x} 90 L${x} ${t - 4}" stroke="#7A9A4A" stroke-width="3" fill="none"/>` + rect(x - 5.5, t + 4, 11, 27, '#6B4A3A', 5.5, 1)).join('') + [[24, 40, -12], [44, 36, -6], [60, 38, 8], [80, 48, 10]].map(([x, t, d]) => `<path d="M${x} 90 Q${x} ${t + 20} ${x + d} ${t}" stroke="#4E8A33" stroke-width="4" fill="none" stroke-linecap="round"/>`).join(''),
  'n3-nackros': () => `<rect x="2" y="54" width="96" height="40" fill="#9CC3E6"/>` + pth('M34 66 L62 60 A30 11 0 1 0 60 74 Z', '#4E8A33', 2, '#2F6B3A') + pth('M66 82 L92 78 A20 7 0 1 0 88 87 Z', '#7DB65A', 1.6, '#2F6B3A') + [[-15, -7], [15, -7], [-9, -15], [9, -15], [0, -18]].map(([dx, dy]) => `<path d="M34 58 Q${34 + dx - 6} ${52 + dy / 2} ${34 + dx} ${56 + dy} Q${34 + dx + 6} ${52 + dy / 2} 34 58 Z" fill="#FFFFFF" stroke="#9FB4C4" stroke-width="1.4"/>`).join('') + circ(34, 52, 4.5, '#F2C94C', 1, '#8A6A3A'),
  'n3-dammussla': () => pth('M6 56 Q14 26 46 26 Q82 28 94 54 Q82 78 46 78 Q14 78 6 56 Z', '#7A5230', 2.5) + pth('M14 56 Q22 34 46 34 Q74 36 86 54', 'none', 1.8, '#B5794A') + pth('M22 56 Q30 42 46 42 Q66 44 76 54', 'none', 1.8, '#B5794A') + pth('M30 56 Q38 49 46 50 Q58 51 66 55', 'none', 1.8, '#B5794A'),
  // a drop of water under a magnifying glass: many small green algae
  'n3-plankton': () => circ(44, 44, 38, '#E3F0FA', 4, '#5B5B5B') + `<line x1="72" y1="72" x2="92" y2="92" stroke="#8B5A2B" stroke-width="9" stroke-linecap="round"/>` + [[28, 30], [54, 22], [62, 48], [30, 58]].map(([x, y]) => circ(x, y, 6, '#7DB65A', 1.5, '#2F6B3A') + circ(x, y, 2, '#2F6B3A', 0.5, '#2F6B3A')).join('') + [[42, 40, 20], [48, 64, -30], [20, 44, 70]].map(([x, y, r]) => `<rect x="${x - 9}" y="${y - 3}" width="18" height="6" rx="3" fill="#5DBB63" stroke="#2F6B3A" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`).join(''),
  // by the sea
  'n3-havstulpan': () => `<path d="M2 92 Q20 78 50 80 Q80 78 98 92 Z" fill="#8A8276"/>` + [[26, 50, 20], [66, 42, 25], [48, 66, 14]].map(([x, t, r]) => pth(`M${x - r} 86 L${x - r * 0.45} ${t} L${x + r * 0.45} ${t} L${x + r} 86 Z`, '#F4F1EA', 2, GREY) + `<line x1="${x - r * 0.15}" y1="${t + 4}" x2="${x - r * 0.35}" y2="84" stroke="${GREY}" stroke-width="1.4"/><line x1="${x + r * 0.15}" y1="${t + 4}" x2="${x + r * 0.35}" y2="84" stroke="${GREY}" stroke-width="1.4"/><ellipse cx="${x}" cy="${t}" rx="${r * 0.45}" ry="3.4" fill="#5B5B5B" stroke="${GREY}" stroke-width="1"/>`).join(''),
  'n3-havssallat': () => pth('M50 92 Q24 90 22 74 Q6 68 14 52 Q6 34 24 30 Q28 10 46 18 Q62 4 72 20 Q92 24 86 42 Q98 58 82 68 Q80 88 50 92 Z', '#7DB65A', 2, '#3E7D3A') + pth('M50 90 Q40 62 26 46 M50 90 Q50 56 48 30 M50 90 Q62 62 74 38', 'none', 2, '#4E8A33'),
  'n3-sagtang': () => { const d = 'M50 92 L50 68 M50 68 Q44 58 30 50 M50 68 Q56 58 70 50 M30 50 Q20 42 15 24 M30 50 Q38 40 39 20 M70 50 Q62 40 61 20 M70 50 Q80 42 85 24'; const s = (w, c, dash) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ' stroke-dasharray="3 3"' : ' stroke-linecap="round"'}/>`; return s(17, '#6B4A3A', true) + s(11, '#8A6A3A') + s(2, '#6B4A3A') + pth('M36 95 Q50 86 64 95', 'none', 5, '#6B4A3A'); },
  // the two balls of the falling test
  'n3-golf': () => circ(50, 50, 40, '#FFFFFF', 3, GREY) + [[34, 30], [50, 26], [66, 30], [26, 45], [42, 42], [58, 42], [74, 45], [34, 57], [50, 57], [66, 57], [42, 72], [58, 72], [27, 62], [73, 62]].map(([x, y]) => circ(x, y, 4, '#EEF3F7', 1.4, '#9FB4C4')).join(''),
  'n3-pingis': () => circ(50, 50, 40, '#F28C38', 3, '#B5492E') + pth('M28 40 Q34 24 50 20', 'none', 4, '#F2C94C'),
};
for (const [k, fn] of Object.entries(SYMS)) { if (N.SYM[k] && N.SYM[k] !== fn) throw new Error('noso-sv-3-no: symbol taken ' + k); N.SYM[k] = fn; }
const Y = (sym) => ({ sym });

/** an arm with its two muscles left white: bent (biceps short and thick) or stretched (triceps short and thick) */
function armHtml(bent, w, names = true) {
  const h = Math.round(w * 170 / 260);
  const d = bent ? 'M34 122 L168 122 L150 34' : 'M34 104 L150 104 L196 102';
  let b = pth(d, 'none', 60, INK) + pth(d, 'none', 56, SKIN) + (bent ? circ(148, 30, 22, SKIN, 2) + circ(148, 30, 20, SKIN, 0.1, SKIN) + pth('M134 16 L134 28 M144 11 L144 25 M154 11 L154 25', 'none', 1.8) : pth('M218 86 Q240 80 254 90 Q250 98 244 99 Q256 104 250 112 Q236 122 218 116 Z', SKIN, 2) + rect(206, 88, 16, 26, SKIN, 0, 0.1, SKIN)) + `<rect x="0" y="${bent ? 88 : 70}" width="26" height="68" fill="#4AA3E8"/>`;
  if (bent) b += `<ellipse cx="94" cy="96" rx="50" ry="26" fill="${SKIN}" stroke="${INK}" stroke-width="2"/><rect x="36" y="96" width="120" height="50" fill="${SKIN}"/>` + pth('M30 124 L164 124 L150 46', 'none', 12, '#8A8276') + pth('M30 124 L164 124 L150 46', 'none', 9, '#F6EEDF') +
    pth('M38 114 Q92 58 146 108 Q92 122 38 114 Z', '#FFFFFF', 2.5) + pth('M38 134 Q96 154 160 136 Q96 132 38 134 Z', '#FFFFFF', 2.5);
  else b += pth('M30 104 L148 104 L206 102', 'none', 12, '#8A8276') + pth('M30 104 L148 104 L206 102', 'none', 9, '#F6EEDF') + pth('M38 94 Q90 72 142 92 Q90 98 38 94 Z', '#FFFFFF', 2.5) + pth('M38 114 Q96 148 146 114 Q92 110 38 114 Z', '#FFFFFF', 2.5);
  if (names) b += bent ? txt(66, 40, 'biceps', 16) + `<line x1="76" y1="46" x2="90" y2="88" stroke="${INK}" stroke-width="1.6"/>` + txt(214, 162, 'triceps', 16) + `<line x1="186" y1="157" x2="126" y2="142" stroke="${INK}" stroke-width="1.6"/>`
    : txt(100, 48, 'biceps', 16) + `<line x1="98" y1="54" x2="92" y2="84" stroke="${INK}" stroke-width="1.6"/>` + txt(190, 160, 'triceps', 16) + `<line x1="162" y1="154" x2="110" y2="126" stroke="${INK}" stroke-width="1.6"/>`;
  return art(bent ? 'n3-arm-bojd' : 'n3-arm-strackt', w, h, 260, 170, b);
}
/** the outline of a child from the front to the hips (240 x 320), with what is inside */
const bodyArt = (inner) => pth('M104 84 L104 100 Q62 106 52 124 L40 232 Q40 244 50 244 Q58 244 60 234 L74 160 L72 236 Q68 268 66 312 L174 312 Q172 268 168 236 L166 160 L180 234 Q182 244 190 244 Q200 244 200 232 L188 124 Q178 106 136 100 L136 84 Z', SKIN, 2.5) +
  `<ellipse cx="120" cy="52" rx="35" ry="41" fill="${SKIN}" stroke="${INK}" stroke-width="2.5"/>` + pth('M85 50 Q82 8 120 8 Q158 8 155 50 Q146 28 120 28 Q94 28 85 50 Z', '#6B4A3A', 2) + circ(106, 50, 3.4, INK, 0.5) + circ(134, 50, 3.4, INK, 0.5) + inner;
/** the way of the food: mouth, gullet, stomach, small and large intestine; numbers in the order given */
const ORGAN_AT = { munnen: [92, 17, 52, 23.5], matstrupen: [8, 36, 49.5, 40], 'magsäcken': [92, 47, 58, 53], tunntarmen: [92, 82, 53, 73], tjocktarmen: [8, 74, 34, 71] };
function foodBody(h, order) {
  const w = Math.round(h * 0.75);
  const gut = 'M84 252 L84 204 Q84 194 94 194 L148 194 Q158 194 158 204 L158 252 Q158 266 146 272 L124 280 L122 298';
  const inner = `<ellipse cx="120" cy="74" rx="13" ry="6.5" fill="#C0392B" stroke="${INK}" stroke-width="1.6"/>` + pth('M120 80 L120 140 Q121 150 130 154', 'none', 11, INK) + pth('M120 80 L120 140 Q121 150 130 154', 'none', 7, '#E85D4A') +
    pth(gut, 'none', 19, INK) + pth(gut, 'none', 15, '#B5794A') +
    pth('M99 212 L142 212 Q149 219 142 225 L101 225 Q94 232 101 238 L141 238 Q148 245 141 251 L104 251', 'none', 11.5, INK) + pth('M99 212 L142 212 Q149 219 142 225 L101 225 Q94 232 101 238 L141 238 Q148 245 141 251 L104 251', 'none', 8, '#F08A8A') +
    pth('M124 148 Q134 138 150 144 Q166 154 158 174 Q148 190 116 184 Q108 180 114 174 Q134 176 134 160 Q132 154 124 148 Z', '#D9534F', 2);
  return numbered(art('n3-matkropp', w, h, 240, 320, bodyArt(inner)), w, h, order.map((o) => ORGAN_AT[o]));
}
/** lungs and heart to colour */
const lungBody = (h) => art('n3-lungkropp', Math.round(h * 0.75), h, 240, 320, bodyArt(pth('M112 124 Q88 120 82 156 Q76 190 84 200 Q104 200 113 184 Z', '#FFFFFF', 2.5) + pth('M128 124 Q152 120 158 156 Q164 190 156 200 Q136 200 127 184 Z', '#FFFFFF', 2.5) + pth('M120 88 L120 128 M120 128 L108 142 M120 128 L132 142', 'none', 5, '#9FB4C4') +
  pth('M127 188 Q108 174 113 160 Q119 151 127 160 Q136 150 143 161 Q147 174 127 188 Z', '#FFFFFF', 3) + pth('M110 68 Q120 76 130 68', 'none', 2.5)));

/** a strip of squares to colour (or coloured), one square = `per`; the head strip carries the numbers */
const stripHtml = (n, on, cw, h = 26) => art('n3-remsa-' + (on || 0), n * cw + 14, h, n * cw + 14, h, Array.from({ length: n }, (_, i) => rect(1 + i * cw, 1, cw, h - 2, i < on ? '#7DB65A' : '#FFFFFF', 0, 1.6, GREY)).join(''));
const axisHtml = (n, per, cw) => art('n3-skala', n * cw + 14, 20, n * cw + 14, 20, Array.from({ length: n }, (_, i) => txt(1 + (i + 1) * cw, 15, String(per * (i + 1)), 13)).join(''));
const box = (w = 60, h = 34) => `<div class="s1-numbox" data-dk-box data-s1-num="1" style="width:${w}px;height:${h}px"></div>`;
const val = (s) => `<span class="s1-word" data-dk-box>${esc(s)}</span>`;
const words = (list) => K.card(list.map((w) => N.word(w)).join(''), W, 40, 'data-n3-bank="1"', 'display:flex;align-items:center;justify-content:space-evenly;padding:0 10px;', 'l2-card l2-cream');
/** numbered writing lines */
const numLines = (n, w, h = 42, gap = 6) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${w}px">${Array.from({ length: n }, (_, i) => `<div style="display:flex;align-items:center;gap:8px">${K.num(i + 1)}${K.writeRow(w - 38, h)}</div>`).join('')}</div>`;
/** picture cards with a writing line under each */
const nameCards = (items, figSize = 74, cardH = 136) => { const cw = Math.floor((W - (items.length - 1) * 9) / items.length); return `<div style="display:flex;justify-content:space-between;width:${W}px">${items.map((x) => K.card(`${N.fig(x.f, figSize)}${K.writeRow(cw - 20, 40)}`, cw, cardH, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 6px 8px;')).join('')}</div>`; };
/** picture cards with a box for a number */
const numCards = (items, keys, id, per = 3, figSize = 58, h = 74) => { const cw = Math.floor((W - (per - 1) * 9) / per); return `<div style="display:flex;flex-wrap:wrap;gap:8px 9px;width:${W}px">${items.map((x, i) => K.card(`${N.fig(x.f, figSize)}<div style="flex:1">${N.word(x.text)}</div><div data-c3-item="${id}${i + 1}" data-c3-key="${keys[i]}">${S.numBox(36)}</div>`, cw, h, '', 'display:flex;align-items:center;gap:7px;padding:0 9px;')).join('')}</div>`; };
/** true/false rows with a picture each: rows [text, bool, figure] */
function tfFig(rng, pool, n, labels, o = {}) {
  const rows = pick(rng, pool, n, (x) => (x[1] ? 1 : 0), [1, 0], n >= 4 ? 2 : 1);
  return { rows, html: N.tfRows({ rows: rows.map((r) => [r[0], r[1]]), labels, rowH: o.rowH || 60, gap: 6, id: o.id || 's', figs: rows.map((r) => r[2]), figSize: o.figSize || 50 }), key: rows.map((r) => (r[1] ? labels[0] : labels[1])).join(', ') };
}
/** true/false sentences and two-column tables: from four rows up at least two of each answer, so that one answer everywhere never pays */
function tfPart(rng, pool, n, labels = ['sant', 'falskt'], o = {}) {
  const rows = pick(rng, pool, n, (x) => (x[1] ? 1 : 0), [1, 0], n >= 4 ? 2 : 1);
  return { rows, html: N.tfRows({ rows: rows.map((r) => [r[0], r[1]]), labels, rowH: o.rowH || 52, gap: o.gap || 6, id: o.id || 's' }), key: rows.map((r) => (r[1] ? labels[0] : labels[1])).join(', ') };
}
const sortPart = (rng, pool, cols, n, kOf, o = {}) => PARTS2.sortPart(rng, pool, cols, n, kOf, { ...o, min: o.min || (cols.length === 2 && n >= 4 ? 2 : 1) });
const SF = 'Stämmer det? Kryssa.';
/** sentences to number; in a low row the box is a little smaller, so that it never touches the card's edge */
const steps = (rng, list, h = 46) => { const p = stepPart(rng, list, 'n', h); return { ...p, html: p.html.replace(/width:40px;height:40px/g, 'width:34px;height:34px') }; };

/* ================================================================ kroppen */

// G3-215 Skelettet och musklerna (sv-no-3-057)
MODES.skelett = (lv, rng) => {
  const b = B(), T = [{ text: 'Låt eleverna känna på sina egna ben: skallen, revbenen, ryggraden, bäckenet och lårbenet. Håll sedan handen runt överarmen och böj armen: biceps blir kort och tjock. När armen sträcks drar triceps på baksidan. En muskel kan bara dra, därför behövs två muskler som arbetar åt var sitt håll.' }];
  const ord = rng.shuffle(b.BEN.slice()), key = ord.map((x, i) => `${i + 1} ${x.text}`).join(', '), names = ord.map((x) => x.text);
  const fig = (s) => numbered(N.fig({ pic: 'body parts/skeleton' }, s), s, s, ord.map((x) => x.p));
  const ws = unsorted(rng, names, (w) => names.indexOf(w));
  if (lv === 1) {
    const arm = (bent) => K.card(N.word(bent ? 'Armen böjs.' : 'Armen sträcks.') + armHtml(bent, 240), (W - 12) / 2, 200, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 8px;');
    return { html: page(N.part(1, 'Skriv rätt nummer vid varje ord.'), N.rowOf(fig(360) + wordBoxes(ws, ws.map((w) => names.indexOf(w) + 1), 'd', 250, 54, 10), 24, 'align-items:center;justify-content:center'), N.part(2, 'Färglägg muskeln som drar på varje bild.'), N.rowOf(arm(true) + arm(false), 12)),
      meta: { ben: names }, extraPages: [tp('Skelettet och musklerna', [facit(key + ' · Armen böjs: biceps drar. Armen sträcks: triceps drar.'), ...T])] };
  }
  if (lv === 2) {
    const m = matchPart(rng, b.BEN_SKYDDAR.map(([l, r]) => ({ l: { text: l }, r: { text: r } })), { cardW: 230, rightW: 290, cardH: 46, gap: 7 });
    const mq = turn(b.MUSKEL_FRAGOR), q = askPart(rng, mq, 'q1', 'col', 390);
    return { html: page(N.part(1, 'Skriv benens namn på raderna 1 till 5.'), words(ws), N.rowOf(fig(256) + numLines(5, 330, 42, 5), 20, 'align-items:center;justify-content:center'), N.part(2, 'Vad är det som benen i skelettet skyddar? Dra streck.'), m.html, N.part(3, 'Kryssa.'), N.rowOf(armHtml(mq.bojd, 200) + q.html, 20, 'align-items:center;justify-content:center')),
      meta: { ben: names, fraga: mq.q }, extraPages: [tp('Skelettet och musklerna', [facit(`${key} · ${m.key} · ${q.key}`), ...T])] };
  }
  const t = tfPart(rng, b.SKELETT_SANT, 4);
  return { html: page(N.part(1, 'Skriv benens namn på raderna 1 till 5.'), N.rowOf(fig(290) + numLines(5, 330, 44), 20, 'align-items:center;justify-content:center'), N.part(2, SF), t.html, N.part(3, 'Vilka organ skyddas av skallen och revbenen? Skriv.'), lines(2)),
    meta: { ben: names, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Skelettet och musklerna', [facit(`${key} · ${t.key} · Skallen skyddar hjärnan. Revbenen skyddar hjärtat och lungorna.`), ...T])] };
};

// G3-216 Hjärtat och pulsen (sv-no-3-058)
MODES.puls = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Eleverna känner pulsen med två fingrar på handleden eller på sidan av halsen, inte med tummen. Läraren tar tid: 15 sekunder. En ruta i stapeln är 5 slag. Räkna slagen gånger 4, så får ni slag per minut. Vilopulsen är olika för olika barn; alla värden i tabellen är elevernas egna.' }, saf('En elev som inte får eller vill anstränga sig mäter pulsen på en kamrat. Den som mår dåligt vilar.')];
  const safe = N.safety('Får du inte hoppa i dag? Mät pulsen på en kompis.');
  const tbl = (rows) => S3.grid({ head: ['när', 'slag på 15 s', axisHtml(10, 5, 35)], rows: rows.map((r) => [N.word(r), box(64), stripHtml(10, 0, 35)]), widths: [165, 115, 371], rowH: 46, headH: 34 });
  if (lv === 1) {
    const q = askPart(rng, turn(b.PULS_FRAGOR), 'q1', 'col', 420);
    return { html: page(N.part(1, 'Räkna pulsslagen i 15 sekunder. Färglägg en ruta för vart femte slag.'), N.sent('Känn med två fingrar på sidan av halsen.', W), tbl(['i vila', 'efter 1 minuts hopp']), safe, N.part(2, 'Färglägg hjärtat rött och lungorna blå. Rita pilar från hjärtat ut i kroppen.'),
      N.rowOf(lungBody(312) + `<div style="display:flex;flex-direction:column;gap:12px">${N.sent('Kryssa.', 200)}${q.html}${N.drawBox(420, 170, 'Rita något du gör som får hjärtat att slå fort.')}</div>`, 18, 'align-items:center')),
      meta: { matning: 2, fraga: q.key }, extraPages: [tp('Hjärtat och pulsen', [facit(q.key + ' · Pilarna går från hjärtat ut mot huvudet, armarna och benen.'), ...T])] };
  }
  const R3 = ['i vila', 'efter 1 minuts hopp', 'efter 2 minuters vila'];
  if (lv === 2) {
    const st = steps(rng, b.BLODETS_VAG, 48);
    return { html: page(N.part(1, 'Räkna pulsslagen i 15 sekunder. Skriv och färglägg. En ruta är 5 slag.'), N.sent('Känn med två fingrar på sidan av halsen.', W), tbl(R3), safe, N.part(2, 'Räkna ut skillnaden.'), K.card(`<div style="flex:1">${N.sent('Hur många fler slag var det efter hoppet än i vila?', 480)}</div>${box(64, 36)}${N.word('slag')}`, W, 52, '', 'display:flex;align-items:center;gap:8px;padding:0 14px;'), N.part(3, 'Hur kommer syret till musklerna? Börja i lungorna. Skriv 1 till 4.'), st.html),
      meta: { matning: 3, steg: 4 }, extraPages: [tp('Hjärtat och pulsen', [facit(st.key), ...T])] };
  }
  const t = tfPart(rng, b.PULS_SANT, 4);
  return { html: page(N.part(1, 'Räkna pulsslagen i 15 sekunder. Skriv och färglägg. En ruta är 5 slag.'), N.sent('Känn med två fingrar på sidan av halsen.', W), tbl(R3), safe, N.part(2, SF), t.html, N.part(3, 'Varför slog hjärtat snabbare när du hoppade? Skriv.'), lines(2)),
    meta: { matning: 3, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Hjärtat och pulsen', [facit(t.key + ' · Musklerna behöver mer syre när de arbetar. Hjärtat pumpar då runt blodet snabbare, och vi andas snabbare.'), ...T])] };
};

// G3-217 Matens väg genom kroppen (sv-no-3-059)
MODES.matensvag = (lv, rng) => {
  const b = B(), T = [{ text: 'Följ matens väg med fingret på bilden. Från munnen till magsäcken tar det bara några sekunder, i magsäcken stannar maten i några timmar, och hela resan tar ungefär ett dygn eller mer. Bilden visar bara matens väg; levern och bukspottkörteln, som också hjälper till, är inte med.' }];
  const O = b.ORGAN;
  if (lv === 1) {
    const ws = unsorted(rng, O, (w) => O.indexOf(w)), t = tfPart(rng, b.MAT_SANT, 3);
    return { html: page(N.part(1, 'Följ matens väg från 1 till 5. Skriv rätt nummer vid varje ord.'), N.rowOf(foodBody(390, O) + wordBoxes(ws, ws.map((w) => O.indexOf(w) + 1), 'd', 260, 56, 12), 30, 'align-items:center;justify-content:center'), N.part(2, SF), t.html),
      meta: { organ: 5, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Matens väg genom kroppen', [facit(O.map((o, i) => `${i + 1} ${o}`).join(', ') + ' · ' + t.key), ...T])] };
  }
  if (lv === 2) {
    const ws = unsorted(rng, O, (w) => O.indexOf(w));
    const m = matchPart(rng, take(rng, b.ORGAN_GOR, 4).map(([l, r]) => ({ l: { text: l }, r: { text: r, long: true } })), { cardW: 190, rightW: 380, cardH: 48, gap: 7 });
    return { html: page(N.part(1, 'Skriv organens namn på raderna 1 till 5.'), words(ws), N.rowOf(foodBody(330, O) + numLines(5, 330, 46, 10), 24, 'align-items:center;justify-content:center'), N.part(2, 'Vad händer där? Dra streck.'), m.html),
      meta: { organ: 5, par: m.key }, extraPages: [tp('Matens väg genom kroppen', [facit(O.map((o, i) => `${i + 1} ${o}`).join(', ') + ' · ' + m.key), ...T])] };
  }
  const st = steps(rng, b.MAT_STEG, 45), t = tfPart(rng, b.MAT_SANT, 3);
  return { html: page(N.part(1, 'Skriv 1 till 6 i den ordning det händer.'), st.html, N.part(2, SF), t.html, N.part(3, 'Vad händer med maten i magsäcken? Skriv.'), lines(2)),
    meta: { steg: 6, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Matens väg genom kroppen', [facit(st.key + ' · ' + t.key + ' · Magsäcken blandar maten med sur magsaft, så att maten löses upp till en gröt.'), ...T])] };
};

/* ================================================================ kraft och rörelse */

// G3-218 Tyngdkraften (sv-no-3-061)
const earthHtml = (s) => { const kid = (a, c) => `<g transform="rotate(${a} 150 150)">` + `<path d="M150 88 L150 62 M150 88 L142 97 M150 88 L158 97 M150 70 L138 78 M150 70 L166 62" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>` + circ(150, 53, 10, SKIN, 2) + circ(173, 58, 7, c, 2) + '</g>';
  return art('n3-jorden', s, s, 300, 300, circ(150, 150, 52, '#4AA3E8', 2.5) + pth('M116 134 Q124 112 144 116 Q152 126 140 136 Q146 150 132 156 Q118 152 116 134 Z', '#7DB65A', 1.5, '#3E7D3A') + pth('M158 146 Q178 134 190 150 Q188 176 168 184 Q156 172 158 146 Z', '#7DB65A', 1.5, '#3E7D3A') + circ(150, 150, 4, INK, 1) + [[0, '#D33A2C'], [90, '#F2C94C'], [180, '#9B6BD8'], [270, '#F28C38']].map(([a, c]) => kid(a, c)).join('')); };
MODES.tyngdkraft = (lv, rng) => {
  const b = B();
  const T = [{ text: 'Använd en golfboll (tung) och en pingisboll (lätt); de är nästan lika stora. Släpp dem samtidigt från samma höjd, ungefär två meter. De landar nästan samtidigt: tyngdkraften ger tunga och lätta saker lika stor fart. Luften bromsar pingisbollen bara lite på en så kort sträcka.' }, saf('Läraren står stadigt och släpper bollarna. Eleverna klättrar inte på stolar eller bänkar och står en bit bort.')];
  const safe = N.safety('Läraren släpper bollarna. Stå en bit bort och titta på golvet.');
  const G = { text: 'golfbollen', f: Y('n3-golf') }, PB = { text: 'pingisbollen', f: Y('n3-pingis') };
  const guess = N.ringRow('Vad landar först? Jag tror:', [G, PB, { text: 'samtidigt' }], { figSize: 50 });
  const tick = K.tick(26, 'data-ns-tick="1"');
  const tbl = S3.grid({ head: ['försök', 'golfbollen först', 'pingisbollen först', 'nästan samtidigt'], rows: ['1', '2', '3'].map((x) => [N.word(x), tick, tick, tick]), widths: [99, 184, 184, 184], rowH: 42, headH: 34 });
  if (lv === 1) {
    const it = take(rng, b.FALLER, 4), cw = Math.floor((W - 27) / 4);
    const drop = `<div style="display:flex;justify-content:space-between;width:${W}px">${it.map((x) => K.card(N.fig(x.f, 70) + art('n3-mark', cw - 8, 16, cw - 8, 16, `<rect x="0" y="2" width="${cw - 8}" height="13" rx="4" fill="#7DB65A"/>`), cw, 188, '', 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 0 4px;')).join('')}</div>`;
    return { html: page(N.part(1, 'Gissa först. Ringa in.'), guess, N.part(2, 'Titta när bollarna faller. Kryssa det du ser.'), tbl, safe, N.part(3, 'Du släpper sakerna. Rita en pil åt det håll de faller.'), drop),
      meta: { saker: it.map((x) => x.text) }, extraPages: [tp('Tyngdkraften', [facit('Bollarna landar nästan samtidigt. Alla pilar går rakt ner mot marken.'), ...T])] };
  }
  if (lv === 2) {
    const q = askPart(rng, b.TYNGD_FRAGA, 'q1', 'col', 350);
    return { html: page(N.part(1, 'Gissa först. Ringa in.'), guess, N.part(2, 'Titta när bollarna faller. Kryssa det du ser.'), tbl, N.field('Golfbollen och pingisbollen landade', W, 44), safe, N.part(3, 'Barnen runt jorden släpper sina bollar. Rita en pil från varje boll.'), N.rowOf(earthHtml(262) + q.html, 22, 'align-items:center')),
      meta: { jorden: 4 }, extraPages: [tp('Tyngdkraften', [facit(q.key + ' · Varje pil går från bollen rakt mot jordens mitt (den svarta pricken). · Golfbollen och pingisbollen landade nästan samtidigt.'), ...T])] };
  }
  const t = tfPart(rng, b.TYNGD_SANT, 5);
  return { html: page(N.part(1, 'Titta när bollarna faller. Kryssa det du ser.'), tbl, safe, N.part(2, SF), t.html, N.part(3, 'Vad gör tyngdkraften? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Tyngdkraften', [facit(t.key + ' · Tyngdkraften drar allt mot jordens mitt, både tunga och lätta saker.'), ...T])] };
};

// G3-219 Rampen (sv-no-3-064)
const rampHtml = (n, w = 150) => art('n3-ramp-' + n, w, Math.round(w * 0.55), 160, 88, `<rect x="0" y="80" width="160" height="5" fill="#C9C2B6"/>` + Array.from({ length: n }, (_, i) => rect(6 + (i % 2) * 3, 66 - i * 14, 44, 14, ['#C0504D', '#3B6FB6', '#E0B44C'][i], 1, 1.6)).join('') +
  (() => { const y0 = 78 - n * 14, L = 100, a = Math.atan2(80 - y0, L) * 180 / Math.PI; return pth(`M30 ${y0} L130 80`, 'none', 5, '#8B5A2B') + `<g transform="translate(36 ${y0}) rotate(${a.toFixed(1)})">` + pth('M0 -7 L4 -15 L18 -15 L23 -7 L26 -7 L26 -4 L0 -4 Z', '#E85D4A', 1.4) + circ(6, -4, 3.6, '#2E2E33', 1) + circ(20, -4, 3.6, '#2E2E33', 1) + '</g>'; })());
const BOK = ['en bok', 'två böcker', 'tre böcker'];
const mid = (l) => l.slice().sort((a, c) => a - c)[1];
MODES.ramp = (lv, rng) => {
  const b = B(), d = turn(b.RAMP);
  const T = [{ text: 'Lägg en bräda på en, två och tre böcker. Bilen startar högst upp och släpps utan knuff. Mät från rampens slut till bilens bakhjul. Tre mätningar ger ett säkrare svar än en, för bilen rullar aldrig exakt lika långt. Bara antalet böcker får ändras. Är rampen mycket brant kan bilen slå i golvet och stanna tidigt.' }];
  const own = (n) => S3.grid({ head: ['rampen', ...(n === 1 ? ['bilen rullade'] : ['mätning 1', 'mätning 2', 'mätning 3'])], rows: BOK.map((x, i) => [n === 1 ? rampHtml(i + 1, 116) + `<div style="width:130px;text-align:left;padding-left:12px">${N.word(x)}</div>` : N.word(x), ...Array.from({ length: n }, () => `<div style="display:flex;align-items:center;gap:6px;justify-content:center">${box(n === 1 ? 90 : 70)}${N.word('cm')}</div>`)]), widths: n === 1 ? [350, 301] : [141, 170, 170, 170], rowH: n === 1 ? 67 : 46, headH: 34 });
  const done = (n) => S3.grid({ head: ['rampen', ...(n === 1 ? ['bilen rullade'] : ['mätning 1', 'mätning 2', 'mätning 3'])], rows: BOK.map((x, i) => [N.word(x), ...(n === 1 ? [mid(d.m[i])] : d.m[i]).map((c) => val(c + ' cm'))]), widths: n === 1 ? [350, 301] : [141, 170, 170, 170], rowH: 40, headH: 34 });
  const namn = d.namn + (/s$/.test(d.namn) ? '' : 's');
  if (lv === 1) {
    const i = rng.int(0, 2), r = S3.letterRow(`Hur långt rullade ${namn} bil med ${BOK[i]}?`, mid(d.m[i]), 'c1', 50, 80, 'cm');
    const q = askPart(rng, { q: `När rullade ${namn} bil ${i % 2 ? 'kortast' : 'längst'}?`, opts: BOK.map((x) => 'med ' + x), right: i % 2 ? 0 : 2 }, 'q1', 'row');
    return { html: page(N.part(1, `Läs ${namn} tabell.`), done(1), r, q.html, N.part(2, 'Gör testet själv. Mät från rampens slut till bilen, en gång för varje ramp.'), own(1), N.part(3, 'Från vilken ramp rullade din bil längst? Ringa in.'), N.ringRow('Längst:', BOK.map((x) => ({ text: x })), { figSize: 0 })),
      meta: { tabell: d.namn, bok: i + 1 }, extraPages: [tp('Rampen', [facit(`${mid(d.m[i])} cm · ${q.key}`), ...T])] };
  }
  if (lv === 2) {
    const t = tfPart(rng, b.RATTVIST, 4, ['ja', 'nej']);
    return { html: page(N.part(1, 'Blir testet rättvist om vi gör så här? Kryssa.'), t.html, N.part(2, 'Gör testet. Mät från rampens slut till bilen, tre gånger för varje ramp.'), own(3), N.part(3, 'Skriv färdigt.'), N.field('Bilen rullade längst med', W, 44), fill('Rita rampen och bilen när den har stannat.')),
      meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Rampen', [facit(t.key), ...T])] };
  }
  const two = turn([[0, 1], [1, 2], [0, 2]]);
  const rs = two.map((i, k) => K.card(`<div style="width:96px">${N.word(BOK[i])}</div>${box(66, 38)}${box(66, 38)}${box(66, 38)}<div style="flex:1;text-align:right">${N.word('Talet i mitten:')}</div><div data-c3-item="c${k + 1}" data-c3-key="${mid(d.m[i])}">${box(74, 38)}</div>${N.word('cm')}`, W, 54, '', 'display:flex;align-items:center;gap:9px;padding:0 14px;')).join('');
  return { html: page(N.part(1, `${namn} tabell: skriv de tre talen i ordning från minst till störst.`), done(3), rs, N.part(2, 'Gör testet. Mät från rampens slut till bilen, tre gånger för varje ramp.'), own(3), N.part(3, 'Vad kom du fram till? Vad måste vara lika varje gång? Skriv.'), lines(3)),
    meta: { tabell: d.namn, rader: two.join('-') }, extraPages: [tp('Rampen', [facit(two.map((i) => `${BOK[i]}: ${d.m[i].slice().sort((a, c) => a - c).join(', ')}, i mitten ${mid(d.m[i])} cm`).join(' · ') + ' · Till exempel: Bilen rullade längre när rampen var högre. Samma bil, samma golv och samma start varje gång.'), ...T])] };
};

/* ================================================================ rymden */

// G3-220 Människan i rymden (sv-no-3-068)
MODES.rymdtid = (lv, rng) => {
  const b = B(), T = [{ text: 'Sjöfarare har hittat vägen med stjärnorna i flera tusen år. Galileo Galilei riktade sin kikare mot himlen 1609. Jurij Gagarin var den första människan i rymden (1961) och 1969 gick Neil Armstrong och Buzz Aldrin på månen. Christer Fuglesang åkte till den internationella rymdstationen 2006 som första svensk. Marcus Wandt åkte dit 2024.' }];
  if (lv === 1) {
    const o = orderPart(rng, b.RYMD.map((x) => ({ f: x.f, text: x.kort })), { cardW: 129, cardH: 280, figSize: 88, cap: 'sent' }), q = askPart(rng, turn(b.RYMD_FRAGOR), 'q1', 'row');
    return { html: page(N.part(1, 'Läs korten. Skriv 1 till 5 i den ordning det hände.'), o.html, N.part(2, 'Kryssa.'), q.html, N.part(3, 'Rita vad du vill se om du åker ut i rymden.'), fill()),
      meta: { kort: 5, fraga: q.key }, extraPages: [tp('Människan i rymden', [facit(b.RYMD.map((x, i) => `${i + 1}: ${i ? 'år ' + x.t : 'för länge sedan'}`).join(' · ') + ' · ' + q.key), ...T])] };
  }
  if (lv === 2) {
    const ev = take(rng, b.RYMD, 4), m = matchPart(rng, ev.map((x) => ({ l: { f: x.f, text: x.text, long: true }, r: { text: x.t } })), { cardW: 390, rightW: 245, cardH: 66, figSize: 52, gap: 7 });
    const t = tfPart(rng, b.RYMD_SANT, 4);
    return { html: page(N.part(1, 'När hände det? Dra streck till rätt tid.'), m.html, N.part(2, SF), t.html, N.part(3, 'Skriv en fråga till en astronaut.'), lines(2)),
      meta: { par: ev.map((x) => x.t), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Människan i rymden', [facit(m.key + ' · ' + t.key), ...T])] };
  }
  const st = steps(rng, b.RYMD.map((x) => x.text), 45), t = tfPart(rng, b.RYMD_SANT, 3);
  return { html: page(N.part(1, 'Skriv 1 till 5 i den ordning det hände.'), st.html, N.part(2, SF), t.html, N.part(3, 'Varför behöver en astronaut rymddräkt utanför rymdstationen? Skriv.'), lines(2), N.part(4, 'Skriv en fråga till en astronaut.'), lines(1)),
    meta: { steg: 5, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Människan i rymden', [facit(st.key + ' · ' + t.key + ' · I rymden finns ingen luft att andas, och det är mycket kallt i skuggan och mycket hett i solen.'), ...T])] };
};

/* ================================================================ programmering och teknik */

// G3-221 Datorns delar (sv-no-3-069)
MODES.datorn = (lv, rng) => {
  const b = B(), C = b.DATOR_COLS;
  const T = [{ text: 'Matar in: något går från dig till datorn. Matar ut: något går från datorn till dig. Lagrar: sparar bilder, texter och program. En pekskärm gör två saker: den tar emot tryck och visar bild. Därför står det «skärm utan pekfunktion» på bladet. Hörlurar med mikrofon matar också in; på bladet är det hörlurar utan mikrofon.'.replace('«', '”').replace('»', '”') }];
  if (lv === 1) {
    const s = sortPart(rng, b.DATOR, C, 6, (x) => x.k, { colW: 92, rowH: 62, figSize: 52 });
    return { html: page(N.part(1, 'Vad gör delen? Kryssa.'), s.html, N.part(2, 'Rita en dator och minst tre delar som hör till.'), fill()), meta: { delar: s.rows.map((r) => r.text) }, extraPages: [tp('Datorns delar', [facit(s.key), ...T])] };
  }
  if (lv === 2) {
    const all = rng.shuffle(b.DATOR.slice()), four = [0, 1, 2].map((k) => all.find((x) => x.k === k));
    const cards = rng.shuffle(four), nm = (x) => x.kort || x.text, ws = unsorted(rng, cards.map(nm), (w) => cards.findIndex((x) => nm(x) === w));
    const s = sortPart(rng, b.DATOR.filter((x) => !four.includes(x)), C, 5, (x) => x.k, { colW: 92, rowH: 57, figSize: 48 });
    return { html: page(N.part(1, 'Skriv delarnas namn.'), words(ws), nameCards(cards), N.part(2, 'Vad gör delen? Kryssa.'), s.html, N.part(3, 'Skriv en sak som du har lagrat på en dator.'), N.field('Jag har lagrat', W, 44)),
      meta: { namn: cards.map(nm), delar: s.rows.map((r) => r.text) }, extraPages: [tp('Datorns delar', [facit(cards.map(nm).join(', ') + ' · ' + s.key), ...T])] };
  }
  const st = steps(rng, b.DATOR_STEG, 48), t = tfPart(rng, b.DATOR_SANT, 4);
  return { html: page(N.part(1, 'Vad händer när du skriver ett A? Skriv 1 till 4 i rätt ordning.'), st.html, N.part(2, SF), t.html, N.part(3, 'Ge ett eget exempel: vad matar du in, och vad matar datorn ut? Skriv.'), lines(3)),
    meta: { steg: 4, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Datorns delar', [facit(st.key + ' · ' + t.key + ' · Till exempel: Jag pratar i mikrofonen, och min röst hörs i högtalaren.'), ...T])] };
};

// G3-222 Saker som styrs av program (sv-no-3-070)
MODES.program = (lv, rng) => {
  const b = B(), C = b.PROGRAM_COLS;
  const T = [{ text: 'Ett program är instruktioner i en bestämd ordning. I tvättmaskinen bestämmer programmet hur mycket vatten som ska in, hur länge trumman snurrar och när luckan får öppnas. Cykeln på bladet är en vanlig cykel; en elcykel har däremot en liten dator. Alla tvättmaskiner gör inte exakt lika, men stegen kommer i samma ordning.' }];
  if (lv === 1) {
    const s = sortPart(rng, b.PROGRAM, C, 6, (x) => x.k, { colW: 130, rowH: 64, figSize: 54, headH: 48, min: 2 });
    return { html: page(N.part(1, 'Styrs saken av ett program? Kryssa.'), s.html, N.part(2, 'Rita en annan sak hemma som styrs av ett program.'), fill()), meta: { saker: s.rows.map((r) => r.text) }, extraPages: [tp('Saker som styrs av program', [facit(s.key), ...T])] };
  }
  if (lv === 2) {
    const s = sortPart(rng, b.PROGRAM.filter((x) => x.text !== 'tvättmaskin'), C, 4, (x) => x.k, { colW: 130, rowH: 60, figSize: 50, headH: 48 }), st = steps(rng, b.TVATT_STEG, 46);
    return { html: page(N.part(1, 'Styrs saken av ett program? Kryssa.'), s.html, N.part(2, 'Tvättmaskinens program: skriv 1 till 5 i rätt ordning.'), st.html, N.part(3, 'Skriv en sak som programmet i en mobil kan göra.'), lines(1)),
      meta: { saker: s.rows.map((r) => r.text), steg: 5 }, extraPages: [tp('Saker som styrs av program', [facit(s.key + ' · ' + st.key), ...T])] };
  }
  const t = tfPart(rng, b.PROGRAM_SANT, 5);
  return { html: page(N.part(1, SF), t.html, N.part(2, 'Skriv fyra steg i diskmaskinens program. Börja när luckan är stängd.'), numLines(4, W, 46), N.part(3, 'Vad skulle hända om stegen kom i fel ordning? Skriv.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Saker som styrs av program', [facit(t.key + ' · Till exempel: 1 Vatten rinner in. 2 Disken spolas med varmt vatten och diskmedel. 3 Disken sköljs med rent vatten. 4 Disken torkar.'), ...T])] };
};

// G3-223 Vi programmerar ett trafikljus (sv-no-3-071)
function shortest(map) { const at = (c) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) if (map[y][x] === c) return [x, y]; }; const [sx, sy] = at('S'), q = [[sx, sy, '']], seen = new Set([sx + ',' + sy]);
  while (q.length) { const [x, y, p] = q.shift(); if (map[y][x] === 'M') return p; for (const [dx, dy, a] of [[1, 0, '→'], [0, 1, '↓'], [0, -1, '↑'], [-1, 0, '←']]) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (map[ny] && map[ny][nx] && map[ny][nx] !== '#' && !seen.has(k)) { seen.add(k); q.push([nx, ny, p + a]); } } } }
const robotHtml = (map, c = 42) => art('n3-bana', 6 * c + 4, 4 * c + 4, 6 * c + 4, 4 * c + 4, map.map((r, y) => [...r].map((ch, x) => { const X = 2 + x * c, Z = 2 + y * c; return rect(X, Z, c, c, '#FFFFFF', 0, 1.6, GREY) +
  (ch === '#' ? pth(`M${X + 5} ${Z + c - 9} L${X + 9} ${Z + c * 0.45} L${X + c * 0.38} ${Z + c * 0.26} L${X + c * 0.66} ${Z + c * 0.32} L${X + c - 6} ${Z + c * 0.58} L${X + c - 5} ${Z + c - 9} Q${X + c / 2} ${Z + c - 4} ${X + 5} ${Z + c - 9} Z`, '#8A8276', 1.6) + pth(`M${X + 9} ${Z + c * 0.45} L${X + c * 0.44} ${Z + c * 0.52} L${X + c * 0.66} ${Z + c * 0.32} M${X + c * 0.44} ${Z + c * 0.52} L${X + c * 0.5} ${Z + c - 7}`, 'none', 1.3, INK) : ch === 'S' ? rect(X + 10, Z + 15, c - 20, c - 23, '#4AA3E8', 4, 1.6) + circ(X + c / 2 - 5, Z + 22, 2.4, '#FFFFFF', 0.8) + circ(X + c / 2 + 5, Z + 22, 2.4, '#FFFFFF', 0.8) + `<line x1="${X + c / 2}" y1="${Z + 15}" x2="${X + c / 2}" y2="${Z + 7}" stroke="${INK}" stroke-width="2"/>` + circ(X + c / 2, Z + 6, 2.4, '#D33A2C', 0.8)
    : ch === 'M' ? `<line x1="${X + 14}" y1="${Z + 7}" x2="${X + 14}" y2="${Z + c - 6}" stroke="${INK}" stroke-width="2.4"/>` + pth(`M${X + 14} ${Z + 8} L${X + c - 7} ${Z + 15} L${X + 14} ${Z + 23} Z`, '#D33A2C', 1.4) : ''); }).join('')).join(''));
MODES.trafikljus = (lv, rng) => {
  const b = B();
  const T = [{ text: 'I Sverige lyser trafikljuset i ordningen rött, rött och gult, grönt, gult, rött igen. Låt tre elever vara lampor och en fjärde läsa programmet. Lamporna tänds och släcks genom att eleverna sträcker upp och tar ner händerna. Ordet upprepa betyder att programmet börjar om. Ett fel i ett program kallas för en bugg.' }];
  if (lv === 1) {
    const o = orderPart(rng, b.LJUS, { cardW: 158, cardH: 184, figSize: 124, cap: 'none' });
    const m = matchPart(rng, b.LJUS.map((x, i) => ({ l: { text: x.text }, r: { text: b.LJUS_BETYDER[i] } })), { cardW: 230, rightW: 330, cardH: 46, gap: 7 });
    return { html: page(N.part(1, 'I vilken ordning lyser trafikljuset? Börja med bara rött. Skriv 1 till 4.'), o.html, N.part(2, 'Vad betyder ljuset för den som kör bil eller cyklar? Dra streck.'), m.html, fill('Rita vad du gör när det är grönt och du ska gå över gatan.')),
      meta: { ordning: 4 }, extraPages: [tp('Vi programmerar ett trafikljus', [facit(o.key + ', sedan rött igen · ' + m.key + ' · Titta åt båda hållen även när det är grönt.'), ...T])] };
  }
  if (lv === 2) {
    const st = steps(rng, b.LJUS_STEG, 46), map = turn(b.ROBOT), p = shortest(map), nb = 10;
    const slots = `<div style="display:flex;flex-wrap:wrap;gap:8px;width:290px">${Array.from({ length: nb }, () => box(50, 44)).join('')}</div>`;
    return { html: page(N.part(1, 'Trafikljusets program: skriv 1 till 5 i rätt ordning.'), st.html, N.part(2, 'Styr roboten till flaggan. Rita en pil i en ruta för varje steg.'), N.rowOf(robotHtml(map, 54) + slots, 28, 'align-items:center;justify-content:center'), N.sent('Roboten kan inte gå genom stenarna. Du behöver kanske inte alla rutor.', W)),
      meta: { steg: 5, bana: map.join('/') }, extraPages: [tp('Vi programmerar ett trafikljus', [facit(st.key + ` · Robotens väg, till exempel: ${[...p].join(' ')} (${p.length} steg). Andra vägar som slutar på flaggan är också rätt.`), ...T])] };
  }
  const bug = turn(b.BUGGAR), prog = b.LJUS_RATT.map((x, i) => (i + 1 === bug.steg ? bug.fel : x));
  const q = askPart(rng, { q: `Vilket steg är fel i ${bug.namn}s program?`, opts: ['steg 2', 'steg 3', 'steg 4', 'steg 5'], right: bug.steg - 2 }, 'q1', 'row');
  return { html: page(N.part(1, `${bug.namn}s program för ett trafikljus har en bugg. Läs steg 1 till 5.`), K.card(prog.map((x, i) => `<div style="display:flex;align-items:center;gap:10px">${K.num(i + 1)}${N.sent(x, W - 90)}</div>`).join(''), W, 'auto', '', 'display:flex;flex-direction:column;gap:7px;padding:10px 14px;'), q.html, N.part(2, 'Skriv steget så att det blir rätt.'), lines(1), N.part(3, 'Skriv ett program för gångtrafikanternas trafikljus: röd gubbe och grön gubbe. Använd orden vänta och upprepa.'), numLines(5, W, 44)),
    meta: { bugg: bug.namn }, extraPages: [tp('Vi programmerar ett trafikljus', [facit(`${q.key}: ${b.LJUS_RATT[bug.steg - 1]} · Till exempel: 1 Tänd röd gubbe. 2 Vänta 30 sekunder. 3 Släck röd gubbe och tänd grön gubbe. 4 Vänta 20 sekunder. 5 Släck grön gubbe och upprepa från steg 1.`), ...T])] };
};

// G3-724 Säker med el och på nätet (sv-no-3-072)
MODES.elsakert = (lv, rng) => {
  const b = B(), EL = ['säkert', 'farligt'], NT = ['säkert', 'inte säkert'];
  const T = [{ text: 'El och vatten hör inte ihop. En trasig sladd får inte användas; en vuxen drar ur kontakten och byter den. Luftledningen över ett tåg har ungefär 15 000 volt, och strömmen kan hoppa till den som kommer nära. Den som ser en nerfallen ledning håller sig långt borta och ringer 112. På nätet: ett lösenord är hemligt, och en vuxen hjälper till när något känns konstigt.' }, saf('Prata om farorna utan att visa dem. Ingen elev provar något med el.')];
  if (lv === 1) {
    const e = tfFig(rng, b.EL.filter((x) => x[2]), 5, EL, { id: 'e', rowH: 62 }), n = tfPart(rng, b.NAT, 3, NT, { id: 'n' });
    return { html: page(N.part(1, 'El: är det säkert eller farligt? Kryssa.'), e.html, N.part(2, 'På nätet: är det säkert eller inte säkert? Kryssa.'), n.html, fill('Rita hur man gör rätt med el hemma.')),
      meta: { el: e.rows.map((r) => r[0]), nat: n.rows.map((r) => r[0]) }, extraPages: [tp('Säker med el och på nätet', [facit(e.key + ' · ' + n.key), ...T])] };
  }
  if (lv === 2) {
    const m = matchPart(rng, take(rng, b.EL_REGLER, 4).map(([l, r]) => ({ l: { text: l }, r: { text: r, long: true } })), { cardW: 276, rightW: 340, cardH: 54, gap: 7 }), n = tfPart(rng, b.NAT, 4, NT, { id: 'n' });
    return { html: page(N.part(1, 'Vilken regel passar? Dra streck.'), m.html, N.part(2, 'På nätet: är det säkert eller inte säkert? Kryssa.'), n.html, N.part(3, 'Skriv två regler: en för el och en för nätet.'), N.field('El:', W, 44), N.field('Nätet:', W, 44)),
      meta: { regler: m.key, nat: n.rows.map((r) => r[0]) }, extraPages: [tp('Säker med el och på nätet', [facit(m.key + ' · ' + n.key), ...T])] };
  }
  const e = tfPart(rng, b.EL.filter((x) => !/badkar|torkar/.test(x[0])).map((x) => [x[0], x[1]]), 3, EL, { id: 'e' }), n = tfPart(rng, b.NAT.filter((x) => !/lösenord/.test(x[0])), 3, NT, { id: 'n' });
  return { html: page(N.part(1, 'El: är det säkert eller farligt? Kryssa.'), e.html, N.part(2, 'På nätet: är det säkert eller inte säkert? Kryssa.'), n.html, N.part(3, 'Varför ska el och vatten aldrig blandas? Skriv.'), lines(2), N.part(4, 'En kompis vill veta ditt lösenord. Vad säger du, och varför?'), lines(2)),
    meta: { el: e.rows.map((r) => r[0]), nat: n.rows.map((r) => r[0]) }, extraPages: [tp('Säker med el och på nätet', [facit(e.key + ' · ' + n.key + ' · Vattnet kan leda strömmen till kroppen, och då får man en farlig stöt. · Till exempel: Nej, lösenordet är hemligt, annars kan någon annan logga in som jag.'), ...T])] };
};

/* ================================================================ vid sjön och havet */

// G3-224 Livet i sjön (sv-no-3-074)
const lakeHtml = (h) => { const pin = (x, y, n, s, tw) => circ(x, y, 14, '#146B5E'.replace('#146B5E', '#2F6B3A'), 2, '#FFFFFF') + txt(x, y + 6, String(n), 18, 'middle', '#FFFFFF') + `<rect x="${x + 18}" y="${y - 13}" width="${tw}" height="26" rx="8" fill="#FFFFFF"/>` + txt(x + 18 + tw / 2, y + 5, s, 15);
  return art('n3-sjo', W, h, W, 200, `<rect x="0" y="0" width="${W}" height="60" fill="#E3F0FA"/><path d="M96 60 L${W} 60 L${W} 200 L250 200 Q170 150 96 60 Z" fill="#9CC3E6"/><path d="M0 42 Q60 44 100 62 Q170 146 250 176 Q430 192 ${W} 172 L${W} 200 L0 200 Z" fill="#B9A27A"/><path d="M0 42 Q60 44 100 62 L96 66 Q56 50 0 50 Z" fill="#7DB65A"/>` +
    [24, 52, 80].map((x, i) => `<path d="M${x} ${46 + i * 3} L${x - 6} ${30 + i * 3} M${x} ${46 + i * 3} L${x} ${26 + i * 3} M${x} ${46 + i * 3} L${x + 6} ${31 + i * 3}" stroke="#4E8A33" stroke-width="3" stroke-linecap="round"/>`).join('') + '<ellipse cx="112" cy="62" rx="15" ry="10" fill="#8A8276"/>' + `<path d="M100 60 Q130 57 160 60 T220 60 T280 60 T340 60 T400 60 T460 60 T520 60 T580 60 T${W - 2} 60" fill="none" stroke="#3B6FB6" stroke-width="2.4"/>` + [[300, 184], [360, 186], [560, 182], [620, 180]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="7" fill="#8A8276"/>`).join('') +
    pin(148, 30, 1, 'växer vid stranden', 150) + pin(378, 60, 2, 'på vattenytan', 110) + pin(300, 116, 3, 'simmar i vattnet', 130) + pin(434, 176, 4, 'på botten', 82)); };
MODES.sjon = (lv, rng) => {
  const b = B(), C = b.SJO_COLS;
  const T = [{ text: 'Pilen i en näringskedja går till den som äter. Växtplankton är mycket små alger som växer med hjälp av solljus. Vattenloppan äter växtplankton, abborren äter vattenloppor (mest när den är liten) och gäddan äter abborrar. Försvinner gäddorna blir abborrarna först fler, och då blir vattenlopporna färre. Djur som kan finnas på flera ställen, som grodan, är inte med i sorteringen.' }];
  const chain = (lab) => orderPart(rng, b.SJO_KEDJA, { cardW: 160, cardH: 164, figSize: 72, id: 'n' });
  if (lv === 1) {
    const it = pick(rng, b.SJO, 6, (x) => x.k, [0, 1, 2, 3], 1), o = chain();
    return { html: page(N.part(1, 'Var i sjön? Skriv rätt nummer vid varje bild.'), lakeHtml(190), numCards(it, it.map((x) => x.k + 1), 'p', 2, 50, 62), N.part(2, 'Vem äter vem? Börja med växtplankton. Skriv 1 till 4.'), o.html),
      meta: { arter: it.map((x) => x.text) }, extraPages: [tp('Livet i sjön', [facit(it.map((x) => `${x.text} ${x.k + 1}`).join(', ') + ' · ' + o.key), ...T])] };
  }
  if (lv === 2) {
    const s = sortPart(rng, b.SJO, C, 5, (x) => x.k, { colW: 94, rowH: 58, figSize: 50, headH: 46 }), names = rng.shuffle(b.SJO_KEDJA.slice()), q = askPart(rng, b.SJO_FRAGOR[1], 'q1', 'row');
    const cw = 286, arrow = art('n3-pil', 22, 24, 22, 24, pth('M2 12 L18 12 M12 5 L19 12 L12 19', 'none', 3, '#2F6B3A'));
    const wbox = (i) => K.card(`<div style="display:flex;align-items:center;gap:8px">${K.num(i)}${K.writeRow(cw - 60, 42)}</div>`, cw, 56, '', 'display:flex;align-items:center;justify-content:center;');
    const chainW = `<div style="display:flex;flex-direction:column;gap:7px;width:${W}px">${[[1, 2], [3, 4]].map(([a, c]) => `<div style="display:flex;align-items:center;gap:14px">${wbox(a)}${arrow}${wbox(c)}${c < 4 ? arrow : ''}</div>`).join('')}</div>`;
    return { html: page(N.part(1, 'Var i sjön finns den? Kryssa.'), s.html, N.part(2, 'Skriv näringskedjan. Pilen går till den som äter. Börja med växtplankton.'), words(unsorted(rng, names.map((x) => x.text), (w) => b.SJO_KEDJA.findIndex((x) => x.text === w))), chainW, N.part(3, 'Kryssa.'), q.html),
      meta: { arter: s.rows.map((r) => r.text) }, extraPages: [tp('Livet i sjön', [facit(s.key + ' · ' + b.SJO_KEDJA.map((x) => x.text).join(' → ') + ' · ' + q.key), ...T])] };
  }
  const o = chain(), t = tfPart(rng, b.SJO_SANT, 4), q = askPart(rng, b.SJO_FRAGOR[0], 'q1', 'row');
  return { html: page(N.part(1, 'Vem äter vem? Börja med växtplankton. Skriv 1 till 4.'), o.html, N.part(2, SF), t.html, N.part(3, 'Kryssa.'), q.html, N.part(4, 'Vad händer sedan med vattenlopporna? Skriv varför.'), lines(2)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Livet i sjön', [facit(o.key + ' · ' + t.key + ' · ' + q.key + ' · Vattenlopporna blir färre, för fler abborrar äter dem.'), ...T])] };
};

// G3-225 Livet vid havet (sv-no-3-074)
MODES.havet = (lv, rng) => {
  const b = B(), C = b.HAV_COLS;
  const T = [{ text: 'Alger liknar växter men har inga riktiga rötter: de sitter fast på stenar och tar upp näring direkt ur vattnet. Havstulpanen ser ut som en sten men är ett kräftdjur. Alla arterna på bladet finns vid västkusten. Blåstång, blåmusslor och en art av havstulpan finns också i en stor del av Östersjön.' }];
  if (lv === 1) {
    const s = sortPart(rng, b.HAV, C, 7, (x) => x.k, { colW: 110, rowH: 58, figSize: 50, min: 2 });
    return { html: page(N.part(1, 'Är det ett djur eller en alg? Kryssa.'), s.html, N.part(2, 'Rita en strand vid havet med två djur och en alg.'), fill()), meta: { arter: s.rows.map((r) => r.text) }, extraPages: [tp('Livet vid havet', [facit(s.key), ...T])] };
  }
  if (lv === 2) {
    const o = orderPart(rng, b.HAV_KEDJA, { cardW: 160, cardH: 158, figSize: 66 }), inC = b.HAV_KEDJA.map((x) => x.text);
    const pool = b.HAV.filter((x) => !inC.includes(x.text)), four = [...take(rng, pool.filter((x) => x.k === 0), 2), ...take(rng, pool.filter((x) => x.k === 1), 1)];
    const cards = rng.shuffle(four), ws = unsorted(rng, cards.map((x) => x.text), (w) => cards.findIndex((x) => x.text === w)), s = sortPart(rng, b.HAV.filter((x) => !four.includes(x) && !inC.includes(x.text)), C, 3, (x) => x.k, { colW: 110, rowH: 56, figSize: 48 });
    return { html: page(N.part(1, 'Skriv namnen.'), words(ws), nameCards(cards), N.part(2, 'Är det ett djur eller en alg? Kryssa.'), s.html, N.part(3, 'Vem äter vem? Börja med växtplankton. Skriv 1 till 4.'), o.html),
      meta: { namn: cards.map((x) => x.text), arter: s.rows.map((r) => r.text) }, extraPages: [tp('Livet vid havet', [facit(cards.map((x) => x.text).join(', ') + ' · ' + s.key + ' · ' + o.key), ...T])] };
  }
  const t = tfPart(rng, b.HAV_SANT, 5), o = orderPart(rng, b.HAV_KEDJA, { cardW: 160, cardH: 164, figSize: 72 });
  return { html: page(N.part(1, 'Vem äter vem? Börja med växtplankton. Skriv 1 till 4.'), o.html, N.part(2, SF), t.html, N.part(3, 'Varför är blåstången viktig för många djur i havet? Skriv.'), lines(3)),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Livet vid havet', [facit(o.key + ' · ' + t.key + ' · Djuren kan gömma sig i tången, hitta mat där och lägga sina ägg där.'), ...T])] };
};

// G3-226 Håvning vid stranden (sv-no-3-077)
MODES.havning = (lv, rng) => {
  const b = B(), C = b.HAVNING_COLS;
  const safe = N.safety('Var med en vuxen och stå där det är grunt. Ta inte i ryggsimmaren, den kan sticka.');
  const T = [{ text: 'Ta med håvar, vita hinkar eller lådor, luppar och bildnyckeln. Häll lite sjövatten i lådan först. Trollsländelarven och nattsländelarven är insekter fast de ännu inte har vingar. Vattenloppan är ett kräftdjur, igeln en mask, snäckan ett blötdjur och grodynglet ska bli en groda. Hittar ni inget djur alls kan ni prova bland växterna. Släpp tillbaka djuren där ni tog dem. Alla grodor och paddor är fridlysta: leta inte särskilt efter grodyngel, och släpp genast tillbaka dem som hamnar i håven.' }, saf('Minst en vuxen per grupp är vid vattnet hela tiden. Håva där det är grunt, använd flytväst där det behövs och tvätta händerna efteråt. Ta inte i ryggsimmaren med fingrarna, den kan sticka.')];
  const count = (h, f) => N.checkList(rng.shuffle(b.HAVNING.slice()), { cols: 2, cardH: h, figSize: f, gap: 7, extra: () => '' });
  if (lv === 1) return { html: page(N.part(1, 'Bildnyckel: pricka av varje djur du hittar.'), count(80, 64), N.part(2, 'Rita det bästa fyndet.'), fill(), N.field('Fyndet heter', W, 44), safe), meta: { djur: 8 }, extraPages: [tp('Håvning vid stranden', [{ label: 'Facit', text: 'Eleverna prickar av det de hittar. Inget svar är fel.' }, ...T])] };
  const cnt = (h) => { const it = rng.shuffle(b.HAVNING.slice()), cw = Math.floor((W - 8) / 2); return `<div style="display:flex;flex-wrap:wrap;gap:7px 8px;width:${W}px">${it.map((x) => K.card(`${N.fig(x.f, h - 12)}<div style="flex:1">${N.word(x.text)}</div>${box(48, 36)}`, cw, h, '', 'display:flex;align-items:center;gap:9px;padding:0 10px;')).join('')}</div>`; };
  if (lv === 2) {
    const s = sortPart(rng, b.HAVNING, C, 4, (x) => x.k, { colW: 110, rowH: 56, figSize: 48 });
    return { html: page(N.part(1, 'Räkna djuren ni hittar. Skriv hur många.'), cnt(61), N.part(2, 'Är det en insekt? Larver av insekter räknas också. Kryssa.'), s.html, N.field('Vi hittade flest', W, 44), safe),
      meta: { djur: s.rows.map((r) => r.text) }, extraPages: [tp('Håvning vid stranden', [facit(s.key), ...T])] };
  }
  const t = tfPart(rng, b.HAVNING_REGLER, 4, ['ja', 'nej']);
  return { html: page(N.part(1, 'Räkna djuren ni hittar. Skriv hur många.'), cnt(60), N.part(2, 'Är det rätt att göra så här när vi håvar? Kryssa.'), t.html, N.part(3, 'Beskriv det bästa fyndet: ben, färg och hur det rörde sig.'), lines(2), safe),
    meta: { meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Håvning vid stranden', [facit(t.key), ...T])] };
};

/* ================================================================ energi och miljö */

// G3-227 Matsvinn (sv-so-3-078)
MODES.matsvinn = (lv, rng) => {
  const b = B(), d = turn(b.SVINN), D = b.DAGAR, mx = d.kg.indexOf(Math.max(...d.kg)), mn = d.kg.indexOf(Math.min(...d.kg));
  const T = [{ text: 'Ställ en hink på en våg i matsalen och väg det som skrapas av tallrikarna varje dag i en vecka. Dra bort hinkens vikt. Prata om siffrorna utan att peka ut någon: den som är mätt är mätt. En ruta i stapeln är 2 kilo. Färglägg en halv ruta för 1 kilo och avrunda till hela kilo. Slänger skolan mer kan ni bestämma att en ruta är 5 eller 10 kilo.' }];
  const chart = S3.grid({ head: ['dag', axisHtml(10, 2, 44)], rows: D.map((x, i) => [N.word(x), stripHtml(10, d.kg[i] / 2, 44, 24)]), widths: [155, 496], rowH: 36, headH: 32 });
  const own = (cw) => S3.grid({ head: ['dag', 'kg', axisHtml(10, 2, cw)], rows: D.map((x) => [N.word(x), box(60, 30), stripHtml(10, 0, cw, 24)]), widths: [135, 90, 426], rowH: 40, headH: 32 });
  const ask = (big) => askPart(rng, { q: `Vilken dag slängde ${d.skola} ${big ? 'mest' : 'minst'} mat?`, opts: rng.shuffle(D.filter((x, i) => i !== mx && i !== mn)).slice(0, 2).concat(D[mx], D[mn]), right: big ? 2 : 3 }, 'q1', 'row');
  const kgRow = (i, id) => S3.letterRow(`Hur många kilo mat slängde de på ${D[i]}en?`, d.kg[i], id, 46, 60, 'kg');
  const a = rng.pick([0, 1, 2, 3, 4].filter((i) => i !== mx)), tot = d.kg.reduce((x, y) => x + y, 0);
  if (lv === 1) {
    const q = ask(true);
    return { html: page(N.part(1, `Läs diagrammet: så mycket mat slängde ${d.skola} (kilo).`), chart, q.html, kgRow(a, 'c1'), N.part(2, 'Väg maten som ni slänger varje dag. En ruta är 2 kilo. Färglägg.'), S3.grid({ head: ['dag', axisHtml(10, 2, 44)], rows: D.map((x) => [N.word(x), stripHtml(10, 0, 44, 24)]), widths: [155, 496], rowH: 40, headH: 32 })),
      meta: { skola: d.skola, dag: a }, extraPages: [tp('Matsvinn', [facit(`${q.key} · ${D[a]}: ${d.kg[a]} kg`), ...T])] };
  }
  if (lv === 2) {
    const q = ask(false), diff = d.kg[mx] - d.kg[a];
    return { html: page(N.part(1, `Läs diagrammet: så mycket mat slängde ${d.skola} (kilo).`), chart, q.html, S3.letterRow(`Hur mycket mer slängde de på ${D[mx]}en än på ${D[a]}en?`, diff, 'c1', 46, 60, 'kg'), N.part(2, 'Väg maten som ni slänger. Skriv vikten och färglägg. En ruta är 2 kilo.'), own(39)),
      meta: { skola: d.skola, dag: a }, extraPages: [tp('Matsvinn', [facit(`${q.key} · ${diff} kg mer`), ...T])] };
  }
  const t = tfPart(rng, b.SVINN_SANT, 3);
  const row5 = (cells, h) => S3.grid({ head: ['dag', ...D], rows: [cells], widths: [71, 116, 116, 116, 116, 116], rowH: h, headH: 32 });
  return { html: page(N.part(1, `${d.skola} vägde maten som slängdes i en vecka.`), row5([N.word('kg'), ...d.kg.map((x) => val(String(x)))], 40), S3.letterRow('Hur många kilo blev det på hela veckan?', tot, 'c1', 46, 60, 'kg'), N.part(2, 'Väg maten som ni slänger och skriv in vikten.'), row5([N.word('kg'), ...D.map(() => box(70, 34))], 48), N.part(3, SF), t.html, N.part(4, 'Hur kan ni slänga mindre mat? Skriv två förslag.'), numLines(2, W, 44)),
    meta: { skola: d.skola, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Matsvinn', [facit(`${d.kg.join(' + ')} = ${tot} kg · ${t.key} · Till exempel: Ta lite mat först och hämta mer sedan. Rösta fram maträtter som många äter upp.`), ...T])] };
};

// G3-228 Miljöplan för klassen (sv-so-3-080)
MODES.miljoplan = (lv, rng) => {
  const b = B(), JN = ['ja', 'nej'];
  const T = [{ text: 'Klassen röstar fram tre förslag som ni själva kan göra. Skriv vad ni gör, vem som ansvarar och hur ofta. Pricka av varje skoldag i två veckor och prata sedan om vad som fungerade. Förslag som är för stora för klassen är ändå bra att tänka på: dem kan ni skriva om till kommunen eller en tidning.' }];
  const days = ['må', 'ti', 'on', 'to', 'fr'];
  const ticks = (n) => S3.grid({ head: ['', ...days, ...days], rows: Array.from({ length: n }, (_, i) => [N.word('sak ' + (i + 1)), ...Array.from({ length: 10 }, () => K.tick(26, 'data-ns-tick="1"'))]), widths: [91, ...Array(10).fill(56)], rowH: 37, headH: 30 });
  const planTable = (n, h) => S3.grid({ head: ['', 'Vad gör vi?', 'Vem ansvarar?', 'Hur ofta?'], rows: Array.from({ length: n }, (_, i) => [N.word(String(i + 1)), K.writeRow(280, 42), K.writeRow(160, 42), K.writeRow(130, 42)]), widths: [35, 296, 176, 144], rowH: h, headH: 34 });
  if (lv === 1) {
    const t = tfPart(rng, b.PLAN, 5, JN);
    return { html: page(N.part(1, 'Kan klassen göra det här själv? Kryssa.'), t.html, N.part(2, 'Vad vill er klass göra för miljön? Rita.'), fill(), N.part(3, 'Pricka av varje dag ni gör det, i två veckor.'), ticks(1)),
      meta: { forslag: t.rows.map((r) => r[0]) }, extraPages: [tp('Miljöplan för klassen', [facit(t.key), ...T])] };
  }
  if (lv === 2) {
    const t = tfPart(rng, b.PLAN, 4, JN);
    return { html: page(N.part(1, 'Kan klassen göra det här själv? Kryssa.'), t.html, N.part(2, 'Skriv er plan.'), planTable(3, 56), N.part(3, 'Pricka av varje dag ni gör det, i två veckor.'), ticks(3)),
      meta: { forslag: t.rows.map((r) => r[0]) }, extraPages: [tp('Miljöplan för klassen', [facit(t.key), ...T])] };
  }
  const q = askPart(rng, turn(b.PLAN_FRAGOR), 'q1', 'col');
  return { html: page(N.part(1, 'Vad är en bra plan? Kryssa.'), q.html, N.part(2, 'Skriv er plan.'), planTable(3, 50), N.part(3, 'Pricka av varje dag ni gör det, i två veckor.'), ticks(3), N.part(4, 'Efter två veckor: vad fungerade bra, och vad vill ni ändra? Skriv varför.'), lines(2)),
    meta: { fraga: q.key }, extraPages: [tp('Miljöplan för klassen', [facit(q.key + ' En bra plan säger vad ni gör, vem som gör det och hur ofta.'), ...T])] };
};

// G3-725 Energi i skolan (sv-so-3-077)
MODES.energi = (lv, rng) => {
  const b = B(), C = b.KALL_COLS;
  const T = [{ text: 'Förnybar energi tar inte slut när vi använder den: sol, vind och vatten. Kol, olja och naturgas har bildats under miljoner år och tar slut. Kärnkraft är inte förnybar eftersom uranet tar slut, men den släpper ut lite koldioxid; prata gärna om det. Sveriges el kommer mest från vattenkraft, kärnkraft och vindkraft, och lite från solen.' }];
  if (lv === 1) {
    const pl = take(rng, b.PLATSER, 8), s = sortPart(rng, b.KALLOR, C, 4, (x) => x.k, { colW: 120, rowH: 62, figSize: 52 });
    return { html: page(N.part(1, 'Energijakt: kryssa där en lampa eller en skärm är på fast ingen är där.'), `<div style="display:flex;flex-wrap:wrap;gap:7px 9px;width:${W}px">${pl.map((x) => K.card(`${K.tick(26, 'data-ns-tick="1"')}${N.word(x)}`, (W - 9) / 2, 44, '', 'display:flex;align-items:center;gap:12px;padding:0 14px;')).join('')}</div>`, N.part(2, 'Tar det slut när vi använder det? Förnybar energi tar inte slut. Kryssa.'), s.html, fill('Rita hur du sparar el eller varmvatten hemma.')),
      meta: { platser: pl, kallor: s.rows.map((r) => r.text) }, extraPages: [tp('Energi i skolan', [facit(s.key + ' · Energijakten har inga fel svar.'), ...T])] };
  }
  if (lv === 2) {
    const m = matchPart(rng, b.KRAFT.map(([l, r]) => ({ l: { text: l }, r: { text: r, long: true } })), { cardW: 210, rightW: 370, cardH: 50, gap: 7 }), t = tfPart(rng, b.SPAR, 5, ['sparar', 'slösar']);
    return { html: page(N.part(1, 'Hur blir det el? Dra streck.'), m.html, N.part(2, 'Sparar eller slösar vi energi? Kryssa.'), t.html, N.part(3, 'Skriv två saker i klassrummet som behöver el.'), numLines(2, W, 42)),
      meta: { par: 4, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Energi i skolan', [facit(m.key + ' · ' + t.key), ...T])] };
  }
  const s = sortPart(rng, b.KALLOR, C, 3, (x) => x.k, { colW: 120, rowH: 58, figSize: 48 }), t = tfPart(rng, b.EL_SANT, 4);
  return { html: page(N.part(1, 'Är energin förnybar? Kryssa.'), s.html, N.part(2, SF), t.html, N.part(3, 'Skriv ett sparråd till klassen. Förklara varför det sparar energi.'), lines(3)),
    meta: { kallor: s.rows.map((r) => r.text), meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Energi i skolan', [facit(s.key + ' · ' + t.key + ' · Till exempel: Släck när ni går på rast, för då lyser lampan inte i onödan.'), ...T])] };
};

/* ================================================================ balans och friktion */

// G3-422 Balans och tyngdpunkt (sv-no-3-062)
function gung(L, R, w = 312) { const h = 118, cx = 160, by = 80, st = 34; let g = pth(`M${cx - 15} ${by + 30} L${cx + 15} ${by + 30} L${cx} ${by + 4} Z`, '#8A8276', 1.6) + rect(12, by - 4, 296, 8, '#E7D3B0', 0, 1.6);
  for (let i = 1; i <= 4; i++) for (const s of [-1, 1]) g += `<line x1="${cx + s * i * st}" y1="${by + 4}" x2="${cx + s * i * st}" y2="${by + 9}" stroke="${INK}" stroke-width="1.6"/>` + txt(cx + s * i * st, by + 23, String(i), 14);
  const stack = (at, n, c) => { let s = ''; for (let k = 0; k < n; k++) s += rect(cx + at * st - 12, by - 4 - (k + 1) * 20, 24, 20, c, 1, 1.6); return s; };
  if (L) g += stack(-L[1], L[0], '#4AA3E8'); if (R) g += stack(R[1], R[0], '#F28C38');
  return art(`n3-gung-${L ? L.join('') : '0'}-${R ? R.join('') : '0'}`, w, Math.round(w * h / 320), 320, h, g); }
const linjal = (w) => art('n3-linjal', w, Math.round(w / 12), 600, 50, rect(2, 4, 596, 40, '#F2C94C', 3, 3) + Array.from({ length: 29 }, (_, i) => `<line x1="${20 + i * 20}" y1="4" x2="${20 + i * 20}" y2="${i % 5 === 4 ? 26 : 17}" stroke="${INK}" stroke-width="2.4"/>`).join(''));
MODES.balans = (lv, rng) => {
  const b = B(), O = ['vänster', 'höger', 'ingen'];
  const T = [{ text: 'Bygg en gungbräda av en linjal och en penna under mitten. Använd lika stora klossar. Klossarnas antal gånger platsens nummer ska vara lika på båda sidor: 2 klossar på plats 2 väger jämnt med 1 kloss på plats 4. Tyngdpunkten är den punkt där saken väger jämnt. Lindansaren håller ut armarna (eller en lång stång): då tippar kroppen långsammare och det går lättare att hålla tyngdpunkten över linan.' }];
  const sideOf = ([a, x, c, y]) => (a * x > c * y ? 0 : a * x < c * y ? 1 : 2);
  const seesaws = (pool, n, w) => { const it = pick(rng, pool, n, sideOf, [0, 1, 2], 1); return { it, key: it.map((x, i) => `${i + 1} ${O[sideOf(x)]}`).join(', '),
    html: `<div style="display:flex;flex-wrap:wrap;gap:9px;width:${W}px">${it.map((x, i) => K.card(`${gung([x[0], x[1]], [x[2], x[3]], w)}<div data-c3-item="g${i + 1}" data-c3-key="${O[sideOf(x)]}" style="display:flex;gap:12px">${O.map((o, j) => K.opt(o, j === sideOf(x), '', 24)).join('')}</div>`, (W - 9) / 2, Math.round(w * 118 / 320) + 46, `data-n3-gung="${x.join('-')}"`, 'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:4px 6px 8px;')).join('')}</div>` }; };
  const note = N.sent('Alla klossar väger lika mycket. ”Ingen” betyder att brädan väger jämnt.', W);
  const place = (x, id) => K.card(`${gung([x[0], x[1]], null, 290)}<div style="flex:1;display:flex;flex-direction:column;gap:8px">${N.sent(`Du har ${['', 'en kloss', 'två klossar i en stapel', 'tre klossar i en stapel'][x[2]]}. På vilken plats till höger ska ${x[2] === 1 ? 'den' : 'de'} stå?`, 330)}<div data-c3-item="${id}" data-c3-key="${x[0] * x[1] / x[2]}" style="display:flex;align-items:center;gap:8px">${N.word('plats')}${S.numBox(40)}</div></div>`, W, 113, '', 'display:flex;align-items:center;gap:14px;padding:0 10px;');
  if (lv === 1) {
    const g = seesaws(b.GUNG1, 4, 276);
    return { html: page(N.part(1, 'Någon håller brädan rak. Vilken sida går ner när hen släpper? Kryssa.'), note, g.html, N.part(2, 'Balansera en linjal på ett finger. Rita fingret där linjalen låg still.'), N.sent('Punkten där linjalen väger jämnt heter tyngdpunkten.', W), K.card(linjal(560), W, 116, 'data-ns-draw="1"', 'display:flex;justify-content:center;align-items:flex-start;padding-top:20px;'), fill('Balansera något annat på fingret. Rita.')),
      meta: { gung: g.it.map((x) => x.join('-')) }, extraPages: [tp('Balans och tyngdpunkt', [facit(g.key + ' · Fingret ska vara under mitten av linjalen.'), ...T])] };
  }
  if (lv === 2) {
    const g = seesaws(b.GUNG2, 4, 280), p = turn(b.GUNG_PLATS), q = askPart(rng, b.TYNGDPUNKT, 'q1', 'row');
    return { html: page(N.part(1, 'Någon håller brädan rak. Vilken sida går ner när hen släpper? Kryssa.'), note, g.html, N.part(2, 'Gungbrädan ska väga jämnt. Rita klossarna och skriv platsen.'), place(p, 'c1'), N.part(3, 'Testa och kryssa.'), q.html, N.field('En sak till som jag balanserade:', W, 44)),
      meta: { gung: g.it.map((x) => x.join('-')), plats: p.join('-') }, extraPages: [tp('Balans och tyngdpunkt', [facit(`${g.key} · plats ${p[0] * p[1] / p[2]} · ${q.key}`), ...T])] };
  }
  const p1 = turn(b.GUNG_PLATS), p2 = turn(b.GUNG_PLATS, 3), t = tfPart(rng, b.BALANS_SANT, 3, undefined, { rowH: 48 });
  return { html: page(N.part(1, 'Gungbrädan ska väga jämnt. Rita klossarna och skriv platsen.'), place(p1, 'c1'), place(p2, 'c2'), N.part(2, SF), t.html, N.part(3, 'Skriv en egen regel: när väger gungbrädan jämnt?'), lines(2), N.part(4, 'Varför håller en lindansare ut armarna? Skriv.'), lines(2)),
    meta: { plats: [p1.join('-'), p2.join('-')], meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Balans och tyngdpunkt', [facit(`plats ${p1[0] * p1[1] / p1[2]} · plats ${p2[0] * p2[1] / p2[2]} · ${t.key} · Till exempel: Få klossar långt ut väger jämnt med många klossar nära mitten. · Med armarna ute är det lättare att hålla balansen.`), ...T])] };
};

// G3-583 Friktion (sv-no-3-063)
MODES.friktion = (lv, rng) => {
  const b = B(), C = b.FRIKTION_COLS, U = b.UNDERLAG;
  const T = [{ text: 'Knuffa klossen lika hårt varje gång: spänn en gummisnodd mellan två bordsben eller stolsben och dra tillbaka klossen lika långt. Mät från snodden till klossen. Lägg papper, sandpapper och en matta efter varandra på bänken. Friktion uppstår när två ytor gnids mot varandra; den bromsar. Ibland vill vi ha mycket friktion (sand på isen, broddar, vinterdäck, bromsar), ibland lite (pulka, skridskor).' }, saf('Klossen glider längs bänken, aldrig mot någon. Gummisnodden används bara till klossen.')];
  const own = (cols) => S3.grid({ head: ['underlag', 'gissa: 1 till 4', 'cm', axisHtml(10, 10, 27)], rows: U.map((x) => [N.word(x), box(44, 34), box(60, 34), stripHtml(10, 0, 27, 24)]), widths: [135, 125, 100, 291], rowH: 42, headH: 32 });
  if (lv === 1) {
    const s = sortPart(rng, b.FRIKTION, C, 4, (x) => x.k, { colW: 100, rowH: 56, figSize: 48, long: true, headH: 46 });
    return { html: page(N.part(1, 'Gissa först: 1 är längst, 4 är kortast. Knuffa klossen lika hårt varje gång. Mät och färglägg. En ruta är 10 cm.'), own(), N.part(2, 'Behöver du mycket eller lite friktion? Kryssa.'), s.html, fill('Rita en plats på vintern där det är halt.')),
      meta: { lagen: s.rows.map((r) => r.text) }, extraPages: [tp('Friktion', [facit(s.key), ...T])] };
  }
  const d = turn(b.GLED), srt = U.map((x, i) => [x, d.cm[i]]).sort((a, c) => c[1] - a[1]), namn = d.namn + 's';
  const done = S3.grid({ head: ['underlag', ...U], rows: [[N.word('cm'), ...d.cm.map((x) => val(String(x)))]], widths: [111, 135, 135, 135, 135], rowH: 40, headH: 34 });
  if (lv === 2) {
    const s = sortPart(rng, b.FRIKTION, C, 5, (x) => x.k, { colW: 100, rowH: 56, figSize: 48, long: true, headH: 46 });
    return { html: page(N.part(1, 'Gissa först: 1 är längst, 4 är kortast. Knuffa klossen lika hårt varje gång. Mät och färglägg. En ruta är 10 cm.'), own(), N.field('Klossen gled kortast på', W, 44), N.part(2, 'Behöver du mycket eller lite friktion? Kryssa.'), s.html),
      meta: { lagen: s.rows.map((r) => r.text) }, extraPages: [tp('Friktion', [facit(s.key), ...T])] };
  }
  const q = askPart(rng, { q: `På vilket underlag var friktionen störst i ${namn} test?`, opts: U.slice(), right: U.indexOf(srt[3][0]) }, 'q1', 'row'), t = tfPart(rng, b.FRIKTION_SANT, 3), pr = turn([[0, 3], [1, 2], [0, 2], [1, 3]]), diff = d.cm[pr[0]] - d.cm[pr[1]];
  const FORM = { 'bänkskiva': 'bänkskivan', papper: 'papperet', sandpapper: 'sandpapperet', matta: 'mattan' };
  return { html: page(N.part(1, `${d.namn} knuffade en kloss lika hårt varje gång. Så långt gled den:`), done, q.html, S3.letterRow(`Hur mycket längre gled klossen på ${FORM[U[pr[0]]]} än på ${FORM[U[pr[1]]]}?`, diff, 'c1', 48, 60, 'cm'), N.part(2, 'Gör testet själv. Knuffa lika hårt varje gång. Skriv hur långt klossen gled.'), S3.grid({ head: ['underlag', ...U], rows: [[N.word('cm'), ...U.map(() => box(70, 34))]], widths: [111, 135, 135, 135, 135], rowH: 48, headH: 34 }), N.part(3, SF), t.html, N.part(4, 'Varför sandar vi trottoaren när det är halt? Skriv.'), lines(2)),
    meta: { tabell: d.namn, meningar: t.rows.map((r) => r[0]) }, extraPages: [tp('Friktion', [facit(`${q.key} · ${diff} cm · ${t.key} · Sanden gör ytan sträv. Då blir friktionen större, och skorna får fäste.`), ...T])] };
};

module.exports = { MODES, WAITS };
