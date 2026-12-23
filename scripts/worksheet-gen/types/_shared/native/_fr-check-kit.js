/**
 * _fr-check-kit.js — cartes d'évaluation françaises pour les fiches d'une seule grande tâche (labyrinthes, jeux des
 * différences, logigrammes, tri dans deux cercles ; Daily Teaching System, 2026-12-22). A unit check takes cards of each
 * lesson; these pages have none, so each type gives the check a page of cards that ask the lesson's own thinking move.
 * The page build of a type is never touched: native/fr.math-checks.js hooks the cards in by `chain` (lib/native-pages.js).
 *
 *   module.exports = batch(readAloud?, { 'K-397': { say: true, items: [...] } })
 *   an item: { q: 'Question ?', s?: 'text the question is about', fig?: { html }, pics: [right, wrong, …] } or { …, right, wrong: [...] }
 *   a picture: 'theme/noun=le mot' (the word is said by the adult and stands in the key, never on the card)
 *   say: 'f'            the ear in a place of 30 px, where a check of grande section prints the card's picture mark
 *                       (scripts/assessments/lib/listen-marks.js, lists/fr.json listenMark)
 *   grid(rows, px)      rows of pictures; '-' a dashed line between two rows, null an empty box, '?' the box asked for
 *   gridV(rows, px)     the same with '|' as an upright mirror line
 */
