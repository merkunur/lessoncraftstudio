/**
 * _fi-world-2y-kit.js: the kit of the Finnish 2. luokka pages of yhteiskunta and katsomus (batch fi-world-2y, Daily Teaching System,
 * 2026-12-25). The layout and the dealing of copies are those of _no-world-2-kit.js; every word is Finnish. A figure is one string:
 * 'theme/noun' or 'su/noun' (library) · '@x' (this batch, else the Norwegian batch) · '!x' _no-world-1-art · 'n1:' 'n2:'
 * _nl-world-1/2-art · 'o:' 'k:' _sv-world-k-art · 'w:' 'c:' _sv-world-1-art · 'P:' _sv-p-themes-art · '2:' '3:' _sv-world-2/3-art ·
 * '1:' '4:' '5:' '6:' the French batches · 'F:' the Finnish batch fi-world-1 · 'f:' a family. '#2' after a scene = which child. Drawings with foreign words are drawn
 * anew in _fi-world-2y-art.js; the gate reads every text of every drawing.
 */
'use strict';
const S = require('./_sv-world-1-kit.js');
const ME = require('./_fi-world-2y-art.js');
const NO1 = require('./_no-world-1-art.js');
const nlArt = { n1: null, n2: null };
const nla = (p) => (nlArt[p] = nlArt[p] || require(p === 'n1' ? './_nl-world-1-art.js' : './_nl-world-2-art.js'));
const PT = require('./_sv-p-themes-art.js');
const MORE = { 2: require('./_sv-world-2-art.js'), 3: require('./_sv-world-3-art.js') };
/** the French batches: only pictures without a word or a French sign on them are taken from there */
/** the finished drawings of the Finnish 1. luokka batch */
let FI1; const fi1 = () => (FI1 = FI1 || (require('./_fi-world-1-art2.js'), require('./_fi-world-1-art3.js'), require('./_fi-world-1-art.js').mine));
const FRA = {}; const fra = (p) => (FRA[p] = FRA[p] || (p === '1' ? (require('./_fr-world-1-art6.js'), require('./_fr-world-1-art.js')) : p === '4' ? require('./_fr-world-2-art.js') : p === '5' ? require('./_fr-world-3-art.js') : require('./_fr-world-k-art.js')));
const { N, K, W, DK, ART, KA, est, esc } = S;

