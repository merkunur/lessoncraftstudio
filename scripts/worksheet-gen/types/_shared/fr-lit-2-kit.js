/**
 * fr-lit-2-kit.js — the page parts of the French CE1 pages of Batch fr-lit-2 (Daily Teaching System, 2026-12-22), on top of the
 * CP kit (fr-lit-1-kit.js, only imported): cursive on Seyès, one right option, teacher page in French.
 *
 * What is added here: typo() (typography of the banks: ’ and the no-break space before ? ! : ; and inside « »), closed exercises in
 * rows (labels, choose, gaps), a text with numbered lines, columns to fill, the page factory. Letters are not greyed any more:
 * a CE1 child has been taught every correspondance (scripts/readers/scope.fr.js, étape 18).
 *
 * v = ctx.seedVariant (the wave gives 1-5 to the five copies of EVERY level): copies walk through the banks, and the place of the
 * first right answer moves on from copy to copy.
 */
'use strict';
const X = require('./fr-lit-1-kit.js');
const { I } = require('../../data/literacy/fr-lit-1-sounds.js');
const { K, T, W, esc } = X;
const NB = '\u00a0';

/* ------------------------------------------------------------------ typography */
const typo1 = (s) => s.replace(/'/g, '’').replace(/ ([?!:;»%])/g, NB + '$1').replace(/« /g, '«' + NB).replace(/^– /, '–' + NB).replace(/(\d) (\d{3})(?!\d)/g, '$1' + NB + '$2');
/** a bank with French typography in every string; keys of objects stay */
const typo = (x) => (typeof x === 'string' ? typo1(x) : Array.isArray(x) ? x.map(typo) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, typo(y)])) : x);

/* ------------------------------------------------------------------ choosing from the banks */
const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) % 1000003; };
const key = (x) => hash(typeof x === 'string' ? x : JSON.stringify(x));
/** k entries for copy v: one fixed order, the copies walk through it (a pool of 2 k entries keeps copies 1 and 2 apart) */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const window = (pool, k, v, salt = 0, max = k) => { const n = pool.length; if (n <= k) return pool.slice(); const at = ((v - 1) * max + Math.floor((v - 1) / (n / gcd(n, max))) + salt) % n; return Array.from({ length: k }, (_, j) => pool[(at + j) % n]); };
const deal = (pool, k, v, salt = '', max = k) => window(pool.slice().sort((a, b) => key(salt + JSON.stringify(a)) - key(salt + JSON.stringify(b)) || key(a) - key(b)), k, v, 0, max);
/** ns[i] entries of kind i, dealt per kind */
const dealKinds = (pools, ns, v, salt = '') => pools.flatMap((p, i) => (ns[i] ? deal(p, ns[i], v, salt).map((x) => [x, i]) : []));
const nth = (list, v) => list[(v - 1) % list.length];
const up = (s) => s.charAt(0).toLocaleUpperCase('fr') + s.slice(1);
/** rows [x, kind] mixed: never three of a kind in a row, no simple run, the first kind moves on from copy to copy */
function mix(rng, rows, kindOf = (x) => x[1]) {
  const kinds = [...new Set(rows.map(kindOf))].sort(), want = kinds[(X.page().v + X.page().sec) % kinds.length]; let best = rows;
  for (let n = 0; n < 200; n++) {
    const l = rng.shuffle(rows.slice()), k = l.map(kindOf); best = l;
    if (n < 120 && k[0] !== want) continue;
    if (n < 160 && k.some((q, i) => i > 1 && q === k[i - 1] && q === k[i - 2])) continue;
    if (n < 140 && kinds.length > 1 && rows.length > 3 && k.filter((q, i) => i && q === k[i - 1]).length > 1) continue;
    if (n < 160 && rows.length > 3 && kinds.length > 1 && k.every((q, i) => q === k[i % kinds.length])) continue;
    return l;
  }
  return best;
}

