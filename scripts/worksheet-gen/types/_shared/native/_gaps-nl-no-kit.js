/**
 * _gaps-nl-no-kit.js: the small page kit of batch gaps-nl-no (Daily Teaching System, 2026-12-23): the last maths goals of the
 * Norwegian 1. and 3. trinn and of the Dutch groep 2 and 4. Every word of a page stands in its page file (_gaps-no-*.js, _gaps-nl-*.js).
 *
 * What the gate reads (qa/verify-gaps-nl-no.js):
 *   data-gn-line   a printed calculation; the boxes in it carry data-gn-key: with the keys filled in the line must be true
 *   data-gn-key    what belongs in a box (a number, a word); data-gn-free = the child's own answer, no key
 *   data-gn-item   a closed question; its options carry data-gn-opt and data-gn-right="1|0"
 *   data-gn-fact   what a drawing shows, as JSON: the gate works the key out again from it
 * The key on the teacher's page is collected from the same calls that print the boxes, so it can never differ from the page.
 */
'use strict';
const T = require('../../../primitives/_tokens.js').color, C = require('../../../primitives/_tokens.js').codeColors;
const { makeRng } = require('../../../lib/rng.js');
const W = 675, NB = '\u00a0';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ------------------------------------------------------------------ words of the frame */
const LANG = {
  no: { teacher: 'Til læreren: ', how: 'Slik gjør dere', say: 'Les høyt', key: 'Fasit', know: 'Godt å vite', own: 'elevens eget svar' },
  nl: { teacher: 'Voor de leerkracht: ', how: 'Zo doe je het', say: 'Lees voor', key: 'Antwoorden', know: 'Goed om te weten', own: 'eigen antwoord' },
};
/** a short calculation, a coordinate and a number with its unit never break at the end of a line */
const tie = (s) => String(s).replace(/(\d|…|\?) ([+−·:=≈]) (?=[\d…?])/g, `$1${NB}$2${NB}`).replace(/\((\d+), (\d+)\)/g, `($1,${NB}$2)`)
  .replace(/(\d) (?=(?:kr|kroner|euro|cm|m|ruter|vakjes|poeng|trinn)(?![a-zæøå]))/g, `$1${NB}`);

/* ------------------------------------------------------------------ the page that is being built */
let P = null;
const start = (loc, level, ctx, mode) => { P = { loc, level, v: Math.max(1, Number(ctx.seedVariant || ctx.variant || 1)), rng: ctx.rng, mode, part: 0, lab: '', keys: [], printed: [], parts: 0 }; return P; };
const page = () => P;
const note = (text) => { P.keys.push([P.part, P.lab, tie(text)]); };

const CSS = `.gn{font-family:'Nunito',sans-serif;color:${T.ink};width:${W}px;flex:1 1 auto;display:flex;flex-direction:column;justify-content:space-between;gap:14px;box-sizing:border-box;padding-bottom:8px}
.gn-t{font-weight:700;font-size:18px;line-height:24px}
.gn-h{display:flex;align-items:center;gap:9px;font-weight:800;font-size:18px;line-height:23px}
.gn-n{width:28px;height:28px;border-radius:50%;background:${T.teal};color:#FFFFFF;font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:28px;text-align:center;flex-shrink:0}
.gn-l{font-family:'Baloo 2',cursive;font-weight:700;font-size:19px;line-height:24px;color:${T.teal};min-width:24px;flex-shrink:0}
.gn-c{box-sizing:border-box;background:#FFFFFF;border:2px solid ${T.grid};border-radius:12px;padding:9px 13px;display:flex;align-items:center;gap:10px}
.gn-b{box-sizing:border-box;display:inline-block;border:2px solid ${T.ink};border-radius:7px;background:#FFFFFF;vertical-align:middle;flex-shrink:0}
.gn-s{display:flex;flex-direction:column;gap:9px;flex:1 1 auto}
.gn-s>:last-child{flex:1 1 auto}
.gn-s>.gn-v>.gn-c{flex:1 1 auto}
.gn-nat,.gn-nat .gn-s,.gn-nat .gn-s>:last-child{flex:0 0 auto}
.gn-w{border-bottom:2px solid ${T.inkSoft};height:36px;font-weight:700;font-size:18px;line-height:34px;color:${T.ink}}
.gn-r{box-sizing:border-box;background:${T.cream};border:2px solid ${T.creamDeep};border-radius:12px;padding:9px 14px;font-weight:700;font-size:18px;line-height:25px}`;

