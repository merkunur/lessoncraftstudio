/**
 * _fi-math-1-kit.js: the page kit of batch fi-math-1 (Daily Teaching System, 2026-12-24): Finnish matematiikka of esiopetus and
 * 1. luokka and the ajattelutaidot of esiopetus to 3. luokka. Every word of a page stands in its page file (_fi-math-1-*.js).
 *
 * Two kinds of page. Esiopetus: rows() with a sign at the head of each row (tähti, pilvi …), the adult reads aloud what stands on
 * the page "Opettajalle". Grades: numbered parts with a), b) … Both are built by the same calls that write the key of the teacher,
 * so the key can never differ from the page.
 *
 * What the gate reads (qa/verify-fi-math-1.js):
 *   data-fy-item    a closed question: options data-fy-opt with data-fy-right="1|0", data-fy-need = how many are right
 *   data-fy-key     what belongs in a box; data-fy-free = the child's own answer
 *   data-fy-line    a printed calculation: with its keys filled in it is true
 *   data-fy-fact    what the drawing or the sentence says, as JSON: the gate works the answer out again from it
 */
'use strict';
const T = require('../../../primitives/_tokens.js').color;
const { makeRng } = require('../../../lib/rng.js');
const W = 675, NB = '\u00a0';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** drawings of the sibling batches, only imported */
const A = new Proxy({}, { get: (_, k) => require('./_nl-math-gaps-art.js')[k] });
const D = new Proxy({}, { get: (_, k) => require('../fr-math-gaps-art.js')[k] });
const D4 = new Proxy({}, { get: (_, k) => require('../math-de-c4-art.js')[k] });
const SK = new Proxy({}, { get: (_, k) => require('./_sv-lit-k-art2.js')[k] });
const SP = new Proxy({}, { get: (_, k) => require('./_sv-p-themes-art.js')[k] });
const SW = new Proxy({}, { get: (_, k) => require('./_sv-world-k-kit.js')[k] });

/** a calculation, a number and its unit stay on one line */
const tie = (s) => String(s).replace(/(\d|…|\?) ([+−·:=<>]) (?=[\d…?])/g, `$1${NB}$2${NB}`)
  .replace(/(\d|…) (?=(?:€|cm|m|senttimetri|metri|euro|ruutu|askel|kuutio|palikka)(?![A-Za-zåäöÅÄÖ]{0,1}[\d]))/g, `$1${NB}`).replace(/(\d) (?=000\b)/g, `$1${NB}`);
const up = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ the page that is being built */
let P = null;
const page = () => P;
const SIGNS = { stjarna: 'Tähtirivi', moln: 'Pilvirivi', hjarta: 'Sydänrivi', boll: 'Pallorivi', vlag: 'Lippurivi', mane: 'Kuurivi' };
const start = (def, level, ctx) => {
  const v = Math.max(1, Number(ctx.seedVariant || ctx.variant || 1));
  P = { def, level, v, mode: def.mode, rng: makeRng(`fy|${def.mode}|${level}|${v}`), part: 0, lab: '', keys: [], says: [], printed: [], signs: null, sg: 0 };
  P.signs = makeRng(`fy|sg|${def.mode}|${level}|${v}`).shuffle(Object.keys(SIGNS)); return P;
};
const note = (text) => { if (text) P.keys.push([P.part, P.lab, tie(text)]); };
const say = (text) => { if (text) P.says.push([P.part, P.lab, tie(text)]); };

