/**
 * _nl-math-gaps-kit.js: the kit of batch nl-math-gaps, rekenen for groep 1-2 (children of 4 to 6; Daily Teaching System,
 * 2026-12-22). It stands on the kits of the Swedish year before school (_sv-world-k-kit.js, _sv-p-themes-kit.js, only imported);
 * everything an adult reads is Dutch and stands here or in the page files.
 *
 * A page has at most six things to do. The child does not read: every row begins with a sign (ster, wolk, hart …) the adult can
 * name, and the adult reads aloud what stands on the page "Voor de leerkracht". Closed rows carry data-vk-row / data-vk-need /
 * data-vk-right (data-vk-order for numbering), so the gate reads the answers off the page (qa/verify-nl-math-gaps.js).
 * Everything is worked out from the number of the copy (ctx.seedVariant), so five copies of a level are five different pages.
 */
'use strict';
const P = require('./_sv-p-themes-kit.js');
const A = require('./_nl-math-gaps-art.js');
const { T, W, esc, cell, optCell } = P;
const BASE = P.BASE;
const NB = '\u00a0';

/* ---------------------------------------------------------------- signs, names, things */
/** no leaf among the signs: "het blad" is also the page itself and a thing on some pages (native review, 2026-12-22); the flag took its place */
const SIGNW = { stjarna: 'de ster', moln: 'de wolk', hjarta: 'het hart', boll: 'de bal', vlag: 'de vlag', mane: 'de maan' };
/** the children of the class: one drawn child has ONE name on every page (native review, 2026-12-22). The order is that of the
 *  eight portraits of _sv-lit-k-art.js LOOKS; a name is never drawn by lot for a child that stands on the page (kidName). */
