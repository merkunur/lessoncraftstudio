/**
 * fi.units-lit-2-checks.js: the cards of the kartoitukset äidinkieli ja kirjallisuus, 2. luokka, and of the last check of 1. luokka
 * (Daily Teaching System, fi-units-lit-2, 2026-12-25). Items: _fi-units-lit-2-checks-data.js. The pages of these types are whole-page
 * tasks, so each type gives the unit checks cards of its own by `chain` (lib/native-pages.js); no page is touched. The layout is the one
 * of fi.units-lit-2-checks.js. The direction stands once over the part (scripts/assessments/lists/fi.lit-2.json). One page holds every
 * card of a type (ruling seeds: 1); data-fi names the lesson of a card (ruling onlyHtmlLesson), data-lcs-nk its kind (kindOnly).
 * Loads without the picture cache: pictures are read when a card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const P = require('../../../data/literacy/fi-lit-1-kuvat.js');
const { ITEMS } = require('./_fi-units-lit-2-checks-data.js');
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
[data-dec] .dec-card{padding:5px}[data-dec] .nu-iso{font-size:18.5px}`;
const EAR = `<svg width="22" height="22" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3 .6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
const EXTRA = { puu: 'tree/beech', kypärä: 'art:casque-velo' };
const pathOf = (w) => { const p = (P[w] && P[w].p) || EXTRA[w]; if (!p) throw new Error('fi.units-lit-2-checks: ei kuvaa sanalle ”' + w + '”'); return p; };
const img = (w, px) => (pathOf(w).startsWith('art:') ? require('./_fi-lit-1-kit.js').fig(pathOf(w), px) : KIT.picImg(pathOf(w), px));
const GAP = '<span class="nu-gap"></span>', WGAP = (px) => `<span class="nu-gap" style="width:${px}px"></span>`;
const nob = (h) => `<span style="white-space:nowrap">${h}</span>`;
const PX = 52;

function top(t) {
  const o = [], row = (h, gap = 12) => `<div class="nu-row" style="gap:${gap}px">${h}</div>`;
  if (t.tag) o.push(`<div class="nu-box nu-tag">${esc(t.tag)}</div>`);
  if (t.rekke) o.push(row(t.rekke.map((x) => `<span class="nu-rute" style="${x === '_' ? 'border-style:dashed;border-color:#B5A88F' : 'border-color:transparent'}">${x === '_' ? '' : esc(x)}</span>`).join(''), 6));
  if (t.ruter) o.push(`<div style="display:flex">${t.ruter.map((x, i) => `<span class="nu-rute" style="${i ? 'margin-left:-2px' : ''}">${esc(x)}</span>`).join('')}</div>`);
  if (t.rad) o.push(row(t.rad.map((x) => img(x, PX)).join(t.plus ? '<span class="nu-ord">+</span>' : ''), 10));
  if (t.pic && t.hull) o.push(row(img(t.pic, PX) + `<span class="nu-ord"${t.hull.join('').length > 5 ? ' style="font-size:20px"' : ''}>${esc(t.hull[0])}${GAP}${esc(t.hull[1])}</span>`));
  else if (t.pic && t.brikker) o.push(row(img(t.pic, PX) + `<span style="display:flex;gap:6px">${t.brikker.map((x) => `<span class="nu-rute nu-brikke">${esc(x)}</span>`).join('')}</span>`));
  else if (t.pic && !t.write) o.push(row(Array.from({ length: t.ganger || 1 }, () => img(t.pic, t.ganger ? 44 : PX)).join(''), 5));
  else if (t.ord) o.push(row(`<div class="nu-box nu-ord"${t.ord.length > 14 ? ` style="font-size:${t.ord.length > 20 ? 17 : 20}px"` : ''}>${esc(t.ord)}</div>` + (t.nuoli ? `<span class="nu-ord" style="font-size:21px;color:${TEAL}">${esc(t.nuoli[0])} → ${esc(t.nuoli[1])}</span>` : '')));
  if (t.lopuke) o.push(`<div class="nu-t nu-iso">${esc(t.lopuke[0].replace(/\S+$/, ''))}${nob(esc(/\S+$/.exec(t.lopuke[0])[0]) + (t.groot ? ' ' : '') + WGAP(t.groot ? 34 : 50) + esc(t.lopuke[1].split(' ')[0]))}${esc(t.lopuke[1].replace(/^\S*/, ''))}</div>`);
  if (t.runo) o.push(`<div class="nu-box nu-t">${t.runo.map((l) => (l ? `<div>${esc(l)}</div>` : '<div style="height:11px"></div>')).join('')}</div>`);
  if (t.lista) o.push(`<div class="nu-box nu-t" style="min-width:215px"><div style="color:${TEAL};font-weight:800">${esc(t.listaHead)}</div>${t.lista.map(([a, b]) => `<div style="display:flex;justify-content:space-between;gap:18px"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>`);
  if (t.kaksi) o.push(`<div style="display:flex;flex-direction:column;gap:5px">${t.kaksi.map(([h, x]) => `<div class="nu-box nu-t" style="display:flex;gap:9px"><b style="color:${TEAL}">${esc(h)}</b><span>${esc(x)}</span></div>`).join('')}</div>`);
  if (t.setn) o.push(`<div class="nu-t">${esc(t.setn[0])} ${nob(WGAP(84) + (/^[.?!]/.test(t.setn[1]) ? '' : ' ') + esc(t.setn[1]))}</div>`);
  if (t.sporre) o.push(`<div class="nu-box nu-t"><div>${WGAP(58)} ${esc(t.sporre[0])}</div><div>– ${esc(t.sporre[1])}</div></div>`);
  if (t.head || t.tekst) o.push(`<div class="nu-box nu-t">${t.head ? `<div style="color:${TEAL};font-weight:800">${esc(t.head)}</div>` : ''}${(t.tekst || []).reduce((a, l) => { if (a.length && !/^(Terveisin|–|Pelaamme|Juhla|Konsertti|Katsomme|Ty|Tavataan|Grillaamme|Paistamme)/.test(l)) a[a.length - 1] += ' ' + l; else a.push(l); return a; }, []).map((l) => `<div>${esc(l)}</div>`).join('')}</div>`);
  return o.join('');
}
/* the key names the pictures of a card, in the words the cards mean (ui keyPictures); not where the child reads the word on its own */
const namesOf = (it, line) => { const l = [...new Set([it.pic, ...(it.pics ? line : []), ...(it.rad || [])].filter(Boolean))]; return l.length ? ` data-lcs-names="${esc(l.join(', '))}"` : ''; };
/* the right answer at a place of its own, the others in the order of the seed */
const placed = (rng, all, at) => { const l = rng.shuffle(all.slice(1)); l.splice(at % all.length, 0, all[0]); return l; };
/* sentences that stand hulter til bulter are never printed in the order in which things happened */
const mixed = (rng, all, krono) => { for (;;) { const l = rng.shuffle(all.slice()); if (!krono || l.join('¦') !== krono.join('¦')) return l; } };
function card(rng, it) {
  const all = it.pics || it.opts, line = it.write ? [] : it.fast ? it.fast.slice() : it.at !== undefined ? placed(rng, all, it.at) : mixed(rng, all, it.krono);
  const attrs = `data-fi="${it.les}" data-lcs-nk="${it.kind}" data-fc-item="${hash(JSON.stringify([it.type, it.tag, it.pic, it.ord, it.setn, it.hull, it.head, it.tekst, it.q, it.rad, it.ruter, it.sporre, it.runo, it.lista, it.kaksi, it.lopuke, it.vaite, it.mon, it.says, it.pics || it.opts || it.write]))}"${it.says ? ` data-lcs-teacher-reads="${esc(it.says)}"` : ''}${namesOf(it, line)}`;
  const pieces = [top(it)];
  if (it.write) {
    const box = `<div class="nu-write" data-lcs-answer="${esc(it.write)}" style="width:${it.boxes ? it.boxes * 42 : it.wit === 3 ? 560 : it.wit === 2 ? 290 : 176}px">${it.boxes ? '<i></i>'.repeat(it.boxes) : ''}</div>`;
    if (it.mon) pieces[0] = `<div class="nu-row" style="gap:5px">${Array.from({ length: it.ganger }, () => img(it.pic, 44)).join('')}</div><div class="nu-t" style="display:flex;align-items:center;gap:7px;white-space:nowrap">${esc(it.mon[0])} ${box} ${esc(it.mon[1])}</div>`;
    else if (it.pic && !it.brikker) pieces[0] = `<div class="nu-row">${img(it.pic, PX)}${box}</div>`;
    else if (it.says) pieces[0] = `<div class="nu-row"><span class="ns-mark">${EAR}</span>${box}</div>`;
    else pieces.push(box);
    return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px">${pieces.join('')}</div>`, attrs);
  }
  const right = all[0];
  if (new Set(all).size !== all.length || all.length < 2) throw new Error('fi.units-lit-2-checks: kaksi samaa vastausta: ' + all.join(' / '));
  if (it.vaite) pieces.push(`<div class="nu-q">${esc(it.vaite)}</div>`);
  if (it.q) pieces.push(`<div class="nu-q">${esc(it.q)}</div>`);
  if (it.fast && (line.length !== all.length || line.some((x) => !all.includes(x)))) throw new Error('fi.units-lit-2-checks: ' + it.type + ' ' + JSON.stringify(it));
  const opts = line.map((w) => ({ choice: w, ok: w === right, html: it.pics ? img(w, PX) : esc(w) }));
  const col = it.opts && !it.fast && (Math.max(...it.opts.map((o) => o.length)) > 14 || (it.q && it.opts.join('').length > 25));
  const inner = `<div class="dec-opts${col || it.ved ? ' col' : ''}${it.ved ? ' nu-lav' : ''}${it.pics ? ' nu-pics' : ''}${it.pics && it.says ? ' nu-sma' : ''}${it.opts && !it.groot && !it.ved && (COLS[it.type] === 3) && it.opts.join('').length < 17 ? ' nu-tre' : ''}${it.groot ? ' nu-big' : ''}">${opts.map(KIT.opt).join('')}</div>`;
  if (it.says) return KIT.card(`<div class="nu-opts nu-row"><span class="ns-mark">${EAR}</span>${inner}</div>`, attrs);
  return KIT.card(`<div class="nu-opts" style="display:flex;flex-direction:${it.ved ? 'row;align-items:center;gap:14px' : 'column;gap:8px'}">${pieces.join('')}${inner}</div>`, attrs);
}
const COLS = Object.fromEntries('G2-703 G2-315 G2-005 G2-006 G2-725 G1-262 G2-358 G2-359'.split(' ').map((t) => [t, 3]).concat([['G2-180', 1]]));
/* the tasks of the part the teacher listens to and of the writing part: [id, prompt] (scripts/assessments/rubrics/fi.json) */
const WRITE = {
  'G2-654': [['luen:lokki', 'Lokki ja leipä. Elias söi leipää torin laidalla. Iso lokki tuli pöydän viereen ja katsoi häntä. ”Et saa mitään”, Elias sanoi. Silloin lokki nappasi koko leivän.'], ['luen:pipo', 'Kadonnut pipo. Noora etsi pipoaan koulun pihalta. Se ei ollut keinun alla eikä penkillä. ”Katso puuhun”, kaveri sanoi. Oksassa roikkui punainen pipo kuin iso omena.']],
  'G2-728': [['kerron:hauska', 'Kerro jostakin, mikä sai sinut nauramaan. Missä olit? Ketkä olivat mukana? Mitä tapahtui ensin, sitten ja lopuksi?'], ['kerron:onnistui', 'Kerro jostakin, missä onnistuit. Missä olit? Ketkä olivat mukana? Mitä tapahtui ensin, sitten ja lopuksi?']],
  'G2-007': [['satu:esine', 'Kirjoita satu, jossa eläin löytää metsästä taikaesineen. Mitä esine osaa? Miten sadussa käy?'], ['satu:toive', 'Kirjoita satu, jossa vaeltaja saa yhden toiveen. Mitä hän toivoo? Miten sadussa käy?']],
  'G2-736': [['tarina:jalki', 'Kirjoita tarina: Outo jälki pihalla. Kerro alussa, kuka ja missä. Sitten tapahtuu jotakin. Kerro lopuksi, miten kävi.'], ['tarina:paketti', 'Kirjoita tarina: Paketti ilman nimeä. Kerro alussa, kuka ja missä. Sitten tapahtuu jotakin. Kerro lopuksi, miten kävi.']],
  'G2-673': [['kirje:sukulainen', 'Kirjoita kirje sukulaiselle tai muulle tutulle aikuiselle. Kerro, mitä koulussa on tapahtunut, ja kysy häneltä jotakin.'], ['kirje:kaveri', 'Kirjoita kirje kaverille, joka on muuttanut. Kerro, mitä luokalle kuuluu, ja kysy häneltä jotakin.']],
  'G2-919': [['puhtaaksi:piha', 'Kirjoita tämä teksti puhtaaksi: Vanha omenapuu. Pihalla kasvaa omenapuu. Keväällä siinä on valkoiset kukat. Syksyllä keräämme omenat koriin.'], ['puhtaaksi:ranta', 'Kirjoita tämä teksti puhtaaksi: Päivä rannalla. Kävimme sunnuntaina rannalla. Vesi oli vielä kylmää. Söimme eväät ja rakensimme linnan.']],
  'G2-730': [['esitys:suomi', 'Pidä pieni esitys eläimestä, joka elää Suomessa. Kerro, miltä se näyttää, mitä se syö ja mikä siinä on erikoista.'], ['esitys:muualla', 'Pidä pieni esitys eläimestä, joka elää jossakin muualla kuin Suomessa. Kerro, miltä se näyttää, mitä se syö ja mikä siinä on erikoista.']],
  'G2-763': [['luen:naapuri', 'Uusi naapuri. Yläkertaan muutti uusi naapuri. Aamulla kuului tömps, tömps ja sitten iloinen vihellys. ”Asuuko siellä karhu?” Ida kysyi. Äiti nauroi. Portaissa seisoi pieni mummo, jolla oli jalassa isot tanssikengät.'], ['luen:sade', 'Sateen jälkeen. Sade loppui, ja aurinko tuli esiin. Pihan lätäköt kiilsivät kuin peilit. ”Mitä sinä etsit?” isä kysyi. Omar kyykistyi. Lätäkön reunalla kulki hitaasti etana, ja sillä oli kaikki maailman aika.']],
  'G1-006': [['kortti:onnittelu', 'Kirjoita onnittelukortti kaverille, joka täyttää kahdeksan vuotta. Muista tervehdys ja oma nimesi.'], ['kortti:kiitos', 'Kirjoita kiitoskortti ihmiselle, joka on auttanut sinua. Muista kertoa, mistä kiität, ja kirjoita oma nimesi.']],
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