const CSS = `.fy{font-family:'Nunito',sans-serif;color:${T.ink};width:${W}px;flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-between;gap:13px;box-sizing:border-box;padding-bottom:6px}
.fy-t{font-weight:700;font-size:18px;line-height:24px}
.fy-h{display:flex;align-items:center;gap:9px;font-weight:800;font-size:18px;line-height:23px}
.fy-n{width:28px;height:28px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:28px;text-align:center;flex-shrink:0}
.fy-l{font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:24px;color:${T.teal};min-width:24px;flex-shrink:0}
.fy-c{box-sizing:border-box;background:#FFFFFF;border:2px solid ${T.grid};border-radius:12px;padding:8px 12px;display:flex;align-items:center;gap:10px}
.fy-b{box-sizing:border-box;display:inline-block;border:2.2px solid ${T.ink};border-radius:8px;background:#FFFFFF;vertical-align:middle;flex-shrink:0}
.fy-s{display:flex;flex-direction:column;gap:9px}
.fy-w{border-bottom:2px solid ${T.inkSoft};height:36px;font-weight:700;font-size:18px;line-height:34px}
.fy-r{box-sizing:border-box;background:${T.cream};border:2px solid ${T.creamDeep};border-radius:12px;padding:9px 14px;font-weight:700;font-size:18px;line-height:25px}
.fy-o{box-sizing:border-box;border:2px solid ${T.grid};border-radius:14px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;line-height:0}
.fy-p{box-sizing:border-box;border:2px solid ${T.grid};border-radius:18px;background:#FFFFFF;padding:5px 14px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
.fy-row{box-sizing:border-box;border:2.5px solid ${T.tealSoft};border-radius:16px;background:#F4FAF9;padding:8px;display:flex;gap:10px;align-items:stretch}
.fy-draw{box-sizing:border-box;border:2.4px dashed ${T.coral};border-radius:14px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden}`;

