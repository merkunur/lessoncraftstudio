/** _fi-lit-3b-osat.js: small parts of the 3. luokka pages of batch fi-lit-3b: column diagram, empty grid, tick boxes, street map with routes. */
'use strict';
const D0 = require('./_fi-lit-3a-osat.js');
const { makeRng } = require('../../../lib/rng.js');
const SIEMEN = require('./_fi-lit-3b-siemen.js');
/**
 * The order of rows, letters and options of one copy: a seed of its own per page, level and copy, chosen so that no answer pattern
 * comes back over the five copies (_fi-lit-3b-siemen.js, written by stage-p/fi/lit-3b/siemenet.js, checked by qa/verify-fi-lit-3b.js).
 */
const siemen = (id, level, v, w) => makeRng(`fi-lit-3b|${id}|${level}|${v}|${w > 5 ? 'k' + w : ((SIEMEN[id] || {})[level] || [])[v - 1] || 0}`);
const sekoita = (rng, list) => rng.shuffle(list.slice());
const D = { ...D0, X: { ...D0.X, unpat: sekoita },
  gruppe: (rng, items, navn, o = {}) => D0.gruppe(rng, o.fast ? items : sekoita(rng, items), navn, { ...o, fast: 1 }),
  flere: (rng, items, o = {}) => D0.flere(rng, o.fast ? items : sekoita(rng, items), { ...o, fast: 1 }),
  builder: (PAGES, TT) => { const b = D0.builder(PAGES, TT); return (id, a, ctx) => b(id, a, { ...ctx, rng: siemen(id, a.difficulty, Number(ctx.seedVariant || ctx.variant || 1), Number(ctx.variant || 1)) }); },
  orden: (rng, list, o = {}) => { const n = list.length, inv = (a) => a.reduce((s, x, i) => s + a.slice(i + 1).filter((y) => y < x).length, 0); let idx = list.map((_, i) => i), k = 0; do idx = rng.shuffle(list.map((_, i) => i)); while (++k < 200 && (inv(idx) < (n > 3 ? 3 : 1) || (n > 3 && inv(idx) === (n * (n - 1)) / 2)));
    return X.col(idx.map((i) => D0.X.card(X.row(X.ans(i + 1, { w: 38, h: 34, calc: `${o.calc || 'orden'}:${i + 1}` }) + X.p(list[i], W - 80, o.fs || 17, { lh: 22 }), 12), W, o.h || 40, 'padding:0 10px;')).join(''), 6); },
  /* the letters in any order but the order of the rows, so that five copies can have five different keys */
  koble: (rng, pairs, o = {}) => { const R = pairs.map((p) => p[1]).concat(o.ekstra || []); let m = R; for (let k = 0; k < 60 && m.every((x, i) => x === R[i]); k++) m = rng.shuffle(R.slice()); return D0.koble({ shuffle: () => m.slice() }, pairs, o); } };
const { X, W, T, K, pc } = D;
/** our own pictures join the picture names of the shared parts; a name that is there already keeps its picture */
{ const P = require('../../../data/literacy/fi-lit-3a-kuvat.js'), O = require('../../../data/literacy/fi-lit-3b-kuvat.js'); for (const w of Object.keys(O)) if (!P[w]) P[w] = O[w]; }
/** a column diagram of t.r = [[name, number]]: a grid line for every unit, a number at every second one, so that each column can be read exactly */
const pylvaat = (t) => { const w = W, mx = Math.max(...t.r.map((r) => r[1])), top = Math.ceil((mx + 1) / 2) * 2, d = top > 14 ? 10 : 14, bh = top * d, h = bh + 48, x0 = 44, bw = (w - x0 - 20) / t.r.length, y = (n) => 14 + bh - n * d; let g = '', lab = ''; for (let n = 0; n <= top; n++) { g += `<path d="M${x0} ${y(n)} H${w - 10}" stroke="${n ? T.teal : T.ink}" stroke-width="${n ? (n % 2 ? 0.6 : 1.3) : 2.5}"/>`; if (n % 2 === 0) lab += `<div data-lc-akse="${n}" style="position:absolute;left:0;top:${y(n) - 8}px;width:${x0 - 8}px;height:16px;text-align:right;line-height:16px">${X.t(String(n), 15, { style: 'line-height:16px' })}</div>`; }
  let palkit = ''; t.r.forEach((r, i) => { palkit += `<rect data-lc-pylvas="${r[1]}" x="${x0 + i * bw + bw * 0.22}" y="${y(r[1])}" width="${bw * 0.56}" height="${y(0) - y(r[1])}" fill="${T.teal}"/>`; lab += `<div style="position:absolute;left:${x0 + i * bw - 4}px;top:${bh + 20}px;width:${bw + 8}px;display:flex;justify-content:center">${X.t(r[0], 15)}</div>`; });
  return `<div style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${palkit}${g}</svg>${lab}</div>`; };
