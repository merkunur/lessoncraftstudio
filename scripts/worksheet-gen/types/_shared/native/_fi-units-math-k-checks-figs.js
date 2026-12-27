/** Drawings of the observations in maths and thinking of esiopetus (fi-units-math-k): towers, stretches, frames, tallies, scales, boxes.
 *  Everything is drawn when a card is made, so the module loads without the picture cache. */
'use strict';
const KIT = require('../de-check-kit.js');
const INK = '#3A3530', TEAL = '#146B5E', OR = '#E8743B', SAND = '#F6E3B4', SKY = '#BFDDF0', LEAF = '#A9D18E';
const f1 = (x) => +(+x).toFixed(1);
const S = (w, h, b, vb) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb || `0 0 ${f1(w)} ${f1(h)}`}" aria-hidden="true" style="display:block">${b}</svg>`;
const st = (w = 2) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const P = (p, px) => KIT.picImg(p, px);
const flex = (parts, gap = 4, dir = 'row', more = '') => `<div style="display:flex;flex-direction:${dir};gap:${gap}px;align-items:center;${more}">${parts.join('')}</div>`;
const frame = (h) => `<div style="display:inline-block;padding:5px 7px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0">${h}</div>`;
/** n pictures in rows */
const many = (p, n, px = 34, per = 5, gap = 4) => { const r = []; for (let i = 0; i < n; i += per) r.push(flex(Array.from({ length: Math.min(per, n - i) }, () => P(p, px)), gap, 'row', 'justify-content:flex-start')); return flex(r, gap, 'column', 'align-items:flex-start'); };
/** n pictures strewn over a w × h field (places given in tenths) */
const strewn = (p, spots, px, w, h) => `<div style="position:relative;width:${w}px;height:${h}px">${spots.map(([x, y]) => `<div style="position:absolute;left:${f1(x / 100 * (w - px))}px;top:${f1(y / 100 * (h - px))}px">${P(p, px)}</div>`).join('')}</div>`;
const SPOTS = { 5: [[2, 0], [48, 12], [100, 4], [24, 100], [78, 92]], 6: [[0, 8], [36, 0], [74, 14], [16, 92], [56, 100], [100, 82]], 7: [[0, 4], [32, 18], [64, 0], [100, 14], [12, 96], [50, 100], [86, 90]], 8: [[0, 0], [30, 14], [62, 2], [98, 12], [4, 90], [36, 100], [68, 84], [100, 100]], 9: [[0, 10], [26, 0], [52, 12], [78, 0], [100, 40], [6, 100], [32, 86], [58, 100], [84, 96]],
  3: [[4, 10], [96, 0], [46, 100]], 4: [[0, 0], [92, 12], [14, 100], [100, 100]], 2: [[8, 30], [92, 70]], 1: [[50, 50]] };
const loose = (p, n, px = 34, w = 170, h = 82) => strewn(p, SPOTS[n], px, w, h);

