/**
 * _nl-world-1-kit.js: the kit of the Dutch groep 3 pages of oriëntatie op jezelf en de wereld (batch nl-world-1, Daily
 * Teaching System, 2026-12-22). The layout, the dealing of copies and the answer stamps are those of _sv-world-1-kit.js; the
 * page for the teacher and every word are Dutch. A figure is one string: 'theme/noun' or 'su/noun' (library) · '!x' (this
 * batch) · 'o:' things and 'k:' scenes of _sv-world-k-art · 'w:' things and 'c:' scenes of _sv-world-1-art · 'P:'
 * _sv-p-themes-art · '2:' '3:' _sv-world-2/3-art · '1:' '4:' '5:' '6:' _fr-world-1/2/3/k-art (only pictures without words) ·
 * 'f:' a family. '#2' after a scene = which child.
 */
'use strict';
const S = require('./_sv-world-1-kit.js');
const ME = require('./_nl-world-1-art.js');
const PT = require('./_sv-p-themes-art.js');
const MORE = { 2: require('./_sv-world-2-art.js'), 3: require('./_sv-world-3-art.js') };
/** the French batches: only pictures without a word or a French sign on them are taken from there */
const FRA = {}; const fra = (p) => (FRA[p] = FRA[p] || (p === '1' ? ['', 2, 3, 4, 5, 6].map((n) => require(`./_fr-world-1-art${n}.js`))[0] : p === '4' ? require('./_fr-world-2-art.js') : p === '5' ? require('./_fr-world-3-art.js') : require('./_fr-world-k-art.js')));
const { N, K, W, DK, ART, KA, est, esc } = S;

/* ---------------------------------------------------------------- text */
/** Dutch typography: ’ and ‘ ’ */
const ty = (s) => String(s).replace(/(^|[\s(«>])'(?=[smtn]\b)/g, '$1’').replace(/'/g, '’');
const NOSV = [[/^STOPP!?$/, 'STOP'], [/^Hej!$/, 'Hoi!'], [/^Orden:$/, 'Woorden:']];
/** the Swedish words of the shared parts, in the text of the finished markup, never in its attributes */
const typo = (html) => html.replace(/>([^<>]+)</g, (m, t) => { let x = t; for (const [a, b] of NOSV) if (a.test(x.trim())) x = b; return '>' + ty(x) + '<'; });

/** where a long title breaks on the page: after a colon or a question mark; short halves and small words are held together */
const NB = '\u00a0', bind = (t) => t.replace(/ (?=\S{1,3}$)/, NB).replace(/((?:^| )(?:de|het|een|en|in|op|van|voor|bij|met|naar|je|jouw|is|wat|wie|of)) /g, '$1' + NB);
function brk(t0) { const t = ty(t0), m = t.match(/^(.*?[:?!]) (.+)$/); if (!m) return bind(t); const hold = (s) => (s.length <= 24 ? s.replace(/ /g, NB) : bind(s)); return hold(m[1]) + ' ' + hold(m[2]); }

/* ---------------------------------------------------------------- waar / niet waar */
/** rows of statements [text, yes, fig]: when their answers have a rhythm (vf-pattern.js), the same rows in an order without one; other rows stay as they are */
const { vfBad } = require('../../../../assessments/vf-pattern.js');
function takt(rows, at = 0, yes = (x) => !!x[1]) {
  const n = rows.length, r = rows.map(yes), y = r.filter(Boolean).length; if (!vfBad(r)) return rows;
  const ok = Array.from({ length: 2 ** n }, (_, b) => Array.from({ length: n }, (_u, i) => !!((b >> i) & 1))).filter((a) => a.filter(Boolean).length === y && !vfBad(a)); if (!ok.length) return rows;
  const L = [rows.filter((x) => !yes(x)), rows.filter(yes)]; return ok[(at * 7) % ok.length].map((v) => L[v ? 1 : 0].shift());
}
/** types whose first two copies would get the same row of answers take the next order */
const DRAAI = { 'G1-631': 1, 'G1-654': 1, 'G1-761': 1, 'G1-769': 1 };
/** a table with the columns ja and nee is judged like waar / niet waar */
const jaNee = (cols, rows, at) => (cols.length === 2 && cols[0] === 'ja' && cols[1] === 'nee' ? takt(rows, at, (x) => x.key === 0) : rows);

/* ---------------------------------------------------------------- figures */
const cache = {};
function reg(kind, name, fn) { const id = `nl1-${kind}-${name}`; const at = kind.startsWith('s') ? ART.OSC : ART.OWN; if (!at[id]) at[id] = fn; return id; }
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
  else if (/[1456]/.test(p)) { const A = fra(p[0]); f = from(A.OWN || A.OBJ || {}, A.SC || A.OSC || {}, 'y' + p[0]); }
  else f = from(MORE[p[0]].OWN, MORE[p[0]].OSC, 'x' + p[0]);
  if (!f) throw new Error('nl-world-1: no picture ' + k);
  cache[k] = f; return { ...f };
}

