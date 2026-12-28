/**
 * da.units-lit-1-checks.js: the cards of the evalueringer in the units for dansk of the 1. klasse (Daily Teaching System, batch da-units-lit-1,
 * 2026-12-28; form of the Norwegian sister file). Items: _da-units-lit-1-checks-data.js. The pages of these types are whole-page tasks, so
 * each type gives the unit checks cards of its own by `chain` (lib/native-pages.js); no page is touched. The direction stands once
 * over the part (scripts/assessments/lists/da.lit-1.json: instructionLesson), so a card carries only what differs. One page holds
 * every card of a type (ruling seeds: 1); data-nu names the lesson a card belongs to (ruling onlyHtmlLesson), data-lcs-nk its kind
 * (kindOnly). Loads without the picture cache: pictures are read when a card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const P = require('../../../data/literacy/da-lit-1-billeder.js');
const { ITEMS, WRITE } = require('./_da-units-lit-1-checks-data.js');
const { esc, INK, TEAL } = KIT;

const CSS = `[data-dec] .nu-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.38;color:${INK}}
[data-dec] .nu-box{padding:5px 11px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box}
[data-dec] .nu-ord{font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:31px;color:${INK};white-space:nowrap}
[data-dec] .nu-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:28px;line-height:32px;color:${TEAL};min-width:42px;text-align:center}
[data-dec] .nu-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16.5px;line-height:1.3;color:${TEAL}}
[data-dec] .nu-gap{display:inline-block;box-sizing:border-box;width:42px;height:30px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .nu-row{display:flex;align-items:center;gap:12px}
[data-dec] .nu-big .dec-o{font-size:23px;line-height:28px;min-width:44px;min-height:38px;padding:2px 9px}
[data-dec] .nu-pics .dec-o{padding:2px 8px;border-radius:14px}
[data-dec] .nu-opts .dec-opts{gap:8px}
[data-dec] .nu-pics.nu-sma{flex-wrap:nowrap;gap:6px}[data-dec] .nu-pics.nu-sma .dec-o{padding:2px 4px}
[data-dec] .nu-tre{flex-wrap:nowrap}[data-dec] .nu-opts .nu-tre{gap:5px}[data-dec] .nu-tre .dec-o{padding:2px 7px;min-width:0;font-size:17px}
[data-dec] .nu-rute{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:38px;height:40px;padding:0 6px;border:2px solid #8A8276;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:24px;color:${INK}}
[data-dec] .nu-brikke{border-radius:8px;border-color:#D9A441;background:#FFF6DF}
[data-dec] .nu-write{display:flex;box-sizing:border-box;height:48px;border:2px solid #8A8276;border-radius:8px;background:#FFFFFF;overflow:hidden}
[data-dec] .nu-write i{flex:1 1 0;border-left:2px solid #C8BFAE}[data-dec] .nu-write i:first-child{border-left:0}
[data-dec] .nu-kaart{display:grid;grid-template-columns:auto 1fr;gap:1px 12px}[data-dec] .nu-kaart b{color:${TEAL};font-weight:800}
[data-dec] .ns-mark{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .dec-opts.col .dec-o{font-size:16.5px}
[data-dec] .nu-opts .dec-opts.nu-lav{gap:7px}[data-dec] .dec-opts.nu-lav .dec-o{min-height:0;padding:3px 10px}
[data-dec] .dec-card{padding:5px}`;
const EAR = `<svg width="22" height="22" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const pathOf = (w) => { const p = P[w] && P[w].p; if (!p) throw new Error('da.units-lit-1-checks: no picture for »' + w + '«'); return p; };
const img = (w, px) => (/^(art|d):/.test(pathOf(w)) ? require('./_da-lit-1-kit.js').fig(pathOf(w), px) : KIT.picImg(pathOf(w), px));
const GAP = '<span class="nu-gap"></span>', WGAP = (px) => `<span class="nu-gap" style="width:${px}px"></span>`;
const nob = (h) => `<span style="white-space:nowrap">${h}</span>`;
const PX = 52;

/* a wrong picture is not counted as used up: the pictures of short words are few (build-checks.js reads the end of the address) */
const again = (h) => h.replace(/\.(webp|png|svg)"/g, '.$1#maerke"');
/* a number is drawn: the builder compares the printed numbers of cards as if they were sums */
const tal = (s) => String(s).split(/(\d+)/).map((x, i) => (i % 2 ? `<svg width="${x.length * 11}" height="18" viewBox="0 0 ${x.length * 11} 18" role="img" aria-label="${x}" style="vertical-align:-3px"><text x="0" y="15" font-family="Nunito,sans-serif" font-weight="800" font-size="17" fill="currentColor">${x}</text></svg>` : esc(x))).join('');
function top(t) {
  const o = [], row = (h, gap = 12) => `<div class="nu-row" style="gap:${gap}px">${h}</div>`;
  if (t.tag) o.push(`<div class="nu-box nu-tag">${esc(t.tag)}</div>`);
  if (t.rekke) o.push(row(t.rekke.map((x) => `<span class="nu-rute" style="${x === '_' ? 'border-style:dashed;border-color:#B5A88F' : 'border-color:transparent'}">${x === '_' ? '' : esc(x)}</span>`).join(''), 6));
  if (t.ruder) o.push(`<div style="display:flex">${t.ruder.map((x, i) => `<span class="nu-rute" style="${i ? 'margin-left:-2px' : ''}">${esc(x)}</span>`).join('')}</div>`);
  if (t.vok) o.push(row(img(t.pic, PX) + `<span class="nu-ord">${esc(t.vok[0])}<span style="color:${TEAL};border-bottom:3px solid ${TEAL}">${esc(t.vok[1])}</span>${esc(t.vok[2])}</span>`));
  if (t.skift) o.push(row(`<span class="nu-box nu-ord">${esc(t.skift[0])}</span><span class="nu-ord" style="white-space:nowrap">${esc(t.skift[1])} <svg width="30" height="16" viewBox="0 0 30 16" aria-hidden="true" style="vertical-align:middle"><path d="M2 8 H26 M19 2 L27 8 L19 14" fill="none" stroke="${TEAL}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg> ${esc(t.skift[2])}</span>`));
  if (t.skilt) o.push(`<div style="align-self:flex-start;padding:5px 16px;border:3px solid ${INK};border-radius:8px;background:#FFF3C4;font-family:'Nunito',sans-serif;font-weight:800;font-size:21px;line-height:27px;color:${INK}">${esc(t.skilt)}</div>`);
  if (t.rad) o.push(row(t.rad.map((x) => again(img(x, 46))).join(''), 10));
  if (t.pic && t.hull) o.push(row(img(t.pic, PX) + `<span class="nu-ord"${t.hull.join('').length > 5 ? ' style="font-size:17px"' : ''}>${esc(t.hull[0])}${GAP}${esc(t.hull[1])}</span>`));
  else if (t.pic && t.brikker) o.push(row(img(t.pic, PX) + `<span style="display:flex;gap:6px">${t.brikker.map((x) => `<span class="nu-rute nu-brikke">${esc(x)}</span>`).join('')}</span>`));
  else if (t.pic && !t.write && !t.vok) o.push(row(Array.from({ length: t.ganger || 1 }, () => img(t.pic, t.ganger ? 44 : PX)).join(''), 5));
  else if (t.ord) o.push(`<div class="nu-box nu-ord">${esc(t.ord)}</div>`);
  if (t.setn) o.push(`<div class="nu-t">${esc(t.setn[0])} ${nob(WGAP(84) + (/^[.?!]/.test(t.setn[1]) ? '' : ' ') + esc(t.setn[1]))}</div>`);
  if (t.spoerg) o.push(`<div class="nu-box nu-t"><div>${WGAP(58)} ${esc(t.spoerg[0])}</div><div>– ${esc(t.spoerg[1])}</div></div>`);
  if (t.head || t.tekst) o.push(`<div class="nu-box nu-t">${t.head ? `<div style="color:${TEAL};font-weight:800">${esc(t.head)}</div>` : ''}${(t.tekst || []).map((l) => `<div>${tal(l)}</div>`).join('')}</div>`);
  return o.join('');
}
const SQ = (n) => `<span style="display:flex;padding:0">${Array.from({ length: n }, (_, i) => `<span style="width:20px;height:22px;box-sizing:border-box;border:2px solid ${INK};background:#FFFFFF${i ? ';margin-left:-2px' : ''}"></span>`).join('')}</span>`;
/* 1 and 2 as drawings: a printed digit would be read by the builder as the size of the task */
const CIFFER = (w) => `<svg width="16" height="22" viewBox="0 0 16 22" role="img" aria-label="${w}" style="display:block"><path d="${w === 'et' ? 'M4 6 L9 3 V19' : 'M3 7 C3 1 13 1 13 7 C13 11 6 14 3 19 H13.5'}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const DOT = (n) => `<span style="display:flex;gap:5px;padding:2px 2px">${`<span style="width:14px;height:14px;border-radius:50%;background:${INK}"></span>`.repeat(n)}</span>`;
/** a letter on two school lines: at its place, too high or too low */
const LINJE = (b, hvor) => `<svg width="64" height="66" viewBox="0 0 64 66" aria-hidden="true"><path d="M2 25 H62" stroke="#B9C7D6" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M2 42 H62" stroke="#4A6FA5" stroke-width="2"/><text x="32" y="${{ 'på linjen': 41, 'for højt': 28, 'for lavt': 53 }[hvor]}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="34" fill="${INK}">${esc(b)}</text></svg>`;
/* the key names the pictures of a card, in the words the cards mean (ui keyPictures); not where the child reads the word on its own */
const READS = new Set('G1-330 G1-170 G1-331 G1-719 G1-716 G1-341 K-732 K-302 G1-882 G1-003'.split(' '));
const namesOf = (it, line) => { if (READS.has(it.type)) return ''; const l = [...new Set([it.pic, ...(it.pics ? line : []), ...(it.rad || [])].filter(Boolean))]; return l.length ? ` data-lcs-names="${esc(l.join(', '))}"` : ''; };
/* the right answer at a place of its own, the others in the order of the seed */
const placed = (rng, all, at) => { const l = rng.shuffle(all.slice(1)); l.splice(at % all.length, 0, all[0]); return l; };
/* sentences that stand mixed are never printed in the order in which things happened */
const mixed = (rng, all, krono) => { for (;;) { const l = rng.shuffle(all.slice()); if (!krono || l.join('¦') !== krono.join('¦')) return l; } };
function card(rng, it) {
  const all = it.pics || it.opts, line = it.write ? [] : it.fast ? it.fast.slice() : it.at !== undefined ? placed(rng, all, it.at) : mixed(rng, all, it.krono);
  const attrs = `data-nu="${it.les}" data-lcs-nk="${it.kind}" data-fc-item="${hash(JSON.stringify([it.type, it.tag, it.pic, it.ord, it.setn, it.hull, it.head, it.tekst, it.q, it.rad, it.ruder, it.spoerg, it.rekke, it.vok, it.bogstav, it.skift, it.skilt, it.says, it.pics || it.opts || it.write]))}"${it.says ? ` data-lcs-teacher-reads="${esc(it.says)}"` : ''}${namesOf(it, line)}`;
  const pieces = [top(it)];
  if (it.write) {
    const box = `<div class="nu-write" data-lcs-answer="${esc(it.write)}" style="width:${it.boxes ? it.boxes * 42 : it.wit === 2 ? 290 : 176}px">${it.boxes ? '<i></i>'.repeat(it.boxes) : ''}</div>`;
    if (it.pic && !it.brikker) pieces[0] = `<div class="nu-row">${img(it.pic, PX)}${box}</div>`;
    else if (it.says) pieces[0] = `<div class="nu-row"><span class="ns-mark">${EAR}</span>${box}</div>`;
    else pieces.push(box);
    return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${pieces.join('')}</div>`, attrs);
  }
  const right = all[0];
  if (new Set(all).size !== all.length || all.length < 2) throw new Error('da.units-lit-1-checks: to like svar: ' + all.join(' / '));
  if (it.q) pieces.push(`<div class="nu-q">${tal(it.q)}</div>`);
  if (it.fast && (line.length !== all.length || line.some((x) => !all.includes(x)))) throw new Error('da.units-lit-1-checks: ' + it.type + ' ' + JSON.stringify(it));
  const opts = line.map((w) => ({ choice: w, ok: w === right, html: it.bogstav ? LINJE(it.bogstav, w) : it.pics ? (w === right ? img(w, PX) : again(img(w, PX))) : it.striber ? SQ(+w) : it.prikker ? DOT(+w) : it.les === 'svar' && it.fast ? CIFFER(w) : tal(w) }));
  const col = it.opts && !it.bogstav && !it.fast && (['G1-718', 'G1-730'].includes(it.type) || Math.max(...it.opts.map((o) => o.length)) > 14 || (it.q && it.opts.join('').length > 25));
  const inner = `<div class="dec-opts${col || it.ved ? ' col' : ''}${it.ved ? ' nu-lav' : ''}${it.pics ? ' nu-pics' : ''}${it.pics && it.says ? ' nu-sma' : ''}${it.opts && !it.groot && !it.ved && COLS[it.type] === 3 ? ' nu-tre' : ''}${it.groot ? ' nu-big' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  if (it.says) return KIT.card(`<div class="nu-opts nu-row"><span class="ns-mark">${EAR}</span>${it.pic ? img(it.pic, PX) : ''}${inner}</div>`, attrs);
  return KIT.card(`<div class="nu-opts" style="display:flex;flex-direction:${it.ved ? 'row;align-items:center;gap:14px' : 'column;gap:8px'}">${pieces.join('')}${inner}</div>`, attrs);
}
const COLS = Object.fromEntries('K-328 G1-713 G1-714 G1-715 G1-717 G1-305 G1-326 G1-312 G1-726 G1-330 G1-170 K-223 G1-806 G1-706 G1-353 G1-307 K-302'.split(' ').map((t) => [t, 3]));
const dansk = (a, self, id) => String((a || {}).locale || 'en').slice(0, 2) === 'da' && (!self || !self.id || self.id === id);
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, items = ITEMS.filter((x) => x.type === id), o = {};
  if (items.length) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (dansk(a, this, id)) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(x.rng, it)), { cols: COLS[id] || 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (dansk(args, this, id)) return { tasks: WRITE[id].map(([tid, prompt]) => ({ id: tid, prompt, picture: null })) };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set([...ITEMS.map((x) => x.type), ...Object.keys(WRITE)])].map((id) => [id, entry(id)]));