/* ---------- 1. where and how big */
const TABLE = `<path d="M6 34 H94 V44 H6 Z" fill="#D9A566" ${st()}/><path d="M12 44 V94 H19 V44 M81 44 V94 H88 V44" fill="#D9A566" ${st()}/>`;
const CHAIR = `<path d="M28 6 H36 V52 H28 Z M64 6 H72 V52 H64 Z M36 12 H64 V20 H36 Z M36 28 H64 V36 H36 Z" fill="#D9A566" ${st()}/><path d="M22 50 H78 V60 H22 Z" fill="#E4B880" ${st()}/><path d="M26 60 V95 H33 V60 M67 60 V95 H74 V60" fill="#D9A566" ${st()}/>`;
const BOX = `<path d="M22 46 H78 V94 H22 Z" fill="#E4C08A" ${st()}/><path d="M22 46 L10 36 M78 46 L90 36" ${st()} fill="none"/>`;
/** a picture on, under, beside or in a thing; a scene of 88 × 88 */
const place0 = (thing, p, where) => {
  const px = where === 'paalla' && thing === 'tuoli' ? 38 : 34, at = { poyta: { paalla: [32, -4], alla: [32, 52], vieressa: [0, 0] }, tuoli: { paalla: [29, 9], alla: [32, 55], vieressa: [0, 0] }, laatikko: { paalla: [0, 0], sisalla: [29, 27], vieressa: [0, 0], takana: [0, 0] } }[thing][where];
  const body = { poyta: TABLE, tuoli: CHAIR, laatikko: BOX }[thing];
  if (where === 'vieressa') return `<div style="display:flex;align-items:flex-end;gap:0;height:88px"><div style="width:58px;height:88px;display:flex;align-items:flex-end">${S(58, 58, body, '0 0 100 100')}</div>${P(p, 32)}</div>`;
  const front = thing === 'laatikko' ? `<div style="position:absolute;left:0;top:0">${S(88, 88, `<path d="M22 58 H78 V94 H22 Z" fill="#E4C08A" ${st()}/>`, '0 0 100 100')}</div>` : '';
  return `<div style="position:relative;width:88px;height:92px"><div style="position:absolute;left:0;top:4px">${S(88, 88, body, '0 0 100 100')}</div><div style="position:absolute;left:${at[0] - 2}px;top:${at[1]}px">${P(p, px)}</div>${front.replace('top:0', 'top:4px')}</div>`;
};
const place = (...a) => `<div style="width:90px;height:96px;zoom:0.84">${place0(...a)}</div>`;
/** long things, all from the same left edge */
const long = (kind, w) => {
  if (kind === 'kyna') return S(w, 20, `<path d="M2 3 H${w - 18} L${w - 2} 10 L${w - 18} 17 H2 Z" fill="#F2C14E" ${st()}/><path d="M${w - 18} 3 V17 M12 3 V17" ${st()} fill="none"/>`);
  if (kind === 'huivi') return S(w, 22, `<rect x="8" y="3" width="${w - 16}" height="16" fill="#D98C8C" ${st()}/><path d="M8 5 H2 M8 11 H2 M8 17 H2 M${w - 8} 5 H${w - 2} M${w - 8} 11 H${w - 2} M${w - 8} 17 H${w - 2} M${w / 3} 3 V19 M${2 * w / 3} 3 V19" ${st()} fill="none"/>`);
  if (kind === 'keppi') return S(w, 16, `<rect x="2" y="4" width="${w - 4}" height="8" rx="4" fill="#B98A5A" ${st()}/>`);
  if (kind === 'mato') return S(w, 22, `<rect x="2" y="4" width="${w - 4}" height="14" rx="7" fill="#E9A6A0" ${st()}/><circle cx="${w - 10}" cy="9" r="1.8" fill="${INK}"/>${Array.from({ length: Math.floor((w - 30) / 14) }, (_, i) => `<path d="M${16 + i * 14} 4 V18" stroke="${INK}" stroke-width="1.2"/>`).join('')}`);
  return S(w, 18, `<rect x="2" y="3" width="${w - 4}" height="12" fill="#8FC0DE" ${st()}/>${Array.from({ length: Math.floor((w - 12) / 12) }, (_, i) => `<path d="M${10 + i * 12} 3 l6 12" stroke="${INK}" stroke-width="1.4"/>`).join('')}`);
};
/** a tower of n blocks */
const tower = (n, u = 15) => S(24, 6 * u + 4, Array.from({ length: n }, (_, i) => `<rect x="${12 - u / 2}" y="${6 * u + 2 - (i + 1) * u}" width="${u}" height="${u}" fill="${i % 2 ? SAND : SKY}" ${st(1.8)}/>`).join(''));