'use strict';
const KIT = require('../de-check-kit.js');
const CSS = `[data-dec] .fc-s{font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;line-height:1.38;color:${KIT.INK};padding:6px 12px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] :is(.fc-q,.ns-q){font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${KIT.TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] :is(.fc-q,.ns-q) svg{flex:0 0 auto;margin-top:2px}
[data-dec] .ns-q .ns-mark{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .ns-q .ns-mark svg{margin-top:0}
[data-dec] .fc-pics .dec-o{padding:3px 8px;border-radius:14px}
[data-dec] .fc-grid{display:flex;flex-direction:column;gap:4px;align-self:flex-start;padding:6px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8}
[data-dec] .fc-row{display:flex;gap:4px;align-items:stretch}
[data-dec] .fc-cell{box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid #E3DACB;border-radius:6px;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;color:${KIT.INK}}
[data-dec] .fc-gap{border-style:dashed;border-color:#B5A88F;background:#FBF7EE}
[data-dec] .fc-sep{height:0;border-top:2px dashed #C8BFAE;margin:4px 0}
[data-dec] .fc-bar{width:0;border-left:3px dashed #E8743B;margin:0 8px}
[data-dec] .dec-card{padding:4px 4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${KIT.TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${KIT.TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const nb = (s) => s.replace(/ ([?!;:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const cut = (p) => { const i = p.indexOf('='); return i < 0 ? [p, ''] : [p.slice(0, i), p.slice(i + 1)]; };
const cell = (c, px, flip) => `<span class="fc-cell${c == null || c === '?' ? ' fc-gap' : ''}" style="width:${px + 6}px;height:${px + 6}px;font-size:${Math.round(px * 0.6)}px">${c == null ? '' : c === '?' ? '?' : `<span style="display:block${flip ? ';transform:scaleX(-1)' : ''}">${KIT.picImg(cut(c)[0], px)}</span>`}</span>`;
const grid = (rows, px = 40) => ({ key: JSON.stringify(rows), html: () => '<div class="fc-grid">' + rows.map((r) => (r === '-' ? '<div class="fc-sep"></div>' : '<div class="fc-row">' + r.map((c) => cell(c, px)).join('') + '</div>')).join('') + '</div>' });
/** a row and its picture in the mirror: left of the line as it is, right of it turned over */
const mirror = (left, right, px = 38) => ({ key: JSON.stringify([left, right]), html: () => `<div class="fc-grid"><div class="fc-row">${left.map((c) => cell(c, px)).join('')}<span class="fc-bar"></span>${right.map((c) => cell(c, px, true)).join('')}</div></div>` });
const svg = (key, w, h, inner) => ({ key, html: () => `<div style="line-height:0;align-self:flex-start"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg></div>` });

const keyOf = (it) => [it.q, it.s || '', it.fig ? it.fig.key : '', it.pics ? it.pics.map((p) => cut(p)[0]).join(',') : it.right].join('|');
function test(id, it) {
  const at = 'fr-check ' + id + ' « ' + it.q + ' »: ';
  if (!it.q || !/[.?!:]$/.test(it.q)) throw new Error(at + 'a question with its end mark');
  if (it.pics) { if (new Set(it.pics.map((p) => cut(p)[0])).size !== it.pics.length || it.pics.length < 2 || it.pics.some((p) => !cut(p)[1])) throw new Error(at + 'two or more different pictures, each with its word'); }
  else if (!it.right || !it.wrong || !it.wrong.length || new Set([it.right, ...it.wrong]).size !== it.wrong.length + 1 || /^\d+$/.test(it.right)) throw new Error(at + 'a right and wrong options, all different');
}
/** a picture drawn in code: drawn('name', html) gives a name that may stand in `pics` (fr-last, 2026-12-23) */
const DRAWN = new Map();
const drawn = (name, html) => { DRAWN.set(name, () => html); return name; };
function card(rng, it, say) {
  const opts = it.pics
    ? rng.shuffle(it.pics.map((p, i) => ({ html: DRAWN.has(cut(p)[0]) ? DRAWN.get(cut(p)[0])() : KIT.picImg(cut(p)[0], 48), choice: cut(p)[1], ok: i === 0 })))
    : it.order ? it.order.map((t) => ({ text: t, ok: t === it.right })) : KIT.mix(rng, { text: it.right }, it.wrong.map((text) => ({ text })));
  const col = !it.pics && opts.some((o) => o.text.length > 18);
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${it.s ? `<div class="fc-s">${KIT.esc(nb(it.s))}</div>` : ''}<div class="${say === 'f' ? 'ns-q' : 'fc-q'}"${say === 'f' ? ' style="align-items:center;gap:8px"' : ''}>${say === 'f' ? `<span class="ns-mark">${EAR}</span>` : say ? EAR : ''}<span>${KIT.esc(nb(it.q))}</span></div>${it.fig ? it.fig.html() : ''}<div class="dec-opts${it.pics ? ' fc-pics' : ''}${col ? ' col' : ''}">${opts.map(KIT.opt).join('')}</div></div>`, `data-fc-item="${hash(keyOf(it))}"`);
}
function batch(defs) {
  const out = {};
  for (const [id, def] of Object.entries(defs)) {
    const seen = new Set();
    for (const it of def.items) { test(id, it); const k = keyOf(it); if (seen.has(k)) throw new Error('fr-check ' + id + ': the same card twice: ' + k); seen.add(k); }
    out[id] = { chain(spec) {
      const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
      return { checkPage(args, ctx) {
        const a = args || {}, x = ctx || {};
        if (String(a.locale || 'en').slice(0, 2) === 'fr' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(def.items.slice()).map((it) => card(x.rng, it, def.say)), { cols: def.cols || 2, css: CSS });
        if (own) return own.call(this, a, x);
        return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
      } };
    } };
  }
  return out;
}
/** the clock types print 6:00 and 7:30; a French check says 6 h and 7 h 30 (text only: hands, answers and marks stay) */
const heures = (html) => html.replace(/>(\s*)(\d{1,2}):(\d\d)(\s*)</g, (_, a, h, m, z) => `>${a}${h}\u00a0h${m === '00' ? '' : '\u00a0' + m}${z}<`);
/** a number of four digits stands with its space (8 790), as French children write it */
const milliers = (html) => html.replace(/>(\s*)(\d)(\d{3})(\s*)</g, '>$1$2\u00a0$3$4<');
/** « les formes autour de nous » draws no key of its own: in the key the tile of the right figure is outlined */
const tuile = (html, ctx) => (!ctx.answerKey ? html : html.replace(/(<div class="s2d-stage"[^>]*data-lcs-answer="(\w+)"[\s\S]*?<div class="s2d-tiles")([\s\S]*?<\/div><\/div>)/g, (_, head, ans, tiles) => {
  const at = `data-lcs-tile="${ans}"`;
  if (!tiles.includes(at)) throw new Error('fr-check: no tile for the answer ' + ans);
  return head + tiles.replace(at, at + ' data-tc-correct data-lcs-correct="1"');
}));
/** two-line French stories fill the card of « deux couleurs » to its edge: the pictures give way by eight pixels */
const serre = (html) => html.replace(/width:54px;height:54px;display:block/g, 'width:46px;height:46px;display:block').replace(/space-evenly;gap:5px;padding:4px 16px 7px" data-lcs-kinds/g, 'space-evenly;gap:3px;padding:4px 16px 7px" data-lcs-kinds');
function hours(ids, edit = heures) {
  return Object.fromEntries(ids.map((id) => [id, { chain(spec) {
    const own = typeof spec.checkPage === 'function' ? spec.checkPage : null;
    return { async checkPage(args, ctx) {
      const a = args || {}, x = ctx || {}, r = await (own ? own.call(this, a, x) : this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x));
      return String(a.locale || 'en').slice(0, 2) === 'fr' ? Object.assign({}, r, { bodyHtml: edit(r.bodyHtml, x) }) : r;
    } };
  } }]));
}
module.exports = { batch, hours, milliers, tuile, serre, grid, mirror, svg, drawn };
