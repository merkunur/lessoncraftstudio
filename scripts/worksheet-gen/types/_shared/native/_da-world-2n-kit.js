/**
 * _da-world-2n-kit.js: the kit of the Danish 2. klasse pages of natur/teknologi (batch da-world-2n, Daily Teaching System, 2026-12-30).
 * Written by stage-p/da/world-2n/mk-kit.py from _fi-world-2s-kit.js: the parts, the dealing of copies and the pages that always fit are
 * the same, every word is Danish. Two choices in words are RINGED (»Sæt ring om«), a choice of cards or pictures is a cross in a box
 * (»Sæt kryds«). A figure is one string: 'theme/noun' or 'su/noun' (library), or a mark and a name: 'd:' this batch, 'e:' da-world-1, 'g:'
 * da-world-k ('#word'), '@' Finnish and Norwegian 2, '!' Norwegian 1, 'y:' Norwegian K, 'z:' Norwegian 3, 'n1:' 'n2:' 'n3:' Dutch, 'o:' 'k:'
 * 'w:' 'c:' 'P:' '2:' '3:' Swedish, '1:' '4:' '5:' '6:' French, 'f:' a family. daSvg() puts the words inside a borrowed drawing into Danish;
 * a word it does not know is an error.
 */
'use strict';
const S = require('./_sv-world-1-kit.js');
const ME = require('./_fi-world-2s-art.js');
const DA = require('./_da-world-2n-art.js');
const EXTRA = { d: () => DA, e: () => require('./_da-world-1-art.js'), g: () => require('./_da-world-k-art.js'), y: () => require('./_no-world-k-art.js'), z: () => require('./_no-world-3-art.js') };
const NO1 = require('./_no-world-1-art.js');
const nlArt = { n1: null, n2: null, n3: null };
const nla = (p) => (nlArt[p] = nlArt[p] || require({ n1: './_nl-world-1-art.js', n2: './_nl-world-2-art.js', n3: './_nl-world-3-art.js' }[p]));
const PT = require('./_sv-p-themes-art.js');
const MORE = { 2: require('./_sv-world-2-art.js'), 3: require('./_sv-world-3-art.js') };
/** the French batches: only pictures without a word or a French sign on them are taken from there */
const FRA = {}; const fra = (p) => (FRA[p] = FRA[p] || (p === '1' ? (require('./_fr-world-1-art6.js'), require('./_fr-world-1-art.js')) : p === '4' ? require('./_fr-world-2-art.js') : p === '5' ? require('./_fr-world-3-art.js') : require('./_fr-world-k-art.js')));
const { N, K, W, DK, ART, KA, est, esc } = S;

