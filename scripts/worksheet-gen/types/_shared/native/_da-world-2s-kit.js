/**
 * _da-world-2s-kit.js: the kit of the Danish 2. klasse pages of samfund, faerdsel, foer og nu, kristendom and sundhed (batch da-world-2s,
 * Daily Teaching System, 2026-12-30), written by stage-p/da/world-2s/mk-kit.py from _da-world-1-kit.js. Two words are RINGED (Saet ring om),
 * cards and answers are crossed (Saet kryds). A figure is one string: 'theme/noun' or 'su/noun' (library), or a letter and a name:
 * ! this batch, else Danish, Finnish and Norwegian class 1; o k w c P 2 3 Swedish; 1 4 5 6 French; f a family; g Danish 0. klasse; q a b y Dutch and
 * Norwegian; j s 7 Finnish; n z Norwegian 2 and 3. '#2' after a scene = which child.
 */
'use strict';
const S = require('./_sv-world-1-kit.js');
const ME = require('./_da-world-2s-art.js');
const EXTRA = { g: () => require('./_da-world-k-art.js'), q: () => require('./_nl-world-k-art.js'), a: () => require('./_nl-world-1-art.js'), b: () => require('./_nl-world-2-art.js'), y: () => require('./_no-world-k-art.js'), j: () => require('./_fi-world-ks-art.js'), s: () => require('./_fi-world-2s-art.js'), 7: () => require('./_fi-world-2y-art.js'), n: () => require('./_no-world-2-art.js'), z: () => require('./_no-world-3-art.js') };
const PT = require('./_sv-p-themes-art.js');
const MORE = { 2: require('./_sv-world-2-art.js'), 3: require('./_sv-world-3-art.js') };
/** the French batches: only pictures without a word or a French sign on them are taken from there */
const FRA = {}; const fra = (p) => (FRA[p] = FRA[p] || (p === '1' ? (require('./_fr-world-1-art6.js'), require('./_fr-world-1-art.js')) : p === '4' ? require('./_fr-world-2-art.js') : p === '5' ? require('./_fr-world-3-art.js') : require('./_fr-world-k-art.js')));
const { N, K, W, DK, ART, KA, est, esc } = S;

