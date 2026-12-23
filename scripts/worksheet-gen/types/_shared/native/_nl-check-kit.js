/**
 * _nl-check-kit.js — Dutch check cards for worksheets that are one big task (mazes, find the differences, logic grids,
 * sorting in two circles; Daily Teaching System, 2026-12-22). A unit check takes cards of each lesson; these pages have none, so
 * each type gives the check a page of cards that ask the lesson's own thinking move. The page build of a type is never
 * touched: native/nl.math-checks.js hooks the cards in by `chain` (lib/native-pages.js). The drawing helpers (grid, mirror, svg)
 * are those of _fr-check-kit.js; every word is Dutch.
 *
 *   batch({ 'K-397': { say: true, items: [...] } })
 *   an item: { q: 'Vraag?', s?: text the question is about, fig?: { key, html() }, pics: ['theme/noun=het woord', …] the right one first }
 *            or { …, right, wrong: [...], order?: [...] }  or { …, opts: [{ html, choice }] the right one first }: drawn options (a library picture: { pic: [name, px], choice }, read only when the card is drawn)
 *            flip: the picture options are drawn mirrored (the row they belong to is a mirror image)
 *            kind: 'x' names the kind of task (a check takes one of each kind: lists kindOnly nckind + mixKinds)
 *   say on a page of groep 2 (K-…): the ear stands in the slot of the picture mark (scripts/assessments/lib/listen-marks.js)
 *   puzzel(kids, things, clues) solves a logic puzzle: an item whose clues leave more than one answer is refused at load
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { grid, mirror, svg } = require('./_fr-check-kit.js');
const CSS = `[data-dec] .nc-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;line-height:1.38;color:${KIT.INK};padding:6px 12px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] .nc-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .nc-q svg{flex:0 0 auto;margin-top:2px}
[data-dec] .nc-q .ns-mark{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .nc-q .ns-mark svg{margin-top:0}
[data-dec] .nc-pics .dec-o{padding:3px 8px;border-radius:14px}
[data-dec] .fc-grid{display:flex;flex-direction:column;gap:4px;align-self:flex-start;padding:6px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] .fc-row{display:flex;gap:4px;align-items:stretch}
[data-dec] .fc-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid #E3DACB;border-radius:6px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${KIT.INK}}
[data-dec] .fc-gap{border-style:dashed;border-color:#B5A88F;background:#FBF7EE}
[data-dec] .fc-sep{height:0;border-top:2px dashed #C8BFAE;margin:4px 0}
[data-dec] .fc-bar{width:0;border-left:3px dashed #E8743B;margin:0 8px}
[data-dec] .dec-card{padding:4px 4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const cut = (p) => { const i = p.indexOf('='); return i < 0 ? [p, ''] : [p.slice(0, i), p.slice(i + 1)]; };
const keyOf = (it) => [it.q, it.s || '', it.fig ? it.fig.key : '', it.pics ? it.pics.map((p) => cut(p)[0]).join(',') : it.opts ? it.opts.map((o) => o.choice).join(',') : it.right].join('|');
function test(id, it) {
  const at = 'nl-check ' + id + ' ‘' + it.q + '’: ';
  if (!it.q || !/[.?!:]$/.test(it.q)) throw new Error(at + 'a question with its end mark');
  if (it.pics) { if (new Set(it.pics.map((p) => cut(p)[0])).size !== it.pics.length || it.pics.length < 2 || it.pics.some((p) => !cut(p)[1])) throw new Error(at + 'two or more different pictures, each with its word'); }
  else if (it.opts) { if (it.opts.length < 2 || new Set(it.opts.map((o) => o.choice)).size !== it.opts.length || it.opts.some((o) => !('html' in o || o.pic) || !o.choice)) throw new Error(at + 'two or more different drawn options'); }
  else if (!it.right || !it.wrong || !it.wrong.length || new Set([it.right, ...it.wrong]).size !== it.wrong.length + 1 || /^\d+$/.test(it.right)) throw new Error(at + 'a right and wrong options, all different');
}
function card(rng, it, say) {
  const opts = it.pics
    ? rng.shuffle(it.pics.map((p, i) => ({ html: (it.flip ? '<span style="display:inline-block;line-height:0;transform:scaleX(-1)">' + KIT.picImg(cut(p)[0], 48) + '</span>' : KIT.picImg(cut(p)[0], 48)), choice: cut(p)[1], ok: i === 0 })))
    : it.opts ? rng.shuffle(it.opts.map((o, i) => ({ html: o.pic ? KIT.picImg(...o.pic) : o.html, choice: o.choice, ok: i === 0 })))
    : it.order ? it.order.map((t) => ({ text: t, ok: t === it.right })) : KIT.mix(rng, { text: it.right }, it.wrong.map((text) => ({ text })));
  const col = !it.pics && !it.opts && opts.some((o) => o.text.length > 18);
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${it.s ? `<div class="nc-s">${KIT.esc(it.s)}</div>` : ''}<div class="nc-q"${say === 'f' ? ' style="align-items:center;gap:8px"' : ''}>${say === 'f' ? '<span class="ns-mark">' + EAR + '</span>' : say ? EAR : ''}<span>${KIT.esc(it.q)}</span></div>${it.fig ? it.fig.html() : ''}<div class="dec-opts${it.pics || it.opts ? ' nc-pics' : ''}${col ? ' col' : ''}">${opts.map(KIT.opt).join('')}</div></div>`, `style="padding:4px 4px;align-items:stretch;gap:8px" data-nc-item="${hash(keyOf(it))}"${it.kind ? ` data-lcs-nckind="${it.kind}"` : ''}`);
}
function batch(defs) {
  const out = {};
  for (const [id, def] of Object.entries(defs)) {
    const seen = new Set();
    for (const it of def.items) { test(id, it); const k = keyOf(it); if (seen.has(k)) throw new Error('nl-check ' + id + ': the same card twice: ' + k); seen.add(k); }
    out[id] = { chain(spec) {
      const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
      return { checkPage(args, ctx) {
        const a = args || {}, x = ctx || {};
        if (String(a.locale || 'en').slice(0, 2) === 'nl' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(def.items.slice()).map((it) => card(x.rng, it, def.say && id[0] === 'K' ? 'f' : def.say)), { cols: def.cols || 2, css: CSS });
        if (own) return own.call(this, a, x);
        return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
      } };
    } };
  }
  return out;
}
const perms = (n) => (n === 1 ? [[0]] : perms(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
/** kids and things by name; clues: [kid, 'ja', thing] · [kid, 'nee', thing, …] · [kid, 'of', thing, thing]: the one solution {kid: thing}, else an error */
function puzzel(kids, things, clues) {
  const good = perms(kids.length).filter((p) => clues.every(([k, how, ...t]) => { const i = kids.indexOf(k), n = t.map((x) => things.indexOf(x)); if (i < 0 || n.some((x) => x < 0)) throw new Error('puzzel: unknown name in ' + [k, how, ...t].join(' ')); return how === 'nee' ? !n.includes(p[i]) : n.includes(p[i]); }));
  if (good.length !== 1) throw new Error('puzzel ' + kids.join(', ') + ': ' + good.length + ' solutions');
  return Object.fromEntries(kids.map((k, i) => [k, things[good[0][i]]]));
}
/** two sets of things (a and b) at once: every arrangement must pass `ok({ kid: [a, b] })`; the one that does */
function puzzel2(kids, a, b, ok) {
  const good = [];
  for (const p of perms(kids.length)) for (const q of perms(kids.length)) { const s = Object.fromEntries(kids.map((k, i) => [k, [a[p[i]], b[q[i]]]])); if (ok(s)) good.push(s); }
  if (good.length !== 1) throw new Error('puzzel2 ' + kids.join(', ') + ': ' + good.length + ' solutions');
  return good[0];
}
module.exports = { batch, grid, mirror, svg, puzzel, puzzel2 };
