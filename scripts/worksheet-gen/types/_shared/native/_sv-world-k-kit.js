/**
 * _sv-world-k-kit.js: the kit of batch sv-world-k (NO, teknik, SO, idrott in förskoleklass, 2026-12-21). It stands on the kit
 * of batch sv-lit-k (rows, the picture table, drawing boxes, the page "Till läraren") and adds: library pictures of the
 * Swedish picture set, scene cards (put in order, right or not right, choose one), pages to listen to, maps.
 * Closed parts carry data-vk-row / data-vk-need / data-vk-right (data-vk-order for numbers), so the gate
 * (qa/verify-sv-world-k.js) reads the answers off the page; a part with no right answer has none of them.
 */
'use strict';
const BASE = require('./_sv-lit-k-kit.js');
const A = require('./_sv-world-k-art.js');
const DK = require('../dk-kinder.js');
const { T, W, esc, cell, num, label, small, word, svgBox, rowsZone, box, dot, places, optCell, draw, drawRow, page } = BASE;

/* ---------------------------------------------------------------- pictures */
const uri = (p) => { const i = p.indexOf('/'), th = p.slice(0, i), n = p.slice(i + 1); return th === 'sachunterricht' ? require('../../../lib/colour-art.js').pageArtUri(th, n) : BASE.ART.src(p); };
/** p: "su/<noun>" (the Swedish picture set), "theme/noun", "obj:<thing>" (a drawing), "sc:<scene>" (a scene card) */
const full = (p) => p.replace(/^su\//, 'sachunterricht/');
const img = (p, px, again, style = '') => `<img class="ws-icon" src="${uri(full(p))}" alt="" data-vk-pic="${esc(full(p))}" style="width:${Math.floor(px)}px;height:${Math.floor(px)}px;display:block;object-fit:contain;flex-shrink:0;${style}"${again ? ' data-svk-again="1"' : ''}>`;
// (sv-fr-defects-3, 2026-12-23) two drawings of no-world-k: a millipede that is no caterpillar, a reflector without rays (it gives no light of its own)
A.OBJ.tusenfoting5 = () => require('./_no-world-k-art-5.js').OBJ.tusenbein();
A.OBJ.reflexlugn = () => require('./_no-world-k-art-5.js').OBJ.refleks();
const pic = (p, px, again, a) => (/^obj:/.test(p) ? A.obj(p.slice(4), Math.floor(px), a) : /^sc:/.test(p) ? A.scene(p.slice(3), Math.floor(px * 1.33), Math.floor(px), a || 0) : /^sign:/.test(p) ? `<div style="line-height:0">${BASE.ART.sign(p.slice(5), Math.floor(px))}</div>` : img(p, px, again));

/* ---------------------------------------------------------------- options, rows, tables on top of the base kit */
/** an option of a row: a thing of the bank { w, pic } */
const opt = (x, more = {}) => ({ w: x.w, html: (px) => pic(x.pic, px, more.again), ...more });
const lead = (p, attrs = 'data-vk-look="1"') => (lpx, rowH, leadW) => cell(pic(p, /^sc:/.test(p) && leadW ? Math.min(lpx, (leadW - 16) / 1.33) : lpx, true), 'flex:1 1 0;padding:4px', attrs);
const leadHtml = (fn, attrs = '') => (lpx, rowH, leadW) => cell(fn(leadW - 12, rowH - 12, lpx), 'flex:1 1 0;padding:4px', attrs);
const rows = BASE.rows, table = BASE.table, withRight = BASE.withRight;
const headWord = (s, px = 17) => `<span class="vk-label" data-dk-box style="font-size:${px}px;line-height:${px + 3}px">${esc(s)}</span>`;
/** head of a table column: a drawing with its word under it (the word is read aloud) */
const col = (id, p, w, size) => ({ id, html: (px) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${pic(p, px, true)}${headWord(w, size)}</div>` });
/** n rows for the table: { x: {w, pic}, right } */
const sortRows = (list) => list.map((r) => ({ right: r.right, w: r.x.w, lead: lead(r.x.pic) }));
/** right columns for a table: every column at least once, as even as can be, no staircase */
const colPlan = (n, k, rng) => places(n, k, rng);

/* ---------------------------------------------------------------- scene cards */
const gridDims = (n, cols, avail, gap, under) => { const r = Math.ceil(n / cols), cw = Math.floor((W - (cols - 1) * gap) / cols), ch = Math.floor((avail - (r - 1) * gap) / r); return { r, cw, ch, sw: cw - 14, sh: ch - under - 18 }; };
const gridBox = (inner, cols, gap, attrs = '') => `<div${attrs ? ' ' + attrs : ''} style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:${gap}px;width:${W}px">${inner}</div>`;
/** scenes with a number box each; order = the right number (none: the child's own order, no key) */
function orderCards(list, { cols, avail, open = false, row = 0 }) {
  const gap = 12, d = gridDims(list.length, cols, avail, gap, 48), sh = Math.min(d.sh, Math.round(d.sw * 0.8));
  const cards = list.map((c, j) => (open ? cell(c.html(d.sw, sh) + box, 'flex-direction:column;gap:6px;padding:7px') : optCell(c.html(d.sw, sh) + box, j, { w: c.w, order: c.order }, 'flex-direction:column;gap:6px;padding:7px'))).join('');
  return gridBox(cards, cols, gap, open ? 'data-vk-open="1"' : `data-vk-row="${row}" data-vk-need="0"`);
}
/** the two signs under a scene: thumb up / thumb down (or two drawings of the page); the child circles one */
const THUMBS = [['ja', (px) => BASE.thumb(true, px)], ['nej', (px) => BASE.thumb(false, px)]];
function judgeCards(list, { cols, avail, signs = THUMBS, first = 0, signPx = 44, wide = false, low = 0.7 }) {
  const gap = 12, d = gridDims(list.length, cols, avail, gap, signPx + 14), sh = Math.min(d.sh, Math.round(d.sw * 0.8));
  // a low card: the whole scene on the left, the answers under each other on the right (no head or foot is cut off)
  if (d.sh < d.sw * low) {
    const aw = wide ? 104 : 62, H = Math.min(d.sh + signPx + 14, Math.round((d.sw - aw - 10) * 0.75)), Wd = Math.min(d.sw - aw - 10, Math.round(H / 0.75));
    return gridBox(list.map((c, i) => `<div class="vk-cell vk-white" data-dk-box data-vk-row="${i + first}" data-vk-need="1" data-vk-w="${esc(c.w)}" style="gap:8px;padding:6px;justify-content:space-between;height:${H + 14}px">${c.html(Wd, H)}<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:${aw}px;flex-shrink:0"><span class="vk-num" data-dk-box style="width:30px;height:30px;font-size:17px;line-height:17px">${i + 1 + first}</span>${signs.map(([w, fn], j) => cell(fn(signPx - 8), `width:${aw}px;height:${signPx + 4}px;padding:2px;flex-shrink:0`, `data-vk-opt="${j}" data-vk-w="${esc(w)}"${c.right === j ? ' data-vk-right="1"' : ''}`)).join('')}</div></div>`).join(''), cols, gap, 'data-vk-zone="cards"');
  }
  const cards = list.map((c, i) => `<div class="vk-cell vk-white" data-dk-box data-vk-row="${i + first}" data-vk-need="1" data-vk-w="${esc(c.w)}" style="flex-direction:column;gap:6px;padding:7px;justify-content:space-between">${c.html(Math.min(d.sw, Math.round(sh / 0.72)), sh)}<div style="display:flex;align-items:center;gap:${wide ? 8 : 14}px;width:100%;justify-content:center"><span class="vk-num" data-dk-box style="width:30px;height:30px;font-size:17px;line-height:17px">${i + 1 + first}</span>${signs.map(([w, fn], j) => cell(fn(signPx - 8), `flex:0 1 ${wide ? 112 : 66}px;height:${signPx + 4}px;padding:2px`, `data-vk-opt="${j}" data-vk-w="${esc(w)}"${c.right === j ? ' data-vk-right="1"' : ''}`)).join('')}</div></div>`).join('');
  return gridBox(cards, cols, gap, 'data-vk-zone="cards"');
}
const sc = (id, v, o) => (w, h) => A.scene(id, w, h, v, o);
/** a picture of the set in a card of any size */
const pc = (p) => (w, h) => pic(p, Math.min(w, h), true);

/** a grid of pictures of which the child circles every one that fits (one row for the key); open = no right answer */
function circleAll(list, { cols, avail, need, open = false, row = 0, picMax = 104, words = false }) {
  const gap = 10, r = Math.ceil(list.length / cols), cw = Math.floor((W - (cols - 1) * gap) / cols), ch = Math.floor((avail - (r - 1) * gap) / r), px = Math.min(picMax, cw - 14, ch - 12 - (words ? 20 : 0));
  const inner = (x) => (x.html ? x.html(Math.min(cw - 12, Math.round(px * 1.33)), px) : pic(x.pic, px)) + (words ? headWord(x.w, 15) : '');
  const cells = list.map((x, j) => (open ? cell(inner(x), `height:${px + 12 + (words ? 20 : 0)}px;padding:4px;flex-direction:column;gap:2px`) : optCell(inner(x), j, x, `height:${px + 12 + (words ? 20 : 0)}px;padding:4px;flex-direction:column;gap:2px`))).join('');
  return gridBox(cells, cols, gap, open ? 'data-vk-open="1"' : `data-vk-row="${row}" data-vk-need="${need}"`);
}
/** pictures to number while listening: order = when it is told */
const listenCards = (list, o) => orderCards(list, o);
/** a spoken sentence per row, thumb up or thumb down (or two other signs); who speaks is drawn at the left */
function sayRows(list, { avail, signs = THUMBS, first = 0, leadW = 120, who }) {
  return rowsOf(list.map((s, i) => ({ lead: (lpx, h) => who(i, lpx, h), opts: signs.map(([w, fn], j) => ({ w, right: s.right === j, html: (px) => fn(Math.min(px, 60)) })) })), { k: signs.length, avail, leadW, first, picMax: 70 });
}
const rowsOf = (list, o) => BASE.rows(list, o);
/** numbers 1, 2, 3 to circle, a drawing at the left */
const numOpts = (k, right) => BASE.numOpts(k, right);
/** a child's face and shoulders, or one of the children of a scene */
const portrait = (v, px, o = {}) => svgBox(A.svg(px, px, '-24 -70 48 48', A.kid(v, 0, { y: 0, s: 1, ...o })));
const whoCell = (v, o) => (i, lpx) => cell(portrait(v + i, Math.min(lpx, 96), o), 'flex:1 1 0;padding:4px');

/** a small heading between two parts of the page (few and big words) */
const head = (s) => `<div data-dk-box style="width:${W}px"><span class="vk-label" style="font-size:19px;line-height:23px">${esc(s)}</span></div>`;
/** open rings to colour (what the child finds out): n rings */
const rings = (n, px = 30) => Array.from({ length: n }, () => `<span class="vk-dot" data-dk-box style="width:${px}px;height:${px}px"></span>`).join('');
const strip = (n, w = 42) => `<span data-dk-box style="display:flex;gap:0;padding-right:2.4px" data-swk-strip="${n}">${Array.from({ length: n }, () => `<span style="box-sizing:border-box;display:block;width:${w}px;height:${w}px;border:2.4px solid ${T.ink};margin-right:-2.4px;background:#FFFFFF"></span>`).join('')}</span>`;
const writeLine = (lab, w) => `<div data-dk-box style="display:flex;align-items:flex-end;gap:10px;width:${w}px;height:52px"><span class="vk-label" style="font-size:19px;line-height:23px">${esc(lab)}</span><span style="flex:1 1 auto;border-bottom:2.4px solid ${T.inkSoft};height:46px"></span></div>`;
const colBox = (inner, gap = 12) => `<div style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px;flex:1 1 auto;min-height:0">${inner}</div>`;

/* ---------------------------------------------------------------- two copies of a level share no row
 * Copies 1 and 2 (3 and 4, …) are planned together from one seed: the rows of the second are other rows, and in the same
 * place of the page its answer is another one. */
const { makeRng } = require('../../../lib/rng.js');
/** the number of the copy WITHIN its level: a wave numbers the copies of a type through all three levels (variant) and hands the level's own number on as seedVariant */
const noOf = (ctx) => Math.max(1, BASE.noOf(ctx) || 1);
const sideOf = (ctx) => { const v = noOf(ctx); return { p: Math.floor((v - 1) / 2), s: (v - 1) % 2 }; };
const pairRng = (ctx, salt) => makeRng('swk|' + salt + '|' + sideOf(ctx).p);
/** the choice of this pair of copies out of a list: nothing comes back before the list is used up */
const turn = (ctx, salt, list) => { const { p } = sideOf(ctx), n = list.length; return pairRng({ seedVariant: Math.floor(p / n) * 2 + 1 }, salt + '|turn').shuffle(list.slice())[p % n]; };
const three = (a) => a.some((x, i) => i > 1 && x === a[i - 1] && x === a[i - 2]);
/** n rows out of k = pools.length kinds (the kind is the answer); loose: the kinds need not be even. Returns [{ x, right }] */
function deal(ctx, salt, pools, n, { loose = false, test = () => true } = {}) {
  const k = pools.length, R = pairRng(ctx, salt), plan = () => (loose ? Array.from({ length: n }, () => Math.floor(R.next() * k)) : places(n, k, R));
  const good = (a) => (n < 3 || !three(a)) && Array.from({ length: k }, (_, c) => a.includes(c)).every((z) => z || n < k);
  for (let t = 0; t < 6000; t++) {
    const a = plan(), b = plan(); if (!good(a) || !good(b) || (k > 1 && a.some((c, i) => c === b[i]))) continue;
    const cnt = (q, c) => q.filter((y) => y === c).length; if (pools.some((p, c) => cnt(a, c) + cnt(b, c) > p.length)) continue;
    const sh = pools.map((p) => R.shuffle(p.slice())), at = pools.map(() => 0), fill = (q) => q.map((c) => ({ x: sh[c][at[c]++], right: c })), A1 = fill(a), B1 = fill(b);
    if (!test(A1.map((z) => z.x)) || !test(B1.map((z) => z.x))) continue;
    return sideOf(ctx).s ? B1 : A1;
  }
  throw new Error('sv-world-k: no plan for ' + salt);
}
/** n of one pool for this copy, other ones for its partner */
const pick = (ctx, salt, pool, n, test) => { if (pool.length < 2 * n) throw new Error('sv-world-k: ' + salt + ' needs ' + 2 * n + ' in the bank, has ' + pool.length); const R = pairRng(ctx, salt); for (let t = 0; t < 4000; t++) { const s = R.shuffle(pool.slice()), a = s.slice(0, n), b = s.slice(n, 2 * n); if (!test || (test(a) && test(b))) return sideOf(ctx).s ? b : a; } throw new Error('sv-world-k: no choice for ' + salt); };
/** where the answer sits in n rows of k: never at the same place as in the other copy */
const spots = (ctx, salt, n, k) => deal(ctx, salt + '|at', Array.from({ length: k }, () => Array(2 * n).fill(0)), n, { loose: n < k }).map((z) => z.right);

/* ---------------------------------------------------------------- spoken sentences: every row has a sign with a name */
const SIGNS = [['bollen', 'toys/ball'], ['draken', 'spring/kite'], ['hinken', 'toys/bucket'], ['kronan', 'accessories/crown'], ['tärningen', 'toys/dice'], ['trumman', 'music/drum']];
const signOf = (ctx, i) => SIGNS[(i + (sideOf(ctx).s ? 3 : 0)) % SIGNS.length];
const signLead = (ctx, i) => (lpx) => cell(img(signOf(ctx, i)[1], Math.min(lpx, 62), true), 'flex:1 1 0;padding:3px');
/** rows after a set of order cards: they are numbered 1, 2, 3 for the child, and keep numbers of their own for the check */
const later = (html) => html.replace(/data-vk-row="(\d+)"/g, (m, d) => `data-vk-row="${Number(d) + 20}"`);
const signSay = (ctx, i, t) => 'Raden med ' + signOf(ctx, i)[0] + ': ' + t;
/** n of the sentences { t, ok }: thumbs. Returns { html(avail, first), las, ok, key } */
function talk(ctx, salt, pool, n) {
  const S = deal(ctx, salt, [pool.filter((x) => x.ok), pool.filter((x) => !x.ok)], n, { loose: true }).map((z) => z.x);
  return { S, html: (avail, first = 0) => rows(S.map((s, i) => ({ lead: signLead(ctx, i), opts: THUMBS.map(([w, fn], j) => ({ w, right: (s.ok ? 0 : 1) === j, html: (px) => fn(Math.min(px, 60)) })) })), { k: 2, avail, leadW: 120, first, picMax: 70 }), las: S.map((s, i) => signSay(ctx, i, '”' + s.t + '”')), key: S.map((s) => (s.ok ? 'tummen upp' : 'tummen ner')) };
}
/** questions { q, right, wrong[2] } with numbered spoken answers (k of them) */
function ask(ctx, salt, pool, n, k) {
  const Q = pick(ctx, salt, pool, n), pos = spots(ctx, salt, n, k), R = pairRng(ctx, salt + sideOf(ctx).s);
  const las = Q.map((c, i) => { const a = R.shuffle(c.wrong.slice()).slice(0, k - 1); a.splice(pos[i], 0, c.right); const body = c.q + ' ' + a.map((s, j) => BASE.NUMW[j] + ': ”' + s + '”').join(' '); return c.pic ? body : signSay(ctx, i, body); });
  return { Q, pos, las, html: (avail, first = 0, leadW = 120) => rows(Q.map((c, i) => ({ lead: c.pic ? lead(c.pic) : signLead(ctx, i), opts: numOpts(k, pos[i]) })), { k, avail, leadW, first }), key: pos.map((p) => 'siffran ' + (p + 1)) };
}
/** pages with scenes to judge: 1 four scenes · 2 four scenes and two spoken sentences · 3 two scenes, three sentences, a drawing */
function judgePage(ctx, salt, lv, cards, says, { drawLab, signs, wide = false, v = 0 } = {}) {
  const n = lv === 3 ? 2 : 4, L = deal(ctx, salt + lv, [cards.filter((x) => x.ok), cards.filter((x) => !x.ok)], n, { loose: true }).map((z) => z.x);
  const html1 = judgeCards(L.map((x, i) => ({ w: x.w, right: x.ok ? 0 : 1, html: x.p ? pc(x.p) : sc(x.sc, v + i) })), { cols: 2, avail: lv === 1 ? 690 : lv === 2 ? 480 : 272, ...(signs ? { signs } : {}), wide });
  const T2 = lv === 1 ? null : talk(ctx, salt + 'say' + lv, says, lv === 2 ? 2 : 3);
  return { L, S: T2 ? T2.S : [], html: html1 + (T2 ? T2.html(lv === 2 ? 190 : 232, n) : '') + (lv === 3 ? draw(drawLab, 150) : ''), las: L.map((x) => x.say).concat(T2 ? T2.las : []), key: L.map((x) => (signs ? signs[x.ok ? 0 : 1][0] : x.ok ? 'tummen upp' : 'tummen ner')).concat(T2 ? T2.key : []), meta: L.map((x) => x.w).concat(T2 ? T2.S.map((s) => s.t) : []) };
}

const buildMode = (mode, fn, lv, ctx) => {
  const level = Number(lv) || 2, out = fn(level, ctx.rng, ctx), b = BASE.buildMode(mode, () => out, level, ctx);
  return b;
};
/* ---------------------------------------------------------------- the render check */
function swkVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-"]'); if (!R) return ['no root'];
  const rect = (e) => e.getBoundingClientRect(), box = rect(R);
  R.querySelectorAll('[data-swk-scene] > svg, [data-swk-family] > svg').forEach((s) => { const b = rect(s); if (b.width < 110 || b.height < 74) f.push(`a scene ${Math.round(b.width)} x ${Math.round(b.height)}`); });
  R.querySelectorAll('[data-swk-obj] svg').forEach((s) => { const b = rect(s); if (b.width < 40) f.push(`a drawing ${Math.round(b.width)} px wide`); });
  R.querySelectorAll('[data-vk-need="0"]').forEach((r) => { const o = [...r.querySelectorAll('[data-vk-order]')].map((e) => Number(e.dataset.vkOrder)).sort((a, b) => a - b); if (!o.length || o.some((x, i) => x !== i + 1)) f.push('the numbers do not run 1, 2, 3: ' + o.join(',')); if (r.querySelectorAll('[data-vk-numbox]').length < o.length) f.push('a number box is missing'); });
  R.querySelectorAll('[data-vk-opt], .vk-cell').forEach((e) => { const b = rect(e); if (b.right > box.right + 1 || b.left < box.left - 1) f.push('a box leaves the page side'); [...e.children].forEach((c) => { const q = rect(c); if (q.width && (q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5)) f.push(`a drawing leaves its box (${Math.round(q.width)} x ${Math.round(q.height)} in ${Math.round(b.width)} x ${Math.round(b.height)})`); }); });
  return f;
}
const verify = async (p) => [].concat(await BASE.verify(p), await p.evaluate(swkVerifyInPage));

module.exports = { ...BASE, BASE, noOf, sideOf, pairRng, turn, deal, pick, spots, SIGNS, signOf, signLead, signSay, later, talk, ask, judgePage, A, DK, uri, img, pic, opt, lead, leadHtml, rows, table, withRight, col, headWord, sortRows, colPlan, orderCards, judgeCards, THUMBS, sc, pc, circleAll, listenCards, sayRows, numOpts, portrait, whoCell, head, rings, strip, writeLine, colBox, gridBox, buildMode, verify };
