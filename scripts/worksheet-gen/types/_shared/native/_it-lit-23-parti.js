/**
 * _it-lit-23-parti.js: the page parts of Batch it-lit-23 (Italian classes seconda and terza: spelling, grammar, words; Daily Teaching System,
 * 2026-12-30). A copy of _it-lit-12-parti.js (texts, closed tasks, writing lines, a page that knows its own height) with its own picture bank
 * and the hand of classe terza, and with what grammar pages need (second half of this file): sentences with writing boxes inside them,
 * tables with gaps, sentences to mark, notes with mistakes to put right, dictation and copying with as many lines as the sentence needs.
 *
 * Every part returns its html with its height in front (<!--h84-->). A page that would be too tall or too short throws here.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, W, T, esc } = P;
const MET = require('../../../data/literacy/it-lit-12-metrica.json');
const F = require('../../../data/literacy/it-lit-23-figure.js'), DIS = require('./_it-lit-23-disegni.js');
const NB = '\u00a0';
/** a picture of the bank of this batch, by its word */
const pc = (w, sz = 56) => { const q = F[w]; if (!q) throw new Error('it-lit-23: no picture ' + w); if (q.p.startsWith('q:')) { const D = DIS.DRAWN[q.p.slice(2)]; if (!D) throw new Error('it-lit-23: not drawn yet: ' + w); return `<div data-dk-box data-c3-icon="${esc(w)}" style="line-height:0;flex-shrink:0;width:${sz}px;height:${sz}px">${D(sz)}</div>`; } return X.fig(q.p.replace(/^sachunterricht\//, 'art:'), sz).replace(/^<div/, `<div data-dump="${esc(w)}"`); };
const say = (l) => X.names(l);
/** options that are pictures */
const fpick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos), sz = o.sz || 58; say(q.opts); return X.pick(q.opts.map((w) => ({ text: w, html: pc(w, sz) })), q.right, { h: sz + 10, minW: sz + 24, pad: 6, gap: o.gap || 10, calc: o.calc, keyText: w0(right) }); };
const w0 = (w) => w;

/* ------------------------------------------------------------------ measure */
const adv = (s, fs, f = 'n7') => [...String(s)].reduce((a, c) => a + (MET[f][c] === undefined ? 0.62 : MET[f][c]), 0) * fs;
const linesOf = (s, w, fs, f = 'n7') => { let n = 1, x = 0; const sp = adv(' ', fs, f); for (const q of String(s).split(' ')) { const l = adv(q, fs, f) * 1.004; if (l > w) throw new Error(`it-lit-23: a word wider than its box: ${q}`); if (x && x + sp + l > w) { n++; x = l; } else x += (x ? sp : 0) + l; } return n; };
const H = (h, html) => `<!--h${Math.round(h)}-->${html}`;
const h = (s) => { const m = /^<!--h(\d+)-->/.exec(s); if (!m) throw new Error('it-lit-23: a part without its height: ' + String(s).slice(0, 80)); return Number(m[1]); };
const strip = (s) => s.replace(/<!--h\d+-->/g, '');

/* ------------------------------------------------------------------ boxes */
const CSS = `<style>.i12-col{display:flex;flex-direction:column;flex:1 1 auto;justify-content:space-between}.i12-col>.l2-card:not(.l2-cream),.i12-col>.i12-row{flex:1 1 auto}.i12-row{display:flex;align-items:stretch}.i12-row>.l2-card{height:auto!important}.i12-fg{border-radius:14px!important}</style>`;
const col = (parts, gap = 6) => { const l = parts.filter(Boolean); return H(l.reduce((a, q) => a + h(q), 0) + gap * (l.length - 1), `<div class="i12-col" style="gap:${gap}px">${l.join('')}</div>`); };
const fianco = (parts, gap = 10) => H(Math.max(...parts.map(h)), `<div class="i12-row" style="gap:${gap}px;justify-content:space-between">${parts.join('')}</div>`);
/** inner = html (its height hh); padding above and below 6, border 2 */
const card = (inner, hh, o = {}) => X.card(inner, o.w || W, 'auto', `min-height:${Math.round(hh)}px;padding:${o.py === undefined ? 5 : o.py}px ${o.px || 12}px;${o.style || ''}`, o.attrs || '').replace(/^/, `<!--h${Math.round(hh)}-->`);
const cream = (inner, hh, o = {}) => X.cream(inner, o.w || W, 'auto', `min-height:${Math.round(hh)}px;padding:${o.py === undefined ? 6 : o.py}px ${o.px || 16}px;${o.style || ''}`, o.attrs || '').replace(/^/, `<!--h${Math.round(hh)}-->`);
/** a page with a long text is set a little tighter: 0 = normal, up to 4 (the builder tries again when a page is too tall) */
const TG = { n: 0 };
const muta = () => X.page().muta;
const rd = (o) => (o.read === undefined ? !muta() : o.read);
/** a text that wraps. **bold** marks a word */
/** a word shown in syllables never breaks at its hyphen: al-to, fine-/stra */
const fermi = (t) => t.replace(/(?<![\p{L}*])[\p{L}*’]+(?:-\/?[\p{L}*’]+)+/gu, (m) => ((m.match(/\*\*/g) || []).length % 2 ? m : `<span style="white-space:nowrap">${m}</span>`));
const p = (s, w, fs = 18, o = {}) => { const plain = String(s).replace(/\*\*/g, ''), lh = o.lh || Math.round(fs * 1.36), n = linesOf(P.C(plain), w - 2, fs, /\*\*/.test(s) ? 'n8' : 'n7'); return H(n * lh, X.p(P.C(plain), Math.round(w), fs, { lh, read: rd(o), attrs: o.attrs, style: (o.style || '') + 'flex-shrink:0;', html: fermi(esc(P.C(String(s)))).replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:900;color:${T.teal}">$1</b>`) })); };
/** the letters of an Italian class: a b c d e f g h i l m n */
const LETTERA = { j: 'l', k: 'm', l: 'n' }, mark = (i) => X.num(i).replace(/>([jkl])<\/span>$/, (m, c) => `>${LETTERA[c]}</span>`);
const MW = 26;

/* ------------------------------------------------------------------ texts */
/** d = { t title, l lines or paragraphs, p picture }; o.num numbers the lines, o.fs, o.sz picture size (0 = none), o.verso = lines never wrap */
function brano(d, o = {}) {
  const fs = (o.fs || (X.page().cl === 1 ? 20 : 18)) - (o.verso ? 0 : [0, 0, 1, 1, 2][TG.n]), lh = o.lh ? o.lh - [0, 1, 2, 2, 3][TG.n] : Math.round(fs * (o.verso ? 1.4 : [1.42, 1.38, 1.36, 1.34, 1.34][TG.n])), pic = o.p === undefined ? d.p : o.p, sz = pic ? (o.sz === undefined ? 96 : o.sz) : 0, tw = W - 36 - (sz ? sz + 14 : 0), nw = o.num ? 24 : 0, L = (o.l || d.l).map((s) => (Array.isArray(s) ? s.join(' ') : s));
  let k = 0; const from = o.from || 1;
  const body = L.map((s) => { if (s === '') return H(o.vuoto || 10, `<div style="height:${o.vuoto || 10}px"></div>`); const q = p(s, tw - nw, fs, { lh, read: o.read, attrs: o.verso ? 'data-c3-verse="1"' : '' }); if (o.verso && h(q) > lh) throw new Error('it-lit-23: a verse wraps: ' + s); k++; return o.num ? H(h(q), `<div style="display:flex;align-items:flex-start"><span class="no-t" data-dk-box style="font-size:15px;line-height:${lh}px;width:${nw}px;color:${T.teal}">${from + k - 1}</span>${q}</div>`) : q; });
  const title = d.t && o.t !== false ? H(30, `<span class="no-t" data-dk-box data-no-title="1"${rd(o) ? ' data-no-read="1"' : ''} style="font-size:21px;line-height:30px;color:${T.teal}">${esc(P.C(d.t))}</span>`) : '';
  const c = col([title, ...body, o.firma ? H(22, `<div class="no-small" data-dk-box style="line-height:22px;text-align:right;width:${tw}px">${esc(o.firma)}</div>`) : ''].filter(Boolean), o.gap === undefined ? (o.num || o.verso ? 1 : 4) : o.gap);
  return cream(`<div style="display:flex;align-items:center;gap:14px;width:100%"><div style="flex:1 1 auto">${c}</div>${sz ? pc(pic, sz) : ''}</div>`, Math.max(h(c), sz) + 18, { px: 16, attrs: ' data-no-text="1"' });
}
/** a small frame with a rule or a help; **bold** */
const regola = (s, o = {}) => { const L = [].concat(s), q = col(L.map((x) => p(x, (o.w || W) - 38, o.fs || 17, { lh: o.lh || Math.max(23, Math.round((o.fs || 17) * 1.36)), read: o.read })), 2); return cream(`<div data-regola="1" style="width:100%">${q}</div>`, h(q) + 18, { w: o.w, px: 16 }); };

/* ------------------------------------------------------------------ closed tasks */
const chipW = (s, fs, pad) => adv(P.C(s), fs, 'n8') * 1.01 + 2 * pad + 4;
/** options as chips, in rows; returns html with height */
function chips(rng, right, wrongs, pos, avail, o = {}) {
  const fs = o.fs || 17, pad = o.pad || 11, ch = o.h || 32, q = X.place(rng, right, wrongs, pos), ws = q.opts.map((s) => Math.max(o.minW || 44, chipW(s, fs, pad)));
  if (o.vert || ws.some((x) => x > avail)) return opzioni(q, avail, o);
  let n = 1, x = 0; for (const w of ws) { if (x && x + 8 + w > avail) { n++; x = w; } else x += (x ? 8 : 0) + w; }
  return H(n * ch + (n - 1) * 5, X.pick(q.opts.map((s) => P.C(s)), q.right, { fs, h: ch, minW: o.minW || 44, pad, gap: 8, wrap: true, style: `row-gap:5px;width:${Math.floor(avail)}px`, read: rd(o), calc: o.calc, keyText: o.keyText, cls: o.cls }));
}
/** long options: a tick box and a text that wraps, one under the other */
function opzioni(q, avail, o = {}) {
  const fs = o.fs || 17, lab = X.nextLab(); X.page().keys.push([lab, o.keyText || P.C(q.opts[q.right]), X.page().row === null ? '' : X.rowName(X.page().row)]);
  const rows = q.opts.map((s, i) => { const t = p(s, avail - 34, fs, { lh: Math.round(fs * 1.3), read: o.read }); return H(Math.max(26, h(t)), `<div class="c3-opt" data-dk-box data-c3-opt="${esc(P.C(s))}" data-c3-right="${i === q.right ? 1 : 0}" style="display:flex;align-items:center;gap:8px;width:${Math.floor(avail)}px;white-space:normal">${X.K.L2A.tickBox(24)}${t}</div>`); });
  return H(rows.reduce((a, r) => a + h(r), 0) + (rows.length - 1) * 5, `<div data-c3-item="${lab}" data-c3-key="${esc(P.C(q.opts[q.right]))}"${o.calc ? ` data-no-calc="${esc(o.calc)}"` : ''} style="display:flex;flex-direction:column;gap:5px">${rows.join('')}</div>`);
}
/** questions, options beside them when both fit on one line, otherwise under them; items = [question, right, wrong…] */
function qa(rng, items, o, text, calc) {
  const n = Math.min(o.n || 3, items[0].length - 1), pos = o.posti || X.positions(rng, items.length, n), w = o.w || W, fs = o.qs || (X.page().cl === 1 ? 19 : 18), inner = w - 30 - MW, cf = o.fs || 17, pad = o.pad || 11;
  const wide = (q) => q.slice(1, 1 + n).reduce((z, s) => z + Math.max(o.minW || 44, chipW(s, cf, pad)) + 8, 0), one = !o.sotto && items.every((q) => adv(P.C(text(q[0])), fs, 'n8') * 1.01 + 14 + wide(q) <= inner);
  return col(items.map((q, i) => { const m = mark(i), c0 = { ...o, calc: calc + ':' + q[0], w: undefined, h: undefined };
    if (one) { const tw = inner - wide(q) - 4, t = p(text(q[0]), tw, fs), c = chips(rng, q[1], q.slice(2, 1 + n), pos[i], inner - tw - 1, c0); return card(`<div style="display:flex;align-items:center;gap:6px;width:100%"><div style="width:20px">${m}</div>${t}${c}</div>`, Math.max(h(t), h(c)) + 12 - Math.min(4, 2 * TG.n), { w, py: TG.n ? 3 : 5 }); }
    const t = p(text(q[0]), inner, fs), c = chips(rng, q[1], q.slice(2, 1 + n), pos[i], inner - 2, c0); return card(`<div style="display:flex;align-items:flex-start;gap:6px;width:100%"><div style="padding-top:3px;width:20px">${m}</div><div style="display:flex;flex-direction:column;gap:4px">${t}${c}</div></div>`, h(t) + h(c) + 18 - 2 * TG.n, { w, py: TG.n > 1 ? 3 : 5 }); }), (o.gap || 6) - (TG.n > 1 ? 1 : 0));
}
const dom = (rng, items, o = {}) => qa(rng, items, o, (s) => s, o.calc || 'testo');
/** true or false (or two to four other words); items = [sentence, true | false | index] */
function vf(rng, items, o = {}) {
  const words = o.words || ['vero', 'falso'], idx = (q) => (typeof q[1] === 'number' ? q[1] : q[1] ? 0 : 1), fs = o.fs || (X.page().cl === 1 ? 19 : 17), pad = o.pad || 9, cw = words.reduce((a, s) => a + Math.max(48, chipW(s, 16, pad)) + 7, 0), tw = W - 28 - MW - cw - 8;
  const l = o.giro ? items.map((_, k) => items[(k + (X.page().v - 1) * o.giro) % items.length]) : words.length === 2 && !o.fermo ? X.unpat(rng, items, (q) => idx(q) === 0) : o.fermo ? items : P.stanzeOrder(rng, rng.shuffle(items.map((q) => [q[0], idx(q)])), words.length);
  return col(l.map((q, i) => { const m = mark(i), t = p(q[0], tw, fs), k = idx(q); return card(`<div style="display:flex;align-items:center;gap:6px;width:100%">${m}<div style="flex:1 1 auto">${t}</div>${X.pick(words.map((s) => P.C(s)), k, { h: 31, minW: 48, fs: 16, pad, gap: 7, read: rd(o), calc: (o.calc || 'vf') + ':' + q[0], keyText: o.key ? `«${q[0]}» ${words[k]}` : undefined })}</div>`, Math.max(h(t), 31) + 12 - Math.min(4, 2 * TG.n), { py: TG.n ? 3 : 5 }); }), o.gap || 5);
}
/** a sentence with a gap; items = [sentence with _, right, wrong…] */
const buchi = (rng, items, o = {}) => qa(rng, items, o, (s) => s.replace('_', '____'), 'buco');
/** an order that is neither the right one nor the right one turned round, another one on every copy */
const PERM = {};
function perm(n) {
  const c = (X.page().v - 1) % 5; if (!PERM[n]) { const all = []; (function go(a, r) { if (!r.length) all.push(a); r.forEach((x, i) => go(a.concat(x), r.filter((_, j) => j !== i))); })([], Array.from({ length: n }, (_, i) => i)); const ok = all.filter((a) => a.some((x, i) => x !== i) && a.some((x, i) => x !== n - 1 - i) && (n < 4 || a.filter((x, i) => x === i).length <= 1) && !(n > 3 && a.every((x, i) => !i || x === (a[i - 1] + 1) % n))); const key = (a) => (X.hash('q' + a.join('-')) * 7919 + n) % 99991; ok.sort((a, b) => key(a) - key(b)); const out = []; for (const a of ok) if (!out.some((b) => b[0] === a[0] && (n > 4 || out.length < n - 1)) && out.length < 5) out.push(a); for (const a of ok) if (out.length < 5 && !out.includes(a)) out.push(a); PERM[n] = out; }
  return PERM[n][c % PERM[n].length];
}
/** left things find their partner: the child writes the letter; pairs = [left, right]; o.extra = partners nobody needs; o.lw = width of the left side */
function abbina(rng, pairs, o = {}) {
  const LET = 'ABCDEFGH', extra = o.extra || [], n = pairs.length + extra.length, ord = perm(n), R = ord.map((k) => (k < pairs.length ? pairs[k][1] : extra[k - pairs.length])), lw = o.lw || Math.round((W - 14) / 2), rw = W - 14 - lw, fs = o.fs || (X.page().cl === 1 ? 18 : 17);
  const left = pairs.map(([a], i) => { const L = LET[ord.indexOf(i)], pic = o.pics, fg = o.fig && o.fig[a], t = pic ? H(o.sz || 60, `<div style="flex:1 1 auto">${pc(a, o.sz || 60)}</div>`) : fg ? (() => { const q = p(a, lw - 90 - (o.sz || 46), fs); say([fg]); return H(Math.max(h(q), o.sz || 46), `<div style="display:flex;align-items:center;gap:10px;flex:1 1 auto">${pc(fg, o.sz || 46)}${q}</div>`); })() : p(a, lw - 80, fs); if (pic) say([a]); const q = `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%">${t}${X.ans(L, { w: 40, h: 34, calc: `abbina:${a}→${pairs[i][1]}`, keyText: `${o.nome ? o.nome(a) : pic ? a : a.replace(/[.:]$/, '')} ${L}` })}</div>`; return [q, Math.max(h(t), 34) + 14]; });
  const right = R.map((s, i) => { const t = o.destra ? o.destra(s, rw - 66) : p(s, rw - 66, fs, { read: o.read }); X.page().printed.push(LET[i]); return [`<div style="display:flex;align-items:center;gap:12px;width:100%"><span class="no-t" data-dk-box style="font-size:19px;line-height:24px;width:18px;color:${T.teal}">${LET[i]}</span>${t}</div>`, Math.max(h(t), 26) + 14]; });
  // both columns: one height for each row; the gap (6.001) grows in pagina() when the page has room
  const pari = left.length === right.length, hh = (i, own) => (pari ? Math.max(left[i][1], right[i][1]) : own), cl = col(left.map(([q, k], i) => card(q, hh(i, k), { w: lw })), 6), cr = col(right.map(([q, k], i) => cream(q, hh(i, k), { w: rw })), 6), cresce = (c, m) => H(h(c), strip(c).replace('gap:6px', 'gap:6.001px') + (m ? `<!--E:G:${left.length}:0-->` : ''));
  return fianco([cresce(cl, true), cresce(cr)], 14);
}
/** sentences in a mixed order, a box in front of each for its number */
function ordina(rng, list, o = {}) {
  const ord = perm(list.length), cols = o.cols || 1, w = (W - (cols - 1) * 10) / cols, fs = o.fs || (X.page().cl === 1 ? 19 : 17), pics = o.pics;
  const cs = ord.map((k) => { const s = list[k], t = pics ? H(o.sz || 80, pc(s, o.sz || 80)) : p(s, w - 86, fs); if (pics) say([s]); return card(`<div style="display:flex;align-items:center;gap:12px;width:100%${pics ? ';justify-content:center' : ''}">${X.ans(String(k + 1), { w: 38, h: 34, calc: `ordine:${s}`, keyText: String(k + 1) })}${t}</div>`, Math.max(h(t), 34) + 14, { w }); });
  if (cols === 1) return col(cs, o.gap || 6);
  const rows = []; for (let i = 0; i < cs.length; i += cols) rows.push(fianco(cs.slice(i, i + cols), 10)); return col(rows, o.gap || 6);
}
/** circle everything that fits */
function tutti(rng, ok, no, o = {}) {
  const fs = o.fs || 17, pad = o.pad || 10, ch = o.h || 34, all = X.unpat(rng, ok.map((s) => ({ text: P.C(s), right: true })).concat(no.map((s) => ({ text: P.C(s), right: false }))), (c) => c.right), avail = W - 28;
  let n = 1, x = 0; for (const c of all) { const w = chipW(c.text, fs, pad); if (w > avail) throw new Error('it-lit-23: too long for a cell: ' + c.text); if (x && x + 8 + w > avail) { n++; x = w; } else x += (x ? 8 : 0) + w; }
  const hh = n * ch + (n - 1) * 8;
  return card(X.multi(all, { h: ch, fs, pad, gap: 8, justify: 'flex-start', calc: o.calc || 'tutti', style: `width:${avail}px`, read: rd(o) }), hh + 18);
}
/** pictures: circle the right one; items = [question, right picture, wrong…] with names from the picture bank */
function figure(rng, items, o = {}) {
  const n = Math.min(o.n || 3, items[0].length - 1), pos = X.positions(rng, items.length, n), sz = o.sz || 58, side = o.side !== false, pw = n * (sz + 34) + (n - 1) * 10;
  return col(items.map((q, i) => { const m = mark(i), tw = side ? W - 40 - MW - pw : W - 30 - MW, t = p(q[0], tw, o.fs || (X.page().cl === 1 ? 19 : 18)), pk = fpick(rng, q[1], q.slice(2, 1 + n), pos[i], { sz, minW: sz + 34, calc: 'figura:' + q[0] }); return card(side ? `<div style="display:flex;align-items:center;gap:6px;width:100%">${m}<div style="flex:1 1 auto">${t}</div>${pk}</div>` : `<div style="display:flex;align-items:flex-start;gap:6px;width:100%">${m}<div style="display:flex;flex-direction:column;gap:5px">${t}${pk}</div></div>`, (side ? Math.max(h(t), sz + 10) : h(t) + sz + 15) + 14); }), o.gap || 6);
}
/** number of the line of a text; items = [question, number] */
const riga = (rng, items, o = {}) => { const lab = o.lab || 'riga'; return col(items.map((q, i) => { const m = mark(i), t = p(q[0], W - 178, o.fs || (X.page().cl === 1 ? 19 : 18)); return card(`<div style="display:flex;align-items:center;gap:6px;width:100%">${m}<div style="flex:1 1 auto">${t}</div>${X.small(P.C(lab))}${X.ans(String(q[1]), { w: 42, h: 34, calc: 'riga:' + q[0], keyText: `${lab} ${q[1]}` })}</div>`, Math.max(h(t), 34) + 14); }), o.gap || 6); };

/* ------------------------------------------------------------------ open tasks */
/* height of a small letter on its line: classe prima 15 (13 at least), seconda 13 (11), terza 12 (10) */
const RX = (x) => { const c = X.page().cl || 2; return Math.max([0, 13, 11, 10][c], (x || [0, 15, 13, 12][c]) - [0, 0, 1, 2, 2][TG.n]); }, ROW = (x) => P.rigaH(RX(x)) + 2;
/** n writing lines; righe(2, 6) = at least 2, at most 6: as many as the page has room for */
const righe = (min, max = min, o = {}) => (P.caps() ? H(min * 46 - 6, P.writeLines(min)) : min === max ? H(min * ROW(o.X) - 2, P.righe(min, { X: RX(o.X), w: o.w })) : H(min * ROW(o.X) - 2, `<!--E:R:${min}:${max}:${RX(o.X)}-->`));
/** a drawing place that takes the room that is left */
const disegno = (min = 90, max = 260, lab = '') => H(min, `<!--E:D:${min}:${max}:${lab}-->`);
const quadro = (w, hh, lab = '') => H(hh, `<div data-lc-open="1" style="display:flex">${X.K.drawBox(Math.floor(w), hh, P.C(lab))}</div>`);
/** drawing places side by side */
const quadri = (labs, hh, gap = 10) => fianco(labs.map((s) => quadro((W - (labs.length - 1) * gap) / labs.length, hh, s)), gap);
/** a printed start and writing lines after it */
const inizio = (s, o = {}) => { const fs = o.fs || 18, lw = Math.ceil(adv(P.C(s), fs, 'n8') * 1.01 + 6), x = RX(o.X); if (lw > W - 160) return col([p(s, W, fs), righe(o.n || 1, o.n || 1, { X: o.X })], 2); const first = H(P.rigaH(x), `<div style="display:flex;align-items:center;gap:8px"><div style="width:${lw}px;flex-shrink:0">${X.t(P.C(s), fs, { read: rd(o) })}</div>${P.righe(1, { X: x, w: W - lw - 8 })}</div>`); const piu = o.piu === undefined ? 2 : o.piu, base = (o.n || 1) > 1 ? col([first, righe(o.n - 1, o.n - 1, { X: o.X })], 2) : first; return piu ? H(h(base), `<div>${strip(base).replace(/(?=)$/, '')}<!--E:R:0:${piu}:${x}--></div>`) : base; };
/** a form: label on the left, a line after it; labels of one width */
const modulo = (labs, o = {}) => { const fs = o.fs || 17, x = RX(o.X), lw = o.lw || Math.ceil(Math.max(...labs.map((s) => adv(P.C(s), fs, 'n8'))) * 1.01 + 8), w = o.w || W; return col(labs.map((s) => H(P.rigaH(x), `<div style="display:flex;align-items:center;gap:8px"><div style="width:${lw}px;flex-shrink:0">${X.t(P.C(s), fs, { read: rd(o) })}</div>${P.caps() ? P.quadEmpty(Math.floor((w - lw - 12) / 38)) : P.righe(1, { X: x, w: w - lw - 8 })}</div>`)), 2); };
/** boxes with a head and lines in them, cols beside each other */
function schede(heads, n, o = {}) {
  const cols = o.cols || 2, w = ((o.w || W) - (cols - 1) * 10) / cols, x = RX(o.X);
  const one = heads.map((q) => { const [s, sub] = Array.isArray(q) ? q : [q, '']; const t = p(`**${s}**`, w - 26, 18, { lh: 24 }), u = sub ? p(sub, w - 26, 15, { lh: 19 }) : null, b = o.disegna ? quadro(w - 26, o.disegna) : H(n * (P.rigaH(x) + 2) - 2, P.righe(n, { X: x, w: w - 26 })); return card(`<div style="display:flex;flex-direction:column;gap:3px;width:100%">${t}${u || ''}${b}</div>`, h(t) + (u ? h(u) + 3 : 0) + h(b) + 19, { w, px: 11 }); });
  const rows = []; for (let i = 0; i < one.length; i += cols) rows.push(fianco(one.slice(i, i + cols), 10)); return rows.length === 1 ? rows[0] : col(rows, o.gap || 8);
}
const SQ = `<span data-dk-box data-lc-open="1" style="display:block;flex-shrink:0;width:24px;height:24px;border:2.2px solid ${T.ink};border-radius:6px;background:#FFFFFF;box-sizing:border-box"></span>`;
/** a list to tick for oneself; no key */
function elenco(list, o = {}) { const cols = o.cols || 2, w = (W - (cols - 1) * 8) / cols, fs = o.fs || 16, sq = o.cerchio ? P.ring(26) : SQ; const one = list.map((s) => { const t = p(s, w - 66, fs, { lh: Math.round(fs * 1.28) }); return cream(`<div style="display:flex;align-items:center;gap:10px;width:100%">${sq}${t}</div>`, Math.max(h(t), 26) + 14, { w, px: 12 }); }); const rows = []; for (let i = 0; i < one.length; i += cols) rows.push(fianco(one.slice(i, i + cols), 8)); return rows.length === 1 ? rows[0] : col(rows, o.gap || 6); }
/** a word box: words the child may use */
function parole(list, o = {}) { const fs = o.fs || 18, avail = (o.w || W) - 36; let n = 1, x = 0; for (const s of list) { const w = adv(P.C(s), fs, 'n8') * 1.01 + 22; if (x && x + w > avail) { n++; x = w; } else x += w; } const lh = Math.round(fs * 1.4); return cream(`<div data-banca="1" style="display:flex;flex-wrap:wrap;justify-content:${n > 1 ? 'flex-start' : 'space-around'};gap:0 22px;width:100%">${list.map((s) => X.t(P.C(s), fs, { read: rd(o), style: `line-height:${lh}px` })).join('')}</div>`, n * lh + 18, { w: o.w }); }
/** speech bubbles: [who, what they say]; o.fs */
const fumetti = (list, o = {}) => col(list.map(([who, s], i) => { const lw = o.lw || 92, t = p(s, W - lw - 60, o.fs || 18), left = i % 2 === 0; return H(h(t) + 16, `<div style="display:flex;align-items:center;gap:10px"><div style="width:${lw}px">${X.t(P.C(who), 17, { read: rd(o), style: `color:${T.teal}` })}</div><div class="l2-card l2-cream" data-dk-box style="border-radius:18px;padding:6px 16px;box-sizing:border-box;min-height:${h(t) + 16}px;width:${W - lw - 10}px;display:flex;align-items:center">${t}</div></div>`); }), o.gap || 6);

/* ------------------------------------------------------------------ keys and the page */
/** a line of the key for an open task */
const chiave = (s) => { const g = X.page(); g.keys.push([`${g.sec}z`, String(s), '']); };
const esempio = (s) => chiave('per esempio: ' + s);
/** a section of the page */
function sec(title, f, o = {}) {
  const t = title; if (adv(t, 18, 'b7') > W - 44) throw new Error('it-lit-23: a heading of two lines: ' + t);
  let hh = 0; const s = X.sec(t, () => { const b = f(); hh = h(b); return b; }, o); return H(28 + 7 + hh, s);
}
const LIMITE = 724, PIENO = 640;
function pagina(parts) {
  const l = parts.filter(Boolean).map((q) => (/^<!--h/.test(q) ? q : (() => { throw new Error('it-lit-23: a section without its height'); })()));
  let tot = l.reduce((a, q) => a + h(q), 0) + 13 * (l.length - 1), s = l.join(''); const E = [...s.matchAll(/<!--E:(R|D|G):([^>]*?)-->/g)].map((m) => { const q = m[2].split(':'); return { m: m[0], k: m[1], min: +q[0], max: +q[1], x: q[2], n: +q[0] }; });
  if (tot > LIMITE + 8) throw new Error(`it-lit-23: page too tall, ${tot} px: ${l.map(h).join(' + ')}`);
  const R = E.filter((e) => e.k === 'R'), D = E.filter((e) => e.k === 'D');
  for (let go = true; go;) { go = false; for (const e of R) { const r = P.rigaH(+e.x) + 2; if (e.n < e.max && tot + r <= LIMITE - 8) { e.n++; tot += r; go = true; } } }
  for (const e of D) { const more = Math.max(0, Math.min(e.max - e.min, (LIMITE - 10 - tot) / D.length)); e.n = Math.floor(e.min + more); tot += e.n - e.min; }
  for (const e of E.filter((q) => q.k === 'G')) { const m = Math.max(0, Math.min(16, Math.floor((690 - tot) / Math.max(1, e.min - 1)))); s = s.replace(e.m, '').split('gap:6.001px').join(`gap:${6 + m}px`); tot += m * (e.min - 1); }
  for (const e of E.filter((q) => q.k !== 'G')) s = s.replace(e.m, e.k === 'R' ? (e.n ? (e.min ? '' : '<div style="height:2px"></div>') + P.righe(e.n, { X: +e.x }) : '') : `<div data-lc-open="1" style="display:flex">${X.K.drawBox(W, e.n, P.C(e.x))}</div>`);
  if (tot < PIENO && !/class="l2-card"/.test(s)) throw new Error(`it-lit-23: page too short, ${tot} px`);
  if (X.page().cl !== 1) for (const k of X.page().keys) if (LETTERA[k[2]]) k[2] = LETTERA[k[2]];
  X.page().alto = tot; return CSS + strip(s);
}
/** PAGES[id] = { cl class 1 | 2, stage, fn({ level, v }, rng) -> sections, short, aim, hint, muta = the child does not read alone } */
const builder = (PAGES) => (id, args, ctx) => {
  const M = PAGES[id]; if (!M) throw new Error('it-lit-23: no page ' + id); const lv = args.difficulty, at = (v) => (Array.isArray(v) ? v[lv - 1] : v);
  let g = null, r = null; const make = () => X.buildPage(id.toLowerCase().replace(/[^a-z0-9]+/g, '-'), { sign: M.cl === 1, ...M, stage: at(M.stage), short: at(M.short), aim: at(M.aim), fn: (a, rng) => { g = X.page(); g.cl = M.cl; g.muta = !!at(M.muta); g.stretto = TG.n; a.i = (a.v - 1) % 5; return pagina(M.fn(a, rng)); }, root: { minH: 690, ...(M.root || {}) } }, args, ctx, {});
  for (let k = 0; ; k++) { TG.n = k; try { r = make(); break; } catch (e) { if (k > 3 || !/page too tall/.test(e.message)) { TG.n = 0; throw e; } } } TG.n = 0; r.meta.stretto = g.stretto;
  r.meta.alto = g.alto; for (const q of r.extraPages || []) q.bodyHtml = q.bodyHtml.replace(/([.!?…]»?), (?=[A-ZÈ«])/g, '$1 · ').replace(/([.!?…]»?), (?=per esempio)/g, '$1 · ');
  return r;
};
const rot = X.rot, V = (l, k, v, s) => X.vuoro(l, k, v, s), nota = X.note, voce = X.readAloud;

/* ================================================================== parts of this batch */
/** a sentence with writing boxes: {{key}}. A box is one item of the key; all boxes of one part have one width, so the width tells nothing */
const GAP = /\{\{(.+?)\}\}/g;
const chiaviDi = (s) => [...String(s).matchAll(GAP)].map((m) => m[1]);
const largo = (keys, o = {}) => o.gw || Math.max(46, Math.ceil(Math.max(...keys.map((k) => P.wordW(k, RX(o.X) * 0.92, true))) + 26));
const vuoto = (s) => String(s).replace(GAP, '___').replace(/\*\*/g, '');
function tx(s, w, fs = 18, o = {}) {
  const gw = o.gw, gh = o.gh || 34, lh = o.lh || gh + 5, sp = adv(' ', fs, 'n7'), frase = vuoto(s); let n = 1, x = 0, k = 0; const bold = /\*\*/.test(s);
  const parts = String(s).split(' ').map((tok) => {
    const seg = tok.split(/(\{\{.+?\}\})/).filter((q) => q !== ''); let tw = 0;
    return { tok, seg, w: seg.reduce((a, q) => a + (/^\{\{/.test(q) ? gw + 4 : adv(q.replace(/\*\*/g, ''), fs, bold ? 'n8' : 'n7') * 1.004), 0) + tw };
  });
  // a key of more than one word stands in one token: {{ho letto}} is split by the blank, so blanks inside {{ }} are guarded before
  for (const q of parts) { if (q.w > w) throw new Error('it-lit-23: wider than its box: ' + q.tok); if (x && x + sp + q.w > w) { n++; x = q.w; } else x += (x ? sp : 0) + q.w; }
  const st = (q) => esc(P.C(q)).replace(/\*\*(.+?)\*\*/g, `<b style="font-weight:900;color:${T.teal}">$1</b>`), liscio = !chiaviDi(s).length;
  const html = parts.map((q) => { if (liscio && q.seg.length === 1 && !/^\{\{/.test(q.tok)) return st(q.tok); return `<span style="display:inline-block;white-space:nowrap;vertical-align:middle">${q.seg.map((z) => { if (!/^\{\{/.test(z)) return `<span style="vertical-align:middle">${st(z)}</span>`; const key = z.slice(2, -2).replace(/\u0001/g, ' '); k++; return `<span style="display:inline-block;vertical-align:middle;margin:0 2px;line-height:0">${X.ans(key, { w: gw, h: gh, calc: `${o.calc || 'scrive'}:${frase.replace(/\u0001/g, ' ')}#${k}`, write: key })}</span>`; }).join('')}</span>`; }).join(' ');
  X.page().printed.push(frase.replace(/\u0001/g, ' ')); const flat = !chiaviDi(s).length, L = flat ? Math.round(fs * 1.36) : lh;
  return H(n * L, `<div class="no-p" data-dk-box data-c3-fit="1"${rd(o) ? ' data-no-read="1"' : ''} style="width:${Math.round(w)}px;font-size:${fs}px;line-height:${L}px;flex-shrink:0">${html}</div>`);
}
const guard = (s) => String(s).replace(GAP, (m, k) => `{{${k.replace(/ /g, '\u0001')}}}`);
/** rows of sentences with boxes; an item = 'text {{key}}' or { p: picture, s: text }; o.cols, o.fs, o.calc */
function scrivi(items, o = {}) {
  const cols = o.cols || 1, w = (W - (cols - 1) * 10) / cols, sz = o.sz || 50, fs = o.fs || 18, S = items.map((q) => (typeof q === 'string' ? { s: q } : q)), gw = largo(S.flatMap((q) => chiaviDi(q.s)), o);
  const one = S.map((q, i) => { const m = o.nudo ? '' : mark(i), pic = q.p ? pc(q.p, sz) : '', tw = w - 28 - (o.nudo ? 0 : 26) - (pic ? sz + 8 : 0); if (q.p) say([q.p]); const t = tx(guard(q.s), tw, fs, { ...o, gw }); return card(`<div style="display:flex;align-items:center;gap:8px;width:100%">${m ? `<div style="width:${X.page().cl === 1 ? 22 : 18}px">${m}</div>` : ''}${pic}${t}</div>`, Math.max(h(t), pic ? sz : 0) + (TG.n ? 10 : 14), { w, py: TG.n ? 3 : 5 }); });
  if (cols === 1) return col(one, o.gap || 6); const rows = []; for (let i = 0; i < one.length; i += cols) rows.push(fianco(one.slice(i, i + cols), 10)); return col(rows, o.gap || 6);
}
/** a text with boxes, in one frame */
function lacune(d, o = {}) { const fs = (o.fs || 18) - [0, 0, 1, 1, 1][TG.n], l = [].concat(d.l), gw = largo(l.flatMap(chiaviDi), o), sz = d.p ? o.sz || 84 : 0, tw = W - 36 - (sz ? sz + 14 : 0); const c = col([d.t ? H(30, `<span class="no-t" data-dk-box data-no-title="1" data-no-read="1" style="font-size:21px;line-height:30px;color:${T.teal}">${esc(d.t)}</span>`) : '', ...l.map((s) => tx(guard(s), tw, fs, { ...o, gw }))].filter(Boolean), 2); return cream(`<div style="display:flex;align-items:center;gap:14px;width:100%"><div style="flex:1 1 auto">${c}</div>${sz ? pc(d.p, sz) : ''}</div>`, Math.max(h(c), sz) + 18, { px: 16, attrs: ' data-no-text="1"' }); }
/** a table; head = names of the columns ('' allowed); rows of cells; '{{key}}' = a box to write in; o.cw = widths, o.rh = height of a row */
function tabella(head, rows, o = {}) {
  const n = rows[0].length, cw = o.cw || Array(n).fill((o.w || W) / n), rh = (o.rh || 38) - (TG.n > 1 ? 3 : 0), fs = o.fs || 17, B1 = `1.6px solid ${T.grid}`;
  const cell = (s, i, hd, r) => { const k = /^\{\{(.+)\}\}$/.exec(String(s)); const inner = k ? X.ans(k[1], { w: Math.floor(cw[i] - 14), h: Math.max(30, rh - 6), calc: `${o.calc || 'tabella'}:${rows[r][0]}|${(head || [])[i] || i}`, write: k[1] }) : hd ? `<span class="no-t" data-dk-box style="font-size:16px;line-height:20px;color:${T.teal}">${esc(P.C(s))}</span>` : X.t(P.C(s), fs); if (!k && adv(P.C(s), hd ? 16 : fs, 'n8') > cw[i] - 8) throw new Error('it-lit-23: wider than its column: ' + s); return `<div data-dk-box style="box-sizing:border-box;width:${cw[i].toFixed(1)}px;height:${hd ? 28 : rh}px;display:flex;align-items:center;justify-content:center;${i ? `border-left:${B1};` : ''}${hd || r ? '' : ''}">${inner}</div>`; };
  const hh = (head ? 28 : 0) + rows.length * rh + 4, line = (html, top, bg) => `<div style="display:flex;${top ? `border-top:${B1};` : ''}${bg ? `background:${bg};` : ''}box-sizing:border-box">${html}</div>`;
  const html = (head ? line(head.map((s, i) => cell(s, i, true, 0)).join(''), false, T.cream) : '') + rows.map((r, j) => { const m = X.page().row; X.page().row = null; const c = r.map((s, i) => cell(s, i, false, j)).join(''); X.page().row = m; return line(c, j > 0 || !!head); }).join('');
  return H(hh, `<div data-dk-box style="box-sizing:border-box;width:${Math.round(cw.reduce((a, b) => a + b, 0))}px;border:2px solid ${T.grid};border-radius:12px;background:#FFFFFF;overflow:hidden;display:block">${html}</div>`);
}
/** sentences the child marks with the pencil (underline, circle, cut); items = [text, key]; o.lh wider = room for marks */
const segna = (items, o = {}) => { const cols = o.cols || 1, w = (W - (cols - 1) * 10) / cols, one = items.map(([s, k], i) => { const m = mark(i), t = p(s, w - 56, o.fs || 18, { lh: o.lh || 28 }); return card(`<div style="display:flex;align-items:center;gap:8px;width:100%"><div style="width:18px">${m}</div>${X.open(k, t, `${o.calc || 'segna'}:${s}`)}</div>`, h(t) + (TG.n ? 8 : 12), { w, py: 3 }); }); if (cols === 1) return col(one, o.gap || 6); const rows = []; for (let i = 0; i < one.length; i += cols) rows.push(fianco(one.slice(i, i + cols), 10)); return col(rows, o.gap || 6); };
/** how many writing lines a text needs in the hand of this class */
const quante = (s, w = W, x) => Math.max(1, Math.ceil(P.wordW(String(s), RX(x), true) * 1.22 / (w - 14)));
/** a sentence and a line under it (or beside it) for the new sentence; items = [text, key]; o.rows = at least */
const cambia = (items, o = {}) => col(items.map(([s, k], i) => { const m = mark(i), t = p(s, W - 60, o.fs || 18), n = Math.max(o.rows || 1, quante(k, W - 32, o.X)), r = P.righe(n, { X: RX(o.X), w: W - 32 }), hh = n * ROW(o.X) - 2; return card(`<div style="display:flex;flex-direction:column;gap:3px;width:100%"><div style="display:flex;align-items:center;gap:8px"><div style="width:18px">${m}</div>${t}</div>${X.open((o.libero ? 'per esempio: ' : '') + k, r, `${o.calc || 'cambia'}:${s}`)}</div>`, h(t) + hh + 3 + (TG.n ? 9 : 13), { py: 3 }); }), o.gap || 6);
/** dictation: the sentences stand on the teacher's page; each gets the lines it needs */
function detta(list, o = {}) { voce(o.label || 'Dettato, da leggere due volte', list.map((s, i) => `${i + 1}. ${s}`).join('\n')); return col(list.map((s, i) => { const n = Math.max(o.rows || 1, quante(s, W - 34, o.X)); const lab = X.nextLab(); X.page().keys.push([lab, s, '']); return H(n * ROW(o.X) - 2, `<div style="display:flex;align-items:flex-start;gap:8px"><span class="no-t" data-dk-box style="font-size:18px;line-height:${P.rigaH(RX(o.X))}px;width:20px;color:${T.teal}">${i + 1}</span><div data-c3-item="${lab}" data-c3-key="${esc(s)}" data-no-calc="dettato" data-no-write="${esc(s)}">${P.righe(n, { X: RX(o.X), w: W - 28 })}</div></div>`); }), o.gap || 5); }
/** a note with mistakes: [[wrong|right]]; then a numbered box for every right word, in the order of the text */
const senzaErr = (s, i) => String(s).replace(/\[\[(.+?)\|(.+?)\]\]/g, (m, a, b) => (i ? b : a));
function errori(d, o = {}) { const l = [].concat(d.l), keys = l.flatMap((s) => [...s.matchAll(/\[\[(.+?)\|(.+?)\]\]/g)].map((m) => [m[1], m[2]])), a = brano({ t: d.t, l: l.map((s) => senzaErr(s, 0)), p: d.p }, { fs: 18, sz: 78, gap: 1, ...(o.b || {}) }), cols = o.cols || 3, gw = Math.min((W - (cols - 1) * 10) / cols - 34, 210), cell = keys.map(([w0, k], i) => H(36, `<div style="display:flex;align-items:center;gap:6px;width:${Math.floor((W - (cols - 1) * 10) / cols)}px"><span class="no-t" data-dk-box style="font-size:16px;line-height:20px;width:18px;color:${T.teal}">${i + 1}</span>${X.ans(k, { w: gw, h: 34, calc: `corregge:${w0}`, write: k })}</div>`)), rows = []; for (let i = 0; i < cell.length; i += cols) rows.push(H(36, `<div class="i12-row" style="gap:10px">${cell.slice(i, i + cols).join('')}</div>`)); return col([a, ...rows], 6); }
/** cards to cut out: dashed frames with a text */
function carte(list, o = {}) { const cols = o.cols || 3, w = (W - (cols - 1) * 8) / cols, fs = o.fs || 18, one = list.map((s) => { const t = p(s, w - 24, fs, { style: 'text-align:center;' }); return H(h(t) + 18, `<div class="no-fold" data-dk-box style="box-sizing:border-box;width:${Math.floor(w)}px;min-height:${h(t) + 18}px;border:2px dashed ${T.inkSoft};border-radius:8px;background:#FFFFFF;display:flex;align-items:center;justify-content:center">${t}</div>`); }), rows = []; for (let i = 0; i < one.length; i += cols) rows.push(fianco(one.slice(i, i + cols), 8)); return rows.length === 1 ? rows[0] : col(rows, 6); }
/** a word in syllables with a bow under each */
const archi = (syls, fs = 24) => { X.page().printed.push(syls.join('')); return `<span data-dk-box style="display:inline-flex;gap:4px;flex-shrink:0">${syls.map((s) => `<span class="no-t" style="font-size:${fs}px;line-height:${fs + 5}px;border-bottom:2.4px solid ${T.teal};border-radius:0 0 50% 50%/0 0 9px 9px;padding:0 3px 5px">${esc(s)}</span>`).join('')}</span>`; };
/** rows of a picture (or none), a word, chips; items = [picture | null, text, right, wrong…] in o.cols columns */
function scelte(rng, items, o = {}) { const cols = o.cols || 2, n = items[0].length - 2, w = (W - (cols - 1) * 10) / cols, sz = o.sz || 52, fs = o.fs || 20, pos = X.positions(rng, items.length, n); const one = items.map((q, i) => { const m = mark(i), pic = q[0] ? pc(q[0], sz) : ''; if (q[0]) say([q[0]]); const t = q[1] ? X.t(P.C(q[1]), fs) : '', c = X.pick(X.place(rng, q[2], q.slice(3), pos[i]).opts.map((s) => P.C(s)), pos[i], { fs: o.cs || 18, h: o.ch || 33, minW: o.minW || 46, pad: o.pad || 10, gap: 6, calc: `${o.calc || 'scelta'}:${q[1] || q[0]}`, keyText: o.key ? o.key(q) : undefined }); const lado = o.lato && t; return card(`<div style="display:flex;align-items:center;gap:8px;width:100%"><div style="width:18px">${m}</div>${pic}<div style="display:flex;${lado ? 'align-items:center;justify-content:space-between;flex:1 1 auto' : 'flex-direction:column'};gap:4px">${t}${c}</div></div>`, Math.max(pic ? sz : 0, (lado || !t ? 0 : Math.round(fs * 1.25) + 4) + (o.ch || 33)) + (TG.n ? 10 : 14), { w, px: 10 }); }), rows = []; for (let i = 0; i < one.length; i += cols) rows.push(fianco(one.slice(i, i + cols), 10)); return rows.length === 1 ? rows[0] : col(rows, o.gap || 6); }
/** k items of every kind, mixed without a pattern: kinds = [[pool, how many], …] */
const misto = (v, salt, ...kinds) => kinds.flatMap(([l, k], i) => V(l, k, v, salt + i));
/** how many of k two-kind rows are of the first kind on this copy: 2, 3, 2, 3, 2 of 5 (1, 3, 2, 3, 1 of 4) */
const parte = (v, k) => { const c = (v - 1) % 5; return k === 4 ? [1, 3, 2, 3, 1][c] : k === 5 ? [2, 3, 2, 3, 3][c] : k === 6 ? [3, 2, 4, 3, 2][c] : k === 3 ? [1, 2, 1, 2, 2][c] : Math.round(k / 2) + [0, 1, -1, 0, 1][c]; };
module.exports = { F, DIS, pc, say, fpick, P, X, W, T, esc, NB, adv, linesOf, H, h, strip, col, fianco, card, cream, p, brano, regola, chips, opzioni, dom, vf, buchi, abbina, ordina, perm, tutti, figure, riga, righe, disegno, quadro, quadri, inizio, modulo, schede, elenco, parole, fumetti, chiave, esempio, sec, pagina, builder, rot, V, nota, voce, SQ, TG, RX, ROW, mark,
  tx, scrivi, lacune, tabella, segna, quante, cambia, detta, errori, senzaErr, carte, archi, scelte, misto, parte, chiaviDi, vuoto };
