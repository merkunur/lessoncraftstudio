/**
 * _fr-lit-k-kit.js: the kit of the French grande section pages (batch fr-lit-k, Daily Teaching System, 2026-12-22). Layout,
 * dealing of copies and the render check come from _sv-lit-k-kit.js; everything a teacher reads is French and stands here.
 * The child does not read: the adult says what stands on the page « Pour l'enseignant ». Every row carries a picture or a
 * small sign, so a child finds « la ligne de l'étoile ».
 * Four builders make most pages: choose() (circle the right picture), table() (colour the ring under the right column),
 * order() (number the pictures) and heard() (circle the number of the sentence that fits).
 */
'use strict';
const SV = require('./_sv-lit-k-kit.js');
const FA = require('./_fr-lit-k-art.js');
const DK = require('../dk-kinder.js');
const SR = require('../../../primitives/school-ruling.js');
const CW = require('../../../templates/components-b6/cursive-writing.js');
const { T, W, esc, cell, num, word, svgBox, rowsZone, box, spots, deal, sorted, pairOf, queue, optCell, withRight, makeRng } = SV;
const NB = '\u00a0';
/** French signs: ’ for ', a hard space before : ; ? ! » and after « */
const ty = (s) => String(s).replace(/'/g, '’').replace(/ ([?!:;»…])/g, NB + '$1').replace(/« /g, '«' + NB).replace(/(\d) (ans|mots|sons)/g, '$1' + NB + '$2');
const label = (s, a) => SV.label(ty(s), a), small = (s, st) => SV.small(ty(s), st);
/** a title breaks after its colon, question mark or comma, never after a small word */
const bind = (s) => s.replace(/(^| )(\S{1,3}) (?=\S)/g, (m, a, b) => a + b + NB).replace(/(\u00a0\S{1,3}) (?=\S)/g, '$1' + NB);
function brk(t0) { const t = ty(t0), m = t.match(/^(.*?(?:\u00a0[:?!])) (.+)$/); if (!m) return bind(t); const hold = (s) => (s.length <= 28 ? s.replace(/ /g, NB) : bind(s)); return hold(m[1]) + ' ' + hold(m[2]); }

/* ---------------------------------------------------------------- the teacher's page */
const BUT = 'Ce que la page apprend', NOMS = 'Dites d’abord le nom des images', FAIRE = 'Comment faire', LIRE = 'À lire à voix haute, ligne par ligne', CLE = 'Corrigé', LANGUE = 'Dans une autre langue';
function teacher(title, parts) {
  const body = parts.filter((x) => x && x.text).map((x) => `<div data-svk-part="1"><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-vk-adultlabel="1">${esc(ty(x.label))}</div>` +
    `<div data-vk-adult="1"${x.aloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.aloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 20 : 23}px;color:${x.aloud ? T.ink : '#5E574D'};white-space:pre-line">${esc(ty(x.text))}</div></div>`).join('');
  return { title: 'Pour l’enseignant' + NB + ': ' + (title.length <= 26 ? ty(title).replace(/ /g, NB) : brk(title)), bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px;padding-top:6px">${body}</div>` };
}
const page = (title, html, meta, parts) => ({ html, meta, extraPages: [teacher(title, parts)] });
const list = (a) => a.map((s, i) => `${i + 1}. ${s}`).join('\n');

/* ---------------------------------------------------------------- signs of the rows */
const SIGNW = { stjarna: 'de l’étoile', moln: 'du nuage', hjarta: 'du cœur', boll: 'du ballon', lov: 'de la feuille', mane: 'de la lune' };
const signSay = (id, s) => `Ligne ${SIGNW[id]} : ${s}`;
const signs = (n, ctx, key) => SV.signsFor(n, ctx, key);

/* ---------------------------------------------------------------- pictures: a library picture, or a drawing "d:<kind>-<id>" */
const DRAWN = { voix: FA.voix, jour: FA.jour, txt: FA.txt, tool: FA.tool, wr: FA.written, step: FA.step, actor: FA.actor, head: FA.HEAD, chose: FA.chose, trou: (id, px) => FA.trou(id.split('.')[0], id.split('.')[1], px), princesse: (id, px) => FA.princesse(px), lit: (id, px) => FA.lit(px), ...Object.fromEntries(['mamie', 'papi', 'maman', 'rouge', 'herbe'].map((k) => [k, (id, px) => FA.gens(k, px)])), gens: (id, px) => FA.gens('maman', px), hutte: (id, px) => FA.svg(px, px, '0 0 100 100', FA.hut(id, 14, 88, 0.8)) };
const pic = (p, px, attrs = '') => { const m = /^d:(\w+)-(.*)$/.exec(p); return m ? `<div data-svk-drawn="${esc(p)}" style="line-height:0;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${DRAWN[m[1]](m[2], px)}</div>` : SV.pic(p, px, attrs); };
/** [word, picture] -> an option; a scene "s:<id>" fills its cell */
const isScene = (p) => /^s:/.test(p);
const opt = (o, free) => { const [w, p] = Array.isArray(o) ? o : [o.w, o.pic]; if (free === true && !/^d:/.test(p) && !isScene(p)) return { w, html: (px) => SV.img(p, px, 'data-svk-again="1"') }; return isScene(p) ? { w, scene: p.slice(2), html: (a, h) => FA.scene(p.slice(2), a, h) } : { w, html: (px) => pic(p, px) }; };
const leadOf = (p) => (isScene(p) ? (lpx, rowH, leadW) => cell(FA.scene(p.slice(2), leadW - 8, rowH - 8), 'flex:1 1 0;padding:2px', 'data-vk-look="1"') : (lpx) => cell(pic(p, lpx), 'flex:1 1 0;padding:4px', 'data-vk-look="1"'));
const picOf = (x) => (Array.isArray(x) ? x[1] : x.pic);

/* ---------------------------------------------------------------- choose(): one right picture in each row */
/** k wrong things for every row so that no picture comes twice on the page; null when there is no way */
function wrongs(items, k, rng, free = false, i = 0, used = new Set(items.flatMap((p) => [p.lead, picOf(p.r)].filter(Boolean)))) {
  if (i === items.length) return [];
  const pool = rng.shuffle(items[i].x.filter((q) => free || !used.has(picOf(q)))), sets = [];
  const go = (at, got) => { if (sets.length > 40) return; if (got.length === k) { sets.push(got); return; } for (let j = at; j < pool.length; j++) go(j + 1, got.concat([pool[j]])); };
  go(0, []);
  for (const set of sets) { const rest = wrongs(items, k, rng, free, i + 1, new Set([...used, ...set.map(picOf)])); if (rest) return [set].concat(rest); }
  return null;
}
/**
 * bank items: { say, r: [word, picture], x: [wrong ones], lead?: picture, key? }. The two copies of a pair share no row.
 * free: drawings may come back on another row (never in the same one).
 */
function choose({ tag, ctx, rng, bank, n, k, avail = 690, leadW = 0, picMax = 118, free = false, wide = false, under = null, first = 0, asked = null, together = () => true, seat = null }) {
  const pos = seat || spots(n, k, ctx, tag), mine = (it) => [it.lead, picOf(it.r)].filter(Boolean), same = { shuffle: (a) => a };
  const fits = (x, out) => together(x, out) && (free || !out.some((o) => mine(o).some((p) => mine(x).includes(p))));
  const got = asked || deal(bank, n, ctx, tag, fits, (half) => !!wrongs(half, k - 1, same, free));
  const wr = wrongs(got, k - 1, rng, free), hasLead = got.every((x) => x.lead), sg = hasLead ? [] : signs(n, ctx, tag);
  if (!wr) throw new Error('fr-lit-k: no wrong pictures for ' + tag);
  const L = got.map((it, i) => ({ it, lead: hasLead ? leadOf(it.lead) : SV.leadSign(sg[i]), opts: withRight(opt(it.r, free), rng.shuffle(wr[i].map((x) => opt(x, free))), pos[i]) }));
  return { L, got, sg, html: SV.rows(L, { k, leadW: leadW || (hasLead ? 122 : 72), avail, picMax, wide, under, first }), say: got.map((it, i) => (hasLead ? it.say : signSay(sg[i], it.say))), key: got.map((it) => it.key || (Array.isArray(it.r) ? it.r[0] : it.r.w)),
    names: { label: NOMS, text: L.map((r, i) => `${hasLead ? 'Ligne ' + (i + 1 + first) : 'Ligne ' + SIGNW[sg[i]]} : ${r.opts.map((o) => o.w).join(', ')}.`).join(' '), small: true } };
}

/* ---------------------------------------------------------------- tableOf(): one ring to colour in each row */
/** cols: [{ id, w, html(px) }]; pools[c]: what belongs under column c: { say, w?, pic?, key? } */
/** a pool of lists: two lines of one list say the same, so they never stand on one page (the pair takes from the two ends) */
const apart = (l, ctx, key) => { if (!Array.isArray(l[0])) return SV.pairRng(ctx, key).shuffle(l.slice()); const r = SV.pairRng(ctx, key), g = r.shuffle(l.map((a) => r.shuffle(a.slice()))); return g[0].flatMap((_, i) => g.map((a) => a[i])); };
/** sorted() without its own shuffle: the pools are already in the order in which the first copy, then the second takes them */
const inOrder = (pools, n, ctx, key) => { const { half } = pairOf(ctx), [mine, a] = SV.seats(n, pools.length, ctx, key), left = pools.map((s, c) => { const k = a.filter((x) => x === c).length; return half ? s.slice(k) : s.slice(0, k); }); return mine.map((c) => ({ c, x: left[c].shift() })); };
function tableOf({ tag, ctx, cols, pools, n, avail = 690, leadW = 0, headH = 122, colPx = 74, opt: o, first = 0, given = null, keep = false }) {
  const picked = given || (keep ? inOrder(pools, n, ctx, tag) : sorted(pools, n, ctx, tag, o)), hasPic = picked.every((q) => q.x.pic), sg = hasPic ? [] : signs(n, ctx, tag);
  const L = picked.map(({ c, x }, i) => ({ right: c, w: x.w || String(i + 1), lead: hasPic ? leadOf(x.pic) : SV.leadSign(sg[i]) }));
  return { picked, sg, html: SV.table(cols, L, { leadW: leadW || (hasPic ? 120 : 78), avail, headH, colPx, first }), say: picked.map(({ x }, i) => (hasPic ? x.say : signSay(sg[i], x.say))), key: picked.map(({ c, x }) => x.key || `${x.w ? x.w + ' : ' : ''}${cols[c].w || cols[c].id}`) };
}

/* ---------------------------------------------------------------- order(): number the pictures */
/** seq: [{ id, w, html(w, h) }] in the right order; shown in an order that puts nothing at its own place */
function order({ ctx, seq, cols, ph, step = 1, first = 0, last = '', w = W, needBox = true }) {
  const der = SV.deranged(seq.length), shown = SV.nth(der, ctx, step, first), cw = Math.floor((w - (cols - 1) * 12) / cols);
  const cells = shown.map((ix, j) => optCell(seq[ix].html(cw - 14, ph) + (needBox ? box : ''), j, { w: seq[ix].id, right: true, order: ix + 1 }, 'flex-direction:column;gap:6px;padding:5px'));
  return { shown, html: `<div class="vk-row" data-vk-row="${first}" data-vk-need="${seq.length}" style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${ph + 66}px;gap:12px;width:${w}px;flex-shrink:0">${cells.join('')}${last}</div>`, key: seq.map((x, i) => `${i + 1} : ${x.w}`).join('\n') };
}
const sqPic = (html, w, h) => `<div style="display:flex;align-items:center;justify-content:center;width:${w}px;height:${h}px">${html(Math.min(w, h))}</div>`;

/* ---------------------------------------------------------------- heard(): three sentences, circle the number of the one that fits */
/** bank items: { say, right, wrong: [..], lead?, key? } */
function heard({ tag, ctx, rng, bank, n, k = 3, avail = 690, leadW = 0, first = 0 }) {
  const pos = spots(n, k, ctx, tag), got = deal(bank, n, ctx, tag, (x, out) => !out.some((o) => o.lead && o.lead === x.lead)), hasLead = got.every((x) => x.lead), sg = hasLead ? [] : signs(n, ctx, tag);
  const three = got.map((q, i) => { const a = rng.shuffle(q.wrong.slice()).slice(0, k - 1); a.splice(pos[i], 0, q.right); return a; });
  const L = got.map((q, i) => ({ lead: hasLead ? leadOf(q.lead) : SV.leadSign(sg[i]), opts: SV.numOpts(k, pos[i]) }));
  const txt = (i) => `${got[i].say}\n    ${three[i].map((s, j) => `${j + 1} : ${s}`).join('   ')}`;
  return { got, sg, html: SV.rows(L, { k, leadW: leadW || (hasLead ? 130 : 78), avail, first }), say: got.map((q, i) => (hasLead ? txt(i) : signSay(sg[i], txt(i)))), key: got.map((q, i) => `numéro ${pos[i] + 1}, ${q.right}`) };
}

/* ---------------------------------------------------------------- drawing, counters, cursive */
const draw = (lab, minH, w, extra) => SV.draw(lab && ty(lab), minH, w, extra), drawRow = (labs, minH) => SV.drawRow(labs.map(ty), minH);
const counter = (attrs = '', d = 36) => `<span class="vk-dot" data-dk-box data-flk-counter="1"${attrs ? ' ' + attrs : ''} style="width:${d}px;height:${d}px"></span>`;
const UNIT = 'fr-trad';
const cur = (s, size = 26, color = T.ink) => `<span data-dk-box data-flk-cur="1" style="display:block;font-family:'LCS Cursive ${UNIT}';font-weight:400;font-size:${size}px;line-height:${Math.round(size * 2.35)}px;white-space:nowrap;color:${color}">${esc(s)}</span>`;
const fontFace = () => CW.cwFontFace(UNIT);
/**
 * A row to write cursive on: the writing line, the line of the small letters above it (the band between them is the height of
 * an « e ») and free room for loops and legs. items: [{ text, x, role }] (role model = ink, trace = grey). X = height of the band.
 */
const ruleGeom = (X) => SR.rulingGeometry({ unit: UNIT, kind: 'doble', X });
const ruled = (row, X, w, items = [], marks = '') => { const g = ruleGeom(X); return CW.cwRow({ kind: 'doble', unit: UNIT, geom: g, w, marginX: 6, row, inner: items.map((i) => CW.cwText({ unit: UNIT, text: i.text, fs: g.fs, yB: g.yB, left: i.x, role: i.role || 'model' })).join('') + marks }); };
/** a line for the adult to write on */
const aline = (w = W, h = 38) => SV.line(w, h);
const strip = (inner, extra = '') => `<div style="display:flex;align-items:center;gap:10px;width:${W}px;flex-shrink:0;${extra}">${inner}</div>`;
const root = (mode, fn, lv, ctx) => SV.buildMode('fr-' + mode, fn, lv, ctx);

/* ---------------------------------------------------------------- render check: the Swedish one and three French ones */
function flkVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-fr-"]');
  if (!R) return ['no fr-lit-k root'];
  const rect = (e) => e.getBoundingClientRect(), txt = document.body.innerText;
  if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(txt)) f.push('a straight apostrophe: ' + txt.match(/.{0,12}[a-zà-ÿ]'[a-zà-ÿ].{0,12}/i)[0]);
  if (/[^\u00a0\u202f\d\s?!.…:(][?!;]|[^\u00a0\u202f\d:/s]:(?!\/)/.test(txt.replace(/\s/g, (c) => (c === '\u00a0' || c === '\u202f' ? c : ' ')))) f.push('no hard space before a sign: ' + (txt.match(/.{0,18}[^\u00a0\u202f\d\s?!.…:(][?!;]/) || txt.match(/.{0,18}[^\u00a0\u202f\d:/s]:(?!\/)/) || [''])[0]);
  R.querySelectorAll('[data-flk-cur]').forEach((e) => { const p = rect(e.parentElement), b = rect(e); if (b.right > p.right + 2 || b.left < p.left - 2) f.push('a cursive word leaves its box: ' + e.textContent); });
  R.querySelectorAll('[data-svk-drawn], [data-svk-panel]').forEach((e) => { if (e.closest('[data-svk-panel]') !== e && e.closest('[data-svk-panel]')) return; const c = e.closest('.vk-cell'); if (!c) return; const a = rect(e), b = rect(c); if (a.right > b.right + 1 || a.left < b.left - 1 || a.bottom > b.bottom + 1 || a.top < b.top - 1) f.push('a drawing leaves its cell'); });
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE').map(rect); if (kids.length) { const h = Math.max(...kids.map((r) => r.bottom)) - Math.min(...kids.map((r) => r.top)); if (h < 600) f.push(`the page is only ${Math.round(h)} px high`); }
  return f;
}
const verify = async (p) => [].concat(await SV.verify(p), await p.evaluate(flkVerifyInPage));

/** de + a name: d’Awa, de Malo */
const dAp = (name) => (/^[aeiouyàâäéèêëîïôöûüœ]/i.test(name) ? 'd’' : 'de ') + name;
module.exports = { ...SV, SV, FA, dAp, apart, DK, NB, ty, label, small, brk, BUT, NOMS, FAIRE, LIRE, CLE, LANGUE, teacher, page, list, SIGNW, signSay, signs, pic, opt, leadOf, choose, tableOf, order, sqPic, heard, draw, drawRow, counter, cur, fontFace, UNIT, CW, SR, ruled, ruleGeom, aline, strip, root, verify, flkVerifyInPage };