const KLAS = [['Sem', 'j'], ['Omar', 'j'], ['Lotte', 'm'], ['Zoë', 'm'], ['Fenna', 'm'], ['Amir', 'j'], ['Yara', 'm'], ['Milan', 'j']];
const kidNo = (v) => ((v % KLAS.length) + KLAS.length) % KLAS.length, kidName = (v) => KLAS[kidNo(v)][0];
const NAMES = KLAS.map((k) => k[0]);
/** picture, one of it, more of it */
const DING = {
  appel: ['fruits/apple', 'appel', 'appels'], peer: ['fruits/pear', 'peer', 'peren'], banaan: ['fruits/banana', 'banaan', 'bananen'], aardbei: ['fruits/strawberry', 'aardbei', 'aardbeien'], sinaasappel: ['fruits/orange', 'sinaasappel', 'sinaasappels'],
  wortel: ['vegetables/carrot', 'wortel', 'wortels'], tomaat: ['vegetables/tomato', 'tomaat', 'tomaten'], koekje: ['At the Supermarket/cookie', 'koekje', 'koekjes'], auto: ['toys/car', 'auto', 'auto’s'], bal: ['toys/ball', 'bal', 'ballen'],
  bloem: ['spring/flower', 'bloem', 'bloemen'], vlinder: ['spring/butterfly', 'vlinder', 'vlinders'], vis: ['pets/fish', 'vis', 'vissen'], blad: ['spring/leaf', 'blad', 'bladeren'], eikel: ['miscellaneous/acorn', 'eikel', 'eikels'], dennenappel: ['miscellaneous/pinecone', 'dennenappel', 'dennenappels'],
  dobbelsteen: ['toys/dice', 'dobbelsteen', 'dobbelstenen'], paddenstoel: ['vegetables/mushroom', 'paddenstoel', 'paddenstoelen'], champignon: ['vegetables/mushroom', 'champignon', 'champignons'], muts: ['winter/hat', 'muts', 'mutsen'], pannenkoek: ['breakfast/pancake', 'pannenkoek', 'pannenkoeken'], tulp: ['spring/tulip', 'tulp', 'tulpen'], boek: ['classroom/book', 'boek', 'boeken'],
};
const pl = (d, n) => (n === 1 ? DING[d][1] : DING[d][2]);
const up = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- chance that belongs to the copy */
/** no.: the copy of the level, 1 … */
const no = (ctx) => P.noOf(ctx);
const rngOf = (mode, lv, ctx, salt = '') => P.makeRng(`nlg|${mode}|${lv}|${no(ctx)}|${salt}`);
/** copy after copy the next k of a list in a fixed mixed order: a list of 2k and more keeps neighbouring copies apart */
function walk(list, k, ctx, salt, step = k) { const L = P.makeRng('nlg|walk|' + salt).shuffle(list.slice()), n = L.length, v = no(ctx) - 1, at = (v * step + Math.floor((v * step) / n)) % n; if (n < k) throw new Error('nl-math-gaps: the list ' + salt + ' is too short'); return Array.from({ length: k }, (_, i) => L[(at + i) % n]); }
const nthOf = (l, ctx) => P.nth(l, ctx);
const one = (list, ctx, salt = '') => walk(list, 1, ctx, salt || list.length + 'x')[0];
/** tries f until it gives something; f returns null for a bad draw */
function until(f, what) { for (let i = 0; i < 6000; i++) { const x = f(i); if (x) return x; } throw new Error('nl-math-gaps: no draw for ' + what); }
/** n different values of f, told apart by key */
function many(n, f, key, what) { const out = [], seen = new Set(); until(() => { const x = f(out.length); if (x === null || x === undefined || seen.has(key(x))) return null; seen.add(key(x)); out.push(x); return out.length === n; }, what); return out; }
/** where the right answer sits in n rows of k: never a pattern, never the same row of places in neighbouring copies */
const spots = (n, k, ctx, key) => (n === 1 ? [P.nth(P.makeRng('nlg|one|' + key).shuffle(Array.from({ length: k }, (_, i) => i)), ctx)] : n === 2 ? P.nth(P.makeRng('nlg|two|' + key).shuffle(Array.from({ length: k * k }, (_, i) => [i % k, Math.floor(i / k)]).filter(([a, b]) => a !== b)), ctx) : k === 2 ? yesNo(n, ctx, 'two|' + key).map(Number) : n === 3 ? P.nth(P.makeRng('nlg|three|' + key).shuffle(Array.from({ length: k ** 3 }, (_, i) => [i % k, Math.floor(i / k) % k, Math.floor(i / k / k)]).filter((a) => new Set(a).size > 1)), ctx) : P.BASE.spots(n, k, ctx, 'nlg|' + key));
/** yes / no for n rows: both occur, no simple run */
const yesNo = (n, ctx, key) => { const L = []; for (let m = 1; m < 2 ** n - 1; m++) { const a = Array.from({ length: n }, (_, i) => (m >> i) & 1), t = a.filter((x, i) => i && x !== a[i - 1]).length, s = a.reduce((q, x) => q + x, 0); if (n > 3 && (t === n - 1 || s === 1 || s === n - 1)) continue; L.push(a); } return P.nth(P.makeRng('nlg|yn|' + key).shuffle(L), ctx).map((x) => !!x); };
const seat = (right, wrong, at) => { const a = wrong.slice(); a.splice(at, 0, right); return a; };

/* ---------------------------------------------------------------- rows */
const signHtml = (id, px) => (id === 'vlag' ? A.vlag(px) : BASE.ART.rowSign(id, px));
const signsOf = (n, ctx, salt, skip = []) => { const keys = Object.keys(SIGNW).filter((k) => !skip.includes(k)); return P.makeRng(`nlg|sign|${salt}|${no(ctx)}`).shuffle(keys).slice(0, n); };
/**
 * list: [{ sign?, lead?: (w, h) => html, opts: [{ w, right, order, html: (w, h) => html }], need? }]; every row in a soft frame.
 * o: { avail, leadW, first, optW (fixed width of an option), gap, max (highest row) }
 */
