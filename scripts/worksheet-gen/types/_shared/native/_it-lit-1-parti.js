/**
 * _it-lit-1-parti.js: the page parts shared by the Italian classe prima pages of Batch it-lit-1 (2026-12-30): pictures and words by
 * syllable, the 1 cm squares of the first quaderno for STAMPATO MAIUSCOLO, the riga di prima for small print and corsivo, small quizzes,
 * dictation. Every part names its pictures for the teacher and pushes its key by itself (kit).
 */
'use strict';
const X = require('./_it-lit-1-kit.js');
const F = require('../../../data/literacy/it-lit-1-figure.js');
const SR = require('../../../primitives/school-ruling.js');
const CW = require('../../../templates/components-b6/cursive-writing.js');
const { W, T, esc, TV, LETTER } = X, H2 = (W - 10) / 2, UNIT = 'it-trad';

/** STAMPATO MAIUSCOLO up to tappa 7, small print from tappa 8 */
const caps = () => X.page().stage <= 7;
const C = (s) => (caps() ? String(s).toLocaleUpperCase('it') : String(s));
const syl = (w) => TV.syl(w);
const isPic = (w) => !!F[w];
const pc = (w, sz = 56) => { if (F[w]) return X.fig(F[w].p.replace(/^sachunterricht\//, 'art:'), sz); if (/[/:]/.test(w)) return X.fig(w, sz); throw new Error('it-lit-1: no picture ' + w); };
const NAME = { ragazza_legge: 'una bambina legge', bambina_salta: 'una bambina salta', bambino_corre: 'un bambino corre', bambino_nuota: 'un bambino nuota', bambina_canta: 'una bambina canta', ballerina: 'una bambina danza', orso_dorme: 'un orso dorme', nonna: 'una nonna abbraccia un bambino', 'emotions/angry': 'arrabbiato', 'emotions/happy': 'felice', 'emotions/sad': 'triste', 'emotions/scared': 'spaventato', 'emotions/tired': 'stanco', 'emotions/surprised': 'sorpreso' };
const nm = (w) => NAME[w] || w;
const say = (l) => X.names(l.map(nm));
const quote = (s) => `«${s}»`;

/* ------------------------------------------------------------------ writing */
const f2 = (n) => n.toFixed(2);
/** strokes of a printed text: base line at yB, k = scale; mode ink | trace */
function strokes(text, x, yB, k, mode = 'ink', sw = 0) {
  const g = X.glyphs(text), w = sw || (mode === 'ink' ? 2.6 : 2.2), y = yB - 84 * k; let end = 0;
  const html = g.items.map((it) => { end = Math.max(end, it.x + (it.ink ? it.ink.x1 : 50)); return it.strokes.map((s) => `<path d="${s.d}" transform="translate(${f2(x + it.x * k)} ${f2(y)}) scale(${k.toFixed(4)})" fill="none" stroke="${mode === 'ink' ? T.ink : T.inkSoft}" stroke-width="${f2(w / k)}" stroke-linecap="round" stroke-linejoin="round"${mode === 'trace' ? ` stroke-dasharray="${f2(0.2 / k)} ${f2(4.6 / k)}"` : ''}/>`).join(''); }).join('');
  return { html, w: end * k };
}
const inkW = (text, k) => { const g = X.glyphs(text); return Math.max(...g.items.map((it) => it.x + (it.ink ? it.ink.x1 : 50))) * k; };
const box = (svg, w, h, attrs = '') => `<div data-dk-box data-lc-open="1"${attrs} style="line-height:0;flex-shrink:0;width:${w}px;height:${h}px;overflow:hidden">${svg}</div>`;
const Q = 38; // 1 cm
/** squares of 1 cm; cells = [{ ch, mode }] or empty; the letters stand in the middle of their square */
function quadri(cells, o = {}) {
  const s = o.s || Q, n = cells.length, rows = o.rows || 1, w = n * s + 2, h = rows * s + 2, k = (s * 0.68) / 68; let g = '';
  for (let r = 0; r <= rows; r++) g += `<path d="M1 ${1 + r * s} H${1 + n * s}" stroke="${T.grid}" stroke-width="1.2"/>`;
  for (let i = 0; i <= n; i++) g += `<path d="M${1 + i * s} 1 V${1 + rows * s}" stroke="${T.grid}" stroke-width="1.2"/>`;
  cells.forEach((c, i) => { if (!c || !c.ch || c.ch === ' ') return; const it = X.glyphs(c.ch).items[0], x0 = it.x + it.ink.x0, x1 = it.x + it.ink.x1; g += strokes(c.ch, 1 + i * s + s / 2 - (x0 + x1) / 2 * k, 1 + s * 0.84, k, c.mode || 'ink').html; });
  return box(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${g}</svg>`, w, h, ` data-it-quadri="${esc(cells.map((c) => (c && c.ch) || '_').join(''))}"${o.write ? ` data-no-write="${esc(o.write)}"` : ''}`);
}
/** a capital: how it is written (arrows and numbers), one printed, some to trace, the rest empty */
const quadLetter = (ch, o = {}) => { const n = o.n || 15, tr = o.trace === undefined ? 4 : o.trace; return X.row(box(X.strokeModel(ch, 54, 54), 54, 54, ` data-no-strokes="${esc(ch)}"`) + quadri(Array.from({ length: n }, (_, i) => (i === 0 ? { ch } : i <= tr ? { ch, mode: 'trace' } : null))), 10); };
/** a word to copy in capitals: one square a letter, printed once, then the same number of empty squares */
const quadWord = (word, o = {}) => { const a = [...word.toLocaleUpperCase('it')], gap = o.gap || 1; return quadri([...a.map((ch) => ({ ch })), ...Array(gap).fill(null), ...a.map(() => null)].concat(Array(Math.max(0, (o.n || 0) - a.length * 2 - gap)).fill(null))); };
/** empty squares for n letters */
const quadEmpty = (n, o = {}) => quadri(Array(n).fill(null), o);

/** the riga di prima: four lines, a tinted band for the small letters. items = [{ text, x, mode: ink | trace, cur }] */
function riga(items = [], o = {}) {
  const w = Math.round(o.w || W), x = o.X || 15, g = SR.rulingGeometry({ unit: UNIT, kind: 'lin4', X: x, cap: !!o.cap });
  const printed = items.filter((i) => !i.cur), cur = items.filter((i) => i.cur), k = x / 40;
  const over = printed.length ? `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${g.rowH}" viewBox="0 0 ${w} ${g.rowH}" style="position:absolute;left:0;top:0">${printed.map((i) => strokes(i.text, i.x, g.yB, k, i.mode || 'ink').html).join('')}</svg>` : '';
  const html = CW.cwRow({ kind: 'lin4', unit: UNIT, geom: g, w, marginX: 6, row: (X.page().rows0 = (X.page().rows0 || 0) + 1), inner: cur.map((i) => CW.cwText({ unit: UNIT, text: i.text, fs: g.fs, yB: g.yB, left: i.x, role: i.mode === 'trace' ? 'trace' : 'model' })).join('') + over });
  return `<div data-dk-box data-lc-open="1"${o.write ? ` data-no-write="${esc(o.write)}"` : ''}${items.length ? ` data-no-lane="${esc(items.map((i) => i.text).join(' '))}"` : ' data-no-lines="1"'} style="position:relative;flex-shrink:0;width:${w}px;height:${g.rowH}px;overflow:hidden">${html}</div>`;
}
const rigaH = (x = 15, cap = false) => SR.rulingGeometry({ unit: UNIT, kind: 'lin4', X: x, cap }).rowH;
const ADV = require('../../../primitives/cursive-advances.json')[UNIT];
const curW = (text, x) => { const fs = x / SR.metricsFor(UNIT).xHeight; return [...text].reduce((a, c) => a + (ADV[c] === undefined ? 0.6 : ADV[c]), 0) * fs; };
const wordW = (t, x, cur) => (cur ? curW(t, x) : inkW(t, x / 40));
/** n empty lines of the riga di prima */
const righe = (n, o = {}) => X.col(Array.from({ length: n }, () => riga([], o)).join(''), o.gap || 2);
/** a small letter or word: printed once, some to trace, room to write */
function rigaDi(text, o = {}) {
  const x = o.X || 15, w = Math.round(o.w || W), one = wordW(text, x, o.cur) + (o.space || 22), tr = o.trace === undefined ? 3 : o.trace, it = [{ text, x: 16, cur: o.cur }];
  for (let i = 1; i <= tr && 16 + (i + 1) * one < w - 10; i++) it.push({ text, x: Math.round(16 + i * one), mode: 'trace', cur: o.cur });
  return riga(it, { ...o, w, X: x });
}
const curFace = () => CW.cwFontFace(UNIT);
/** a word or sentence in corsivo, not on a line */
const cur = (s, size = 26, o = {}) => { X.page().printed.push(String(s)); return `<span data-dk-box${o.read === false ? '' : ' data-no-read="1"'} data-it-cur="1" style="display:inline-block;font-family:'LCS Cursive ${UNIT}';font-weight:400;font-size:${size}px;line-height:${Math.round(size * 1.9)}px;white-space:nowrap;word-spacing:.22em;color:${T.ink};${o.style || ''}">${esc(s)}</span>`; };
/** a small letter in print with its strokes, then a writing line */
const rigaLetter = (ch, o = {}) => { const x = o.X || 15, h = rigaH(x), w = Math.round(o.w || W); return X.row(box(X.strokeModel(ch, 52, h), 52, h, ` data-no-strokes="${esc(ch)}"`) + rigaDi(ch, { ...o, w: w - 58, X: x, trace: o.trace === undefined ? 4 : o.trace }), 6); };
/** writing for this stage: squares or lines, by itself */
const writeLetter = (g) => (caps() ? quadLetter(g.toLocaleUpperCase('it')) : rigaLetter(g));
const writeWord = (w, o = {}) => (caps() ? quadWord(w, o) : rigaDi(w, { trace: 1, ...o }));
const writeLines = (n, o = {}) => (caps() ? X.col(Array.from({ length: n }, () => quadEmpty(17)).join(''), 6) : righe(n, o));

/* ------------------------------------------------------------------ pictures as answers */
/** circle every picture that fits; cells = [{ w, right }] in the order given by unpat */
function picMulti(rng, ok, no, o = {}) {
  const sz = o.sz || 62, all = X.unpat(rng, ok.map((w) => ({ w, right: true })).concat(no.map((w) => ({ w, right: false }))), (c) => c.right);
  say(all.map((c) => c.w));
  return X.multi(all.map((c) => ({ text: nm(c.w), right: c.right, html: pc(c.w, sz) })), { h: sz + 12, minW: sz + 14, pad: 4, gap: o.gap || 6, justify: o.justify, wrap: o.wrap, calc: o.calc });
}
/** pictures as options of one item */
function ppick(rng, right, wrongs, pos, o = {}) { const q = X.place(rng, right, wrongs, pos), sz = o.sz || 54; if (!o.mute) say(q.opts); return X.pick(q.opts.map((w) => ({ html: pc(w, sz), text: nm(w) })), q.right, { h: sz + 10, minW: sz + 22, pad: 2, gap: 10, cls: 'no-pos', ...o }); }
/** words (or syllables, letters) as options */
const wpick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos); return X.pick(q.opts, q.right, { fs: 20, h: 36, minW: 54, pad: 10, gap: 8, ...o }); };
const rowCard = (i, inner, h, w = W, style = '') => X.card(X.row((i === null ? '' : X.num(i)) + inner, 12, 'width:100%;' + style), w, h, 'padding:0 12px;');
/** rowCard needs the number before the item: f(i) makes the inner html after num(i) has opened the row */
const rowOf = (i, f, h, w = W, style = '') => { const n = X.num(i); return X.card(X.row(n + f(i), 12, 'width:100%;' + style), w, h, 'padding:0 12px;'); };

/* ------------------------------------------------------------------ tasks */
/** picture + chips: items = [w, right, wrong…]; two or three cards a row */
function chips(rng, items, o = {}) {
  const cols = o.cols || 2, n = Math.min(o.n || 3, items[0].length - 1), pos = X.positions(rng, items.length, n), w = (W - (cols - 1) * 10) / cols; say(items.map((q) => q[0]));
  return X.grid(items.map((q, i) => rowOf(i, () => pc(q[0], o.sz || 56) + wpick(rng, C(q[1]), q.slice(2, 1 + n).map(C), pos[i], { fs: o.fs || 20, h: o.oh || 36, minW: o.minW || 46, pad: o.pad || 8, gap: o.og || 6, calc: (o.calc || 'figura') + ':' + q[0], keyText: o.keyWord ? `${C(q[1])} (${nm(q[0])})` : C(q[1]) }), o.h || 74, w)), cols, o.gap || 8);
}
/** picture + word with a gap + chips; items = [w, before, right, after, wrong…] */
function gap(rng, items, o = {}) {
  const cols = o.cols || 2, n = Math.min(o.n || 2, items[0].length - 3), pos = X.positions(rng, items.length, n), w = (W - (cols - 1) * 10) / cols; say(items.map((q) => q[0]));
  return X.grid(items.map((q, i) => rowOf(i, () => pc(q[0], o.sz || 54) + X.col(X.row(gapWord(C(q[1]), C(q[3]), o.fs || 23), 0) + wpick(rng, C(q[2]), q.slice(4, 3 + n).map(C), pos[i], { fs: o.cs || 18, h: 33, minW: 42, pad: 8, gap: 6, calc: 'buco:' + q[0] }), 4), o.h || 88, w)), cols, o.gap || 8);
}
const gapWord = (a, b, fs = 23, wd = 44) => `${a ? X.t(a, fs, { read: false }) : ''}<span class="no-ans" data-dk-box data-it-gap="1" style="width:${wd}px;height:${fs + 9}px;margin:0 3px;border-style:dashed;border-width:1.6px"></span>${b ? X.t(b, fs, { read: false }) : ''}`;
/** a word to read, then its picture among others; items = [word or sentence, right, wrong…] */
function leggi(rng, items, o = {}) {
  const n = Math.min(o.n || 3, items[0].length - 1), pos = X.positions(rng, items.length, n);
  return X.col(items.map((q, i) => rowOf(i, () => `<div style="flex:1 1 auto">${X.t(C(q[0]), o.fs || 23)}</div>` + ppick(rng, q[1], q.slice(2, 1 + n), pos[i], { sz: o.sz || 50, calc: 'leggi:' + q[0] }), o.h || 68)).join(''), o.gap || 6);
}
/** picture, then its word among others; items = [w, right word, wrong…] */
const nomi = (rng, items, o = {}) => chips(rng, items, { calc: 'nome', minW: 70, ...o });
/** the word under the picture, a box a syllable; given = indexes of syllables that are printed */
function scrivi(items, o = {}) {
  const cols = o.cols || 2, w = (W - (cols - 1) * 10) / cols; say(items.map((q) => (Array.isArray(q) ? q[0] : q)));
  return X.grid(items.map((q, i) => { const [wd, given] = Array.isArray(q) ? q : [q, []]; const four = syl(wd).length > 3 && cols > 1; return rowOf(i, () => pc(wd, four ? 44 : o.sz || 58) + X.sounds(syl(wd).map(C), given || [], { even: true, w: four ? 49 : o.bw || 62, h: o.bh || 42, fs: 23, calc: 'sillabe:' + wd }), o.h || 76, w); }), cols, o.gap || 8);
}
/** the teacher says one of the syllables or words of the row */
function ascolta(rng, items, o = {}) {
  const cols = o.cols || 2, n = items[0].length, pos = X.positions(rng, items.length, n), w = (W - (cols - 1) * 10) / cols;
  X.readAloud(o.label || 'Da dire a voce alta', X.rows(items.map((q) => C(q[0])), ' · '));
  return X.grid(items.map((q, i) => rowOf(i, () => wpick(rng, C(q[0]), q.slice(1).map(C), pos[i], { fs: o.fs || 21, minW: o.minW || 54, calc: 'ascolta' }), o.h || 52, w)), cols, o.gap || 8);
}
/** sentence, true or not for the picture beside it: items = [sentence, picture, true?] */
function vero(rng, items, o = {}) {
  const l = X.unpat(rng, items, (q) => q[2]); say(l.map((q) => q[1])); const a = o.words || ['sì', 'no'];
  return X.col(l.map((q, i) => rowOf(i, () => pc(q[1], o.sz || 52) + `<div style="flex:1 1 auto">${X.t(C(q[0]), o.fs || 22)}</div>` + X.pick(a.map(C), q[2] ? 0 : 1, { h: 34, minW: 52, fs: 18, gap: 8, calc: 'vero:' + q[0] }), o.h || 66)).join(''), o.gap || 6);
}
/** letters to find: rows of small cells; items = [letter, looks…] */
function trova(rng, rowsOf, o = {}) {
  return X.col(rowsOf.map(([g, looks, k], i) => { const n = o.n || 11, num = X.num(i), cells = X.unpat(rng, Array(k).fill(0).map(() => ({ text: g, right: true })).concat(rng.shuffle(looks.slice()).concat(rng.shuffle(looks.slice())).slice(0, n - k).map((x) => ({ text: x, right: false }))), (c) => c.right); return X.row(num + X.snd(g, 26) + `<div style="width:8px"></div>` + `<div style="flex:1 1 auto">${X.multi(cells, { h: o.h || 38, minW: o.minW || 40, fs: o.fs || 23, wrap: false, keyText: `${k} volte ${g}` })}</div>`, 8, `width:${W}px`); }).join(''), o.gap || 6);
}
/** syllables or words the class reads together */
const leggiInsieme = (list, o = {}) => X.cream(`<div style="display:flex;flex-wrap:wrap;justify-content:space-around;width:100%;row-gap:4px">${list.map((s) => X.t(C(s), o.fs || 26, { read: o.read === true ? undefined : false })).join('')}</div>`, W, o.h || 50, 'padding:0 14px;');
/** a rule in a frame */
const regola = (html, h = 54) => X.cream(`<div class="no-p" data-dk-box data-c3-fit="1" style="font-size:18px;line-height:25px;width:${W - 36}px">${html}</div>`, W, h, 'padding:0 18px;');
const b = (s) => `<b style="color:${T.teal}">${esc(s)}</b>`;
/** numbered lanes for a dictation; the words stand on the teacher page only */
function dettato(words, o = {}) {
  X.readDict(o.label || 'Dettato', words); const cols = o.cols || 2, w = Math.floor((W - (cols - 1) * 14) / cols), start = o.from || 1;
  // STAMPATO MAIUSCOLO: a square for every sign, spaces and full stop too; the longest word or sentence decides how many
  const nQ = o.one ? 1 : Math.max(Math.floor((w - 28) / Q), ...words.map((s) => [...s].length)), sQ = o.one ? Q : Math.min(Q, Math.floor((w - 28) / nQ));
  const one = (s, i) => { const lab = `<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;width:20px;color:${T.teal}">${start + i}</span>`, lane = caps() ? quadEmpty(nQ, { write: s, s: sQ }) : riga([], { w: w - 28, write: s, X: o.X }); const lb = X.nextLab(); X.page().keys.push([lb, s, '']); return X.row(lab + `<div data-c3-item="${lb}" data-c3-key="${esc(s)}" data-no-calc="dettato">${lane}</div>`, 6); };
  return `<div style="display:grid;grid-template-columns:repeat(${cols},max-content);justify-content:space-between;row-gap:${o.gap || 8}px;width:${W}px">${words.map(one).join('')}</div>`;
}
/** a text to read: a line a sentence, a picture beside it */
function testo(lines, o = {}) {
  const fs = o.fs || 21, lh = o.lh || Math.round(fs * 1.5), sz = o.sz === undefined ? 100 : o.sz, inW = W - 36 - (o.p ? sz + 16 : 0), h = Math.max(lines.length * lh + (o.t ? 34 : 0) + 18, o.p ? sz + 14 : 0);
  const body = X.col((o.t ? `<span class="no-t" data-dk-box data-no-title="1"${o.read === false ? '' : ' data-no-read="1"'} style="font-size:22px;line-height:32px;color:${T.teal}">${esc(o.t)}</span>` : '') + lines.map((s, i) => X.row((o.numbers ? `<span class="no-t" data-dk-box style="font-size:15px;line-height:${lh}px;color:${T.teal};width:18px">${i + 1}</span>` : '') + X.t(s, fs, { read: o.read, style: `line-height:${lh}px` }), 8)).join(''), 0, `width:${inW}px`);
  if (o.p) { X.page().textPic = o.p; }
  return X.cream(X.row(body + (o.p ? pc(o.p, sz) : ''), 16), W, h, 'padding:0 18px;', ' data-no-text="1"');
}
/** questions with options: items = [question, right, wrong, wrong] */
function domande(rng, items, o = {}) {
  const n = Math.min(o.n || 3, items[0].length - 1), pos = X.positions(rng, items.length, n);
  return X.col(items.map((q, i) => { const nn = X.num(i); return X.card(X.col(X.row(nn + X.t(q[0], o.qs || 19), 10) + `<div style="padding-left:30px">${wpick(rng, q[1], q.slice(2, 1 + n), pos[i], { fs: o.fs || 18, h: 34, minW: 60, calc: 'testo:' + q[0] })}</div>`, 5), W, o.h || 82, 'padding:0 12px;'); }).join(''), o.gap || 6);
}
/** statements about the text: items = [sentence, true?] */
function veroTesto(rng, items, o = {}) {
  const l = X.unpat(rng, items, (q) => q[1]);
  return X.col(l.map((q, i) => rowOf(i, () => `<div style="flex:1 1 auto">${X.t(C(q[0]), o.fs || 20)}</div>` + X.pick((o.words || ['vero', 'falso']).map(C), q[1] ? 0 : 1, { h: 34, minW: 64, fs: 18, gap: 8, calc: 'testo:' + q[0] }), o.h || 50)).join(''), o.gap || 6);
}
/** a small circle to colour: «mi riesce» */
const ring = (s = 28) => `<span data-dk-box data-lc-open="1" style="display:block;flex-shrink:0;width:${s}px;height:${s}px;border:2.5px solid ${T.teal};border-radius:50%;box-sizing:border-box;background:#FFFFFF"></span>`;
const controllo = (labels, h = 46) => {
  const l = labels.map(C), two = caps() && l.reduce((n, s) => n + s.length * 10.6 + 45, 0) > W - 20, r = (q) => X.row(q.map((s) => X.row(ring(24) + X.small(s), 7)).join(''), 14, 'width:100%;justify-content:space-between'), m = Math.ceil(l.length / 2);
  return X.cream(two ? X.col(r(l.slice(0, m)) + r(l.slice(m)), 4, 'width:100%') : r(l), W, two ? h + 26 : h, 'padding:0 14px;');
};
/** words or pictures sorted: a table of rooms, each item circles the head of its room; items = [w, room index]; pics = pictures */
function stanze(rng, heads, items, o = {}) {
  const l = rng.shuffle(items.slice()), cols = o.cols || 2, w = (W - (cols - 1) * 10) / cols; const fine = K0(rng, l, heads.length);
  if (o.pics) say(fine.map((q) => q[0]));
  return X.grid(fine.map((q, i) => rowOf(i, () => (o.pics ? pc(q[0], o.sz || 50) : `<div style="flex:1 1 auto">${X.t(C(q[0]), o.fs || 22)}</div>`) + X.pick(heads.map((h) => (typeof h === 'string' ? C(h) : h)), q[1], { h: 33, minW: o.minW || 44, fs: o.hs || 17, pad: 8, gap: 6, calc: 'stanza:' + q[0], keyText: `${/[.!?…]$/.test(q[0]) ? `«${C(q[0])}»` : C(q[0]) + ':'} ${typeof heads[q[1]] === 'string' ? C(heads[q[1]]) : heads[q[1]].text}` }), o.h || 52, w)), cols, o.gap || 7);
}
/** an order in which the rooms make no pattern */
function K0(rng, l, m) { const pv = (X.page().v - 1) % 5; for (let k = 0; k < 300; k++) { const q = rng.shuffle(l.slice()), a = q.map((x) => x[1]); if (m === 2 && k < 200 && a.some((x, j) => (j % 5 === pv && x !== 0) || (j % 5 === (pv + 1) % 5 && x !== 1))) continue; if (a.every((x, i) => !i || x === (a[i - 1] + 1) % m) || (a.length > 3 && a.join('') === a.slice().reverse().join(''))) continue; if (a.some((x, i) => i > 1 && x === a[i - 1] && x === a[i - 2])) continue; return q; } return l; }
/** pages: PAGES[key] = { fn, short, stage, aim, hint, sign } */
const sec = X.sec;
/* ------------------------------------------------------------------ no word of an answer is printed elsewhere on the page */
const tok = (t) => String(t).toLowerCase().split(/[^a-zàèéìòù]+/).filter(Boolean);
/** k items of a list for copy v whose text (of(item)) has none of the words in `via`; keeps the order of X.vuoro, so the copies stay different */
function libere(list, k, v, salt, via, of = (q) => (Array.isArray(q) ? q[0] : q)) {
  const bad = new Set([...via].flatMap(tok)), ok = (q) => !tok(of(q)).some((t) => bad.has(t));
  for (let n = k; n <= list.length; n++) { const o = X.vuoro(list, n, v, salt).filter(ok); if (o.length >= k) return o.slice(0, k); }
  throw new Error(`it-lit-1: only ${list.filter(ok).length} of ${list.length} items (${salt}) are free, wanted ${k}`);
}
/** sentences with different pictures: [text, picture, …] */
function frasi(list, k, v, salt, via) { const bad = new Set([...via].flatMap(tok)), seen = new Set(), o = X.vuoro(list, list.length, v, salt).filter((q) => !tok(q[0]).some((t) => bad.has(t)) && !seen.has(q[1]) && seen.add(q[1])); if (o.length < k) throw new Error(`it-lit-1: only ${o.length} sentences (${salt}) are free, wanted ${k}`); return o.slice(0, k); }
const builder = (PAGES) => (key, args, ctx) => { const M = PAGES[key]; if (!M) throw new Error('it-lit-1: no page ' + key); const lv = args.difficulty, at = (v) => (Array.isArray(v) ? v[lv - 1] : v); const go = (c) => X.buildPage(key.toLowerCase().replace(/[^a-z0-9]+/g, '-'), { sign: true, ...M, stage: at(M.stage), short: at(M.short), aim: at(M.aim), root: { minH: 690, ...(M.root || {}) } }, args, c, {});
  // the words of a page are chosen so that no answer stands elsewhere; copies 1-5 always find enough, a later one may take the next set
  const v = Number(ctx.seedVariant || ctx.variant || 1); for (let k = 0; ; k++) { try { return go(k ? { ...ctx, variant: v + 5 * k, seedVariant: v + 5 * k } : ctx); } catch (e) { if (v <= 5 || k > 8 || !/are free, wanted|no letter for/.test(e.message)) throw e; } } };

module.exports = { tok, libere, frasi, X, F, W, H2, T, esc, TV, UNIT, SR, CW, caps, C, syl, isPic, pc, nm, say, quote, strokes, quadri, quadLetter, quadWord, quadEmpty, riga, rigaH, righe, rigaDi, rigaLetter, wordW, curFace, cur, writeLetter, writeWord, writeLines, picMulti, ppick, wpick, rowOf, chips, gap, gapWord, leggi, nomi, scrivi, ascolta, vero, trova, leggiInsieme, regola, b, dettato, testo, domande, veroTesto, ring, controllo, stanze, stanzeOrder: K0, sec, builder, Q };