/** the empty grid the child draws the columns into */
const ruudukko = (mx) => { const w = W, n = Math.ceil(mx / 2) * 2, d = n > 14 ? 10 : 14, h = n * d + 16; let g = '', lab = ''; for (let i = 0; i <= n; i++) { const y = 12 + (n - i) * d; g += `<path d="M40 ${y} H${w - 6}" stroke="${T.teal}" stroke-width="${i % 2 ? 0.6 : 1.3}"/>`; if (i % 2 === 0) lab += `<div data-lc-akse="${i}" style="position:absolute;left:0;top:${y - 8}px;width:32px;height:16px;text-align:right;line-height:16px">${X.t(String(i), 15, { style: 'line-height:16px' })}</div>`; } return `<div style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${g}<path d="M40 6 V${12 + n * d} H${w - 6}" fill="none" stroke="${T.ink}" stroke-width="2.5"/></svg>${lab}</div>`; };
/** a list whose lines the child marks by colouring a circle, two beside each other */
const ympyrat = (list, h = 44) => { const w = (W - 8) / 2; return X.grid(list.map((s) => D.C(X.row(D.ring(24) + X.p(s, w - 68, 16, { lh: 20 }), 10), w, h, 'padding:4px 12px;')), 2, 6); };
/** a map of nine blocks between grey streets: sted = nine [name, picture]; s = the column of the arrow */
function kartta(sted, s, o = {}) { const w = o.w || 430, h = o.h || 330, sx = (i) => 22 + (i * (w - 44)) / 3, sy = (i) => 22 + (i * (h - 76)) / 3, rw = 24; let g = `<rect x="2" y="2" width="${w - 4}" height="${sy(3) + 20}" rx="12" fill="${T.cream}" stroke="${T.ink}" stroke-width="1.5"/>`; for (let i = 0; i < 4; i++) g += `<path d="M${sx(i)} ${sy(0)} V${sy(3)} M${sx(0)} ${sy(i)} H${sx(3)}" stroke="#C8BFAE" stroke-width="${rw}" stroke-linecap="round"/>`;
  g += `<path d="M${sx(s)} ${h - 4} V${sy(3) + 26} M${sx(s) - 9} ${sy(3) + 36} L${sx(s)} ${sy(3) + 24} L${sx(s) + 9} ${sy(3) + 36}" fill="none" stroke="${T.teal}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const bl = sted.map((p, k) => { const c = k % 3, r = Math.floor(k / 3), x = sx(c) + rw / 2, y = sy(r) + rw / 2, bw = sx(1) - sx(0) - rw, bh = sy(1) - sy(0) - rw; return `<div style="position:absolute;left:${x}px;top:${y}px;width:${bw}px;height:${bh}px;display:flex;flex-direction:column;align-items:center;justify-content:center">${pc(p[1], 40)}${X.t(p[0], 15)}</div>`; }).join('');
  return `<div style="position:relative;width:${w}px;height:${h}px;flex-shrink:0"><svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${g}</svg>${bl}</div>`; }
/** walks [[crossings, 'h' right | 'v' left] ...] from the arrow and gives the place that comes first on the side, or null */
function kulje(sted, s, askeleet, side) { let x = s, y = 4, d = 0; const V = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (const [n, t] of askeleet) { x += V[d][0] * n; y += V[d][1] * n; if (x < 0 || x > 3 || y < 0 || y > 3) return null; d = (d + (t === 'h' ? 1 : 3)) % 4; } const nx = x + V[d][0], ny = y + V[d][1]; if (nx < 0 || nx > 3 || ny < 0 || ny > 3) return null; const hs = side === 'h' ? 1 : -1, R = [-V[d][1] * hs, V[d][0] * hs]; const cx = Math.min(x, nx) + (V[d][0] ? 0 : R[0] > 0 ? 0 : -1), cy = Math.min(y, ny) + (V[d][1] ? 0 : R[1] > 0 ? 0 : -1); return cx < 0 || cx > 2 || cy < 0 || cy > 2 ? null : sted[cy * 3 + cx]; }
const JARJ = ['', 'ensimmäiseen', 'toiseen', 'kolmanteen', 'neljänteen'], SUUNTA = { h: 'oikealle', v: 'vasemmalle' }, PUOLI = { h: 'oikealla', v: 'vasemmalla' };
const reitti = (a, side) => a.map(([n, t], i) => (n === 1 && i ? 'Kävele seuraavaan risteykseen' : `Kävele suoraan ${JARJ[n]} risteykseen`) + `. Käänny ${SUUNTA[t]}.`).join(' ') + ` Mikä paikka on ensimmäisenä ${PUOLI[side]}?`;
/** n different routes with k turns: [text, place] */
const reitit = (rng, sted, s, n, k) => { const ut = [], sett = new Set(), r = (a, b) => (rng.int ? rng.int(a, b) : a + Math.floor(rng.next() * (b - a + 1))); for (let i = 0; i < 900 && ut.length < n; i++) { const a = Array.from({ length: k }, (_, j) => [r(1, j ? 2 : 3), r(0, 1) ? 'h' : 'v']), side = r(0, 1) ? 'h' : 'v', m = kulje(sted, s, a, side); if (!m || sett.has(m[0])) continue; sett.add(m[0]); ut.push([reitti(a, side), m[0]]); } if (ut.length < n) throw new Error('too few routes'); return ut; };
/** the table of the kit; an empty cell '' gets lines to write on */
const tabell = (head, rows, b, o = {}) => { const w = b.map((x) => (x * (W - (b.length - 1) * 8)) / b.reduce((a, c) => a + c, 0)); return D.tabell(head, rows.map((r) => r.map((c, i) => (c === '' ? { html: X.lines(o.n || 1, { w: w[i], h: o.h || 47 }) } : c))), b, o); };
/** the share of copy v: n things of a mixed list; five copies share nothing when the list holds 5n things (jako.vaje collects the lists that are too short) */
const jako = (list, v, n, salt = 's') => { if (jako.vaje && list.length < 5 * n) jako.vaje.push([salt, list.length, 5 * n, String(list[0]).slice(0, 40)]); return X.rot(X.deal(list, 99, 1, salt), ((v - 1) * n) % list.length).slice(0, n); };
module.exports = { D, jako, tabell, pylvaat, ruudukko, ympyrat, kartta, kulje, reitit };