function rows(list, o = {}) {
  const n = list.length, gap = o.gap === undefined ? 12 : o.gap, h = Math.min(o.max || 999, Math.floor(((o.avail || 690) - (n - 1) * gap) / n)), leadW = o.leadW || 0, sgW = list.some((r) => r.sign) ? 54 : 0, first = o.first || 0;
  return `<div data-nlg-rows="1" style="display:flex;flex-direction:column;gap:${gap}px;width:${W}px">${list.map((r, i) => {
    const k = r.opts.length, room = W - 22 - (sgW ? sgW + 10 : 0) - (leadW ? leadW + 10 : 0) - (k - 1) * 10, ow = o.optW || Math.floor(room / Math.max(1, k)), ih = h - 20;
    const need = r.need === undefined ? r.opts.filter((x) => x.right).length : r.need;
    return `<div class="vk-row" data-vk-row="${i + first}" data-vk-need="${need}" style="height:${h}px;box-sizing:border-box;padding:8px;border:2.5px solid ${T.tealSoft};border-radius:16px;background:#F4FAF9;gap:10px;align-items:stretch">` +
      (sgW ? `<div style="width:${sgW}px;flex-shrink:0;display:flex;align-items:center;justify-content:center">${r.sign ? svgSign(r.sign, 50) : ''}</div>` : '') +
      (leadW ? `<div style="width:${leadW}px;flex-shrink:0;display:flex;align-items:center;justify-content:center" data-nlg-lead="1">${r.lead ? r.lead(leadW, ih) : ''}</div>` : '') +
      r.opts.map((x, j) => optCell(x.html(ow - 12, ih - 8), j, x, `${o.optW ? `width:${ow}px;flex-shrink:0` : 'flex:1 1 0'};padding:4px;flex-direction:column;gap:4px;line-height:0`)).join('') + '</div>';
  }).join('')}</div>`;
}
const svgSign = (id, px) => `<div data-nlg-sign="${id}" data-dk-box style="line-height:0;flex-shrink:0">${signHtml(id, px)}</div>`;
/** an option that is a number / a picture / a thumb */
const nOpt = (v, right, k = 0.7) => ({ w: String(v), right, html: (w, h) => A.num(v, Math.min(w, h, 92), { k }) });
const pOpt = (p, w0, right, max = 150) => ({ w: w0, right, html: (w, h) => pic(p, Math.min(w, h, max)) });
const dOpt = (w0, right, f) => ({ w: w0, right, html: f });
const thumbs = (good, words = ['duim omhoog', 'duim omlaag']) => P.THUMBS.map(([, fn], j) => ({ w: words[j], right: (good ? 0 : 1) === j, html: (w, h) => fn(Math.min(w, h, 74)) }));
/** wrong numbers near the right one, no doubles, inside lo to hi; the right one is as often the smallest, the middle or the largest of the row */
function near(R, v, k, lo, hi, not = []) {
  const ok = (x) => x >= lo && x <= hi && x !== v && !not.includes(x), lower = [1, 2, 3, 4, 5, 6].map((d) => v - d).filter(ok), upper = [1, 2, 3, 4, 5, 6].map((d) => v + d).filter(ok), ways = [];
  for (let a = 0; a <= k; a++) if (lower.length >= a && upper.length >= k - a) ways.push(a);
  if (!ways.length) throw new Error('nl-math-gaps: no wrong numbers for ' + v);
  const a = R.pick(ways), take = (L, m) => (m ? [L[0], ...R.shuffle(L.slice(1, m + 1)).slice(0, m - 1)] : []);
  return R.shuffle([...take(lower, a), ...take(upper, k - a)]);
}
const numOpts = (R, v, k, at, lo, hi, not) => seat(nOpt(v, true), near(R, v, k - 1, lo, hi, not).map((x) => nOpt(x, false)), at);