/* ------------------------------------------------------------------ parts of a grade page */
const part = (title, f, o = {}) => { P.part++; P.lab = ''; if (title) P.printed.push(title); const n = P.part, inner = [].concat(f()).filter(Boolean).join(''); P.lab = ''; return `<div class="fy-s" data-fy-part="${n}"${o.gap ? ` style="gap:${o.gap}px"` : ''}>${title ? `<div class="fy-h"><span class="fy-n">${n}</span><span data-fy-box style="max-width:${W - 40}px">${esc(tie(title))}</span></div>` : ''}${inner}</div>`; };
const abc = (i) => 'abcdefghijkl'[i] + ')';
const lab = (i) => { P.lab = abc(i); return `<span class="fy-l">${abc(i)}</span>`; };
const card = (html, o = {}) => `<div class="fy-c" data-fy-box${o.attr ? ' ' + o.attr : ''} style="${o.w ? `width:${o.w}px;` : ''}${o.h ? `min-height:${o.h}px;` : ''}${o.st || ''}">${html}</div>`;
const cols = (list, n, gap = 9) => `<div style="display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:${gap}px;width:${W}px">${list.join('')}</div>`;
const col = (list, gap = 6, st = '') => `<div style="display:flex;flex-direction:column;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const row = (list, gap = 10, st = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const text = (s, o = {}) => { P.printed.push(s); return `<div class="fy-t" data-fy-box style="${o.w ? `width:${o.w}px;` : ''}${o.fs ? `font-size:${o.fs}px;line-height:${Math.round(o.fs * 1.33)}px;` : ''}${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
const read = (s, o = {}) => { P.printed.push(s); return `<div class="fy-r" data-fy-box style="width:${o.w || W}px;${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
const fact = (o) => (o === undefined ? '' : ` data-fy-fact="${esc(JSON.stringify(o))}"`);
/** an answer box; key null = the child's own answer */
const box = (key, o = {}) => `<span class="fy-b" data-fy-box ${key === null ? 'data-fy-free="1"' : `data-fy-key="${esc(key)}"`}${fact(o.fact)} style="width:${o.w || Math.max(46, 24 + String(key === null ? '' : key).length * 13)}px;height:${o.h || 36}px${o.round ? ';border-radius:50%' : ''}"></span>`;
/** '7 + 3 = [10]': the boxes in square brackets; with the keys in it is true; [?] = the child's own number */
function eq(s, o = {}) {
  P.printed.push(s.replace(/\[[^\]]*\]/g, '…')); if (!o.nokey) note(s.replace(/[[\]]/g, ''));
  const fs = o.fs || 21;
  return `<span ${o.plain ? 'data-fy-plain' : 'data-fy-line'}="${esc(s.replace(/[[\]]/g, ''))}" data-fy-box${fact(o.fact)} style="display:inline-flex;align-items:center;gap:5px;white-space:pre;font-weight:700;font-size:${fs}px;line-height:${fs + 6}px">${s.split(/(\[[^\]]*\])/).filter((b) => b.trim()).map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? box(m[1] === '?' ? null : m[1], /^[+−]$/.test(m[1]) ? { w: 34, h: 34, round: 1 } : { w: o.w, h: o.h }) : `<span>${esc(b.trim()).replace(/ /g, NB)}</span>`; }).join('')}</span>`;
}
/** options to circle in a grade page (text); right = the text of the right one or a list of them */
function choice(opts, right, o = {}) {
  const R = [].concat(right); if (new Set(opts).size !== opts.length || R.some((r) => !opts.includes(r))) throw new Error('fi-math-1: options ' + JSON.stringify(opts) + ' / ' + right);
  P.printed.push(...opts); if (!o.nokey) note(o.key || R.join(', '));
  return `<div data-fy-item="${esc(o.id || 'q')}" data-fy-need="${R.length}"${fact(o.fact)} style="display:flex;${o.stack ? 'flex-direction:column;align-items:flex-start;gap:6px' : `flex-wrap:wrap;gap:6px ${o.gap || 12}px`}">${opts.map((x) => `<span class="fy-p" data-fy-opt="${esc(x)}" data-fy-right="${R.includes(x) ? 1 : 0}" data-fy-box style="font-size:${o.fs || 18}px;line-height:${Math.round((o.fs || 18) * 1.3)}px${o.minW ? `;min-width:${o.minW}px` : ''}">${esc(tie(x))}</span>`).join('')}</div>`;
}
/** options that are pictures: [{ w, right, html }] */
function pics(opts, o = {}) {
  if (!o.nokey) note(o.key || opts.filter((x) => x.right).map((x) => x.w).join(', '));
  return `<div data-fy-item="${esc(o.id || 'q')}" data-fy-need="${opts.filter((x) => x.right).length}"${fact(o.fact)} style="display:flex;gap:${o.gap || 9}px;${o.st || ''}">${opts.map((x) => `<div class="fy-o" data-fy-opt="${esc(x.w)}" data-fy-right="${x.right ? 1 : 0}" data-fy-box style="${o.w ? `width:${o.w}px` : 'flex:1 1 0'};height:${o.h || 90}px;padding:3px;gap:3px">${x.html}</div>`).join('')}</div>`;
}
const lines = (n, starter, what, w = W, h = 36) => { if (starter) P.printed.push(starter); if (what) note(what); return `<div data-fy-write="${n}" style="width:${w}px;display:flex;flex-direction:column;gap:2px">${Array.from({ length: n }, (_, i) => `<div class="fy-w" style="height:${h}px;line-height:${h - 2}px">${i === 0 && starter ? esc(starter) : ''}</div>`).join('')}</div>`; };
/** an empty place to draw in */
const draw = (w, h, inner = '', o = {}) => `<div class="fy-draw" data-fy-box data-fy-draw="1" style="width:${w}px;height:${h}px;${o.st || ''}">${inner}</div>`;
const svg = (w, h, inner, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${o.px || w}" height="${o.px ? Math.round(o.px * h / w) : h}" viewBox="0 0 ${w} ${h}" data-lcs-prim="sk-art" data-fy-box style="display:block;flex-shrink:0"${o.attr || ''}${fact(o.fact)}>${inner}</svg>`;
const tx = (x, y, s, fs, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-family="${o.f || 'Nunito'}" font-weight="${o.b || 800}" font-size="${fs}" fill="${o.c || T.ink}">${esc(s)}</text>`;
const flex = (inner, gap = 8, st = '') => `<div style="display:flex;align-items:center;justify-content:center;gap:${gap}px;line-height:0;${st}">${[].concat(inner).join('')}</div>`;
const colm = (inner, gap = 6, st = '') => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${gap}px;line-height:0;${st}">${[].concat(inner).join('')}</div>`;

/* ------------------------------------------------------------------ rows of an esiopetus page */
const signHtml = (id, px) => (id === 'vlag' ? A.vlag(px) : SK.rowSign(id, px));
/**
 * list: [{ say, key?, lead?: (w, h) => html, opts?: [{ w, right, html: (w, h) => html }], tail?: (w, h) => html, fact? }]
 * o: { avail, leadW, optW, gap, max }. The sign, what is read aloud and the key belong together.
 */
function rows(list, o = {}) {
  const n = list.length, gap = o.gap === undefined ? 11 : o.gap, h = Math.min(o.max || 999, Math.floor(((o.avail || 690) - (n - 1) * gap) / n)), leadW = o.leadW || 0, keep = P.lab;
  const html = `<div data-fy-rows="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${list.map((r) => {
    const sg = P.signs[P.sg++]; if (!sg) throw new Error('fi-math-1: more than six rows'); P.lab = SIGNS[sg];
    const opts = r.opts || [], k = opts.length, lw = r.leadW === undefined ? leadW : r.leadW, room = W - 21 - 54 - 10 - (lw ? lw + 10 : 0), ow = o.optW || Math.floor((room - (k - 1) * 10) / Math.max(1, k)), ih = h - 21, oh = Math.min(ih, o.optH || ih);
    if (r.say) say(r.say); note(r.key || opts.filter((x) => x.right).map((x) => x.w).join(', '));
    return `<div class="fy-row" ${k ? `data-fy-item="row" data-fy-need="${opts.filter((x) => x.right).length}"` : 'data-fy-task="1"'} data-fy-say="${esc(r.say || '')}"${fact(r.fact)} style="height:${h}px"><div style="width:54px;flex-shrink:0;display:flex;align-items:center;justify-content:center"><div data-fy-sign="${sg}" style="line-height:0">${signHtml(sg, 48)}</div></div>` +
      (lw ? `<div data-fy-lead="1" style="width:${lw}px;flex-shrink:0;display:flex;align-items:center;justify-content:center;line-height:0">${r.lead ? r.lead(lw, ih) : ''}</div>` : '') +
      opts.map((x) => `<div class="fy-o" data-fy-opt="${esc(x.w)}" data-fy-right="${x.right ? 1 : 0}" style="${o.optW ? `width:${ow}px;flex-shrink:0` : 'flex:1 1 0'};${oh < ih ? `height:${oh}px;align-self:center;` : ''}flex-direction:column;gap:4px;padding:3px">${x.html(ow - 12, oh - 10)}</div>`).join('') +
      (r.tail ? `<div style="flex:1 1 0;display:flex;align-items:center;justify-content:center;line-height:0;gap:10px">${r.tail(room, ih)}</div>` : '') + '</div>';
  }).join('')}</div>`;
  P.lab = keep; return html;
}
/** the picture the whole page looks at */
const look = (html, h, o = {}) => `<div data-fy-box${fact(o.fact)} style="box-sizing:border-box;width:${o.w || W}px;height:${h}px;background:${T.cream};border:2px solid ${T.creamDeep};border-radius:14px;display:flex;align-items:center;justify-content:center;gap:${o.gap || 14}px;padding:6px 10px;line-height:0;flex-shrink:0">${html}</div>`;
const num = (n, px, o = {}) => A.num(n, px, o).replace('data-nlg-num', 'data-fy-num');
const nOpt = (v, right, k = 0.68) => ({ w: String(v), right, html: (w, h) => num(v, Math.min(w, h, 90), { k }) });
const src = (p) => A.src(p);
const pic = (p, px, st = '') => (/^nlg:/.test(p) ? A.ding(p.slice(4), px) : `<img class="ws-icon" src="${src(p)}" alt="" data-fy-pic="${p}" style="width:${Math.floor(px)}px;height:${Math.floor(px)}px;object-fit:contain;display:block;flex-shrink:0;${st}">`);
const pOpt = (p, w0, right, max = 130) => ({ w: w0, right, html: (w, h) => pic(p, Math.min(w, h, max)) });
const dOpt = (w0, right, f) => ({ w: w0, right, html: f });
const thumb = (up1, px) => SW.THUMBS[up1 ? 0 : 1][1](px);
const thumbs = (yes, words = ['peukku ylös', 'peukku alas']) => [0, 1].map((j) => ({ w: words[j], right: (yes ? 0 : 1) === j, html: (w, h) => thumb(j === 0, Math.min(w, h, 72)) }));
/** the children of the class: one drawn child has one name on every page (the eight portraits of _sv-lit-k-art.js) */
const KIDS = [['Eeli', 'Eelin', 'Eelillä', 'Eelille'], ['Omar', 'Omarin', 'Omarilla', 'Omarille'], ['Helmi', 'Helmin', 'Helmillä', 'Helmille'], ['Venla', 'Venlan', 'Venlalla', 'Venlalle'], ['Aino', 'Ainon', 'Ainolla', 'Ainolle'], ['Leo', 'Leon', 'Leolla', 'Leolle'], ['Amina', 'Aminan', 'Aminalla', 'Aminalle'], ['Onni', 'Onnin', 'Onnilla', 'Onnille']];
const kid = (i, px) => SW.portrait(i, px).replace('<svg', `<svg data-fy-kid="${i}"`);

/* ------------------------------------------------------------------ choosing */
const ri = (a, b) => P.rng.int(a, b);
const pick = (l) => P.rng.pick(l);
const mix = (l) => P.rng.shuffle(l.slice());
const seat = (right, wrong, at) => { const a = wrong.slice(); a.splice(at, 0, right); return a; };
function until(f, what = '') { for (let i = 0; i < 20000; i++) { const x = f(i); if (x !== null && x !== undefined && x !== false) return x; } throw new Error(`fi-math-1 ${P.mode}: no draw ${what}`); }
/** n different things of f(); key(x) says what must differ (a list: none of them twice) */
function many(n, f, key = JSON.stringify) { const out = [], seen = new Set(); until(() => { const x = f(out.length); if (x === null || x === undefined || x === false) return null; const k = [].concat(key(x)); if (k.some((q) => seen.has(q))) return null; k.forEach((q) => seen.add(q)); out.push(x); return out.length === n || null; }, 'of ' + n); return out; }
/** where copy i begins in a list of n when every copy takes k: one further on after each full round, so the groups do not come back */
const startAt = (i, k, n) => { let a = n, b = k; while (b) [a, b] = [b, a % b]; return (i * k + (a > 1 ? Math.floor(i / (n / a)) : 0)) % n; };
/** k of a list for this copy: the copies of a level share as little as the length of the list allows; lv false = the same walk on every level */
function deal(list, k, salt, lv = true) { const L = makeRng(`fy|${P.mode}|${salt}`).shuffle(list.slice()), n = L.length, at = startAt((lv ? P.level * 5 : 0) + P.v - 1, k, n); if (n < k) throw new Error(`fi-math-1 ${P.mode}: list too short: ${salt}`); return Array.from({ length: k }, (_, i) => L[(at + i) % n]); }
/** n of ALL possible tasks for this copy, one per key: the copies of a level walk on through the same shuffled list, so they meet the same task as late as possible */
function walk(list, n, salt, key = JSON.stringify, seen = new Set()) { const L = makeRng(`fy|${P.mode}|${P.level}|${salt}`).shuffle(list.slice()), at = startAt(P.v - 1, n, L.length), out = []; for (let i = 0; i < L.length && out.length < n; i++) { const x = L[(at + i) % L.length], k = [].concat(key(x)); if (k.some((q) => seen.has(q))) continue; k.forEach((q) => seen.add(q)); out.push(x); } if (out.length < n) throw new Error(`fi-math-1 ${P.mode}: list too short: ${salt}`); return out; }
/** all pairs a..b x c..d that fit */
const grid2 = (a, b, c, d, f = () => true) => { const L = []; for (let x = a; x <= b; x++) for (let y = c; y <= d; y++) if (f(x, y)) L.push([x, y]); return L; };
const _tup = new Map();
/** where the right answer sits in n rows of k: never a pattern, never the same on neighbouring copies, evenly over all copies */
function spots(n, k, salt = '') {
  const id = [P.mode, P.level, n, k, salt].join('|');
  if (!_tup.has(id)) { const L = []; for (let m = 0; m < k ** n; m++) { const a = Array.from({ length: n }, (_, i) => Math.floor(m / k ** i) % k), c = Array.from({ length: k }, (_, x) => a.filter((q) => q === x).length); if (n > 1 && Math.max(...c) > Math.max(1, Math.ceil(n / k) + (n > 3 ? 1 : 0), k === 2 ? n - 1 : 0)) continue; if (n > 3 && a.every((x, i) => i < 2 || x === a[i - 2])) continue; L.push(a); } _tup.set(id, makeRng('fy|sp|' + id).shuffle(L)); }
  const L = _tup.get(id); return L[(P.v - 1) % L.length];
}
const yesNo = (n, salt = '') => spots(n, 2, 'yn' + salt).map((x) => x === 0);
/** k wrong numbers near v inside lo … hi: the right one is as often the smallest, a middle one or the largest */
function near(v, k, lo, hi, not = []) {
  const ok = (x) => x >= lo && x <= hi && x !== v && !not.includes(x), low = [1, 2, 3, 4].map((d) => v - d).filter(ok), high = [1, 2, 3, 4].map((d) => v + d).filter(ok), ways = [];
  for (let a = 0; a <= k; a++) if (low.length >= a && high.length >= k - a) ways.push(a);
  if (!ways.length) throw new Error(`fi-math-1 ${P.mode}: no wrong numbers for ${v}`);
  const a = pick(ways), take = (L, m) => mix(L.slice(0, m + 1)).slice(0, m); return mix([...take(low, a), ...take(high, k - a)]);
}
const numOpts = (v, k, at, lo, hi, not) => seat(nOpt(v, true), near(v, k - 1, lo, hi, not).map((x) => nOpt(x, false)), at);

/* ------------------------------------------------------------------ words: [picture, nominative, partitive (after 2, 3 …), genitive, elative-free plural nominative] */
const THING = {
  kapy: ['miscellaneous/pinecone', 'käpy', 'käpyä', 'kävyn', 'kävyt', 'käpyjä'], lehti: ['spring/leaf', 'lehti', 'lehteä', 'lehden', 'lehdet', 'lehtiä'], omena: ['fruits/apple', 'omena', 'omenaa', 'omenan', 'omenat', 'omenoita'],
  paaryna: ['fruits/pear', 'päärynä', 'päärynää', 'päärynän', 'päärynät', 'päärynöitä'], banaani: ['fruits/banana', 'banaani', 'banaania', 'banaanin', 'banaanit', 'banaaneja'], mansikka: ['fruits/strawberry', 'mansikka', 'mansikkaa', 'mansikan', 'mansikat', 'mansikoita'],
  porkkana: ['vegetables/carrot', 'porkkana', 'porkkanaa', 'porkkanan', 'porkkanat', 'porkkanoita'], keksi: ['At the Supermarket/cookie', 'keksi', 'keksiä', 'keksin', 'keksit', 'keksejä'], auto: ['toys/car', 'auto', 'autoa', 'auton', 'autot', 'autoja'], pallo: ['toys/ball', 'pallo', 'palloa', 'pallon', 'pallot', 'palloja'],
  kukka: ['spring/flower', 'kukka', 'kukkaa', 'kukan', 'kukat', 'kukkia'], perhonen: ['spring/butterfly', 'perhonen', 'perhosta', 'perhosen', 'perhoset', 'perhosia'], kala: ['pets/fish', 'kala', 'kalaa', 'kalan', 'kalat', 'kaloja'], tammenterho: ['miscellaneous/acorn', 'tammenterho', 'tammenterhoa', 'tammenterhon', 'tammenterhot', 'tammenterhoja'],
  tomaatti: ['vegetables/tomato', 'tomaatti', 'tomaattia', 'tomaatin', 'tomaatit', 'tomaatteja'],
  noppa: ['toys/dice', 'noppa', 'noppaa', 'nopan', 'nopat', 'noppia'], sieni: ['sachunterricht/karljohan', 'sieni', 'sientä', 'sienen', 'sienet', 'sieniä'], pipo: ['winter/hat', 'pipo', 'pipoa', 'pipon', 'pipot', 'pipoja'], kirja: ['classroom/book', 'kirja', 'kirjaa', 'kirjan', 'kirjat', 'kirjoja'],
  kyna: ['classroom/pencil', 'kynä', 'kynää', 'kynän', 'kynät', 'kyniä'], nalle: ['toys/teddy bear', 'nalle', 'nallea', 'nallen', 'nallet', 'nalleja'],
};
const n1 = (k, n) => `${n} ${n === 1 ? THING[k][1] : THING[k][2]}`;
const NUMS = ['nolla', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän', 'kymmenen', 'yksitoista', 'kaksitoista'];
/** money as Finnish pages print it: 3 €; coins and notes of the French set carry the same form */
const euro = (v, s = 1) => D.money ? (v < 5 ? D.coin(v * 100, Math.round((v === 1 ? 54 : 60) * s)) : D.note(v, Math.round(56 * s))).replace(/aria-label="[^"]*"/, `aria-label="${v} euroa"`).replace('data-fm-money', `data-fy-money="${v}" data-fm-money`) : '';
const tag = (v, w = 92) => svg(100, 52, `<path d="M20 2 H97 V49 H20 L3 26 Z" fill="#FFF3C4" stroke="#B4752A" stroke-width="2.2" stroke-linejoin="round"/><circle cx="17" cy="26" r="3.8" fill="#FFFFFF" stroke="#B4752A" stroke-width="1.8"/>` + tx(60, 36, `${v}${NB}€`, 28), { px: w, attr: ` data-fy-price="${v}"` });

/* ------------------------------------------------------------------ the page and the page of the teacher */
const HEAD = { how: 'Näin teette', need: 'Tarvitsette', say: 'Lue ääneen', key: 'Oikeat vastaukset', talk: 'Jutelkaa lisää', know: 'Hyvä tietää' };
const lst = (L) => { let last = null, multi = new Set(L.map((x) => x[0])).size > 1; const out = []; for (const [p, l, t] of L) { const id = p + '|' + l; if (id === last && l) { out[out.length - 1] += ', ' + t; continue; } if (id === last && !l && t.length < 26 && out[out.length - 1].length < 90) { out[out.length - 1] += ', ' + t; continue; } last = id; out.push(`${multi && p ? `${p}${l && l.length < 3 ? '' : '.'} ` : ''}${l ? (l.length < 3 ? l + ' ' : l + ': ') : ''}${t}`); } return out; };
/** a), b) … of one part on one line where they are short */
const flow = (L) => { const out = []; for (const s of L) { const p = out[out.length - 1], m = /^(\d )?([b-l]\) .*)$/.exec(s); if (m && p && s.length < 40 && p.length + s.length < 84 && /^(\d )?a\)/.test(p) && (!m[1] || p.startsWith(m[1]))) out[out.length - 1] += '   ' + m[2]; else out.push(s); } return out; };
function build(def, args, ctx) {
  const level = Number(args.difficulty) || 2, p = start(def, level, ctx), out = def.fn(level, p.v, p), by = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x[level] : x), j = (x) => [].concat(x || []).join('\n');
  const key = flow(lst(p.keys)), says = [].concat(out.say ? j(out.say) : [], lst(p.says)), title = def.title;
  const blocks = [['how', j(by(out.how || def.how))], ['need', j(by(out.need || def.need))], ['say', says.join('\n')], ['key', key.concat(out.key ? j(out.key) : []).join('\n')], ['talk', j(by(out.talk || def.talk))], ['know', j(by(out.know || def.know))]].filter((x) => x[1]);
  const body = blocks.map(([h, t]) => `<div data-fy-teacher="${h}" style="display:flex;flex-direction:column;gap:2px"><div data-fy-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:23px;color:${T.teal}">${HEAD[h]}</div><div data-fy-box style="font-family:'Nunito',sans-serif;font-weight:600;font-size:16px;line-height:23px;white-space:pre-line">${esc(tie(t))}</div></div>`).join('');
  return {
    bodyHtml: `<style>${CSS}</style><div class="fy" data-ws-content data-fy="${def.mode}" data-fy-level="${level}" lang="fi">${[].concat(out.html).join('')}</div>`,
    extraPages: [{ title: 'Opettajalle: ' + title.replace(/ /g, NB).replace(title.length > 48 ? /([:?,])\u00a0/g : /([:?])\u00a0/g, '$1 '), bodyHtml: `<div data-fy-teacherpage="1" style="width:${W}px;padding-top:8px;display:flex;flex-direction:column;gap:11px">${body}</div>` }],
    meta: { mode: 'fy-' + def.mode, level, key, say: says, words: [...new Set(key.concat(p.printed.filter(Boolean)))] },
  };
}