/* ------------------------------------------------------------------ small parts */
/** a numbered exercise: the header first, so that its items take the right number */
const sec = (title, f) => { const h = X.part(typo1(title)); const b = f(); return `<div style="display:flex;flex-direction:column;gap:7px">${h}${b}</div>`; };
const t = X.t, num = X.num;
const card = (inner, o = {}) => X.card(inner, o.w || W, o.h || 'auto', `gap:${o.gap === undefined ? 9 : o.gap}px;padding:${o.pad || '6px 13px'};${o.style || ''}`);
const cream = (inner, o = {}) => X.cream(inner, o.w || W, o.h || 'auto', `gap:${o.gap === undefined ? 10 : o.gap}px;padding:${o.pad || '8px 14px'};${o.style || ''}`);
const col = (list, gap = 6) => X.col([].concat(list).join(''), gap);
const row = (list, gap = 10, style = '') => X.row([].concat(list).join(''), gap, style);
const grid = (cards, cols, gap = 7) => `<div style="display:grid;grid-template-columns:repeat(${cols},max-content);justify-content:space-between;row-gap:${gap}px;width:${W}px">${cards.join('')}</div>`;
/** the rule or the model of the page, in the cream box; **x** = teal */
const rich = (s) => esc(typo1(s).replace(/(\*\*|__)(\u00a0[:;!?])/g, '$2$1')).replace(/\*\*(.+?)\*\*/g, (m, x) => `<span style="color:${T.teal};font-weight:900${/^-/.test(x) ? ';white-space:nowrap' : ''}">${x}</span>`).replace(/__(.+?)__/g, `<span style="border-bottom:3px solid ${T.ink}">$1</span>`);
const rule = (lines, size = 17) => { [].concat(lines).forEach((s) => X.page().printed.push(typo1(s).replace(/\*\*|__/g, ''))); return cream(`<div class="fr-p" data-dk-box data-fr-read="1" style="width:${W - 32}px;font-size:${size}px;line-height:${Math.round(size * 1.42)}px">${[].concat(lines).map(rich).join('<br>')}</div>`); };
/** a text with a title; o.num: every line of the list has its number in the margin (the child names the line that proves) */
function text(title, body, o = {}) {
  const fs = o.fs || 18, lh = o.lh || Math.round(fs * 1.5), list = [].concat(body); X.page().printed.push(title || '', ...list);
  const head = title ? `<div class="fr-t" data-dk-box data-fr-read="1" style="font-size:${fs + 2}px;line-height:${lh + 2}px;color:${T.teal}">${esc(title)}</div>` : '';
  const line = (s, i) => (o.num ? `<div style="display:flex;gap:10px"><span class="fr-t" style="width:20px;font-size:15px;line-height:${lh}px;color:${T.teal};text-align:right">${i + 1}</span><div class="fr-p" data-dk-box data-c3-verse="1" data-fr-read="1" style="font-size:${fs}px;line-height:${lh}px">${esc(s)}</div></div>` : `<div class="fr-p" data-dk-box${o.verse ? ' data-c3-verse="1"' : ''} data-fr-read="1" style="font-size:${fs}px;line-height:${lh}px">${o.html ? o.html(s, i) : esc(s)}</div>`);
  const w = o.w || W, img = o.pic ? `<div style="flex-shrink:0;line-height:0">${fig(o.pic, o.ps || 84)}</div>` : '';
  return K.card(`<div style="flex:1;display:flex;flex-direction:column;gap:${o.gap || 0}px">${head}${list.map(line).join('')}</div>${img}`, w, 'auto', '', `padding:9px 15px;display:flex;align-items:center;gap:14px;box-sizing:border-box;${o.style || ''}`);
}
/** lines of a numbered text made from sentences: words flow into lines of at most n characters */
function flow(sentences, n = 62) { const words = [].concat(sentences).join(' ').split(' '), out = []; let l = ''; for (const w of words) { if (l && (l + ' ' + w).length > n) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; } if (l) out.push(l); return out; }
/** the number of the line where the piece s begins */
const lineOf = (lines, s) => { const all = lines.join(' '), i = all.indexOf(s); if (i < 0) throw new Error('not in the text: ' + s); let c = 0; for (let k = 0; k < lines.length; k++) { c += lines[k].length + 1; if (i < c) return k + 1; } return lines.length; };
/** a picture word of the CP list, or 'theme/noun', or word=theme/noun */
const nameOf = (n) => n.split('=')[0];
const picOf = (n) => (n.includes('=') ? n.split('=')[1] : n.includes('/') || n.startsWith('art:') ? n : I[n].p);
const fig = (n, s) => { const p = picOf(n); if (!p) throw new Error('no picture ' + n); return X.fig(p, s); };
const tickBox = (s = 22) => `<span data-dk-box style="line-height:0">${K.L2A.tickBox(s)}</span>`;
/** a check list the child ticks after the work */
const boxes = (list, o = {}) => `<div style="display:flex;flex-wrap:wrap;gap:${o.gap || '7px 24px'};width:${W}px">${list.map((s) => `<span class="c3-opt" data-dk-box data-lc-open="1" style="gap:8px">${K.L2A.tickBox(22)}<span class="fr-t" data-fr-read="1" style="font-size:16px;line-height:20px">${esc(typo1(s))}</span></span>`).join('')}</div>`;
const draw = (label, h = 110) => `<div data-lc-open="1" style="display:flex">${K.drawBox(W, h, label)}</div>`;
const lines = (n, i = 12, o = {}) => X.seyes(n, { i, ...o });
/** a start of sentence, then writing lines */
const begin = (s, w, n = 1, i = 12) => row([`<span style="width:${w}px;display:flex">${t(typo1(s), 18)}</span>`, X.seyes(n, { i, w: W - w - 10, margin: 14 })], 10);