/* ---------- 2. numbers */
const DIE = { 1: [[50, 50]], 2: [[27, 27], [73, 73]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]] };
const die = (n, px = 58) => S(px, px, `<rect x="4" y="4" width="92" height="92" rx="18" fill="#FFFFFF" ${st(4)}/>${DIE[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${INK}"/>`).join('')}`, '0 0 100 100');
/** loose dots, no die pattern: rows of 3 and the rest, slightly shifted */
const DOT = { 3: [[20, 30], [54, 72], [82, 26]], 4: [[18, 24], [50, 50], [84, 30], [30, 82]], 5: [[16, 26], [46, 18], [78, 40], [30, 74], [66, 82]], 6: [[16, 22], [46, 34], [80, 18], [22, 70], [54, 82], [84, 62]], 7: [[14, 18], [44, 26], [80, 16], [24, 54], [62, 58], [36, 86], [84, 84]] };
const dots = (n, px = 58) => S(px, px, `<circle cx="50" cy="50" r="47" fill="#FFFDF8" stroke="#C8BFAE" stroke-width="3"/>${DOT[n].map(([x, y]) => `<circle cx="${50 + (x - 50) * 0.72}" cy="${50 + (y - 50) * 0.72}" r="8" fill="${TEAL}"/>`).join('')}`, '0 0 100 100');
const inThing = (kind, p, n, px = 20) => { const v = { kori: `<path d="M8 40 H92 L82 90 H18 Z" fill="#E4C08A" ${st()}/><path d="M12 56 H88 M15 72 H85" stroke="${INK}" stroke-width="1.4"/>`, purkki: `<path d="M16 30 H84 V92 H16 Z" fill="#E6F1F7" ${st()}/>`, lautanen: `<ellipse cx="50" cy="64" rx="46" ry="24" fill="#FFFFFF" ${st()}/><ellipse cx="50" cy="62" rx="32" ry="15" fill="none" stroke="#C8BFAE" stroke-width="1.6"/>`, laatikko: `<path d="M8 40 H92 V92 H8 Z" fill="#F3DDB3" ${st()}/><path d="M8 40 L20 54 H80 L92 40 M20 54 V92 M80 54 V92" fill="none" stroke="${INK}" stroke-width="1.4"/>` }[kind];
  const top = { kori: 14, purkki: 40, lautanen: 38, laatikko: 46 }[kind];
  return `<div style="position:relative;width:80px;height:78px;zoom:0.86"><div style="position:absolute;left:0;top:0">${S(80, 78, v, '0 0 100 97')}</div>${n ? `<div style="position:absolute;left:0;right:0;top:${top * 0.8}px;display:flex;justify-content:center;gap:1px">${Array.from({ length: n }, () => P(p, px)).join('')}</div>` : ''}</div>`; };

/* ---------- 4. shapes */
const SH = { kolmio: '<path d="M14 84 L38 12 L90 70 Z"', kolmio2: '<path d="M10 80 L88 84 L62 18 Z"', nelio: '<path d="M22 22 H78 V78 H22 Z"', nelio2: '<path d="M50 8 L92 50 L50 92 L8 50 Z"', nelio3: '<path d="M30 12 L88 30 L70 88 L12 70 Z"', suorakulmio: '<path d="M8 30 H92 V70 H8 Z"', suorakulmio2: '<path d="M18 74 L64 10 L88 27 L42 91 Z"', ympyra: '<circle cx="50" cy="50" r="40"', soikio: '<ellipse cx="50" cy="50" rx="45" ry="25"', viisi: '<path d="M50 8 L92 40 L76 90 H24 L8 40 Z"', talo: '<path d="M14 90 V42 L50 10 L86 42 V90 Z"', kuusi: '<path d="M28 12 H72 L94 50 L72 88 H28 L6 50 Z"', kuusi2: '<path d="M50 6 L90 28 V72 L50 94 L10 72 V28 Z"', nelja: '<path d="M22 20 H74 L92 82 H8 Z"' };
const shape = (k, px = 58, fill = SAND) => S(px, px, `${SH[k]} fill="${fill}" ${st(3.4)}/>`, '0 0 100 100');
const solid = (k, px = 74) => require('../solids-k.js').solidSvg(k, 'up', px, '#F6E3B4');

/* ---------- 5. rows and arrows */
const GAP = (w = 40, h = 40) => `<div style="box-sizing:border-box;width:${w}px;height:${h}px;border:2.5px dashed ${TEAL};border-radius:9px;background:#FFFFFF"></div>`;
const row = (l, px = 34) => frame(flex(l.map((x) => (x == null ? GAP(px + 4, px + 4) : typeof x === 'string' ? P(x, px) : x.html)), 5));
const arrow = (dir, px = 34) => S(px, px, `<path d="M42 92 V44 H20 L50 8 L80 44 H58 V92 Z" fill="${SKY}" ${st(4)} transform="rotate(${{ ylos: 0, oikealle: 90, alas: 180, vasemmalle: 270 }[dir]} 50 50)"/>`, '0 0 100 100');

/* ---------- 6. number rows, queues */
const numRow = (l) => frame(flex(l.map((x) => (x == null ? GAP(40, 40) : `<div style="box-sizing:border-box;min-width:40px;height:40px;padding:0 4px;border:2px solid #C8BFAE;border-radius:9px;background:#FFFFFF;font:800 23px/36px Nunito,sans-serif;text-align:center;color:${INK}">${x}</div>`)), 5));
const HOUSE = `<path d="M14 48 L50 14 L86 48" fill="#D9745A" ${st(3)}/><path d="M22 46 H78 V92 H22 Z" fill="#F6E3B4" ${st(3)}/><path d="M42 92 V64 H58 V92 Z" fill="#B98A5A" ${st(3)}/>`;
const queue = (l) => frame(flex([S(44, 44, HOUSE, '0 0 100 100')].concat(l.map((p) => P(p, 40))), 6));

/* ---------- 7. hidden, ten frame, two kinds */
const closed = (sum, p, out) => frame(flex([S(78, 66, `<path d="M8 28 H92 V92 H8 Z" fill="#E4C08A" ${st(3)}/><path d="M4 12 H96 V30 H4 Z" fill="#D9A566" ${st(3)}/><path d="M50 30 V92" stroke="${INK}" stroke-width="1.6"/>`, '0 0 100 96'), flex(Array.from({ length: out }, () => P(p, 32)), 3, 'row', 'flex-wrap:wrap;width:' + (out > 4 ? 110 : 72) + 'px')], 12));
const cell = (on, u) => `<div style="box-sizing:border-box;width:${u}px;height:${u}px;border:1.8px solid ${INK};display:flex;align-items:center;justify-content:center;margin:-0.9px;background:#FFFFFF">${on ? S(u - 8, u - 8, `<circle cx="50" cy="50" r="42" fill="${OR}" ${st(5)}/>`, '0 0 100 100') : ''}</div>`;
const ten = (n, u = 28) => `<div style="display:inline-block;line-height:0">${[0, 5].map((r) => `<div style="display:flex">${[0, 1, 2, 3, 4].map((i) => cell(r + i < n, u)).join('')}</div>`).join('')}</div>`;
const twoTens = (n, u = 14) => flex([ten(10, u), n > 10 ? ten(n - 10, u) : ten(0, u)], 5, 'column');
const ball = (kind, px = 22) => S(px, px, kind ? `<circle cx="50" cy="50" r="44" fill="${OR}" ${st(5)}/>` : `<circle cx="50" cy="50" r="44" fill="#FFFFFF" ${st(5)}/><path d="M20 20 L80 80 M8 50 L50 92 M50 8 L92 50" stroke="${INK}" stroke-width="4"/>`, '0 0 100 100');
const mix = (a, b) => { const line = (n, k) => { const o = []; for (let i = 0; i < n; i += 4) o.push(flex(Array.from({ length: Math.min(4, n - i) }, () => ball(k, 17)), 2, 'row', 'justify-content:flex-start')); return flex(o, 2, 'column', 'align-items:flex-start'); }; return flex([line(a, 1), line(b, 0)], 7, 'column', 'align-items:flex-start;width:74px'); };

/* ---------- 8. together, taken away, shared */
const crossed = (p, n, out, px = 36) => { const one = (x) => `<div style="position:relative;width:${px}px;height:${px}px">${P(p, px)}${x ? `<div style="position:absolute;left:0;top:0">${S(px, px, `<path d="M10 10 L90 90 M90 10 L10 90" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`, '0 0 100 100')}</div>` : ''}</div>`; const l = Array.from({ length: n }, (_, i) => one(i >= n - out)), r = []; for (let i = 0; i < n; i += 5) r.push(flex(l.slice(i, i + 5), 4)); return flex(r, 4, 'column', 'align-items:flex-start'); };
const CUT = {
  pizza: (k) => `<circle cx="50" cy="50" r="42" fill="#F2C14E" ${st(3)}/><circle cx="50" cy="50" r="34" fill="#F6DC9A" stroke="#D98C5A" stroke-width="2"/>${[[34, 32], [64, 34], [38, 66], [68, 62], [50, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#C95B4A"/>`).join('')}${{ puolet: '<path d="M50 8 V92"', vino: '<path d="M72 14 V86"', kolme: '<path d="M50 50 V8 M50 50 L14 71 M50 50 L86 71"' }[k]} fill="none" ${st(5)}/>`,
  leipa: (k) => `<rect x="5" y="26" width="90" height="48" rx="16" fill="#D9A566" ${st(3)}/>${{ puolet: '<path d="M50 26 V74"', vino: '<path d="M26 26 V74"', kolme: '<path d="M35 26 V74 M65 26 V74"' }[k]} fill="none" ${st(5)}/>`,
  voileipa: (k) => `<rect x="12" y="12" width="76" height="76" rx="4" fill="#F0D6A0" ${st(3)}/>${{ puolet: '<path d="M12 12 L88 88"', vino: '<path d="M12 40 L60 88"', kolme: '<path d="M12 37 H88 M12 63 H88"' }[k]} fill="none" ${st(5)}/>`,
  kakku: (k) => `<path d="M8 40 H92 V84 H8 Z" fill="#E9B8A8" ${st(3)}/><path d="M8 40 H92 V54 H8 Z" fill="#FFFFFF" ${st(3)}/>${[24, 42, 60, 78].map((x) => `<circle cx="${x}" cy="33" r="5" fill="#C95B4A" ${st(2)}/>`).join('')}${{ puolet: '<path d="M51 40 V84"', vino: '<path d="M69 40 V84"', kolme: '<path d="M33 40 V84 M69 40 V84"' }[k]} fill="none" ${st(5)}/>` };
const cut = (what, k, px = 70) => S(px, px, CUT[what](k), '0 0 100 100');

/* ---------- 9. measuring */
const U = 22;
const blocks = (l, u = U) => l.map(([x, w]) => `<rect x="${x}" y="26" width="${w}" height="${u * 0.8}" fill="${SKY}" ${st(1.8)}/>`).join('');
const thingAt = (kind, w) => long(kind, w).replace(/^<svg[^>]*>|<\/svg>$/g, '');
const ruler = (kind, n) => S(n * U + 4, 48, `<g transform="translate(2 0)">${thingAt(kind, n * U)}${blocks(Array.from({ length: n }, (_, i) => [i * U, U]))}</g>`);
/** right: end to end from one end to the other; raot: gaps; alku: begins too late; koot: blocks of two sizes */
const measured = (kind, how) => { const n = 5, w = n * U; const l = { oikein: Array.from({ length: n }, (_, i) => [i * U, U]), raot: [0, 1, 2].map((i) => [i * 44, U]), alku: Array.from({ length: n }, (_, i) => [i * U + 30, U]) }[how]; return S(w + 40, 48, `<g transform="translate(2 0)">${thingAt(kind, w)}${blocks(l)}</g>`); };
/** a pair of scales; the lower side is the heavier one */
const scale = (left, right, heavyLeft) => { const d = heavyLeft ? 12 : -12, L = 70 + d, Rr = 70 - d; return `<div style="position:relative;width:200px;height:128px"><div style="position:absolute;left:0;top:0">${S(200, 128, `<path d="M100 42 V112 M76 118 H124 L114 108 H86 Z" fill="#D9A566" ${st(3)}/><path d="M36 ${42 + d} L164 ${42 - d}" ${st(6)}/><circle cx="100" cy="42" r="6" fill="${OR}" ${st(2.5)}/><path d="M36 ${42 + d} L10 ${L + 10} H62 Z M164 ${42 - d} L138 ${Rr + 10} H190 Z" fill="none" ${st(1.6)}/><path d="M4 ${L + 10} H68 Q36 ${L + 32} 4 ${L + 10} Z M132 ${Rr + 10} H196 Q164 ${Rr + 32} 132 ${Rr + 10} Z" fill="#E6F1F7" ${st(2.5)}/>`)}</div><div style="position:absolute;left:17px;top:${L - 27}px">${P(left, 38)}</div><div style="position:absolute;left:145px;top:${Rr - 27}px">${P(right, 38)}</div></div>`; };
const V = { pullo: '<path d="M42 4 H58 V26 Q72 34 72 48 V94 H28 V48 Q28 34 42 26 Z"', vati: '<path d="M4 54 H96 Q92 92 70 94 H30 Q8 92 4 54 Z"', kannu: '<path d="M26 22 H74 L80 94 H20 Z M76 36 Q98 36 92 58 Q90 72 79 74"', sanko: '<path d="M12 34 H88 L78 94 H22 Z M12 34 Q50 -16 88 34"', lasi: '<path d="M28 30 H72 L66 94 H34 Z"', maljakko: '<path d="M38 6 H62 L58 30 Q74 50 66 94 H34 Q26 50 42 30 Z"' };
const MUG = `<path d="M10 20 H70 V84 Q70 90 64 90 H16 Q10 90 10 84 Z M70 34 Q94 34 92 52 Q90 68 70 68" fill="${SAND}" ${st(6)}/>`;
const vessel = (k, n) => flex([S(58, 58, `${V[k]} fill="#DCEEF7" ${st(3)}/>`, '0 0 100 100'), `<div style="display:flex;flex-wrap:wrap;gap:2px;width:74px;height:38px;justify-content:center;align-content:flex-start">${Array.from({ length: n }, () => S(16, 16, MUG, '0 0 100 100')).join('')}</div>`], 5, 'column');

/* ---------- 10. days and data */
const sky = (k, px = 56) => require('../curr-en-tx6-art.js').skyIcon(k, px);
const tally = (n, h = 40) => { let b = '', x = 8; for (let i = 0; i < n; i++) { if (i % 5 === 4) { b += `<path d="M${x - 40} ${h - 6} L${x - 2} 6"/>`; x += 14; } else { b += `<path d="M${x} 4 V${h - 4}"/>`; x += 10; } } return S(x + 4, h, `<g ${st(3.4)} fill="none">${b}</g>`); };
const stacks = (l) => frame(`<div style="display:flex;gap:14px;align-items:flex-end">${l.map(([p, n]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:5px"><div>${Array.from({ length: n }, () => `<div style="box-sizing:border-box;width:40px;height:15px;border:1.8px solid ${INK};background:${SKY};margin-top:-1.8px"></div>`).join('')}</div>${P(p, 32)}</div>`).join('')}</div>`);
const diceRows = (l) => frame(flex(l.map(([d, n]) => flex([die(d, 32), tally(n, 28)], 12)), 5, 'column', 'align-items:flex-start'));

/* ---------- 11. count on */
const lid = (n, p, more) => frame(flex([`<div style="position:relative;width:74px;height:62px">${S(74, 62, `<path d="M8 28 H92 V82 H8 Z" fill="#E4C08A" ${st(3)}/><path d="M4 12 H96 V30 H4 Z" fill="#D9A566" ${st(3)}/>`, '0 0 100 84')}<div style="position:absolute;left:20px;top:25px;width:34px;height:30px;border-radius:7px;background:#FFFFFF;font:800 22px/30px Nunito,sans-serif;text-align:center;color:${INK}">${n}</div></div>`, flex(Array.from({ length: more }, () => P(p, 34)), 4)], 12));

/* ---------- 12. pairs, money */
const pairs = (p, n, px = 26) => { const r = []; for (let i = 0; i < n; i += 2) r.push(flex([P(p, px), i + 1 < n ? P(p, px) : `<div style="width:${px}px;height:${px}px"></div>`], 3)); return flex(r, 3, 'column'); };
/** the value on a coin is drawn by CSS, so that the key and the screen form name the money by its own words */
const quiet = (h) => h.replace(/<text ([^>]*)>([^<]*)<\/text>/g, (m, a, t) => { const v = (k) => (new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(a) || [])[1], x = +v('x'), y = +v('y'), fs = +v('font-size'); if (!Number.isFinite(x + y + fs)) throw new Error('fi-math-k money: ' + m); return `<foreignObject x="${x - 60}" y="${f1(y - fs * (/central/.test(a) ? 0.57 : 0.83))}" width="120" height="${f1(fs * 1.25)}" style="overflow:visible"><div xmlns="http://www.w3.org/1999/xhtml" class="fkm-w" data-w="${t.replace(/€\s*(\d+)/, '$1\u00a0€')}" style="font:800 ${fs}px/1.1 Nunito,sans-serif;color:${v('fill') || INK};text-align:center"></div></foreignObject>`; });
const money = (l) => { const A = require('./_nl-math-gaps-art.js'); return `<div style="display:flex;flex-wrap:wrap;gap:3px;align-items:center;justify-content:center;width:86px;zoom:0.8;line-height:0">${l.map((v) => quiet(A.geld(v, 0.66))).join('')}</div>`; };
const priced = (p, n) => frame(flex([P(p, 52), S(70, 38, `<path d="M3 4 H54 L67 19 L54 34 H3 Z" fill="#FFF3C4" ${st(2.4)}/><circle cx="55" cy="19" r="2.6" fill="${INK}"/><text x="28" y="26.5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="21" fill="${INK}">${n} €</text>`)], 12));

/* ---------- 13. looking and thinking */
const turned = (p, px, on) => (on ? `<div style="transform:scaleX(-1)">${P(p, px)}</div>` : P(p, px));
const cottage = (less, px = 56) => S(px, px, `<path d="M10 46 L50 12 L90 46" fill="#D9745A" ${st(3)}/>${less === 'piippu' ? '' : `<path d="M66 26 V8 H78 V36" fill="#B98A5A" ${st(3)}/>`}<path d="M18 46 H82 V92 H18 Z" fill="#F6E3B4" ${st(3)}/><path d="M26 92 V60 H44 V92 Z" fill="#B98A5A" ${st(3)}/><rect x="54" y="58" width="20" height="18" fill="${SKY}" ${st(3)}/><path d="M64 58 V76 M54 67 H74" stroke="${INK}" stroke-width="2"/>`, '0 0 100 100');
const daisy = (less, px = 56) => S(px, px, `<path d="M50 44 V96" ${st(4)}/><path d="M50 78 Q28 76 24 58 Q46 58 50 78 Z" fill="${LEAF}" ${st(2.6)}/>${less === 'lehti' ? '' : `<path d="M50 84 Q72 82 78 64 Q54 64 50 84 Z" fill="${LEAF}" ${st(2.6)}/>`}${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="50" cy="15" rx="8" ry="12" fill="#FFFFFF" ${st(2.6)} transform="rotate(${a} 50 32)"/>`).join('')}<circle cx="50" cy="32" r="9" fill="#F2C14E" ${st(2.6)}/>`, '0 0 100 100');
const shadow = (p, px = 78) => frame(`<div style="filter:brightness(0)">${P(p, px)}</div>`);
const grid3 = (l, hole, px = 34) => `<div style="display:inline-grid;grid-template-columns:repeat(3,${px + 10}px);line-height:0">${l.map((p, i) => `<div style="box-sizing:border-box;height:${px + 10}px;border:1.8px solid ${INK};margin:-0.9px;display:flex;align-items:center;justify-content:center;background:#FFFFFF">${i === hole ? `<span style="font:800 24px/30px Nunito,sans-serif;color:${TEAL}">?</span>` : P(p, px)}</div>`).join('')}</div>`;
module.exports = { P, flex, frame, many, loose, place, long, tower, die, dots, inThing, shape, solid, row, arrow, numRow, queue, closed, ten, twoTens, mix, crossed, cut, ruler, measured, scale, vessel, sky, tally, stacks, diceRows, lid, pairs, money, priced, turned, cottage, daisy, shadow, grid3 };