/* ---------------------------------------------------------------- other parts of a page */
const box = (html, w, h, st = '', attrs = '') => `<div data-dk-box${attrs ? ' ' + attrs : ''} style="box-sizing:border-box;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
/** what the whole page looks at (no task): soft yellow */
const look = (html, h, w = W) => box(html, w, h, `background:${T.cream};border:2px solid #F0E4CB;border-radius:14px;gap:14px;padding:6px 10px;flex-shrink:0`, 'data-nlg-look="1"');
/** a short heading for the adult between two parts, with a sign of what is done there */
const head = (s) => `<div data-dk-box style="width:${W}px;height:26px;display:flex;align-items:center"><span class="vk-label" style="font-size:19px;line-height:24px">${esc(s)}</span></div>`;
const open = (h, w = W, inner = '', st = '') => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="width:${w}px;height:${h}px;flex-shrink:0;overflow:hidden;display:flex;align-items:center;justify-content:center;${st}">${inner}</div>`;
/** a box to write a number in; key = what belongs there ('' = the child finds it out) */
const wbox = (key, w = 62, h = 62) => `<span data-dk-box data-nlg-write="${esc(String(key))}" style="box-sizing:border-box;display:block;width:${w}px;height:${h}px;border:2.6px solid ${T.ink};border-radius:9px;background:#FFFFFF;flex-shrink:0"></span>`;
/** rings to colour, open or with a key: n rings, key = how many */
const rings = (n, px = 40, key, gap = 7) => `<div${key === undefined ? ' data-nlg-open="1"' : ` data-nlg-colour="${key}" data-nlg-of="${n}"`} style="display:flex;gap:${gap}px;align-items:center;flex-wrap:wrap;justify-content:center">${Array.from({ length: n }, () => `<span class="vk-dot" data-dk-box style="width:${px}px;height:${px}px"></span>`).join('')}</div>`;
const flex = (inner, gap = 10, st = '') => `<div style="display:flex;align-items:center;justify-content:center;gap:${gap}px;line-height:0;${st}">${[].concat(inner).join('')}</div>`;
const colm = (inner, gap = 8, st = '') => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${gap}px;line-height:0;${st}">${[].concat(inner).join('')}</div>`;
/** 'nlg:emmer' … = a thing drawn here (an empty bucket, jug or pot); every other name is a picture of the library */
const pic = (p, px) => (/^nlg:/.test(p) ? A.ding(p.slice(4), px) : P.pic(p, px, true));
const kid = (v, px) => P.portrait(v, px).replace('<svg', `<svg data-nlg-kid="${kidNo(v)}"`);
/** the teacher of the class (a grown-up, clearly bigger than a child): v 0 to 2 = de juf */
const juf = (v, px) => A.juf(v, px);
/** the bear of the class: he makes mistakes, the children help him */
const BEER = 'forest creatures/bear';
const beer = (px) => pic(BEER, px);

/* ---------------------------------------------------------------- the page of the teacher */
const L = { how: 'Zo doe je het', need: 'Dit heb je nodig', say: 'Lees voor', key: 'Antwoorden', talk: 'Praat samen verder' };
function build(def, lv, ctx) {
  const level = Number(lv) || 2, R = rngOf(def.mode, level, ctx), out = def.fn(level, R, ctx);
  const by = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x[level] : x);
  // "het kleed links", not "het linker kleed"
  const lr = (a) => (Array.isArray(a) ? a.map(lr) : typeof a === 'string' ? a.replace(/\b(de|het) (linker|rechter) (\p{L}+)/gu, (m, l, k, w) => `${l} ${w} ${k === 'linker' ? 'links' : 'rechts'}`) : a); out.key = lr(out.key); out.say = lr(out.say);
  const lines = (a) => (Array.isArray(a) ? a.join('\n') : a), parts = [['how', by(out.how || def.how)], ['need', by(out.need || def.need)], ['say', lines(out.say), true], ['key', lines(out.key)], ['talk', by(out.talk || def.talk), true]].filter(([, t]) => t).map(([k, text, aloud]) => ({ label: L[k], text, aloud }));
  // the heading breaks after "Voor de leerkracht:" (and, when it is long, after its own colon or question mark), never inside a phrase
  const t = P.teacher(def.title, parts), T0 = def.title.replace(/ /g, NB), title = `Voor${NB}de${NB}leerkracht: ` + (def.title.length > 48 ? T0.replace(/([:?])\u00a0/, '$1 ') : T0);
  const b = P.buildMode('nlg-' + def.mode, () => ({ html: out.html, meta: { ...(out.meta || {}), say: [].concat(out.say || []), key: [].concat(out.key || []) }, extraPages: [{ ...t, title }] }), level, ctx);
  return b;
}
/** say-lines and key-lines of rows with a sign */
const zeg = (signs, list) => signs.map((s, i) => (list[i] ? `Rij met ${SIGNW[s]}: ${list[i]}` : '')).filter(Boolean);