/* ---------------------------------------------------------------- text */
/** Danish typography: ’, short dash, a number and its unit on one line */
const NB = '\u00A0';
const ty = (s) => String(s).replace(/'/g, '’').replace(/(\d) (?=(?:kr\.|kroner|krone|grader|timer|minutter|år|cm|meter|m|dage|uger|minut|time|dag|uge|år siden|børn|stemmer|elever)(?![a-zæøå]))/g, '$1' + NB).replace(/\b([Kk]l\.) (?=\d)/g, '$1' + NB);
const NOSV = [[/^Orden:$/, 'Ordkasse:']];
/** the Swedish words of the shared parts, in the text of the finished markup, never in its attributes */
const typo = (html) => html.replace(/>([^<>]+)</g, (m, t) => { let x = t; for (const [a, b] of NOSV) if (a.test(x.trim())) x = b; return '>' + ty(x) + '<'; });

/** where a long title breaks on the page: after a colon or a question mark, else near the middle */
function brk(t) { const x = ty(t), m = /[:?!] /.exec(x); if (x.length < 26 || !m) return x; const a = x.slice(0, m.index + 1), b = x.slice(m.index + 2), tie = (s) => s.replace(/ /g, '\u00A0'); return a.length > 7 && b.length > 5 && a.length < 25 && b.length < 25 ? tie(a) + ' ' + tie(b) : x; }

/* ---------------------------------------------------------------- figures */
const cache = {};
function reg(kind, name, fn) { const id = `da2s-${kind}-${name}`; const at = kind.startsWith('s') ? ART.OSC : ART.OWN; if (!at[id]) at[id] = fn; return id; }
function fig(k) {
  if (!k || typeof k !== 'string') return k || null;
  if (cache[k]) return { ...cache[k] };
  const m = /^(!|[okwcP1-7fgqabyjsnz]:)?(.+?)(?:#([\w-]+))?$/.exec(k), [, p, n, v] = m, vv = v === undefined ? {} : { v: Number(v) }; let f;
  const wrap = (fn) => (...a) => ME.daSvg(fn(...a));
  const from = (own, sc, tag) => (own[n] ? { own: reg('o' + tag, n, wrap(own[n])) } : sc[n] ? { osc: reg('s' + tag, n, wrap(sc[n])), ...vv } : null);
  if (!p) f = /^su\//.test(n) ? { art: n.slice(3) } : { pic: n };
  else if (p === '!') f = from(ME.OWN, ME.SC, 'm');
  else if (p === 'o:') f = KA.OBJ[n] && { obj: n };
  else if (p === 'k:') f = KA.SC[n] && { osc: reg('sk', n, wrap(KA.SC[n])), ...vv };
  else if (p === 'w:') f = ART.OWN[n] && { own: reg('ow', n, wrap(ART.OWN[n])) };
  else if (p === 'c:') f = ART.OSC[n] && { osc: reg('sw', n, wrap(ART.OSC[n])), ...vv };
  else if (p === 'P:') f = from(PT.OBJ, PT.SC, 'p');
  else if (p === 'f:') f = KA.FAM[n] && { osc: reg('sf', n, () => KA.R(0, 0, 160, 124, '#F4F8EE', 0, 0) + KA.R(0, 96, 160, 28, '#DCEBCB', 0, 0) + KA.FAM[n]()) };
  else if (EXTRA[p[0]]) { const A = EXTRA[p[0]](), sc = A.SC || A.OSC || {}, ob = { ...(A.OBJ || {}), ...(A.OWN || {}) }, a = v === undefined ? undefined : /^\d+$/.test(v) && !/[gqj]/.test(p) ? Number(v) : v, t = 'z' + p[0] + (v === undefined ? '' : '-' + v); f = sc[n] ? { osc: reg('s' + t, n, wrap(() => sc[n](a))) } : ob[n] ? { own: reg('o' + t, n, wrap(() => ob[n](a))) } : null; }
  else if (/[1456]/.test(p)) { const A = fra(p[0]); f = from(A.OWN || A.OBJ || {}, A.SC || A.OSC || {}, 'y' + p[0]); }
  else f = from(MORE[p[0]].OWN, MORE[p[0]].OSC, 'x' + p[0]);
  if (!f) throw new Error('da-world-2s: no picture ' + k);
  cache[k] = f; return { ...f };
}

/* ---------------------------------------------------------------- the helper of one page */
const lines = (s) => [].concat(s || []).filter(Boolean);
/** k things for this copy, whatever they are (take() of the kit below joins lists) */
const some = (pool, k, ctx, tag) => S.take(pool.map((_, i) => i), k, ctx, tag).map((i) => pool[i]);
/* The answers of a task with two choices, row by row. S.T() of the Swedish kit knew only two orders for four rows (1001 and 0110),
 * so a child who had the first row had them all (review of 2026-12-22). Here every order with both answers in it is used: 2 and 2
 * mixed or in blocks, 3 and 1, 1 and 3. Copies 1 and 2 (3 and 4) are each other's opposite, the five copies of a level all
 * differ, and no order stands more than twice on the 15 sheets of a type. */
const ORD2 = {};
function orders2(n) {
  if (ORD2[n]) return ORD2[n];
  const lo = n < 5 ? 1 : 2, L = []; for (let b = 0; b < 1 << n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1), k = a.reduce((x, y) => x + y, 0); if (n === 2 ? a[0] === 0 : a[0] === 0 && k >= lo && k <= n - lo && !(n === 4 && a.join("") === "0110")) L.push(a); }
  return (ORD2[n] = L);
}
/** row -> 0 (the first choice is right) or 1; j = the how-manieth task with n rows on this page */
function seats2(n, ctx, id, lv, j = 0) {
  if (n === 1) return [(S.noOf(ctx) + lv + j) % 2];
  const all = orders2(n), M = all.length, { p, half } = S.pairOf(ctx), L = S.B.makeRng(`da2s|${id}|${n}|${M < 7 ? lv + '-' + j : ''}|two`).shuffle(all), a = L[(p + 3 * (lv - 1) + 9 * j) % M];
  return half ? a.map((x) => 1 - x) : a;
}
/** rows for a task with two choices: pools[0] and pools[1] -> [{ c, x }]; the two copies of a pair share a row only when a pool is too small */
/* No picture word twice on a sheet, and as seldom as the pools allow two sentences that begin alike (one gives the other away):
 * the first of 40 draws that is clean on both copies of the pair, else the best one. */
const rowText = (x) => String(Array.isArray(x) ? x[1] || '' : (x && x.text) || (typeof x === 'string' ? x : ''));
function alike(rows) {
  const t = rows.map(rowText).filter(Boolean), w = t.map((x) => x.replace(/[^\p{L} ]/gu, '').toLowerCase().split(' ')); let n = 0;
  for (let i = 0; i < t.length; i++) for (let j = 0; j < i; j++) n += t[i] === t[j] ? 50 : w[i].length > 2 && w[i][0] === w[j][0] ? (w[i][1] === w[j][1] ? 3 : 1) : 0;
  return n;
}
function rows2(pools, seat, ctx, key, even = false) {
  const { p, half } = S.pairOf(ctx), need = pools.map((_, c) => seat.filter((x) => x === c).length), other = even ? seat : seat.map((c) => 1 - c), need2 = pools.map((_, c) => other.filter((x) => x === c).length);
  pools.forEach((q, c) => { if (q.length < need[c]) throw new Error('da-world-2s: the pool is too small: ' + key); });
  let best = null;
  for (let t = 0; t < 40; t++) {
    const sh = pools.map((q, c) => S.B.makeRng(`da2s|${key}|${p}|${c}${t ? '|' + t : ''}`).shuffle(q.slice()));
    const cut = (h, k) => sh.map((s, c) => (h ? s.slice(Math.max(0, s.length - k[c])) : s.slice(0, k[c])));
    const mine = cut(half, need), n = alike(mine.flat()) + alike(cut(!half, need2).flat());
    if (!best || n < best.n) best = { n, left: mine };
    if (!n) break;
  }
  const left = best.left;
  return seat.map((c) => ({ c, x: left[c].shift() }));
}
/** rows of fixed orders (one for each copy); the first `first` things of the first pool are on every sheet */
function rowsOf({ rows, first }, pools, ctx) { const v = (S.noOf(ctx) - 1) % rows.length, turn = v % first, a = pools[0].slice(0, first), yes = a.slice(turn).concat(a.slice(0, turn)), k = rows[v].filter((x) => !x).length, L = k > first ? S.B.makeRng('da2s|rows|' + v).shuffle(yes.concat(pools[0].slice(first, k))) : yes, o = pools[1].slice((v * 2) % pools[1].length).concat(pools[1]); return rows[v].map((c) => ({ c, x: (c ? o : L).shift() })); }
/** which cards of a row of cards are right: every order of nr right and nw wrong cards, another one in every copy */
function seatsPick(nr, nw, ctx, key) {
  const n = nr + nw, all = []; for (let b = 0; b < 1 << n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1); if (a.reduce((x, y) => x + y, 0) === nw) all.push(a); }
  const rng = S.B.makeRng(`da2s|${key}|pick`), { p, half } = S.pairOf(ctx);
  if (nr === nw) { const L = rng.shuffle(all.filter((a) => !a[0])), a = L[p % L.length]; return half ? a.map((x) => 1 - x) : a; }
  const L = rng.shuffle(all); return L[(S.noOf(ctx) - 1) % L.length];
}
/** the board of match() with every order but 1-2-3 on the right side, so a short board is not always crossed in the same way */
const fri = (P, n, ctx, key) => { const L = S.board(P, n, ctx, key)[0]; return [L, S.perm(n, ctx, key + '|fri')]; };
/** the order of the rows of an order task: with four or more rows never nearly in order (at most n - 2 of them already follow each other) */
const run = (a) => { const t = a.map(() => 1); a.forEach((x, i) => { for (let j = 0; j < i; j++) if (a[j] < x) t[i] = Math.max(t[i], t[j] + 1); }); return Math.max(...t); };
const mixed = (n, ctx, key) => { if (n < 4) return S.perm(n, ctx, key); const L = S.B.makeRng(`da2s|${key}|mixed`).shuffle(S.B.orders(n).filter((a) => run(a) <= n - 2 && a[0] !== 0)); return L[(S.noOf(ctx) - 1) % L.length]; };
const swKey = (p) => { p.key = p.key.replace(/\bbild (\d)/g, 'billede $1').replace(/\brad (\d)/g, 'række $1'); return p; };
function at(id, lv, ctx) {
  let i = 0; const key = () => `da2s-${id}-${lv}-${i++}`, nth = {}, two = (pools, n) => { const j = nth[n] || 0; nth[n] = j + 1; return rows2(pools, seats2(n, ctx, id, lv, j), ctx, key()); };
  const row = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  const c = {
    ctx, lv, no: S.noOf(ctx), pair: S.pairOf(ctx), ty, fig, key,
    /** one of the list for this copy (the two copies of a pair get different ones) */
    un: (list) => list[(S.noOf(ctx) - 1) % list.length],
    prends: (pool, n) => some(pool, n, ctx, key()),
    melange: (list) => S.perm(list.length, ctx, key()).map((k) => list[k]),
    /** which one: two choices in words are ringed, three or pictured ones are crossed in a table */
    tri: (h, cols, pools, n, o = {}) => { const R = (o.seat ? rowsOf(o.seat, pools, ctx) : cols.length === 2 ? two(pools, n) : S.T(pools, n, ctx, key(), o.sizes || null)).map(({ c: j, x }) => ({ ...row(x), key: j })), C = cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x)); return cols.length === 2 && cols.every((x) => typeof x === 'string') && !o.table ? ringSort(h, C, R, o) : S.sort(h, C, R, o); },
    relie: (h, pairs, n, o = {}) => { const P = pairs.map((p) => ({ l: { f: fig(p[0]), text: p[1] || '', key: p[4] || p[1] || p[5] || p[3] }, r: { f: fig(p[2]), text: p[3] || '', key: p[5] || p[3] } })); return swKey(S.match(h, ...(o.fri ? fri(P, n, ctx, key()) : S.board(P, n, ctx, key())), o)); },
    /** right or wrong: one of two words is ringed */
    vf: (h, yes, no, n, o = {}) => { const R = two([yes, no], n).map(({ c: j, x }) => (Array.isArray(x) ? [x[1], j === 0, fig(x[0])] : [x, j === 0])), lb = o.labels || ['rigtigt', 'forkert']; return ring(h, R, S.tf(h, R, { ...o, labels: lb }), { ...o, labels: lb }); },
    q: (h, pool, n, o = {}) => { return S.ask(h, S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: fig(f) })), n, ctx, key(), o.k || 0), o); },
    coche: (h, yes, no, nr, nw, o = {}) => { const f = (L) => L.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })); const k = key(); return S.pick(h, rows2([f(yes), f(no)], seatsPick(nr, nw, ctx, k), ctx, k, true).map(({ c: j, x }) => ({ ...x, right: j === 0 })), o); },
    /** where the right one of two answers stands, question by question (for questions made on the page) */
    to: (n) => { const j = nth['q' + n] || 0; nth['q' + n] = j + 1; return seats2(n, ctx, id + 'q', lv, j); },
    ordre: (h, L, o = {}) => { const p = S.order(h, L.map(row), mixed(L.length, ctx, key()), o), b = p.body; return { ...p, body: (px) => b(px).replace(/justify-content:space-between/g, 'justify-content:center') }; }, // a last row that is not full stands in the middle, not at the two edges
    etapes: (h, L, o = {}) => S.steps(h, L.map(row), mixed(L.length, ctx, key()), o),
    /** write the missing word; rows [fig, text, answer] */
    mots: (h, rows, n, o = {}) => { const R = (o.fixe ? rows : some(rows, n, ctx, key())).map(([f, text, ans]) => ({ f: fig(f), text, ans: ans || 'elevens eget svar' })), all = [...new Set(R.map((r) => r.ans).concat(o.plus || []))], b = S.B.makeRng(key() + S.noOf(ctx)).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); const p = S.fill(h, R, o.nobank ? [] : b, { bankLab: 'Ordkasse:', ...o }); if (o.nobank) p.words = (o.fixe ? rows : R).map((r, j) => (r.text || (r[1] || '')) + '>' + j); return p; },
    lettres: (h, rows, o = {}) => S.letters(h, S.perm(rows.length, ctx, key()).slice(0, o.n || rows.length).map((k) => rows[k]).map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), o),
    liste: (h, items, o = {}) => { const p = S.check(h, items.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o); if (!(p.words || []).length) p.words = items.map((x) => (Array.isArray(x) ? x[1] : x)); return p; },
    choix: (h, items, o = {}) => S.choose(h, items.map(([f, text]) => ({ f: fig(f), text })), o),
    vaih: (L) => L[(S.noOf(ctx) - 1) % L.length],
    dessine: (h, labs = '', o = {}) => S.draw(h, labs, o),
    ecris: (h, n = 2, start = '', key = '') => ({ ...S.write(h, n, { start }), ...(key ? { key } : {}) }),
    /** a sheet for what the child finds out: rows [fig, text], a box (or a face) in every column, no key */
    ark: (h, rows, cols, o = {}) => ark(h, rows.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o),
    /** a table to write in: every row a word or a question and a line in each other column; the first column of cols stands over the words; a row without a word gets a line there too */
    skema: (h, rows, cols, o = {}) => skema(h, rows, cols, o),
    /** a text; a new line in the text is a new line on the page (a verse, an interview) */
    lis: (h, s, f, o = {}) => S.text(h, String(s).split('\n'), fig(f), o),
    regle: (s) => S.rule(s),
    /** a drawing of its own height: fn(w, px) -> inner svg markup of vb */
    grand: (h, name, vb, fn, { min, max = min, ...o }) => S.art(h, (px) => big(name, vb, fn, px), { min, max, ...o }),
    art: (h, html, o) => S.art(h, (px) => ME.daSvg(typeof html === 'function' ? html(px) : html), o),
  };
  return c;
}
/** the width of a word to be ringed */
const wOpt = (l) => Math.max(50, Math.round(l.length * 9.4 + 20));
/** two words behind each sentence, one is ringed; base = the same part with boxes, for its key and its words */
function ring(h, rows, base, { labels = ['ja', 'nej'], min = 46, max = 72, figMax = 64 } = {}, pre = 's') {
  const RW = labels.map(wOpt), RS = RW.reduce((x, y) => x + y, 0);
  const n = rows.length, ln = Math.max(...rows.map((r) => est(r[0], W - 32 - RS - 60 - (r[2] ? S.figW(r[2], 52) + 10 : 0)))), m = Math.max(min, ln * 22 + 12, rows.some((r) => r[2]) ? 56 : 0);
  /* every row carries its letter, also beside a picture, and the key uses only letters (review of 30 December 2026) */
  const key = pre === 'r' ? labels.map((l, j) => { const a = rows.map((x, i) => ((x[1] ? 0 : 1) === j ? 'abcdefgh'[i] : '')).filter(Boolean); return a.length ? `${l}: ${a.join(', ')}` : ''; }).filter(Boolean).join(' · ') : rows.map((x, i) => `${'abcdefgh'[i]} ${x[1] ? labels[0] : labels[1]}`).join(', ');
  return { ...base, key, h, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rhh = Math.floor(px / n) - 6, fs = Math.max(48, Math.min(rhh - 8, figMax));
      return rows.map(([s, right, f], i) => S.card(S.letter(i) + (f ? S.fig(f, fs, i) : '') + S.flexSent(s) + `<div data-c3-item="${pre}${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" data-da1-ring="1" style="display:flex;gap:6px;flex-shrink:0">${labels.map((l, j) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(l)}" data-c3-right="${(j === 0) === !!right ? 1 : 0}" style="display:flex;align-items:center;justify-content:center;width:${RW[j]}px;height:34px;white-space:nowrap;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:22px;color:#33302B">${esc(l)}</span>`).join('')}</div>`, `${S.grow(rhh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); } };
}
const ringSort = (h, cols, rows, o = {}) => ring(h, rows.map((r) => [r.text, r.key === 0, r.f]), S.sort(h, cols, rows, o), { min: 50, max: 84, figMax: 76, ...o, labels: cols }, 'r');
function ark(h, rows, cols, { min = 56, max = 80, colW, faces = false, group = null, key = 'elevens egne krydser' } = {}) {
  const C = cols.length, n = rows.length, hasF = !faces && cols.some((c) => c.f), headH = (hasF ? (cols.some((c) => est(c.text, (colW || Math.max(54, Math.min(108, Math.floor(400 / C)))) - 4, 16) > 1) ? 94 : 76) : faces ? 26 : cols.some((c) => c.text.length > 11) ? 46 : 32) + (group ? 26 : 0), cw = colW || Math.max(54, Math.min(108, Math.floor(400 / C))), leftW = W - 32 - C * cw;
  return { kind: 'ark', h, min: headH + n * (min + 6), max: headH + n * (max + 6), w: n, key, words: rows.map((r) => r.text),
    body: (px) => {
      const rh = Math.floor((px - headH) / n) - 6, fs = Math.max(44, Math.min(rh - 8, 76));
      const head = `<div style="display:flex;padding:0 16px;height:${headH}px;flex-shrink:0;align-items:flex-end"><div style="width:${leftW}px"></div><div>${group ? `<div style="display:flex">${group.map((g) => `<div class="w1-cap" data-dk-box style="width:${cw * C / group.length}px;height:24px">${esc(g)}</div>`).join('')}</div>` : ''}${`<div style="display:flex">${cols.map((c) => `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end">${hasF && c.f ? S.fig(c.f, 48) : ''}<div class="w1-cap" data-dk-box style="width:${cw - 4}px;font-size:16px;line-height:19px">${esc(c.text)}</div></div>`).join('')}</div>`}</div></div>`;
      return head + rows.map((r, i) => K.card(`<div style="display:flex;align-items:center;gap:12px;width:${leftW}px">${r.f ? S.fig(r.f, fs, i) : ''}${S.flexSent(r.text)}</div>` + cols.map((c, j) => `<div style="width:${cw}px;display:flex;justify-content:center;${group && j === C / 2 ? 'border-left:2px dashed #CFC6B4;' : ''}">${faces ? S.fig(c.f, 48) : K.tick(28, 'data-ns-tick="1"')}</div>`).join(''), '100%', rh, '', 'display:flex;align-items:center;padding:0 14px;margin-bottom:6px;flex-shrink:0;')).join('');
    } };
}
function skema(h, rows, cols, { colW, min = 46, max = 60, key = 'elevens egne svar' } = {}) {
  const C = cols.length, n = rows.length, gap = 14, room = W - 28 - gap * (C - 1), sum = colW.reduce((a, b) => a + b, 0), w = colW.map((x) => Math.floor(x * room / sum)), headH = cols.some(Boolean) ? 26 : 0, m = Math.max(46, min), M = Math.max(m, max);
  return { kind: 'write', h, min: headH + n * (m + 6), max: headH + n * (M + 6), w: n, key, words: [],
    body: (px) => { const rh = Math.floor((px - headH) / n) - 6;
      return (headH ? `<div style="display:flex;gap:${gap}px;padding:0 14px;height:${headH - 4}px;flex-shrink:0;align-items:flex-end">${cols.map((x, j) => `<div style="width:${w[j]}px;flex-shrink:0">${x ? `<div class="w1-cap" data-dk-box style="text-align:left">${esc(x)}</div>` : ''}</div>`).join('')}</div>` : '')
        + rows.map((r) => K.card(cols.map((x, j) => (j || !r ? `<div style="width:${w[j]}px;flex-shrink:0">${K.writeRow(w[j], 44)}</div>` : `<div style="width:${w[j]}px;flex-shrink:0;display:flex">${S.flexSent(r)}</div>`)).join(''), '100%', 'auto', '', `${S.grow(rh)}display:flex;align-items:center;gap:${gap}px;padding:0 14px;`)).join(''); } };
}
/** a wide drawing of this batch: vb = [w, h] */
function big(name, vb, fn, px, w = W) { const hh = Math.floor(Math.min(px, w * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${ME.daSvg(fn())}</svg></div></div>`; }

/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640, GAP = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
const LES = 'Eleverne læser selv. Læs højt for dem, der har brug for det.';
/** the duty of the teacher, one wording for the whole Danish year (DA-COMMON.md); BT: the children's phone */
const PLIGT = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 1-1-2.';
const BT = 'BørneTelefonen er 116 111. Den er gratis og anonym og åben hele døgnet.';
function compose(p, lv, out) {
  const P = out.parts.filter(Boolean), fixed = P.reduce((a, q) => a + headH(q), 0) + (P.length - 1) * 10, minSum = P.reduce((a, q) => a + q.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`da-world-2s: ${p.id} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((q) => q.kind + ' ' + Math.round(q.min + headH(q))).join(', ')})`);
  const px = P.map((q) => q.min); let left = AVAIL - fixed - minSum;
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((q, i) => (q.w && px[i] < q.max ? q.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((q, i) => { if (!open[i]) return; const g = Math.min(q.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((q) => (q.h && !q.plain ? ++k : 0));
  const html = P.map((q, i) => `<div data-w1-part="${q.kind}" style="flex:${q.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${q.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(q.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${q.attrs ? ' ' + q.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${GAP[q.kind] || 6}px">${q.body(Math.floor(px[i]))}</div></div>`).join('');
  const cle = P.map((q, i) => (q.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${q.key}` : '')).filter(Boolean).concat(lines(out.key)).join('\n');
  const parts = [{ label: 'Sådan gør I', text: lines(out.how).concat(LES).join(' ') }, ...(out.read ? [{ label: 'Læs højt', text: lines(out.read).join('\n'), read: true, pre: true }] : []), ...(cle ? [{ label: 'Facit', text: cle, pre: true }] : []), ...(out.know ? [{ label: 'Godt at vide', text: out.know, small: true }] : []), ...(out.safe || p.pligt ? [{ label: 'Vigtigt', text: [out.safe, p.pligt && PLIGT].filter(Boolean).join(' '), small: true }] : [])];
  const t = N.K.teacherPage(p.title, parts);
  return { html: typo(html), meta: { mode: p.id, level: lv, da1: true, left: Math.round(left), ord: P.flatMap((q) => q.words || []).concat(out.words || []) }, extraPages: [{ ...t, title: ty('Til læreren: ' + p.title), bodyHtml: typo(t.bodyHtml || '') }] };
}
function buildPage(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2; N.S.startPage(S.noOf(ctx));
  const r = p.lv(lv, at(p.id, lv, ctx)), o = Array.isArray(r) ? { parts: r } : r, pick = (k) => (o[k] !== undefined ? o[k] : Array.isArray(p[k]) && k !== 'read' ? p[k][lv - 1] : p[k]);
  const out = compose(p, lv, { ...o, how: pick('how'), know: pick('know'), safe: pick('safe'), read: pick('read') });
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w1" data-ws-content data-dk="c3-s1-noso-w1-da-${p.id.toLowerCase()}" data-c3-level="${lv}" lang="da" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const CSS = `
.w1 .c3-optw{font-size:16px;line-height:19px}
.w1 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w1-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w1-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:23px;color:#33302B;display:flex;align-items:center;gap:12px}
.w1-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;
/** nothing foreign may be left on a Danish page */
function daVerifyInPage() {
  const R = document.querySelector('[data-dk^="c3-s1-noso-w1-da-"]'); if (!R) return ['no da-world-2s root'];
  const t = R.textContent, f = []; const m = t.match(/.{0,12}[äÄöÖÀÂÇÊÎÔÛçêîôûàâñßüÜ].{0,12}/); if (m) f.push('a foreign letter on the page: ' + m[0]);
  const w = t.match(/\b(och|inte|rätt|ikkje|hva|barna|skriv ordet:|vrai|faux|avec|the|and|kyllä|ei|joka|noe|mye|uke|fram|skole?n vår|barnehage|sykkel|fugler|snø|melk|egg)\b/i); if (w) f.push('a foreign word on the page: ' + w[0]);
  if (/['"—]/.test(t)) f.push('a straight quote or a long dash'); if (/undefined|NaN|\[object/.test(t)) f.push('a broken text');
  const box = R.getBoundingClientRect(); R.querySelectorAll('[data-da1-ring] .c3-opt').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1) f.push('a word to ring is wider than its box: ' + e.textContent); });
  const k = [...R.children].filter((x) => x.tagName !== 'STYLE').map((x) => x.getBoundingClientRect()); for (let i = 1; i < k.length; i++) if (k[i].top < k[i - 1].bottom - 1) f.push('two parts of the page overlap'); if (k.length && k[k.length - 1].bottom > box.bottom + 1) f.push('the page is too high');
  return f;
}
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(daVerifyInPage)); }
module.exports = { ...S, S, seats2, seatsPick, LES, PLIGT, BT, ty, typo, brk, fig, at, big, ME, PT, compose, buildPage, verify, daVerifyInPage, levelSetWords: S.levelSetWords };
