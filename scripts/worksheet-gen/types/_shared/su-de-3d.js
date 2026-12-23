/**
 * su-de-3d.js — the factory of Batch DE-SU-D (German Sachunterricht Klasse 3, Daily Teaching System, 2026-12-17): the
 * German-only pages for the Klasse-3 NEEDS rows de-su-26 … de-su-72 of
 * docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md, and the German twins of four US-shaped English types
 * (G3-586 inches, G3-589 °F, G3-591 °F/inches, G3-617 a US map).
 *
 * One engine, every word and fact in data/sach/su-de-3d*.js. A page is a list of parts (a heading and a body each):
 *   sort   sentences into 2-4 columns (one tick per row)          match  left cards to right cards (a line)
 *   order  sentence cards numbered in the right order               tf     richtig / falsch rows
 *   ask    a question with options (exactly one right)              multi  tick every right word (several right)
 *   fill   a sentence with a box for a number or a word             write  writing lines (the child's own part)
 *   draw   a box to draw in (the child's own part)                  custom a drawing in code with its own items
 * The engine measures the parts (fixed card heights, lines of text at 8.9 px a letter of 17 px) and spreads the rest of
 * the body over the rows, so every page stacks to 620-740 px; three levels that are three different pages; the order of
 * every closed answer is drawn (balanced columns, copy-dependent permutations, shuffled options), never a pattern.
 * Built on the kit of batch SU-1 (su-de-1-kit.js) and its in-page checks. Gate: qa/verify-de-su-d.js.
 */
'use strict';
const DK = require('./dk-kinder.js');
const S = require('./su-de-1-kit.js');
const D = require('../../data/sach/su-de-3d.js');

const K = S.K, W = S.W, esc = S.esc;
const GAP = 10, CPX = 8.9;
const lines = (s, w) => Math.max(1, Math.ceil((String(s).length * CPX) / Math.max(40, w)));
const headH = (q) => Math.max(26, Math.ceil((String(q).length * 9.7) / (W - 46)) * 22 + 4);
const OWN = 'Der eigene Teil des Kindes';
/** the Lösung line of numbered pairs; an answer brings no stop of its own into the line (review 2026-12-17: no «..», «?.», «!.», «.;») */
const keyLine = (pairs) => {
  const parts = pairs.map(([a, b], i) => `${i + 1}. ${a}${/[.?!:]$/.test(a) ? ' –' : ':'} ${String(b).replace(/\s*[.;]+$/, '')}`);
  const line = parts.reduce((acc, x, i) => (i ? acc + (/[?!]$/.test(parts[i - 1]) ? ' ' : '; ') + x : x), '');
  return /[.?!]$/.test(line) ? line : line + '.';
};

/* ---------------------------------------------------------------- drawing helpers */
/** n entries of a pool, never all one key, never a pattern of keys (n >= 5) */
function balanced(rng, pool, n, keyOf, need = 2) {
  for (let t = 0; t < 600; t++) {
    const s = rng.shuffle(pool.slice()).slice(0, n);
    const ks = s.map(keyOf);
    if (new Set(ks).size < Math.min(need, n)) continue;
    if (n >= 5 && K.patterned(ks.map((k) => k === ks[0]))) continue;
    if (n >= 5 && ks.every((k, i) => !i || k !== ks[i - 1])) continue;
    return s;
  }
  throw new Error('su-de-3d: no balanced draw');
}
/** n entries of a pool, every key at least once where the pool allows, in a drawn order */
function covering(rng, pool, n, keyOf) {
  const keys = [...new Set(pool.map(keyOf))];
  for (let t = 0; t < 600; t++) {
    const s = rng.shuffle(pool.slice()).slice(0, n);
    if (new Set(s.map(keyOf)).size >= Math.min(keys.length, n)) return s;
  }
  throw new Error('su-de-3d: no covering draw');
}
function tfPick(rng, bank, n) {
  for (let t = 0; t < 400; t++) {
    const s = rng.shuffle(bank.slice()).slice(0, n);
    if (n >= 2 && new Set(s.map((x) => x[1])).size < 2) continue;
    if (n >= 4 && K.patterned(s.map((x) => x[1]))) continue;
    return s;
  }
  throw new Error('su-de-3d: no richtig/falsch draw');
}
const optWidth = (opts) => Math.min(W - 40, Math.max(110, Math.max(...opts.map((o) => String(o).length)) * 9.6 + 56));

