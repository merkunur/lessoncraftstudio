/** Drawings of the observations (0. klasse) and tjek (1. klasse) in matematik (da-units-math-k1, 2026-12-29). The drawings of the Finnish
 *  sister lane are used as they stand; new here: Danish money, clocks, number lines, block models, scales with cubes, rulers, hundred-chart
 *  corners, maps. Everything is drawn when a card is made, so the module loads without the picture cache. */
'use strict';
const F = require('./_fi-units-math-k-checks-figs.js');
const INK = '#3A3530', TEAL = '#146B5E', OR = '#E8743B', SAND = '#F6E3B4', SKY = '#BFDDF0', LEAF = '#A9D18E';
const f1 = (x) => +(+x).toFixed(1);
const S = (w, h, b, vb) => `<svg xmlns="http://www.w3.org/2000/svg" width="${f1(w)}" height="${f1(h)}" viewBox="${vb || `0 0 ${f1(w)} ${f1(h)}`}" aria-hidden="true" style="display:block">${b}</svg>`;
const st = (w = 2) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const T = (x, y, s, fs = 16, c = INK, a = 'middle') => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-family="Nunito,sans-serif" font-weight="800" font-size="${fs}" fill="${c}">${s}</text>`;
const { frame, flex, P } = F;
/* ---- money: the value is drawn by CSS, so that key and screen form name the money by its own words */
const quiet = (h) => h.replace(/<text ([^>]*)>([^<]*)<\/text>/g, (m, a, t) => { const v = (k) => (new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(a) || [])[1], x = +v('x'), y = +v('y'), fs = +v('font-size'); if (!Number.isFinite(x + y + fs)) throw new Error('da-math money: ' + m); return `<foreignObject x="${x - 60}" y="${f1(y - fs * 0.83)}" width="120" height="${f1(fs * 1.25)}" style="overflow:visible"><div xmlns="http://www.w3.org/1999/xhtml" class="fkm-w" data-w="${t}" style="font:${v('font-weight') || 800} ${fs}px/1.2 Nunito,sans-serif;text-align:center;color:${v('fill') || INK}"></div></foreignObject>`; });
const money = (l, w = 100, k = 1.45) => { const A = require('./_da-math-k1-art.js'); return `<div style="display:flex;flex-wrap:wrap;gap:3px;align-items:center;justify-content:center;width:${w}px;line-height:0">${l.map((v) => quiet(v >= 50 ? A.note(v, 34) : A.coin(v, k))).join('')}</div>`; };
const tagS = (n) => S(82, 38, `<path d="M3 4 H64 L79 19 L64 34 H3 Z" fill="#FFF3C4" ${st(2.4)}/><circle cx="67" cy="19" r="2.6" fill="${INK}"/>${T(33, 26, n + ' kr.', 19)}`);
const priced = (p, n) => frame(flex([P(p, 50), tagS(n)], 10));
/* ---- hidden things under a cup, drawings with numbers */
const clock = (h, m, size = 104) => { const a = (deg, r) => [50 + r * Math.sin(deg * Math.PI / 180), 50 - r * Math.cos(deg * Math.PI / 180)]; const H = a((h % 12) * 30 + m / 2, 23), M = a(m * 6, 35);
  return S(size, size, `<circle cx="50" cy="50" r="47" fill="#FFFFFF" ${st(3)}/>${Array.from({ length: 12 }, (_, i) => { const [x, y] = a((i + 1) * 30, 38.5); return T(x, y + 4, i + 1, 11); }).join('')}<path d="M50 50 L${f1(H[0])} ${f1(H[1])}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M50 50 L${f1(M[0])} ${f1(M[1])}" stroke="${OR}" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="${INK}"/>`, '0 0 100 100'); };
/** a number line from a to b, a tick per number; labels of the numbers in `show`; a box at `box`; hops [[from, to], …] */
// the numbers of a scale (number line, ruler) stand on every card of the type: no number of the task (cut-cards.js passes what is marked so)
const SCALE = (t) => `<g data-tc-badge="">${t}</g>`;
const line = (a, b, o = {}) => { const w = o.w || 292, u = (w - 24) / (b - a), x = (n) => 12 + (n - a) * u, y = o.hops ? 44 : 26; const step = o.step || 1; let g = `<path d="M4 ${y} H${w - 4}" ${st(2)}/>`;
  for (let n = a; n <= b; n += step) g += `<path d="M${f1(x(n))} ${y - 6} V${y + 6}" ${st(o.show && o.show.includes(n) ? 2.6 : 1.6)}/>${(o.show || []).includes(n) ? SCALE(T(x(n), y + 22, n, 14)) : ''}`;
  if (o.box != null) g += `<path d="M${f1(x(o.box))} ${y - 8} V4" stroke="${OR}" stroke-width="3" fill="none"/><path d="M${f1(x(o.box) - 5)} ${y - 14} L${f1(x(o.box))} ${y - 7} L${f1(x(o.box) + 5)} ${y - 14}" stroke="${OR}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  for (const [p, q] of o.hops || []) g += `<path d="M${f1(x(p))} ${y - 7} Q${f1((x(p) + x(q)) / 2)} ${y - 34} ${f1(x(q))} ${y - 7}" fill="none" stroke="${TEAL}" stroke-width="2.4"/><path d="M${f1(x(q) - (q > p ? 7 : -7))} ${y - 13} L${f1(x(q))} ${y - 7} L${f1(x(q) - (q > p ? 1 : -1))} ${y - 16}" fill="none" stroke="${TEAL}" stroke-width="2.4"/>`;
  return S(w, y + 30, g); };
