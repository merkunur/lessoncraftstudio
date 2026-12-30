/**
 * _it-lit-k-kit.js: the kit of the Italian pages for the last year of the scuola dell'infanzia (batch it-lit-k, Daily Teaching System,
 * 2026-12-30). Layout and render check come from _sv-lit-k-kit.js, the dealing over five copies from _fi-lit-k-viisi.js; the builders
 * choose(), tableOf(), order(), heard() and multi() are those of the sister batch da-lit-k with Italian words. The child does not read:
 * the insegnante says what stands on the page «Per l'insegnante». Every row carries a picture or a small sign, so a child finds
 * «la riga della stella». The parts of a page: _it-lit-k-parti.js; the pages: _it-lit-k-pagine-a.js and on.
 */
'use strict';
const SV = require('./_sv-lit-k-kit.js');
const NA = require('./_it-lit-k-disegni.js');
const D = require('../../../data/literacy/it-lit-k.js');
const { T, W, esc, cell, word, svgBox, box, dot, pairOf, queue, optCell, withRight, makeRng } = SV;
const V5 = require('./_fi-lit-k-viisi.js'), { spots, deal, sorted } = V5;
const NB = '\u00a0';
/** ’ for ', numbers stay with their word */
const ty = (s) => String(s).replace(/(\w)'/g, '$1’').replace(/'(\w)/g, '’$1').replace(/(\d) (parole|sillabe|battiti|suoni|anni|minuti|gettoni)/g, '$1' + NB + '$2');
const label = (s, a) => SV.label(ty(s), a), small = (s, st) => SV.small(ty(s), st);
/** a title breaks after its colon or question mark, never after a small word */
const bind = (s) => s.replace(/(^| )(\S{1,3}) (?=\S)/g, (m, a, b) => a + b + NB).replace(/(\u00a0\S{1,3}) (?=\S)/g, '$1' + NB);
function brk(t0) { const t = ty(t0), m = t.match(/^(.*?[:?!]) (.+)$/); if (!m) return bind(t); const hold = (s) => (s.length <= 27 ? s.replace(/ /g, NB) : bind(s)); return hold(m[1]) + ' ' + hold(m[2]); }

