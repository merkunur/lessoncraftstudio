/**
 * _no-world-3-kit.js: the kit of the Norwegian 3. trinn pages of naturfag, samfunnsfag, KRLE, mat og helse and livsmestring (batch
 * no-world-3, Daily Teaching System, 2026-12-23). Layout, dealing of copies and answer stamps are those of _no-world-2-kit.js; the
 * helpers of the older classes (a map with cards beside it, a chain with arrows, charts, time lines, one question as its own
 * heading, a key for rows with two answers that is another one on every copy) are those of _nl-world-3-kit.js with Norwegian words.
 * New drawings: '~name' = _no-world-3-art*.js, 'n3:name' = _nl-world-3-art*.js; every other figure string is that of the 2. trinn kit.
 */
'use strict';
const K2 = require('./_no-world-2-kit.js');
const ART = require('./_no-world-3-art.js'), NYE = require('./_no-world-3-nye.js');
const { S, W } = K2, { esc } = S, X = S.K, NB = '\u00a0', B = S.B;

/* ---------------------------------------------------------------- text */
const UN = 'kilometer|meter|centimeter|millimeter|kilo|tonn|øre|kr|minutter|time|timer|døgn|uker|måneder|århundre|innbyggere|slag|seter|representanter|kWh|watt|volt|V|prosent|ganger|dager|netter|fylker|kommuner|personer|menn|kvinner|elever|barn|poeng|stemmer|celler|bein|flak|pakker|plagg|vær';
const nb = (s) => K2.ty(s).replace(new RegExp(`(\\d) (?=(?:${UN})(?![a-zæøå]))`, 'g'), '$1' + NB).replace(/(\d{1,4}) (?=[fe]\. ?Kr)/g, '$1' + NB).replace(/\b([fe])\. ?Kr\b\.?/g, '$1.Kr.').replace(/\b(Olav|Harald|Haakon) (?=[IV]+\b)/g, '$1' + NB).replace(/(\d) (\d{3})(?!\d)/g, '$1' + NB + '$2').replace(/\b(§|artikkel) (?=\d)/g, '$1' + NB);
/* words on the labels of drawings that came with a Swedish page */
const LABEL = [['>OLJA<', '>OLJE<'], ['>FÄRG<', '>MALING<'], ['>VERF<', '>MALING<'], ['>STOPP<', '>STOP<'], ['>MJÖLK<', '>MELK<'], ['>vitt<', '>hvitt<']];
const typo = (html) => K2.typo(LABEL.reduce((t, [a, b]) => t.split(a).join(b), html)).replace(/>([^<>]+)</g, (m, t) => '>' + nb(t) + '<');
/** typo() on the text only: a style block keeps its straight quotes, or the browser drops the font */
const body = (h) => h.split(/(<style[\s\S]*?<\/style>)/).map((x, i) => (i % 2 ? x : typo(x))).join('');
const schoon = (k) => k && k.replace(/(?<!Kr)\.(?=, | · )/g, '').replace(/([?!]), /g, '$1 · ').replace(/(?<!Kr)\.$/, '');

/* ---------------------------------------------------------------- figures */
const done = {}, RE = /^(~|n3:)([\w-]+)(#\d+)?$/;
const bank = (p) => (p === '~' ? ART : ART.nl);
function name(k) {
  const m = RE.exec(k); if (!m) return k; const [, p, n, v = ''] = m, A = bank(p), scene = !A.OWN[n], fn = A.OWN[n] || A.SC[n]; if (!fn) throw new Error('no-world-3: no picture ' + k);
  const id = 'no3-' + p[0].replace('~', 'x') + n; if (!done[id]) { (scene ? S.ART.OSC : S.ART.OWN)[id] = fn; done[id] = 1; } return (scene ? 'c:' : 'w:') + id + (scene ? v : '');
}
const deep = (x) => (typeof x === 'string' ? (RE.test(x) ? name(x) : x) : Array.isArray(x) ? x.map(deep) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, typeof v === 'function' ? v : deep(v)])) : x);
const fig = (k) => K2.fig(deep(k));

