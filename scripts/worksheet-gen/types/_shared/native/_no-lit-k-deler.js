/**
 * _no-lit-k-deler.js: the parts a page of batch no-lit-k is made of, and side(), which stacks them and writes the page for the
 * adult. A part is { h } (a fixed height) or { n } (so many rows, which share the height that is left) and make(e), with
 * e = { ctx, rng, tag, avail, first, lv }; it gives { html, say, key, namen, ord }.
 */
'use strict';
const K = require('./_no-lit-k-kit.js');
const { SV, NA, D, W, T } = K;
const lazy = (x, e) => (typeof x === 'function' ? x(e) : x);
const isScene = (p) => /^s:/.test(p);
const pickOf = (list, ctx, step = 1, add = 0) => list[((SV.noOf(ctx) - 1) * step + add) % list.length];

/** circle the right picture in each row */
const velg = (o) => ({ n: o.n, make: (e) => {
  const bank = lazy(o.bank, e), wide = o.wide !== undefined ? o.wide : bank.some((x) => [x.r, ...x.x].some((z) => isScene(K.picOf(z)))), base = { picMax: o.n <= 3 ? 160 : 150, ...o, bank, wide, tag: e.tag, ctx: e.ctx, rng: e.rng, avail: e.avail, first: e.first };
  let c; if (o.free) c = K.choose({ ...base, free: true }); else { try { c = K.choose(base); } catch (err) { c = K.choose({ ...base, tag: e.tag + 'f', free: true }); } }
  return { html: c.html, say: c.say, key: c.key, namen: o.navn === false ? '' : c.namen, ord: c.got.map((g) => K.picWord(g.r)) };
} });
const itemOf = (x) => (typeof x === 'string' ? { say: x } : Array.isArray(x) ? { say: x[0], ...(x[1] ? { w: x[1][0], pic: x[1][1] } : {}), ...(x[2] ? { key: x[2] } : {}) } : x);
const colOf = (c) => ({ ...c, html: c.html || ((px) => K.pic(c.p, px)) });
/** one ring to colour under the right column; pools[c] belongs to column c */
/** two lists about the same things, item i of one beside item i of the other: no thing comes twice on a page, no row in both copies of a pair */
const tvillinger = (pools, n, ctx, tag) => {
  const { half } = SV.pairOf(ctx), N = pools[0].length, ix = SV.pairRng(ctx, tag + 'tv').shuffle(Array.from({ length: N }, (_, i) => i)), seat = SV.pairRng(ctx, tag + 'ts').shuffle(Array.from({ length: n }, (_, i) => i % 2)), a = ix.slice(0, n).map((i, j) => ({ c: seat[j], i }));
  if (!half) return a.map(({ c, i }) => ({ c, x: pools[c][i] }));
  const old = a.slice(0, Math.max(0, 2 * n - N)).map(({ c, i }) => ({ c: 1 - c, i })), need = [0, 1].map((c) => (c ? Math.floor(n / 2) : Math.ceil(n / 2)) - old.filter((q) => q.c === c).length), fresh = ix.slice(n, n + n - old.length).map((i) => { const c = need[0] > 0 ? 0 : 1; need[c]--; return { c, i }; });
  let b, t = 0; const r = SV.pairRng(ctx, tag + 'tb'); do { b = r.shuffle(old.concat(fresh)); } while (t++ < 30 && b.every((q, j) => q.c === a[j].c)); return b.map(({ c, i }) => ({ c, x: pools[c][i] }));
};
/** egne: every copy has pools of its own, nothing is shared with the other copy of the pair */
const egne = (pools, n, ctx, tag) => { const [mine] = SV.seats(n, pools.length, ctx, tag), left = pools.map((q, c) => makeRngOf(ctx, tag + c).shuffle(q.slice())); return mine.map((c) => ({ c, x: left[c].shift() })); };
const makeRngOf = (ctx, tag) => SV.makeRng(`nok|egne|${tag}|${SV.noOf(ctx)}`);
const tabell = (o) => ({ n: o.n, make: (e) => {
  const cols = lazy(o.cols, e).map(colOf), pools = lazy(o.pools, e).map((q) => q.map(itemOf)), c = K.tableOf({ headH: 122, colPx: 78, ...(o.tvilling ? { given: tvillinger(pools, o.n, e.ctx, e.tag) } : {}), ...(o.egne ? { given: egne(pools, o.n, e.ctx, e.tag) } : {}), ...o, cols, pools, tag: e.tag, ctx: e.ctx, avail: e.avail, first: e.first });
  return { html: c.html, say: c.say, key: c.key, namen: o.navn || '', ord: c.picked.map((q) => (q.x.w || q.x.say).slice(0, 40)) };
} });
/** three sentences: circle the number of the one that fits */
const hor = (o) => ({ n: o.n, make: (e) => { const c = K.heard({ k: 3, ...o, bank: lazy(o.bank, e), tag: e.tag, ctx: e.ctx, rng: e.rng, avail: e.avail, first: e.first }); return { html: c.html, say: c.say, key: c.key, namen: '', ord: c.got.map((g) => g.right.slice(0, 40)), klein: o.n > 3 }; } });
/** one series of pictures: write the numbers in the order heard */
const rekke = (o) => { const cols = o.cols, ph = o.ph; return { h: Math.ceil(o.ant / cols) * (ph + 66) + (Math.ceil(o.ant / cols) - 1) * 12, make: (e) => {
  const sets = lazy(o.sets, e), set = pickOf(sets, e.ctx), seq = set.s.map((x) => (Array.isArray(x) ? { id: x[0], w: x[0], html: (w, h) => (isScene(x[1]) ? NA.scene(x[1].slice(2), Math.min(w, Math.floor(h * 1.9)), h) : K.sqPic((px) => K.pic(x[1], px), w, h)) } : x));
  const c = K.order({ ctx: e.ctx, seq, cols, ph, step: o.step || 1, first: e.first });
  /* pictures without a name of their own ("bilde 1") get a key in the order of the cells: row by row, left to right */
  const nr = seq.map((x, j) => c.shown[j] + 1), linjer = Array.from({ length: Math.ceil(nr.length / cols) }, (x, i) => nr.slice(i * cols, (i + 1) * cols).join(', ')), RAD = linjer.length === 2 ? ['Øverst', 'Nederst'] : ['Øverst', 'I midten', 'Nederst'];
  const key = o.fasit === 'ruter' ? linjer.map((x, i) => `${RAD[i]}: ${x}.`).join(' ') : c.key;
  return { html: c.html, say: [], key, namen: '', voor: set.t ? [[set.l || 'Les eller fortell', set.t]] : [], ord: [set.id || set.s.map((x) => x[0] || x.id).join('+')], rad: 1 };
} }; };
const orders3 = (n) => SV.orders(n).filter((a) => a.some((x, i) => x !== i));
/** short rows: write 1, 2 (3) under the pictures in the order heard; x = pictures without a number */
const rekker = (o) => ({ n: o.n, make: (e) => {
  const bank = lazy(o.bank, e), got = SV.deal(bank, o.n, e.ctx, e.tag, (x, out) => (o.free ? true : !out.some((q) => q.s.concat(q.x || []).some(([, p]) => x.s.concat(x.x || []).some(([, r]) => r === p))))), sg = K.signs(o.n, e.ctx, e.tag, got.flatMap((g) => g.s.concat(g.x || []).map((z) => z[0]))), wide = got.some((g) => g.s.some((z) => isScene(z[1])));
  const k = got[0].s.length + (got[0].x || []).length, all = orders3(k), used = [], { half } = SV.pairOf(e.ctx);
  const L = got.map((g, i) => { let a, t = 0; do { a = e.rng.pick ? e.rng.pick(all) : e.rng.shuffle(all.slice())[0]; } while (t++ < 30 && used.includes(a.join())); used.push(a.join()); const list = g.s.concat(g.x || []); return { need: g.s.length, lead: K.leadSign(sg[i]), opts: a.map((ix) => ({ w: list[ix][0], right: ix < g.s.length, order: ix < g.s.length ? ix + 1 : 0, html: wide ? (w, h) => (isScene(list[ix][1]) ? NA.scene(list[ix][1].slice(2), w, h) : K.pic(list[ix][1], Math.min(w, h))) : (px) => (o.free ? K.again : K.pic)(list[ix][1], px) })) }; });
  void half;
  return { html: K.rows(L, { k, leadW: 72, avail: e.avail, first: e.first, wide: false, picMax: 110, under: () => K.box }), say: got.map((g, i) => K.signSay(sg[i], g.say)), key: got.map((g) => g.s.map((z, i) => `${i + 1}: ${z[0]}`).join(', ')), namen: o.navn === false ? '' : L.map((r, i) => `Ved ${K.SIGNW[sg[i]]}: ${r.opts.map((q) => q.w).join(', ')}.`).join(' '), ord: got.map((g) => g.s.map((z) => z[0]).join('+')) };
} });
/** the second copy of a pair never colours the same numbers in the same rows as the first */
const unlike = (take, ctx) => { const a = take(ctx), v = SV.noOf(ctx); if (v % 2) return a; const b = take({ ...ctx, seedVariant: v - 1, variant: v - 1 }); for (let i = 0; i < a.length && a.every((x, j) => x.ant === b[j].ant); i++) a.push(a.shift()); return a; };
const rute = (form) => () => (form === 'rund' ? K.dot : `<span data-dk-box style="display:block;width:38px;height:38px;border:2.4px solid ${T.ink};border-radius:6px;background:#FFFFFF"></span>`);
/** colour as many boxes as heard */
const fyll = (o) => ({ n: o.n, make: (e) => {
  const bank = lazy(o.bank, e), hasPic = bank.every((x) => x.pic), take = (ctx) => SV.deal(bank, o.n, ctx, e.tag, (x, out) => out.filter((q) => q.ant === x.ant).length < (o.like || Math.ceil(o.n / 2)) && !out.some((q) => q.pic && q.pic === x.pic)), got = unlike(take, e.ctx), sg = hasPic ? [] : K.signs(o.n, e.ctx, e.tag);
  const L = got.map((g, i) => ({ need: g.ant, lead: hasPic ? K.leadOf(g.pic) : K.leadSign(sg[i]), opts: Array.from({ length: o.max }, (_, j) => ({ w: String(j + 1), right: j < g.ant, html: rute(o.form) })) }));
  return { html: SV.rows(L, { k: o.max, leadW: hasPic ? 122 : 78, avail: e.avail, first: e.first }), say: got.map((g, i) => (hasPic ? `Rad ${i + 1 + e.first}: ${g.say}` : K.signSay(sg[i], g.say))), key: got.map((g) => (/[.!?]$/.test(g.w || '') ? `${g.w} ${K.tel(g.ant)[0].toUpperCase() + K.tel(g.ant).slice(1)} ord.` : `${g.w ? g.w + ': ' : ''}${K.tel(g.ant)}`)), namen: hasPic && o.navn !== false ? got.map((g) => g.w).join(', ') + '.' : '', ord: got.map((g) => g.w || g.say.slice(0, 40)) };
} });
/** several right pictures in one field */
const flere = (o) => { const rows = Math.ceil(o.ant / o.cols); return { h: rows * o.ph + (rows - 1) * 12, make: (e) => { const s = pickOf(lazy(o.sets, e), e.ctx), c = K.multi({ rng: e.rng, good: D.ps(s.good), bad: D.ps(s.bad), cols: o.cols, ph: o.ph, first: e.first }); return { html: c.html, say: [s.say], key: D.ps(s.good).map((x) => x[0]).join(', ') + '.', namen: c.namen, ord: [s.say.slice(0, 40)], rad: 1 }; } }; };
/** rows with columns where every answer is the child's own */
const mening = (o) => ({ n: o.n, make: (e) => {
  const list = lazy(o.bank, e).map(itemOf), got = SV.deal(list, o.n, e.ctx, e.tag), hasPic = got.every((x) => x.pic), sg = hasPic ? [] : K.signs(o.n, e.ctx, e.tag, o.cols.map((c) => c.w || ''));
  return { html: SV.table(o.cols.map(colOf), got.map((g, i) => ({ right: [], w: g.w || '', lead: hasPic ? K.leadOf(g.pic) : K.leadSign(sg[i]) })), { leadW: hasPic ? o.leadW || 122 : 78, avail: e.avail, headH: 122, colPx: 78, first: e.first }), say: got.map((g, i) => (hasPic ? `Rad ${i + 1 + e.first}: ${g.say}` : K.signSay(sg[i], g.say))), key: [], namen: '', ord: got.map((g) => (g.w || g.say).slice(0, 40)) };
} });
const fast = (h, html, more = {}) => ({ h, make: (e) => ({ say: [], key: [], namen: '', ord: [], ...more, html: lazy(html, e) }) });
const tegn = (merk, h) => fast(h, (e) => K.draw(lazy(merk, e), h));
const tegnrad = (merker, h) => fast(h, (e) => K.drawRow(lazy(merker, e), h));
const linjer = (n, h = 42) => fast(n * h, () => K.lines(n, h));
const felt = (...merker) => fast(merker.length * 48, () => merker.map((m) => K.field(m)).join(''));
/** a strip of pictures to look at; list may be a list of strips, one a copy */
const stripe = (lister, h = 108) => fast(h, (e) => { const s = typeof lister === 'function' ? lister(e) : pickOf(lister, e.ctx); return K.strip(D.ps(s).map((x) => x[1]), h); });
/** a wide field with a scene or free html in the middle */
const felt1 = (h, html, more) => fast(h, (e) => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;justify-content:center">${lazy(html, e)}</div>`, more);
const scener = (ids, h) => fast(h, (e) => { const l = lazy(ids, e), w = Math.floor((W - (l.length - 1) * 12) / l.length); return `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;gap:12px">${l.map((id) => NA.scene(id, w, h)).join('')}</div>`; });

const GAP = 12, H0 = 690;
/** one level of a page: [html, meta, texts] of its parts */
function side(p, lv, rng, ctx) {
  const L = p.l[lv - 1], e0 = { ctx, rng, lv, rad: 0 }, deler = lazy(L.d, e0), fixed = deler.reduce((s, d) => s + (d.h || 0), 0) + (deler.length - 1) * GAP, rows = deler.reduce((s, d) => s + (d.h ? 0 : d.n), 0);
  let first = 0; const out = deler.map((d, i) => { const e = { ...e0, first, tag: `${p.id}|${lv}|${i}`, avail: d.h ? d.h : Math.floor((H0 - fixed) * (d.n / rows)) }, r = d.make(e); first += d.h ? r.rad || 0 : d.n; return r; });
  const keys = out.map((r) => r.key).filter((k) => k && k.length), svar = lazy(L.svar, e0);
  let key = keys.length === 1 ? keys[0] : keys.length && keys.every(Array.isArray) ? keys.flat() : keys.map((k) => (Array.isArray(k) ? k.map((s, i) => `Rad ${i + 1}: ${s}`).join('\n') : k)).join('\n');
  if (svar) key = !key || !key.length ? svar : Array.isArray(key) ? key.concat() : key + '\n' + svar;
  const zo = [lazy(L.zo, e0), Array.isArray(key) && svar ? svar : ''].filter(Boolean).join(' ');
  return K.doc(L.t || p.title, out.map((r) => r.html).join(''), { ord: out.flatMap((r) => r.ord) }, {
    doel: p.maal, zo, namen: L.navn === false ? '' : out.map((r) => r.namen).filter(Boolean).join(' '), voor: (lazy(L.les, e0) || []).concat(out.flatMap((r) => r.voor || [])),
    lees: out.flatMap((r) => r.say).filter(Boolean), leesL: L.lesL || (out.flatMap((r) => r.say).length === 1 ? 'Les høyt' : undefined), klein: out.some((r) => r.klein) || out.flatMap((r) => r.say).length > 5, key, weten: lazy(L.vite, e0) || p.vite, daarna: lazy(L.etter, e0),
  });
}
module.exports = { velg, tabell, hor, rekke, rekker, fyll, flere, mening, fast, tegn, tegnrad, linjer, felt, stripe, felt1, scener, side, pickOf, lazy };