/* ------------------------------------------------------------------ closed exercises */
/** the writing of a closed answer on lines: the key stands on the teacher's page only */
function written(k, inner, calc) { const lab = X.nextLab(); X.pushKey(lab, k); return `<div data-c3-item="${lab}" data-c3-key="${esc(k)}" data-fr-calc="${esc(calc)}">${inner}</div>`; }
/** rows [text, kind] to sort under fixed labels: a chip to circle at the end of the row (o.below: under the text) */
function labels(rng, rows, LAB, o = {}) {
  const l = o.keep ? rows : mix(rng, rows), fs = o.fs || 18, show = o.show || LAB;
  return col(l.map(([s, k, pic], i) => {
    const nr = num(i);
    const chips = X.pick(LAB, k, { fs: o.cfs || 16, h: o.ch || 32, pad: o.cpad || 11, minW: o.cw || 44, gap: 7, calc: `${o.calc || 'classe'}:${s}`, keyText: o.keyText ? o.keyText(s, k) : LAB[k] });
    const body = o.wrap || o.below ? X.p(s, (o.below ? W - 60 : o.wrap) - (pic ? 52 : 0), fs, { lh: Math.round(fs * 1.34), style: 'font-weight:800', html: o.html ? o.html(s) : undefined }) : t(s, fs, { html: o.html ? o.html(s) : undefined });
    const im = pic ? fig(pic, o.ps || 42) : '';
    return card(o.below ? X.col(row([nr, im, body], 9) + `<div style="padding-left:23px">${chips}</div>`, 5) : `${nr}${im}<span style="flex:1;display:flex">${body}</span>${chips}`, { h: o.h || 'auto', pad: o.pad || '6px 12px' });
  }), o.gap || 6);
}
/** questions or sentences with a gap ___: rows { q, r, w, pic? }; the options under the sentence (o.beside: at its end) */
function choose(rng, rows, o = {}) {
  const m = Math.min(...rows.map((x) => x.w.length)) + 1, at = rows.length > 2 && m > 3 ? rows.map((x, i) => ([0, 2, 1, 3][i % 4] + (i >> 2) + X.page().v + X.page().sec) % m) : rows.length > 2 ? X.positions(rng, rows.length, m) : rows.map((x, i) => (X.page().v + X.page().sec + i * (1 + key(rows[0].q) % Math.max(1, m - 1))) % m), fs = o.fs || 18;
  return col(rows.map((x, i) => {
    const nr = num(i), p = X.place(rng, x.r, x.w.slice(0, m - 1), at[i]);
    const room = W - 62 - (x.pic ? (o.ps || 44) + 9 : 0) - (o.beside ? p.opts.reduce((n, y) => n + Math.max(o.cw || 44, y.length * (o.cfs || 17) * 0.57 + 2 * (o.cpad || 12) + 4) + (o.cgap || 8), 6) : 0);
    const q = o.wrap || (o.beside ? gapped(x.q).length * fs * 0.52 + (/___/.test(x.q) ? 44 : 0) > room : x.q.length > (o.long || 62)) ? X.p(gapped(x.q), Math.floor(room), fs, { html: gapHtml(x.q), lh: Math.round(fs * 1.36), style: 'font-weight:800' }) : t(gapped(x.q), fs, { html: gapHtml(x.q) });
    const chips = X.pick(p.opts, p.right, { fs: o.cfs || 17, h: o.ch || 32, pad: o.cpad || 12, minW: o.cw || 44, gap: o.cgap || 8, vertical: o.vertical, calc: `${o.calc || 'q'}:${x.c || x.q}`, keyText: x.k });
    const im = x.pic ? fig(x.pic, o.ps || 44) : '';
    return card(o.beside ? `${nr}${im}<span style="flex:1;display:flex">${q}</span>${chips}` : `${nr}${im}${X.col(q + chips, 5)}`, { h: o.h || 'auto', pad: o.pad || '6px 12px' });
  }), o.gap || 6);
}
const gapped = (s) => s.replace(/___/g, '…');
const gapHtml = (s) => esc(s).replace(/___/g, `<span style="display:inline-block;width:46px;border-bottom:2.5px solid ${T.ink};margin:0 2px">${NB}</span>`).replace(/<\/span>[ \u00a0]([?!:;])/g, `</span><span>${NB}$1</span>`);
/** sentences with one or more boxes to write in: s = 'Les enfants jou[ent] dans la cour.'; the key is what stands in [ ] */
function gaps(s, o = {}) {
  const fs = o.fs || 19, bits = s.split(/(\[[^\]]*\])/); X.page().printed.push(s.replace(/\[[^\]]*\]/g, '…'));
  return `<span class="fr-row" data-dk-box data-fr-whole="${esc(s.replace(/[[\]]/g, ''))}" style="display:inline-flex;align-items:center;gap:0">${bits.map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? `<span style="padding:0 3px;display:flex">${X.ans(m[1], { w: o.w || Math.max(38, 22 + m[1].length * 13), h: o.h || 34, calc: `${o.calc || 'trou'}:${s}`, keyText: m[1] })}</span>` : b ? `<span class="fr-t" data-fr-glued="1" style="font-size:${fs}px;line-height:${Math.round(fs * 1.25)}px;white-space:pre">${esc(b)}</span>` : ''; }).join('')}</span>`;
}
/** rows of gapped sentences, each in its card, a picture and a prompt at will */
const gapRows = (list, o = {}) => col(list.map((x, i) => { const s = x.s || x; return card(`${num(i)}${x.pic ? fig(x.pic, o.ps || 42) : ''}<span style="flex:1;display:flex">${gaps(s, o)}</span>${x.hint ? `<span class="fr-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">${esc(x.hint)}</span>` : ''}`, { h: o.rh || 'auto', pad: '5px 12px' }); }), o.gap || 6);
/** a running text with answer boxes; the pieces wrap like a text */
function gapText(s, o = {}) {
  const fs = o.fs || 18, lh = o.lh || 38; X.page().printed.push(s.replace(/\[[^\]]*\]/g, '…'));
  const words = s.split(' ');
  return K.card(`<div class="fr-p" data-dk-box data-fr-whole="${esc(s.replace(/[[\]]/g, ''))}" style="width:${W - 34}px;font-size:${fs}px;line-height:${lh}px">${words.map((w) => { const bits = w.split(/(\[[^\]]*\])/); return `<span style="white-space:nowrap">${bits.map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? `<span style="display:inline-block;vertical-align:middle;line-height:0;margin:0 2px">${X.ans(m[1], { w: o.w || Math.max(34, 20 + m[1].length * 12), h: 30, calc: `${o.calc || 'trou'}:${w}`, keyText: m[1] })}</span>` : b ? `<span data-fr-glued="1">${esc(b)}</span>` : ''; }).join('')}</span>`; }).join(' ')}</div>`, W, 'auto', '', 'padding:8px 16px;box-sizing:border-box;');
}
/** columns to fill by hand: heads = labels, keys = what belongs in each */
function columns(heads, keys, h, o = {}) {
  const n = heads.length, w = Math.floor((W - (n - 1) * 9) / n);
  return row(heads.map((s, i) => { const k = keys[i].join(', '); return written(`${typo1(o.keyHead ? o.keyHead[i] : s)}${NB}: ${k}`, `<div data-lc-open="1" style="display:flex;flex-direction:column;gap:4px;width:${w}px"><span class="fr-t" data-dk-box data-fr-read="1" style="font-size:${o.fs || 17}px;line-height:22px;color:${T.teal};text-align:center">${esc(typo1(s))}</span>${X.seyes(h, { i: o.i || 11, w, margin: 12 })}</div>`, `colonne:${s}`); }), 9, 'align-items:flex-start;');
}
/** two rows of cards to join with a line: pairs [left, right]; the key on the teacher's page */
function match(rng, pairs, o = {}) {
  const n = pairs.length, L = rng.shuffle(pairs.slice()); let R = rng.shuffle(pairs.slice());
  for (let k = 0; k < 80 && R.some((x, i) => x === L[i]); k++) R = rng.shuffle(pairs.slice());
  const dot = '<span class="s1-dot" data-dk-box></span>', lw = o.lw || 300, rw = o.rw || 300, h = o.h || 40, side = (x) => (x.pic ? fig(x.pic, h - 10) : t(x, o.fs || 18));
  return col(L.map((x, i) => written(`${x[0].pic ? nameOf(x[0].pic) : x[0]} – ${x[1].pic ? nameOf(x[1].pic) : x[1]}`, `<div style="display:flex;justify-content:space-between;width:${W}px">${X.card(side(x[0]) + dot, lw, h, 'justify-content:space-between;padding:0 12px;')}${X.card(dot + side(R[i][1]), rw, h, 'gap:14px;padding:0 12px;')}</div>`, `relier:${x[0].pic || x[0]}`)), o.gap || 6);
}
/** words to circle in a row; right = the list of the right ones */
const circle = (list, right, o = {}) => X.multi(list.map((w) => ({ text: w, right: right.includes(w) })), { h: o.h || 36, minW: o.minW || 60, pad: 12, gap: o.gap || 8, fs: o.fs || 18, wrap: true, justify: o.justify || 'flex-start', calc: o.calc || 'mots' });