/* ------------------------------------------------------------------ parts */
/** a numbered part of the page; f() gives its content; title null = the only part, the task stands in the instruction of the page */
const part = (title, f) => { P.part++; P.lab = ''; P.printed.push(title || ''); const n = P.part, inner = f(); P.lab = ''; return `<div class="gn-s" data-gn-part="${n}">${title === null ? '' : `<div class="gn-h"><span class="gn-n">${n}</span><span data-gn-box style="max-width:${W - 40}px">${esc(tie(title))}</span></div>`}${inner}</div>`; };
const abc = (i) => 'abcdefghijkl'[i] + ')';
/** the letter of row i; everything printed after it belongs to it on the key */
const lab = (i) => { P.lab = abc(i); return `<span class="gn-l">${abc(i)}</span>`; };
/** a sign instead of a letter, for children who do not read */
const card = (html, o = {}) => `<div class="gn-c" data-gn-box style="${o.w ? `width:${o.w}px;` : ''}${o.h ? `min-height:${o.h}px;` : ''}${o.st || ''}">${html}</div>`;
const cols = (list, n, gap = 9) => `<div style="display:grid;grid-template-columns:repeat(${n},minmax(0,1fr));gap:${gap}px;width:${W}px">${list.join('')}</div>`;
const col = (list, gap = 6, st = '') => `<div class="gn-v" style="display:flex;flex-direction:column;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const row = (list, gap = 10, st = '') => `<div style="display:flex;align-items:center;gap:${gap}px;${st}">${[].concat(list).filter(Boolean).join('')}</div>`;
const text = (s, o = {}) => { P.printed.push(s); return `<div class="gn-t" data-gn-box style="${o.w ? `width:${o.w}px;` : ''}${o.fs ? `font-size:${o.fs}px;line-height:${Math.round(o.fs * 1.33)}px;` : ''}${o.st || ''}">${o.html ? s : esc(tie(s))}</div>`; };
const read = (s, o = {}) => { P.printed.push(s); return `<div class="gn-r" data-gn-box style="width:${o.w || W}px;${o.st || ''}">${esc(tie(s)).replace(/\n/g, '<br>')}</div>`; };
/** an answer box; key null = the child's own answer */
const box = (key, o = {}) => `<span class="gn-b" data-gn-box ${key === null ? 'data-gn-free="1"' : `data-gn-key="${esc(key)}"`} style="width:${o.w || Math.max(46, 24 + String(key === null ? '' : key).length * 13)}px;height:${o.h || 36}px${o.round ? ';border-radius:50%' : ''}"></span>`;
/** a line with boxes in square brackets: '34 + 34 = [68]'; with the keys filled in it is true */
function eq(s, o = {}) {
  P.printed.push(s.replace(/\[[^\]]*\]/g, '…')); if (!o.nokey) note(s.replace(/[[\]]/g, ''));
  const fs = o.fs || 21;
  return `<span ${o.plain ? 'data-gn-plain' : 'data-gn-line'}="${esc(s.replace(/[[\]]/g, ''))}" data-gn-box style="display:inline-flex;align-items:center;gap:5px;white-space:pre;font-weight:700;font-size:${fs}px;line-height:${fs + 6}px">${s.split(/(\[[^\]]*\])/).filter((b) => b.trim()).map((b) => { const m = /^\[(.*)\]$/.exec(b); return m ? box(m[1], /^[+−]$/.test(m[1]) ? { w: 32, h: 32, round: 1 } : { w: o.w, h: o.h }) : `<span>${esc(b.trim()).replace(/ /g, NB)}</span>`; }).join('')}</span>`;
}
const tick = `<svg width="24" height="24" viewBox="0 0 24 24" style="flex-shrink:0;display:block"><rect x="2" y="2" width="20" height="20" rx="5" fill="#FFFFFF" stroke="${T.ink}" stroke-width="2.2"/></svg>`;
/** options with a tick box; right = the text of the right one. opts are printed in the order given */
function choice(opts, right, o = {}) {
  if (opts.filter((x) => x === right).length !== 1 || new Set(opts).size !== opts.length) throw new Error('gaps-nl-no: options ' + JSON.stringify(opts) + ' / ' + right);
  P.printed.push(...opts); if (!o.nokey) note(o.key || right);
  return `<div data-gn-item="${esc(o.id || 'q')}"${o.fact ? ` data-gn-fact="${esc(JSON.stringify(o.fact))}"` : ''} style="display:flex;${o.stack ? 'flex-direction:column;gap:5px' : `flex-wrap:wrap;gap:6px ${o.gap || 22}px`}">${opts.map((x) => `<span data-gn-opt="${esc(x)}" data-gn-right="${x === right ? 1 : 0}" data-gn-box style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:${o.fs || 18}px;line-height:23px">${tick}<span>${esc(tie(x))}</span></span>`).join('')}</div>`;
}
/** lines to write on; what = what a good answer says (for the teacher) */
const lines = (n, starter, what, w = W) => { P.printed.push(starter || ''); if (what) note(what); return `<div data-gn-write="${n}" style="width:${w}px;display:flex;flex-direction:column;gap:2px">${Array.from({ length: n }, (_, i) => `<div class="gn-w">${i === 0 && starter ? esc(starter) : ''}</div>`).join('')}</div>`; };
const svg = (w, h, inner, o = {}) => `<svg xmlns="http://www.w3.org/2000/svg" width="${o.px || w}" height="${o.py || (o.px ? Math.round(o.px * h / w) : h)}" viewBox="0 0 ${w} ${h}" data-gn-box style="display:block;flex-shrink:0"${o.attr || ''}>${inner}</svg>`;
const tx = (x, y, s, fs, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-family="${o.f || 'Nunito'}" font-weight="${o.b || 800}" font-size="${fs}" fill="${o.c || T.ink}">${esc(s)}</text>`;