/** a pyramid of numbers, null = empty box; rows from the top */
const wall = (rows) => { const W = 46, H = 32, n = rows[rows.length - 1].length; return S(n * W + 4, rows.length * H + 4, rows.map((r, i) => r.map((v, j) => { const x = 2 + (n - r.length) * W / 2 + j * W, y = 2 + i * H; return `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="4" fill="${v == null ? '#FFFFFF' : SAND}" ${st(1.8)}/>${T(x + W / 2, y + 22, v == null ? '?' : v, 18)}`; }).join('')).join('')); };
/** a whole over its two parts */
const bond = (whole, a, b) => S(150, 96, `<path d="M75 26 L38 70 M75 26 L112 70" ${st(2.4)}/>${[[75, 24, whole], [36, 72, a], [114, 72, b]].map(([x, y, v]) => `<circle cx="${x}" cy="${y}" r="21" fill="${v == null ? '#FFFFFF' : SAND}" ${st(2.2)}${v == null ? ' stroke-dasharray="4 4"' : ''}/>${v == null ? '' : T(x, y + 7, v, 20)}`).join('')}`);
/** rods of ten and single cubes */
const base = (t, e) => { const u = 9; let g = ''; for (let i = 0; i < t; i++) for (let k = 0; k < 10; k++) g += `<rect x="${2 + i * 15}" y="${2 + k * u}" width="${u + 2}" height="${u}" fill="${SKY}" ${st(1)}/>`; const x0 = t * 15 + 10; for (let i = 0; i < e; i++) g += `<rect x="${x0 + (i % 3) * 16}" y="${82 - Math.floor(i / 3) * 16}" width="${u + 2}" height="${u}" fill="${OR}" ${st(1)}/>`; return frame(S(x0 + 48, 94, g)); };
/** bars of a graph with a scale: [[picture, n] …] */
const bars = (l, max = 8) => { const W = 52, u = 13, H = max * u; let g = ''; for (let i = 0; i <= max; i++) g += `<path d="M22 ${6 + H - i * u} H${26 + l.length * W}" stroke="#CFC6B6" stroke-width="1"/>${T(12, 11 + H - i * u, i, 11)}`; l.forEach(([, n], i) => { g += `<rect x="${34 + i * W}" y="${6 + H - n * u}" width="32" height="${n * u}" fill="${[SKY, SAND, LEAF][i % 3]}" ${st(1.8)}/>`; }); g += `<path d="M24 4 V${6 + H} H${26 + l.length * W}" ${st(2)} fill="none"/>`;
  return frame(`<div>${S(30 + l.length * W, H + 17, g)}<div style="display:flex;padding-left:34px;gap:${W - 32}px">${l.map(([p]) => P(p, 32)).join('')}</div></div>`); };
