/**
 * _fi-check-kit.js: Finnish check cards for worksheets that are one big page (Daily Teaching System, 2026-12-25). A unit check takes
 * cards of each lesson; a page that has none gives the check a page of cards of its own by `chain` (lib/native-pages.js). The page
 * build of a type is never touched. Drawing helpers grid, mirror, svg are those of _fr-check-kit.js; every word is Finnish.
 *
 *   module.exports = batch({ 'G1-989': { cols: 2, items: [...] } })
 *   an item: { q: 'Kysymys?', s?: 'text the question is about', fig?: { key, html() }, kind?: 'x' (rulings kindOnly nckind + mixKinds) }
 *     and its answer, one of
 *       pics: ['theme/noun=sana', …]                      pictures, the right one first (shuffled)
 *       opts: [{ html | text | pic: [name, px], choice }]  drawn options, the right one first; html may be a function
 *       right, wrong: [...], order?: [...]                 words, the right one marked
 *       gap: ['before', 'answer', 'after']                 a box to write in, always the same width (w)
 *   say: true puts the ear before the question (the teacher reads it aloud)
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { grid, mirror, svg } = require('./_fr-check-kit.js');
const { esc, INK, TEAL } = KIT;
const CSS = `[data-dec] .fk-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:16px;line-height:1.38;color:${INK};padding:6px 12px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;white-space:pre-line}
[data-dec] .fk-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .fk-q svg{flex:0 0 auto;margin-top:2px}
[data-dec] .fk-pics .dec-o{padding:4px 8px;border-radius:14px}
[data-dec] .fk-eq{font-family:'Nunito',sans-serif;font-weight:800;font-size:24px;line-height:46px;color:${INK};display:flex;align-items:center;gap:8px;white-space:pre}
[data-dec] .fk-eq .dec-gap{height:44px;margin:0}
[data-dec] .fc-grid{display:flex;flex-direction:column;gap:4px;align-self:flex-start;padding:6px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] .fc-row{display:flex;gap:4px;align-items:stretch}
[data-dec] .fc-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid #E3DACB;border-radius:6px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${INK}}
[data-dec] .fc-gap{border-style:dashed;border-color:#B5A88F;background:#FBF7EE}
[data-dec] .fc-sep{height:0;border-top:2px dashed #C8BFAE;margin:4px 0}
[data-dec] .fc-bar{width:0;border-left:3px dashed #E8743B;margin:0 8px}
[data-dec] .dec-card{padding:4px 4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const cut = (p) => { const i = p.indexOf('='); return i < 0 ? [p, ''] : [p.slice(0, i), p.slice(i + 1)]; };
const keyOf = (it) => [it.q || '', it.s || '', it.fig ? it.fig.key : '', it.pics ? it.pics.map((p) => cut(p)[0]).join(',') : it.opts ? it.opts.map((o) => o.choice).join(',') : it.gap ? it.gap.join('_') : it.right].join('|');
function test(id, it) {
  const at = 'fi-check ' + id + ' ”' + keyOf(it) + '”: ';
  if (it.q && !/[.?!:]$/.test(it.q)) throw new Error(at + 'a question with its end mark');
  if (it.pics) { if (it.pics.length < 2 || new Set(it.pics.map((p) => cut(p)[0])).size !== it.pics.length || it.pics.some((p) => !cut(p)[1])) throw new Error(at + 'two or more different pictures, each with its word'); }
  else if (it.opts) { if (it.opts.length < 2 || new Set(it.opts.map((o) => o.choice)).size !== it.opts.length || it.opts.some((o) => !('html' in o || 'text' in o || o.pic) || !o.choice)) throw new Error(at + 'two or more different drawn options'); }
  else if (it.gap) { if (it.gap.length < 2 || !String(it.gap[1])) throw new Error(at + 'a gap with its answer'); }
  else if (!it.right || !it.wrong || !it.wrong.length || new Set([it.right, ...it.wrong]).size !== it.wrong.length + 1) throw new Error(at + 'a right and wrong options, all different');
}
const optHtml = (o) => (o.pic ? KIT.picImg(...o.pic) : typeof o.html === 'function' ? o.html() : o.html != null ? o.html : esc(o.text));
function card(rng, it) {
  const all = it.pics ? it.pics.map((p, i) => ({ html: KIT.picImg(cut(p)[0], it.px || 48), choice: cut(p)[1], ok: i === 0 }))
    : it.opts ? it.opts.map((o, i) => ({ html: optHtml(o), choice: o.choice, ok: i === 0 }))
    : it.gap ? null : [it.right, ...it.wrong].map((text, i) => ({ text, ok: i === 0 }));
  const opts = all && (it.order ? it.order.map((c) => all.find((o) => (o.choice || o.text) === c)) : rng.shuffle(all));
  const col = opts && (it.col || (!it.pics && !it.opts && opts.some((o) => o.text.length > (it.wide || 14))));
  const ans = it.gap ? `<div class="fk-eq">${it.gap[0] ? `<span>${esc(it.gap[0])}</span>` : ''}${KIT.gap(String(it.gap[1]), it.w || 58)}${it.gap[2] ? `<span>${esc(it.gap[2])}</span>` : ''}</div>`
    : `<div class="dec-opts${it.pics || it.opts ? ' fk-pics' : ''}${col ? ' col' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${it.s ? `<div class="fk-s">${esc(it.s)}</div>` : ''}${it.q ? `<div class="fk-q">${it.say ? EAR : ''}<span>${esc(it.q)}</span></div>` : ''}${it.fig ? it.fig.html() : ''}${ans}</div>`, `style="padding:4px 4px;align-items:stretch;gap:8px" data-lcs-item="${hash(keyOf(it))}"${it.kind ? ` data-lcs-nckind="${it.kind}"` : ''}`);
}
function batch(defs) {
  const out = {};
  for (const [id, def] of Object.entries(defs)) {
    const seen = new Set();
    for (const it of def.items) { test(id, it); const k = keyOf(it); if (seen.has(k)) throw new Error('fi-check ' + id + ': the same card twice: ' + k); seen.add(k); }
    out[id] = { chain(spec) {
      const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
      return { checkPage(args, ctx) {
        const a = args || {}, x = ctx || {};
        if (String(a.locale || 'en').slice(0, 2) === 'fi' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(def.items.slice()).map((it) => card(x.rng, it)), { cols: def.cols || 2, css: CSS });
        if (own) return own.call(this, a, x);
        return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
      } };
    } };
  }
  return out;
}
/** a drawing made only when a card is drawn: fig('key', () => '<svg …>') */
const fig = (key, f) => ({ key, html: () => `<div style="line-height:0;align-self:flex-start">${f()}</div>` });
module.exports = { batch, grid, mirror, svg, fig };