/* ---------------------------------------------------------------- two answers: another key on every copy */
/** all keys of n rows (0 = the first answer): never all the same from three rows on, at most three in a row; 1-3 and 3-1 as well as 2-2 */
function keysOf(n, k0, k1, sizes) { const out = []; for (let b = 0; b < 2 ** n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1), z = a.filter((x) => !x).length, o = n - z; if (z > k0 || o > k1 || (sizes && z !== sizes[0])) continue; if (n > 2 && (!z || !o)) continue; if (n > 4 && (a.some((x, i) => i > 2 && x === a[i - 1] && x === a[i - 2] && x === a[i - 3]) || Math.min(z, o) < (n > 5 ? 2 : 1))) continue; out.push(a); } return out; }
/** the keys of the fifteen copies: each key once before one comes again; two copies after each other are never each other's mirror */
const KEYS = {};
function keyFor(id, n, k0, k1, sizes, at) {
  const k = [id, n, k0, k1, sizes].join('|'); if (!KEYS[k]) { const L = B.makeRng('no3|' + k).shuffle(keysOf(n, k0, k1, sizes)); if (!L.length) throw new Error('no-world-3: the pool is too small: ' + k);
    for (let i = 1; i < L.length; i++) if (L[i].every((x, j) => x !== L[i - 1][j])) { const j = L.findIndex((q, u) => u > i && !q.every((x, w) => x !== L[i - 1][w])); if (j > 0) [L[i], L[j]] = [L[j], L[i]]; } KEYS[k] = L; }
  return KEYS[k][at % KEYS[k].length];
}
/** sant eller usant: no rhythm either (the limits of scripts/assessments/vf-pattern.js: no alternating row, no two blocks, no pattern that comes again). Three rows have
 *  only four such keys, so one copy in five alternates and all five copies still differ */
const taktfri = (a) => { const n = a.length, z = a.filter((x) => !x).length, veks = a.filter((x, i) => i && x !== a[i - 1]).length, rekke = (r) => { let m = 0, k = 0; r.forEach((x, i) => { k = i && x === r[i - 1] ? k + 1 : 1; m = Math.max(m, k); }); return m; };
  return veks < n - 1 && rekke(a) < 4 && rekke(a.map((x, i) => x ^ (i % 2))) <= (n > 6 ? 4 : n > 3 ? 3 : 2) && Math.min(z, n - z) >= Math.floor(n / 3) && ![1, 2, 3].some((p) => n >= 2 * p && a.every((x, i) => i < p || x === a[i - p])) && !(n > 3 && veks === 1 && Math.min(z, n - z) > 1); };
function vfKey(id, n, k0, k1, at) {
  const k = ['vf', id, n, k0, k1].join('|'); if (!KEYS[k]) { const R = B.makeRng('no3|' + k), all = keysOf(n, k0, k1), bra = all.filter(taktfri), rest = all.filter((a) => !taktfri(a)); if (n < 3 || bra.length < 2) KEYS[k] = R.shuffle(all); else { const L = []; const fem = () => R.shuffle(bra.length < 5 ? R.shuffle(bra.slice()).concat(R.shuffle(rest.slice()).slice(0, 5 - bra.length)) : bra.slice()).slice(0, 5), skjev = (G) => Math.abs(2 * G.flat().filter(Boolean).length - G.flat().length);
    /* as many true as false over the five copies of a level */
    while (L.length < 15) { let G = fem(); for (let u = 0; u < 60 && skjev(G) > 3; u++) { const H = fem(); if (skjev(H) < skjev(G)) G = H; } L.push(...G); } KEYS[k] = L; } }
  return KEYS[k][at % KEYS[k].length];
}
/** rows for two answers -> [{ c, x }]; the pools are used from end to end, so the copies share as little as they can */
function two(pools, n, ctx, id, lv, i, sizes, vf) {
  const no = S.noOf(ctx), of = (v) => vf ? vfKey(`${id}|${i % 2}`, n, pools[0].length, pools[1].length, (lv - 1) * 5 + v - 1) : keyFor(`${id}|${i % 2}`, n, pools[0].length, pools[1].length, sizes, (lv - 1) * 5 + v - 1 + i * 3), L = pools.map((q, c) => B.makeRng(`no3|${id}|${lv}|${i}|${c}`).shuffle(q.slice())), at = [0, 0];
  for (let v = 1; v < no; v++) for (const x of of(v)) at[x]++;
  return of(no).map((c) => ({ c, x: L[c][at[c]++ % L[c].length] }));
}