/* ------------------------------------------------------------------ the page */
const root = (mode, inner, gap) => X.root('ce1-' + mode, inner, gap, 700).replace('data-lc-band="G1"', 'data-lc-band="G2"').replace('flex-direction:column;', 'flex-direction:column;justify-content:space-between;');
/**
 * def = { mode, fn(o, rng, B), aim, hint: {1,2,3} | text, title (teacher page), sign?, gap?, after?(o) }
 * returns what a type's build returns; B = the bank (another language brings its own)
 */
function page(def, B, args, ctx) {
  if (!def) return X.page(); // the open page (keys, printed words, notes)
  const { difficulty, unit } = args;
  const v = Number(ctx.seedVariant || ctx.variant || 1); X.start(difficulty, ctx.rng, { variant: v });
  const o = { level: difficulty, v, unit }, inner = def.fn(o, ctx.rng, B), pg = X.page(), keys = pg.keys.map((k) => k.slice()), read = pg.read.map((r) => r.text), words = [...new Set(pg.printed)];
  const h = def.hint, ti = typeof def.title === 'function' ? def.title(unit) : def.title;
  const extraPages = X.teacher(typo1(ti), typo1(def.aim), typo1(typeof h === 'function' ? h(unit, difficulty, v) : typeof h === 'string' ? h : h[difficulty]));
  return { bodyHtml: root(def.mode, inner, def.gap || 10).replace(/>([^<{]+)</g, (m, s) => `>${s.replace(/ ([?!:;»])/g, NB + '$1').replace(/« /g, '«' + NB)}<`), extraPages, meta: { mode: 'ce1-' + def.mode, unit: unit || null, level: difficulty, variant: v, keys, read, words } };
}
const note = (s) => X.note(typo1(s));
/** a part of an instruction that changes from copy to copy: counted among the printed words, so that two copies are told apart */
const say = (s) => { X.page().printed.push(s); return s; };
const readAloud = (label, s) => X.readAloud(typo1(label), typo1(s));
const levelSetWords = (meta) => meta.keys.map((k) => k[1]).concat(meta.read, meta.words);

module.exports = { ...X, X, I, NB, typo, typo1, hash, key, window, deal, dealKinds, nth, up, mix, sec, t, num, card, cream, col, row, grid, rich, rule, text, flow, lineOf, nameOf, picOf, fig, tickBox, boxes, draw, lines, begin, written, labels, choose, gaps, gapRows, gapText, columns, match, circle, root, page, note, say, readAloud, levelSetWords, verify: X.verifyAll };
