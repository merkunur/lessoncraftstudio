/**
 * _sv-lit-k-kit.js: the kit of the Swedish förskoleklass pages of batch sv-lit-k (Daily Teaching System, 2026-12-21): cells,
 * rows to circle in, the picture table with one ring to colour in each row, the drawing boxes, the page "Till läraren" and
 * the render check. The children do not read: the teacher reads aloud what stands on "Till läraren".
 *
 * Every closed row carries data-vk-row / data-vk-need and its right choices data-vk-right (data-vk-order for numbering), so
 * the gate (qa/verify-sv-lit-k.js) reads the answers off the page. The layout follows vk-de-lit2.js; no word comes from it.
 */
'use strict';
const TOK = require('../../../primitives/_tokens.js');
const DK = require('../dk-kinder.js');
const ART = require('./_sv-lit-k-art2.js');
const { makeRng } = require('../../../lib/rng.js');
const ICON = require('../lit-de-2b-art.js');
const T = TOK.color;
const W = 675;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CSS = `
.vk-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:${T.cream};border:2px solid #F0E4CB;border-radius:12px;position:relative;min-width:0;min-height:0}
.vk-white{background:#FFFFFF}
.vk-row{display:flex;align-items:stretch;gap:10px;min-height:0}
.vk-num{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;border:2.5px solid ${T.teal};font-family:'Baloo 2',cursive;font-weight:700;font-size:20px;line-height:20px;color:${T.teal};flex-shrink:0;align-self:center;background:#FFFFFF}
.vk-label{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:16px;line-height:19px;color:${T.teal};white-space:nowrap}
.vk-small{display:block;font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;line-height:15px;color:${T.inkSoft};white-space:nowrap}
.vk-word{display:block;font-family:'Baloo 2',cursive;font-weight:700;font-size:26px;line-height:30px;color:${T.ink};white-space:nowrap}
.vk-draw{box-sizing:border-box;display:block;background:#FFFFFF;border:2.5px dashed ${T.coral};border-radius:12px;position:relative;min-height:0}
.vk-box{box-sizing:border-box;display:block;width:42px;height:42px;border:2.5px solid ${T.ink};border-radius:6px;background:#FFFFFF;flex-shrink:0}
.vk-dot{box-sizing:border-box;display:block;width:34px;height:34px;border:3px solid ${T.ink};border-radius:50%;background:#FFFFFF;flex-shrink:0}
`;
const img = (p, px, attrs = '') => `<img class="ws-icon" src="${ART.src(p)}" alt="" data-vk-pic="${esc(p)}" style="width:${px}px;height:${px}px;display:block;object-fit:contain;flex-shrink:0"${attrs ? ' ' + attrs : ''}>`;
const cell = (inner, style = '', attrs = '', cls = 'vk-cell vk-white') => `<div class="${cls}" data-dk-box${attrs ? ' ' + attrs : ''} style="${style}">${inner}</div>`;
const num = (k) => `<span class="vk-num" data-dk-box>${k}</span>`;
const label = (s, attrs = '') => `<span class="vk-label" data-dk-box${attrs ? ' ' + attrs : ''}>${esc(s)}</span>`;
const small = (s, style = '') => `<span class="vk-small" data-dk-box${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const word = (s, style = '') => `<span class="vk-word" data-dk-box${style ? ` style="${style}"` : ''}>${esc(s)}</span>`;
const svgBox = (svg, attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="line-height:0;flex-shrink:0">${svg}</div>`;
const line = (w, h = 34, attrs = '') => svgBox(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block"><line x1="2" y1="${h - 4}" x2="${w - 2}" y2="${h - 4}" stroke="${T.inkSoft}" stroke-width="1.6"/></svg>`, 'data-vk-line="1"' + (attrs ? ' ' + attrs : ''));
const rowsZone = (inner, n, minRow, gap = 10, attrs = '', w = W) => `<div data-vk-zone="rows"${attrs ? ' ' + attrs : ''} style="display:grid;grid-template-columns:${w}px;grid-template-rows:repeat(${n},minmax(${minRow}px,1fr));gap:${gap}px;width:${w}px;flex:1 1 auto;min-height:${n * minRow + (n - 1) * gap}px">${inner}</div>`;
const dot = '<span class="vk-dot" data-dk-box></span>';
const box = '<span class="vk-box" data-dk-box data-vk-numbox="1"></span>';
/** a picture of the bank: a library picture "theme/noun", or a drawing "art:<name>" (DRAW below) */
const DRAW = {
  gumma: ['gumman', (px) => ART.whole('gumma', px)], gubbe: ['gubben', (px) => ART.whole('gubbe', px)], barn: ['barnet', (px) => ART.whole('barn', px)],
  pannkaka: ['pannkakan', (px) => ART.pancake(px)], pannkakor: ['pannkakor', (px) => ART.pancakePlate(px)], rova: ['rovan', (px) => ART.turnip(px)], fro: ['fröna', (px) => ART.seed(px)],
  sno: ['snö', (px) => ART.snowPile(px)], fotboll: ['fotboll', (px) => ART.football(px)], krita: ['kritor', (px) => ART.chalk(px)], skrap: ['skräp', (px) => ART.litter(px)],
  glas: ['ett glas vatten', (px) => ART.glass(px)], borste: ['borste', (px) => ART.borste(px)], back: ['bäcken', (px) => ART.back(px)], hal: ['ett hål i marken', (px) => ART.hal(px)], mal: ['ett mål', (px) => ART.goal(px)],
  ...Object.fromEntries(Object.keys(ART.HAPPENED).map((k) => [k, [k, (px) => ART.happened(k, px)]])),
};
const isArt = (p) => /^art:/.test(p);
const pic = (p, px, attrs = '') => (isArt(p) ? `<div data-svk-drawn="${esc(p.slice(4))}" style="line-height:0;flex-shrink:0"${attrs ? ' ' + attrs : ''}>${DRAW[p.slice(4)][1](px)}</div>` : img(p, px, attrs));

/* ---------------------------------------------------------------- where the answers sit */
/** n places among k, as even as can be; never three alike in a row, never a staircase 1, 2, 3 */
function places(n, k, rng) {
  const off = Math.floor(rng.next() * k), base = Array.from({ length: n }, (_, i) => (i + off) % k);
  const good = (a) => { for (let i = 2; i < a.length; i++) { if (a[i] === a[i - 1] && a[i] === a[i - 2]) return false; const d1 = a[i - 1] - a[i - 2], d2 = a[i] - a[i - 1]; if (k > 2 && d1 === d2 && Math.abs(d1) === 1) return false; } if (n === 4 && k === 2 && a[0] !== a[1] && a[1] !== a[2] && a[2] !== a[3] && rng.next() < 0.5) return false; return true; };
  for (let t = 0; t < 500; t++) { const a = rng.shuffle(base.slice()); if (good(a)) return a; }
  throw new Error('sv-lit-k: no balanced places for ' + n + ' x ' + k);
}
const keyOf = (x) => x.pic || x.id || x.w || x;
/** k things of the pool that are not used yet and pass the test */
function take(pool, k, rng, used, test = () => true) {
  const out = [];
  for (const x of rng.shuffle(pool.slice())) { if (out.length === k) break; const key = keyOf(x); if (used.has(key) || !test(x, out)) continue; out.push(x); used.add(key); }
  if (out.length < k) throw new Error('sv-lit-k: the bank is too small (' + out.length + ' of ' + k + ')');
  return out;
}
/** plan a page again (the same rng moves on) until no picture clashes */
function tries(fn) {
  for (let t = 0; t < 400; t++) { try { return fn(); } catch (e) { if (!/bank is too small|no balanced|clash/.test(e.message)) throw e; } }
  throw new Error('sv-lit-k: no page after 400 tries');
}
const notInOrder = (n, rng) => { for (;;) { const a = rng.shuffle(Array.from({ length: n }, (_, i) => i)); if (a.some((x, i) => x !== i)) return a; } };

/** the number of the copy WITHIN its level: a wave numbers the copies of a type through all three levels (variant) and hands the level's own number on as seedVariant */
const noOf = (ctx) => Number((ctx && (ctx.seedVariant || ctx.variant)) || 1);
/** copy after copy the next one of a list: five copies in a row always differ (step has no factor in common with the length) */
const nth = (list, ctx, step = 1, add = 0) => { const n = list.length, v = noOf(ctx); return list[(((v * step + add) % n) + n) % n]; };
/** every order of n things except 1, 2, 3 … */
const orders = (n) => { const out = []; const go = (a, rest) => { if (!rest.length) { if (a.some((x, i) => x !== i)) out.push(a); return; } rest.forEach((x, i) => go(a.concat(x), rest.filter((_, j) => j !== i))); }; go([], Array.from({ length: n }, (_, i) => i)); return out; };

/* ---------------------------------------------------------------- two copies of a level never repeat each other */
/** copies 1 and 2, 3 and 4 … are a pair (p) with two halves: what the one half takes, the other leaves */
const pairOf = (ctx) => { const v = noOf(ctx); return { p: Math.floor((v - 1) / 2), half: (v - 1) % 2 }; };
/**
 * What a pair of copies takes, pair after pair, never the same as in the two pairs before it (five copies in a row differ).
 * make(pair, try) -> a plan or nothing; sigs(plan) -> what must be new. Worked out from pair 0 on, so any copy can be built alone.
 */
const PLANS = new Map();
function fresh(id, p, make, sigs) {
  if (!PLANS.has(id)) PLANS.set(id, []);
  const a = PLANS.get(id);
  for (let i = a.length; i <= p; i++) {
    let got = null;
    for (let t = 0; t < 900 && !got; t++) { const plan = make(i, t); if (!plan) continue; const s = sigs(plan), near = t < 300 ? 2 : t < 450 ? 1 : 0; if (!a.slice(Math.max(0, i - near), i).some((o) => sigs(o).some((x) => s.includes(x)))) got = plan; }
    if (!got) return null;
    a.push(got);
  }
  return a[p];
}
/** n things of the pool for this copy; the other copy of the pair gets n others. fits(x, chosen so far) keeps a page clean */
function deal(pool, n, ctx, key, fits = () => true, whole = () => true) {
  const { p, half } = pairOf(ctx), name = (x) => JSON.stringify(x);
  const plan = fresh(`${key}|${n}|${pool.map(name).join()}`, p, (i, t) => {
    const two = [[], []];
    for (const x of makeRng(`svk|${key}|${i}|${t}`).shuffle(pool.slice())) { const at = [0, 1].find((h) => two[h].length < n && fits(x, two[h])); if (at !== undefined) two[at].push(x); }
    return two[0].length === n && two[1].length === n && two.every(whole) ? two : null;
  }, (two) => two.map((q) => q.map(name).sort().join()));
  if (plan) return plan[half].slice();
  throw new Error('sv-lit-k: no two copies of ' + n + ' from ' + pool.length + ' (' + key + ')');
}
/** the places of the right answers: the second copy of a pair never has the row of places of the first, and there is no pattern */
function spots(n, k, ctx, key) {
  const { p, half } = pairOf(ctx), rng = makeRng(`svk|${key}|${p}|at`);
  const flat = (a) => { const turns = a.filter((x, i) => i && x !== a[i - 1]).length; return k === 2 && n > 2 && (turns === n - 1 || (n > 3 && turns === 1)); };
  for (let t = 0; t < 500; t++) {
    const a = places(n, k, rng); if (flat(a)) continue; if (!half) return a;
    if (k === 2) return a.map((x) => 1 - x);
    for (let q = 0; q < 200; q++) { const b = places(n, k, rng); if (b.filter((x, i) => x !== a[i]).length >= Math.ceil(n / 2)) return b; }
  }
  throw new Error('sv-lit-k: no balanced places for ' + key);
}
/** the column of the answer in every row for this copy, and what the other copy of the pair takes: [mine, first copy, second copy] */
function seats(n, C, ctx, key, { sizes = null, first = null } = {}) {
  const { p, half } = pairOf(ctx), rng = makeRng(`svk|${key}|${p}|seat`), cols = rng.shuffle(Array.from({ length: C }, (_, i) => i)), base = Math.floor(n / C), more = n % C;
  const size = sizes || [0, 1].map((h) => { const a = Array(C).fill(base); (h ? cols.slice().reverse() : cols).slice(0, more).forEach((c) => { a[c]++; }); return a; });
  const good = (a) => { let turns = 0; for (let i = 1; i < n; i++) { if (a[i] !== a[i - 1]) turns++; if (i > 1 && a[i] === a[i - 1] && a[i] === a[i - 2]) return false; const d = a[i] - a[i - 1]; if (C > 2 && i > 1 && Math.abs(d) === 1 && d === a[i - 1] - a[i - 2]) return false; } return !(C === 2 && n > 3 && (turns === n - 1 || turns === 1)); };
  const bag = (h) => size[h].flatMap((k, c) => Array(k).fill(c));
  for (let t = 0; t < 4000; t++) { const a = first && p === 0 ? first : rng.shuffle(bag(0)), b = rng.shuffle(bag(1)); if (!good(a) || !good(b) || a.filter((x, i) => x !== b[i]).length < Math.ceil(n / 2)) continue; return [half ? b : a, a, b]; }
  throw new Error('sv-lit-k: no balanced places for ' + key);
}
/** rows for a table: pools[c] = what belongs to column c; the two copies of a pair share no row. -> [{ c, x }] */
function sorted(pools, n, ctx, key, opt) {
  const { p, half } = pairOf(ctx), [mine, a] = seats(n, pools.length, ctx, key, opt), rng = makeRng(`svk|${key}|${p}|sorted`), left = pools.map((q, c) => { const s = rng.shuffle(q.slice()), k = a.filter((x) => x === c).length; return half ? s.slice(k) : s.slice(0, k); });
  return mine.map((c) => { const x = left[c].shift(); if (x === undefined) throw new Error('sv-lit-k: the pool is too small for two copies: ' + key); return { c, x }; });
}
/** the same for both copies of a pair */
const pairRng = (ctx, key) => makeRng(`svk|${key}|${pairOf(ctx).p}|pair`);
/** orders in which no picture lies at its own place, copy after copy another one */
const deranged = (n) => orders(n).filter((a) => a.every((x, i) => x !== i));
/** a list to take from the front: the other copy of the pair takes from the other end */
const queue = (list, ctx, key) => { const { p, half } = pairOf(ctx), a = makeRng(`svk|${key}|${p}|q`).shuffle(list.slice()); return half ? a.reverse() : a; };

/* ---------------------------------------------------------------- the sign of a row, for a child who does not read numbers */
const signsFor = (n, ctx, key, from = ART.ROWKEYS) => queue(from, ctx, key + '|sign').slice(0, n);
const leadSign = (id) => (lpx) => cell(ART.rowSign(id, Math.min(lpx, 62)), 'flex:1 1 0;padding:4px', `data-svk-sign="${id}"`);
const signSay = (id, s) => `Raden med ${ART.ROWSIGN[id].w}: ${s}`;
/** a title breaks after its colon or question mark, never after a small word */
const NB = '\u00a0';
const bind = (s) => s.replace(/(^| )(\S{1,3}) (?=\S)/g, (m, a, b) => a + b + NB).replace(/(\u00a0\S{1,3}) (?=\S)/g, '$1' + NB);
function brk(t) { const m = t.match(/^(.*?[:?!]) (.+)$/); if (!m) return bind(t); const hold = (s) => (s.length <= 28 ? s.replace(/ /g, NB) : bind(s)); return hold(m[1]) + ' ' + hold(m[2]); }

/* ---------------------------------------------------------------- rows and tables */
const optCell = (inner, j, o, style) => cell(inner, style || 'flex:1 1 0;flex-direction:column;gap:6px;padding:4px', `data-vk-opt="${j}" data-vk-w="${esc(o.w || '')}"${o.right ? ' data-vk-right="1"' : ''}${o.order ? ` data-vk-order="${o.order}"` : ''}`);
/** put the right choice at its place among the others */
const withRight = (right, others, at) => { const a = others.map((o) => ({ ...o, right: false })); a.splice(at, 0, { ...right, right: true }); return a; };
/**
 * Rows to circle in. list: [{ opts: [{ pic | html(px, h), w, right?, order? }], lead?(lpx, rowH, leadW), need?, plus? }].
 * avail = the height the rows may take; first = the number of the first row (a second block on the page goes on counting).
 */
function rows(list, { k, avail = 690, under = null, leadW = 0, need = 1, picMax = 110, first = 0, wide = false }) {
  const n = list.length, rowH = Math.floor((avail - (n - 1) * 10) / n);
  const optW = Math.floor((W - 46 - leadW - (leadW ? 10 : 0) - (k - 1) * 10) / k);
  const px = Math.max(52, Math.min(picMax, rowH - (under ? 60 : 14), optW - 14)), lpx = Math.max(52, Math.min(leadW - 12, rowH - 12, 112));
  const html = list.map((r, i) => {
    const opts = r.opts.map((o, j) => optCell((o.html ? (wide ? o.html(optW - 12, rowH - 14) : o.html(px)) : pic(o.pic, px)) + (under ? under(o, j) : ''), j, o)).join('');
    const lead = r.lead ? `<div style="width:${leadW}px;flex-shrink:0;display:flex">${r.lead(lpx, rowH, leadW)}</div>` : '';
    return `<div class="vk-row" data-vk-row="${i + first}" data-vk-need="${r.need || need}">${num(i + 1 + first)}${lead}${opts}</div>`;
  }).join('');
  return rowsZone(html, n, wide ? rowH : Math.min(rowH, px + (under ? 60 : 14)));
}
const leadPic = (p) => (lpx) => cell(pic(p, lpx), 'flex:1 1 0;padding:4px', isArt(p) ? '' : 'data-vk-look="1"');
/** two pictures with a plus sign: the parts of a compound */
const leadPair = (a, b) => (lpx, rowH, leadW) => { const q = Math.min(Math.floor((leadW - 50) / 2), rowH - 14, 92); return cell(pic(a, q) + '<span class="vk-word" data-dk-box style="font-size:28px">+</span>' + pic(b, q), 'flex:1 1 0;gap:6px;padding:4px', 'data-vk-look="1"'); };
/** cols head the columns once ({ id, w, html(px) }); a row has one ring under every column; right = the column(s) to colour */
function table(cols, list, { leadW = 0, avail = 690, headH = 112, colPx = 66, first = 0, numFrom = first, gapAfter = -1 }) {
  const n = list.length, extra = (j) => (j === gapAfter ? ';margin-right:14px' : '');
  const head = `<div class="vk-row" data-svk-head="1" style="height:${headH}px;flex-shrink:0"><span style="width:36px;flex-shrink:0"></span>${leadW ? `<span style="width:${leadW}px;flex-shrink:0"></span>` : ''}${cols.map((c, j) => cell(c.html(colPx) + (c.w ? label(c.w) : ''), `flex:1 1 0;flex-direction:column;gap:3px;padding:4px;background:${T.tealSoft};border-color:${T.tealSoft}${extra(j)}`, `data-svk-col="${esc(c.id)}"`, 'vk-cell')).join('')}</div>`;
  const rowH = Math.floor((avail - headH - 10 - (n - 1) * 10) / n), lpx = Math.max(52, Math.min(leadW - 12, rowH - 10, 104));
  const body = list.map((r, i) => {
    const right = [].concat(r.right), lead = leadW ? `<div style="width:${leadW}px;flex-shrink:0;display:flex">${r.lead(lpx, rowH, leadW)}</div>` : '';
    return `<div class="vk-row" data-vk-row="${i + first}" data-vk-need="${right.length}"${r.w ? ` data-vk-w="${esc(r.w)}"` : ''}>${num(i + 1 + numFrom)}${lead}${cols.map((c, j) => optCell(dot, j, { w: c.id, right: right.includes(j) }, 'flex:1 1 0;padding:4px' + extra(j))).join('')}</div>`;
  }).join('');
  return `<div data-svk-table="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;flex:1 1 auto;min-height:0">${head}${rowsZone(body, n, Math.min(rowH, Math.max(lpx + 10, 52)))}</div>`;
}
/** a dashed box to draw in; grow = it takes the height that is left */
const draw = (lab, minH, w = W, extra = '') => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="${w === W ? `width:${W}px;flex:1 1 auto;` : 'width:auto;min-width:0;flex:1 1 0;'}min-height:${minH}px;${extra}">${lab ? small(lab, 'position:absolute;left:10px;top:6px') : ''}</div>`;
const drawRow = (labs, minH) => `<div class="vk-row" style="width:${W}px;flex:1 1 auto;min-height:${minH}px">${labs.map((l) => draw(l, minH, 100)).join('')}</div>`;
/** numbers to circle (the teacher reads "Ett … Två …") */
const NUMW = ['Ett', 'Två', 'Tre', 'Fyra'];
const numSign = (n, px) => ART.svg(px, px, '0 0 60 60', `<circle cx="30" cy="30" r="27" fill="#FFF6DA" stroke="${T.ink}" stroke-width="2.4"/><text x="30" y="41" text-anchor="middle" font-family="'Baloo 2',cursive" font-weight="700" font-size="32" fill="${T.ink}">${n}</text>`);
const numOpts = (k, right) => Array.from({ length: k }, (_, j) => ({ w: String(j + 1), right: j === right, html: (px) => numSign(j + 1, Math.min(px, 64)) }));
const thumb = (up, px) => ICON.thumb(up ? 'hoch' : 'runter', px);
const face = (glad, px) => img(glad ? 'emotions/happy' : 'emotions/sad', px, 'data-svk-again="1"');

/* ---------------------------------------------------------------- the teacher's page */
/** the heading of the answer part (2026-12-22, sv-defects-2): « Facit » is said of right answers only; an open result is « Så kan det bli » (with an example) or « Att tänka på » or « Se efter » */
const svarsdel = (label, text) => { const m = (label === 'Facit' || label === 'Så kan det bli') && typeof text === 'string' && /^(Så kan det bli|Att tänka på|Se efter): /.exec(text); return m ? { label: m[1], text: text.slice(m[0].length, m[0].length + 1).toUpperCase() + text.slice(m[0].length + 1) } : { label, text }; };
function teacher(title, parts) {
  const body = parts.filter((x) => x && x.text).map((x) => ({ ...x, ...svarsdel(x.label, x.text) })).map((x) => `<div data-svk-part="1"><div style="font-family:'Baloo 2',cursive;font-weight:700;font-size:17px;line-height:22px;color:${T.teal}" data-vk-adultlabel="1">${esc(x.label)}</div>` +
    `<div data-vk-adult="1"${x.aloud ? ' data-vk-readaloud="1"' : ''} style="font-family:'Nunito',sans-serif;font-weight:${x.aloud ? 600 : 700};font-size:${x.small ? 15 : 16}px;line-height:${x.small ? 20 : 23}px;color:${x.aloud ? T.ink : '#5E574D'};white-space:pre-line">${x.groups ? x.groups.map((g) => `<span style="display:block;font-weight:800">${esc(g[0])}\n</span>` + g[1].map((s) => `<span style="display:block;padding-left:26px">${esc(s)}\n</span>`).join('')).join('') : esc(x.text)}</div></div>`).join('');
  return { title: 'Till läraren: ' + (title.length <= 28 ? title.replace(/ /g, NB) : bind(title)), bodyHtml: `<div data-vk-adultpage="1" style="display:flex;flex-direction:column;gap:10px;width:${W}px;padding-top:6px">${body}</div>` };
}
const list = (a) => a.map((s, i) => `${i + 1}. ${s}`).join('\n');
const SO = 'Så gör ni', LAS = 'Läs högt, rad för rad', FACIT = 'Facit';
/** what a mode returns: the child's page, the key, the teacher's page */
const page = (title, html, meta, parts) => ({ html, meta, extraPages: [teacher(title, parts)] });

/* ---------------------------------------------------------------- the render check */
function svkVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-"]');
  if (!R) return ['no sv-lit-k root'];
  const rect = (e) => e.getBoundingClientRect();
  R.querySelectorAll('img').forEach((im) => { if (im.closest('[data-svk-panel]')) return; if (rect(im).width < 50) f.push(`a picture ${Math.round(rect(im).width)} px wide`); });
  R.querySelectorAll('[data-vk-row][data-vk-need]').forEach((r) => { const n = r.querySelectorAll('[data-vk-right]').length; if (n !== Number(r.dataset.vkNeed)) f.push(`row ${r.dataset.vkRow}: ${n} right answers for ${r.dataset.vkNeed}`); });
  const pics = [...R.querySelectorAll('[data-vk-opt] img, [data-vk-look] img')].filter((e) => !e.closest('[data-svk-panel]') && !e.hasAttribute('data-svk-again')).map((e) => e.getAttribute('data-vk-pic'));
  const dup = pics.find((p, i) => pics.indexOf(p) !== i); if (dup) f.push('a picture twice: ' + dup);
  const nums = [...R.querySelectorAll('[data-vk-row]')].map((r) => r.dataset.vkRow);
  if (new Set(nums).size !== nums.length) f.push('a row number twice');
  R.querySelectorAll('[data-svk-table]').forEach((t) => { const heads = [...t.querySelectorAll('[data-svk-col]')]; t.querySelectorAll('[data-vk-row]').forEach((r) => { const opts = [...r.querySelectorAll('[data-vk-opt]')]; if (opts.length !== heads.length) f.push('a table row with ' + opts.length + ' rings under ' + heads.length + ' columns'); else opts.forEach((o, j) => { const a = rect(o), h = rect(heads[j]); if (Math.abs((a.left + a.right) / 2 - (h.left + h.right) / 2) > 3) f.push('a ring not under its column'); }); }); });
  R.querySelectorAll('.vk-draw').forEach((d) => { const b = rect(d); if (b.height < 90 || b.width < 120) f.push(`a drawing box ${Math.round(b.width)} x ${Math.round(b.height)}`); });
  const AP = document.querySelector('[data-lcs-extra-page] [data-vk-adultpage]');
  if (!AP) f.push('no page for the teacher');
  else {
    AP.querySelectorAll('[data-vk-adult]').forEach((e) => { const px = parseFloat(getComputedStyle(e).fontSize); if (px < 14.6) f.push(`a teacher text set in ${px} px (11 pt is 14.7 px)`); });
    const pg = AP.closest('[data-lcs-extra-page]'), foot = pg.querySelector('.ws-foot'); if (foot && rect(AP).bottom > rect(foot).top - 2) f.push(`the teacher page runs into its footer (${Math.round(rect(AP).bottom - rect(foot).top)} px)`);
  }
  if (R.querySelector('[data-vk-adult]')) f.push('a teacher text on the child\'s page');
  R.querySelectorAll('.vk-label, .vk-small, .vk-word').forEach((t) => { const a = rect(t), b = rect(t.parentElement); if (a.right > b.right + 1 || a.left < b.left - 1) f.push('a word leaves its box: ' + t.textContent.slice(0, 30)); });
  return f;
}
const verify = async (p) => [].concat(await p.evaluate(DK.dkVerifyInPage), await p.evaluate(svkVerifyInPage));
const levelSetWords = (meta) => Object.entries(meta).filter(([k]) => !['mode', 'level', 'native'].includes(k)).flatMap(([k, v]) => [].concat(v).map((x) => k + ':' + x));
/** the page of a mode: MODES[mode](level, rng, ctx) */
function buildMode(mode, fn, lv, ctx) {
  const level = Number(lv) || 2, out = fn(level, ctx.rng, ctx);
  return { bodyHtml: `<style>${DK.CSS}${CSS}</style><div class="dk-root" data-ws-content data-dk="svk-${mode}" data-vk-level="${level}" style="gap:12px">${out.html}</div>`, meta: { mode, level, ...out.meta }, extraPages: out.extraPages };
}

module.exports = { T, W, ART, ICON, esc, img, pic, isArt, DRAW, cell, num, label, small, word, svgBox, line, rowsZone, dot, box, places, take, tries, deal, spots, seats, sorted, pairRng, fresh, makeRng, noOf, deranged, queue, pairOf, signsFor, leadSign, signSay, brk, notInOrder, nth, orders, optCell, withRight, rows, leadPic, leadPair, table, draw, drawRow, NUMW, numSign, numOpts, thumb, face, teacher, list, SO, LAS, FACIT, page, verify, svkVerifyInPage, levelSetWords, buildMode, keyOf };