/** rows of a picture graph */
const picto = (l) => frame(flex(l.map(([p, n]) => flex(Array.from({ length: n }, () => P(p, 24)), 4)), 5, 'column', 'align-items:flex-start'));
/** a bar over its two parts; null = the unknown part */
const model = (whole, a, b, wa = 0.6) => S(270, 74, `<rect x="2" y="2" width="266" height="30" rx="4" fill="${whole == null ? '#FFFFFF' : SAND}" ${st(2)}/>${T(135, 24, whole == null ? '?' : whole, 18)}<rect x="2" y="38" width="${f1(266 * wa)}" height="30" rx="4" fill="${a == null ? '#FFFFFF' : SKY}" ${st(2)}/>${T(2 + 133 * wa, 60, a == null ? '?' : a, 18)}<rect x="${f1(2 + 266 * wa)}" y="38" width="${f1(266 * (1 - wa))}" height="30" rx="4" fill="${b == null ? '#FFFFFF' : LEAF}" ${st(2)}/>${T(2 + 266 * wa + 133 * (1 - wa), 60, b == null ? '?' : b, 18)}`);
/** a ruler of n cm with a thing on it from `from` to `to` */
const CM = 24, RX = 11;
const rule = (kind, to, n = 11, from = 0) => { const w = n * CM + 2 * RX; const thing = F.long(kind, (to - from) * CM).replace(/^<svg[^>]*>|<\/svg>$/g, ''); return S(w, 70, `<g transform="translate(${RX + from * CM} 2)">${thing}</g><rect x="1" y="30" width="${w - 2}" height="36" fill="#FFF3C4" ${st(1.8)}/>${Array.from({ length: n + 1 }, (_, i) => `<path d="M${RX + i * CM} 30 V42" ${st(1.8)}/>${i < n ? `<path d="M${RX + i * CM + CM / 2} 30 V37" ${st(1)}/>` : ''}${SCALE(T(RX + i * CM, 58, i, 13))}`).join('')}`); };
/** two pans with n and m cubes or a thing; heavy = 'v' | 'h' | '' */
const scale = F.scale;
/** the numbers round one field of the hundred chart: a 3 × 3 window, null = empty field */
const window3 = (l) => `<div style="display:inline-grid;grid-template-columns:repeat(3,44px);line-height:0">${l.map((v) => `<div style="box-sizing:border-box;width:45px;height:36px;border:1.8px solid ${INK};margin:-0.9px;background:${v === '' ? '#FFFFFF' : v == null ? '#FFF3C4' : '#FFFDF8'};font:800 18px/32px Nunito,sans-serif;text-align:center;color:${INK}">${v == null || v === '' ? '' : v}</div>`).join('')}</div>`;
/** a little map: the walker, arrows, five places of a 4 × 3 field. at: {name: [col,row]} */
const map = (things, from, u = 46) => frame(`<div style="position:relative;width:${4 * u}px;height:${3 * u}px">${S(4 * u, 3 * u, Array.from({ length: 12 }, (_, i) => `<rect x="${(i % 4) * u + 1}" y="${Math.floor(i / 4) * u + 1}" width="${u - 2}" height="${u - 2}" rx="4" fill="#EAF4E0" stroke="#B9CDA6" stroke-width="1.4"/>`).join('') + `<circle cx="${from[0] * u + u / 2}" cy="${from[1] * u + u / 2}" r="11" fill="${OR}" ${st(2)}/>`)}${things.map(([p, c, r]) => `<div style="position:absolute;left:${c * u + 7}px;top:${r * u + 7}px">${P(p, u - 14)}</div>`).join('')}</div>`);
/** a robot (arrow) in a net, seen from above */
const robot = (dir, px = 46) => F.arrow(dir, px);
/** half a figure with its mirror line */
const HALF = { hus: 'M50 12 L14 44 H24 V88 H50', hjerte: 'M50 28 C42 8 12 12 14 36 C16 58 36 74 50 90', gran: 'M50 8 L28 36 H38 L18 64 H40 V88 H50', flaske: 'M50 8 H42 V30 Q26 38 26 54 V90 H50', kop: 'M50 26 H22 V70 Q22 86 38 86 H50', blad: 'M50 8 C22 26 14 56 50 78 V94', pil: 'M50 8 L16 46 H36 V92 H50', stjerne: 'M50 10 L40 38 L12 40 L34 58 L26 88 L50 70' };
const half = (k, how = 'v', px = 60) => { const p = `<path d="${HALF[k]}" fill="none" ${st(4)}/>`; const g = how === 'h' ? `<g transform="translate(100 0) scale(-1 1)">${p}</g>` : how === 'op' ? `<g transform="translate(100 100) scale(-1 -1)">${p}</g>` : p; return S(px / 2 + 5, px, g, how === 'v' ? '0 0 54 100' : '46 0 54 100'); };
const halfFig = (k) => frame(S(74, 78, `<path d="${HALF[k]}" fill="none" ${st(4)}/><path d="M50 0 V100" stroke="${OR}" stroke-width="2.6" stroke-dasharray="6 5"/><rect x="50" y="2" width="44" height="96" fill="#FFFFFF" stroke="#C8BFAE" stroke-width="1.4"/><path d="M50 0 V100" stroke="${OR}" stroke-width="2.6" stroke-dasharray="6 5"/>`, '4 0 94 100'));
/** a bag seen from the side with its balls: [white, black] (a check is copied in black and white) */
const bag = (o, b) => { const l = Array(o).fill('#FFFFFF').concat(Array(b).fill('#2B2B2B')); return S(92, 76, `<path d="M14 14 H78 Q92 60 76 72 H16 Q0 60 14 14 Z" fill="#FFFDF8" ${st(2.4)}/>${l.map((c, i) => `<circle cx="${22 + (i % 4) * 16}" cy="${62 - Math.floor(i / 4) * 16}" r="7" fill="${c}" ${st(1.8)}/>`).join('')}`); };
/** the five pictures of a shelf: over, under, left, right, middle */
const shelf = (m, o, u, v, h, px = 34) => { const c = (p) => `<div style="box-sizing:border-box;width:${px + 10}px;height:${px + 8}px;border:1.8px solid #B9AE9B;border-radius:6px;background:#FFFFFF;display:flex;align-items:center;justify-content:center">${P(p, px)}</div>`, e = `<div style="width:${px + 10}px"></div>`; return frame(flex([flex([e, c(o), e], 4), flex([c(v), c(m), c(h)], 4), flex([e, c(u), e], 4)], 4, 'column')); };
/** a drinking glass with things in it, seen from the side: wide at the top, so that nobody takes it for a box */
const glass = (p, n) => { const px = n > 1 ? 17 : 20, at = [[50, 82], [41, 66], [59, 66]].slice(0, n);
  return `<div style="position:relative;width:60px;height:74px"><svg viewBox="14 5 77 95" width="60" height="74"><path d="M18 14 L28 94 H72 L82 14 Z" fill="#E6F1F7" ${st()}/><ellipse cx="50" cy="14" rx="32" ry="7" fill="#F7FBFD" ${st()}/><path d="M28 34 L33 78" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>${at.map(([x, y]) => `<span style="position:absolute;left:${(x - 14) * 0.78 - px / 2}px;top:${(y - 5) * 0.78 - px / 2}px">${P(p, px)}</span>`).join('')}</div>`; };
module.exports = { ...F, glass, S, st, T, INK, TEAL, OR, SAND, SKY, LEAF, money, priced, tagS, clock, line, wall, bond, base, bars, picto, model, rule, scale, window3, map, robot, half, halfFig, bag, shelf };