/* ---------------------------------------------------------------- the parts: prep(spec, rng, lv) -> { rows, grow, render(d) -> { html, h }, key, own, meta } */
const PARTS = {};

PARTS.sort = (p, rng) => {
  const keyOf = (x) => x.k;
  const items = p.cover ? covering(rng, p.pool, p.n, keyOf) : balanced(rng, p.pool, p.n, keyOf, p.need || 2);
  const colW = p.colW || Math.min(132, Math.max(86, Math.max(...p.cols.map((c) => c.length)) * 9 + 22));
  const leftW = W - 28 - p.cols.length * colW;
  const longHead = p.cols.some((c) => c.length * 9 > colW - 8);
  const hh = longHead ? 58 : 44;
  const base = Math.max(46, Math.max(...items.map((x) => lines(x.t, leftW - 12))) * 22 + 16);
  return {
    rows: items.length, grow: true,
    render: (d) => ({ html: S.sortTable({ cols: p.cols, rows: items.map((x) => ({ text: x.t, key: x.k })), colW, rowH: base + d, headH: hh, gap: 6, id: p.id }), h: hh + items.length * (base + d + 6) }),
    key: keyLine(items.map((x) => [x.t, p.cols[x.k]])), meta: items.map((x) => x.t),
  };
};

PARTS.match = (p, rng) => {
  const items = rng.shuffle(p.pairs.slice()).slice(0, p.n);
  const n = items.length, perm = S.mix(rng, n);
  const lw = p.lw || 250, rw = p.rw || 340;
  const base = Math.max(48, Math.max(...items.map((x) => Math.max(lines(x.l, lw - 50), lines(x.r, rw - 50)))) * 22 + 16);
  const rights = perm.map((i) => ({ text: items[i].r, long: true, key: items[i].r }));
  const key = items.map((_, i) => perm.indexOf(i));
  return {
    rows: n, grow: true,
    render: (d) => ({ html: S.matchBoard({ lefts: items.map((x) => ({ text: x.l, long: true })), rights, key, cardW: lw, rightW: rw, cardH: base + d, gap: 8, id: p.id }), h: n * (base + d) + (n - 1) * 8 }),
    key: keyLine(items.map((x) => [x.l, x.r])), meta: items.map((x) => x.l),
  };
};

PARTS.order = (p, rng) => {
  let steps = p.steps.slice();
  if (p.n && p.n < steps.length) { const keep = new Set(rng.shuffle(steps.map((_, i) => i)).slice(0, p.n)); steps = steps.filter((_, i) => keep.has(i)); }
  const n = steps.length, perm = S.mix(rng, n);
  const base = Math.max(46, Math.max(...steps.map((s) => lines(s, W - 110))) * 22 + 14);
  const render = (d) => ({
    html: `<div style="display:flex;flex-direction:column;gap:6px">` + perm.map((si, i) => K.card(
      `<div data-c3-item="${p.id}${i + 1}" data-c3-key="${si + 1}" style="display:flex">${S.numBox(38)}</div><div style="flex:1;display:flex;align-items:center">${S.sent(steps[si], W - 110)}</div>`,
      W, base + d, '', 'display:flex;align-items:center;gap:14px;padding:0 14px;')).join('') + '</div>',
    h: n * (base + d) + (n - 1) * 6,
  });
  return { rows: n, grow: true, render, key: 'Die richtige Reihenfolge: ' + steps.map((s, i) => `${i + 1}. ${s}`).join(' '), meta: perm.map((i) => steps[i]) };
};