/* ---------------------------------------------------------------- a word or a number to write beside a text */
const wide = (t) => 4 + 1.1 * [...String(t)].reduce((a, ch) => a + (/[ iîïljI’'.,:;!|()]/.test(ch) ? 5 : /[tfr-]/.test(ch) ? 6.5 : /[→…]/.test(ch) ? 19 : /[mwMW%]/.test(ch) ? 15 : /[A-Z0-9]/.test(ch) ? 11.6 : 10.4), 0);
const grow = (px) => `min-height:${px}px;flex:1 1 ${px}px;`;
/** rows: [{ f, text, ans }]; a long text stands above its line, a short one beside it */
function vul(h, rows, words, { cols = 1, min = 58, max = 84, figMax = 78 } = {}) {
  const n = Math.ceil(rows.length / cols), cw = Math.floor((W - (cols - 1) * 10) / cols), bH = words.length ? Math.ceil((words.reduce((a, x) => a + x.length * 9.6 + 34, 80)) / W) * 38 + 4 : 0, inn = cw - 32, up = (x) => x.text && wide(x.text) > inn - (x.f ? 60 : 0) - 130, two2 = (x) => up(x) && wide(x.text) > inn - (x.f ? 66 : 0), mn = Math.max(min, rows.some(two2) ? 94 : rows.some(up) ? 74 : 0), mx = Math.max(max, mn);
  return { kind: 'fill', h, min: bH + n * (mn + 7), max: bH + n * (mx + 7), w: n,
    body: (px) => { const rh = Math.floor((px - bH) / n) - 7, fs = Math.max(48, Math.min(rh - 8, figMax)); let o = bH ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;min-height:${bH - 6}px;flex-shrink:0">${X.label('Ord:')}${words.map(X.tile).join('')}</div>` : '';
      for (let r = 0; r < n; r++) o += `<div style="display:flex;gap:10px;width:${W}px;${grow(rh)}">` + rows.slice(r * cols, (r + 1) * cols).map((x, i) => {
        const fw = x.f ? (x.f.sc || x.f.osc ? Math.round(fs * 4 / 3) : fs) + 10 : 0, u = up(x), tw = x.text ? Math.ceil(wide(x.text)) : 0, w = u ? inn - fw : inn - fw - (tw ? tw + 10 : 0), item = `<div data-c3-item="w${r * cols + i + 1}" data-c3-key="${esc(x.ans)}">${X.writeRow(w, u ? 40 : 44)}</div>`, lab = x.text ? `<span class="s1-word" data-dk-box style="${u ? `width:${w}px;text-align:left;` : `width:${tw}px;`}font-size:17px;line-height:21px">${esc(x.text)}</span>` : '';
        return X.card((x.f ? S.fig(x.f, fs, r + i) : '') + (u ? `<div style="display:flex;flex-direction:column;gap:1px;width:${w}px">${lab}${item}</div>` : lab + item), cw, 'auto', '', 'display:flex;align-items:center;gap:10px;padding:0 12px;'); }).join('') + '</div>';
      return o; },
    key: rows.map((x) => (/…/.test(x.text || '') ? x.text.replace('…', x.ans) : (x.text ? x.text + ' ' : '') + x.ans)).join(' · '), words: rows.map((x) => (x.text || '') + '>' + x.ans) };
}

/* ---------------------------------------------------------------- the helper of one page */
const groot = (P) => ({ ...P, body: (px) => { const b = P.body(px), i = b.indexOf('data-c3-item'); return b.slice(0, i).replace(/width:64px;height:48px/g, 'width:72px;height:54px').replace(/width="64" height="48"/g, 'width="72" height="54"') + b.slice(i); } });
const zonderA = (r) => ({ ...r, body: (px) => r.body(px).replace(/<span class="c3-letter"[^>]*>a<\/span>/, '') });
const svg = (w, h, vb, s, st = 'display:block') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="${st}" data-lcs-prim="ns-art">${s}</svg>`;
function ext(id, lv, c0) {
  const no = c0.no, ctx = c0.ctx, o = {}; let i = 0, j = 0;
  for (const k of Object.keys(c0)) o[k] = typeof c0[k] === 'function' && !['un', 'prends', 'melange', 'key', 'art', 'grand'].includes(k) ? (...a) => c0[k](...a.map(deep)) : c0[k];
  o.D = ART; o.fig = fig; o.nb = nb;
  const colOf = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x), rowOf = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  /** a sorting table with two columns gets the key of this file; with three or more the dealing of the shared kit */
  /* level 3 asks closed items of its own (_no-world-3-nye.js) */
  const NY = lv === 3 && NYE[id];
  if (NY && NY.r) { const relie1 = o.relie; o.relie = (h, L, ...a) => relie1(h, NY.r, ...a); }
  o.tri = (h, cols, pools, n, p = {}) => {
    if (NY && NY.t) pools = NY.t;
    /* pictures in every row or in none */
    const har = pools.flat().map((x) => Array.isArray(x) && !!x[0]); if (har.some(Boolean) && !har.every(Boolean)) pools = pools.map((q) => q.map((x) => (Array.isArray(x) ? x[1] : x)));
    const r0 = c0.tri(deep(h), deep(cols), deep(pools), n, p); if (cols.length !== 2) return r0;
    const r = groot(S.sort(h, cols.map(colOf), two(pools, r0.words.length, ctx, id, lv, i++, p.sizes).map(({ c, x }) => ({ ...rowOf(x), key: c })), p)), parts = r.key.split(' · ').flatMap((x) => x.replace(/^.*?: /, '').split(', '));
    let key = r.key; if (parts.some((x) => /^[a-h]$/.test(x)) && parts.some((x) => x.length > 1)) key = key.replace(/(: |, )([a-h])(?=, | · |$)/g, (z, q, l) => q + r.words['abcdefgh'.indexOf(l)]);
    return { ...r, key: schoon(key) };
  };
  o.vf = (h, yes, no2, n, p = {}) => { if (NY && NY.v) [yes, no2] = NY.v; const m = c0.vf(h, deep(yes), deep(no2), n, p).words.length, r = S.tf(h || 'Sant eller usant? Kryss av.', two([yes, no2], m, ctx, id, lv, i++, null, true).map(({ c, x }) => (Array.isArray(x) ? [x[1], c === 0, fig(x[0])] : [x, c === 0])), { labels: ['sant', 'usant'], ...p }); return { ...r, key: schoon(r.key) }; };
  /** one question alone is its own heading; two answers get their place from the key of this file */
  o.q = (h, L, n, p = {}) => {
    if (NY && NY.q) L = NY.q;
    if (n > 1 && !h) h = 'Tenk godt etter. Kryss av.';
    if (n === 1) {
      const M = B.makeRng(`no3|${id}|${lv}|q${j++}`).shuffle(L.slice()), [q, a, w, f] = M[(no - 1) % M.length], [x] = S.Q([{ q, a, w, f: f ? fig(f) : null }], 1, ctx, c0.key(), 0);
      if (x.o.length === 2) { const r = keyFor(id + '|one', 5, 3, 3, null, lv + j)[(no - 1) % 5]; if (r !== x.r) { x.o.reverse(); x.r = r; } }
      const st = p.stack != null ? p.stack : x.o.reduce((t, s) => t + s.length * 8.8 + 52, 0) > W - 34 - (x.f ? 90 : 0), m = Math.max((st ? x.o.length * 30 : 34) + 12, x.f ? 66 : 0), r = zonderA(S.ask(nb(x.q), [{ ...x, q: '' }], { ...p, stack: st }));
      return { ...r, min: m + 6, max: Math.max(m, x.f ? 96 : 0) + 12, key: schoon(x.o[x.r]), words: [x.q + '>' + x.o[x.r]] };
    }
    const r0 = c0.q(deep(h), deep(L), n, p); if (!L.every((x) => x[2].length === 1)) return r0;
    const m = r0.words.length, by = Object.fromEntries(L.map((x) => [x[0], x])), got = r0.words.map((w) => by[Object.keys(by).find((q) => w.startsWith(q + '>'))]), key = m > 1 ? keyFor(id + '|q', m, m, m, null, (lv - 1) * 5 + no - 1 + j++ * 3) : [no % 2], r = S.ask(h, got.map(([q, a, w, f], u) => ({ q, f: f ? fig(f) : null, o: key[u] ? [w[0], a] : [a, w[0]], r: key[u] })), p);
    return { ...r, key: schoon(r.key) };
  };
  /** numbers to give (steps, sizes) never stand in the right order already */
  o.lettres = (h, rows, p = {}) => { const R = rows.map((x) => [x[0], String(x[1]), x[2], x[3]]); if (p.vast || R.length < 2 || !R.every((x) => /^\d+$/.test(x[1]))) return c0.lettres(deep(h), deep(R), p); const M = B.makeRng(`no3|${id}|${lv}|l${j++}|${no}`).shuffle(R.slice()).slice(0, p.n || R.length); if (M.every((x, y) => !y || +M[y - 1][1] <= +x[1])) M.reverse(); const r = S.letters(h, M.map(([text, ans, short, f]) => ({ text, ans, short, f: f ? fig(f) : null })), { cols: 1, ...p }); return { ...r, key: M.slice().sort((a, b) => a[1] - b[1]).map((x) => `${x[1]} ${schoon(x[2] || x[0])}`).join(' · ') }; };
  o.numero = (h, L, p = {}) => o.lettres(h, L.map((x, y) => (Array.isArray(x) ? [x[1], String(y + 1), x[2], x[0]] : [x, String(y + 1)])), p);
  /** the missing word or number, with a line; rows [fig, text, answer] */
  o.mots = (h, rows, n, p = {}) => { const R = (p.fixe ? rows : o.prends(rows, n)).map(([f, text, ans]) => ({ f: f ? fig(f) : null, text: nb(text || ''), ans: nb(ans || 'eget svar') })), all = [...new Set(R.map((r) => r.ans).concat(p.plus || []))], b = B.makeRng(`no3|${id}|${lv}|m${j++}|${no}`).shuffle(all.slice()); if (b.length > 1 && b.every((x, y) => R[y] && x === R[y].ans)) b.push(b.shift()); return vul(nb(h), R, p.nobank ? [] : b, p); };
  /** an empty cell is a box to write in: the page check counts it as used */
  o.table = (...a) => { const r = c0.table(...a.map(deep)), lang = a[2].some((x) => x.slice(1).some((t) => typeof t === 'string' && t.length > 44)); return { ...r, body: (px) => (lang ? r.body(px).replace(/justify-content:center;(border-left[^"]*"><div class="s1-sent"[^"]*"[^"]*);text-align:center/g, '$1') : r.body(px)).replace(/(flex:1 1 0;min-width:0;)([^"]*">)(?=<\/div>)/g, '$1align-self:stretch;$2').replace(/(data-c3-key="[^"]*">)(?=<\/div>)/g, '$1<span data-dk-box style="align-self:stretch;flex:1 1 0"></span>') }; };
  /** a table that is only read */
  /** a text to read: its caption is no task and gets no number */
  const lis0 = o.lis || c0.lis; o.lis = (...a) => ({ ...lis0(...a), plain: true });
  o.lees = (h, cols, rows, p = {}) => ({ ...o.table(h, cols, rows, { min: 32, max: 44, ...p, key: '' }), plain: true });
  /** lines to write on; rep = what a good answer says, for the teacher */
  o.ecris = (h, n = 2, start = '', p = {}) => { const { rep, ...q } = p, r = c0.ecris(h, n, start, q); return rep ? { ...r, key: /^(eget|egen|egne|her er det)/i.test(rep) ? nb(rep) : 'for eksempel: ' + nb(rep) } : r; };
  /** letters for the parts of a drawing, others on every copy: { at: { part: letter }, rows: [[part, letter]] } */
  o.abc = (names) => { const at = Object.fromEntries(o.melange(names.slice()).map((n, k) => [n, 'ABCDEFGH'[k]])); return { at, rows: names.map((n) => [n, at[n]]) }; };
  /** one open question per copy: [[question, what a good answer says]] */
  o.open = (L, n = 3, start = '', p = {}) => { const [q, rep] = o.un(L); return o.ecris(q, n, start, { rep, ...p }); };
  /** a wide drawing with nothing to answer in it */
  o.zie = (h, n, vb, fn, p) => ({ ...c0.grand(h, n, vb, fn, p), plain: true });
  /** a chain of pictures with arrows; hole = the place whose name the child writes (-1: none) */
  o.keten = (h, L, hole = -1, p = {}) => { const n = L.length, aw = 30, w = Math.floor((W - (n - 1) * aw) / n), arrow = svg(aw, 26, [34, 26], '<path d="M3,13 H24" stroke="#8A3F2A" stroke-width="4" stroke-linecap="round"/><path d="M33,13 L21,5 L21,21 Z" fill="#8A3F2A"/>', 'flex-shrink:0');
    const r = c0.art(h, (px) => `<div style="display:flex;align-items:center;width:${W}px">${L.map((x, y) => { const f = fig(x[0]), sc = f.sc || f.osc; return (y ? arrow : '') + `<div style="width:${w}px;display:flex;flex-direction:column;align-items:center;gap:2px">${S.fig(f, Math.floor(Math.min(px - 52, (w - 8) * (sc ? 0.75 : 1), 110)), 0)}${y === hole ? `<div data-c3-item="${p.id || 'h'}1" data-c3-key="${esc(x[1])}" style="width:${w - 6}px">${X.writeRows(1, w - 6, 42, 0)}</div>` : `<div class="w1-cap" data-dk-box style="height:42px;display:flex;align-items:center;text-align:center;font-size:16px;line-height:19px">${esc(x[1])}</div>`}</div>`; }).join('')}</div>`, { min: 132, max: 168, words: L.map((x) => x[1]).concat(String(hole)), key: hole < 0 ? '' : L[hole][1], ...p });
    return hole < 0 ? { ...r, plain: true } : r; };
  /** a map (or another high drawing) with cards beside it. rows: [[text, letter]] to answer; note: lines to read */
  o.naast = (h, n, vb, fn, { rows = [], note = [], min = 260, max = 340, mw = 400, take = 0, ...p } = {}) => { const mk0 = take && take < rows.length ? o.prends(rows, take) : rows, mk = mk0.length ? B.makeRng(`no3|${id}|${lv}|n${j++}|${no}`).shuffle(mk0.slice()) : [];
    return { ...c0.art(h, (px) => { const hh = Math.floor(Math.min(px, mw * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]), cw = W - ww - 14, k = mk.length + note.length, ch = Math.floor((hh - (k - 1) * 7) / k);
      const cards = note.map((t) => `<div class="w1-read" data-dk-box style="width:${cw}px;flex:1 1 ${ch}px;padding:4px 12px;font-size:16px;line-height:21px"><div>${esc(nb(t))}</div></div>`).join('') + mk.map(([t, a], y) => X.card(`<div data-c3-item="b${y + 1}" data-c3-key="${esc(a)}" style="flex-shrink:0">${S.N.S.numBox(36)}</div>` + S.flexSent(nb(t), 'font-size:16px;line-height:20px'), cw, 'auto', '', `display:flex;align-items:center;gap:10px;padding:0 10px;flex:1 1 ${ch}px;`)).join('');
      return `<div style="display:flex;gap:14px;width:${W}px;height:${hh}px"><div data-dk-box data-w1-big="${n}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0">${svg(ww, hh, vb, fn())}</div><div style="display:flex;flex-direction:column;gap:7px;width:${cw}px;height:${hh}px">${cards}</div></div>`; }, { min, max, words: mk.map((r) => r.join('>')).concat(note), key: mk.slice().sort((a, b) => (a[1] < b[1] ? -1 : 1)).map((r) => `${r[1]} ${schoon(r[0])}`).join(' · '), ...p }), ...(mk.length || p.key ? {} : { plain: true }) }; };
  /** a bar chart to read: [[label, value]]; unit on the axis; step of the scale */
  o.staaf = (h, L, { unit = '', step, top, min = 150, max = 210, col = '#5B9BD0', key, vals = false } = {}) => { const mx = top || Math.ceil(Math.max(...L.map((x) => x[1])) / step) * step, vb = [675, 210], x0 = 62, y0 = 172, H = 146, w = (675 - x0 - 14) / L.length;
    const fn = () => ART.R(0, 0, 675, 210, '#FFFFFF', 0, 0) + (unit.length > 6 ? ART.TX(3, 14, unit, 14, '#33302B', 'start') : ART.TX(x0 - 6, 14, unit, 14, '#33302B', 'end')) + Array.from({ length: Math.round(mx / step) + 1 }, (_, y) => { const yy = y0 - y * step / mx * H; return ART.L(`M${x0},${yy} H665`, y ? '#D8D2C4' : '#33302B', y ? 1.4 : 2.4) + ART.TX(x0 - 8, yy + 5, String(Math.round(y * step * 10) / 10).replace('.', ','), 14, '#33302B', 'end'); }).join('') + L.map(([l, v], y) => { const bh = v / mx * H, xx = x0 + y * w + w * 0.2; return ART.R(xx, y0 - bh, w * 0.6, bh, col, 0, 1.6) + ART.TX(xx + w * 0.3, y0 + 20, l, L.length > 8 ? 14 : 16, '#33302B') + (vals ? ART.TX(xx + w * 0.3, y0 - bh - 5, String(v), 14, '#33302B') : ''); }).join('');
    return { ...c0.grand(h, 'staaf', vb, fn, { min, max, words: L.map((x) => x.join(':')), ...(key ? { key } : {}) }), ...(key ? {} : { plain: true }) }; };
  /** a time line to read or to answer: marks [[place 0-1, text above, letter?]]; ends [left, right] */
  o.lijn = (h, marks, { ends = ['', ''], ticks = [], min = 104, max = 130, key, words = [] } = {}) => { const vb = [675, 118], fn = () => ART.R(0, 0, 675, 118, '#FFFFFF', 0, 0) + ART.L('M20,70 H640', '#33302B', 4) + ART.F('M660,70 L638,60 L638,80 Z', '#33302B', 0) + ticks.map(([p, t]) => ART.L(`M${20 + p * 610},62 V78`, '#33302B', 2.4) + ART.TX(20 + p * 610, 98, t, 15, '#33302B')).join('') + (ends[0] ? ART.TX(20, 114, ends[0], 14, '#6B6558', 'start') : '') + (ends[1] ? ART.TX(655, 114, ends[1], 14, '#6B6558', 'end') : '') + marks.map(([p, t, l, an]) => { const x = 20 + p * 610, naer = l ? marks.filter((m) => m[0] !== p && Math.abs(m[0] - p) * 610 < 28).reduce((s, m) => s + (m[0] > p ? -1 : 1), 0) * 9 : 0; return ART.L(`M${x + naer},36 L${x},68`, '#B5482F', 2.6) + ART.E(x, 70, 6, 6, '#B5482F', 1.6) + (l ? ART.mark(x + naer, 22, l) : ART.TX(an === 'end' ? x + 4 : an === 'start' ? x - 4 : Math.max(4 + t.length * 4, Math.min(671 - t.length * 4, x)), 28, t, 15, '#33302B', an || 'middle')); }).join('');
    return { ...c0.grand(h, 'tidslinje', vb, fn, { min, max, words: words.concat(marks.map((m) => m.slice(1, 3).join(':'))), ...(key ? { key } : {}) }), ...(key ? {} : { plain: true }) }; };
  /** a drawn background with pictures of the library on it: items [fig, x, y, size, name under it?]; marks [[x, y, letter]] on top */
  o.tafereel = (h, n, vb, bg, items, { marks = [], ...p } = {}) => { const I = items.map((x) => [fig(x[0]), ...x.slice(1)]); return { ...c0.art(h, (px) => { const hh = Math.floor(Math.min(px, W * vb[1] / vb[0])), k = hh / vb[1], ww = Math.floor(vb[0] * k), top = I.map(([, x, y, z, t]) => (t ? ART.TX(x + z / 2, y + z + 16, t, 16, '#33302B') : '')).join('') + marks.map(([x, y, l]) => ART.mark(x, y, l)).join('');
      return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${n}" style="position:relative;line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0">${svg(ww, hh, vb, bg())}${I.map(([f, x, y, z]) => `<div style="position:absolute;left:${Math.round(x * k)}px;top:${Math.round(y * k)}px;line-height:0">${S.fig(f, Math.round(z * k), 0)}</div>`).join('')}${svg(ww, hh, vb, top, 'position:absolute;left:0;top:0')}</div></div>`; }, { words: items.map((x) => x[4] || '').concat(marks.map((m) => m[2])), ...p }), ...(p.key ? {} : { plain: true }) }; };
  return o;
}
/** the last task without an answer gets its line; a closed key stays */
const prep = (p) => ({ ...p, lv: (lv, c) => { const r = p.lv(lv, ext(p.id, lv, c)); return Array.isArray(r) ? r.filter(Boolean) : { ...r, parts: r.parts.filter(Boolean) }; } });
/** the key: a word is not said twice ("naust – naust: hus …"), and numbers stand in the order of the numbers */
const nokkel = (h) => h.replace(/(pre-line">)([^<]+)(?=<\/div>)/, (m, a, t) => a + t.split('\n').map((r) => {
  const [, pre, rest] = /^(\d+\. )?([\s\S]*)$/.exec(r); let L = rest.split(' · ').map((x) => { const q = /^(.+?)\s–\s([\s\S]+)$/.exec(x); if (!q) return x; if (/:\s$/.test(q[2].slice(0, -q[1].length)) && q[2].endsWith(q[1])) return q[1] + ' – ' + q[2].slice(0, -q[1].length - 2); return q[2].startsWith(q[1]) ? q[2] : x; });
  if (L.length > 3 && L.every((x) => /^\d+ \S/.test(x))) L = L.sort((x, y) => parseInt(x, 10) - parseInt(y, 10)); return (pre || '') + L.join(' · '); }).join('\n'));
