/**
 * _no-world-1-kit.js: the kit of the Norwegian 1. trinn pages of naturfag, samfunnsfag, KRLE, mat og helse and livsmestring
 * (batch no-world-1, Daily Teaching System, 2026-12-22). The layout, the dealing of copies and the answer stamps are those of
 * _sv-world-1-kit.js; the page for the teacher and every word are Norwegian (bokmål). A figure is one string: 'theme/noun' or
 * 'su/noun' (library) · '!x' (this batch) · 'o:' things and 'k:' scenes of _sv-world-k-art · 'w:' things and 'c:' scenes of
 * _sv-world-1-art · 'P:' _sv-p-themes-art · '2:' '3:' _sv-world-2/3-art · '1:' '4:' '5:' '6:' _fr-world-1/2/3/k-art (only
 * pictures without words) · 'f:' a family. '#2' after a scene = which child.
 */
'use strict';
const S = require('./_sv-world-1-kit.js');
const ME = require('./_no-world-1-art.js');
const PT = require('./_sv-p-themes-art.js');
const MORE = { 2: require('./_sv-world-2-art.js'), 3: require('./_sv-world-3-art.js') };
/** the French batches: only pictures without a word or a French sign on them are taken from there */
const FRA = {}; const fra = (p) => (FRA[p] = FRA[p] || (p === '1' ? (require('./_fr-world-1-art6.js'), require('./_fr-world-1-art.js')) : p === '4' ? require('./_fr-world-2-art.js') : p === '5' ? require('./_fr-world-3-art.js') : require('./_fr-world-k-art.js')));
const { N, K, W, DK, ART, KA, est, esc } = S;