PARTS.tf = (p, rng) => {
  const rows = tfPick(rng, p.bank, p.n);
  const sw = W - 32 - 240 - 20;
  const base = Math.max(46, Math.max(...rows.map(([s]) => lines(s, sw))) * 22 + 14);
  return {
    rows: rows.length, grow: true,
    render: (d) => ({ html: S.tfRows({ rows, rowH: base + d, gap: 6, id: p.id }), h: rows.length * (base + d) + (rows.length - 1) * 6 }),
    key: keyLine(rows.map(([s, r]) => [s, r ? 'richtig' : 'falsch'])), meta: rows.map(([s]) => s),
  };
};

PARTS.ask = (p, rng) => {
  const items = (p.keepOrder ? p.items.slice(0, p.n || p.items.length) : rng.shuffle(p.items.slice()).slice(0, p.n || p.items.length));
  const built = items.map((it) => ({ ...it, opts: rng.shuffle(it.opts.slice()) }));
  // an item may carry a drawing (it.svg, it.svgW x it.svgH): the drawing sits left, the question and options right
  const sizes = built.map((it) => {
    const aw = (it.svg ? W - 28 - it.svgW - 16 : W - 28);
    const ow = it.optW || p.optW || optWidth(it.opts);
    const per = Math.max(1, Math.floor((aw + 14) / (ow + 14))), orow = Math.ceil(it.opts.length / per);
    const ql = lines(it.q, aw - 16);
    return { ow, aw, h: Math.max(it.svg ? it.svgH + 12 : 0, 16 + ql * 22 + 8 + orow * 34 + (orow - 1) * 8) };
  });
  const body = (it, i) => `${S.sent(it.q, sizes[i].aw - 16)}<div data-c3-item="${p.id}${i + 1}" data-c3-key="${esc(it.right)}" style="display:flex;flex-wrap:wrap;gap:8px 14px">${it.opts.map((o) => `<div style="width:${sizes[i].ow}px">${K.opt(o, o === it.right, '', 24)}</div>`).join('')}</div>`;
  const render = (d) => ({
    html: `<div style="display:flex;flex-direction:column;gap:6px">` + built.map((it, i) => (it.svg
      ? K.card(`${it.svg}<div style="display:flex;flex-direction:column;justify-content:center;gap:8px;width:${sizes[i].aw}px">${body(it, i)}</div>`, W, sizes[i].h + d, '', 'display:flex;align-items:center;gap:16px;padding:6px 14px;')
      : K.card(body(it, i), W, sizes[i].h + d, '', 'display:flex;flex-direction:column;justify-content:center;gap:8px;padding:6px 14px;'))).join('') + '</div>',
    h: sizes.reduce((a, s) => a + s.h + d, 0) + (built.length - 1) * 6,
  });
  return { rows: built.length, grow: true, render, key: keyLine(built.map((it) => [it.q, it.right])), meta: built.map((it) => it.q) };
};

PARTS.multi = (p, rng) => {
  const r = rng.shuffle(p.pool.filter((x) => x.right)).slice(0, p.nr), w = rng.shuffle(p.pool.filter((x) => !x.right)).slice(0, p.nw);
  const items = K.shuffleUnpatterned(rng, r.concat(w), (x) => x.right);
  const cols = p.cols || 3, cw = Math.floor((W - (cols - 1) * 10) / cols);
  const rowsN = Math.ceil(items.length / cols);
  const base = Math.max(46, Math.max(...items.map((x) => lines(x.de, cw - 56))) * 22 + 12);
  const render = (d) => ({
    html: `<div data-c3-item="${p.id}" data-c3-multi="1" data-c3-key="${items.map((x) => (x.right ? 1 : 0)).join('')}" style="display:flex;flex-wrap:wrap;gap:8px 10px;width:${W}px">` +
      items.map((x) => K.card(`<div style="display:flex;align-items:center;gap:8px">${S.tickOpt(x.de, x.right, 24)}${S.sent(x.de, cw - 56)}</div>`, cw, base + d, '', 'display:flex;align-items:center;padding:0 12px;')).join('') + '</div>',
    h: rowsN * (base + d) + (rowsN - 1) * 8,
  });
  return { rows: rowsN, grow: true, render, key: `Anzukreuzen: ${r.map((x) => x.de).join(', ')}. Nicht anzukreuzen: ${w.map((x) => x.de).join(', ')}.`, meta: items.map((x) => x.de) };
};