/* ---------------------------------------------------------------- the helper of one page */
const lines = (s) => [].concat(s || []).filter(Boolean);
/** k things for this copy, whatever they are (take() of the kit below joins lists) */
/** a scene in the head of a sorting table: 72 px wide, not 64 */
const groot = (P) => ({ ...P, body: (px) => { const b = P.body(px), i = b.indexOf('data-c3-item'); return b.slice(0, i).replace(/width:64px;height:48px/g, 'width:72px;height:54px').replace(/width="64" height="48"/g, 'width="72" height="54"') + b.slice(i); } });
const some = (pool, k, ctx, tag) => S.take(pool.map((_, i) => i), k, ctx, tag).map((i) => pool[i]);
const swKey = (p) => { p.key = p.key.replace(/\bbild (\d)/g, 'plaatje $1').replace(/\brad (\d)/g, 'rij $1'); return p; };
function at(id, lv, ctx) {
  let i = 0; const key = () => `nl1-${id}-${lv}-${i++}`;
  const row = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  const c = {
    S, ctx, lv, no: S.noOf(ctx), pair: S.pairOf(ctx), ty, fig, key,
    /** one of the list for this copy (the two copies of a pair get different ones) */
    un: (list) => list[(S.noOf(ctx) - 1) % list.length],
    prends: (pool, n) => some(pool, n, ctx, key()),
    melange: (list) => S.perm(list.length, ctx, key()).map((k) => list[k]),
    tri: (h, cols, pools, n, o = {}) => groot(S.sort(h, cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x)), jaNee(cols, S.T(pools, n, ctx, key(), o.sizes || null).map(({ c: j, x }) => ({ ...row(x), key: j })), lv * 5 + S.noOf(ctx)), o)),
    relie: (h, pairs, n, o = {}) => { const P = pairs.map((p) => ({ l: { f: fig(p[0]), text: p[1] || '', key: p[4] || p[1] || p[5] || p[3] }, r: { f: fig(p[2]), text: p[3] || '', key: p[5] || p[3] || p[4] } })); return swKey(S.match(h, ...S.board(P, n, ctx, key()), o)); },
    vf: (h, yes, no, n, o = {}) => S.tf(h, takt(S.TF(...[yes, no].map((L) => L.map((x) => (Array.isArray(x) ? [x[1], fig(x[0])] : x))), n, ctx, key()), lv * 5 + S.noOf(ctx) + (DRAAI[id] || 0)), { labels: ['waar', 'niet waar'], ...o }),
    q: (h, pool, n, o = {}) => S.ask(h, S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: fig(f) })), n, ctx, key(), o.k || 0), o),
    coche: (h, yes, no, nr, nw, o = {}) => { const f = (L) => L.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })); return S.pick(h, S.mix(f(yes), f(no), nr, nw, ctx, key()), o); },
    ordre: (h, L, o = {}) => { const q = S.order(h, L.map(row), S.perm(L.length, ctx, key()), o); if (!o.cols || L.length % o.cols === 0) return q; const b = q.body; return { ...q, body: (px) => { const t = b(px), i = t.lastIndexOf('justify-content:space-between'); return t.slice(0, i) + 'justify-content:center' + t.slice(i + 29); } }; }, // a last row that is not full stands in the middle
    etapes: (h, L, o = {}) => S.steps(h, L.map(row), S.perm(L.length, ctx, key()), o),
    /** write the missing word; rows [fig, text, answer] */
    mots: (h, rows, n, o = {}) => { const R = (o.fixe ? rows : some(rows, n, ctx, key())).map(([f, text, ans]) => ({ f: fig(f), text, ans: ans || 'eigen antwoord' })), all = [...new Set(R.map((r) => r.ans).concat(o.plus || []))], b = S.B.makeRng(key() + S.noOf(ctx)).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); const r = S.fill(h, R, o.nobank ? [] : b, { bankLab: 'Woorden:', ...o }); if (R.some((x) => /…/.test(x.text || ''))) r.key = R.map((x) => (/…/.test(x.text) ? x.text.replace('…', x.ans) : `${x.text} ${x.ans}`)).join(' · '); return r; },
    lettres: (h, rows, o = {}) => S.letters(h, S.perm(rows.length, ctx, key()).slice(0, o.n || rows.length).map((k) => rows[k]).map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), o),
    liste: (h, items, o = {}) => S.check(h, items.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o),
    choix: (h, items, o = {}) => S.choose(h, items.map(([f, text]) => ({ f: fig(f), text })), o),
    dessine: (h, labs = '', o = {}) => S.draw(h, labs, o),
    ecris: (h, n = 2, start = '') => S.write(h, n, { start }),
    lis: (h, s, f, o = {}) => S.text(h, s, fig(f), o),
    regle: (s) => S.rule(s),
    /** a drawing of its own height: fn(w, px) -> inner svg markup of vb */
    grand: (h, name, vb, fn, { min, max = min, ...o }) => S.art(h, (px) => big(name, vb, fn, px), { min, max, ...o }),
    art: (h, html, o) => S.art(h, html, o),
  };
  return c;
}
/** a wide drawing of this batch: vb = [w, h] */
function big(name, vb, fn, px, w = W) { const hh = Math.floor(Math.min(px, w * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${fn()}</svg></div></div>`; }

/* ---------------------------------------------------------------- the page */
const AVAIL = 656, HEADW = 640, GAP = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
const JONG = 'Lees alle zinnen van het blad hardop voor: in de herfst wijzen, kruisen en schrijven de kinderen, ze lezen nog niet zelf.';
function compose(p, lv, out) {
  const P = out.parts.filter(Boolean), fixed = P.reduce((a, q) => a + headH(q), 0) + (P.length - 1) * 10, minSum = P.reduce((a, q) => a + q.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`nl-world-1: ${p.id} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((q) => q.kind + ' ' + Math.round(q.min + headH(q))).join(', ')})`);
  const px = P.map((q) => q.min); let left = AVAIL - fixed - minSum;
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((q, i) => (q.w && px[i] < q.max ? q.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((q, i) => { if (!open[i]) return; const g = Math.min(q.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((q) => (q.h && !q.plain ? ++k : 0));
  const html = P.map((q, i) => `<div data-w1-part="${q.kind}" style="flex:${q.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${q.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(q.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${q.attrs ? ' ' + q.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${GAP[q.kind] || 6}px">${q.body(Math.floor(px[i]))}</div></div>`).join('');
  const cle = P.map((q, i) => (q.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${q.key}` : '')).filter(Boolean).concat(lines(out.key)).join('\n');
  const parts = [{ label: 'Zo doe je het', text: lines(out.how).concat(p.per <= 2 && !out.muet ? [JONG] : []).join(' ') }, ...(out.read ? [{ label: 'Lees voor', text: lines(out.read).join('\n'), read: true, pre: true }] : []), ...(cle ? [{ label: 'Antwoorden', text: cle, pre: true }] : []), ...(out.know ? [{ label: 'Goed om te weten', text: out.know, small: true }] : []), ...(out.safe ? [{ label: 'Let op', text: out.safe, small: true }] : [])];
  const t = N.K.teacherPage(p.title, parts);
  return { html: typo(html), meta: { mode: p.id, level: lv, nl1: true, left: Math.round(left), ord: P.flatMap((q) => q.words || []).concat(out.words || []) }, extraPages: [{ ...t, title: ty('Voor de leerkracht: ' + p.title), bodyHtml: typo(t.bodyHtml || '') }] };
}
function buildPage(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2; N.S.startPage(S.noOf(ctx));
  const r = p.lv(lv, at(p.id, lv, ctx)), o = Array.isArray(r) ? { parts: r } : r, pick = (k) => (o[k] !== undefined ? o[k] : Array.isArray(p[k]) && k !== 'read' ? p[k][lv - 1] : p[k]);
  const out = compose(p, lv, { ...o, how: pick('how'), know: pick('know'), safe: pick('safe'), read: pick('read') });
  return { bodyHtml: `<style>${DK.CSS}${N.S.CSS}${CSS}</style><div class="dk-root w1" data-ws-content data-dk="c3-s1-noso-w1-nl-${p.id.toLowerCase()}" data-c3-level="${lv}" lang="nl" style="justify-content:space-between;gap:10px">${out.html}</div>`, meta: out.meta, extraPages: out.extraPages };
}
const CSS = `
.w1 .c3-optw{font-size:16px;line-height:19px}
.w1 .c3-letter{width:26px;height:26px;font-size:16px;line-height:18px}
.w1-body{display:flex;flex-direction:column;min-height:0;width:${W}px}
.w1-read{box-sizing:border-box;width:${W}px;background:#FFF9EC;border:2px solid #F0E4CB;border-radius:12px;padding:8px 14px;font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:23px;color:#33302B;display:flex;align-items:center;gap:12px}
.w1-cap{font-family:'Nunito',sans-serif;font-weight:800;font-size:17px;line-height:20px;color:#33302B;text-align:center}
`;
/** no Swedish and no French may be left on a Dutch page */
function nlVerifyInPage() { const R = document.querySelector('[data-dk^="c3-s1-noso-w1-nl-"]'); if (!R) return ['no nl-world-1 root']; const t = R.textContent, f = []; const m = t.match(/.{0,12}[åäÅÄøæÀÂÇÊÎÔÛçêîôûàâ].{0,12}/); if (m) f.push('a foreign letter on the page: ' + m[0]); const w = t.match(/\b(och|inte|rätt|rad \d|Facit|läraren|vrai|faux|MAIRIE|avec|coche|les|une|dans|POSTE|SKOLA)\b/i); if (w) f.push('a foreign word on the page: ' + w[0]); if (/'/.test(t)) f.push('a straight apostrophe'); if (/undefined|NaN|\[object/.test(t)) f.push('a broken text'); return f; }
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(nlVerifyInPage)); }
module.exports = { ...S, S, ty, typo, brk, fig, takt, jaNee, at, big, ME, PT, compose, buildPage, verify, nlVerifyInPage, levelSetWords: S.levelSetWords };