/* ---------------------------------------------------------------- the render check: the kits below and this one */
function nlgVerifyInPage() {
  const f = [], R = document.querySelector('[data-dk^="svk-nlg-"]'); if (!R) return ['no nl-math-gaps root'];
  const rect = (e) => e.getBoundingClientRect(), txt = document.body.innerText;
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE').map(rect), h = Math.max(...kids.map((r) => r.bottom)) - Math.min(...kids.map((r) => r.top)); if (h < 600 || h > 745) f.push(`the page is ${Math.round(h)} px high`);
  const foot = document.querySelector('.ws-foot'); if (foot && Math.max(...kids.map((r) => r.bottom)) > rect(foot).top - 4) f.push('the page runs into its footer');
  const acts = R.querySelectorAll('[data-vk-row], [data-nlg-write], [data-nlg-colour], [data-vk-draw], [data-nlg-do]').length; if (!acts) f.push('nothing to do');
  const sg = [...R.querySelectorAll('[data-nlg-sign]')].map((e) => e.dataset.nlgSign); if (new Set(sg).size !== sg.length) f.push('a sign twice');
  R.querySelectorAll('[data-nlg-rows] > .vk-row').forEach((r) => { const b = rect(r); r.querySelectorAll('svg, img').forEach((s) => { const q = rect(s); if (q.width && (q.right > b.right + 1.5 || q.left < b.left - 1.5 || q.bottom > b.bottom + 1.5 || q.top < b.top - 1.5)) f.push(`a drawing leaves its row (${Math.round(q.width)} x ${Math.round(q.height)})`); }); [...r.children].forEach((c, i, a) => { if (i && rect(c).left < rect(a[i - 1]).right - 1.5) f.push('two parts of a row overlap'); }); });
  R.querySelectorAll('[data-nlg-lead]').forEach((c) => { const b = rect(c); [...c.querySelectorAll('svg, img')].forEach((s) => { const q = rect(s); if (q.right > b.right + 2 || q.left < b.left - 2) f.push(`the picture at the head of a row is too wide (${Math.round(q.width)} in ${Math.round(b.width)})`); }); });
  R.querySelectorAll('svg text').forEach((e) => { const s = rect(e.ownerSVGElement), b = rect(e); if (b.left < s.left - 1.5 || b.right > s.right + 1.5) f.push('a label cut at the edge of its drawing: ' + e.textContent); });
  if (/[a-zà-ÿ]'[a-zà-ÿ]|"/i.test(txt)) f.push('a straight quotation mark: ' + (txt.match(/.{0,14}(?:[a-zà-ÿ]'[a-zà-ÿ]|").{0,14}/i) || [''])[0]);
  if (/undefined|NaN|\[object/.test(txt + R.innerHTML)) f.push('a hole in the text');
  return [...new Set(f)];
}
const verify = async (p) => [].concat(await BASE.verify(p), await p.evaluate(nlgVerifyInPage));
/** def + { id, slug, exerciseType, i18n, skillSentence } → a type module */
const makeType = (o, def) => ({
  id: o.id, slug: o.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: o.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['nl'], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: o.i18n, skillSentence: o.skillSentence, ageRangeByLocale: { nl: '5-7' },
  build({ difficulty, locale }, ctx) { if (String(locale || 'en').slice(0, 2) !== 'nl') throw new Error(`${o.id}: printed in Dutch only (no ${locale} page yet)`); return build(def, difficulty, ctx); },
  levelSetWords: BASE.levelSetWords, verify,
});

module.exports = { P, A, BASE, T, W, NB, esc, SIGNW, NAMES, KLAS, kidName, juf, DING, pl, up, no, rngOf, walk, nthOf, one, until, many, spots, yesNo, seat, signsOf, rows, svgSign, nOpt, pOpt, dOpt, thumbs, near, numOpts, box, look, head, open, wbox, rings, flex, colm, pic, kid, BEER, beer, build, zeg, verify, makeType, cell, optCell, levelSetWords: BASE.levelSetWords };