/* ------------------------------------------------------------------ choosing */
const ri = (a, b) => P.rng.int(a, b);
/** n different things of f(); key says what must differ */
function many(n, f, key = JSON.stringify) { const out = [], seen = new Set(); for (let i = 0; i < 20000 && out.length < n; i++) { const x = f(out.length); if (x === null || x === undefined) continue; const k = [].concat(key(x)); if (k.some((q) => seen.has(q))) continue; k.forEach((q) => seen.add(q)); out.push(x); } if (out.length < n) throw new Error('gaps-nl-no: no draw'); return out; }
/** k of a list for this copy: five copies in a row share as little as the length of the list allows */
function deal(list, k, salt) { const L = makeRng(`gn|${P.mode}|${salt}`).shuffle(list), n = L.length, at = ((P.level * 5 + P.v - 1) * k) % n; if (n < k) throw new Error('gaps-nl-no: list too short: ' + salt); return Array.from({ length: k }, (_, i) => L[(at + i) % n]); }
/** the place of the right answer in row i of this copy: never the same on neighbouring copies, evenly over all copies */
const spot = (i, k, salt = '') => { const L = makeRng(`gn|${P.mode}|${P.level}|${salt}|${i}`).shuffle(Array.from({ length: k }, (_, x) => x)); return L[(P.v - 1) % k]; };
/** every number that stands on the page or in its key: an example for the class takes other ones */
const paa = () => new Set((P.printed.join(' ') + ' ' + P.keys.map((k) => k[2]).join(' ')).match(/\d+/g).map(Number));
/** the first of a list that ok() accepts */
const eks = (list, ok) => { const x = list.find(ok); if (!x) throw new Error('gaps-nl-no: no example left'); return x; };
const seat = (right, wrong, at) => { const a = wrong.slice(); a.splice(at, 0, right); return a; };

/* ------------------------------------------------------------------ the page and the page of the teacher */
/** def = { mode, loc, title, how, know?, say?, fn(level) => { html: [parts], say?, know? } } */
function build(def, args, ctx) {
  const level = Number(args.difficulty) || 2; start(def.loc, level, ctx, def.mode);
  const by = (x) => { const y = x && typeof x === 'object' && !Array.isArray(x) ? x[level] : x; return typeof y === 'function' ? y() : y; }, out = def.fn(level, P.v), S = LANG[def.loc], p = P;
  const groups = [];
  for (const [n, l, t] of p.keys) { let g = groups.find((x) => x[0] === n && x[1] === l); if (!g) groups.push((g = [n, l, []])); g[2].push(t); }
  const perPart = new Map(); for (const [n, l, t] of groups) { if (!perPart.has(n)) perPart.set(n, []); perPart.get(n).push((l ? l + NB : '') + t.map((x) => x.replace(/\.$/, '')).join('; ')); }
  const key = [...perPart].map(([n, L]) => `${p.part > 1 ? n + '. ' : ''}${L.join(L.join('').length > 60 ? '\n' : '   ')}`).join('\n');
  const blocks = [[S.how, by(out.how || def.how)], [S.say, out.say && [].concat(out.say).join('\n')], [S.key, key], [S.know, by(out.know || def.know)]].filter((x) => x[1]);
  const body = blocks.map(([h, t]) => `<div data-gn-teacher="${esc(h)}" style="display:flex;flex-direction:column;gap:2px"><div data-gn-box style="font-family:'Baloo 2',cursive;font-weight:700;font-size:18px;line-height:24px;color:${T.teal}">${esc(h)}</div><div data-gn-box style="font-family:'Nunito',sans-serif;font-weight:600;font-size:16px;line-height:24px;white-space:pre-line">${esc(tie(t))}</div></div>`).join('');
  return {
    bodyHtml: `<style>${CSS}</style><div class="gn" data-ws-content data-gn="${def.mode}" data-gn-level="${level}" lang="${def.loc}">${out.html.join('')}</div>`,
    extraPages: [{ title: S.teacher + def.title, bodyHtml: `<div data-gn-teacherpage="1" style="width:${W}px;padding-top:10px;display:flex;flex-direction:column;gap:13px">${body}</div>` }],
    meta: { mode: 'gn-' + def.mode, level, key, words: [...new Set(p.printed.filter(Boolean))] },
  };
}