/* ---------------------------------------------------------------- the teacher's page */
const DOEL = 'Che cosa si impara', NAMEN = 'Prima diciamo i nomi delle figure', ZO = 'Come si fa', LEES = 'Da leggere ad alta voce, una riga alla volta', KEY = 'Soluzioni', DAARNA = 'E dopo', WETEN = 'Da sapere';
function teacher(title, parts) {
  const body = parts.filter((x) => x && x.text).map((x) => `<div data-svk-part="1"><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-vk-adultlabel="1">${esc(ty(x.label))}</div>` +
    `<div data-vk-adult="1"${x.aloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.aloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 20 : 23}px;color:${x.aloud ? T.ink : '#5E574D'};white-space:pre-line">${esc(ty(x.text))}</div></div>`).join('');
  return { title: 'Per l’insegnante: ' + (title.length <= 26 ? ty(title).replace(/ /g, NB) : brk(title)), bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px;padding-top:6px">${body}</div>` };
}
const list = (a) => a.map((s, i) => `${i + 1}. ${s}`).join('\n');
const num = (a) => a.map((s, i) => `Riga ${i + 1}: ${s}`);
/**
 * One page. o: doel, zo (how), lees (lines; an array or a text), leesL (its label), voor: [[label, text]] texts to read before,
 * namen, key (array or text), daarna, weten: [label?, text] or text, extra: more parts.
 */
function doc(title, html, meta, o) {
  const j = (x) => (Array.isArray(x) ? x.join('\n') : x), p = (label, text, k = {}) => (text ? { label, text: j(text), ...k } : null);
  return { html, meta, extraPages: [teacher(title, [p(DOEL, o.doel), p(NAMEN, o.namen, { small: true }), p(ZO, o.zo), ...(o.voor || []).map(([l, t]) => p(l, t, { aloud: true, small: true })), p(o.leesL || LEES, o.lees, { aloud: true, small: !!o.klein }), o.key ? { label: KEY, text: Array.isArray(o.key) ? list(o.key) : o.key, small: Array.isArray(o.key) && o.key.length > 4 } : null, p(WETEN, o.weten, { small: true }), p(DAARNA, o.daarna, { small: true }), ...(o.extra || [])])] };
}

/* ---------------------------------------------------------------- signs of the rows */
const SIGNW = { stjarna: 'Riga della stella', moln: 'Riga della nuvola', hjarta: 'Riga del cuore', boll: 'Riga della palla', lov: 'Riga della foglia', mane: 'Riga della luna', draape: 'Riga della goccia', trekant: 'Riga del triangolo' };
const SIGNRE = { stjarna: /stell/i, moln: /nuvol/i, hjarta: /cuor/i, boll: /pall/i, lov: /fogli/i, mane: /\bluna/i, draape: /gocci|pioggia/i, trekant: /triangol/i };
/** two signs of our own: they step in when one of the six is a thing the child can choose on the page */
const OWN = { draape: (px) => NA.sq(px, `<path d="M50,8 C64,30 80,44 80,62 A30,30 0 0 1 20,62 C20,44 36,30 50,8 Z" fill="#8FC3DE" stroke="${NA.OUT}" stroke-width="2.6" stroke-linejoin="round"/><path d="M33,62 Q34,76 47,80" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`), trekant: (px) => NA.sq(px, `<path d="M50,12 L90,84 H10 Z" fill="#F29A4A" stroke="${NA.OUT}" stroke-width="2.8" stroke-linejoin="round"/>`) };
const leadSign = (id) => (OWN[id] ? (lpx) => cell(OWN[id](Math.min(lpx, 62)), 'flex:1 1 0;padding:4px', `data-svk-sign="${id}"`) : SV.leadSign(id));
/** small numbers are words in a text */
const TEL = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici'], tel = (n) => TEL[n] || String(n);
const signSay = (id, s) => `${SIGNW[id]}: ${s}`;
/** ban: the words of the things on the page; a sign never shows one of them, so no row sign looks like an answer */
const signs = (n, ctx, key, ban = []) => { const l = [...SV.signsFor(6, ctx, key), ...Object.keys(OWN)].filter((id) => !ban.some((w) => SIGNRE[id].test(w))); if (l.length < n) throw new Error('it-lit-k: no signs left for ' + key); return l.slice(0, n); };

/* ---------------------------------------------------------------- pictures: a library picture, or a drawing "d:<kind>-<id>", or a scene "s:<id>" */
const pic = (p, px, attrs = '') => { const m = /^d:(\w+)-(.*)$/.exec(p); if (m && !NA.DRAWN[m[1]]) throw new Error('it-lit-k: no drawing ' + p); return m ? `<div data-svk-drawn="${esc(p)}" style="line-height:0;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${NA.DRAWN[m[1]](m[2], px)}</div>` : SV.pic(p, px, attrs); };
/** the rows and the pair of pictures of the Swedish kit, with our drawings */
const rows = (l, o) => SV.rows(l.map((r) => ({ ...r, opts: r.opts.map((z) => (z.html || !z.pic ? z : { ...z, html: (px) => pic(z.pic, px) })) })), o);
const leadPair = (a, b) => (lpx, rowH, leadW) => { const q = Math.min(Math.floor((leadW - 50) / 2), rowH - 14, 92); return cell(pic(a, q) + '<span class="vk-word" data-dk-box style="font-size:28px">+</span>' + pic(b, q), 'flex:1 1 0;gap:6px;padding:4px', 'data-vk-look="1"'); };
const again = (p, px) => (/^[ds]:/.test(p) ? pic(p, px) : SV.img(p, px, 'data-svk-again="1"'));
const isScene = (p) => /^s:/.test(p);
/** [word, picture] -> an option; a scene fills its cell */
const opt = (o, free) => { const [w, p] = Array.isArray(o) ? o : [o.w, o.pic]; if (isScene(p)) return { w, html: (a, h) => NA.scene(p.slice(2), a, h) }; return { w, html: (px, h) => (free && !/^d:/.test(p) ? again : pic)(p, h ? Math.min(px, h) : px) }; };
/** the picture a row starts with stands on green: it is never one of the answers */
const LEADST = `flex:1 1 0;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft}`;
const leadOf = (p) => (isScene(p) ? (lpx, rowH, leadW) => cell(NA.scene(p.slice(2), leadW - 8, rowH - 8), `flex:1 1 0;padding:2px;background:${T.tealSoft};border-color:${T.teal}`, 'data-vk-look="1"') : (lpx, rowH, leadW) => cell(pic(p, /^d:ruutu-/.test(p) ? Math.min(leadW - 14, Math.floor((rowH - 12) / 0.74)) : /^d:(boek|poster)-/.test(p) ? Math.min(rowH - 14, Math.floor((leadW - 14) / 0.84)) : lpx), LEADST, 'data-vk-look="1"'));
const leadAgain = (p) => (lpx) => cell(again(p, lpx), LEADST, 'data-vk-look="1"');
const picOf = (x) => (Array.isArray(x) ? x[1] : x.pic);
const { P } = D;

/* ---------------------------------------------------------------- choose(): one right picture in each row */
/** k wrong things for every row so that no picture comes twice on the page; null when there is no way */
function wrongs(items, k, rng, free = false, i = 0, used = new Set(items.flatMap((p) => [p.lead, picOf(p.r)].filter(Boolean)))) {
  if (i === items.length) return [];
  const pool = rng.shuffle(items[i].x.filter((q) => free || !used.has(picOf(q)))), sets = [];
  const must = items[i].must ? picOf(items[i].x[0]) : null; if (must && !pool.some((q) => picOf(q) === must)) return null; if (must) pool.sort((a, b) => (picOf(b) === must) - (picOf(a) === must));
  const go = (at, got) => { if (sets.length > 40) return; if (got.length === k) { if (!must || got.some((q) => picOf(q) === must)) sets.push(got); return; } for (let j = at; j < pool.length; j++) go(j + 1, got.concat([pool[j]])); };
  go(0, []);
  for (const set of sets) { const rest = wrongs(items, k, rng, free, i + 1, new Set([...used, ...set.map(picOf)])); if (rest) return [set].concat(rest); }
  return null;
}
/**
 * bank items: { say, r: [word, picture], x: [wrong ones], lead?: picture, key? }. The two copies of a pair share no row.
 * free: a picture may come back on another row (never in the same one).
 */
function choose({ tag, ctx, rng, bank, n, k, avail = 690, leadW = 0, picMax = 118, free = false, wide = false, under = null, first = 0, asked = null, together = () => true, signRows = false, mixed = null }) {
  const pos = scambia(spots(n, k, ctx, tag), (x) => x), mine = (it) => [it.lead, picOf(it.r)].filter(Boolean), same = { shuffle: (a) => a };
  const fits = (x, out) => together(x, out) && (free || !out.some((o) => mine(o).some((p) => mine(x).includes(p))));
  const got = asked || deal(bank, n, ctx, tag, fits, (half) => !!wrongs(half, k - 1, same, free));
  const wr = wrongs(got, k - 1, rng, free), hasLead = !signRows && got.every((x) => x.lead), sg = hasLead ? [] : signs(n, ctx, tag, got.flatMap((g, i) => [picWord(g.r)].concat(((wr || [])[i] || []).map(picWord))));
  if (!wr) throw new Error('it-lit-k: no wrong pictures for ' + tag);
  /* mixed(word): what a picture is; the row shows them in an order no row above has */
  if (mixed) { const had = new Set(); got.forEach((it, i) => { for (let t = 0; t < 40; t++) { const l = rng.shuffle(wr[i].slice()), ord = l.map(picWord); ord.splice(pos[i], 0, picWord(it.r)); const s = ord.map(mixed).join(); if (had.has(s) && t < 39) continue; had.add(s); wr[i] = l; break; } }); }
  const L = got.map((it, i) => ({ it, lead: hasLead ? (free ? leadAgainOr(it.lead) : leadOf(it.lead)) : leadSign(sg[i]), opts: withRight(opt(it.r, free), (mixed ? wr[i] : rng.shuffle(wr[i].slice())).map((x) => opt(x, free)), pos[i]) }));
  return { L, got, sg, html: SV.rows(L, { k, leadW: leadW || (hasLead ? 122 : 72), avail, picMax, wide, under, first }), say: got.map((it, i) => (hasLead ? `Riga ${i + 1 + first}: ${it.say}` : signSay(sg[i], it.say))), key: got.map((it) => it.key || picWord(it.r)),
    namen: L.map((r, i) => `${hasLead ? 'Riga ' + (i + 1 + first) : SIGNW[sg[i]]}: ${r.opts.map((o) => o.w).join(', ')}.`).join(' ') };
}
const leadAgainOr = (p) => (/^[ds]:/.test(p) ? leadOf(p) : leadAgain(p));
const picWord = (r) => (Array.isArray(r) ? r[0] : r.w);

/** five or more answers never go to and fro all the way down: two of the middle change places */
const alterna = (a) => a.length > 4 && new Set(a).size === 2 && a.every((x, i) => !i || x !== a[i - 1]);
const scambia = (l, val) => { if (!alterna(l.map(val))) return l; const a = l.slice(); [a[1], a[2]] = [a[2], a[1]]; return a; };
/* ---------------------------------------------------------------- tableOf(): one ring to colour in each row */
/** cols: [{ id, w, html(px) }]; pools[c]: what belongs under column c: { say, w?, pic?, key? } */
/** a pool of lists: two lines of one list say the same, so they never stand on one page (the pair takes from the two ends) */
const apart = (l, ctx, key) => { if (!Array.isArray(l[0])) return SV.pairRng(ctx, key).shuffle(l.slice()); const r = SV.pairRng(ctx, key), g = r.shuffle(l.map((a) => r.shuffle(a.slice()))); return g[0].flatMap((_, i) => g.map((a) => a[i])); };
const inOrder = (pools, n, ctx, key) => { const { half } = pairOf(ctx), [mine, a] = SV.seats(n, pools.length, ctx, key), left = pools.map((s, c) => { const k = a.filter((x) => x === c).length; return half ? s.slice(k) : s.slice(0, k); }); return mine.map((c) => ({ c, x: left[c].shift() })); };
function tableOf({ tag, ctx, cols, pools, n, avail = 690, leadW = 0, headH = 122, colPx = 74, opt: o, first = 0, given = null, keep = false, free = false, ban = [] }) {
  const picked = scambia(given || (keep ? inOrder(pools, n, ctx, tag) : sorted(pools, n, ctx, tag, o)), (q) => q.c), hasPic = picked.every((q) => q.x.pic), sg = hasPic ? [] : signs(n, ctx, tag, cols.map((c) => c.w || '').concat(ban));
  const L = picked.map(({ c, x }, i) => ({ right: c, w: x.w || String(i + 1), lead: hasPic ? (free ? leadAgainOr(x.pic) : leadOf(x.pic)) : leadSign(sg[i]) }));
  return { picked, sg, html: SV.table(cols, L, { leadW: leadW || (hasPic ? 120 : 78), avail, headH, colPx, first }), say: picked.map(({ x }, i) => (hasPic ? `Riga ${i + 1 + first}: ${x.say}` : signSay(sg[i], x.say))), key: picked.map(({ c, x }) => x.key || `${x.w ? x.w + ': ' : ''}${cols[c].w || cols[c].id}`) };
}

/* ---------------------------------------------------------------- order(): number the pictures */
/** seq: [{ id, w, html(w, h) }] in the right order; shown in an order that puts nothing at its own place */
function order({ tag = '', ctx, seq, cols, ph, step = 1, first = 0, last = '', w = W }) {
  const { g, c: nr } = V5.grp(ctx), five = seq.length > 3 ? V5.orders5(seq.length, g, `${tag}|${step}|${first}`) : null, shown = five ? five[nr] : SV.nth(SV.deranged(seq.length), ctx, step, first), cw = Math.floor((w - (cols - 1) * 12) / cols);
  const cells = shown.map((ix, j) => optCell(seq[ix].html(cw - 14, ph) + box, j, { w: seq[ix].id, right: true, order: ix + 1 }, 'flex-direction:column;gap:6px;padding:5px' + (j === shown.length - 1 && !last && cols === 2 && shown.length % 2 ? `;grid-column:1 / -1;justify-self:center;width:${cw}px;box-sizing:border-box` : '')));
  return { shown, html: `<div class="vk-row" data-vk-row="${first}" data-vk-need="${seq.length}" style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${ph + 66}px;gap:12px;width:${w}px;flex-shrink:0">${cells.join('')}${last}</div>`, key: seq.map((x, i) => `${i + 1}: ${x.w}`).join('\n') };
}
const sqPic = (html, w, h) => `<div style="display:flex;align-items:center;justify-content:center;width:${w}px;height:${h}px">${html(Math.min(w, h))}</div>`;
const picSeq = (id, w, p) => ({ id, w, html: (a, b) => sqPic((px) => pic(p, px), a, b) });

/* ---------------------------------------------------------------- heard(): sentences, circle the number of the one that fits */
/** bank items: { say, right, wrong: [..], lead?, key? } */
function heard({ tag, ctx, rng, bank, n, k = 3, avail = 690, leadW = 0, first = 0, given = null, ban = [] }) {
  const pos = spots(n, k, ctx, tag), got = given || deal(bank, n, ctx, tag, (x, out) => !out.some((o) => o.lead && o.lead === x.lead)), hasLead = got.every((x) => x.lead), sg = hasLead ? [] : signs(n, ctx, tag, ban);
  const three = got.map((q, i) => { const a = rng.shuffle(q.wrong.slice()).slice(0, k - 1); a.splice(pos[i], 0, q.right); return a; });
  const L = got.map((q, i) => ({ lead: hasLead ? leadOf(q.lead) : leadSign(sg[i]), opts: SV.numOpts(k, pos[i]) }));
  const txt = (i) => `${got[i].say}\n    ${three[i].map((s, j) => `${j + 1}: ${s}`).join('   ')}`;
  return { got, sg, html: SV.rows(L, { k, leadW: leadW || (hasLead ? 130 : 78), avail, first }), say: got.map((q, i) => (hasLead ? `Riga ${i + 1 + first}${q.ln ? ` (${q.ln})` : ''}: ${txt(i)}` : signSay(sg[i], txt(i)))), key: got.map((q, i) => `numero ${pos[i] + 1}: ${q.right}`) };
}

/* ---------------------------------------------------------------- duo(): two things one after the other; write 1 and 2 */
/** pairs: [[a, b]] with a, b = { w, pic }, other(a, b) -> the wrong ones */
function duo({ tag, ctx, rng, pairs, other, n, k = 4, avail = 690, picMax = 80 }) {
  const at = spots(n, k, ctx, tag + 'a'), st = spots(n, k - 1, ctx, tag + 'b'), o = (z, right, ord) => ({ w: z.w, right, order: ord, html: (px) => again(z.pic, px) });
  const L = pairs.map(([a, b], i) => { const xs = rng.shuffle(other(a, b)).slice(0, k - 2), c = Array(k).fill(null); c[at[i]] = o(a, true, 1); c[(at[i] + 1 + st[i]) % k] = o(b, true, 2); return { need: 2, opts: c.map((z) => z || o(xs.shift(), false)) }; });
  return { L, html: SV.rows(L, { k, need: 2, avail, under: () => box, picMax }), namen: L.map((l, i) => `Riga ${i + 1}: ${l.opts.map((q) => q.w).join(', ')}.`).join(' '), key: pairs.map(([a, b]) => `1: ${a.w}, 2: ${b.w}`) };
}

/* ---------------------------------------------------------------- multi(): several right pictures in one field */
function multi({ rng, good, bad, cols, ph, first = 0, sign = false, at = null }) {
  const all = rng.shuffle(good.map((g) => [g, true]).concat(bad.map((b) => [b, false]))), cw = Math.floor((W - (cols - 1) * 12) / cols);
  if (at !== null) all.splice(0, all.length, ...all.filter((x) => x[1])) && all.splice(at, 0, [bad[0], false]); /* one wrong thing, at the given place */
  else if (all.map((x) => (x[1] ? 1 : 0)).join('').match(/^1+0+$|^0+1+$/)) all.splice(1, 0, all.pop());
  const cells = all.map(([o, right], j) => optCell(opt(o).html(isScene(picOf(o)) ? cw - 12 : Math.min(cw - 16, ph - 10), ph - 10) + (sign ? dot : ''), j, { w: picWord(o), right }, 'flex-direction:column;gap:5px;padding:4px'));
  return { html: `<div class="vk-row" data-vk-row="${first}" data-vk-need="${good.length}" style="display:grid;grid-template-columns:repeat(${cols},1fr);grid-auto-rows:${ph + (sign ? 40 : 0)}px;gap:12px;width:${W}px;flex-shrink:0">${cells.join('')}</div>`, namen: all.map(([o]) => picWord(o)).join(', ') + '.' };
}

/* ---------------------------------------------------------------- drawing, counters, print */
const draw = (lab, minH, w, extra) => SV.draw(lab && ty(lab), minH, w, extra), drawRow = (labs, minH) => SV.drawRow(labs.map(ty), minH);
const print = (s, px = 30, color = T.ink, extra = '') => `<span data-dk-box style="font-family:'Nunito',sans-serif;font-weight:700;font-size:${px}px;line-height:${Math.round(px * 1.25)}px;color:${color};white-space:nowrap;${extra}">${esc(s)}</span>`;
/** a line to write on; without a width of its own it fills the cell it stands in */
const aline = (w = W, h = 40) => `<div data-vk-line="1" data-dk-box style="width:${w >= W ? '100%' : w + 'px'};height:${h - 3}px;margin-bottom:3px;box-sizing:border-box;border-bottom:1.6px solid ${T.inkSoft};flex-shrink:0"></div>`, lines = (n, h = 42, w = W) => Array.from({ length: n }, () => aline(w, h)).join('');
const strip = (pics, h = 108, attrs = '') => `<div class="vk-row" style="width:${W}px;height:${h}px;flex-shrink:0"${attrs}>${pics.map((p) => cell(pic(p, h - 18), 'flex:1 1 0;padding:4px', 'data-vk-look="1"')).join('')}</div>`;
const model = (html, extra = '') => cell(html, `flex:1 1 0;background:${T.tealSoft};border-color:${T.tealSoft};${extra}`);
/** a line of a form: a word and a line to write on */
const field = (lab, w = W, h = 46) => `<div style="display:flex;align-items:flex-end;gap:10px;width:${w}px;flex-shrink:0">${label(lab)}<div style="flex:1 1 0;min-width:0;overflow:hidden">${aline(W, h)}</div></div>`;
const ring = (s) => `<div style="display:flex;align-items:center;gap:8px">${dot}${label(s)}</div>`;
const pollice = [{ id: 'sì', w: 'sì', html: (px) => SV.thumb(true, px) }, { id: 'no', w: 'no', html: (px) => SV.thumb(false, px) }];
const root = (mode, fn, lv, ctx) => { if (!fn) throw new Error('it-lit-k: no page ' + mode); return SV.buildMode('it-' + mode, fn, lv, ctx); };

/* ---------------------------------------------------------------- render check: the Swedish one and the ones of the sister batch */
function itVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-it-"]');
  if (!R) return ['no it-lit-k root'];
  const rect = (e) => e.getBoundingClientRect(), txt = document.body.innerText;
  if (/[a-zà-ÿ]'[a-zà-ÿ]/i.test(txt)) f.push('a straight apostrophe: ' + txt.match(/.{0,12}[a-zà-ÿ]'[a-zà-ÿ].{0,12}/i)[0]);
  if (/undefined|\bnull\b|NaN|\[object/.test(txt)) f.push('a hole in the text: ' + txt.match(/.{0,20}(undefined|null|NaN|\[object).{0,20}/)[0]);
  R.querySelectorAll('[data-svk-drawn], [data-svk-panel]').forEach((e) => { if (e.closest('[data-svk-panel]') !== e && e.closest('[data-svk-panel]')) return; const c = e.closest('.vk-cell'); if (!c) return; const a = rect(e), b = rect(c); if (a.right > b.right + 1 || a.left < b.left - 1 || a.bottom > b.bottom + 1 || a.top < b.top - 1) f.push('a drawing leaves its cell: ' + (e.getAttribute('data-svk-drawn') || 'panel')); });
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE').map(rect); if (kids.length) { const h = Math.max(...kids.map((r) => r.bottom)) - Math.min(...kids.map((r) => r.top)); if (h < 600) f.push(`the page is only ${Math.round(h)} px high`); }
  if (/[æøåðþßñ]|\b(række|børn|billede|voksne|barnet|aikuiselle|voksen)\b/i.test(txt)) f.push('a foreign word on an Italian page: ' + txt.match(/.{0,20}([æøåðþßñ]|\b(række|børn|billede|voksne|barnet)\b).{0,20}/i)[0]);
  return f;
}
const verify = async (p) => [].concat(await SV.verify(p), await p.evaluate(itVerifyInPage));
module.exports = { ...SV, SV, V5, deal, spots, sorted, NA, D, P, NB, ty, label, small, brk, doc, list, num, SIGNW, signSay, signs, leadSign, SIGNRE, tel, pic, rows, leadPair, again, opt, leadOf, leadAgain, picOf, picWord, choose, scambia, tableOf, apart, order, sqPic, picSeq, heard, duo, multi, draw, drawRow, print, aline, lines, strip, model, field, ring, pollice, root, verify, itVerifyInPage };