/* ---------------------------------------------------------------- text */
/** Finnish typography: ’, a short dash, a number and its unit on one line */
const NB = '\u00a0', UN = 'cm|mm|m|km|g|kg|l|dl|€|°C|grammaa|litraa|desiä|senttiä|euroa|astetta|vuotta|vuoden|vuotiaana|kuukautta|viikkoa|päivää|vuorokautta|tuntia|minuuttia|sekuntia|lasta|oppilasta|ääntä|kertaa|askelta|hammasta|pisaraa|prosenttia|tammikuuta|helmikuuta|maaliskuuta|huhtikuuta|toukokuuta|kesäkuuta|heinäkuuta|elokuuta|syyskuuta|lokakuuta|marraskuuta|joulukuuta';
const ty = (s) => String(s).replace(/'/g, '’').replace(new RegExp(`(\\d\\.?) (?=(?:${UN})(?![a-zåäö]))`, 'g'), '$1' + NB).replace(/(\d\.) (?=luok)/g, '$1' + NB).replace(/\b(kello|klo|taso|sivu) (?=\d)/g, '$1' + NB).replace(/ (?=–)/g, NB);
const NOSV = [[/^Hej!$/, 'Hei!'], [/^Orden:$/, 'Sanat:']];
/** the Swedish words of the shared parts, in the text of the finished markup, never in its attributes */
const typo = (html) => html.replace(/>([^<>]+)</g, (m, t) => { let x = t; for (const [a, b] of NOSV) if (a.test(x.trim())) x = b; return '>' + ty(x) + '<'; });

/** where a long title breaks on the page: after a colon or a question mark, else near the middle */
const TWO = [];
function brk(t) { const x = ty(t), m = /[:?!] /.exec(x), w = TWO.find((h) => x.startsWith(h + ' ')); if (w) return [x.slice(0, w.length), x.slice(w.length + 1)].map((y) => y.replace(/ /g, '\u00A0')).join(' '); if (x.length < 26 || !m) return x; const a = x.slice(0, m.index + 1), b = x.slice(m.index + 2), tie = (s) => s.replace(/ /g, '\u00A0'); return a.length > 7 && b.length > 5 && a.length < 27 && b.length < 27 ? tie(a) + ' ' + tie(b) : x; }

/** the same two halves on the teacher page */
const teacherTitle = (t) => { const b = brk(t); return b.includes('\u00A0') ? 'Opettajalle:\u00A0' + b : ty('Opettajalle: ' + t); };

/* ---------------------------------------------------------------- figures */
const cache = {};
function reg(kind, name, fn) { const id = `fi2y-${kind}-${name}`; const at = kind.startsWith('s') ? ART.OSC : ART.OWN; if (!at[id]) at[id] = fn; return id; }
function fig(k) {
  if (!k || typeof k !== 'string') return k || null;
  if (cache[k]) return { ...cache[k] };
  const m = /^(!|@|F:|n1:|n2:|o:|k:|w:|c:|P:|1:|2:|3:|4:|5:|6:|f:)?(.+?)(?:#(\d+))?$/.exec(k), [, p, n, v] = m, vv = v === undefined ? {} : { v: Number(v) }; let f;
  const from = (own, sc, tag) => (own[n] ? { own: reg('o' + tag, n, own[n]) } : sc[n] ? { osc: reg('s' + tag, n, sc[n]), ...vv } : null);
  if (!p) f = /^su\//.test(n) ? { art: n.slice(3) } : { pic: n };
  else if (p === '@') f = from(ME.OWN, ME.SC, 'm');
  else if (p === 'F:') f = from(fi1().OWN, fi1().SC, 'F');
  else if (p === '!') f = from(NO1.OWN, NO1.SC, 'n');
  else if (p === 'n1:' || p === 'n2:') f = from(nla(p.slice(0, 2)).OWN, nla(p.slice(0, 2)).SC, p.slice(0, 2));
  else if (p === 'o:') f = KA.OBJ[n] && { obj: n };
  else if (p === 'k:') f = KA.SC[n] && { sc: n, ...vv };
  else if (p === 'w:') f = ART.OWN[n] && { own: n };
  else if (p === 'c:') f = ART.OSC[n] && { osc: n, ...vv };
  else if (p === 'P:') f = from(PT.OBJ, PT.SC, 'p');
  else if (p === 'f:') f = KA.FAM[n] && { osc: reg('sf', n, () => KA.R(0, 0, 160, 124, '#F4F8EE', 0, 0) + KA.R(0, 96, 160, 28, '#DCEBCB', 0, 0) + KA.FAM[n]()) };
  else if (/[1456]/.test(p)) { const A = fra(p[0]); f = from(A.OWN || {}, A.SC || A.OSC || {}, 'y' + p[0]); }
  else f = from(MORE[p[0]].OWN, MORE[p[0]].OSC, 'x' + p[0]);
  if (!f) throw new Error('fi-world-2y: no picture ' + k);
  cache[k] = f; return { ...f };
}

/* ---------------------------------------------------------------- the helper of one page */
const lines = (s) => [].concat(s || []).filter(Boolean);
/** k things for this copy, whatever they are (take() of the kit below joins lists) */
const some = (pool, k, ctx, tag) => S.take(pool.map((_, i) => i), k, ctx, tag).map((i) => pool[i]);
const swKey = (p) => { p.key = p.key.replace(/\bbild (\d)/g, 'kuva $1').replace(/\brad (\d)/g, 'rivi $1'); return p; };
/** all the keys of n rows with two choices (0 = the first column): never all the same from three rows on, at most three in a row */
function keysOf(n, k0, k1, sizes) { const out = []; for (let b = 0; b < 2 ** n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1), z = a.filter((x) => !x).length, o = n - z; if (z > k0 || o > k1 || (sizes && z !== sizes[0])) continue; if (n > 2 && (!z || !o)) continue; if (n > 4 && a.some((x, i) => i > 2 && x === a[i - 1] && x === a[i - 2] && x === a[i - 3])) continue; if (n > 5 && Math.min(z, o) < 2) continue; out.push(a); } return out; }
/** rows for two columns: over the 15 copies of a type every key is used before one comes again; the pools are used from end to end */
function two(pools, n, ctx, id, lv, i, sizes) {
  const K2 = S.B.makeRng('fi2y|' + id + '|' + n + '|keys').shuffle(keysOf(n, pools[0].length, pools[1].length, sizes)), no = S.noOf(ctx), of = (v) => K2[((lv - 1) * 5 + (v - 1) + i * 7) % K2.length]; if (!K2.length) throw new Error('fi-world-2y: the pool is too small: ' + id);
  const L = pools.map((q, c) => S.B.makeRng('fi2y|' + id + '|' + lv + '|' + i + '|' + c).shuffle(q.slice())), at = [0, 0];
  for (let v = 1; v < no; v++) for (const x of of(v)) at[x]++;
  return of(no).map((c) => ({ c, x: L[c][at[c]++ % L[c].length] }));
}
/** the right side of a matching board: no line runs straight across (review, 2026-12-25); five copies in a row differ */
function board(P, n, ctx, key) { const L = n < P.length ? S.take(P, n, ctx, key) : S.perm(n, ctx, key).map((i) => P[i]); const O = S.B.makeRng('fi2y|' + key + '|cross').shuffle(S.B.orders(n).filter((a) => a.every((x, i) => x !== i))); return [L, O[(S.noOf(ctx) - 1) % O.length]]; }
/** steps that stand almost in the right order are dealt again (review, 2026-12-25) */
const sekaisin = (p) => (p.length === 5 && p.filter((x, i) => x === i).length > 2 ? [3, 0, 4, 1, 2] : p);
function at0(id, lv, ctx) {
  let tw = 0;
  let i = 0; const key = () => `fi2y-${id}-${lv}-${i++}`;
  const row = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  const c = {
    ctx, lv, no: S.noOf(ctx), pair: S.pairOf(ctx), ty, fig, key,
    /** one of the list for this copy (the two copies of a pair get different ones) */
    un: (list) => list[(S.noOf(ctx) - 1) % list.length],
    prends: (pool, n) => some(pool, n, ctx, key()),
    melange: (list) => S.perm(list.length, ctx, key()).map((k) => list[k]),
    tri: (h, cols, pools, n, o = {}) => (cols.join() === 'kyllä,ei' ? ringSort : S.sort)(h, cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x)), (pools.length === 2 ? two(pools, n, ctx, id, lv, tw++, o.sizes) : S.T(pools, n, ctx, key(), o.sizes || null)).map(({ c: j, x }) => ({ ...row(x), key: j })), o),
    relie: (h, pairs, n, o = {}) => { const P = pairs.map((p) => ({ l: { f: fig(p[0]), text: p[1] || '', key: p[4] || p[1] || p[5] || p[3] }, r: { f: fig(p[2]), text: p[3] || '', key: p[5] || p[3] } })); return swKey(S.match(h, ...board(P, n, ctx, key()), o)); },
    vf: (h, yes, no, n, o = {}) => { const R = two([yes, no], n, ctx, id, lv, tw++, o.sizes).map(({ c, x }) => (Array.isArray(x) ? [x[1], c === 0, fig(x[0])] : [x, c === 0])); return o.labels ? ring(h, R, S.tf(h, R, o), o) : ov(h, R, o); },
    q: (h, pool, n, o = {}) => { const R = S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: fig(f) })), n, ctx, key(), o.k || 0); return S.ask(h, R, jevn(R, o)); }, // one long row: every row of the part stacked, no box stands half empty
    coche: (h, yes, no, nr, nw, o = {}) => { const f = (L) => L.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })); return S.pick(h, S.mix(f(yes), f(no), nr, nw, ctx, key()), o); },
    ordre: (h, L, o = {}) => S.order(h, L.map(row), S.perm(L.length, ctx, key()), o),
    etapes: (h, L, o = {}) => S.steps(h, L.map(row), sekaisin(S.perm(L.length, ctx, key())), o),
    /** write the missing word; rows [fig, text, answer] */
    mots: (h, rows, n, o = {}) => { const R = (o.fixe ? rows : some(rows, n, ctx, key())).map(([f, text, ans]) => ({ f: fig(f), text, ans: ans || 'oma vastaus' })), all = [...new Set(R.map((r) => r.ans).concat(o.plus || []))], b = S.B.makeRng(key() + S.noOf(ctx)).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); const p = plass(S.fill, h, R, o.nobank ? [] : b, { bankLab: 'Sanat:', ...o }); if (o.nobank) p.words = (o.fixe ? rows : R).map((r, j) => (r.text || (r[1] || '')) + '>' + j); return p; },
    lettres: (h, rows, o = {}) => (rows.some((r) => String(r[1]).length > 2) ? kirjat : S.letters)(h, (o.fixe ? rows.map((_, k) => k) : S.perm(rows.length, ctx, key())).slice(0, o.n || rows.length).map((k) => rows[k]).map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), o),
    liste: (h, items, o = {}) => { const p = S.check(h, items.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o); if (!(p.words || []).length) p.words = items.map((x) => (Array.isArray(x) ? x[1] : x)); return p; },
    choix: (h, items, o = {}) => S.choose(h, items.map(([f, text]) => ({ f: fig(f), text })), o),
    dessine: (h, labs = '', o = {}) => S.draw(h, labs, o),
    ecris: (h, n = 2, start = '', key = '') => ({ ...S.write(h, n, { start }), ...(key ? { key } : {}), more: (m) => S.write(h, n + m, { start }).body }),
    /** a sheet for what the child finds out: rows [fig, text], a box (or a face) in every column, no key */
    ark: (h, rows, cols, o = {}) => ark(h, rows.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o),
    lis: (h, s, f, o = {}) => S.text(h, s, fig(f), o),
    regle: (s) => S.rule(s),
    /** a drawing of its own height: fn(w, px) -> inner svg markup of vb */
    grand: (h, name, vb, fn, { min, max = min, ...o }) => S.art(h, (px) => big(name, vb, fn, px), { min, max, ...o }),
    art: (h, html, o) => S.art(h, html, o),
  };
  return c;
}
/** right or wrong, one way on every Finnish page: the child writes O (oikein) or V (väärin) in one empty box */
function ov(h, rows, { min = 46, max = 72, figMax = 64 } = {}) {
  const n = rows.length, ln = Math.max(...rows.map((r) => est(r[0], W - 32 - 100 - (r[2] ? 40 : 0)))), m = Math.max(min, 46, ln * 22 + 12, rows.some((r) => r[2]) ? 58 : 0);
  return { kind: 'tf', h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6, fs = Math.max(48, Math.min(rh - 8, figMax));
      return rows.map(([s, right, f], i) => S.card((f ? S.fig(f, fs, i) : S.letter(i)) + S.flexSent(s) + `<div data-c3-item="s${i + 1}" data-c3-key="${right ? 'O' : 'V'}" style="flex-shrink:0">${N.S.numBox(34)}</div>`, `${S.grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); },
    key: rows.map(([, r, f], i) => `${f ? i + 1 : 'abcdefgh'[i]} ${r ? 'O' : 'V'}`).join(', '), words: rows.map((r) => r[0]) };
}
/** kyllä or ei behind each sentence, to be circled (lesson 25: never ticked); base = the same part with boxes, for its key and its words */
const RW = 62;
function ring(h, rows, base, { labels = ['kyllä', 'ei'], min = 46, max = 72, figMax = 64 } = {}, pre = 's') {
  const n = rows.length, ln = Math.max(...rows.map((r) => est(r[0], W - 32 - 2 * RW - 60 - (r[2] ? S.figW(r[2], 52) - 14 : 0)))), m = Math.max(min, ln * 22 + 12, rows.some((r) => r[2]) ? 56 : 0);
  return { ...base, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6, fs = Math.max(48, Math.min(rh - 8, figMax));
      return rows.map(([s, right, f], i) => S.card((f ? S.fig(f, fs, i) : S.letter(i)) + S.flexSent(s) + `<div data-c3-item="${pre}${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" data-fi2y-ring="1" style="display:flex;gap:6px;flex-shrink:0">${labels.map((l, j) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(l)}" data-c3-right="${(j === 0) === !!right ? 1 : 0}" style="display:flex;align-items:center;justify-content:center;width:${RW}px;height:34px;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:22px;color:#33302B">${esc(l)}</span>`).join('')}</div>`, `${S.grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); } };
}
const ringSort = (h, cols, rows, o = {}) => ring(h, rows.map((r) => [r.text, r.key === 0, r.f]), S.sort(h, cols, rows, o), { min: 50, max: 84, figMax: 76, ...o, labels: ['kyllä', 'ei'] }, 'r');
/** like letters, but the answer is a word, a year or a sum: the child gets room for it behind the question (a line for a word, a box for a number) */
function kirjat(h, rows, { cols = 1, min = 46, max = 60, figMax = 52 } = {}) {
  const base = S.letters(h, rows, { cols, min, max, figMax }), word = (a) => !/^\d/.test(a), ww = Math.max(120, Math.min(250, Math.max(0, ...rows.filter((r) => word(r.ans)).map((r) => r.ans.length)) * 15 + 30)), wide = Math.max(0, ...rows.filter((r) => !word(r.ans)).map((r) => r.ans.replace(/\D/g, '').length)), bw = wide > 2 ? 88 : 52;
  const n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), aw = Math.max(...rows.map((r) => (word(r.ans) ? ww : bw + (/€/.test(r.ans) ? 24 : 0)))), tl = Math.max(...rows.map((x) => est(x.text, cw - 34 - aw - (x.f ? 56 : 0)))), m = Math.max(min, 48, tl * 22 + 10);
  const plats = (a) => (word(a) ? K.writeRow(ww, 40) : `<div class="s1-numbox" data-dk-box data-s1-num="1" style="width:${bw}px;height:38px"></div>${/€/.test(a) ? '<span data-fi2y-yks="1" class="s1-word" data-dk-box style="font-size:19px;margin-left:6px">€</span>' : ''}`);
  return { ...base, min: n * (m + 7), max: n * (Math.max(max, m) + 7), body: (px) => { const rh = Math.floor(px / n) - 7; let o = ''; for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${S.grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => K.card((x.f ? S.fig(x.f, Math.max(48, Math.min(rh - 6, figMax)), i) : '') + S.flexSent(x.text) + `<div data-c3-item="b${r * cols + i + 1}" data-c3-key="${esc(x.ans)}" style="flex-shrink:0;display:flex;align-items:center">${plats(x.ans)}</div>`, cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 12px;')).join('') + '</div>'; return o; } };
}
function ark(h, rows, cols, { min = 56, max = 80, colW, faces = false, group = null, key = 'oppilaan omat rastit' } = {}) {
  const C = cols.length, n = rows.length, hasF = !faces && cols.some((c) => c.f), headH = (hasF ? (cols.some((c) => c.text.length > 9) ? 94 : 76) : faces ? 8 : cols.some((c) => c.text.length > 11) ? 46 : 32) + (group ? 26 : 0), cw = colW || Math.max(54, Math.min(108, Math.floor(400 / C))), leftW = W - 32 - C * cw;
  return { kind: 'ark', h, min: headH + n * (min + 6), max: headH + n * (max + 6), w: n, key, words: rows.map((r) => r.text),
    body: (px) => {
      const rh = Math.floor((px - headH) / n) - 6, fs = Math.max(44, Math.min(rh - 8, 76));
      const head = `<div style="display:flex;padding:0 16px;height:${headH}px;flex-shrink:0;align-items:flex-end"><div style="width:${leftW}px"></div><div>${group ? `<div style="display:flex">${group.map((g) => `<div class="w1-cap" data-dk-box style="width:${cw * C / group.length}px;height:24px">${esc(g)}</div>`).join('')}</div>` : ''}${faces ? '' : `<div style="display:flex">${cols.map((c) => `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end">${c.f ? S.fig(c.f, 48) : ''}<div class="w1-cap" data-dk-box style="width:${cw - 4}px;font-size:16px;line-height:19px">${esc(c.text)}</div></div>`).join('')}</div>`}</div></div>`;
      return head + rows.map((r, i) => K.card(`<div style="display:flex;align-items:center;gap:12px;width:${leftW}px">${r.f ? S.fig(r.f, fs, i) : ''}${S.flexSent(r.text)}</div>` + cols.map((c, j) => `<div style="width:${cw}px;display:flex;justify-content:center;${group && j === C / 2 ? 'border-left:2px dashed #CFC6B4;' : ''}">${faces ? S.fig(c.f, 48) : K.tick(28, 'data-ns-tick="1"')}</div>`).join(''), '100%', rh, '', 'display:flex;align-items:center;padding:0 14px;margin-bottom:6px;flex-shrink:0;')).join('');
    } };
}
/** a wide drawing of this batch: vb = [w, h] */
function big(name, vb, fn, px, w = W) { const hh = Math.floor(Math.min(px, w * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${fn()}</svg></div></div>`; }

/** one question with a long row of options: every question of the part stacks its options */
function jevn(R, o) { const st = R.map((r) => r.o.reduce((x, t) => x + t.length * 8.8 + 52, 0) > W - 34 - (r.f ? 70 : 36)); return o.stack == null && new Set(st).size > 1 ? { ...o, stack: true } : o; }
/** how long the line must be for a word in a child's hand */
const LINJE = (ans) => (ans === 'oma vastaus' ? 200 : Math.max(96, ans.length * 13 + 22));
/** S.fill, but a long sentence takes two lines, so that the word it asks for fits on the writing line beside it */
function plass(fill, h, R, bank, o) {
  const cw = Math.floor((W - ((o.cols || 1) - 1) * 10) / (o.cols || 1)), room = (x) => cw - 32 - (x.f ? (o.figMax || 78) + 36 : 0) - LINJE(x.ans) - 10, long = (x) => x.text && Math.round(x.text.length * 9.2 + 6) > room(x);
  if (!R.some(long)) return fill(h, R, bank, o);
  const L = Math.max(...R.map((x) => (long(x) ? est(x.text, room(x), 17) : 1))), min = Math.max(o.min || 58, L * 21 + 14), p = fill(h, R, bank, { ...o, min, max: Math.max(o.max || 84, min) }), b = p.body;
  return { ...p, body: (px) => { let s = b(px); R.forEach((x) => { if (!long(x)) return; const t0 = Math.round(x.text.length * 9.2 + 6), t = room(x), at = s.indexOf(`style="width:${t0}px;font-size:17px">${esc(x.text)}</span>`); if (at < 0) throw new Error('fi-world-2y: no sentence to break: ' + x.text); const j = s.indexOf('</svg>', at), svg = s.indexOf('<div data-dk-box data-dk-writerow', at); s = s.slice(0, at) + `style="width:${t}px;font-size:17px;line-height:21px;white-space:normal;text-wrap:balance">${esc(x.text)}</span>` + s.slice(s.indexOf('</span>', at) + 7, svg) + S.N.K.writeRow(cw - 32 - (x.f ? 0 : 0) - t - 10 - (x.f ? (o.figMax || 78) + 36 : 0), 44) + s.slice(s.indexOf('</div>', j) + 6); }); return s; } };
}
/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640, GAP = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
function compose(p, lv, out) {
  const P = out.parts.filter(Boolean), fixed = P.reduce((a, q) => a + headH(q), 0) + (P.length - 1) * 10, minSum = P.reduce((a, q) => a + q.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`fi-world-2y: ${p.id} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((q) => q.kind + ' ' + Math.round(q.min + headH(q))).join(', ')})`);
  const px = P.map((q) => q.min); let left = AVAIL - fixed - minSum;
  /* native review 2026-12-22: a box is as high as its text; the room goes to the writing lines first (two more at most), then to the boxes */
  const wr = P.findIndex((q) => q.more), snug = P.map((q) => (q.kind === 'ask' ? Math.min(q.max, q.min + 6 * (q.words.length || 1)) : q.max)); let plus = 0;
  if (wr >= 0) { let L = left; P.forEach((q, i) => { if (q.w) L -= Math.min(snug[i] - px[i], Math.max(0, L)); }); plus = Math.min(2, Math.floor(L / 47)); if (plus > 0) { px[wr] += plus * 47; left -= plus * 47; P[wr] = { ...P[wr], body: P[wr].more(plus) }; } }
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((q, i) => (q.w && px[i] < q.max ? q.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((q, i) => { if (!open[i]) return; const g = Math.min(q.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((q) => (q.h && !q.plain ? ++k : 0));
  const html = P.map((q, i) => `<div data-w1-part="${q.kind}" style="flex:${q.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${q.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(q.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${q.attrs ? ' ' + q.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${GAP[q.kind] || 6}px">${q.body(Math.floor(px[i]))}</div></div>`).join('');
  const cle = P.map((q, i) => (q.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${q.key}` : '')).filter(Boolean).concat(lines(out.key)).join('\n');
  const parts = [{ label: 'Näin teette', text: lines(out.how).join(' ') }, ...(out.read ? [{ label: 'Lue ääneen', text: lines(out.read).join('\n'), read: true, pre: true }] : []), ...(cle ? [{ label: 'Ratkaisut', text: cle, pre: true }] : []), ...(out.know ? [{ label: 'Hyvä tietää', text: out.know, small: true }] : []), ...(out.safe ? [{ label: 'Muista', text: out.safe, small: true }] : [])];
  const t = N.K.teacherPage(p.title, parts);
  return { html: typo(html), meta: { mode: p.id, level: lv, fi2y: true, left: Math.round(left), ord: P.flatMap((q) => q.words || []).concat(out.words || []) }, extraPages: [{ ...t, title: teacherTitle(p.title), bodyHtml: typo(t.bodyHtml || '') }] };
}
function buildBase(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2; N.S.startPage(S.noOf(ctx));
  const r = p.lv(lv, at0(p.id, lv, ctx)), o = Array.isArray(r) ? { parts: r } : r, pick = (k) => (o[k] !== undefined ? o[k] : Array.isArray(p[k]) && k !== 'read' ? p[k][lv - 1] : p[k]);
  const out = compose(p, lv, { ...o, how: pick('how'), know: pick('know'), safe: pick('safe'), read: pick('read') });
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w1" data-ws-content data-dk="c3-s1-noso-w1-fi-${p.id.toLowerCase()}" data-c3-level="${lv}" lang="fi" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const CSS = `
.w1 .c3-optw{font-size:16px;line-height:19px}
.w1 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w1-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w1-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:23px;color:#33302B;display:flex;align-items:center;gap:12px}
.w1-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;
/* ---------------------------------------------------------------- the second layer: a text with gaps, a table, pictures in a row, questions in order, and pages that always fit */
const blank = (key, w, i) => `<span data-c3-item="t${i + 1}" data-c3-key="${esc(key)}" data-fi2y-gap="1" style="display:inline-block;width:${w}px;height:26px;border-bottom:2.4px solid #7C766A;margin:0 3px;vertical-align:bottom"></span>`;
/** a text with gaps: '… [woord] …'; every gap equally wide; plus: words too many in the box */
function trous(h, text, { bank = true, plus = [], order, size = 18, lh = 38, pad = 46 } = {}) {
  const L = [].concat(text), ans = [], GW = Math.max(86, ...[...L.join(' ').matchAll(/\[(.+?)\]/g)].map((m) => Math.round(m[1].length * 11 + 34))); let n = 0;
  const px = L.reduce((a, s) => a + Math.max(1, Math.ceil(s.replace(/\[(.+?)\]/g, () => 'x'.repeat(Math.ceil(GW / 9.4))).length * size * 0.54 / (W - 36))), 0) * lh + 18;
  const html = L.map((s) => `<div>${s.split(/(\[.+?\])/).map((t) => { const m = /^\[(.+?)\]$/.exec(t); if (!m) return esc(t); ans.push(m[1]); return blank(m[1], GW, n++); }).join('').replace(/(<span [^>]*data-fi2y-gap[^>]*><\/span>)([.,!?])/g, '<span style="white-space:nowrap">$1\u2060$2</span>')}</div>`).join('');
  const words = bank ? order([...new Set(ans.concat(plus))], ans) : [], rows = words.length ? Math.ceil(words.reduce((a, x) => a + x.length * 9.6 + 34, 80) / W) : 0, bH = rows * 38;
  return { kind: 'fill', h, min: px + bH, max: px + bH + pad, w: 1, key: ans.join(' · '), words: words.concat(ans), body: () => (rows ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;min-height:${bH - 6}px">${K.label('Sanat:')}${words.map(K.tile).join('')}</div>` : '') + `<div class="w1-read" data-dk-box style="flex:1 0 auto;background:#FFFFFF;font-size:${size}px;line-height:${lh}px;padding:4px 16px"><div style="flex:1 1 0;min-width:0">${html}</div></div>` };
}
/** a table. cols: [[head, width]]; cells: 'text' · '' (empty, free) · ['=', answer] (to write) · ['f', fig, text?] · ['o', right, label] (a tick box) */
function table(h, cols, rows, { min = 40, max = 60, head = 36, key } = {}) {
  const sum = cols.reduce((a, c) => a + c[1], 0), ws = cols.map((c) => Math.floor(c[1] * (W - 2) / sum)), LN = '1.6px solid #CFC6B4', ans = [];
  const nm = (r) => (typeof r[0] === 'string' ? r[0] : r[0][2] || r.find((x) => typeof x === 'string' && x) || '');
  rows.forEach((r) => r.forEach((c, j) => { if (Array.isArray(c) && c[0] === '=') ans.push([nm(r), cols[j][0], c[1]]); if (Array.isArray(c) && c[0] === 'o' && c[1]) ans.push([nm(r), cols[j][0], cols[j][0]]); }));
  let n = 0; const mm = Math.max(min, ...rows.map((r) => Math.max(...r.map((c, j) => (typeof c === 'string' ? est(c, ws[j] - 16, 16) * 20 + 10 : c[0] === 'f' ? Math.max(c[2] ? est(c[2], ws[j] - 72, 16) * 20 + 8 : 0, 54) : 0)))));
  return { kind: 'table', h, min: head + rows.length * mm + 2, max: head + rows.length * Math.max(max, mm) + 2, w: rows.length, words: rows.map((r) => r.map((c) => (Array.isArray(c) ? c[2] || c[1] : c)).join('|')), key: key !== undefined ? key : [...new Set(ans.map((a) => a[0]))].map((r0) => (r0 ? r0 + ': ' : '') + ans.filter((a) => a[0] === r0).map((a) => a[2]).join(', ')).join(' · '),
    body: (px) => { n = 0; const rh = Math.floor((px - head - 2) / rows.length);
      return `<div data-fi2y-table="1" data-dk-box style="width:${W - 2}px;border:${LN};border-radius:10px;overflow:hidden;background:#FFFFFF;flex:1 0 auto;display:flex;flex-direction:column">` + `<div style="display:flex;flex:0 0 ${head}px;background:#F3ECDD">${cols.map((c, j) => `<div class="w1-cap" data-dk-box style="width:${ws[j]}px;box-sizing:border-box;font-size:16px;line-height:17px;display:flex;align-items:center;justify-content:center;padding:0 5px;${j ? 'border-left:' + LN : ''}">${esc(c[0])}</div>`).join('')}</div>` +
        rows.map((r) => `<div style="display:flex;flex:1 0 ${rh}px;border-top:${LN};box-sizing:border-box">${r.map((c, j) => { const b = `width:${ws[j]}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:2px 7px;${j ? 'justify-content:center;border-left:' + LN : ''}`; if (typeof c === 'string') return `<div style="${b}"><div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px;${j || cols.length > 4 ? 'text-align:center' : ''}">${esc(c)}</div></div>`; if (c[0] === '=') return `<div style="${b}" data-c3-item="c${++n}" data-c3-key="${esc(c[1])}"></div>`; if (c[0] === 'o') return `<div style="${b}">${S.N.S.tickOpt(cols[j][0], !!c[1])}</div>`; return `<div style="${b}">${S.fig(fig(c[1]), Math.min(rh - 8, 70), 0)}${c[2] ? `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px">${esc(c[2])}</div>` : ''}</div>`; }).join('')}</div>`).join('') + '</div>'; } };
}

/** a drawing on the left and rows to write on its right: rows [label, answer]; vb = [w, h] of the drawing, dw its width on the page */
function vieri(h, name, vb, fn, rows, { dw = 300, min, bank = [], bankLab = 'Sanat:' }) {
  const bR = bank.length ? Math.ceil((bank.reduce((a, x) => a + x.length * 9.6 + 34, 80)) / W) : 0, bH = bR * 40, H = Math.round(dw * vb[1] / vb[0]), rw = W - dw - 16, lo = Math.max(H, rows.length * 50), hi = Math.max(lo + 1, min || lo);
  return { kind: 'vieri', h, min: lo + bH, max: hi + bH + 24, w: 1, key: rows.map(([l, a]) => (/[?.]$/.test(l) ? l + ' ' : l + ' = ') + a).join(' · '), words: rows.map((r) => r.join('>')), body: (px) => { const p = px - bH, rh = Math.floor(p / rows.length) - 8;
    return (bR ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;min-height:${bH - 6}px">${K.label(bankLab)}${bank.map(K.tile).join('')}</div>` : '') + `<div style="display:flex;gap:16px;align-items:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${dw}px;height:${H}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${dw}" height="${H}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${fn()}</svg></div><div style="width:${rw}px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;height:${p}px">` + rows.map(([l, a], i) => { const one = l.length <= 2, lw = one ? 36 : 0; return `<div class="l2-card" data-c3-item="m${i + 1}" data-c3-key="${esc(a)}" style="width:${rw}px;height:${rh}px;box-sizing:border-box;background:#FFFFFF;border:2px solid #E4DCCB;border-radius:12px;display:flex;align-items:center;gap:10px;padding:0 12px">${one ? K.letter(l) : `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:17px;line-height:20px">${esc(l)}</div>`}${a.length === 1 ? '<div class="s1-numbox" data-dk-box data-s1-num="1" style="width:44px;height:40px;flex-shrink:0"></div>' : K.writeRow(one ? rw - 28 - lw - 10 : Math.min(150, rw - 28 - 90), 40)}</div>`; }).join('') + '</div></div>'; } };
}
/** key text: no full stop before a comma or a dot */
const ren = (k) => k && k.replace(/\.(?=, | · )/g, '').replace(/([?!]), /g, '$1 · ').replace(/([?!]): /g, '$1 ').replace(/\.$/, '');
/** which questions a copy asks: every set of m out of L once before a set comes again, so no two copies ask the same as long as there are five sets */
const velg = (L, m, key, no) => { const S0 = [], go = (from, a) => { if (a.length === m) { S0.push(a); return; } for (let j = from; j < L.length; j++) go(j + 1, a.concat(j)); }; go(0, []); const R = S.B.makeRng('fi2y-velg-' + key).shuffle(S0), brukt = Array(L.length).fill(0), ut = []; while (ut.length < no) { if (!R.length) R.push(...ut.slice(0, S0.length)); let b = 0, bs = Infinity; R.forEach((a, k) => { const s = a.reduce((t, j) => t + brukt[j] * brukt[j] + brukt[j], 0); if (s < bs) { bs = s; b = k; } }); const a = R.splice(b, 1)[0]; a.forEach((j) => { brukt[j]++; }); ut.push(a); } return ut[no - 1].map((j) => L[j]); };
function at(id, lv, ctx, tight = new Set()) {
  const c = at0(id, lv, ctx), o = { ...c }; let i = 0;
  for (const k of ['tri', 'relie', 'vf', 'q', 'coche', 'ordre', 'etapes', 'mots', 'lettres', 'liste']) o[k] = (...a) => { const r = c[k](...a); return { ...r, key: ren(r.key) }; };
  // a sentence and its answer in the key: a dash between them
  for (const k of ['mots', 'lettres']) { const f0 = o[k]; o[k] = (h, rows, ...p) => { const r = f0(h, rows, ...p); let K = r.key; for (const x of rows) { const t = ty(k === 'mots' ? x[1] || '' : x[0]), a = String(k === 'mots' ? x[2] : x[1]); if (/[.»]$/.test(t)) for (const s of [t, t.slice(0, -1)]) K = K.split(s + ' ' + a).join(t.replace(/\.$/, '') + ' – ' + a); } return { ...r, key: K }; }; }
  const let0 = o.lettres, one = (h, L, p) => (L[0].ans.length > 2 ? kirjat : S.letters)(h, L, p); o.lettres = (h, rows, p = {}) => { if (rows.length > 1) return let0(h, rows, p); const [t, ans, short, f] = rows[0]; const r = one(h, [{ text: t, ans: String(ans), short, f: f ? fig(f) : null }], { ...p, cols: 1 }); return { ...r, key: ren(r.key) }; };
  const order = (all, ans) => { const b = S.B.makeRng(`fi2y-${id}-${lv}-g${i++}-${c.no}`).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => x === ans[j])) b.push(b.shift()); return b; };
  o.trous = (h, t, p = {}) => trous(h, t, { ...p, order });
  /** pictures side by side with a word under each, nothing to fill in */
  o.rang = (h, L, { min = 100, max = 150, key = '', plain = true } = {}) => { const X = L.map(([f, t]) => ({ f: fig(f), t })), cw = Math.floor((W - (X.length - 1) * 10) / X.length), tl = Math.max(...X.map((x) => est(x.t || '', cw - 10))); return { ...c.art(h, (px) => `<div style="display:flex;gap:10px;width:${W}px">${X.map((x) => { const sc = x.f.sc || x.f.osc, fs = Math.floor(Math.min(px - tl * 21 - 8, (cw - 8) * (sc ? 0.75 : 1))); return `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px">${S.fig(x.f, fs, 0)}${x.t ? S.cap(x.t, cw - 4) : ''}</div>`; }).join('')}</div>`, { min, max, key, words: L.map((x) => x[1] || x[0]) }), plain }; };
  o.regle = (t) => ({ ...c.regle(t), words: [t] });
  for (const k of ['ecris', 'lis', 'choix', 'dessine', 'liste']) { const f0 = o[k]; o[k] = (...a) => { const r = f0(...a); return { ...r, words: (r.words || []).concat(JSON.stringify(a.filter((x) => typeof x !== 'number'))) }; }; }
  // cards with and without a picture: the key names them all
  const tri0 = o.tri; o.tri = (...a) => { const r = tri0(...a), P = r.key.split(' · ').flatMap((x) => x.replace(/^.*?: /, '').split(', ')); return P.some((x) => /^[a-h]$/.test(x)) && P.some((x) => x.length > 1) ? { ...r, key: r.key.replace(/(: |, )([a-h])(?=, | · |$)/g, (z, q, l) => q + r.words['abcdefgh'.indexOf(l)]) } : r; };
  const coche0 = o.coche; o.coche = (...a) => { const r = coche0(...a); return r.key ? { ...r, key: r.key.replace(/, (?=[A-ZÅÄÖ])/g, ' · ') } : r; };
  /** questions in this order: the first one first (questions to a text) */
  o.suite = (h, L, p = {}) => { const R = L.flatMap(([q, a, w]) => S.Q([{ q, a, w, f: null }], 1, c.ctx, c.key(), 0)); if (R.length > 1 && R.every((x) => x.r === R[0].r)) { const x = R[c.no % R.length], j = (x.r + 1) % x.o.length; [x.o[x.r], x.o[j]] = [x.o[j], x.o[x.r]]; x.r = j; } const r = S.ask(h, R, jevn(R, p)); return { ...r, key: ren(r.key) }; };
  o.numero = o.etapes; o.table = table; o.vieri = vieri; o.velg = (L, m) => velg(L, m, `${id}-${lv}-${i++}`, c.no); o.fig = fig; o.D = ME; o.NO1 = NO1; o.nl = (n) => nla(n);
  o.melange = (L) => (L.length < 7 ? c.melange(L) : S.B.makeRng(`fi2y-${id}-${lv}-m${i++}-${c.no}`).shuffle(L.slice()));
  // a level that is too full gives something up, the same on every copy (tightOf): a question, a row, a line to write on
  const T = (k) => tight.has(k), q0 = o.q, vf0 = o.vf, relie0 = o.relie, tri1 = o.tri, ecris0 = o.ecris, les = (n, ks, lo) => ks.reduce((m, k) => (T(k) && m > lo(k) ? m - 1 : m), n);
  o.q = (h, L, n, p = {}) => { const m = Math.min(L.length, les(n, ['q4', 'q3', 'q2'], (k) => ({ q4: 3, q3: 2, q2: 1 }[k]))); return q0(h, velg(L, m, `${id}-${lv}-${i++}`, c.no), m, p); };
  o.vf = (h, a, b, n, p = {}) => vf0(h, a, b, les(n, ['v4', 'v3'], (k) => ({ v4: 3, v3: 2 }[k])), p);
  o.relie = (h, L, n, p = {}) => relie0(h, L, les(n, ['r5', 'r4'], (k) => ({ r5: 4, r4: 3 }[k])), p);
  o.tri = (h, C, L, n, p = {}) => tri1(h, C, L, p.sizes ? n : les(n, ['t6', 't5', 't4'], (k) => ({ t6: 5, t5: 4, t4: 3 }[k])), p);
  o.ecris = (h, n = 2, st = '', k = '') => ecris0(h, T('w3') && n > 2 ? 2 : n, st, k);
  return o;
}
const luft = (q) => (q && q.max > q.min && !/text|rule|write|draw/.test(q.kind) ? { ...q, max: Math.round(q.max * 1.25) } : q);
const prep = (p, tight) => ({ ...p, lv: (lv, c0) => { const r = p.lv(lv, at(p.id, lv, c0.ctx, tight)); return Array.isArray(r) ? r.filter(Boolean).map(luft) : { ...r, parts: r.parts.filter(Boolean).map(luft) }; } });
const TIGHT = {}, STEPS = ['q4', 'v4', 't6', 'q3', 'w3', 'r5', 't5', 'v3', 'q2', 't4', 'r4'];
/** what a level must give up so that every copy fits the page: the first steps of the list that are enough, and none too many */
function tightOf(q, lv, ctx) {
  const k = `${q.id}|${lv}`; if (TIGHT[k]) return TIGHT[k]; let last;
  const fits = (set) => { for (let i = 1; i <= 30; i++) try { buildBase(prep(q, set), lv, { ...ctx, seedVariant: i }); } catch (e) { if (!/too full/.test(e.message)) throw e; last = e; return false; } return true; };
  let set = new Set(); for (let i = 0; !fits(set); i++) { if (i >= STEPS.length) throw last; set.add(STEPS[i]); }
  for (const z0 of [...set].reverse()) { const z = new Set(set); z.delete(z0); if (fits(z)) set = z; }
  return (TIGHT[k] = set);
}
function buildPage(p, difficulty, ctx) { return buildBase(prep(p, tightOf(p, Number(difficulty) || 2, ctx)), difficulty, ctx); }
/** nothing foreign may be left on a Finnish page */
function fiVerifyInPage() {
  const R = document.querySelector('[data-dk^="c3-s1-noso-w1-fi-"]'); if (!R) return ['no fi-world-2y root'];
  const t = R.textContent, f = []; const m = t.match(/.{0,12}[åÅæøÆØÀÂÇÊÎÔÛçêîôûàâñßüÜ].{0,12}/); if (m) f.push('a foreign letter on the page: ' + m[0]);
  const w = t.match(/\b(och|inte|rätt|ikke|eller|hvor|hva|jeg|barnet|skriv|sant|usant|vrai|faux|avec|the|and)\b/i); if (w) f.push('a foreign word on the page: ' + w[0]);
  if (/['"—]/.test(t)) f.push('a straight quote or a long dash'); if (/undefined|NaN|\[object/.test(t)) f.push('a broken text'); return f;
}
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(fiVerifyInPage)); }
module.exports = { ...S, S, ty, typo, brk, fig, at, big, ME, NO1, nla, PT, TIGHT, trous, table, two, keysOf, compose, buildPage, verify, fiVerifyInPage, levelSetWords: S.levelSetWords };
