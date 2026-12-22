/**
 * fr.lit-1-checks.js — les cartes des évaluations de français du CP (Daily Teaching System, 2026-12-22). Items:
 * _fr-lit-1-checks-data.js. The pages of these types are whole-page tasks, so each type gives the unit checks cards of its own
 * by `chain` (lib/native-pages.js); no page is touched. The direction stands once over the part (scripts/assessments/lists/fr.json:
 * instruction, instructionLesson), so a card carries only what differs. One page holds every card of a type (rulings seeds: 1);
 * data-fl names the lesson a card belongs to (ruling onlyHtmlLesson).
 */
'use strict';
const KIT = require('../de-check-kit.js');
const L1 = require('../fr-lit-1-kit.js');
const FAM = require('../../../templates/components-b6/cursive-writing.js').cwFamily(L1.UNIT);
const I = require('../../../data/literacy/fr-lit-1-imagier.js');
const { ITEMS, WRITE } = require('./_fr-lit-1-checks-data.js');
const { esc, INK, TEAL } = KIT;

const CSS = `[data-dec] .fl-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.36;color:${INK}}
[data-dec] .fl-box{padding:4px 11px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box}
[data-dec] .fl-mot{font-family:'Nunito',sans-serif;font-weight:800;font-size:24px;line-height:29px;color:${INK};white-space:nowrap}
[data-dec] .fl-tag{font-family:'Baloo 2',cursive;font-weight:700;font-size:26px;line-height:29px;color:${TEAL};min-width:40px;text-align:center}
[data-dec] .fl-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.3;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .fl-q svg{flex:0 0 auto;margin-top:2px}
[data-dec] .fl-gap{display:inline-block;box-sizing:border-box;width:34px;height:30px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .fl-big .dec-o{font-size:24px;line-height:28px;min-width:50px;min-height:38px}
[data-dec] .fl-pics .dec-o{padding:2px 8px;border-radius:14px}
[data-dec] .fl-cur .dec-o{min-height:44px}
[data-dec] .fl-write{box-sizing:border-box;height:56px;border:2px solid #8A8276;border-radius:10px;background:#FFFFFF}
[data-dec] .fl-row{display:flex;align-items:center;gap:14px}
[data-dec] .fl-fiche{display:grid;grid-template-columns:auto 1fr;gap:2px 10px}
[data-dec] .fl-fiche b{color:${TEAL};font-weight:800}
[data-dec] .dec-opts.col .dec-o{font-size:17px}
[data-dec] .dec-card{padding:5px}
[data-dec] .fl-lmp .dec-opts,[data-dec] .fl-rayon .dec-opts{gap:6px}
[data-dec] .fl-lmp .dec-o,[data-dec] .fl-rayon .dec-o{font-size:15.5px;padding:3px 8px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const nb = (s) => String(s).replace(/ ([?!;])/g, '\u202f$1').replace(/ :/g, '\u00a0:').replace(/ »/g, '\u202f»').replace(/« /g, '«\u202f');
const tx = (s) => esc(nb(s));
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const pathOf = (w) => { if (w[0] === '=') return w.slice(1); if (!I[w]) throw new Error('fr.lit-1-checks: pas d’image pour « ' + w + ' »'); return I[w].p; };
const img = (w, px) => (pathOf(w).startsWith('art:') ? L1.fig(pathOf(w), px) : KIT.picImg(pathOf(w), px));
// the cursive hand reaches further below its line than a printed letter (p, j, g): room under it, inside the box
const hand = (w, px) => `<span style="display:inline-block;padding-bottom:${Math.round(px * 0.36)}px">${L1.cur(w, px)}</span>`;
const GAP = '<span class="fl-gap"></span>';
const MINE = [...new Set(ITEMS.map((x) => x.type))];

function top(t) {
  if (!t) return '';
  if (t.mot) return `<div class="fl-box fl-mot">${esc(t.mot)}</div>`;
  if (t.cur) return `<div class="fl-box">${hand(t.cur, t.cur.length < 3 ? 40 : 30)}</div>`;
  if (t.txt) return `<div class="fl-box fl-t">${t.fin ? (([a, z]) => `${tx(a)}\u00a0: «\u202f<span style="white-space:nowrap">${GAP}</span>\u202f»`.replace(`<span style="white-space:nowrap">${GAP}`, `${tx(z).replace(/(\S+)$/, '<span style="white-space:nowrap">$1')} ${GAP}`))(t.txt.split(' : ')) : tx(t.txt)}</div>`;
  if (t.trouTxt) return `<div class="fl-box fl-t">${tx(t.trouTxt[0])} <span class="fl-gap" style="width:86px"></span> ${tx(t.trouTxt[1])}</div>`;
  if (t.quest) return `<div class="fl-box fl-t"><div><span class="fl-gap" style="width:62px"></span> ${tx(t.quest[0])}</div><div>— ${tx(t.quest[1])}</div></div>`;
  if (t.lignes) return `<div class="fl-box fl-t">${t.lignes.map((l) => `<div>${tx(l)}</div>`).join('')}</div>`;
  if (t.fiche) return `<div class="fl-box fl-t fl-fiche">${t.fiche.map(([a, b]) => `<b>${tx(a)}</b><span>${tx(b)}</span>`).join('')}</div>`;
  if (t.tag) return `<div class="fl-box fl-tag">${esc(t.tag)}</div>`;
  if (t.modele) { const [l, m] = t.modele, k = m.indexOf(l); return `<div class="fl-row"><div class="fl-box fl-tag">${esc(l)}</div><span class="fl-t">comme dans</span><span class="fl-mot" style="font-size:22px">${esc(m.slice(0, k))}<span style="color:#C9552E">${esc(l)}</span>${esc(m.slice(k + l.length))}</span></div>`; }
  if (t.trou) return `<div class="fl-row">${img(t.pic, 50)}<span class="fl-mot">${esc(t.trou[0])}${GAP}${esc(t.trou[1])}</span></div>`;
  if (t.pic) return `<div class="fl-row" style="gap:4px">${Array.from({ length: t.fois || 1 }, () => img(t.pic, t.fois ? 42 : 50)).join('')}</div>`;
  throw new Error('fr.lit-1-checks: ' + JSON.stringify(t));
}
function card(rng, it) {
  const attrs = `data-fl="${it.fl}" data-lcs-fk="${it.kind || 'un'}"${it.fl === 'nbsyl' ? ` data-lcs-word="${esc(it.top.pic)}"` : ''} data-fc-item="${hash(JSON.stringify([it.top, it.q, it.opts, it.pics, it.write]))}"${it.says ? ` data-lcs-teacher-reads="${esc(nb(it.says))}"` : ''}`;
  if (it.write) return KIT.card(`<div class="fl-write" data-lcs-answer="${esc(it.write)}" style="width:${it.w}px"></div>`, attrs);
  const right = (it.pics || it.opts)[0], all = it.pics || it.opts;
  if (new Set(all).size !== all.length || all.length < 2) throw new Error('fr.lit-1-checks: deux réponses pareilles : ' + all.join(' / '));
  const opts = (it.order || rng.shuffle(all.slice())).map((w) => (it.pics ? { html: img(w, 50), choice: w.replace(/^=.*\//, '').replace(/_/g, ' '), ok: w === right } : { html: it.cur ? hand(w, 20) : tx(w), choice: w, ok: w === right }));
  const col = it.col || (it.opts && Math.max(...it.opts.map((o) => o.length)) > 15);
  return KIT.card(`<div class="fl-${it.fl}" style="display:flex;flex-direction:column;gap:6px">${top(it.top)}${it.q ? `<div class="fl-q">${EAR}<span>${tx(it.q)}</span></div>` : ''}<div class="dec-opts${col ? ' col' : ''}${it.pics ? ' fl-pics' : ''}${it.big ? ' fl-big' : ''}${it.cur ? ' fl-cur' : ''}">${opts.map(KIT.opt).join('')}</div></div>`, attrs);
}
const LINES = { copie: 2, phrase: 3 };   // Seyès rows of the writing parts
const COLS = { 'G1-053': 3 };
const needsCursive = (l) => l.some((x) => x.cur || (x.top && x.top.cur));
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const fr = (a, self) => String((a || {}).locale || 'en').slice(0, 2) === 'fr' && (!self || !self.id || self.id === id);
  const items = ITEMS.filter((x) => x.type === id);
  if (items.length) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (fr(a, this)) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(x.rng, it)), { cols: COLS[id] || 2, css: CSS + (needsCursive(items) ? `.fr-cur{font-family:'${FAM}';font-weight:400;letter-spacing:0}` + String(L1.fontFace()).replace(/<\/?style[^>]*>/g, '') : '') });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (fr(args, this)) return { tasks: WRITE[id].map(([tid, prompt, pic]) => ({ id: tid, prompt, picture: pic ? { theme: pic.split('/')[0], file: pic.split('/')[1] } : null, ...(/^copie/.test(tid) ? { promptHtml: `<style>.fr-cur{font-family:'${FAM}';font-weight:400;letter-spacing:0}</style>${String(L1.fontFace())}${hand(prompt, 30)}` } : {}), ...(LINES[tid.split(':')[0]] ? { linesHtml: L1.seyes(LINES[tid.split(':')[0]], { w: 660 }) } : {}) })) };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set(MINE.concat(Object.keys(WRITE)))].map((id) => [id, entry(id)]));
