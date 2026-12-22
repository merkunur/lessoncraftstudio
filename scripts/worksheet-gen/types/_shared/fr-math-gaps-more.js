/**
 * fr-math-gaps-more.js — the parts the CE1 and CE2 pages of Batch fr-math-gaps share: fractions one above the other,
 * true/false rows, fraction bars, timelines, a town plan with streets, a school corridor, place-value tables.
 */
'use strict';
const M = require('./fr-math-gaps-kit.js');
const { X, D, T, W, NB, esc, box, sec, row, col, card, num, grid, pick, tx, eq, note } = M;
const { svg, rect, circ, line, poly, txt, C } = D, INK = T.ink;
const flex = '<span style="flex:1"></span>', open = (h) => `<div data-lc-open="1">${h}</div>`;
const soft = (h) => h.replace('style="', 'data-fm-soft="1" style="');

/** a / b as one HTML part; a part in [ ] is a box to fill in */
function frac(a, b, calc, fs = 20) {
  const part = (s) => { const m = /^\[(.*)\]$/.exec(s); return m ? X.ans(m[1], { w: Math.max(38, 22 + m[1].length * 11), h: 30, calc, keyText: m[1] }) : `<span class="fr-t" data-fr-glued="1" style="font-size:${fs}px;line-height:${Math.round(fs * 1.15)}px">${esc(s)}</span>`; };
  const pa = part(a), pb = part(b);
  if (/^\[/.test(a) && /^\[/.test(b) && Array.isArray(X.page().keys)) { const l = X.page().keys; l.pop(); l[l.length - 1][1] = `${a}/${b}`.replace(/[[\]]/g, ''); }   // the key names the fraction, not two numbers
  else if (/^\[/.test(a + b) && Array.isArray(X.page().keys)) { const l = X.page().keys; l[l.length - 1][1] = `${a}/${b}`.replace(/[[\]]/g, ''); }
  if (/^\[/.test(a) && a.replace(/\D/g, '') === b.replace(/\D/g, '') && Array.isArray(X.page().keys)) { const l = X.page().keys; l[l.length - 1][1] += ', c’est 1'; }
  return `<span data-dk-box data-fm-frac="${esc(`${a}/${b}`.replace(/[[\]]/g, ''))}" style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;margin:0 4px">${pa}<span style="display:block;align-self:stretch;min-width:22px;height:2.4px;background:${INK}"></span>${pb}</span>`;
}
/** a line with fractions: '3/5 + [1]/5 = 4/5' (the same line is what the gate computes) */
function fq(s1, o = {}) {
  const s = s1.replace(/ = … = /, ' = '), wide = `<span data-lc-open="1" data-dk-box style="display:inline-block;width:92px;height:26px;border-bottom:2px dotted ${T.inkSoft}"></span>`;
  const fs = o.fs || 20, calc = `${o.calc || 'eq'}:${s}`; X.page().printed.push(s.replace(/\[[^\]]*\]/g, '…'));
  return `<span data-dk-box data-fr-whole="${esc(s.replace(/[[\]]/g, ''))}" style="display:inline-flex;align-items:center">${s1.split(/((?:\[[^\]]*\]|\d+)\/(?:\[[^\]]*\]|\d+)|\[[^\]]*\])/).map((b) => { const f = /^(\[[^\]]*\]|\d+)\/(\[[^\]]*\]|\d+)$/.exec(b), m = /^\[(.*)\]$/.exec(b); return f ? frac(f[1], f[2], calc, fs) : m ? `<span style="padding:0 4px;display:flex">${X.ans(m[1], { w: Math.max(40, 22 + m[1].length * 12), h: 34, calc, keyText: m[1] })}</span>` : b ? `<span class="fr-t" data-fr-glued="1" style="font-size:${fs}px;line-height:26px;white-space:pre">${b.split('…').map((z) => esc(M.ty(z))).join(`</span>${wide}<span class="fr-t" data-fr-glued="1" style="font-size:${fs}px;line-height:26px;white-space:pre">`)}</span>` : ''; }).join('')}</span>`;
}
const fqs = (list, o = {}) => { const c = o.cols || 2, w = Math.floor((W - (c - 1) * 9) / c); return grid(list.map((s, i) => card(`${o.bare ? '' : num(i)}${o.pre ? o.pre(i) : ''}${fq(s, o)}`, { w, h: o.rh || 76, pad: '3px 11px' })), c, 8); };
/** a bar of n equal parts, parts = colours per part (or null) */
const bar = (n, parts, w = 250, h = 34) => svg(w + 4, h + 4, Array.from({ length: n }, (_, i) => rect(2 + i * w / n, 2, w / n, h, { f: parts[i] || '#FFFFFF', w: 1.8 })).join(''), `data-fm-bar="${n}:${parts.filter(Boolean).length}"`);
const fill = (n, l) => { const o = []; for (const [k, c] of l) for (let i = 0; i < k; i++) o.push(c); while (o.length < n) o.push(null); return o; };
const BL = '#8FB4E3', RO = '#F0A69A', GR = '#A9D3A4', YE = '#F6D77A';
/** true or false: rows [sentence, 1 | 0]; sentences with fractions as '3/5' when o.frac */
const vf = (list, o = {}) => col(list.map(([s, k], i) => card(`${num(i)}${o.frac ? fq(s, { calc: 'vfx', fs: 18 }) : tx(s, o.fs || 18)}${flex}${pick(['vrai', 'faux'], k ? 0 : 1, { fs: 16, h: 32, pad: 10, calc: `${o.calc || 'vf'}:${s}` })}`, { h: o.rh || 46, pad: '3px 12px' })), o.gap || 7);
/** rows of sentences with boxes, one below the other */
const lines = (list, o = {}) => col(list.map((s, i) => card(`${num(i)}${eq(s, { fs: 18, ...o })}`, { h: o.rh || 50, pad: '3px 12px' })), o.gap || 7);

/** hours on a line: from, to in minutes; ticks every quarter of an hour; an arc between the two */
const hm = (m) => { const h = Math.floor(m / 60), r = m % 60; return `${h} h${r ? ` ${r < 10 ? '0' + r : r}` : ''}`; };
const dur = (m) => { const h = Math.floor(m / 60), r = m % 60; return [h ? `${h} h` : '', r ? `${r} min` : ''].filter(Boolean).join(' '); };
function timeline(a, b, o = {}) {
  const w = o.w || 560, h0 = Math.floor(a / 60), h1 = Math.max(Math.ceil(b / 60), h0 + 1), U = (w - 44) / ((h1 - h0) * 60), P = (m) => 22 + (m - h0 * 60) * U, y = o.arc === false ? 14 : 40; let q = line(12, y, w - 8, y) + poly([[w - 2, y], [w - 12, y - 5], [w - 12, y + 5]], { f: INK, w: 1 });
  const st = (h1 - h0) <= 4 ? 15 : 30; for (let m = h0 * 60; m <= h1 * 60; m += st) { const H = m % 60 === 0; q += line(P(m), y - (H ? 8 : 4), P(m), y + (H ? 8 : 4), { w: H ? 2.2 : 1.3 }); if (H) q += txt(P(m), y + 20, `${m / 60}\u00a0h`, 14); }
  if (o.arc !== false) q += `<path d="M${P(a)} ${y - 6} Q${(P(a) + P(b)) / 2} ${y - 42} ${P(b)} ${y - 6}" fill="none" stroke="${C.blueD}" stroke-width="2.6"/>` + [a, b].map((m) => circ(P(m), y, 5, { f: C.red, c: C.redD })).join('');
  return svg(w, y + 32, q, `data-fm-time="${a}-${b}"`);
}
/** a place-value table with a number in it: heads such as ['centaines','dizaines','unités'] */
const pvt = (heads, rows, o = {}) => M.table([heads, ...rows], heads.map(() => o.w || 92), { h: o.h || 34, hh: 30, fs: o.fs || 17 });

/** a quarter with streets: 4 × 3 blocks, names of streets, a building in each block; path along the crossings */
const VS = ['rue des Lilas', 'rue du Moulin', 'rue du Château', 'rue des Écoles', 'rue de la Poste', 'rue du Pont'], HS = ['avenue de la Gare', 'rue du Stade', 'rue de la Mairie', 'avenue des Tilleuls'];
const BATS = [['l’école', '#F6D77A'], ['la mairie', '#F0C3B8'], ['la boulangerie', '#EBD3AE'], ['la piscine', '#BFDDF0'], ['le parc', '#BFE0B6'], ['la gare', '#D9D2C6'], ['la bibliothèque', '#E0CDEB'], ['le stade', '#CDE5BF'], ['le musée', '#F3D9B0'], ['la poste', '#F6E08A'], ['la pharmacie', '#C9E8DA'], ['le cinéma', '#E7C4D4'], ['l’hôpital', '#E3ECF2'], ['le marché', '#F8D2A4']];
const T0 = { cols: 4, rows: 3, bw: 132, bh: 70, st: 42 };
/** a street name on two short lines, to be read from the side */
const street = (s) => { const k = s.lastIndexOf(' '); return txt(0, -8, s.slice(0, k), 13.5) + txt(0, 9, s.slice(k + 1), 13.5); };
function town(bs, vs, hs, o = {}) {
  const { cols, rows, bw, bh, st } = { ...T0, ...o.size }, w = cols * bw + (cols - 1) * st + 8, h = rows * bh + (rows - 1) * st + 8; let q = rect(1, 1, w - 2, h - 2, { f: '#EDEAE3', c: '#B8B1A7', r: 8 });
  const cx = (c) => 4 + (c + 1) * bw + c * st + st / 2, cy = (r) => 4 + (r + 1) * bh + r * st + st / 2;
  bs.forEach((b, i) => { const c = i % cols, r = Math.floor(i / cols), x = 4 + c * (bw + st), y = 4 + r * (bh + st); if (!b) { q += rect(x + 4, y + 4, bw - 8, bh - 8, { f: '#FFFFFF', c: C.redD, w: 2, dash: '5 4', r: 6 }) + txt(x + bw / 2, y + bh / 2 + 1, '?', 26, { fill: C.redD }); return; } q += rect(x + 4, y + 4, bw - 8, bh - 8, { f: b[1], c: INK, w: 1.8, r: 6 }); const s = b[0].replace(/^l’|^la |^le /, ''); q += txt(x + bw / 2, y + bh / 2 + 1, s, 16); });
  for (let c = 0; c < cols - 1; c++) q += `<g transform="translate(${cx(c)} ${4 + bh * 0.5}) rotate(-90)">${street(vs[c])}</g>` + `<g transform="translate(${cx(c)} ${4 + (rows - 1) * (bh + st) + bh * 0.5}) rotate(-90)">${street(vs[c])}</g>`;
  for (let r = 0; r < rows - 1; r++) q += txt(4 + bw * 0.5, cy(r) + 1, hs[r], 13.5) + txt(w - 4 - bw * 0.5, cy(r) + 1, hs[r], 13.5);
  if (o.path) q += `<polyline points="${o.path.map(([c, r]) => `${cx(c)},${cy(r)}`).join(' ')}" fill="none" stroke="${C.red}" stroke-width="4" stroke-dasharray="8 5"/>`;
  return svg(w, h, q, `data-fm-town="${bs.map((b) => (b ? b[0] : '?')).join('|')}" data-fm-vs="${vs.join('|')}" data-fm-hs="${hs.join('|')}"`);
}
/** a school corridor: rooms above and below, the entrance on the left */
function corridor(up, down, o = {}) {
  const w = W, n = up.length, rw = (w - 62) / n, H = o.h || 92, ch = 54, mk = (l, y) => l.map((r, i) => { const x = 56 + i * rw, s = String(r).split('|'); return rect(x, y, rw, H, { f: r ? '#FBF3E4' : '#FFFFFF', w: 2.2 }) + (r ? s.map((q, j) => txt(x + rw / 2, y + H / 2 + (j - (s.length - 1) / 2) * 18, q, 15)).join('') : txt(x + rw / 2, y + H / 2, '?', 28, { fill: C.redD })) + rect(x + rw / 2 - 13, (y < 20 ? y + H : y) - 4, 26, 8, { f: '#FFFFFF', c: C.redD, w: 2 }); }).join('');
  return svg(w, 2 * H + ch + 6, rect(3, 3 + H, w - 9, ch, { f: '#F1EEE7', c: 'none', w: 0 }) + mk(up, 3) + mk(down, 3 + H + ch) + `<path d="M6 ${3 + H + ch / 2} H40 M30 ${H + ch / 2 - 6} L42 ${3 + H + ch / 2} L30 ${H + ch / 2 + 12}" fill="none" stroke="${C.grnD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + txt(27, H + ch / 2 - 18, 'entrée', 13) + txt(w / 2 + 28, 3 + H + ch / 2, 'couloir', 15, { fill: T.teal }), `data-fm-up="${up.join(';')}" data-fm-down="${down.join(';')}"`);
}
module.exports = { frac, fq, fqs, bar, fill, BL, RO, GR, YE, vf, lines, hm, dur, timeline, pvt, VS, HS, BATS, town, corridor, flex, open, soft };