/* ------------------------------------------------------------------ the check of a rendered page */
function inPage() {
  const f = [], R = document.querySelector('[data-gn]'); if (!R) return ['no gaps-nl-no root'];
  const rect = (e) => e.getBoundingClientRect(), root = rect(R);
  const kids = [...R.children].filter((e) => e.tagName !== 'STYLE'); R.classList.add('gn-nat'); const used = kids.reduce((a, e) => a + rect(e).height, 0) + (kids.length - 1) * 14; R.classList.remove('gn-nat');
  const last = Math.max(...kids.map((e) => rect(e).bottom)), foot = document.querySelector('.ws-foot');
  if (foot && last > rect(foot).top - 2) f.push('the page runs into its footer');
  if (used < 560) f.push(`the page fills only ${Math.round(used)} px`);
  R.querySelectorAll('[data-gn-box]').forEach((e) => { const b = rect(e); if (b.right > root.right + 1.5 || b.left < root.left - 1.5) f.push('runs out of the page: ' + (e.textContent || e.tagName).slice(0, 40)); if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && e.tagName !== 'svg') f.push('text wider than its box: ' + e.textContent.slice(0, 40)); });
  R.querySelectorAll('.gn-c').forEach((c) => { const b = rect(c); c.querySelectorAll('*').forEach((e) => { if (e.closest('svg') && e.tagName !== 'svg') return; const q = rect(e); if (q.width && (q.right > b.right + 1 || q.left < b.left - 1 || q.bottom > b.bottom + 1 || q.top < b.top - 1)) f.push('leaves its card: ' + (e.textContent || e.tagName).slice(0, 40)); }); });
  R.querySelectorAll('svg').forEach((s) => { const b = rect(s); s.querySelectorAll('text').forEach((t) => { const q = rect(t); if (q.left < b.left - 1 || q.right > b.right + 1 || q.top < b.top - 3 || q.bottom > b.bottom + 3) f.push('a label cut at the edge of its drawing: ' + t.textContent); }); });
  const eqs = [...R.querySelectorAll('[data-gn-line],[data-gn-plain]')].map((e) => [e, rect(e)]);
  eqs.forEach(([e, a], i) => eqs.slice(i + 1).forEach(([g, b]) => { if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) f.push('two calculations lie over each other: ' + e.textContent + ' / ' + g.textContent); }));
  document.querySelectorAll('[data-gn-teacherpage]').forEach((t) => { const pg = t.closest('.ws-page'), ft = pg && pg.querySelector('.ws-foot'); if (ft && rect(t).bottom > rect(ft).top - 2) f.push('the teacher page is too long'); });
  if (/undefined|NaN|\[object/.test(document.body.innerText + R.innerHTML)) f.push('a hole in the text');
  return [...new Set(f)];
}
const verify = (p) => p.evaluate(inPage);
const levelSetWords = (meta) => (meta && meta.words) || [];
/** o + def → a type module of one language */
const makeType = (o, def) => ({
  id: o.id, slug: o.slug, gradeBand: o.gradeBand, assetClass: 'worksheet', exerciseType: o.exerciseType, themeAxis: { applicable: false }, onlyLocales: [def.loc], difficulty: { 1: {}, 2: {}, 3: {} }, i18n: o.i18n, skillSentence: o.skillSentence, ageRangeByLocale: { [def.loc]: o.age },
  build(args, ctx) { if (String(args.locale || 'en').slice(0, 2) !== def.loc) throw new Error(`${o.id}: printed in ${def.loc} only (no ${args.locale} page yet)`); return build(def, args, ctx); }, levelSetWords, verify,
});
/** an entry of a native file */
const entry = (def, age, goal) => ({
  build: (args, ctx) => build(def, args, ctx), verify, levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), [def.loc]: age }, skillSentence: { ...(spec.skillSentence || {}), [def.loc]: { full: goal, short: goal } } }),
});
module.exports = { T, C, W, NB, esc, tie, page, note, part, lab, abc, card, cols, col, row, text, read, box, eq, tick, choice, lines, svg, tx, ri, many, deal, spot, seat, paa, eks, build, verify, levelSetWords, makeType, entry, makeRng };