PARTS.fill = (p, rng) => {
  const items = p.keepOrder ? p.items.slice(0, p.n || p.items.length) : rng.shuffle(p.items.slice()).slice(0, p.n || p.items.length);
  const bw = p.boxW || 96, uw = items.some((x) => x.unit) ? 48 : 0, tw = W - 40 - bw - 20 - uw;
  const base = Math.max(48, Math.max(...items.map((x) => lines(x.t, tw))) * 22 + 14);
  const render = (d) => ({
    html: `<div style="display:flex;flex-direction:column;gap:6px">` + items.map((x, i) => K.card(`<div style="flex:1;display:flex;align-items:center">${S.sent(x.t, tw)}</div><div data-c3-item="${p.id}${i + 1}" data-c3-key="${esc(x.a)}" style="display:flex;align-items:center;gap:6px"><div class="s1-numbox" data-dk-box data-s1-num="1" style="width:${bw}px;height:38px"></div>${x.unit ? `<span class="s1-word" data-dk-box>${esc(x.unit)}</span>` : ''}</div>`,
      W, base + d, '', 'display:flex;align-items:center;gap:14px;padding:0 14px;')).join('') + '</div>',
    h: items.length * (base + d) + (items.length - 1) * 6,
  });
  return { rows: items.length, grow: true, render, key: keyLine(items.map((x) => [x.t, x.a + (x.unit ? ' ' + x.unit : '')])), meta: items.map((x) => x.t) };
};

PARTS.write = (p) => {
  const n = p.lines || 2;
  const frame = p.frame ? `<div style="width:${W}px">${S.sent(p.frame, W - 10)}</div>` : '';
  const fh = p.frame ? lines(p.frame, W - 10) * 22 + 6 : 0;
  return { rows: 0, grow: false, render: () => ({ html: frame + K.writeRows(n, W, 44, 6), h: fh + n * 44 + (n - 1) * 6 + (p.frame ? 6 : 0) }), own: p.own, meta: [] };
};

PARTS.draw = (p) => ({ rows: 0, grow: false, stretch: true, render: (d, extra = 0) => ({ html: K.drawBox(W, p.h + extra, p.lab || ''), h: p.h + extra }), own: p.own, meta: [] });

PARTS.custom = (p, rng, lv) => {
  const out = p.make(rng, lv, ART);
  return { rows: 0, grow: false, render: () => ({ html: out.html, h: out.h }), key: out.key, own: out.own, meta: out.meta || [], slots: out.slots };
};

