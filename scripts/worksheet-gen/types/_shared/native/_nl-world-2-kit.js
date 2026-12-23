/**
 * _nl-world-2-kit.js: the kit of the Dutch groep 4 pages of oriëntatie op jezelf en de wereld (batch nl-world-2, Daily
 * Teaching System, 2026-12-22). Layout, dealing of copies and answer stamps are those of _nl-world-1-kit.js (groep 3); this
 * file adds the drawings of the batch ('@name' = _nl-world-2-art*.js), a text with gaps, a table to fill in, questions in a
 * fixed order, and the no-break spaces of numbers with their unit.
 */
'use strict';
const F = require('./_nl-world-1-kit.js');
const { S, W } = F, { esc, est } = S, K = S.K, NB = '\u00a0';
const ART = require('./_nl-world-2-art.js');

/* ---------------------------------------------------------------- text */
const UN = 'cm|mm|m|km|g|kg|gram|liter|euro|cent|°C|°|graden|jaar|maanden|weken|dagen|uur|minuten|seconden|poten|benen|stemmen|kinderen|eieren|provincies|keer|januari|februari|maart|april|mei|juni|juli|augustus|september|oktober|november|december|stappen|vakjes|hokjes|procent|miljoen';
const nb = (s) => F.ty(s).replace(new RegExp(`(\\d) (?=(?:${UN})(?![a-zé]))`, 'g'), '$1' + NB).replace(/€ (?=\d)/g, '€' + NB).replace(/\b(groep|rond|klas|code) (?=\d|geel|oranje|rood|groen)/g, '$1' + NB).replace(/ (?=–)/g, NB).replace(/(’s) (?=(?:avonds|ochtends|middags|nachts|morgens|winters|zomers)\b)/gi, '$1' + NB);
const typo = (html) => F.typo(html).replace(/>([^<>]+)</g, (m, t) => '>' + nb(t) + '<');

/* ---------------------------------------------------------------- figures: '@x' becomes a thing or a scene of the shared kit */
const done = {};
function name(k) {
  const m = /^@([\w-]+)(#\d+)?$/.exec(k); if (!m) return k; const [, n, v = ''] = m, scene = !ART.OWN[n], fn = ART.OWN[n] || ART.SC[n]; if (!fn) throw new Error('nl-world-2: no picture ' + k);
  const id = 'nl2-' + n; if (!done[id]) { (scene ? S.ART.OSC : S.ART.OWN)[id] = fn; done[id] = 1; } return (scene ? 'c:' : 'w:') + id + v;
}
const deep = (x) => (typeof x === 'string' ? name(x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v)])) : x);
const fig = (k) => F.fig(deep(k));