function buildPage(p, difficulty, ctx) {
  const r = K2.buildPage(prep(p), difficulty, ctx), fix = (x) => ({ ...x, title: nb(x.title), bodyHtml: body(nokkel(x.bodyHtml || '')).replace(/([?!…]):(?=[ \u00a0])/g, '$1').replace(/(?<!Kr)\.:(?=[ \u00a0])/g, ':').replace(/\b([fe])\.(\u00a0| )Kr\b(?!\.)/g, '$1.Kr.') });
  return { ...r, meta: { ...r.meta, no2: undefined, no3: true }, bodyHtml: body(r.bodyHtml), extraPages: (r.extraPages || []).map(fix) };
}
/** a title breaks after its colon or question mark when both halves fit on one line */
function brk(t0) { const t = nb(t0), m = t.match(/^(.*?[:?!]) (.+)$/); if (!m || m[1].length > 28 || m[2].length > 28) return nb(K2.brk(t)); return m[1].replace(/ /g, NB) + ' ' + m[2].replace(/ /g, NB); }
/** letters for a list: { name: 'A' … } */
const ab = (L) => Object.fromEntries(L.map((k, i) => [k, 'ABCDEFGHIJKLMNOP'[i]]));
module.exports = { ...K2, TIGHT: K2.TIGHT, ty: nb, typo, brk, fig, name, deep, two, keysOf, buildPage, ab, ART, svg };
