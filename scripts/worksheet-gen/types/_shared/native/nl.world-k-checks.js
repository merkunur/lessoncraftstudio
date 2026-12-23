/**
 * nl.world-k-checks.js: the cards and the observation tasks of the looks (kijkmomenten) of groep 2, natuur en techniek and mens en
 * maatschappij (Daily Teaching System, batch nl-units-world-k, 2026-12-23). The adult reads one question aloud, the child of five
 * circles a picture or a sign; and in one part the child plays, builds, does or tells something while the teacher watches
 * (checkWrite; what to look for stands in scripts/assessments/rubrics/nl.json). No card asks a child to read.
 * Every card leaves room for the picture mark the adult names (scripts/assessments/lib/listen-marks.js). The questions stand in
 * _nl-world-k-checks-data.js. Level 2 gives the cards of the look of the unit, level 1 those of the looks of the year, level 3 those
 * of the beginning of groep 3 (_nl-world-k-checks-begin.js). No page is touched: the cards come in by `chain` (lib/native-pages.js).
 * Loads without the picture cache: a picture is read when its card is drawn.
 */
'use strict';
const KIT = require('../de-check-kit.js');
const { SIGNS, T } = require('./_nl-world-k-checks-data.js');
const BEGIN = require('./_nl-world-k-checks-begin.js');
const { esc, INK, TEAL } = KIT;
const kit = () => require('./_nl-world-k-kit.js');