/* ---------------------------------------------------------------- drawings in code (svg, no text a child must read below 14 px) */
const svgText = (x, y, s, size = 15, anchor = 'middle', weight = 700, fill = '#3A3530') => `<text x="${x}" y="${y}" font-family="Nunito, sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;
const ART = {
  svgText,
  /** a bar chart grid: columns with labels, an axis 0..max with a line every step; bars (filled) or empty for the child */
  barChart({ labels, values = null, max, step, unit, w = W, h = 230, fill = '#F2784B', axisLabel = '', labelEvery = step }) {
    const left = 58, bottom = 34, top = axisLabel.length > 3 ? 32 : 14, /* a long word over the axis (Münzen) never lies on the top number */ cw = (w - left - 12) / labels.length, ph = h - bottom - top;
    let g = '';
    for (let v = 0; v <= max; v += step) { const y = top + ph - (v / max) * ph; g += `<line x1="${left}" y1="${y}" x2="${w - 8}" y2="${y}" stroke="${v === 0 ? '#3A3530' : v % labelEvery === 0 && labelEvery !== step ? '#8A8276' : '#C8BFAE'}" stroke-width="${v === 0 ? 2 : 1}"/>` + (v % labelEvery === 0 ? svgText(left - 8, y + 5, String(v), 14, 'end', 700) : ''); }
    labels.forEach((l, i) => {
      const x = left + i * cw;
      if (values) { const v = values[i], bh = (v / max) * ph; g += `<rect x="${x + cw * 0.18}" y="${top + ph - bh}" width="${cw * 0.64}" height="${bh}" fill="${fill}" stroke="#3A3530" stroke-width="1.5"/>`; }
      else g += `<rect x="${x + cw * 0.18}" y="${top}" width="${cw * 0.64}" height="${ph}" fill="none" stroke="#8A8276" stroke-width="1" stroke-dasharray="4 4"/>`;
      g += svgText(x + cw / 2, h - 12, l, 14, 'middle', 700);
    });
    if (axisLabel) g += svgText(8, 12, axisLabel, 14, 'start', 800);
    return `<svg data-c3-figure="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  },
  /** a ruler 0..n cm with a paper clip at a mark (pos in cm, halves allowed) and the magnet at 0 */
  ruler({ n = 10, pos = null, w = W - 40, h = 92 }) {
    const x0 = 70, cm = (w - x0 - 20) / n; let g = `<rect x="${x0 - 6}" y="40" width="${n * cm + 12}" height="34" rx="4" fill="#FBF3E4" stroke="#3A3530" stroke-width="1.5"/>`;
    for (let i = 0; i <= n * 2; i++) { const x = x0 + (i / 2) * cm; g += `<line x1="${x}" y1="40" x2="${x}" y2="${i % 2 ? 50 : 56}" stroke="#3A3530" stroke-width="1.5"/>`; if (i % 2 === 0) g += svgText(x, 70, String(i / 2), 14); }
    g += `<rect x="8" y="34" width="50" height="22" fill="#F2784B" stroke="#3A3530"/><rect x="8" y="56" width="50" height="22" fill="#146B5E" stroke="#3A3530"/>` + svgText(33, 50, 'N', 14, 'middle', 800, '#FFFFFF') + svgText(33, 72, 'S', 14, 'middle', 800, '#FFFFFF');
    if (pos != null) { const x = x0 + pos * cm; g += `<path d="M${x - 9} 12 h18 a5 5 0 0 1 0 10 h-14 a3 3 0 0 0 0 6 h12" fill="none" stroke="#8A8276" stroke-width="2.5"/><line x1="${x}" y1="28" x2="${x}" y2="40" stroke="#F2784B" stroke-width="2.5"/>`; }
    return `<svg data-c3-figure="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  },
  /** a seesaw: a beam of 2*n places on a pivot, blocks stacked at places (left: negative, right: positive) */
  seesaw({ n = 4, left, right, w = 300, h = 120, tilt = 0 }) {
    const cx = w / 2, by = 78, step = (w - 40) / (2 * n);
    let g = `<polygon points="${cx - 16},${by + 34} ${cx + 16},${by + 34} ${cx},${by + 4}" fill="#8A8276" stroke="#3A3530" stroke-width="1.5"/>`;
    g += `<g transform="rotate(${tilt} ${cx} ${by})"><rect x="16" y="${by - 4}" width="${w - 32}" height="8" fill="#C8BFAE" stroke="#3A3530" stroke-width="1.5"/>`;
    for (let i = 1; i <= n; i++) for (const s of [-1, 1]) g += `<line x1="${cx + s * i * step}" y1="${by + 4}" x2="${cx + s * i * step}" y2="${by + 10}" stroke="#3A3530" stroke-width="1.5"/>`;
    const stack = (place, count, col) => { let s = ''; for (let k = 0; k < count; k++) s += `<rect x="${cx + place * step - 11}" y="${by - 4 - (k + 1) * 18}" width="22" height="18" fill="${col}" stroke="#3A3530" stroke-width="1.5"/>`; return s; };
    g += stack(-left.at, left.count, '#146B5E') + stack(right.at, right.count, '#F2784B') + '</g>';
    return `<svg data-c3-figure="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  },
  /** the fire triangle with three blank sides (A, B, C) */
  fireTriangle({ w = 300, h = 200 }) {
    const p = [[w / 2, 18], [w - 40, h - 22], [40, h - 22]];
    let g = `<polygon points="${p.map((q) => q.join(',')).join(' ')}" fill="#FBE3D8" stroke="#F2784B" stroke-width="5" stroke-linejoin="round"/>`;
    g += `<path d="M${w / 2} ${h - 56} c-18 -16 -6 -34 0 -48 c10 16 22 26 0 48 z" fill="#F2784B" stroke="#F2784B" stroke-width="2"/>`;
    g += svgText(w / 4 + 2, h / 2 - 6, 'A', 18, 'middle', 800) + svgText(w * 3 / 4 - 2, h / 2 - 6, 'B', 18, 'middle', 800) + svgText(w / 2, h - 2, 'C', 18, 'middle', 800);
    return `<svg data-c3-figure="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  },
  /** a compass rose: the four main directions, some written (shown), some blank (a box) */
  compass({ shown, w = 230, h = 230 }) {
    const c = w / 2, r = 70; const pos = { N: [c, c - r - 24], O: [c + r + 26, c + 6], S: [c, c + r + 34], W: [c - r - 26, c + 6] };
    let g = `<circle cx="${c}" cy="${c}" r="${r}" fill="#FFFFFF" stroke="#3A3530" stroke-width="2"/>`;
    g += `<polygon points="${c},${c - r + 6} ${c + 12},${c} ${c},${c + r - 6} ${c - 12},${c}" fill="#C8BFAE" stroke="#3A3530"/><polygon points="${c},${c - r + 6} ${c + 12},${c} ${c - 12},${c}" fill="#F2784B" stroke="#3A3530"/>`;
    g += `<polygon points="${c - r + 6},${c} ${c},${c - 12} ${c + r - 6},${c} ${c},${c + 12}" fill="none" stroke="#3A3530"/>`;
    for (const [k, [x, y]] of Object.entries(pos)) g += shown.includes(k) ? svgText(x, y, k, 20, 'middle', 800) : `<rect x="${x - 16}" y="${y - 20}" width="32" height="28" rx="4" fill="#FFFFFF" stroke="#3A3530" stroke-width="1.5"/>`;
    return `<svg data-c3-figure="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  },
  /** the outline of Germany (Natural Earth 110 m) with labelled points [{lon, lat, label}] */
  germany({ points, w = 250 }) {
    const O = require('../../data/sach/de-outline.js');
    const s = w / O.header.w, h = Math.round(O.header.h * s);
    let g = `<g transform="scale(${s})"><path d="${O.outline}" fill="#DDEBE8" stroke="#3A3530" stroke-width="${2 / s}"/></g>`;
    for (const p of points) { const [x, y] = O.project(p.lon, p.lat); g += `<circle cx="${x * s}" cy="${y * s}" r="6" fill="#F2784B" stroke="#3A3530" stroke-width="1.5"/>` + svgText(x * s + (p.dx || 10), y * s + 5, p.label, 15, p.dx && p.dx < 0 ? 'end' : 'start', 800); }
    return `<svg data-c3-map="1" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
  },
};

/* ---------------------------------------------------------------- the page */
/** the copy (1, 2, 3 …) of the page being built: a type that must not print one key order on every copy reads it (G3-422) */
let COPY = 1;
const copyNo = () => COPY;
function buildPage(T, lv, rng) {
  const list = typeof T.levels === 'function' ? T.levels(lv, rng) : T.levels[lv];
  if (!list) throw new Error(`su-de-3d ${T.mode}: no level ${lv}`);
  const built = list.map((p, i) => ({ p, n: i + 1, b: PARTS[p.kind]({ id: p.id || 'p' + (i + 1) + '-', ...p }, rng, lv) }));
  const nat = built.reduce((a, x) => a + headH(x.p.q) + x.b.render(0).h, 0) + GAP * (2 * built.length - 1);
  const target = T.target || 684;
  let d = 0, extra = 0;
  if (nat < target) {
    const rows = built.reduce((a, x) => a + (x.b.grow ? x.b.rows : 0), 0);
    d = rows ? Math.min(T.maxGrow || 40, Math.floor((target - nat) / rows)) : 0;
    extra = target - nat - d * rows;
    if (!built.some((x) => x.b.stretch)) extra = 0;
  }
  if (nat > 740) throw new Error(`su-de-3d ${T.mode} L${lv}: the parts stack to ${nat} px (more than 740)`);
  let html = '', given = false;
  for (const x of built) {
    html += S.part(x.n, x.p.q);
    const r = x.b.stretch && !given ? (given = true, x.b.render(d, extra)) : x.b.render(x.b.grow ? d : 0);
    html += r.html;
  }
  const keys = built.filter((x) => x.b.key).map((x) => (built.length > 1 ? `Teil ${x.n}: ` : '') + x.b.key);
  const parts = [];
  if (keys.length) parts.push({ label: 'Lösung', text: keys.join(' ') });
  // one «Der eigene Teil des Kindes» per page, its parts named inside (review 2026-12-17: never the header twice)
  const owns = built.filter((x) => x.b.own).map((x) => (built.length > 1 ? `Teil ${x.n}: ` : '') + x.b.own);
  if (owns.length) parts.push({ label: OWN, text: owns.join(' ') });
  if (T.wissen) parts.push({ label: 'Das Wissen', text: typeof T.wissen === 'function' ? T.wissen(lv) : T.wissen });
  if (T.sogeht) parts.push({ label: 'So geht es', text: typeof T.sogeht === 'function' ? T.sogeht(lv) : T.sogeht });
  if (T.safe) parts.push({ label: 'Sicherheit', text: T.safe });
  if (T.lp) parts.push({ label: 'Lehrplanbezug', text: T.lp, small: true });
  const meta = {}; built.forEach((x) => { if (x.b.meta && x.b.meta.length) meta['p' + x.n] = x.b.meta; });
  const slots = built.flatMap((x) => x.b.slots || []);
  if (slots.length) meta.slots = slots;
  return { html, meta, extraPages: [K.teacherPage(T.title, parts)] };
}

/** in the page: a district map is readable (review 2026-12-17, G3-413/414): no town name touches a drawn line (river, rail,
 *  motorway, sampled along the line with half its stroke), a map symbol or another name; the legend entries stay inside
 *  the frame and apart. Reads [data-maplabel], [data-mapline], [data-mapsym] and [data-legend] (su-de-3d-p3.js). */
function mapVerifyInPage() {
  const out = [];
  for (const svg of document.querySelectorAll('svg[data-c3-map]')) {
    const labels = [...svg.querySelectorAll('text[data-maplabel]')];
    if (!labels.length) continue;
    const W = Number(svg.getAttribute('width'));
    const box = (e, pad = 0) => { const b = e.getBBox(); return { x0: b.x - pad, y0: b.y - pad, x1: b.x + b.width + pad, y1: b.y + b.height + pad }; };
    const meet = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
    const nm = (e) => (e.textContent || '').trim();
    const lines = [...svg.querySelectorAll('[data-mapline]')], syms = [...svg.querySelectorAll('[data-mapsym]')];
    labels.forEach((t, i) => {
      const b = box(t, 1);
      if (b.x0 < 4 || b.x1 > W - 4) out.push(`a map name runs out of the map: "${nm(t)}"`);
      for (const l of lines) {
        const half = Number(l.getAttribute('stroke-width') || 2) / 2, len = l.getTotalLength();
        let hit = false;
        for (let d = 0; d <= len && !hit; d += 2) { const p = l.getPointAtLength(d); hit = p.x >= b.x0 - half && p.x <= b.x1 + half && p.y >= b.y0 - half && p.y <= b.y1 + half; }
        if (hit) out.push(`a map name runs into the ${l.getAttribute('data-mapline')}: "${nm(t)}"`);
      }
      for (const y of syms) if (meet(b, box(y))) out.push(`a map name touches the symbol ${y.getAttribute('data-mapsym')}: "${nm(t)}"`);
      labels.forEach((u, j) => { if (j > i && meet(b, box(u, 1))) out.push(`two map names overlap: "${nm(t)}", "${nm(u)}"`); });
    });
    // a legend entry is measured on screen (every transform applied, its own included), in map units
    const sr = svg.getBoundingClientRect(), k = W / (sr.width || W);
    const sbox = (e) => { const r = e.getBoundingClientRect(); return { x0: (r.left - sr.left) * k, y0: (r.top - sr.top) * k, x1: (r.right - sr.left) * k, y1: (r.bottom - sr.top) * k }; };
    const leg = [...svg.querySelectorAll('[data-legend]')];
    leg.forEach((e, i) => {
      const b = sbox(e);
      if (b.x0 < 0 || b.x1 > W - 2 || b.y1 > Number(svg.getAttribute('height'))) out.push(`a legend entry runs out of the map: "${e.getAttribute('data-legend')}"`);
      leg.forEach((f, j) => { if (j > i && meet(b, sbox(f))) out.push(`two legend entries overlap: "${e.getAttribute('data-legend')}", "${f.getAttribute('data-legend')}"`); });
    });
  }
  return out;
}

function makeSuDe3dType({ id, slug, mode, exerciseType, i18n }) {
  const T = D.TYPES[mode];
  if (!T) throw new Error('su-de-3d: unknown mode ' + mode);
  T.mode = mode;
  return {
    id, slug, gradeBand: 'G3', assetClass: 'icon-placement', exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['de'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n,
    sbMode: mode,
    build({ difficulty: lv, locale }, ctx) {
      const L = String(locale || 'en').slice(0, 2);
      if (L !== 'de') throw new Error(`${id}: printed in German only (no ${locale} page; the type teaches a German Klasse-3 Sachunterricht lesson)`);
      const level = Number(lv) || 2;
      S.startPage(ctx.seedVariant || ctx.variant || 1);
      COPY = Math.max(1, Number(ctx.seedVariant || ctx.variant) || 1);
      const out = buildPage(T, level, ctx.rng);
      return {
        bodyHtml: `<style>${DK.CSS}${S.CSS}[data-dk^="c3-s1-d3-"]>*{flex-shrink:0}</style><div class="dk-root" data-ws-content data-dk="c3-s1-d3-${mode}" data-c3-level="${level}" style="justify-content:flex-start;gap:${GAP}px">${out.html}</div>`,
        meta: { mode, level, ...out.meta },
        extraPages: out.extraPages,
      };
    },
    levelSetWords(meta) { return Object.entries(meta).filter(([k]) => !['mode', 'level', 'slots'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x)); },
    async verify(page) {
      return [].concat(await page.evaluate(DK.dkVerifyInPage), await page.evaluate(S.K.c3VerifyInPage), await page.evaluate(S.s1VerifyInPage), await page.evaluate(mapVerifyInPage));
    },
  };
}

module.exports = { makeSuDe3dType, PARTS, ART, buildPage, lines, headH, mapVerifyInPage, copyNo };