/* ---------------------------------------------------------------- text */
/** Danish typography: ’, a short dash, a number and its unit on one line */
const NB = '\u00a0', UN = 'cm|mm|m|km|g|kg|l|dl|ml|kr\\.|kroner|grader|°C|meter|centimeter|gram|liter|år|årige|måneder|uger|dage|timer|minutter|sekunder|børn|elever|gange|skridt|tænder|dråber|procent|arter|ben|januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december';
const ty = (s) => String(s).replace(/'/g, '’').replace(new RegExp(`(\\d\\.?) (?=(?:${UN})(?![a-zæøå]))`, 'g'), '$1' + NB).replace(/(\d\.) (?=klasse)/g, '$1' + NB).replace(/\b([Kk]l\.|niveau|side) (?=\d)/g, '$1' + NB).replace(/ (?=–)/g, NB);
const NOSV = [[/^Hej!$/, 'Hei!'], [/^Orden:$/, 'Ordkasse:']];
/** the Swedish words of the shared parts, in the text of the finished markup, never in its attributes */
const typo = (html) => html.replace(/>([^<>]+)</g, (m, t) => { let x = t; for (const [a, b] of NOSV) if (a.test(x.trim())) x = b; return '>' + ty(x) + '<'; });

/** where a long title breaks on the page: after a colon or a question mark, else near the middle */
const TWO = [];
function brk(t) { const x = ty(t), m = /[:?!] /.exec(x), w = TWO.find((h) => x.startsWith(h + ' ')); if (w) return [x.slice(0, w.length), x.slice(w.length + 1)].map((y) => y.replace(/ /g, '\u00A0')).join(' '); if (x.length < 26 || !m) return x; const a = x.slice(0, m.index + 1), b = x.slice(m.index + 2), tie = (s) => s.replace(/ /g, '\u00A0'); return a.length > 7 && b.length > 5 && a.length < 27 && b.length < 27 ? tie(a) + ' ' + tie(b) : x; }

/** the same two halves on the teacher page */
const teacherTitle = (t) => { const b = brk(t); return b.includes('\u00A0') ? 'Til læreren:\u00A0' + b : ty('Til læreren: ' + t); };

/* ---------------------------------------------------------------- figures */
const cache = {};
function reg(kind, name, fn) { const id = `da2n-${kind}-${name}`; const at = kind.startsWith('s') ? ART.OSC : ART.OWN; if (!at[id]) at[id] = fn; return id; }
function fig(k) {
  if (!k || typeof k !== 'string') return k || null;
  if (cache[k]) return { ...cache[k] };
  const m = /^(!|@|n1:|n2:|n3:|[degyzokwcP1-6f]:)?(.+?)(?:#([\w-]+))?$/.exec(k), [, p, n, v] = m, vv = v === undefined ? {} : { v: Number(v) }; let f;
  const wrap = (fn) => (...a) => DA.daSvg(fn(...a));
  const from = (own, sc, tag) => (own[n] ? { own: reg('o' + tag, n, wrap(own[n])) } : sc[n] ? { osc: reg('s' + tag, n, wrap(sc[n])), ...vv } : null);
  if (!p) f = /^su\//.test(n) ? { art: n.slice(3) } : { pic: n };
  else if (p === '@') f = from(ME.OWN, ME.SC, 'm');
  else if (p === '!') f = from(NO1.OWN, NO1.SC, 'n');
  else if (p === 'n1:' || p === 'n2:' || p === 'n3:') f = from(nla(p.slice(0, 2)).OWN, nla(p.slice(0, 2)).SC, p.slice(0, 2));
  else if (p === 'o:') f = KA.OBJ[n] && { obj: n };
  else if (p === 'k:') f = KA.SC[n] && { osc: reg('sk', n, wrap(KA.SC[n])), ...vv };
  else if (p === 'w:') f = ART.OWN[n] && { own: reg('ow', n, wrap(ART.OWN[n])) };
  else if (p === 'c:') f = ART.OSC[n] && { osc: reg('sw', n, wrap(ART.OSC[n])), ...vv };
  else if (p === 'P:') f = from(PT.OBJ, PT.SC, 'p');
  else if (p === 'f:') f = KA.FAM[n] && { osc: reg('sf', n, () => KA.R(0, 0, 160, 124, '#F4F8EE', 0, 0) + KA.R(0, 96, 160, 28, '#DCEBCB', 0, 0) + KA.FAM[n]()) };
  else if (EXTRA[p[0]]) { const A = EXTRA[p[0]](), sc = A.SC || A.OSC || {}, ob = { ...(A.OBJ || {}), OWN: 0 }, own = A.OWN || {}, a = v === undefined ? undefined : /^\d+$/.test(v) && p !== 'g:' ? Number(v) : v, t = 'z' + p[0] + (v === undefined ? '' : '-' + v); f = sc[n] ? { osc: reg('s' + t, n, wrap(() => sc[n](a))) } : own[n] ? { own: reg('o' + t, n, wrap(() => own[n](a))) } : ob[n] ? { own: reg('o' + t, n, wrap(() => ob[n](a))) } : null; }
  else if (/[1456]/.test(p)) { const A = fra(p[0]); f = from(A.OWN || A.OBJ || {}, A.SC || A.OSC || {}, 'q' + p[0]); }
  else f = from(MORE[p[0]].OWN, MORE[p[0]].OSC, 'x' + p[0]);
  if (!f) throw new Error('da-world-2n: no picture ' + k);
  cache[k] = f; return { ...f };
}

/* ---------------------------------------------------------------- the helper of one page */
const lines = (s) => [].concat(s || []).filter(Boolean);
/** k things for this copy, whatever they are (take() of the kit below joins lists) */
const some = (pool, k, ctx, tag) => S.take(pool.map((_, i) => i), k, ctx, tag).map((i) => pool[i]);
const swKey = (p) => { p.key = p.key.replace(/\bbild (\d)/g, 'billede $1').replace(/\brad (\d)/g, 'række $1'); return p; };
/** all the keys of n rows with two choices (0 = the first column): never all the same from three rows on, at most three in a row */
function keysOf(n, k0, k1, sizes) { const out = []; for (let b = 0; b < 2 ** n; b++) { const a = Array.from({ length: n }, (_, i) => (b >> i) & 1), z = a.filter((x) => !x).length, o = n - z; if (z > k0 || o > k1 || (sizes && z !== sizes[0])) continue; if (n > 2 && (!z || !o)) continue; if (n > 4 && a.some((x, i) => i > 2 && x === a[i - 1] && x === a[i - 2] && x === a[i - 3])) continue; if (n > 5 && Math.min(z, o) < 2) continue; out.push(a); } return out; }
/** rows for two columns: over the 15 copies of a type every key is used before one comes again; the pools are used from end to end */
function two(pools, n, ctx, id, lv, i, sizes) {
  const K2 = S.B.makeRng('da2n|' + id + '|' + n + '|keys').shuffle(keysOf(n, pools[0].length, pools[1].length, sizes)), no = S.noOf(ctx), of = (v) => K2[((lv - 1) * 5 + (v - 1) + i * 7) % K2.length]; if (!K2.length) throw new Error('da-world-2n: the pool is too small: ' + id);
  const L = pools.map((q, c) => S.B.makeRng('da2n|' + id + '|' + lv + '|' + i + '|' + c).shuffle(q.slice())), at = [0, 0];
  for (let v = 1; v < no; v++) for (const x of of(v)) at[x]++;
  return of(no).map((c) => ({ c, x: L[c][at[c]++ % L[c].length] }));
}
/** the right side of a matching board: at most one line runs straight across; five copies in a row differ */
function board(P, n, ctx, key) { const L = n < P.length ? S.take(P, n, ctx, key) : S.perm(n, ctx, key).map((i) => P[i]); const O = S.B.makeRng('da2n|' + key + '|cross').shuffle(S.B.orders(n).filter((a) => a.filter((x, i) => x === i).length <= 1)); return [L, O[(S.noOf(ctx) - 1) % O.length]]; }
function at0(id, lv, ctx) {
  let tw = 0;
  let i = 0; const key = () => `da2n-${id}-${lv}-${i++}`;
  const row = (x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], short: x[2] } : { text: x });
  const c = {
    ctx, lv, no: S.noOf(ctx), pair: S.pairOf(ctx), ty, fig, key,
    /** one of the list for this copy (the two copies of a pair get different ones) */
    un: (list) => list[(S.noOf(ctx) - 1) % list.length],
    prends: (pool, n) => some(pool, n, ctx, key()),
    melange: (list) => S.perm(list.length, ctx, key()).map((k) => list[k]),
    tri: (h, cols, pools, n, o = {}) => { const RR = (o.fix ? o.fix.map(([c, x]) => ({ c, x })) : pools.length === 2 ? two(pools, n, ctx, id, lv, tw++, o.sizes) : S.T(pools, n, ctx, key(), o.sizes || null)).map(({ c: j, x }) => ({ ...row(x), key: j })), p = (cols.length === 2 && cols.every((x) => typeof x === 'string') && !o.table ? ringSort : S.sort)(h, cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1], key: x[2] } : x)), RR, o);
      /* nums: the same word stands for two pictures, so the key names the numbers of the pictures */
      return o.nums ? { ...p, key: cols.map((x, j) => { const L = RR.map((r, i) => (r.key === j ? i + 1 : 0)).filter(Boolean); return `${x}: ${L.length > 1 ? 'billede ' + L.slice(0, -1).join(', ') + ' og ' + L[L.length - 1] : 'billede ' + L[0]}`; }).join(' · ') } : p; },
    relie: (h, pairs, n, o = {}) => { const P = pairs.map((p) => ({ l: { f: fig(p[0]), text: p[1] || '', key: p[4] || p[1] || p[5] || p[3] }, r: { f: fig(p[2]), text: p[3] || '', key: p[5] || p[3] } })); return swKey(S.match(h, ...board(P, n, ctx, key()), o)); },
    vf: (h, yes, no, n, o = {}) => { const R = two([yes, no], n, ctx, id, lv, tw++, o.sizes).map(({ c, x }) => (Array.isArray(x) ? [x[1], c === 0, fig(x[0])] : [x, c === 0])); const lb = o.labels || ['rigtigt', 'forkert']; return ring(h, R, S.tf(h, R, { ...o, labels: lb }), { ...o, labels: lb }); },
    q: (h, pool, n, o = {}) => { const R = flyt(S.Q(pool.map(([q, a, w, f]) => ({ q, a, w, f: fig(f) })), n, ctx, key(), o.k || 0), S.noOf(ctx), `${id}${lv}`); return S.ask(h, R, jevn(R, o)); }, // one long row: every row of the part stacked, no box stands half empty
    coche: (h, yes, no, nr, nw, o = {}) => { const f = (L) => L.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })); return S.pick(h, S.mix(f(yes), f(no), nr, nw, ctx, key()), o); },
    ordre: (h, L, o = {}) => S.order(h, L.map(row), mixed(L.length, ctx, key()), o),
    etapes: (h, L, o = {}) => { if (!o.liika) return S.steps(h, L.map(row), mixed(L.length, ctx, key()), o);
      /* one sentence too many: it has an empty box and no stamp, the child crosses it out */
      const n = L.length, P0 = S.perm(n + 1, ctx, key()), P1 = P0.filter((x) => x !== n), p = S.steps(h, L.concat(o.liika).map(row), P1.every((x, i) => !i || x > P1[i - 1]) ? P0.slice().reverse() : P0, o), b = p.body; return { ...p, body: (px) => b(px).replace(new RegExp(`data-c3-item="n\\d+" data-c3-key="${n + 1}"`), 'data-da2n-liika="1"'), key: p.key.split(' · ').slice(0, n).join(' · ') + ' · streges ud: ' + o.liika.replace(/\.$/, '') }; },
    /** write the missing word; rows [fig, text, answer] */
    mots: (h, rows, n, o = {}) => { const R = (o.fixe ? rows : some(rows, n, ctx, key())).map(([f, text, ans]) => ({ f: fig(f), text, ans: ans || 'elevens eget svar' })), all = [...new Set(R.map((r) => r.ans).concat(o.plus || []))], b = S.B.makeRng(key() + S.noOf(ctx)).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => R[j] && x === R[j].ans)) b.push(b.shift()); const p = toRaekker(plass(S.fill, h, R, o.nobank ? [] : b, { bankLab: 'Ordkasse:', ...o }), o.nobank ? [] : b); if (o.nobank) p.words = (o.fixe ? rows : R).map((r, j) => (r.text || (r[1] || '')) + '>' + j); return p; },
    lettres: (h, rows, o = {}) => S.letters(h, (o.fixe ? rows.map((_, k) => k) : S.perm(rows.length, ctx, key())).slice(0, o.n || rows.length).map((k) => rows[k]).map(([text, ans, short, f]) => ({ text, ans, short, f: fig(f) })), o),
    liste: (h, items, o = {}) => { const p = S.check(h, items.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o); if (!(p.words || []).length) p.words = items.map((x) => (Array.isArray(x) ? x[1] : x)); return p; },
    choix: (h, items, o = {}) => S.choose(h, items.map(([f, text]) => ({ f: fig(f), text })), o),
    dessine: (h, labs = '', o = {}) => S.draw(h, labs, o),
    ecris: (h, n = 2, start = '') => ({ ...S.write(h, n, { start }), more: (m) => S.write(h, n + m, { start }).body }),
    /** a sheet for what the child finds out: rows [fig, text], a box (or a face) in every column, no key */
    ark: (h, rows, cols, o = {}) => ark(h, rows.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), cols.map((x) => (Array.isArray(x) ? { f: fig(x[0]), text: x[1] } : { text: x })), o),
    lis: (h, s, f, o = {}) => S.text(h, s, fig(f), o),
    regle: (s) => S.rule(s),
    /** a drawing of its own height: fn(w, px) -> inner svg markup of vb */
    grand: (h, name, vb, fn, { min, max = min, ...o }) => S.art(h, (px) => big(name, vb, fn, px), { min, max, ...o }),
    art: (h, html, o) => S.art(h, (px) => DA.daSvg(typeof html === 'function' ? html(px) : html), o),
  };
  return c;
}
/** the order of the rows of an order task: with four or more rows never nearly in order (at most n - 2 of them already follow each other) */
const run = (a) => { const t = a.map(() => 1); a.forEach((x, i) => { for (let j = 0; j < i; j++) if (a[j] < x) t[i] = Math.max(t[i], t[j] + 1); }); return Math.max(...t); };
const mixed = (n, ctx, key) => { if (n < 4) return S.perm(n, ctx, key); const L = S.B.makeRng(`da2n|${key}|mixed`).shuffle(S.B.orders(n).filter((a) => run(a) <= n - 2 && a[0] !== 0)); return L[(S.noOf(ctx) - 1) % L.length]; };
const flyt = (R, no, k0) => { if (R.length > 3) return R; const h = [...k0].reduce((a, z) => a + z.charCodeAt(0), 0); return R.map((r, i) => { if (r.o.length !== 3) return r; const at = (h + no + i * (1 + (no % 2))) % 3, o = r.o.filter((_, j) => j !== r.r); o.splice(at, 0, r.o[r.r]); return { ...r, o, r: at }; }); };
/** the width of a word to be ringed */
const wOpt = (l) => Math.max(50, Math.round(l.length * 9.4 + 20));
/** two words behind each sentence, one is ringed; base = the same part with boxes, for its key and its words */
function ring(h, rows, base, { labels = ['ja', 'nej'], min = 46, max = 72, figMax = 64 } = {}, pre = 's') {
  const RW = labels.map(wOpt), RS = RW.reduce((x, y) => x + y, 0);
  const n = rows.length, ln = Math.max(...rows.map((r) => est(r[0], W - 32 - RS - 60 - (r[2] ? S.figW(r[2], 52) - 14 : 0)))), m = Math.max(min, ln * 22 + 12, rows.some((r) => r[2]) ? 56 : 0);
  return { ...base, min: n * (m + 6), max: n * (Math.max(max, m) + 6), w: n,
    body: (px) => { const rh = Math.floor(px / n) - 6, fs = Math.max(48, Math.min(rh - 8, figMax));
      return rows.map(([s, right, f], i) => S.card((f ? S.fig(f, fs, i) : S.letter(i)) + S.flexSent(s) + `<div data-c3-item="${pre}${i + 1}" data-c3-key="${esc(right ? labels[0] : labels[1])}" data-da2n-ring="1" style="display:flex;gap:6px;flex-shrink:0">${labels.map((l, j) => `<span class="c3-opt" data-dk-box data-c3-opt="${esc(l)}" data-c3-right="${(j === 0) === !!right ? 1 : 0}" style="display:flex;align-items:center;justify-content:center;width:${RW[j]}px;height:34px;white-space:nowrap;font-family:'Nunito',sans-serif;font-weight:800;font-size:18px;line-height:22px;color:#33302B">${esc(l)}</span>`).join('')}</div>`, `${S.grow(rh)}display:flex;align-items:center;gap:10px;padding:0 12px;`)).join(''); } };
}
const ringSort = (h0, cols, rows, o = {}, h = h0.replace('Sæt kryds', 'Sæt ring om')) => ring(h, rows.map((r) => [r.text, r.key === 0, r.f]), S.sort(h, cols, rows, o), { min: 50, max: 84, figMax: 76, ...o, labels: cols }, 'r');
function ark(h, rows, cols, { min = 56, max = 80, colW, faces = false, group = null, key = 'elevens egne krydser' } = {}) {
  const C = cols.length, n = rows.length, hasF = !faces && cols.some((c) => c.f), headH = (hasF ? (cols.some((c) => c.text.length > 9) ? 94 : 76) : faces ? 8 : cols.some((c) => c.text.length > 11) ? 46 : 32) + (group ? 26 : 0), cw = colW || Math.max(54, Math.min(108, Math.floor(400 / C))), leftW = W - 32 - C * cw;
  return { kind: 'ark', h, min: headH + n * (min + 6), max: headH + n * (max + 6), w: n, key, words: rows.map((r) => r.text),
    body: (px) => {
      const rh = Math.floor((px - headH) / n) - 6, fs = Math.max(44, Math.min(rh - 8, 76));
      const head = `<div style="display:flex;padding:0 16px;height:${headH}px;flex-shrink:0;align-items:flex-end"><div style="width:${leftW}px"></div><div>${group ? `<div style="display:flex">${group.map((g) => `<div class="w1-cap" data-dk-box style="width:${cw * C / group.length}px;height:24px">${esc(g)}</div>`).join('')}</div>` : ''}${faces ? '' : `<div style="display:flex">${cols.map((c) => `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end">${c.f ? S.fig(c.f, 48) : ''}<div class="w1-cap" data-dk-box style="width:${cw - 4}px;font-size:16px;line-height:19px">${esc(c.text)}</div></div>`).join('')}</div>`}</div></div>`;
      return head + rows.map((r, i) => K.card(`<div style="display:flex;align-items:center;gap:12px;width:${leftW}px">${r.f ? S.fig(r.f, fs, i) : ''}${S.flexSent(r.text)}</div>` + cols.map((c, j) => `<div style="width:${cw}px;display:flex;justify-content:center;${group && j === C / 2 ? 'border-left:2px dashed #CFC6B4;' : ''}">${faces ? S.fig(c.f, 48) : K.tick(28, 'data-ns-tick="1"')}</div>`).join(''), '100%', rh, '', 'display:flex;align-items:center;padding:0 14px;margin-bottom:6px;flex-shrink:0;')).join('');
    } };
}
/** a wide drawing of this batch: vb = [w, h] */
function big(name, vb, fn, px, w = W) { const hh = Math.floor(Math.min(px, w * vb[1] / vb[0])), ww = Math.floor(hh * vb[0] / vb[1]); return `<div style="display:flex;justify-content:center;width:${W}px"><div data-dk-box data-w1-big="${name}" style="line-height:0;border-radius:10px;overflow:hidden;width:${ww}px;height:${hh}px;flex-shrink:0"><svg xmlns="http://www.w3.org/2000/svg" width="${ww}" height="${hh}" viewBox="0 0 ${vb[0]} ${vb[1]}" style="display:block" data-lcs-prim="ns-art">${DA.daSvg(fn())}</svg></div></div>`; }