const CSS = `[data-dec] .ns-q{font-family:'Nunito',sans-serif;font-weight:800;font-size:16px;line-height:1.32;color:${TEAL};display:flex;gap:6px;align-items:flex-start}
[data-dec] .ns-q>span:last-child{flex:0 0 auto;width:var(--qw)}
[data-dec] .ns-mark{flex:0 0 auto;width:30px;height:30px;line-height:0;display:inline-flex;align-items:center;justify-content:center}
[data-dec] .nwk-lead{align-self:flex-start;padding:4px 8px;border:2px solid #C8BFAE;border-radius:12px;background:#FFFDF8;line-height:0}
[data-dec] .nwk-w{display:block;font-family:'Nunito',sans-serif;font-weight:800;font-size:13.5px;line-height:17px;margin-top:2px;text-align:center;color:${INK};max-width:104px}
[data-dec] .nwk-opts .dec-o{padding:4px 7px;border-radius:14px;display:inline-flex;flex-direction:column;align-items:center;justify-content:center}
[data-dec] .dec-card{padding:4px}`;
const EAR = `<svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 7.5 a4.5 4.5 0 1 1 9 0 c0 2.6 -2.6 3.4 -2.6 5.6 a2.4 2.4 0 0 1 -4.4 1.3" fill="none" stroke="${TEAL}" stroke-width="2" stroke-linecap="round"/><path d="M8 7.6 a1.6 1.6 0 1 1 3.1 0.6" fill="none" stroke="${TEAL}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16); };
/** every picture key of the kit of the pages, and thumb:1 / thumb:0 */
const draw = (p, w, h = w) => (p.startsWith('thumb:') ? kit().duim(p === 'thumb:1', Math.min(w, 44)) : kit().pic(p, w, h));
/* letters and figures inside an answer picture (112, the sign of the crossing guard, the number of a house) are drawn as strokes: the
 * builder names an answer by the text it finds in it, and the answer page would say "zz" or "STOP" instead of the word of the picture */
const STROKE = { 0: 'M.3 0C0 0 0-.7.3-.7S.6 0 .3 0', 1: 'M.12-.52L.34-.7V0', 2: 'M.06-.5C.06-.78.56-.78.52-.46C.5-.3.2-.16.06 0H.56', 3: 'M.08-.62C.24-.78.54-.7.5-.52C.48-.38.3-.37.24-.37C.62-.37.6 0 .3 0C.18 0 .1-.04.06-.12', 4: 'M.42 0V-.7L.04-.2H.58', 5: 'M.52-.7H.14L.1-.38C.3-.48.56-.42.54-.2C.52.02.2.04.07-.1', 6: 'M.46-.68C.1-.56.02 0 .3 0C.6 0 .6-.42.32-.42C.16-.42.08-.3.08-.2', 7: 'M.06-.7H.56L.22 0', 8: 'M.3-.38C.06-.4.06-.7.3-.7S.54-.4.3-.38C.02-.36.02 0 .3 0S.58-.36.3-.38', 9: 'M.14-.02C.5-.14.58-.7.3-.7C0-.7 0-.28.28-.28C.44-.28.52-.4.52-.5',
  z: 'M.1-.42H.5L.1 0H.5', S: 'M.52-.6C.4-.74.08-.74.08-.54C.08-.34.54-.4.54-.17C.54.04.18.04.06-.1', T: 'M.04-.7H.56M.3-.7V0', O: 'M.3 0C-.04 0-.04-.7.3-.7S.64 0 .3 0', P: 'M.1 0V-.7H.32C.6-.7.6-.32.32-.32H.1', H: 'M.08 0V-.7M.52 0V-.7M.08-.36H.52', '?': 'M.1-.54C.12-.78.54-.76.5-.5C.48-.38.3-.36.3-.2M.3-.02V0', '+': 'M.06-.34H.54M.3-.58V-.1', '−': 'M.08-.34H.52' };
const strokes = (html) => html.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (m, at, word) => {
  const a = (n) => (new RegExp('(?:^|[\\s;"])' + n + '\\s*[=:]\\s*"?([^";]+)').exec(at) || [])[1], z = parseFloat(a('font-size') || '16'), cs = [...word.trim()], w = cs.length * 0.64;
  for (const c of cs) if (!STROKE[c]) throw new Error('nl.world-k-checks: no strokes for ' + c);
  const x = Number(a('x') || 0) - (a('text-anchor') === 'middle' ? w * z / 2 : a('text-anchor') === 'end' ? w * z : 0), y = Number(a('y') || 0) + (/central|middle/.test(a('dominant-baseline') || '') ? z * 0.35 : 0);
  return `<g${a('transform') ? ` transform="${a('transform')}"` : ''} fill="none" stroke="${a('fill') || INK}" stroke-linecap="round" stroke-linejoin="round">${cs.map((c, i) => `<path transform="translate(${(x + i * 0.64 * z).toFixed(2)} ${y.toFixed(2)}) scale(${z})" stroke-width=".13" d="${STROKE[c]}"/>`).join('')}</g>`; });
const scene = (p) => !p.startsWith('thumb:') && kit().isScene(p);
/** the row of signs under every card of a part: always the same, in the order of the page */
const signs = (id, wide) => SIGNS[id].map(([w, p]) => ({ choice: w, html: strokes(scene(p) ? draw(p, !wide && SIGNS[id].length > 2 ? 64 : 84, !wide && SIGNS[id].length > 2 ? 48 : 63) : draw(p, SIGNS[id].length > 3 ? 52 : wide ? 60 : 50)).replace(/\.(webp|png|svg)"/g, '.$1#teken"') + (id === 'duim' ? '' : `<span class="nwk-w"${!wide && SIGNS[id].length > 2 ? ' style="font-size:12px;line-height:14px"' : ''}>${esc(w)}</span>`) }));
function card(id, it, wide, px) {
  // beside a scene a single thing stands in a frame of the same size: the size never gives the answer away
  const any = !it.s && [it.r, ...it.x].some((o) => scene(o[1])), [sw, sh] = it.l ? [112, 84] : [148, 111];
  const opt = ([w, p]) => ({ choice: w, html: strokes(scene(p) ? draw(p, sw, sh) : any ? `<span style="display:flex;align-items:center;justify-content:center;width:${sw}px;height:${sh}px">${draw(p, sh - 6)}</span>` : draw(p, wide ? px || 76 : 62)) });
  let opts;
  if (it.s) opts = signs(it.s, wide).map((o, i, L) => ({ ...o, choice: o.choice + (it.n ? ` (${it.n})` : ''),   // n: which picture, for the answer page only
    ok: i === it.r, ...(!wide && L.length > 2 ? { style: 'width:80px;box-sizing:border-box;padding:4px 1px' } : {}) }));
  else { opts = it.x.map((o) => ({ ...opt(o), ok: false })); opts.splice(it.at, 0, { ...opt(it.r), ok: true }); }
  if (opts.filter((o) => o.ok).length !== 1 || new Set(opts.map((o) => o.choice)).size !== opts.length) throw new Error('nl.world-k-checks ' + id + ': ‘' + it.q + '’ needs one right answer among different ones');
  const lead = it.l ? `<div class="nwk-lead"${wide ? ' style="align-self:center"' : ''}>${scene(it.l) ? draw(it.l, wide ? 124 : 150, wide ? 93 : 112) : draw(it.l, /^x:(stem|rij)/.test(it.l) ? 150 : 70, 70)}</div>` : '';
  return KIT.card(`<div style="display:flex;flex-direction:column;gap:8px"><div class="ns-q" style="--qw:${wide ? 587 : 249}px"><span class="ns-mark">${EAR}</span><span>${esc(it.q)}</span></div><div style="display:flex;flex-direction:${wide ? 'row' : 'column'};gap:${wide ? 18 : 8}px;align-items:${wide ? 'center' : 'flex-start'}">${lead}<div class="dec-opts nwk-opts"${wide ? '' : ` style="width:288px${it.s && opts.length > 2 ? ';gap:12px;flex-wrap:nowrap' : ''}"`}>${opts.map(KIT.opt).join('')}</div></div></div>`,
    `data-fc-item="${id}-${hash([it.q, it.l || '', it.s ? it.r : it.r[1], it.f].join('|'))}" data-lcs-item="${hash([it.q, it.l || '', it.s ? it.r : it.r[1]].join('|'))}"`);   // data-lcs-item: which question this is (lists keyAttr): the builder cannot tell drawn pictures apart
}

/* ---------------------------------------------------------------- the tasks: the adult reads them, the child plays, builds, does or tells */
const taak = (id, pic, prompt) => ({ id, prompt, get promptHtml() { return `<span style="display:flex;align-items:center;gap:14px"><span style="flex:0 0 auto;line-height:0">${draw(pic, 64)}</span><span>${esc(prompt)}</span></span>`; } });
const WRITE = {
  'K-363': [taak('pop', 'toys/doll', 'De pop moet in bad. Was de pop en zeg steeds welk deel van het lichaam je wast.'), taak('beer', 'toys/teddy_bear', 'De beer is gevallen. Doe een verband om zijn knie en een doekje om zijn elleboog. Vertel wat je doet.')],
  'K-998': [taak('blad', 'su/eichenblatt', 'Kies een blad van onze wandeling. Kijk, voel en ruik. Vertel wat je merkt.'), taak('dennenappel', 'miscellaneous/pinecone', 'Neem de dennenappel in je hand. Kijk met de loep, voel en luister. Vertel wat je merkt.')],
  'K-967': [taak('beer', 'toys/teddy_bear', 'Maak met de zaklamp een schaduw van de beer op de muur. Hoe wordt de schaduw groot? En hoe wordt hij klein?'), taak('blok', 'toys/blocks', 'Bouw iets en schijn erop met de zaklamp. Waar zie je de schaduw? Hoe krijg je hem aan de andere kant?')],
  'K-969': [taak('twee', 'kitchen tools/plate', 'De beer komt lunchen. Dek de tafel voor jullie twee en vertel wat waar komt.'), taak('vier', 'around the house/cup', 'Er komen drie poppen lunchen. Dek de tafel voor jullie vier en vertel wat waar komt.')],
  'K-364': [taak('kaart', 'weather/cloudy', 'Kijk goed naar buiten. Zet het weer van vandaag op de weerkaart en vertel wat je ziet.'), taak('pop', 'clothing/jacket', 'Kijk goed naar buiten. Kleed de pop aan voor het weer van vandaag en vertel waarom.')],
  'K-380': [taak('zelf', 'o:savon', 'Was je handen zoals we het geleerd hebben. Vertel wat je doet.'), taak('pop', 'toys/doll', 'De pop weet niet hoe je handen wast. Doe het voor en vertel het haar stap voor stap.')],
  'K-383': [taak('boerderij', 'farm animals/cow', 'Bouw met blokken een plek waar de koe en de kip kunnen wonen. Vertel wat de dieren nodig hebben.'), taak('bos', 'forest creatures/hedgehog', 'Bouw met takjes en blaadjes een plek waar een egel kan wonen. Vertel wat de egel nodig heeft.')],
  'K-698': [taak('auto', 'vehicles/car', 'Bouw een helling. Laat de auto zo ver rijden als je kunt. Zeg eerst wat je denkt en probeer het uit.'), taak('bal', 'toys/ball', 'Bouw een helling. Laat de bal heel langzaam naar beneden rollen. Zeg eerst wat je denkt en probeer het uit.')],
  'K-771': [taak('plant', 'x:potboon#3', 'Kijk goed naar je boon. Teken wat je vandaag ziet en vertel wat er anders is dan eerst.'), taak('diertje', 'forest creatures/snail', 'Zoek buiten een klein diertje en kijk ernaar met de loep. Teken wat je ziet en vertel erover.')],
  'K-153': [taak('brug', 'vehicles/truck', 'Bouw een brug waar de vrachtwagen onderdoor kan. Probeer het uit en maak beter wat nog niet goed gaat.'), taak('huis', 'toys/teddy_bear', 'Bouw een huis voor de beer, met een deur waar hij doorheen kan. Probeer het uit en maak beter wat nog niet goed gaat.')],
  'K-699': [taak('beer', 'vehicles/sailboat', 'Maak een bootje waar de kleine beer in kan. Zeg eerst wat je nodig hebt. Zet het in de waterbak en kijk.'), taak('vlot', 'o:cubebois', 'Maak een vlot dat drie blokjes kan dragen. Zeg eerst wat je nodig hebt. Zet het in de waterbak en kijk.')],
  'K-704': [taak('ijs', 'x:ijsblok', 'Zoek een plek waar het ijsblokje niet zo snel smelt. Leg het daar neer en vertel waarom je die plek kiest.'), taak('pop', 'toys/doll', 'De zon schijnt fel. Maak een plek met schaduw voor de pop en vertel hoe je ziet dat het daar schaduw is.')],
  'K-769': [taak('hoek', 'toys/blocks', 'Kies een plek op het kiesbord en vertel wat je daar gaat doen. Kom na het spelen vertellen hoe het ging.'), taak('samen', 'activities/puzzle', 'Kies samen met een ander kind wat jullie gaan doen en vertel jullie plan. Kom na het spelen vertellen hoe het ging.')],
  'K-705': [taak('kan', 'x:toren3', 'Laat iets zien wat je nu kunt en eerst nog niet. Vertel hoe je het geleerd hebt.'), taak('leer', 'x:schoenen', 'Kies iets wat je nog wilt leren. Oefen het en vertel wat je helpt.')],
  'K-708': [taak('beer', 'toys/teddy_bear', 'De toren van de beer is omgevallen en nu is hij heel boos. Speel wat de beer kan doen om weer rustig te worden.'), taak('pop', 'toys/doll', 'De pop is bang, want het onweert. Speel wat de pop kan doen om weer rustig te worden.')],
  'K-791': [taak('handpop', 'o:bj-main', 'De handpop komt op bezoek. Groet hem op twee manieren die we geleerd hebben.'), taak('lied', 'music/drum', 'Zing met ons het liedje om elkaar te begroeten. Groet daarna het kind naast je in een andere taal.')],
  'K-137': [taak('dag', 'x:weekdag#1', 'Wijs op onze weekkalender aan welke dag het vandaag is. Vertel wat we vandaag al gedaan hebben en wat nog komt.'), taak('week', 'x:weekdag#4', 'Wijs op onze weekkalender aan welke dag het morgen is en welke dag het gisteren was. Vertel wat er op die dagen gebeurt.')],
  'K-082': [taak('bouwen', 'toys/blocks', 'Bouw met zijn tweeën een kasteel. Spreek eerst af wie wat doet.'), taak('tekenen', 'toys/crayons', 'Maak met zijn tweeën één grote tekening. Spreek eerst af wat erop komt.')],
  'K-873': [taak('fiets', 'vehicles/bicycle', 'Twee poppen willen allebei op dezelfde fiets. Speel met de poppen hoe ze dat oplossen.'), taak('schep', 'beach/shovel', 'Twee poppen willen allebei dezelfde schep. Speel met de poppen hoe ze dat oplossen.')],
  'K-374': [taak('zelf', 'occupations/crossing_guard', 'In het speellokaal ligt een straat. Steek over zoals we het geleerd hebben en vertel wat je doet.'), taak('pop', 'toys/doll', 'In het speellokaal ligt een straat. Leer de pop oversteken: doe het voor en vertel haar wat je doet.')],
  'K-723': [taak('bouwen', 'n:rijtjeshuis', 'Bouw een stukje van onze buurt met blokken. Vertel wat er staat en wat mensen daar doen.'), taak('rijden', 'vehicles/bus', 'Rijd met de bus door onze blokkenbuurt. Vertel waar je langskomt en wat mensen daar doen.')],
  'K-377': [taak('tafel', 'around the house/cup', 'Zet een beker, een bord en een blok op de grond. Ga erbij staan en kijk recht van boven. Teken wat je ziet.'), taak('hoek', 'toys/blocks', 'Bouw een kleine straat met vier blokken. Ga erbij staan en kijk recht van boven. Teken waar elk blok ligt.')],
};

const entry = (id) => ({ chain(spec) {
  const def = T[id], beg = BEGIN[id], own = typeof spec.checkPage === 'function' ? spec.checkPage : null, ownW = typeof spec.checkWrite === 'function' ? spec.checkWrite : null, o = {};
  const mine = (self, a) => String(a.locale || 'en').slice(0, 2) === 'nl' && (!self || !self.id || self.id === id);
  if (def || beg) o.checkPage = function (args, ctx) {
    const a = args || {}, x = ctx || {}, lv = a.difficulty || 2, wide = lv === 3 ? !!beg && beg.cols === 1 : !!def && (lv === 1 && def.ycols || def.cols) === 1;
    const items = lv === 3 ? beg && [...beg.A, ...beg.B] : def && (lv === 2 ? [...(def.A || []), ...(def.B || [])] : [...(def.yA || []), ...(def.yB || [])]);
    if (mine(this, a) && items && items.length) return KIT.page(x.rng.shuffle(items.slice()).map((it) => card(id, it, wide, def && def.px)), { cols: wide ? 1 : 2, css: CSS });
    if (own) return own.call(this, a, x);
    return this.build(a, x.answerKey ? Object.assign({}, x, { check: false }) : x);
  };
  if (WRITE[id]) o.checkWrite = function (args, ctx) {
    if (mine(this, args || {})) return { tasks: WRITE[id] };
    return ownW ? ownW.call(this, args, ctx) : { tasks: [] };
  };
  return o;
} });
module.exports = Object.fromEntries([...new Set([...Object.keys(T), ...Object.keys(WRITE), ...Object.keys(BEGIN)])].map((id) => [id, entry(id)]));
Object.defineProperty(module.exports, 'ITEMS', { value: T, enumerable: false });
Object.defineProperty(module.exports, 'WRITE', { value: WRITE, enumerable: false });
Object.defineProperty(module.exports, 'cardOf', { value: (id, it) => card(id, it, false, 0), enumerable: false });
Object.defineProperty(module.exports, 'strokes', { value: strokes, enumerable: false });
