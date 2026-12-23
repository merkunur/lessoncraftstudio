/**
 * nl.units-2-checks.js: the cards of the bloktoetsen taal groep 4 (Daily Teaching System, batch nl-units-2, 2026-12-22).
 * Items: _nl-units-2-checks-data.js. The pages of these types are whole-page tasks (a page of the year before, a text beside its
 * questions, a grid), so each type gives the unit checks cards of its own by `chain` (lib/native-pages.js); no page is touched.
 * The direction stands once over the part (scripts/assessments/lists/nl.json: instruction, instructionLesson), so a card carries
 * only what differs. One page holds every card of a type (ruling seeds: 1); data-nl names the lesson a card belongs to (ruling
 * onlyHtmlLesson), data-lcs-nk its kind (kindOnly). Loads without the picture cache: pictures are read when a card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const P = require('../../../data/literacy/nl-lit-2-prent.js');
const { ITEMS } = require('./_nl-units-2-checks-data.js');
const { esc, INK, TEAL } = KIT;
const CW = require('../../../templates/components-b6/cursive-writing.js');

const CSS = `[data-dec] .nu-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.38;color:${INK}}
[data-dec] .nu-box{padding:5px 11px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box}
[data-dec] .nu-mot{font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:31px;color:${INK};white-space:nowrap}
[data-dec] .nu-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:28px;line-height:32px;color:${TEAL};min-width:42px;text-align:center}
[data-dec] .nu-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16.5px;line-height:1.3;color:${TEAL}}
[data-dec] .nu-gap{display:inline-block;box-sizing:border-box;width:42px;height:30px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .nu-row{display:flex;align-items:center;gap:12px}
[data-dec] .nu-big .dec-o{font-size:23px;line-height:28px;min-width:44px;min-height:38px;padding:2px 9px}
[data-dec] .nu-pics .dec-o{padding:2px 8px;border-radius:14px}
[data-dec] .nu-opts .dec-opts{gap:8px}
[data-dec] .nu-pics.nu-klein{flex-wrap:nowrap;gap:6px}[data-dec] .nu-pics.nu-klein .dec-o{padding:2px 4px}
[data-dec] .nu-drie{flex-wrap:nowrap}[data-dec] .nu-opts .nu-drie{gap:5px}[data-dec] .nu-drie .dec-o{padding:2px 7px;min-width:0;font-size:17px}
[data-dec] .nu-cel{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:38px;height:40px;padding:0 6px;border:2px solid #8A8276;background:#FFFFFF;font-family:'Nunito',sans-serif;font-weight:800;font-size:24px;color:${INK}}
[data-dec] .nu-tegel{border-radius:8px;border-color:#D9A441;background:#FFF6DF}
[data-dec] .nu-write{display:flex;box-sizing:border-box;height:48px;border:2px solid #8A8276;border-radius:8px;background:#FFFFFF;overflow:hidden}
[data-dec] .nu-write i{flex:1 1 0;border-left:2px solid #C8BFAE}[data-dec] .nu-write i:first-child{border-left:0}
[data-dec] .nu-kaart{display:grid;grid-template-columns:auto 1fr;gap:1px 12px}[data-dec] .nu-kaart b{color:${TEAL};font-weight:800}
[data-dec] .ns-mark{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .dec-opts.col .dec-o{font-size:16.5px}
[data-dec] .dec-card{padding:5px}`;
const EAR = `<svg width="22" height="22" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const pathOf = (w) => { const p = P[w] && P[w].p; if (!p) throw new Error('nl.units-2-checks: geen plaatje voor ‘' + w + '’'); return p; };
const img = (w, px) => (pathOf(w).startsWith('art:') ? require('../nl-lit-1-kit.js').fig(pathOf(w), px) : KIT.picImg(pathOf(w), px));
const GAP = '<span class="nu-gap"></span>', WGAP = '<span class="nu-gap" style="width:84px"></span>';
const nob = (h) => `<span style="white-space:nowrap">${h}</span>`;
const PX = 52;
// the joined hand of the Dutch writing pages; it reaches further below its line than a printed letter
const HAND = CW.cwFamily('nl');
const hand = (w, px) => `<span style="display:inline-block;padding:${Math.round(px * 0.12)}px 2px ${Math.round(px * 0.3)}px;font-family:'${HAND}';font-weight:400;font-size:${px}px;line-height:${Math.round(px * 1.5)}px;letter-spacing:0;word-spacing:.25em;white-space:nowrap;color:${INK}">${esc(w)}</span>`;

function top(t) {
  const o = [];
  if (t.titel) o.push(`<div class="nu-box nu-t" style="color:${TEAL};font-weight:800">${esc(t.titel)}</div>`);
  if (t.oor) o.push(`<div class="nu-row"><span class="ns-mark">${EAR}</span></div>`);
  if (t.schrift) o.push(`<div class="nu-box">${hand(t.schrift, 34)}</div>`);
  if (t.kaart) o.push(`<div class="nu-box nu-t nu-kaart">${t.kaart.map(([a, b]) => `<b>${esc(a)}</b><span>${esc(b)}</span>`).join('')}</div>`);
  if (t.tag) o.push(`<div class="nu-box nu-tag">${esc(t.tag)}</div>`);
  if (t.reeks) o.push(`<div class="nu-row" style="gap:6px">${t.reeks.map((x) => (x === '_' ? '<span class="nu-cel" style="border-style:dashed;border-color:#B5A88F"></span>' : `<span class="nu-cel" style="border-color:transparent">${esc(x)}</span>`)).join('')}</div>`);
  if (t.blok) o.push(`<div style="display:flex">${t.blok.map((x, i) => `<span class="nu-cel" style="${i ? 'margin-left:-2px' : ''}">${esc(x)}</span>`).join('')}</div>`);
  if (Array.isArray(t.som)) o.push(`<div class="nu-row" style="gap:8px">${img(t.som[0], PX)}<span class="nu-mot">+</span>${img(t.som[1], PX)}</div>`);
  if (t.rij) if (Array.isArray(t.rij)) o.push(`<div class="nu-row" style="gap:10px">${t.rij.map((x) => img(x, 46)).join('')}</div>`);
  if (t.van) o.push(`<div class="nu-row"><span class="nu-box nu-mot">${esc(t.mot)}</span><span class="nu-mot" style="font-size:21px;color:#C9552E">${esc(t.van[0])} → ${esc(t.van[1])}</span></div>`);
  else if (t.pic && t.gat) o.push(`<div class="nu-row" style="gap:7px">${img(t.pic, PX)}${t.fois ? img(t.pic, PX) : ''}<span class="nu-mot">${esc(t.gat[0])}${GAP}${esc(t.gat[1])}</span></div>`);
  else if (t.pic && t.mot) o.push(`<div class="nu-row" style="gap:8px">${img(t.pic, 44)}<span class="nu-mot" style="font-size:20px">${esc(t.mot)}</span></div>`);
  else if (t.pic && t.tegels) o.push(`<div class="nu-row">${img(t.pic, PX)}<span style="display:flex;gap:6px">${t.tegels.map((x) => `<span class="nu-cel nu-tegel">${esc(x)}</span>`).join('')}</span></div>`);
  else if (t.pic && !t.write) o.push(`<div class="nu-row" style="gap:5px">${Array.from({ length: t.fois || 1 }, () => img(t.pic, t.fois ? 44 : PX)).join('')}</div>`);
  else if (t.mot) o.push(`<div class="nu-box nu-mot">${esc(t.mot).replace(/\[(.+?)\]/g, '<span style="color:#C9302C">$1</span>')}</div>`);
  if (t.hussel) o.push(`<div class="nu-row" style="gap:7px">${t.hussel.map((x) => `<span class="nu-cel nu-tegel" style="font-size:19px${x === t.eerst ? ';border:4px solid ' + INK : ''}">${esc(x)}</span>`).join('')}</div>`);
  if (t.zingat) { const [a, z] = t.zingat, m = /^(.*?)(\S*)$/.exec(a), e = /^(\S*)(.*)$/.exec(z); o.push(`<div class="nu-t">${esc(m[1])}${nob(esc(m[2]) + GAP + esc(e[1]))}${esc(e[2])}</div>`); }
  if (t.zin) o.push(`<div class="nu-t">${esc(t.zin[0])} ${nob(WGAP + (t.zin[1] === '.' ? '.' : ''))} ${t.zin[1] === '.' ? '' : esc(t.zin[1])}</div>`);
  if (t.vraag) o.push(`<div class="nu-box nu-t"><div>${WGAP.replace('84px', '58px')} ${esc(t.vraag[0])}</div><div>– ${esc(t.vraag[1])}</div></div>`);
  if (t.rijmpje) o.push(`<div class="nu-box nu-t"><div>${esc(t.rijmpje[0])}</div><div>${esc(t.rijmpje[1])} ${nob(WGAP.replace('84px', '70px') + '.')}</div></div>`);
  if (t.tekst && t.tekst.length) o.push(`<div class="nu-box nu-t">${t.tekst.map((l) => (l ? `<div>${esc(l).replace(/__/g, WGAP.replace('84px', '64px'))}</div>` : '<div style="height:10px"></div>')).join('')}</div>`);
  return o.join('');
}
function card(rng, it0) {
  // the full stop belongs to the sentence, not to the answer: it stands behind the open place
  const it = it0.zin && !it0.zin[1] && it0.opts.every((x) => /\.$/.test(x)) ? { ...it0, zin: [it0.zin[0], '.'], opts: it0.opts.map((x) => x.slice(0, -1)) } : it0;
  // the names of the pictures, for the teacher's key (ui keyPictures): a child may call a picture by another name
  const namen = [...(Array.isArray(it.som) ? it.som : []), ...(Array.isArray(it.rij) ? it.rij : []), ...(it.pic ? [it.pic] : []), ...(it.pics || [])].filter((x, i, a) => a.indexOf(x) === i);
  const attrs = `${namen.length ? `data-lcs-names="${esc(namen.join(', '))}" ` : ''}data-nl="${it.les}" data-lcs-nk="${it.kind}" data-fc-item="${hash(JSON.stringify([it.type, it.tag, it.pic, it.mot, it.van, it.zin, it.zingat, it.gat, it.tekst, it.q, it.rij, it.som, it.vraag, it.rijmpje, it.reeks, it.titel, it.schrift, it.says, it.pics || it.opts || it.write]))}"${it.says ? ` data-lcs-teacher-reads="${esc(it.says)}"` : ''}`;
  const pieces = [top(it)];
  if (it.write) {
    const box = `<div class="nu-write" data-lcs-answer="${esc(it.write)}" style="width:${it.boxes ? it.boxes * 42 : it.wit === 3 ? 560 : it.wit === 2 ? 290 : 176}px">${it.boxes ? '<i></i>'.repeat(it.boxes) : ''}</div>`;
    if (it.pic && !it.tegels) pieces[0] = `<div class="nu-row">${img(it.pic, PX)}${box}</div>`;
    else if (it.says) pieces[0] = `<div class="nu-row"><span class="ns-mark">${EAR}</span>${box}</div>`;
    else pieces.push(box);
    return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${pieces.join('')}</div>`, attrs);
  }
  const all = it.pics || it.opts, right = all[0];
  if (new Set(all).size !== all.length || all.length < 2) throw new Error('nl.units-2-checks: twee dezelfde antwoorden: ' + all.join(' / '));
  if (it.q) pieces.push(`<div class="nu-q">${esc(it.q)}</div>`);
  const row = it.vast ? it.vast.slice() : rng.shuffle(all.slice());
  if (it.vast && (row.length !== all.length || row.some((x) => !all.includes(x)))) throw new Error('nl.units-2-checks: ' + it.type + ' ' + JSON.stringify(it));
  if (it.plek) { row.splice(row.indexOf(right), 1); row.splice(it.plek - 1, 0, right); }
  const opts = row.map((w) => ({ choice: w, ok: w === right, html: it.pics ? img(w, it.px || PX) : it.hokjes ? `<span style="display:flex;padding:3px 0">${Array.from({ length: +w }, (_, i) => `<span style="width:20px;height:22px;box-sizing:border-box;border:2px solid ${INK};background:#FFFFFF${i ? ';margin-left:-2px' : ''}"></span>`).join('')}</span>` : it.stippen ? `<span style="display:flex;gap:3px;padding:6px 0">${`<span style="width:10px;height:10px;border-radius:50%;background:${INK}"></span>`.repeat(+w)}</span>` : esc(w) }));
  const col = it.rij === 1 || ONDER.has(it.type) || (it.opts && Math.max(...it.opts.map((o) => o.length)) > 14);
  return KIT.card(`<div class="nu-opts" style="display:flex;flex-direction:${it.naast ? 'row;align-items:center;gap:14px' : 'column;gap:8px'}">${pieces.join('')}<div class="dec-opts${col || it.naast ? ' col' : ''}${it.pics ? ' nu-pics' : ''}${it.px ? ' nu-klein' : ''}${it.opts && !it.groot && !it.naast && !it.vast && COLS[it.type] === 3 ? ' nu-drie' : ''}${it.groot ? ' nu-big' : ''}">${opts.map(KIT.opt).join('')}</div></div>`, attrs);
}
const COLS = Object.fromEntries('G1-328 G2-106 G2-891 G2-112 G1-263 G2-638 G2-335 G2-930 G2-673 G2-387 G2-384'.split(' ').map((k) => [k, 3]));
const ONDER = new Set(['G2-656', 'G2-106', 'G2-638', 'G2-930', 'G2-673', 'G2-335', 'G2-650']);   // the answers stand under each other
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, items = ITEMS.filter((x) => x.type === id);
  return { checkPage(args, ctx) {
    const a = args || {}, x = ctx || {};
    if (String(a.locale || 'en').slice(0, 2) === 'nl' && (!this || !this.id || this.id === id)) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(x.rng, it)), { cols: COLS[id] || 2, css: CSS + (items.some((it) => it.schrift) ? String(CW.cwFontFace('nl')).replace(/<\/?style[^>]*>/g, '') : '') });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  } };
} });
// the handwriting task: three words to copy, the own name, a printed sentence to write joined; the rows are those of the writing parts of groep 4
const proef = (woorden, zin) => {
  const { rowSvg } = require('../info-text.js')._parts, sub = (s) => `<p style="margin:8px 0 2px;font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;color:${TEAL}">${esc(s)}</p>`, row = (px) => `<div class="tc-wrow">${rowSvg(px, 44)}</div>`;
  return CW.cwFontFace('nl') + sub('1. Schrijf de woorden over in verbonden schrift.') + `<div style="display:flex;justify-content:space-between;gap:16px">${woorden.map((w) => `<div style="flex:1 1 0">${hand(w, 34)}<div style="height:8px"></div>${row(205)}</div>`).join('')}</div>`
    + sub('2. Schrijf je eigen naam in verbonden schrift. Begin met een hoofdletter.') + row(660)
    + sub('3. Schrijf deze zin in verbonden schrift.') + `<p class="nu-zin" style="margin:0 0 2px;font-family:'Nunito',sans-serif;font-weight:700;font-size:20px;color:${INK}">${esc(zin)}</p>` + row(660) + row(660)
    + sub('4. Zet een ster bij je mooiste woord en een pijl bij een letter die je nog oefent.');
};
// the writing part of a unit (scripts/assessments/rubrics/nl.json): a true story, a talk in a group of four (heard, not written), a piece
// of handwriting; the other copying and reading pages have no writing part in Dutch
const WRITE = {
  'G2-669': [
    ['meegemaakt:kwijt', 'Ben jij wel eens iets kwijt geweest? Vertel hoe het begon, wat er gebeurde en hoe het afliep.'],
    ['meegemaakt:nat', 'Ben jij wel eens kletsnat geworden? Vertel hoe het begon, wat er gebeurde en hoe het afliep.'],
  ],
  'G2-657': [
    ['gesprek:spel', 'Welk spel doen jullie vrijdag op het plein? Kies samen één spel. Praat vijf minuten.'],
    ['gesprek:boek', 'Welk boek leest je juf of meester hierna voor? Kies samen één boek. Praat vijf minuten.'],
  ],
  'G2-929': [
    ['schrift:mat', 'Schrijf over: fiets, brood, lamp. Schrijf je naam. Schrijf deze zin: De kat slaapt op de mat.', () => proef(['fiets', 'brood', 'lamp'], 'De kat slaapt op de mat.'), 'Laat zien hoe je in verbonden schrift schrijft. Neem rustig de tijd.'],
    ['schrift:meer', 'Schrijf over: trein, kopje, worm. Schrijf je naam. Schrijf deze zin: De boot vaart op het meer.', () => proef(['trein', 'kopje', 'worm'], 'De boot vaart op het meer.'), 'Laat zien hoe je in verbonden schrift schrijft. Neem rustig de tijd.'],
  ],
  'G2-642': [], 'G2-654': [],
};
const write = (id) => ({ chain(spec) {
  const own = typeof spec.checkWrite === 'function' ? spec.checkWrite : null;
  return { checkWrite(args, ctx) {
    if (String((args || {}).locale || 'en').slice(0, 2) === 'nl' && (!this || !this.id || this.id === id)) return { tasks: WRITE[id].map(([tid, prompt, lines, lead]) => ({ id: tid, prompt, picture: null, ...(lines ? { promptHtml: esc(lead), linesHtml: lines() } : {}) })) };
    return own ? own.call(this, args, ctx) : { tasks: [] };
  } };
} });
module.exports = Object.fromEntries([...new Set(ITEMS.map((x) => x.type))].map((id) => [id, entry(id)]).concat(Object.keys(WRITE).map((id) => [id, write(id)])));
// the drawing of one card, for the ladders that choose their cards by hand (scripts/assessments/authored/nl-lit-2.js); no type of its own
Object.defineProperties(module.exports, { card: { value: card }, css: { value: CSS } });
