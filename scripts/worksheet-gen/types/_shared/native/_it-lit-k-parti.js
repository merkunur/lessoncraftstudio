/**
 * _it-lit-k-parti.js: the parts a page of batch it-lit-k is made of, and pagina(), which stacks them and writes the page for the
 * adult. A part is { h } (a fixed height) or { n } (so many rows, which share the height that is left) and make(e), with
 * e = { ctx, rng, tag, avail, first, lv }; it gives { html, say, key, namen, ord }.
 */
'use strict';
const K = require('./_it-lit-k-kit.js');
const { SV, NA, D, W, T } = K;
const lazy = (x, e) => (typeof x === 'function' ? x(e) : x);
const isScene = (p) => /^s:/.test(p);
const pickOf = (list, ctx, step = 1, add = 0) => list[((SV.noOf(ctx) - 1) * step + add) % list.length];

/** circle the right picture in each row */
const scegli = (o) => ({ n: o.n, make: (e) => {
  const bank = lazy(o.bank, e), wide = o.wide !== undefined ? o.wide : bank.some((x) => [x.r, ...x.x].some((z) => isScene(K.picOf(z)))), base = { picMax: o.n <= 3 ? 160 : 150, ...o, bank, wide, tag: e.tag, ctx: e.ctx, rng: e.rng, avail: e.avail, first: e.first };
  let c; if (o.free) c = K.choose({ ...base, free: true }); else { try { c = K.choose(base); } catch (err) { c = K.choose({ ...base, tag: e.tag + 'f', free: true }); } }
  return { html: c.html, say: c.say, key: c.key, namen: o.nomi === false ? '' : c.namen, ord: c.got.map((g) => K.picWord(g.r)) };
} });
const itemOf = (x) => (typeof x === 'string' ? { say: x } : Array.isArray(x) ? { say: x[0], ...(x[1] ? { w: x[1][0], pic: x[1][1] } : {}), ...(x[2] ? { key: x[2] } : {}) } : x);
const colOf = (c) => ({ ...c, html: c.html || ((px) => K.pic(c.p, px)) });
/** one ring to colour under the right column; pools[c] belongs to column c */
/** two lists about the same things, item i of one beside item i of the other: no thing comes twice on a page, no row in more than two copies */
const gemelli = (pools, n, ctx, tag) => {
  const { g, c } = K.V5.grp(ctx), seat = K.V5.seats5(n, 2, g, tag), alle = pools.flatMap((q, k) => q.map((x, i) => ({ c: k, i }))), p = K.V5.keep(`tv|${tag}|${g}|${n}|${pools.map((q) => q.length)}`, () => { let best = null; for (let t = 0; t < 40 && !best; t++) { const used = {}, out = []; for (const s of seat) { const r = SV.makeRng(`fi5|tv|${tag}|${g}|${t}|${out.length}`), a = []; for (const k of s) { const l = r.shuffle(alle.filter((x) => x.c === k && !a.some((y) => y.i === x.i))).sort((x, y) => (used[k + '|' + x.i] || 0) - (used[k + '|' + y.i] || 0)); if (!l.length) break; a.push(l[0]); used[k + '|' + l[0].i] = (used[k + '|' + l[0].i] || 0) + 1; } out.push(a); } if (out.every((a) => a.length === n) && (Math.max(...Object.values(used)) < 3 || t === 39)) best = out; } return best; });
  return p[c].map(({ c: k, i }) => ({ c: k, x: pools[k][i] }));
};
/** proprie: every copy has pools of its own, nothing is shared with the other copies; the seats of the five copies differ */
const proprie = (pools, n, ctx, tag) => { const { g, c } = K.V5.grp(ctx), mine = (K.V5.seats5(n, pools.length, g, tag, Math.min(n - 1, ...pools.map((q) => q.length))) || [])[c] || SV.seats(n, pools.length, ctx, tag)[0], left = pools.map((q, k) => makeRngOf(ctx, tag + k).shuffle(q.slice())); return mine.map((k) => ({ c: k, x: left[k].shift() })); };
const makeRngOf = (ctx, tag) => SV.makeRng(`it|proprie|${tag}|${SV.noOf(ctx)}`);
const tabella = (o) => ({ n: o.n, make: (e) => {
  const cols = lazy(o.cols, e).map(colOf), pools = lazy(o.pools, e).map((q) => q.map(itemOf)), c = K.tableOf({ headH: 122, colPx: 78, ...(o.coppia ? { given: gemelli(pools, o.n, e.ctx, e.tag) } : {}), ...(o.proprie ? { given: proprie(pools, o.n, e.ctx, e.tag) } : {}), ...o, cols, pools, tag: e.tag, ctx: e.ctx, avail: e.avail, first: e.first });
  return { html: c.html, say: c.say, key: c.key, namen: o.nomi || '', ord: c.picked.map((q) => (q.x.w || q.x.say).slice(0, 40)) };
} });
/** three sentences: circle the number of the one that fits */
const ascolta = (o) => ({ n: o.n, make: (e) => { const c = K.heard({ k: 3, ...o, bank: lazy(o.bank, e), tag: e.tag, ctx: e.ctx, rng: e.rng, avail: e.avail, first: e.first }); return { html: c.html, say: c.say, key: c.key, namen: '', ord: c.got.map((g) => g.right.slice(0, 40)), klein: o.n > 3 }; } });
/** one series of pictures: write the numbers in the order heard */
const sequenza = (o) => { const cols = o.cols, ph = o.ph; return { h: Math.ceil(o.quanti / cols) * (ph + 66) + (Math.ceil(o.quanti / cols) - 1) * 12, make: (e) => {
  const serie = lazy(o.serie, e), set = pickOf(serie, e.ctx), seq = set.s.map((x) => (Array.isArray(x) ? { id: x[0], w: x[0], html: (w, h) => (isScene(x[1]) ? NA.scene(x[1].slice(2), Math.min(w, Math.floor(h * 1.9)), h) : K.sqPic((px) => K.pic(x[1], px), w, h)) } : x));
  const c = K.order({ tag: e.tag, ctx: e.ctx, seq, cols, ph, step: o.step || 1, first: e.first });
  /* pictures without a name of their own ("bilde 1") get a key in the order of the cells: row by row, left to right */
  const nr = seq.map((x, j) => c.shown[j] + 1), lineette = Array.from({ length: Math.ceil(nr.length / cols) }, (x, i) => nr.slice(i * cols, (i + 1) * cols).join(', ')), RAD = lineette.length === 2 ? ['Riga in alto', 'Riga in basso'] : ['Riga in alto', 'Riga in mezzo', 'Riga in basso'];
  const key = o.chiave === 'ruter' ? lineette.map((x, i) => `${RAD[i]}: ${x}.`).join(' ') : c.key;
  return { html: c.html, say: [], key, namen: '', voor: set.t ? [[set.l || 'Da leggere o da raccontare', set.t]] : [], ord: [set.id || set.s.map((x) => x[0] || x.id).join('+')], rad: 1 };
} }; };
const orders3 = (n) => SV.orders(n).filter((a) => a.some((x, i) => x !== i));
/** short rows: write 1, 2 (3) under the pictures in the order heard; x = pictures without a number */
const righe = (o) => ({ n: o.n, make: (e) => {
  const bank = lazy(o.bank, e), got = K.deal(bank, o.n, e.ctx, e.tag, (x, out) => (o.free ? true : !out.some((q) => q.s.concat(q.x || []).some(([, p]) => x.s.concat(x.x || []).some(([, r]) => r === p))))), sg = K.signs(o.n, e.ctx, e.tag, got.flatMap((g) => g.s.concat(g.x || []).map((z) => z[0]))), wide = got.some((g) => g.s.some((z) => isScene(z[1])));
  const k = got[0].s.length + (got[0].x || []).length, all = orders3(k), used = [], { half } = SV.pairOf(e.ctx);
  const L = got.map((g, i) => { let a, t = 0; do { a = e.rng.pick ? e.rng.pick(all) : e.rng.shuffle(all.slice())[0]; } while (t++ < 30 && used.includes(a.join())); used.push(a.join()); const list = g.s.concat(g.x || []); return { need: g.s.length, lead: K.leadSign(sg[i]), opts: a.map((ix) => ({ w: list[ix][0], right: ix < g.s.length, order: ix < g.s.length ? ix + 1 : 0, html: wide ? (w, h) => (isScene(list[ix][1]) ? NA.scene(list[ix][1].slice(2), w, h) : K.pic(list[ix][1], Math.min(w, h))) : (px) => (o.free ? K.again : K.pic)(list[ix][1], px) })) }; });
  void half;
  return { html: K.rows(L, { k, leadW: 72, avail: e.avail, first: e.first, wide: false, picMax: 110, under: () => K.box }), say: got.map((g, i) => K.signSay(sg[i], g.say)), key: got.map((g) => g.s.map((z, i) => `${i + 1}: ${z[0]}`).join(', ')), namen: o.nomi === false ? '' : L.map((r, i) => `${K.SIGNW[sg[i]]}: ${r.opts.map((q) => q.w).join(', ')}.`).join(' '), ord: got.map((g) => g.s.map((z) => z[0]).join('+')) };
} });
/** over the five copies no row has the same number to colour more than three times, and never the same row of numbers twice in a row */
const unlike = (take, ctx) => {
  const { g, c } = K.V5.grp(ctx), done = [];
  for (let k = 0; k <= c; k++) {
    const v = g * 5 + k + 1, a = take({ ...ctx, seedVariant: v, variant: v }), rng = SV.makeRng(`fi5|riempi|${v}|${a.map((x) => x.say).join()}`); let best = null;
    for (let t = 0; t < 60; t++) { const b = t ? rng.shuffle(a.slice()) : a.slice(), same = b.map((x, i) => done.filter((d) => d[i].quanti === x.quanti).length), s = Math.max(...same) * 10 + (k ? b.filter((x, i) => done[k - 1][i].quanti === x.quanti).length : 0) + 25 * done.filter((d) => d.every((y, i) => y.quanti === b[i].quanti)).length + (new Set(b.map((x) => x.quanti)).size > 1 && b.every((x, i) => !i || x.quanti >= b[i - 1].quanti) ? 5 : 0); if (!best || s < best.s) best = { s, b }; }
    done.push(best.b);
  }
  return done[c];
};
const rute = (form) => () => (form === 'rund' ? K.dot : `<span data-dk-box style="display:block;width:38px;height:38px;border:2.4px solid ${T.ink};border-radius:6px;background:#FFFFFF"></span>`);
/** colour as many boxes as heard */
const riempi = (o) => ({ n: o.n, make: (e) => {
  const bank = lazy(o.bank, e), hasPic = bank.every((x) => x.pic), take = (ctx) => K.deal(bank, o.n, ctx, e.tag, (x, out) => out.filter((q) => q.quanti === x.quanti).length < (typeof o.uguali === 'object' ? o.uguali[x.quanti] : o.uguali || Math.ceil(o.n / 2)) && !out.some((q) => q.pic && q.pic === x.pic)), got = unlike(take, e.ctx), sg = hasPic ? [] : K.signs(o.n, e.ctx, e.tag);
  const L = got.map((g, i) => ({ need: g.quanti, lead: hasPic ? K.leadOf(g.pic) : K.leadSign(sg[i]), opts: Array.from({ length: o.max }, (_, j) => ({ w: String(j + 1), right: j < g.quanti, html: rute(o.form) })) }));
  return { html: SV.rows(L, { k: o.max, leadW: hasPic ? 122 : 78, avail: e.avail, first: e.first }), say: got.map((g, i) => (hasPic ? `Riga ${i + 1 + e.first}: ${g.say}` : K.signSay(sg[i], g.say))), key: got.map((g) => (/[.!?]$/.test(g.w || '') ? `${g.w} ${K.tel(g.quanti)[0].toUpperCase() + K.tel(g.quanti).slice(1)} parole.` : `${g.w ? g.w + ': ' : ''}${K.tel(g.quanti)}`)), namen: hasPic && o.nomi !== false ? got.map((g) => g.w).join(', ') + '.' : '', ord: got.map((g) => g.w || g.say.slice(0, 40)) };
} });
/** several right pictures in one field */
const tanti = (o) => { const rows = Math.ceil(o.quanti / o.cols); return { h: rows * o.ph + (rows - 1) * 12, make: (e) => { const s = pickOf(lazy(o.serie, e), e.ctx), c = K.multi({ rng: e.rng, good: D.ps(s.good), bad: D.ps(s.bad), cols: o.cols, ph: o.ph, first: e.first }); return { html: c.html, say: [s.say], key: D.ps(s.good).map((x) => x[0]).join(', ') + '.', namen: c.namen, ord: [s.say.slice(0, 40)], rad: 1 }; } }; };
/** rows with columns where every answer is the child's own */
const opinione = (o) => ({ n: o.n, make: (e) => {
  const list = lazy(o.bank, e).map(itemOf), got = K.deal(list, o.n, e.ctx, e.tag), hasPic = got.every((x) => x.pic), sg = hasPic ? [] : K.signs(o.n, e.ctx, e.tag, o.cols.map((c) => c.w || ''));
  return { html: SV.table(o.cols.map(colOf), got.map((g, i) => ({ right: [], w: g.w || '', lead: hasPic ? K.leadOf(g.pic) : K.leadSign(sg[i]) })), { leadW: hasPic ? o.leadW || 122 : 78, avail: e.avail, headH: 122, colPx: 78, first: e.first }), say: got.map((g, i) => (hasPic ? `Riga ${i + 1 + e.first}: ${g.say}` : K.signSay(sg[i], g.say))), key: [], namen: '', ord: got.map((g) => (g.w || g.say).slice(0, 40)) };
} });
const fisso = (h, html, more = {}) => ({ h, make: (e) => ({ say: [], key: [], namen: '', ord: [], ...more, html: lazy(html, e) }) });
const disegna = (etichetta, h) => fisso(h, (e) => K.draw(lazy(etichetta, e), h));
const disegni = (etichette, h) => fisso(h, (e) => K.drawRow(lazy(etichette, e), h));
const lineette = (n, h = 42) => fisso(n * h, () => K.lines(n, h));
const campi = (...etichette) => fisso(etichette.length * 48, () => etichette.map((m) => K.field(m)).join(''));
/** a strip of pictures to look at; list may be a list of strips, one a copy */
const striscia = (liste, h = 108) => fisso(h, (e) => { const s = typeof liste === 'function' ? liste(e) : pickOf(liste, e.ctx); return K.strip(D.ps(s).map((x) => x[1]), h); });
/** a wide field with a scene or free html in the middle */
const campo1 = (h, html, more) => fisso(h, (e) => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;justify-content:center">${lazy(html, e)}</div>`, more);
const scene = (ids, h) => fisso(h, (e) => { const l = lazy(ids, e), w = Math.floor((W - (l.length - 1) * 12) / l.length); return `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0;gap:12px">${l.map((id) => NA.scene(id, w, h)).join('')}</div>`; });

const GAP = 12, H0 = 690;
/** one level of a page: [html, meta, texts] of its parts */
function pagina(p, lv, rng, ctx) {
  const L = p.l[lv - 1], e0 = { ctx, rng, lv, rad: 0 }, parti = lazy(L.d, e0), fixed = parti.reduce((s, d) => s + (d.h || 0), 0) + (parti.length - 1) * GAP, rows = parti.reduce((s, d) => s + (d.h ? 0 : d.n), 0);
  let first = 0; const out = parti.map((d, i) => { const e = { ...e0, first, tag: `${p.id}|${lv}|${i}`, avail: d.h ? d.h : Math.floor((H0 - fixed) * (d.n / rows)) }, r = d.make(e); first += d.h ? r.rad || 0 : d.n; return r; });
  const keys = out.map((r) => r.key).filter((k) => k && k.length), risposta = lazy(L.risposta, e0);
  let key = keys.length === 1 ? keys[0] : keys.length && keys.every(Array.isArray) ? keys.flat() : keys.map((k) => (Array.isArray(k) ? k.map((s, i) => `Riga ${i + 1}: ${s}`).join('\n') : k)).join('\n');
  if (risposta) key = !key || !key.length ? risposta : Array.isArray(key) ? key.concat() : key + '\n' + risposta;
  const zo = [lazy(L.zo, e0), Array.isArray(key) && risposta ? risposta : ''].filter(Boolean).join(' ');
  return K.doc(L.t || p.title, out.map((r) => r.html).join(''), { ord: out.flatMap((r) => r.ord) }, {
    doel: p.scopo, zo, namen: L.nomi === false ? '' : out.map((r) => r.namen).filter(Boolean).join(' '), voor: (lazy(L.testi, e0) || []).concat(out.flatMap((r) => r.voor || [])),
    lees: out.flatMap((r) => r.say).filter(Boolean), leesL: L.testiL || (out.flatMap((r) => r.say).length === 1 ? 'Da leggere ad alta voce' : undefined), klein: out.some((r) => r.klein) || out.flatMap((r) => r.say).length > 5, key, weten: lazy(L.sapere, e0) || p.sapere, daarna: lazy(L.dopo, e0),
  });
}
module.exports = { scegli, tabella, ascolta, sequenza, righe, riempi, tanti, opinione, fisso, disegna, disegni, lineette, campi, striscia, campo1, scene, pagina, pickOf, lazy };