/* ---------------------------------------------------------------- parts of this batch */
const blank = (key, w, i) => `<span data-c3-item="t${i + 1}" data-c3-key="${esc(key)}" data-nl2-gap="1" style="display:inline-block;width:${w}px;height:26px;border-bottom:2.4px solid #7C766A;margin:0 3px;vertical-align:bottom"></span>`;
/** a text with gaps: '… [woord] …'; every gap equally wide; plus: words too many in the box */
function trous(h, text, { bank = true, plus = [], order, size = 18, lh = 38 } = {}) {
  const L = [].concat(text), ans = [], GW = Math.max(86, ...[...L.join(' ').matchAll(/\[(.+?)\]/g)].map((m) => Math.round(m[1].length * 11 + 34))); let n = 0;
  const px = L.reduce((a, s) => a + Math.max(1, Math.ceil(s.replace(/\[(.+?)\]/g, () => 'x'.repeat(Math.ceil(GW / 9.4))).length * size * 0.54 / (W - 36))), 0) * lh + 18;
  const html = L.map((s) => `<div>${s.split(/(\[.+?\])/).map((t) => { const m = /^\[(.+?)\]$/.exec(t); if (!m) return esc(t); ans.push(m[1]); return blank(m[1], GW, n++); }).join('').replace(/(<span data-c3-item[^>]*><\/span>)([.,!?])/g, '<span style="white-space:nowrap">$1\u2060$2</span>')}</div>`).join('');
  const words = bank ? order([...new Set(ans.concat(plus))], ans) : [], rows = words.length ? Math.ceil(words.reduce((a, x) => a + x.length * 9.6 + 34, 80) / W) : 0, bH = rows * 38;
  return { kind: 'fill', h, min: px + bH, max: px + bH + 46, w: 1, key: ans.join(' · '), words: words.concat(ans), body: () => (rows ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;min-height:${bH - 6}px">${K.label('Woorden:')}${words.map(K.tile).join('')}</div>` : '') + `<div class="w1-read" data-dk-box style="flex:1 0 auto;background:#FFFFFF;font-size:${size}px;line-height:${lh}px;padding:4px 16px"><div style="flex:1 1 0;min-width:0">${html}</div></div>` };
}
/** a table. cols: [[head, width]]; cells: 'text' · '' (empty, free) · ['=', answer] (to write) · ['f', fig, text?] · ['o', right, label] (a tick box) */
function table(h, cols, rows, { min = 40, max = 60, head = 36, key } = {}) {
  const sum = cols.reduce((a, c) => a + c[1], 0), ws = cols.map((c) => Math.floor(c[1] * (W - 2) / sum)), LN = '1.6px solid #CFC6B4', ans = [];
  const nm = (r) => (typeof r[0] === 'string' ? r[0] : r[0][2] || r.find((x) => typeof x === 'string' && x) || '');
  rows.forEach((r) => r.forEach((c, j) => { if (Array.isArray(c) && c[0] === '=') ans.push([nm(r), cols[j][0], c[1]]); if (Array.isArray(c) && c[0] === 'o' && c[1]) ans.push([nm(r), cols[j][0], cols[j][0]]); }));
  let n = 0; const mm = Math.max(min, ...rows.map((r) => Math.max(...r.map((c, j) => (typeof c === 'string' ? est(c, ws[j] - 16, 16) * 20 + 10 : c[0] === 'f' ? Math.max(c[2] ? est(c[2], ws[j] - 72, 16) * 20 + 8 : 0, 54) : 0)))));
  return { kind: 'table', h, min: head + rows.length * mm + 2, max: head + rows.length * Math.max(max, mm) + 2, w: rows.length, words: rows.map((r) => r.map((c) => (Array.isArray(c) ? c[2] || c[1] : c)).join('|')), key: key !== undefined ? key : [...new Set(ans.map((a) => a[0]))].map((r0) => (r0 ? r0 + ': ' : '') + ans.filter((a) => a[0] === r0).map((a) => a[2]).join(', ')).join(' · '),
    body: (px) => { n = 0; const rh = Math.floor((px - head - 2) / rows.length);
      return `<div data-nl2-table="1" data-dk-box style="width:${W - 2}px;border:${LN};border-radius:10px;overflow:hidden;background:#FFFFFF;flex:1 0 auto;display:flex;flex-direction:column">` + `<div style="display:flex;flex:0 0 ${head}px;background:#F3ECDD">${cols.map((c, j) => `<div class="w1-cap" data-dk-box style="width:${ws[j]}px;box-sizing:border-box;font-size:16px;line-height:17px;display:flex;align-items:center;justify-content:center;padding:0 5px;${j ? 'border-left:' + LN : ''}">${esc(c[0])}</div>`).join('')}</div>` +
        rows.map((r) => `<div style="display:flex;flex:1 0 ${rh}px;border-top:${LN};box-sizing:border-box">${r.map((c, j) => { const b = `width:${ws[j]}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:2px 7px;${j ? 'justify-content:center;border-left:' + LN : ''}`; if (typeof c === 'string') return `<div style="${b}"><div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px;${j ? 'text-align:center' : ''}">${esc(c)}</div></div>`; if (c[0] === '=') return `<div style="${b}" data-c3-item="c${++n}" data-c3-key="${esc(c[1])}"></div>`; if (c[0] === 'o') return `<div style="${b}">${S.N.S.tickOpt(cols[j][0], !!c[1])}</div>`; return `<div style="${b}">${S.fig(fig(c[1]), Math.min(rh - 8, 70), 0)}${c[2] ? `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px">${esc(c[2])}</div>` : ''}</div>`; }).join('')}</div>`).join('') + '</div>'; } };
}
/** key text: no full stop or question mark before a comma */
const schoon = (k) => k && k.replace(/\.(?=, | · )/g, '').replace(/([?!]), /g, '$1 · ').replace(/\.$/, '');
/** sets of n numbers below k, in a fixed order: the next one shares as little as it can with those before it */
const KU = {};
function kiesUit(k, n) {
  const id = k + '|' + n; if (KU[id]) return KU[id]; const all = [], go = (s, a) => { if (a.length === n) { all.push(a); return; } for (let i = s; i < k; i++) go(i + 1, a.concat(i)); }; go(0, []);
  const out = [all.shift()], used = Array(k).fill(0); out[0].forEach((x) => used[x]++);
  while (all.length && out.length < 10) { let b = 0, bs = Infinity; all.forEach((a, j) => { const s = a.reduce((t, x) => t + used[x] * 10, 0) + Math.max(...out.map((o) => o.filter((x) => a.includes(x)).length)); if (s < bs) { bs = s; b = j; } }); const [a] = all.splice(b, 1); a.forEach((x) => used[x]++); out.push(a); }
  return (KU[id] = out);
}
/** the helper of one page: that of groep 3, with the names of this batch's pictures, plus trous / table / suite / numero */
function at(id, lv, ctx, tight = new Set()) {
  const c = F.at(id, lv, ctx), o = { ...c }; let i = 0;
  for (const k of ['tri', 'relie', 'vf', 'q', 'coche', 'ordre', 'etapes', 'mots', 'lettres', 'liste', 'choix', 'lis']) o[k] = (...a) => { const r = c[k](...a.map(deep)); return { ...r, key: schoon(r.key) }; };
  // one row only: nothing to shuffle
  const let0 = o.lettres; o.lettres = (h, rows, p = {}) => { if (rows.length > 1) return let0(h, rows, p); const [t, ans, short, f] = rows[0]; return S.letters(h, [{ text: t, ans, short, f: f ? fig(f) : null }], { ...p, cols: 1 }); };
  const order = (all, ans) => { const b = S.B.makeRng(`nl2-${id}-${lv}-g${i++}-${c.no}`).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => x === ans[j])) b.push(b.shift()); return b; };
  o.trous = (h, t, p = {}) => trous(h, t, { ...p, order });
  /** pictures side by side with a word under each, nothing to fill in */
  o.rang = (h, L, { min = 100, max = 150, key = '' } = {}) => { const X = L.map(([f, t]) => ({ f: fig(f), t })), cw = Math.floor((W - (X.length - 1) * 10) / X.length), tl = Math.max(...X.map((x) => est(x.t || '', cw - 10))); return { ...c.art(h, (px) => `<div style="display:flex;gap:10px;width:${W}px">${X.map((x) => { const sc = x.f.sc || x.f.osc, fs = Math.floor(Math.min(px - tl * 21 - 8, (cw - 8) * (sc ? 0.75 : 1))); return `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px">${S.fig(x.f, fs, 0)}${x.t ? S.cap(x.t, cw - 4) : ''}</div>`; }).join('')}</div>`, { min, max, key, words: L.map((x) => x[1] || x[0]) }), plain: true }; };
  o.regle = (t) => ({ ...c.regle(t), words: [t] });
  for (const k of ['ecris', 'lis', 'choix', 'dessine', 'liste']) { const f0 = o[k]; o[k] = (...a) => { const r = f0(...a); return { ...r, words: (r.words || []).concat(JSON.stringify(a.filter((x) => typeof x !== 'number'))) }; }; }
  /** sentences to number from 1: the right order is that of L */
  o.numero = (h, L, p = {}) => c.lettres(h, L.map((t, j) => [t, String(j + 1)]), p);
  // some cards with a picture, some without: the key names them all, never a letter among names
  const tri0 = o.tri; o.tri = (...a) => { const r = tri0(...a), parts = r.key.split(' · ').flatMap((x) => x.replace(/^.*?: /, '').split(', ')); return parts.some((x) => /^[a-h]$/.test(x)) && parts.some((x) => x.length > 1) ? { ...r, key: r.key.replace(/(: |, )([a-h])(?=, | · |$)/g, (z, s, l) => s + r.words['abcdefgh'.indexOf(l)]) } : r; };
  const coche0 = o.coche; o.coche = (...a) => { const r = coche0(...a); return r.key ? { ...r, key: r.key.replace(/, (?=[A-Z])/g, ' · ') } : r; };
  /** questions in this order: the first one first */
  o.suite = (h, L, p = {}) => S.ask(h, L.flatMap(([q, a, w, f]) => S.Q([{ q, a, w, f: f ? fig(f) : null }], 1, c.ctx, c.key(), 0)), p);
  o.table = table; o.nb = nb; o.fig = fig; o.D = ART;
  // a long list has too many orders to write them all out
  o.melange = (L) => (L.length < 7 ? c.melange(L) : S.B.makeRng(`nl2-${id}-${lv}-m${i++}-${c.no}`).shuffle(L.slice()));
  // a level that is too full gives something up, the same on every copy (tightOf): a question, a row, a line to write on
  const T = (k) => tight.has(k), q0 = o.q, vf0 = o.vf, relie0 = o.relie, tri1 = o.tri, ecris0 = o.ecris, enkel = (h, n) => (n === 1 ? h.replace('Beantwoord de vragen', 'Beantwoord de vraag') : h);
  const les = (n, ks, lo) => ks.reduce((m, k) => (T(k) && m > lo(k) ? m - 1 : m), n);
  // five copies of a level take five different sets out of a list, as far as the list has that many: greedy, little overlap
  const kies = (L, n) => { const V = kiesUit(L.length, n); return V[(c.no - 1) % V.length].map((j) => L[j]); };
  o.q = (h, L, n, p = {}) => { const m = les(n, ['q4', 'q3', 'q2'], (k) => ({ q4: 3, q3: 2, q2: 1 }[k])); return q0(enkel(h, m), m < L.length ? kies(L, m) : L, m, p); };
  o.vf = (h, a, b, n, p = {}) => vf0(h, a, b, les(n, ['v4', 'v3'], (k) => ({ v4: 3, v3: 2 }[k])), p);
  // the key names a row by the words the child reads, never by the short name of the list
  const woord = (r) => (r[1] && r[4] ? Object.assign([...r], { 4: r[1], 5: r[5] || r[3] || r[4] }) : r);
  o.relie = (h, L, n, p = {}) => { const m = les(n, ['r5', 'r4'], (k) => ({ r5: 4, r4: 3 }[k])); return relie0(h, (m < L.length && new Set(L.map((r) => r[5] || r[3])).size === L.length && new Set(L.map((r) => r[4] || r[1] || r[0])).size === L.length ? kies(L, m) : L).map(woord), m, p); };
  o.tri = (h, C, L, n, p = {}) => tri1(h, C, L, p.sizes ? n : les(n, ['t6', 't5', 't4'], (k) => ({ t6: 5, t5: 4, t4: 3 }[k])), p);
  // level 3: at least three lines to write on, unless one short answer is asked (kort)
  o.ecris = (h, n = 2, s = '', { kort = false } = {}) => { const m = lv === 3 && !kort ? Math.max(3, n) : n; const w = ecris0(h, T('w3') && m > 2 && lv !== 3 ? 2 : m, s); return kort ? { ...w, body: (px) => w.body(px).replace(/^<div/, '<div data-nl2-kort="1"') } : w; };
  const teken0 = o.dessine; o.dessine = (h, l, p = {}, ...z) => teken0(h, l, T('d1') && p.min ? { ...p, min: Math.max(90, Math.round(p.min * 0.72)) } : p, ...z);
  o.lettres = ((l0) => (h, rows, p = {}) => (p.vast ? S.letters(h, rows.map(([t, a, short, f]) => ({ text: t, ans: a, short, f: f ? fig(f) : null })), { ...p, cols: p.cols || 1 }) : l0(h, rows, p)))(o.lettres);
  return o;
}
/** the pages are built by the kit of groep 3 with this helper; per is left out: a child of groep 4 reads for himself */
/** a part may grow a little more than in groep 3 when there is room */
/** in the key a question keeps its own mark and gets no colon behind it; a full stop gives way to the colon */
const punt = (q) => (q && typeof q.key === 'string' ? { ...q, key: q.key.replace(/([?!…]): /g, '$1 ').replace(/\.: /g, ': ') } : q);
/** a task without a right answer gets its line in the key too, so that the teacher misses no number */
const vrij = (q) => (q && !q.key && q.h && !q.plain && { write: 1, draw: 1 }[q.kind] ? { ...q, key: q.kind === 'draw' ? 'eigen tekening' : 'eigen antwoord' } : q);
/** '1. eigen antwoord', '2. eigen antwoord', '3. eigen antwoord' become one line */
const samen = (t) => { const L = [], M = t.split('\n').map((x) => (/^(\d+)\. (.*)$/.exec(x) || [x, 0, x])); for (const [x, n, k] of M) { const o = L[L.length - 1]; if (n && o && o.b && o.k === k && /^eigen (antwoord|tekening)$/.test(k) && +n === o.b + 1) o.b = +n; else L.push({ x, a: +n, b: +n, k }); } return L.map((o) => (o.b > o.a ? `${o.a}. ${o.b > o.a + 1 ? 't/m' : 'en'} ${o.b}. ${o.k}` : o.x)).join('\n'); };
const ruim = (q0) => { const q = vrij(punt(q0)); return q && q.max > q.min && !/text|rule|write|draw/.test(q.kind) ? { ...q, max: Math.round(q.max * 1.25) } : q; };
const prep = (p, tight) => ({ ...p, lv: (lv, c0) => { const r = p.lv(lv, at(p.id, lv, c0.ctx, tight)); return Array.isArray(r) ? r.filter(Boolean).map(ruim) : { ...r, parts: r.parts.filter(Boolean).map(ruim) }; } });
const TIGHT = {};
/** what a level must give up so that every copy fits the page: the first steps of the list that are enough, and none too many */
const STEPS = ['q4', 'v4', 't6', 'd1', 'q3', 'w3', 'r5', 't5', 'v3', 'q2', 't4', 'r4'];
function tightOf(q, lv, ctx) {
  const k = `${q.id}|${lv}`; if (TIGHT[k]) return TIGHT[k]; let last;
  const fits = (set) => { for (let i = 1; i <= 15; i++) try { F.buildPage(prep(q, set), lv, { ...ctx, seedVariant: i }); } catch (e) { if (!/too full/.test(e.message)) throw e; last = e; return false; } return true; };
  let set = new Set(); for (let i = 0; !fits(set); i++) { if (i >= STEPS.length) throw last; set.add(STEPS[i]); }
  for (const s of [...set].reverse()) { const z = new Set(set); z.delete(s); if (fits(z)) set = z; }
  return (TIGHT[k] = set);
}
function buildPage(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2, r = F.buildPage(prep(p, tightOf(p, lv, ctx)), difficulty, ctx), fix = (x) => ({ ...x, title: nb(x.title), bodyHtml: typo((x.bodyHtml || '').replace(/(>Antwoorden<\/div><div[^>]*>)([^<]*)/, (m, a, t) => a + samen(t))) });
  return { ...r, meta: { ...r.meta, nl1: undefined, nl2: true }, bodyHtml: css(r.bodyHtml), extraPages: (r.extraPages || []).map(fix) };
}
/** the typography touches the words of the page only: a curly quote in the style sheet would switch the letter of the headings off.
 *  A last line of one short word is avoided by the browser (balance, pretty) */
const css = (h) => { const i = h.indexOf('</style>'); return i < 0 ? typo(h) : h.slice(0, i) + '.w1 .l2-head,.w1 .s1-sent,.w1 .c3-optw,.w1 .s1-word,.w1 .w1-cap{text-wrap:balance}.w1 .w1-read div{text-wrap:pretty}</style>' + typo(h.slice(i + 8)); };
/** no Swedish and no French may be left on a Dutch page; Curaçao and één are Dutch */
function nlVerifyInPage() { const R = document.querySelector('[data-dk^="c3-s1-noso-w1-nl-"]'); if (!R) return ['no nl-world-2 root']; const t = R.textContent.replace(/Curaçao|enquête/g, ''), f = []; const m = t.match(/.{0,12}[åäÅÄøæÀÂÇÊÎÔÛçêîôûàâ].{0,12}/); if (m) f.push('a foreign letter on the page: ' + m[0]); const w = t.match(/\b(och|inte|rätt|rad \d|Facit|läraren|vrai|faux|Mots|avec|coche|une|dans)\b/); if (w) f.push('a foreign word on the page: ' + w[0]); if (/'/.test(t)) f.push('a straight apostrophe'); if (/undefined|NaN|\[object/.test(t)) f.push('a broken text'); return f; }
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(nlVerifyInPage)); }
module.exports = { ...F, TIGHT, ty: nb, typo, brk: (t) => nb(F.brk(t)), fig, name, deep, trous, table, at, buildPage, ART, verify, nlVerifyInPage, levelSetWords: F.levelSetWords };
