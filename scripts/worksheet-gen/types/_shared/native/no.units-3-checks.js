/**
 * no.units-3-checks.js: the cards of the kartlegginger norsk 3. trinn (Daily Teaching System, batch no-units-3, 2026-12-23).
 * Items: _no-units-3-checks-data.js. The pages of these types are whole-page tasks, so each type gives the unit checks cards of its
 * own by `chain` (lib/native-pages.js); no page is touched. The direction stands once over the part
 * (scripts/assessments/lists/no.3-literacy.json). One page holds every card of a type (ruling seeds: 1); data-nt names the lesson a
 * card belongs to (ruling onlyHtmlLesson), data-lcs-nt its kind (kindOnly). Loads without the picture cache.
 * checkWrite: the tasks of the writing parts and of the parts the teacher listens to (scripts/assessments/rubrics/no.json).
 */
'use strict';
const KIT = require('../de-check-kit.js');
const P = require('../../../data/literacy/no-lit-1-bilder.js');
const CW = require('../../../templates/components-b6/cursive-writing.js');
const { ITEMS } = require('./_no-units-3-checks-data.js');
const { esc, INK, TEAL } = KIT;
const F = `font-family:'Nunito',sans-serif;`;
const CSS = `[data-dec] .nt-t{${F}font-weight:700;font-size:16.5px;line-height:1.36;color:${INK}}
[data-dec] .nt-box{padding:5px 10px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box;max-width:100%}
[data-dec] .nt-ord .nt-box{white-space:nowrap}[data-dec] .nt-ord{${F}font-weight:800;font-size:22px;line-height:28px;color:${INK}}
[data-dec] .nt-h{color:${TEAL};font-weight:800}
[data-dec] .nt-q{${F}font-weight:800;font-size:16px;line-height:1.28;color:${TEAL}}
[data-dec] .nt-gap{display:inline-block;box-sizing:border-box;height:25px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .nt-row{display:flex;align-items:center;gap:12px}
[data-dec] .nt-opts .dec-opts{gap:7px}[data-dec] .nt-opts .dec-opts.col .dec-o{font-size:16px;line-height:1.25;text-align:left}
[data-dec] .nt-pics .dec-o{padding:2px 7px;border-radius:14px}
[data-dec] .nt-small .dec-opts{gap:5px}[data-dec] .nt-small .dec-opts.col{gap:8px}[data-dec] .nt-small .dec-o{padding:3px 8px;min-width:0;font-size:16.5px}
[data-dec] .nt-write{display:block;box-sizing:border-box;height:46px;border:2px solid #8A8276;border-radius:8px;background:#FFFFFF}
[data-dec] .nt-fakta{display:grid;grid-template-columns:auto 1fr;gap:0 12px}[data-dec] .nt-fakta b{color:${TEAL};font-weight:800}
[data-dec] .nt-to{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-self:stretch}[data-dec] .nt-to .nt-box{align-self:stretch;font-size:15px;padding:5px 8px}
[data-dec] .nt-ear{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .nt-hand{position:relative;line-height:0}[data-dec] .nt-hand i{position:absolute;left:8px;bottom:0;font-style:normal;color:#5D5A54;white-space:pre}
[data-dec] .nt-n::before{content:attr(data-n) '. ';font-weight:800;color:${TEAL}}
[data-dec] .dec-card{padding:5px}`;
const EAR = `<svg width="22" height="22" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const pathOf = (x) => { const p = P[x] && P[x].p; if (!p) throw new Error('no.units-3-checks: ikke noe bilde for «' + x + '»'); return p; };
const img = (x, px) => (pathOf(x).startsWith('art:') ? require('../no-lit-1-kit.js').fig(pathOf(x), px) : KIT.picImg(pathOf(x), px));
const gap = (px) => `<span class="nt-gap" style="width:${px}px"></span>`;
const nob = (h) => `<span style="white-space:nowrap">${h}</span>`;
/* a line of text: _ is an open place (it stays with the mark behind it), the underlined word of a card */
const line = (t, it) => { const h = esc(t).replace(/(\S*)_(\S*)/, (m, a, b) => nob(esc('').concat(a, gap(it.wit || 70), b))); return it.strek ? h.replace(new RegExp(`(^|[^\\p{L}])(${it.strek})(?![\\p{L}])`, 'u'), '$1<span style="border-bottom:2.5px solid ' + TEAL + '">$2</span>') : h; };
const box = (h, cls = '') => `<div class="nt-box nt-t ${cls}">${h}</div>`;

/* ---- sammenhengende skrift: the child reads a word, or writes a printed name or sentence in joined writing on the line under it */
const JOINED = CW.cwFamily('no'), HAND = { h: 66, base: 45, x: 24, top: 6 };
function handRow(width) {
  const l = (y, c, d) => `<line x1="0" x2="${width}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="1.6"${d ? ' stroke-dasharray="5 5"' : ''}/>`;
  return `<svg width="${width}" height="${HAND.h}" viewBox="0 0 ${width} ${HAND.h}" aria-hidden="true">${l(HAND.top, '#C8BFAE')}${l(HAND.x, '#C8BFAE', 1)}${l(HAND.base, '#5D5A54')}${l(HAND.h - 2, '#C8BFAE')}</svg>`;
}
function handCard(it, attrs) {
  const W = it.full ? 600 : 292;
  return KIT.card(`<div style="width:${W}px"><div class="nt-t" style="font-size:20px">${esc(it.trykk)}</div><div style="position:relative;line-height:0;margin-top:5px">${handRow(W)}<div data-lcs-answer="${esc(it.write)}" style="position:absolute;left:0;top:0;width:${W}px;height:${HAND.h}px"></div></div></div>`, attrs);
}