/* ---------------------------------------------------------------- text */
/** Norwegian typography: ’ */
const ty = (s) => String(s).replace(/'/g, '’');
const NOSV = [[/^Hej!$/, 'Hei!'], [/^Orden:$/, 'Ord:']];
/** the Swedish words of the shared parts, in the text of the finished markup, never in its attributes */
const typo = (html) => html.replace(/>([^<>]+)</g, (m, t) => { let x = t; for (const [a, b] of NOSV) if (a.test(x.trim())) x = b; return '>' + ty(x) + '<'; });

/** where a long title breaks on the page: after a colon or a question mark, else near the middle */
function brk(t) { const x = ty(t), m = /[:?!] /.exec(x); if (x.length < 26 || !m) return x; const a = x.slice(0, m.index + 1), b = x.slice(m.index + 2), tie = (s) => s.replace(/ /g, '\u00A0'); return a.length > 7 && b.length > 5 && a.length < 28 && b.length < 28 ? tie(a) + ' ' + tie(b) : x; }

/* ---------------------------------------------------------------- figures */
const cache = {};
function reg(kind, name, fn) { const id = `no1-${kind}-${name}`; const at = kind.startsWith('s') ? ART.OSC : ART.OWN; if (!at[id]) at[id] = fn; return id; }
function fig(k) {
  if (!k || typeof k !== 'string') return k || null;
  if (cache[k]) return { ...cache[k] };
  const m = /^(!|o:|k:|w:|c:|P:|1:|2:|3:|4:|5:|6:|f:)?(.+?)(?:#(\d+))?$/.exec(k), [, p, n, v] = m, vv = v === undefined ? {} : { v: Number(v) }; let f;
  const from = (own, sc, tag) => (own[n] ? { own: reg('o' + tag, n, own[n]) } : sc[n] ? { osc: reg('s' + tag, n, sc[n]), ...vv } : null);
  if (!p) f = /^su\//.test(n) ? { art: n.slice(3) } : { pic: n };
  else if (p === '!') f = from(ME.OWN, ME.SC, 'm');
  else if (p === 'o:') f = KA.OBJ[n] && { obj: n };
  else if (p === 'k:') f = KA.SC[n] && { sc: n, ...vv };
  else if (p === 'w:') f = ART.OWN[n] && { own: n };
  else if (p === 'c:') f = ART.OSC[n] && { osc: n, ...vv };
  else if (p === 'P:') f = from(PT.OBJ, PT.SC, 'p');
  else if (p === 'f:') f = KA.FAM[n] && { osc: reg('sf', n, () => KA.R(0, 0, 160, 124, '#F4F8EE', 0, 0) + KA.R(0, 96, 160, 28, '#DCEBCB', 0, 0) + KA.FAM[n]()) };
  else if (/[1456]/.test(p)) { const A = fra(p[0]); f = from(A.OWN || {}, A.SC || A.OSC || {}, 'y' + p[0]); }
  else f = from(MORE[p[0]].OWN, MORE[p[0]].OSC, 'x' + p[0]);
  if (!f) throw new Error('no-world-1: no picture ' + k);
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
  const lo = n < 5 ? 1 : 2, L = []; for (let b = 0; b < 1 << n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1), k = a.reduce((x, y) => x + y, 0); if (n === 2 ? a[0] === 0 : a[0] === 0 && k >= lo && k <= n - lo) L.push(a); }
  return (ORD2[n] = L);
}
/** row -> 0 (the first choice is right) or 1; j = the how-manieth task with n rows on this page */
function seats2(n, ctx, id, lv, j = 0) {
  if (n === 1) return [(S.noOf(ctx) + lv + j) % 2];
  const all = orders2(n), M = all.length, { p, half } = S.pairOf(ctx), L = S.B.makeRng(`no1|${id}|${n}|${M < 7 ? lv + '-' + j : ''}|two`).shuffle(all), a = L[(p + 3 * (lv - 1) + 9 * j) % M];
  return half ? a.map((x) => 1 - x) : a;
}
/** rows for a task with two choices: pools[0] and pools[1] -> [{ c, x }]; the two copies of a pair share a row only when a pool is too small */
function rows2(pools, seat, ctx, key) {
  const { p, half } = S.pairOf(ctx), left = pools.map((q, c) => { const s = S.B.makeRng(`no1|${key}|${p}|${c}`).shuffle(q.slice()), k = seat.filter((x) => x === c).length; if (s.length < k) throw new Error('no-world-1: the pool is too small: ' + key); return half ? s.slice(s.length - k) : s.slice(0, k); });
  return seat.map((c) => ({ c, x: left[c].shift() }));
}
/** rows of fixed orders (one for each copy); the first `first` things of the first pool are on every sheet */
function rowsOf({ rows, first }, pools, ctx) { const v = (S.noOf(ctx) - 1) % rows.length, turn = v % first, a = pools[0].slice(0, first), yes = a.slice(turn).concat(a.slice(0, turn)), k = rows[v].filter((x) => !x).length, L = k > first ? S.B.makeRng('no1|rows|' + v).shuffle(yes.concat(pools[0].slice(first, k))) : yes, o = pools[1].slice((v * 2) % pools[1].length).concat(pools[1]); return rows[v].map((c) => ({ c, x: (c ? o : L).shift() })); }
/** which cards of a row of cards are right: every order of nr right and nw wrong cards, another one in every copy */
function seatsPick(nr, nw, ctx, key) {
  const n = nr + nw, all = []; for (let b = 0; b < 1 << n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1); if (a.reduce((x, y) => x + y, 0) === nw) all.push(a); }
  const rng = S.B.makeRng(`no1|${key}|pick`), { p, half } = S.pairOf(ctx);
  if (nr === nw) { const L = rng.shuffle(all.filter((a) => !a[0])), a = L[p % L.length]; return half ? a.map((x) => 1 - x) : a; }
  const L = rng.shuffle(all); return L[(S.noOf(ctx) - 1) % L.length];
}
/** the board of match() with every order but 1-2-3 on the right side, so a short board is not always crossed in the same way */
const fri = (P, n, ctx, key) => { const L = S.board(P, n, ctx, key)[0]; return [L, S.perm(n, ctx, key + '|fri')]; };
const swKey = (p) => { p.key = p.key.replace(/\bbild (\d)/g, 'bilde $1').replace(/\brad (\d)/g, 'rad $1'); return p; };
function at(id, lv, ctx) {
  let i = 0; const key = () => `no1-${id}-${lv}-${i++}`, nth = {}, two = (pools, n) => { const j = nth[n] || 0; nth[n] = j + 1; return rows2(pools, seats2(n, ctx, id, lv, j), ctx, key()); };
  const row = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  const c = {
    ctx, lv, no: S.noOf(ctx), pair: S.pairOf(ctx), ty, fig, key,
    /** one of the list for this copy (the two copies of a pair get different ones) */
    un: (list) => list[(S.noOf(ctx) - 1) % list.length],
    prends: (pool, n) => some(pool, n, ctx, key()),
    melange: (list) => S.perm(list.length, ctx, key()).map((k) => list[k]),
    tri: (h, cols, pools, n, o = {}) => S.sort(h, cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x)), (o.seat ? rowsOf(o.seat, pools, ctx) : cols.length === 2 ? two(pools, n) : S.T(pools, n, ctx, key(), o.sizes || null)).map(({ c: j, x }) => ({ ...row(x), key: j })), o),
    relie: (h, pairs, n, o = {}) => { const P = pairs.map((p) => ({ l: { f: fig(p[0]), text: p[1] || '', key: p[4] || p[1] || p[5] || p[3] }, r: { f: fig(p[2]), text: p[3] || '', key: p[5] || p[3] } })); return swKey(S.match(h, ...(o.fri ? fri(P, n, ctx, key()) : S.board(P, n, ctx, key())), o)); },
    vf: (h, yes, no, n, o = {}) => S.tf(h, two([yes, no], n).map(({ c: j, x }) => (Array.isArray(x) ? [x[1], j === 0, fig(x[0])] : [x, j === 0])), { labels: ['sant', 'usant'], ...o }),
    q: (h, pool, n, o = {}) => S.ask(h, S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: fig(f) })), n, ctx, key(), o.k || 0), o),
    coche: (h, yes, no, nr, nw, o = {}) => { const f = (L) => L.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })); const k = key(); return S.pick(h, rows2([f(yes), f(no)], seatsPick(nr, nw, ctx, k), ctx, k).map(({ c: j, x }) => ({ ...x, right: j === 0 })), o); },
    /** where the right one of two answers stands, question by question (for questions made on the page) */
    to: (n) => { const j = nth['q' + n] || 0; nth['q' + n] = j + 1; return seats2(n, ctx, id + 'q', lv, j); },
    ordre: (h, L, o = {}) => S.order(h, L.map(row), S.perm(L.length, ctx, key()), o),
    etapes: (h, L, o = {}) => S.steps(h, L.map(row), S.perm(L.length, ctx, key()), o),
    /** write the missing word; rows [fig, text, answer] */
    mots: (h, rows, n, o = {}) => { const R = (o.fixe ? rows : some(rows, n, ctx, key())).map(([f, text, ans]) => ({ f: fig(f), text, ans: ans || 'eget svar' })), all = [...new Set(R.map((r) => r.ans).concat(o.plus || []))], b = S.B.makeRng(key() + S.noOf(ctx)).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); const p = S.fill(h, R, o.nobank ? [] : b, { bankLab: 'Ord:', ...o }); if (o.nobank) p.words = (o.fixe ? rows : R).map((r, j) => (r.text || (r[1] || '')) + '>' + j); return p; },
    lettres: (h, rows, o = {}) => S.letters(h, S.perm(rows.length, ctx, key()).slice(0, o.n || rows.length).map((k) => rows[k]).map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), o),
    liste: (h, items, o = {}) => { const p = S.check(h, items.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o); if (!(p.words || []).length) p.words = items.map((x) => (Array.isArray(x) ? x[1] : x)); return p; },
    choix: (h, items, o = {}) => S.choose(h, items.map(([f, text]) => ({ f: fig(f), text })), o),
    dessine: (h, labs = '', o = {}) => S.draw(h, labs, o),
    ecris: (h, n = 2, start = '') => S.write(h, n, { start }),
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
function ark(h, rows, cols, { min = 56, max = 80, colW, faces = false, group = null, key = 'elevens egne kryss' } = {}) {
  const C = cols.length, n = rows.length, hasF = !faces && cols.some((c) => c.f), headH = (hasF ? (cols.some((c) => est(c.text, (colW || Math.max(54, Math.min(108, Math.floor(400 / C)))) - 4, 16) > 1) ? 94 : 76) : faces ? 26 : cols.some((c) => c.text.length > 11) ? 46 : 32) + (group ? 26 : 0), cw = colW || Math.max(54, Math.min(108, Math.floor(400 / C))), leftW = W - 32 - C * cw;
  return { kind: 'ark', h, min: headH + n * (min + 6), max: headH + n * (max + 6), w: n, key, words: rows.map((r) => r.text),
    body: (px) => {
      const rh = Math.floor((px - headH) / n) - 6, fs = Math.max(44, Math.min(rh - 8, 76));
      const head = `<div style="display:flex;padding:0 16px;height:${headH}px;flex-shrink:0;align-items:flex-end"><div style="width:${leftW}px"></div><div>${group ? `<div style="display:flex">${group.map((g) => `<div class="w1-cap" data-dk-box style="width:${cw * C / group.length}px;height:24px">${esc(g)}</div>`).join('')}</div>` : ''}${`<div style="display:flex">${cols.map((c) => `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end">${hasF && c.f ? S.fig(c.f, 48) : ''}<div class="w1-cap" data-dk-box style="width:${cw - 4}px;font-size:16px;line-height:19px">${esc(c.text)}</div></div>`).join('')}</div>`}</div></div>`;
      return head + rows.map((r, i) => K.card(`<div style="display:flex;align-items:center;gap:12px;width:${leftW}px">${r.f ? S.fig(r.f, fs, i) : ''}${S.flexSent(r.text)}</div>` + cols.map((c, j) => `<div style="width:${cw}px;display:flex;justify-content:center;${group && j === C / 2 ? 'border-left:2px dashed #CFC6B4;' : ''}">${faces ? S.fig(c.f, 48) : K.tick(28, 'data-ns-tick="1"')}</div>`).join(''), '100%', rh, '', 'display:flex;align-items:center;padding:0 14px;margin-bottom:6px;flex-shrink:0;')).join('');
    } };
}
/** a wide drawing of this batch: vb = [w, h] */
function big(name, vb, fn, px, w = W) { const hh = Math.floor(Math.min(px, w * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${fn()}</svg></div></div>`; }

/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640, GAP = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
const LES = 'Les oppgavene og svarene på arket høyt for klassen.', UNG = LES + ' Tidlig på høsten peker, krysser og tegner barna; de leser ikke alene ennå.';
function compose(p, lv, out) {
  const P = out.parts.filter(Boolean), fixed = P.reduce((a, q) => a + headH(q), 0) + (P.length - 1) * 10, minSum = P.reduce((a, q) => a + q.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`no-world-1: ${p.id} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((q) => q.kind + ' ' + Math.round(q.min + headH(q))).join(', ')})`);
  const px = P.map((q) => q.min); let left = AVAIL - fixed - minSum;
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((q, i) => (q.w && px[i] < q.max ? q.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((q, i) => { if (!open[i]) return; const g = Math.min(q.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((q) => (q.h && !q.plain ? ++k : 0));
  const html = P.map((q, i) => `<div data-w1-part="${q.kind}" style="flex:${q.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${q.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(q.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${q.attrs ? ' ' + q.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${GAP[q.kind] || 6}px">${q.body(Math.floor(px[i]))}</div></div>`).join('');
  const cle = P.map((q, i) => (q.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${q.key}` : '')).filter(Boolean).concat(lines(out.key)).join('\n');
  const parts = [{ label: 'Slik gjør dere', text: lines(out.how).concat(p.per <= 2 ? UNG : LES).join(' ') }, ...(out.read ? [{ label: 'Les høyt', text: lines(out.read).join('\n'), read: true, pre: true }] : []), ...(cle ? [{ label: 'Fasit', text: cle, pre: true }] : []), ...(out.know ? [{ label: 'Godt å vite', text: out.know, small: true }] : []), ...(out.safe ? [{ label: 'Husk', text: out.safe, small: true }] : [])];
  const t = N.K.teacherPage(p.title, parts);
  return { html: typo(html), meta: { mode: p.id, level: lv, no1: true, left: Math.round(left), ord: P.flatMap((q) => q.words || []).concat(out.words || []) }, extraPages: [{ ...t, title: ty('Til læreren: ' + p.title), bodyHtml: typo(t.bodyHtml || '') }] };
}
function buildPage(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2; N.S.startPage(S.noOf(ctx));
  const r = p.lv(lv, at(p.id, lv, ctx)), o = Array.isArray(r) ? { parts: r } : r, pick = (k) => (o[k] !== undefined ? o[k] : Array.isArray(p[k]) && k !== 'read' ? p[k][lv - 1] : p[k]);
  const out = compose(p, lv, { ...o, how: pick('how'), know: pick('know'), safe: pick('safe'), read: pick('read') });
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w1" data-ws-content data-dk="c3-s1-noso-w1-no-${p.id.toLowerCase()}" data-c3-level="${lv}" lang="no" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const CSS = `
.w1 .c3-optw{font-size:16px;line-height:19px}
.w1 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w1-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w1-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:23px;color:#33302B;display:flex;align-items:center;gap:12px}
.w1-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;
/** no Swedish, Danish or French may be left on a Norwegian page */
function noVerifyInPage() { const R = document.querySelector('[data-dk^="c3-s1-noso-w1-no-"]'); if (!R) return ['no no-world-1 root']; const t = R.textContent, f = []; const m = t.match(/.{0,12}[äÄöÖÀÂÇÊÎÔÛçêîôûàâñß].{0,12}/); if (m) f.push('a foreign letter on the page: ' + m[0]); const w = t.match(/\b(och|inte|rätt|läraren|vrai|faux|MAIRIE|avec|coche|POSTE|SKOLA|ikke noget|hvad|noget|pung)\b/i); if (w) f.push('a foreign word on the page: ' + w[0]); if (/'/.test(t)) f.push('a straight apostrophe'); if (/undefined|NaN|\[object/.test(t)) f.push('a broken text'); return f; }
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(noVerifyInPage)); }
module.exports = { ...S, S, seats2, seatsPick, LES, ty, typo, brk, fig, at, big, ME, PT, compose, buildPage, verify, noVerifyInPage, levelSetWords: S.levelSetWords };
