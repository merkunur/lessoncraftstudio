/**
 * fi.units-lit-3-checks.js: the cards of the kartoitukset äidinkieli ja kirjallisuus, 3. luokka (Daily Teaching System, fi-units-lit-3, 2026-12-27).
 * Items: _fi-units-lit-3-checks-data.js (jaksot 1–6) and -data-2.js (7–17). The pages of these types are whole-page tasks, so each type gives the unit
 * checks cards of its own by `chain` (lib/native-pages.js); no page is touched. The direction stands once over the part (scripts/assessments/lists/fi.lit-3.json).
 * One page holds every card of a type (ruling seeds: 1); data-fi names the lesson of a card (ruling onlyHtmlLesson), data-lcs-nk its kind (kindOnly).
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { D: ITEMS } = require('./_fi-units-lit-3-checks-data.js');
require('./_fi-units-lit-3-checks-data-2.js');
const { esc, INK, TEAL } = KIT;

const CSS = `[data-dec] .nu-t{font-family:'Nunito',sans-serif;font-weight:700;font-size:17px;line-height:1.38;color:${INK}}
[data-dec] .nu-box{padding:5px 11px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;align-self:flex-start;box-sizing:border-box}
[data-dec] .nu-ord{font-family:'Nunito',sans-serif;font-weight:800;font-size:25px;line-height:31px;color:${INK};white-space:nowrap}
[data-dec] .nu-tag{font-family:'Nunito',sans-serif;font-weight:800;font-size:28px;line-height:32px;color:${TEAL};min-width:42px;text-align:center}
[data-dec] .nu-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16.5px;line-height:1.3;color:${TEAL}}
[data-dec] .nu-gap{display:inline-block;box-sizing:border-box;width:42px;height:30px;border:2px dashed #B5A88F;border-radius:7px;background:#FFFFFF;vertical-align:middle;margin:0 2px}
[data-dec] .nu-row{display:flex;align-items:center;gap:12px}
[data-dec] .nu-opts .dec-opts{gap:8px}
[data-dec] .nu-tre{flex-wrap:nowrap}[data-dec] .nu-opts .nu-tre{gap:5px}[data-dec] .nu-tre .dec-o{white-space:nowrap;padding:2px 7px;min-width:0;font-size:17px}
[data-dec] .nu-write{display:flex;box-sizing:border-box;height:48px;border:2px solid #8A8276;border-radius:8px;background:#FFFFFF;overflow:hidden}
[data-dec] .nu-write i{flex:1 1 0;border-left:2px solid #C8BFAE}[data-dec] .nu-write i:first-child{border-left:0}
[data-dec] .nu-opts .nu-pie .dec-o{font-size:15.5px;padding:2px 6px}
[data-dec] .ns-mark{flex:0 0 30px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;line-height:0}
[data-dec] .dec-opts.col .dec-o{font-size:16.5px}
[data-dec] .nu-opts .dec-opts.nu-lav{gap:7px}[data-dec] .dec-opts.nu-lav .dec-o{min-height:0;padding:3px 10px}
[data-dec] .dec-card{padding:5px}[data-dec] .nu-iso{font-size:18.5px}`;
const EAR = `<svg width="22" height="22" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const WGAP = (px) => `<span class="nu-gap" style="width:${px}px"></span>`, nob = (h) => `<span style="white-space:nowrap">${h}</span>`;

function top(t) {
  const o = [], row = (h, gap = 12) => `<div class="nu-row" style="gap:${gap}px">${h}</div>`, tag = (h) => `<b style="color:${TEAL}">${esc(h)}</b>`;
  if (t.ord) o.push(row(`<div class="nu-box nu-ord" style="font-size:${t.ord.length > 20 ? 17 : t.ord.length > 14 ? 19 : 22}px">${esc(t.ord)}</div>`));
  if (t.tekst2) o.push(`<div class="nu-t">${esc(t.tekst2)}</div>`);
  if (t.taivuta) o.push(row(`${/on$/.test(t.taivuta[0]) ? `<span class="nu-t" style="color:${TEAL}">${esc(t.taivuta[0])}</span>` : ''}<div class="nu-box nu-ord" style="font-size:21px">${esc(t.taivuta[1])}</div>${/on$/.test(t.taivuta[0]) ? '' : `<span class="nu-ord" style="font-size:21px;color:${TEAL}">→ ${esc(t.taivuta[0])}</span>`}`));
  if (t.runo) { const l = t.runo.slice(); o.push(`<div class="nu-box nu-t">${l.map((x) => (x ? `<div>${esc(x)}</div>` : '<div style="height:11px"></div>')).join('')}</div>`); }
  if (t.lista) o.push(`<div class="nu-box nu-t" style="min-width:215px"><div style="color:${TEAL};font-weight:800">${esc(t.listaHead)}</div>${t.lista.map(([a, b]) => `<div style="display:flex;justify-content:space-between;gap:18px"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>`);
  if (t.kaksi) o.push(`<div style="display:flex;flex-direction:column;gap:5px">${t.kaksi.map(([h, x]) => `<div class="nu-box nu-t" style="display:flex;gap:9px">${tag(h)}<span>${esc(x)}</span></div>`).join('')}</div>`);
  if (t.vihje) o.push(row(`<div class="nu-box nu-ord" style="font-size:19px">${esc(t.vihje)}</div>`));
  if (t.setn) { const [a, b] = t.setn; o.push(`<div class="nu-t">${esc(a)} ${nob(WGAP(84) + (/^[.,?!]/.test(b) ? '' : ' ') + esc(b.split(' ')[0]))}${esc(b.replace(/^\S*/, ''))}</div>`); }
  if (t.head || t.tekst) o.push(`<div class="nu-box nu-t">${t.head ? `<div style="color:${TEAL};font-weight:800">${esc(t.head)}</div>` : ''}${(t.tekst || []).map((l) => `<div>${esc(l)}</div>`).join('')}</div>`);
  return o.join('');
}
function card(rng, it) {
  const all = it.opts, line = it.write ? [] : it.fast ? it.fast.slice() : rng.shuffle(all.slice());
  const attrs = `data-fi="${it.les}" data-lcs-nk="${it.kind}" data-fc-item="${hash(JSON.stringify([it.type, it.ord, it.tekst2, it.taivuta, it.setn, it.vihje, it.head, it.tekst, it.q, it.runo, it.lista, it.kaksi, it.vaite, it.says, it.opts || it.write]))}"${it.says ? ` data-lcs-teacher-reads="${esc(it.says)}"` : ''}`;
  const pieces = [top(it)];
  if (it.write) {
    const box = `<div class="nu-write" data-lcs-answer="${esc(it.write)}" style="width:${it.wit === 3 ? 560 : it.wit === 2 ? 290 : 172}px"></div>`;
    if (it.says) pieces[0] = `<div class="nu-row"><span class="ns-mark">${EAR}</span>${box}</div>`; else pieces.push(box);
    return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${pieces.join('')}</div>`, attrs);
  }
  const right = all[0];
  if (new Set(all).size !== all.length || all.length < 2 || line.length !== all.length || line.some((x) => !all.includes(x))) throw new Error('fi.units-lit-3-checks: ' + it.type + ' ' + JSON.stringify(it));
  if (it.vaite) pieces.push(`<div class="nu-q">${esc(it.vaite)}</div>`);
  if (it.q && !SAID.has(it.type)) pieces.push(`<div class="nu-q">${esc(it.q)}</div>`);
  const opts = line.map((w) => ({ choice: w, ok: w === right, html: esc(w) }));
  const long = Math.max(...all.map((x) => x.length)), sum = all.join('').length;
  const col = COLS[it.type] === 3 || (!it.fast && (long > 14 || sum > (all.some((x) => /[ -]/.test(x)) ? 24 : 30)));
  const inner = `<div class="dec-opts${col ? ' col' : ''}${!col && sum > 20 ? (sum > 27 ? ' nu-tre nu-pie' : ' nu-tre') : ''}">${opts.map(KIT.opt).join('')}</div>`;
  if (it.says) return KIT.card(`<div class="nu-opts nu-row"><span class="ns-mark">${EAR}</span>${inner}</div>`, attrs);
  return KIT.card(`<div class="nu-opts" style="display:flex;flex-direction:column;gap:8px">${pieces.join('')}${inner}</div>`, attrs);
}
/* the direction over the part asks the question: the card does not repeat it */
const SAID = new Set('G3-739 G3-740 G3-672 G3-752 G3-744 G3-004 G3-837 G3-017 G3-768 G3-156 G3-747 G3-774 G3-773 G3-778 G3-707 G3-262 G3-755 G3-970 G3-689 G3-783 G3-762 G3-763 G3-450 G3-704 G3-779 G3-706 G3-703 G3-784 G3-816 G3-020'.split(' '));
const COLS = Object.fromEntries('G2-338 G2-285 G2-485 G3-398'.split(' ').map((t) => [t, 3]).concat([['G3-103', 1]]));
/* the tasks of the part the teacher listens to and of the writing part: [id, prompt] (scripts/assessments/rubrics/fi.json) */
const WRITE = {
  'G3-737': [['luen:majakka', 'Majakan valo. Myrsky oli katkaissut sähköt. Majakanvartija nosti lyhdyn ikkunaan ja odotti. ”Näkeekö kukaan noin pientä valoa?” hänen tyttärensä kysyi. Silloin mereltä kuului kolme lyhyttä törähdystä. ”Nyt tiedämme”, vartija sanoi ja hymyili.'], ['luen:juna', 'Viimeinen juna. Laituri oli tyhjä, ja kello löi kymmenen. Vanha konduktööri katsoi vielä kerran portaisiin. ”Odottakaa!” huusi joku. Poika juoksi alas soitinkotelo kainalossa. ”Juna ilman soittajaa on hiljainen juna”, konduktööri sanoi ja piti ovea auki.']],
  'G3-753': [['satu:ovi', 'Kirjoita satu, jossa joku löytää oven, joka näkyy vain kuutamolla. Käytä sadussa lukua kolme.'], ['satu:kivi', 'Kirjoita satu, jossa joku saa kiven, joka osaa vastata kysymyksiin. Käytä sadussa lukua kolme.']],
  'G3-748': [['tarina:avain', 'Kirjoita tarina avaimesta, joka ei sovi mihinkään oveen. Jaa tarina kappaleisiin ja ratkaise pulma lopussa.'], ['tarina:kirje', 'Kirjoita tarina kirjeestä, joka tulee kymmenen vuotta myöhässä. Jaa tarina kappaleisiin ja ratkaise pulma lopussa.']],
  'G3-777': [['esitelma:taito', 'Pidä kahden minuutin esitelmä jostakin, mitä osaat tehdä tai haluaisit oppia. Kerro kolme asiaa ja näytä yksi kuva tai esine.'], ['esitelma:elain', 'Pidä kahden minuutin esitelmä eläimestä, jonka tunnet hyvin tai josta haluat tietää lisää. Kerro kolme asiaa ja näytä yksi kuva tai esine.']],
  'G3-019': [['loitsu:hukka', 'Kirjoita loitsu, joka saa kadonneen tavaran tulemaan takaisin. Käytä alkusointua ja toistoa.'], ['loitsu:tuuli', 'Kirjoita loitsu, joka saa tuulen tyyntymään. Käytä alkusointua ja toistoa.']],
  'G3-756': [['runo:hiljaisuus', 'Kirjoita runo hiljaisuudesta. Käytä runossa vertausta ja jaa se säkeisiin.'], ['runo:kiire', 'Kirjoita runo kiireestä. Käytä runossa vertausta ja jaa se säkeisiin.']],
  'G3-766': [['tieto:siili', 'Kirjoita tietoteksti siilistä. Muistiinpanot: piikkejä jopa 6 000 – syö matoja ja hyönteisiä – liikkuu yöllä – nukkuu talven lehtikasassa – ei saa antaa maitoa.'], ['tieto:maja', 'Kirjoita tietoteksti majavasta. Muistiinpanot: kaataa puita hampaillaan – rakentaa padon – pesän ovi on veden alla – syö puun kuorta – läimäyttää häntänsä veteen varoitukseksi.']],
  'G3-694': [['mielipide:lelupaiva', 'Pitäisikö koulussa olla kerran kuussa lelupäivä? Kirjoita mielipiteesi ja kaksi perustelua.'], ['mielipide:ulkotunti', 'Pitäisikö yksi oppitunti päivässä pitää ulkona? Kirjoita mielipiteesi ja kaksi perustelua.']],
  'G3-782': [['puhtaaksi:kerho', 'Korjaa teksti ja kirjoita se puhtaaksi: peli kerho alkaa ensi tiistaina. ennenkuin tulet, pyydä kotoa lupa Kerhossa pelataan shakkia lautapelejä ja korttia'], ['puhtaaksi:tori', 'Korjaa teksti ja kirjoita se puhtaaksi: kirppu tori on lauantaina koulun pihalla. saat myydä kirjoja leluja ja pelejä Varaa pöytä opettajalta, ennenkuin tulet']],
};
const suomi = (a, self, id) => String((a || {}).locale || 'en').slice(0, 2) === 'fi' && (!self || !self.id || self.id === id);
const entry = (id) => ({ chain(spec) {
  const own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, items = ITEMS.filter((x) => x.type === id), o = {};
  if (items.length) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {};
    if (suomi(a, this, id)) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(x.rng, it)), { cols: COLS[id] || 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (suomi(args, this, id)) return { tasks: WRITE[id].map(([tid, prompt]) => ({ id: tid, prompt, picture: null })) };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set([...ITEMS.map((x) => x.type), ...Object.keys(WRITE)])].map((id) => [id, entry(id)]));