/** one question with a long row of options: every question of the part stacks its options */
function jevn(R, o) { const st = R.map((r) => r.o.reduce((x, t) => x + t.length * 8.8 + 52, 0) > W - 34 - (r.f ? 70 : 36)); return o.stack == null && new Set(st).size > 1 ? { ...o, stack: true } : o; }
/** how long the line must be for a word in a child's hand */
const LINJE = (ans) => (ans === 'elevens eget svar' ? 200 : Math.max(96, ans.length * 13 + 22));
/** a word box that is wider than the page takes two rows */
const toRaekker = (p, b) => { if (b.reduce((a, x) => a + x.length * 7.4 + 34, 72) <= W) return p; const f = p.body; return { ...p, min: p.min + 36, max: p.max + 36, body: (px) => { const s = f(px - 36), t = 'justify-content:center;gap:8px;height:34px;flex-shrink:0'; if (!s.includes(t)) throw new Error('da-world-2n: no word box'); return s.replace(t, 'flex-wrap:wrap;align-content:center;justify-content:center;gap:6px 8px;height:70px;flex-shrink:0'); } }; };
/** S.fill, but a long sentence takes two lines, so that the word it asks for fits on the writing line beside it */
function plass(fill, h, R, bank, o) {
  const cw = Math.floor((W - ((o.cols || 1) - 1) * 10) / (o.cols || 1)), room = (x) => cw - 32 - (x.f ? (o.figMax || 78) + 36 : 0) - LINJE(x.ans) - 10, long = (x) => x.text && Math.round(x.text.length * 9.2 + 6) > room(x);
  if (!R.some(long)) return fill(h, R, bank, o);
  const L = Math.max(...R.map((x) => (long(x) ? est(x.text, room(x), 17) : 1))), min = Math.max(o.min || 58, L * 21 + 14), p = fill(h, R, bank, { ...o, min, max: Math.max(o.max || 84, min) }), b = p.body;
  return { ...p, body: (px) => { let s = b(px); R.forEach((x) => { if (!long(x)) return; const t0 = Math.round(x.text.length * 9.2 + 6), t = room(x), at = s.indexOf(`style="width:${t0}px;font-size:17px">${esc(x.text)}</span>`); if (at < 0) throw new Error('da-world-2n: no sentence to break: ' + x.text); const j = s.indexOf('</svg>', at), svg = s.indexOf('<div data-dk-box data-dk-writerow', at); s = s.slice(0, at) + `style="width:${t}px;font-size:17px;line-height:21px;white-space:normal;text-wrap:balance">${esc(x.text)}</span>` + s.slice(s.indexOf('</span>', at) + 7, svg) + S.N.K.writeRow(cw - 32 - (x.f ? 0 : 0) - t - 10 - (x.f ? (o.figMax || 78) + 36 : 0), 44) + s.slice(s.indexOf('</div>', j) + 6); }); return s; } };
}
/* ---------------------------------------------------------------- the page */
/** the duty of the teacher, one wording for the whole Danish year (DA-COMMON.md); BT: the children's phone */
const LES = 'Læs opgaverne højt, og se på billederne sammen, før børnene går i gang.';
const PLIGT = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 1-1-2.';
const BT = 'BørneTelefonen er 116 111. Den er gratis og anonym og åben hele døgnet.';
const AVAIL = 656, HEADW = 640, GAP = { sort: 6, steps: 6, choose: 9, match: 8, order: 10, tf: 6, ask: 6, pick: 9, check: 9, fill: 7, letters: 7 };
const headH = (p) => (p.h ? est(p.h, HEADW, 18) * 23 + 7 : 0);
function compose(p, lv, out) {
  const P = out.parts.filter(Boolean), fixed = P.reduce((a, q) => a + headH(q), 0) + (P.length - 1) * 10, minSum = P.reduce((a, q) => a + q.min, 0);
  if (fixed + minSum > AVAIL + 6) throw new Error(`da-world-2n: ${p.id} level ${lv} is too full: ${Math.round(fixed + minSum)} of ${AVAIL} (${P.map((q) => q.kind + ' ' + Math.round(q.min + headH(q))).join(', ')})`);
  const px = P.map((q) => q.min); let left = AVAIL - fixed - minSum;
  /* native review 2026-12-22: a box is as high as its text; the room goes to the writing lines first (two more at most), then to the boxes */
  const wr = P.findIndex((q) => q.more), snug = P.map((q) => (q.kind === 'ask' ? Math.min(q.max, q.min + 6 * (q.words.length || 1)) : q.max)); let plus = 0;
  if (wr >= 0) { let L = left; P.forEach((q, i) => { if (q.w) L -= Math.min(snug[i] - px[i], Math.max(0, L)); }); plus = Math.min(2, Math.floor(L / 47)); if (plus > 0) { px[wr] += plus * 47; left -= plus * 47; P[wr] = { ...P[wr], body: P[wr].more(plus) }; } }
  for (let t = 0; t < 6 && left > 2; t++) { const open = P.map((q, i) => (q.w && px[i] < q.max ? q.w : 0)), sum = open.reduce((a, b) => a + b, 0); if (!sum) break; const give = left; P.forEach((q, i) => { if (!open[i]) return; const g = Math.min(q.max - px[i], give * open[i] / sum); px[i] += g; left -= g; }); }
  let k = 0; const nums = P.map((q) => (q.h && !q.plain ? ++k : 0));
  const html = P.map((q, i) => `<div data-w1-part="${q.kind}" style="flex:${q.w || 0} 0 auto;display:flex;flex-direction:column;gap:7px">${q.h ? `<div style="display:flex;align-items:center;gap:8px;width:${W}px">${k > 1 && nums[i] ? K.num(nums[i]) : ''}${K.head(q.h, '', 'font-size:18px;line-height:22px')}</div>` : ''}<div class="w1-body"${q.attrs ? ' ' + q.attrs : ''} style="flex:1 0 auto;min-height:${Math.floor(px[i])}px;gap:${GAP[q.kind] || 6}px">${q.body(Math.floor(px[i]))}</div></div>`).join('');
  const cle = P.map((q, i) => (q.key ? `${k > 1 && nums[i] ? nums[i] + '. ' : ''}${q.key}` : '')).filter(Boolean).concat(lines(out.key)).join('\n');
  const parts = [{ label: 'Sådan gør I', text: lines(out.how).concat(lv === 1 ? (p.ingenFoto ? LES.replace(', og se på billederne sammen', '') : LES) : []).join(' ') }, ...(out.read ? [{ label: 'Læs højt', text: lines(out.read).join('\n'), read: true, pre: true }] : []), ...(cle ? [{ label: 'Facit', text: cle, pre: true }] : []), ...(out.know ? [{ label: 'Godt at vide', text: out.know, small: true }] : []), ...(out.safe || p.pligt ? [{ label: 'Vigtigt', text: [out.safe, p.pligt && PLIGT].filter(Boolean).join(' '), small: true }] : [])];
  const t = N.K.teacherPage(p.title, parts);
  return { html: typo(html), meta: { mode: p.id, level: lv, da2n: true, left: Math.round(left), ord: P.flatMap((q) => q.words || []).concat(out.words || []) }, extraPages: [{ ...t, title: teacherTitle(p.title), bodyHtml: typo(t.bodyHtml || '') }] };
}
function buildBase(p, difficulty, ctx) {
  const lv = Number(difficulty) || 2; N.S.startPage(S.noOf(ctx));
  const r = p.lv(lv, at0(p.id, lv, ctx)), o = Array.isArray(r) ? { parts: r } : r, pick = (k) => (o[k] !== undefined ? o[k] : Array.isArray(p[k]) && k !== 'read' ? p[k][lv - 1] : p[k]);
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
/* ---------------------------------------------------------------- the second layer: a text with gaps, a table, pictures in a row, questions in order, and pages that always fit */
const blank = (key, w, i) => `<span data-c3-item="t${i + 1}" data-c3-key="${esc(key)}" data-da2n-gap="1" style="display:inline-block;width:${w}px;height:26px;border-bottom:2.4px solid #7C766A;margin:0 3px;vertical-align:bottom"></span>`;
/** a text with gaps: '… [woord] …'; every gap equally wide; plus: words too many in the box */
function trous(h, text, { bank = true, plus = [], order, size = 18, lh = 38 } = {}) {
  const L = [].concat(text), ans = [], GW = Math.max(86, ...[...L.join(' ').matchAll(/\[(.+?)\]/g)].map((m) => Math.round(m[1].length * 11 + 34))); let n = 0;
  const px = L.reduce((a, s) => a + Math.max(1, Math.ceil(s.replace(/\[(.+?)\]/g, () => 'x'.repeat(Math.ceil(GW / 9.4))).length * size * 0.54 / (W - 36))), 0) * lh + 18;
  const html = L.map((s) => `<div>${s.split(/(\[.+?\])/).map((t) => { const m = /^\[(.+?)\]$/.exec(t); if (!m) return esc(t); ans.push(m[1]); return blank(m[1], GW, n++); }).join('').replace(/(<span data-c3-item=(?:(?!<\/span>).)*<\/span>)([.,!?])/g, '<span style="white-space:nowrap">$1$2</span>')}</div>`).join('');
  const words = bank ? order([...new Set(ans.concat(plus))], ans) : [], rows = words.length ? Math.ceil(words.reduce((a, x) => a + x.length * 9.6 + 34, 80) / W) : 0, bH = rows * 38;
  return { kind: 'fill', h, min: px + bH, max: px + bH + 46, w: 1, key: ans.join(' · '), words: words.concat(ans), body: () => (rows ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 8px;min-height:${bH - 6}px">${K.label('Ordkasse:')}${words.map(K.tile).join('')}</div>` : '') + `<div class="w1-read" data-dk-box style="flex:1 0 auto;background:#FFFFFF;font-size:${size}px;line-height:${lh}px;padding:4px 16px"><div style="flex:1 1 0;min-width:0">${html}</div></div>` };
}
/** a table. cols: [[head, width]]; cells: 'text' · '' (empty, free) · ['=', answer] (to write) · ['f', fig, text?] · ['o', right, label] (a tick box) */
function table(h, cols, rows, { min = 40, max = 60, head = 36, key } = {}) {
  const sum = cols.reduce((a, c) => a + c[1], 0), ws = cols.map((c) => Math.floor(c[1] * (W - 2) / sum)), LN = '1.6px solid #CFC6B4', ans = [];
  const nm = (r) => (typeof r[0] === 'string' ? r[0] : r[0][2] || r.find((x) => typeof x === 'string' && x) || '');
  rows.forEach((r) => r.forEach((c, j) => { if (Array.isArray(c) && c[0] === '=') ans.push([nm(r), cols[j][0], c[1]]); if (Array.isArray(c) && c[0] === 'o' && c[1]) ans.push([nm(r), cols[j][0], cols[j][0]]); }));
  let n = 0; const mm = Math.max(min, ...rows.map((r) => Math.max(...r.map((c, j) => (typeof c === 'string' ? est(c, ws[j] - 16, 16) * 20 + 10 : c[0] === 'f' ? Math.max(c[2] ? est(c[2], ws[j] - 72, 16) * 20 + 8 : 0, 54) : 0)))));
  return { kind: 'table', h, min: head + rows.length * mm + 2, max: head + rows.length * Math.max(max, mm) + 2, w: rows.length, words: rows.map((r) => r.map((c) => (Array.isArray(c) ? c[2] || c[1] : c)).join('|')), key: key !== undefined ? key : [...new Set(ans.map((a) => a[0]))].map((r0) => (r0 ? r0 + ': ' : '') + ans.filter((a) => a[0] === r0).map((a) => a[2]).join(', ')).join(' · '),
    body: (px) => { n = 0; const rh = Math.floor((px - head - 2) / rows.length);
      return `<div data-da2n-table="1" data-dk-box style="width:${W - 2}px;border:${LN};border-radius:10px;overflow:hidden;background:#FFFFFF;flex:1 0 auto;display:flex;flex-direction:column">` + `<div style="display:flex;flex:0 0 ${head}px;background:#F3ECDD">${cols.map((c, j) => `<div class="w1-cap" data-dk-box style="width:${ws[j]}px;box-sizing:border-box;font-size:16px;line-height:17px;display:flex;align-items:center;justify-content:center;padding:0 5px;${j ? 'border-left:' + LN : ''}">${esc(c[0])}</div>`).join('')}</div>` +
        rows.map((r) => `<div style="display:flex;flex:1 0 ${rh}px;border-top:${LN};box-sizing:border-box">${r.map((c, j) => { const b = `width:${ws[j]}px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:2px 7px;${j ? 'justify-content:center;border-left:' + LN : ''}`; if (typeof c === 'string') return `<div style="${b}"><div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px;${j || cols.length > 4 ? 'text-align:center' : ''}">${esc(c)}</div></div>`; if (c[0] === '=') return `<div style="${b}" data-c3-item="c${++n}" data-c3-key="${esc(c[1])}"></div>`; if (c[0] === 'o') return `<div style="${b}">${S.N.S.tickOpt(cols[j][0], !!c[1])}</div>`; return `<div style="${b}">${S.fig(fig(c[1]), Math.min(rh - 8, 70), 0)}${c[2] ? `<div class="s1-sent" data-dk-box style="flex:1 1 0;min-width:0;font-size:16px;line-height:20px">${esc(c[2])}</div>` : ''}</div>`; }).join('')}</div>`).join('') + '</div>'; } };
}

/** key text: no full stop before a comma or a dot */
const ren = (k) => k && k.replace(/\.(?=, | · )/g, '').replace(/([?!]), /g, '$1 · ').replace(/([?!]): /g, '$1 ').replace(/\.$/, '');
/** which questions a copy asks: every set of m out of L once before a set comes again, so no two copies ask the same as long as there are five sets */
const velg = (L, m, key, no) => { const S0 = [], go = (from, a) => { if (a.length === m) { S0.push(a); return; } for (let j = from; j < L.length; j++) go(j + 1, a.concat(j)); }; go(0, []); const R = S.B.makeRng('da2n-velg-' + key).shuffle(S0), brukt = Array(L.length).fill(0), ut = []; while (ut.length < no) { if (!R.length) R.push(...ut.slice(0, S0.length)); let b = 0, bs = Infinity; R.forEach((a, k) => { const s = a.reduce((t, j) => t + brukt[j] * brukt[j] + brukt[j], 0); if (s < bs) { bs = s; b = k; } }); const a = R.splice(b, 1)[0]; a.forEach((j) => { brukt[j]++; }); ut.push(a); } return ut[no - 1].map((j) => L[j]); };
function at(id, lv, ctx, tight = new Set()) {
  const c = at0(id, lv, ctx), o = { ...c }; let i = 0;
  for (const k of ['tri', 'relie', 'vf', 'q', 'coche', 'ordre', 'etapes', 'mots', 'lettres', 'liste']) o[k] = (...a) => { const r = c[k](...a); return { ...r, key: ren(r.key) }; };
  // a sentence and its answer in the key: a dash between them
  for (const k of ['mots', 'lettres']) { const f0 = o[k]; o[k] = (h, rows, ...p) => { const r = f0(h, rows, ...p); let K = r.key; for (const x of rows) { const t = ty(k === 'mots' ? x[1] || '' : x[0]), a = String(k === 'mots' ? x[2] : x[1]); if (/[.»]$/.test(t)) for (const s of [t, t.slice(0, -1)]) K = K.split(s + ' ' + a).join(t.replace(/\.$/, '') + ' – ' + a); } return { ...r, key: K }; }; }
  const let0 = o.lettres; o.lettres = (h, rows, p = {}) => { if (rows.length > 1) return let0(h, rows, p); const [t, ans, short, f] = rows[0]; const r = S.letters(h, [{ text: t, ans, short, f: f ? fig(f) : null }], { ...p, cols: 1 }); return { ...r, key: ren(r.key) }; };
  const order = (all, ans) => { const b = S.B.makeRng(`da2n-${id}-${lv}-g${i++}-${c.no}`).shuffle(all.slice()); if (b.length > 1 && b.every((x, j) => x === ans[j])) b.push(b.shift()); return b; };
  o.trous = (h, t, p = {}) => trous(h, t, { ...p, order });
  /** pictures side by side with a word under each, nothing to fill in */
  o.rang = (h, L, { min = 100, max = 150, key = '', plain = true } = {}) => { const X = L.map(([f, t]) => ({ f: fig(f), t })), cw = Math.floor((W - (X.length - 1) * 10) / X.length), tl = Math.max(...X.map((x) => est(x.t || '', cw - 10))); return { ...c.art(h, (px) => `<div style="display:flex;gap:10px;width:${W}px">${X.map((x) => { const sc = x.f.sc || x.f.osc, fs = Math.floor(Math.min(px - tl * 21 - 8, (cw - 8) * (sc ? 0.75 : 1))); return `<div style="width:${cw}px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px">${S.fig(x.f, fs, 0)}${x.t ? S.cap(x.t, cw - 4) : ''}</div>`; }).join('')}</div>`, { min, max, key, words: L.map((x) => x[1] || x[0]) }), plain }; };
  o.regle = (t) => ({ ...c.regle(t), words: [t] });
  for (const k of ['ecris', 'lis', 'choix', 'dessine', 'liste']) { const f0 = o[k]; o[k] = (...a) => { const r = f0(...a); return { ...r, words: (r.words || []).concat(JSON.stringify(a.filter((x) => typeof x !== 'number'))) }; }; }
  // cards with and without a picture: the key names them all
  const tri0 = o.tri; o.tri = (...a) => { const r = tri0(...a), P = r.key.split(' · ').flatMap((x) => x.replace(/^.*?: /, '').split(', ')); return P.some((x) => /^[a-h]$/.test(x)) && P.some((x) => x.length > 1) ? { ...r, key: r.key.replace(/(: |, )([a-h])(?=, | · |$)/g, (z, q, l) => q + r.words['abcdefgh'.indexOf(l)]) } : r; };
  const coche0 = o.coche; o.coche = (...a) => { const r = coche0(...a); return r.key ? { ...r, key: r.key.replace(/, (?=[A-ZÆØÅ])/g, ' · ') } : r; };
  /** questions in this order: the first one first (questions to a text) */
  o.suite = (h, L, p = {}) => { const R = L.flatMap(([q, a, w]) => S.Q([{ q, a, w, f: null }], 1, c.ctx, c.key(), 0)); if (R.length > 1 && R.every((x) => x.r === R[0].r)) { const x = R[c.no % R.length], j = (x.r + 1) % x.o.length; [x.o[x.r], x.o[j]] = [x.o[j], x.o[x.r]]; x.r = j; } const r = S.ask(h, R, jevn(R, p)); return { ...r, key: ren(r.key) }; };
  o.numero = o.etapes; o.table = table; o.velg = (L, m) => velg(L, m, `${id}-${lv}-${i++}`, c.no); o.fig = fig; o.D = ME; o.DA = DA; o.NO1 = NO1; o.nl = (n) => nla(n);
  o.melange = (L) => (L.length < 7 ? c.melange(L) : S.B.makeRng(`da2n-${id}-${lv}-m${i++}-${c.no}`).shuffle(L.slice()));
  // a level that is too full gives something up, the same on every copy (tightOf): a question, a row, a line to write on
  const T = (k) => tight.has(k), q0 = o.q, vf0 = o.vf, relie0 = o.relie, tri1 = o.tri, ecris0 = o.ecris, les = (n, ks, lo) => ks.reduce((m, k) => (T(k) && m > lo(k) ? m - 1 : m), n);
  o.q = (h, L, n, p = {}) => { const m = Math.min(L.length, les(n, ['q4', 'q3', 'q2'], (k) => ({ q4: 3, q3: 2, q2: 1 }[k]))); return q0(h, velg(L, m, `${id}-${lv}-${i++}`, c.no), m, p); };
  o.vf = (h, a, b, n, p = {}) => vf0(h, a, b, les(n, ['v4', 'v3'], (k) => ({ v4: 3, v3: 2 }[k])), p);
  o.relie = (h, L, n, p = {}) => relie0(h, L, les(n, ['r5', 'r4'], (k) => ({ r5: 4, r4: 3 }[k])), p);
  o.tri = (h, C, L, n, p = {}) => tri1(h, C, L, p.sizes ? n : les(n, ['t6', 't5', 't4'], (k) => ({ t6: 5, t5: 4, t4: 3 }[k])), p);
  o.ecris = (h, n = 2, st = '') => ecris0(h, T('w3') && n > 2 ? 2 : n, st);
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
/** nothing foreign may be left on a Danish page */
function daVerifyInPage() {
  const R = document.querySelector('[data-dk^="c3-s1-noso-w1-da-"]'); if (!R) return ['no da-world-2n root'];
  const t = R.textContent, f = []; const m = t.match(/.{0,12}[äÄöÖÀÂÇÊÎÔÛçêîôûàâñßüÜ].{0,12}/); if (m) f.push('a foreign letter on the page: ' + m[0]);
  const w = t.match(/\b(och|inte|rätt|ikkje|hva|barna|vrai|faux|avec|the|and|kyllä|ei|joka|noe|mye|uke|barnehage|sykkel|fugler|snø|melk|egg)\b/i); if (w) f.push('a foreign word on the page: ' + w[0]);
  if (/['"—]/.test(t)) f.push('a straight quote or a long dash'); if (/undefined|NaN|\[object/.test(t)) f.push('a broken text');
  const box = R.getBoundingClientRect(); R.querySelectorAll('[data-da2n-ring] .c3-opt').forEach((e) => { if (e.scrollWidth > e.clientWidth + 1) f.push('a word to ring is wider than its box: ' + e.textContent); });
  const k = [...R.children].filter((x) => x.tagName !== 'STYLE').map((x) => x.getBoundingClientRect()); for (let i = 1; i < k.length; i++) if (k[i].top < k[i - 1].bottom - 1) f.push('two parts of the page overlap'); if (k.length && k[k.length - 1].bottom > box.bottom + 1) f.push('the page is too high');
  return f;
}
async function verify(page) { return [].concat(await S.verify(page), await page.evaluate(daVerifyInPage)); }
module.exports = { ...S, S, ty, typo, brk, fig, at, big, LES, PLIGT, BT, ME, DA, NO1, nla, PT, TIGHT, trous, table, two, keysOf, compose, buildPage, verify, daVerifyInPage, levelSetWords: S.levelSetWords };