/* ------------------------------------------------------------------ the check of a rendered page */
function inPage() {
  const f = [], R = document.querySelector('[data-fy]'); if (!R) return ['no fi-math-1 root'];
  const rect = (e) => e.getBoundingClientRect(), root = rect(R), kids = [...R.children].filter((e) => e.tagName !== 'STYLE');
  const used = kids.reduce((a, e) => a + rect(e).height, 0) + (kids.length - 1) * 13, last = Math.max(...kids.map((e) => rect(e).bottom)), foot = document.querySelector('.ws-foot');
  if (foot && last > rect(foot).top - 2) f.push(`the page runs into its footer (${Math.round(used)} px)`);
  if (used < 590) f.push(`the page fills only ${Math.round(used)} px`);
  R.querySelectorAll('[data-fy-box]').forEach((e) => { const b = rect(e); if (b.right > root.right + 1.5 || b.left < root.left - 1.5) f.push('runs out of the page: ' + (e.textContent || e.tagName).slice(0, 40)); if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && e.tagName !== 'svg') f.push('text wider than its box: ' + e.textContent.slice(0, 40)); });
  R.querySelectorAll('.fy-c, .fy-row, .fy-o, .fy-draw').forEach((c) => { const b = rect(c); c.querySelectorAll('*').forEach((e) => { if (e.closest('svg') && e.tagName !== 'svg') return; const q = rect(e); if (q.width && (q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5)) f.push('leaves its card: ' + (e.textContent.slice(0, 30) || e.tagName + ' ' + (e.dataset.fyPic || '')) + ` ${Math.round(q.width)}x${Math.round(q.height)} in ${Math.round(b.width)}x${Math.round(b.height)}`); }); });
  R.querySelectorAll('.fy-row').forEach((r) => [...r.children].forEach((c, i, a) => { if (i && rect(c).left < rect(a[i - 1]).right - 1) f.push('two parts of a row overlap'); [...c.children].forEach((x) => { if (rect(x).width > rect(c).width + 2) f.push(`too wide for its place in the row: ${Math.round(rect(x).width)} in ${Math.round(rect(c).width)}`); }); }));
  R.querySelectorAll('img').forEach((i) => { if (rect(i).width < 24) f.push('a picture ' + Math.round(rect(i).width) + ' px wide'); });
  const sg = [...R.querySelectorAll('[data-fy-sign]')].map((e) => e.dataset.fySign); if (new Set(sg).size !== sg.length) f.push('a sign twice');
  R.querySelectorAll('svg').forEach((s) => { const b = rect(s); s.querySelectorAll('text').forEach((t) => { const q = rect(t); if (q.left < b.left - 1.5 || q.right > b.right + 1.5 || q.top < b.top - 4 || q.bottom > b.bottom + 4) f.push('a label cut at the edge of its drawing: ' + t.textContent); }); });
  document.querySelectorAll('[data-fy-teacherpage]').forEach((t) => { const pg = t.closest('.ws-page') || t.closest('[data-lcs-extra-page]'), ft = pg && pg.querySelector('.ws-foot'); if (ft && rect(t).bottom > rect(ft).top - 2) f.push(`the teacher page is too long by ${Math.round(rect(t).bottom - rect(ft).top)} px`); });
  if (/undefined|NaN|\[object/.test(document.body.innerText + R.innerHTML)) f.push('a hole in the text');
  return [...new Set(f)];
}
const verify = (p) => p.evaluate(inPage);
const levelSetWords = (meta) => (meta && meta.words) || [];
/** an entry of the native file: age = the class of the Finnish page, goal = what the child learns to do */
const entry = (def, age, goal) => ({
  build: (args, ctx) => build(def, args, ctx), verify, levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fi: age }, skillSentence: { ...(spec.skillSentence || {}), fi: { full: goal, short: goal } } }),
});
module.exports = { walk, grid2, T, W, NB, esc, tie, up, A, D, D4, SK, SP, SW, makeRng, page, note, say, part, abc, lab, card, cols, col, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, rows, look, num, nOpt, src, pic, pOpt, dOpt, thumb, thumbs, KIDS, kid, ri, pick, mix, seat, until, many, deal, spots, yesNo, near, numOpts, THING, n1, NUMS, euro, tag, build, verify, levelSetWords, entry, SIGNS };