function top(t) {
  const o = [];
  if (t.pic && t.hull) o.push(`<div class="nt-row">${img(t.pic, 50)}<span class="nt-ord">${esc(t.hull[0])}${gap(40)}${esc(t.hull[1])}</span></div>`);
  else if (t.pic && !t.write) o.push(`<div class="nt-row">${img(t.pic, 52)}</div>`);
  if (t.skrift) o.push(`<div style="font-family:${JOINED};font-size:36px;line-height:50px;color:${INK};padding:0 10px">${esc(t.skrift)}</div>`);
  if (t.ord) o.push(`<div class="nt-box ${t.setning ? 'nt-t' : 'nt-ord'}">${esc(t.ord)}</div>`);
  if (t.pil) o.push(`<div class="nt-row nt-ord"><span class="nt-box">${esc(t.pil)}</span><span style="color:${TEAL}">→</span>${gap(84)}</div>`);
  if (t.setn) { const [a, b] = t.setn, tail = /^[.?!,]/.test(b) ? b : b, m = /^(\S*)(.*)$/.exec(tail);
    o.push(`<div class="nt-t${t.svar ? ' nt-box' : ''}">${esc(a)} ${nob(gap(t.wit || 78) + esc(m[1]))}${esc(m[2])}${t.svar ? `<div>– ${esc(t.svar)}</div>` : ''}</div>`); }
  if (t.head || t.tekst) o.push(box(`${t.head ? `<div class="nt-h">${esc(t.head)}</div>` : ''}${(t.tekst || []).map((l) => (l ? (/^\d /.test(l) ? `<div class="nt-n" data-n="${l[0]}">${line(l.slice(2), t)}</div>` : `<div>${line(l, t)}</div>`) : '<div style="height:9px"></div>')).join('')}${t.list ? `<div class="nt-fakta">${t.list.map(([a, b]) => (t.sider ? `<span>${esc(a)}</span><b>${esc(b)}</b>` : `<b>${esc(a)}</b><span>${esc(b)}</span>`)).join('')}</div>` : ''}`));
  if (t.to) o.push(`<div class="nt-to">${t.to.map(([h, ...f]) => box(`<div class="nt-h">${esc(h)}</div>${f.map((x) => `<div>${esc(x)}</div>`).join('')}`)).join('')}</div>`);
  return o.join('');
}
const COLS = Object.fromEntries('G3-269 G3-533 G3-154 G3-159'.split(' ').map((t) => [t, 3]));
for (const t of 'G3-401'.split(' ')) COLS[t] = 1;
const NAMED = new Set(['G2-387']);   // the key says which words the pictures mean
const placed = (row, ok, at) => { if (at == null) return row; const r = row.filter((x) => x !== ok); r.splice(at, 0, ok); return r; };
function card(rng, it) {
  const all = it.pics || it.opts, row = it.write ? [] : it.fast ? it.fast.slice() : placed(rng.shuffle(all.slice()), all[0], it.at), cols = COLS[it.type] || 2, W = cols === 4 ? 126 : cols === 3 ? 180 : cols === 1 ? 600 : it.says ? 282 : 292;
  const attrs = `data-nt="${it.les}" data-lcs-nt="${it.kind}" data-fc-item="${hash(JSON.stringify(it))}"${it.says ? ` data-lcs-teacher-reads="${esc(it.says)}"` : ''}${it.says && (it.pic || it.pics) ? ` data-lcs-word="${esc(it.pics ? row.join(', ') : it.pic)}"` : ''}${NAMED.has(it.type) && it.pic ? ` data-lcs-names="${esc(it.pic)}"` : NAMED.has(it.type) && it.pics ? ` data-lcs-names="${esc(row.join(', '))}"` : ''}`;
  if (it.trykk) return handCard(it, attrs);
  const pieces = [top(it)];
  if (it.q) pieces.push(`<div class="nt-q">${esc(it.q)}</div>`);
  if (it.write) {
    const wr = `<span class="nt-write" data-lcs-answer="${esc(it.write)}" style="width:${it.setning ? 540 : it.lang ? 280 : 190}px${it.setning ? ';height:52px' : ''}"></span>`;
    if (it.pic) pieces[0] = `<div class="nt-row">${img(it.pic, 54)}${wr}</div>`;
    else if (it.says) pieces[0] = `<div class="nt-row"><span class="nt-ear">${EAR}</span>${wr}</div>`;
    else pieces.push(wr);
    return KIT.card(`<div style="display:flex;flex-direction:column;gap:7px;width:${W}px">${pieces.join('')}</div>`, attrs);
  }
  const right = all[0];
  if (new Set(all).size !== all.length || all.length < 2) throw new Error('no.units-3-checks: to like svar: ' + all.join(' / '));
  if (it.fast && (row.length !== all.length || row.some((x) => !all.includes(x)))) throw new Error('no.units-3-checks: ' + it.type + ' ' + JSON.stringify(it));
  const opts = row.map((x) => ({ choice: x, ok: x === right, html: it.pics ? img(x, 54) : esc(x) }));
  const wide = all.reduce((n, x) => n + (cols >= 3 ? 8.8 * x.length + 21 : 9.4 * x.length + 24), 0), col = !it.pics && !it.fast && (wide > W || Math.max(...all.map((x) => x.length)) > 13), fastCol = it.fast && (wide > W || (it.says && it.pic));
  const inner = `<div class="dec-opts${col || fastCol ? ' col' : ''}${it.pics ? ' nt-pics' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  if (it.says) return KIT.card(`<div class="nt-opts nt-row" style="width:${W}px"><span class="nt-ear">${EAR}</span>${it.pic ? img(it.pic, 58) : ''}${inner}</div>`, attrs);
  return KIT.card(`<div class="nt-opts${cols >= 3 ? ' nt-small' : ''}" style="display:flex;flex-direction:column;gap:7px;width:${W}px">${pieces.join('')}${inner}</div>`, attrs);
}

/* the tasks of the writing parts and of the parts the teacher listens to: [id, prompt, picture, html] */
const WRITE = {
  'G3-737': [['les:kasse', 'Kassa på stranda. En morgen lå det ei kasse i fjæra. Den var tung, og lokket satt fast. «Ikke rør den!» ropte Jonas. Men Lea hadde alt funnet en pinne. Hun vippet, og lokket ga etter med et knirk. De holdt pusten. Oppi lå femti par nye sokker, alle sammen stripete. «Da vet jeg hva jeg får til jul», sa Jonas. Mormor vasket sokkene, og hele gata fikk varme føtter den vinteren.'],
    ['les:hytte', 'Lyden på hytta. Midt på natta våknet Ada. Noen trommet på taket! Hun dyttet borti broren sin. «Hører du?» hvisket hun. Emil lyttet. Tromm, tromm, tromm. Så ble det stille. De listet seg ut på trappa med lommelykta. Der, øverst på taket, satt ei skjære med ei skje i nebbet. «Den spiller for oss», sa Emil. Dagen etter la de ut ei gryte også, så den fikk et helt trommesett.']],
  'G3-782': [['beskjed:bibliotek', 'Skriv beskjeden så alle kan lese den: Bøkene skal leveres på fredag. Legg dem i kassa ved døra. Hilsen Mina'], ['beskjed:plante', 'Skriv beskjeden så alle kan lese den: Plantene må ha vann i dag. Kanna står bak gardina. Hilsen Theo']],
  'G3-748': [['fortelling:dor', 'Skriv en fortelling. Filip finner ei lita dør bak bokhylla. Den er ikke låst. Hva er på den andre siden? Hvilket problem får han, og hvordan løser han det?'], ['fortelling:kart', 'Skriv en fortelling. Maja finner et kart i ei gammel jakke. Noen har tegnet et kryss ved elva. Hva skjer når hun leter? Hvilket problem får hun, og hvordan løser hun det?']],
  'G3-766': [['fakta:hare', 'Skriv en faktatekst om haren. Stikkord: brun om sommeren, hvit om vinteren · lange bakbein, løper fort · gress, kvister og bark · ungene har pels når de blir født'], ['fakta:sel', 'Skriv en faktatekst om selen. Stikkord: tykt spekklag holder den varm · luffer, svømmer fort · fisk og krabber · ungen drikker feit melk og vokser fort']],
  'G3-776': [['presentasjon:kan', 'Fortell om noe du kan mye om. Bruk stikkordene dine og et bilde eller en ting.'], ['presentasjon:lart', 'Fortell om noe nytt du har lært i år. Bruk stikkordene dine og et bilde eller en ting.']],
  'G3-694': [['mening:lekse', 'Skriv hva du mener: Bør skolen ha en dag i måneden uten skjermer? Gi to grunner, og avslutt med et forslag.'], ['mening:husdyr', 'Skriv hva du mener: Bør klassen ha et akvarium? Gi to grunner, og avslutt med et forslag.']],
  'G3-687': [['hoyt:eget', 'Les et stykke du har valgt og øvd på. Si først hva boka heter, og hvorfor du valgte det.'], ['hoyt:dikt', 'Les et dikt eller en tegneserie du har valgt og øvd på. Si først hvorfor du valgte teksten.']],
};
const norsk = (a, self, id) => String((a || {}).locale || 'en').slice(0, 2) === 'no' && (!self || !self.id || self.id === id);
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, items = ITEMS.filter((x) => x.type === id), o = {};
  if (items.length) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (norsk(a, this, id)) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(x.rng, it)), { cols: COLS[id] || 2, css: CSS + (items.some((it) => it.skrift) ? String(CW.cwFontFace('no')).replace(/<\/?style[^>]*>/g, '') : '') });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (norsk(args, this, id)) return { tasks: WRITE[id].map(([tid, prompt]) => ({ id: tid, prompt, picture: null })) };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set([...ITEMS.map((x) => x.type), ...Object.keys(WRITE)])].map((id) => [id, entry(id)]));
