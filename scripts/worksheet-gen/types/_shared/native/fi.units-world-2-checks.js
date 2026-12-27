/**
 * fi.units-world-2-checks.js: the check cards of the 2. luokka units ympäristöoppi, terveystieto, tunne- ja turvataidot, yhteiskunta and katsomusaineet (batch
 * fi-units-world-2, Daily Teaching System, 2026-12-27; made after fi.units-world-1-checks.js). The worksheets are whole-page tasks, so each type gives the unit checks
 * a page of small cards by `chain` (lib/native-pages.js); no page is touched. The cards stand in _fi-units-world-2-checks-data.js: one short question the child reads or
 * hears, one right answer. The right answer's place stands in _fi-units-world-2-checks-places.js. checkWrite: the tasks of the parts the teacher watches
 * (scripts/assessments/rubrics/fi.json). The cards of August (START) stand behind those of 1. luokka. Loads without the picture cache: pictures are drawn when a card is made.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { T, START, WRITE } = require('./_fi-units-world-2-checks-data.js');
const FIG = require('./_fi-units-world-2-checks-figs.js');
const NB = '\u00a0', nb = (s) => String(s).replace(/'/g, '’').replace(/(\d) (euroa|tuntia|päivää|vuotta|astetta)(?![a-zäö])/g, '$1' + NB + '$2').replace(/^116 111$/, '116' + NB + '111');
const CSS = `[data-dec] .nw-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .nw-q svg{flex:0 0 auto;margin-top:2px}
[data-dec] .nw-pics{display:flex;gap:8px;align-items:stretch}
[data-dec] .nw-pics .dec-o{padding:3px 6px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;gap:2px;justify-content:flex-start;font-size:14px;line-height:1.15;min-width:70px;box-sizing:border-box}
[data-dec] .nw-yn .dec-o{padding:3px 6px;min-width:56px}
[data-dec] .nw-w::before{content:attr(data-w)}
[data-dec] .dec-card{padding:3px 3px}`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
/** three pills that break into two rows in one order and stay in one row in another: always under each other, so the box of the check has the height of the worksheet */
const STACK = new Set(['Mitä kimalaisen karvoihin tarttuu kukasta?', 'Kuka auttaa Ramaa tarinassa?', 'Millä nimellä muslimit kertovat Abrahamista?']);
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const TICK = `<svg width="42" height="42" viewBox="0 0 40 40" aria-label="oikein"><circle cx="20" cy="20" r="18" fill="#E8F5EC" stroke="#2E8B57" stroke-width="3"/><path d="M11 21 L18 28 L30 13" fill="none" stroke="#2E8B57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS = `<svg width="42" height="42" viewBox="0 0 40 40" aria-label="väärin"><circle cx="20" cy="20" r="18" fill="#FBEAEA" stroke="#C0392B" stroke-width="3"/><path d="M13 13 L27 27 M27 13 L13 27" fill="none" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/></svg>`;
/** 'theme/noun=mot': the word is printed under the picture; '=(mot)': it stands in the key only */
const cut = (p) => { const i = p.indexOf('='); return i < 0 ? [p, ''] : [p.slice(0, i), p.slice(i + 1)]; };
const nameOf = (p) => cut(p)[1].replace(/^\(|\)$/g, '') || cut(p)[0], label = (p) => (/^\(.*\)$/.test(cut(p)[1]) ? '' : cut(p)[1]);
const keyOf = (it) => [it.q, it.f || '', it.pics ? it.pics.map((p) => cut(p)[0]).join(',') : it.yn !== undefined ? it.yn : it.right].join('|');

// the place of the right answer, question by question (_fi-units-world-2-checks-places.js; which cards a check takes stands in scripts/assessments/lists/fi.world-2.json pickCards): neither places nor oikein / väärin follow a pattern
const PLACES = require('./_fi-units-world-2-checks-places.js');
function test(id, items) {
  const seen = new Set();
  for (const it of items) {
    const w = 'fi.units-world-2-checks ' + id + ' ”' + it.q + '”: ', k = keyOf(it);
    if (!/[.?!”:]$/.test(it.q)) throw new Error(w + 'no end mark');
    if (seen.has(k)) throw new Error(w + 'the same card twice'); seen.add(k);
    if (it.yn !== undefined) continue;
    const o = it.pics ? it.pics.map((p) => cut(p)[0]) : [it.right, ...it.wrong];
    if (o.length < 2 || new Set(o).size !== o.length) throw new Error(w + 'two or more different answers');
    if (it.pics && it.pics.some((p) => !cut(p)[1])) throw new Error(w + 'a picture without its word');
    if (!it.pics && /^\d+$/.test(it.right)) throw new Error(w + 'an answer of digits only');
    const p = (PLACES[id] || '')[items.filter((x) => x.yn === undefined).indexOf(it)]; if (!(Number(p) < o.length)) throw new Error(w + 'no place for its right answer'); it.place = Number(p);
  }
}
// letters drawn in a picture (the numbers of a thermometer, 112 on a telephone) are no answer: they are shown by CSS, so that the
// answer key, the teacher page and the screen form name the picture by its own word (data-lcs-choice)
const quietWords = (h) => h.replace(/<text ([^>]*)>([^<]*)<\/text>/g, (m, a, w) => {
  const v = (k) => (new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(a) || [])[1], x = +v('x'), y = +v('y'), fs = +v('font-size'), mid = v('text-anchor') === 'middle';
  if (!w.trim() || !Number.isFinite(x + y + fs) || /transform=/.test(a)) return w.trim() ? m : '';
  return `<foreignObject x="${mid ? x - 100 : x}" y="${(y - fs * (/Nunito/.test(v('font-family')) ? 0.83 : 0.77)).toFixed(1)}" width="200" height="${(fs * 1.2).toFixed(1)}" style="overflow:visible"><div xmlns="http://www.w3.org/1999/xhtml" class="nw-w" data-w="${w}" style="font:${v('font-weight') || 700} ${fs}px/1 ${v('font-family').replace(/"/g, "'")};color:${v('fill')};text-align:${mid ? 'center' : 'left'}"></div></foreignObject>`;
});
const placed = (rng, it, right, wrongs) => { const w = rng.shuffle(wrongs); w.splice(it.place, 0, right); return w; };
const MARK = (it) => `data-fc-item="${hash(keyOf(it))}" data-lcs-fk="${it.pics ? 'q' : it.yn !== undefined ? 'vf' : 'q'}"`;
function card(rng, it) {
  let opts, row;
  if (it.pics) {
    row = ' nw-pics'; const wide = it.pics.some((p) => FIG.wide(cut(p)[0])), px = it.px || (wide ? (it.pics.length > 2 ? 57 : 74) : it.pics.length > 3 ? 48 : 60);
    const all = it.pics.map((p, i) => ({ html: quietWords(FIG.pic(cut(p)[0], px)) + (label(p) ? `<span>${KIT.esc(nb(label(p)))}</span>` : ''), choice: nb(nameOf(p)), ok: i === 0 }));
    opts = placed(rng, it, all[0], all.slice(1));
  } else if (it.yn !== undefined) {
    row = ' nw-yn'; opts = [{ html: TICK, choice: 'oikein', ok: it.yn }, { html: CROSS, choice: 'väärin', ok: !it.yn }];
  } else {
    row = [it.right, ...it.wrong].some((o) => o.length > 13) || [it.right, ...it.wrong].join('').length > 27 || STACK.has(it.q) ? ' col' : '';
    opts = placed(rng, it, { text: nb(it.right), ok: true }, it.wrong.map((t) => ({ text: nb(t), ok: false })));
  }
  const fig = it.f ? `<div style="flex:0 0 auto;line-height:0">${FIG.pic(it.f, it.fpx || (FIG.wide(it.f) ? 66 : 60))}</div>` : '', over = it.f && FIG.top(it.f);
  const body = `<div class="nw-q">${EAR}<span>${KIT.esc(nb(it.q))}</span></div>${over ? fig : ''}<div class="dec-opts${row}">${opts.map(KIT.opt).join('')}</div>`;
  const col = (h, s = '') => `<div style="display:flex;flex-direction:column;gap:7px;min-width:0;${s}">${h}</div>`;
  // a figure beside three pictures or wide ones: figure and question in one row, the pictures below over the whole width
  if (fig && !over && it.pics && (it.pics.length > 2 || it.pics.some((p) => FIG.wide(cut(p)[0])))) return KIT.card(col(`<div style="display:flex;align-items:center;gap:10px">${fig}<div class="nw-q">${EAR}<span>${KIT.esc(nb(it.q))}</span></div></div><div class="dec-opts${row}">${opts.map(KIT.opt).join('')}</div>`), MARK(it));
  return KIT.card(!fig || over ? col(body) : `<div style="display:flex;align-items:center;gap:12px">${fig}${col(body, 'flex:1')}</div>`, MARK(it));
}
/** a question, then a sentence to judge, and so on: the check takes from the top, so a part asks in both ways */
function mixed(rng, items) {
  const all = rng.shuffle(items.slice()), q = all.filter((i) => i.yn === undefined), y = all.filter((i) => i.yn !== undefined), out = [];
  while (q.length || y.length) { if (q.length) out.push(q.shift()); if (y.length) out.push(y.shift()); }
  return out;
}
const fi = (a) => String((a || {}).locale || 'en').slice(0, 2) === 'fi';
const entry = (id, items) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  if (items) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (fi(a) && (!this || !this.id || this.id === id)) return KIT.page(mixed(x.rng, items).map((it) => card(x.rng, it)), { cols: 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) { if (ctx && /^fi2-ai-/.test(ctx.unit || '')) return { tasks: [] }; return fi(args) ? { tasks: WRITE[id].map((t) => ({ ...t, prompt: nb(t.prompt) })) } : ownW ? ownW.call(this, args, ctx) : { tasks: [] }; };
  return o;
} });
/** the cards of 1. luokka stand first, drawn exactly as before; the new ones for August are set behind them in the same grid */
const behind = (id, items) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {}; if (!own) { if (fi(a)) throw new Error('fi.units-world-2-checks ' + id + ': the cards of 1. luokka are missing'); return this.build(a, x); }
    const r = own.call(this, a, x); if (!fi(a) || (this && this.id && this.id !== id)) return r;
    const m = KIT.page(items.map((it) => card(x.rng, it)), { cols: 2, css: CSS }).bodyHtml, i = m.indexOf('<section'), j = m.lastIndexOf('</section>') + 10, k = r.bodyHtml.lastIndexOf('</section>') + 10;
    if (i < 0 || k < 10) throw new Error('fi.units-world-2-checks ' + id + ': no grid to set the cards in');
    let n = (r.bodyHtml.match(/data-lcs-card="/g) || []).length; const more = m.slice(i, j).replace(/data-lcs-card="\d+"/g, () => `data-lcs-card="${++n}"`);
    return { ...r, bodyHtml: r.bodyHtml.slice(0, k) + '\n' + more + r.bodyHtml.slice(k) };
  } };
} });
for (const [id, items] of Object.entries({ ...T, ...START })) test(id, items);
const all = Object.keys(T).concat(Object.keys(WRITE), Object.keys(START));
if (Object.keys(START).some((id) => T[id])) throw new Error('fi.units-world-2-checks: a type of the beginning has cards of 2. luokka too');
module.exports = Object.fromEntries([...new Set(all)].map((id) => [id, START[id] ? behind(id, START[id]) : entry(id, T[id])]));
Object.defineProperty(module.exports, 'ITEMS', { value: { ...T, ...START }, enumerable: false });
