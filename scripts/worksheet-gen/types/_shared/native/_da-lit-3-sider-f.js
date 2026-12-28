/**
 * _da-lit-3-sider-f.js: Danish 3. klasse pages of the unit »Digte, sange og ordspil« (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2 } = D;
const B = require('../../../data/literacy/da-lit-3-digte.js');
const EGNE = 'Eleven skriver selv.';
const n = (bank, level, v, k, salt, o = {}) => D.velg(bank, level, v, k, salt, { fritt: true, ...o });
const i5 = (v) => (v - 1) % 5, tx = (list, level, v, s = 0) => list[(i5(v) + (level - 1) * 2 + s) % list.length];

/** a poem of two verses, the verses side by side */
const toVers = (d) => { const k = d.v.indexOf(''), one = (l, w) => X.col(l.map((q) => X.t(q, 16, { style: 'line-height:25px' })).join(''), 0, `width:${w}px`), tw = (l) => Math.max(...l.map((q) => q.length)), a = d.v.slice(0, k), b = d.v.slice(k + 1), w1 = Math.round((W - 50) * (0.5 + (tw(a) - tw(b)) / 150)); return D.C(X.col(D.over(d.t) + X.row(one(a, w1) + one(b, W - 50 - w1), 14, 'align-items:flex-start'), 3), W, 100, 'padding:8px 18px;', ' data-no-text="1"'); };
const billed = () => D.regel('Et *sprogligt billede* siger, at noget er eller ligner noget andet: Skyen er et får på himlen.', { fs: 16 });
function digt({ level, v }, rng) {
  let h = ''; const d = tx(B.DIGT, level, v);
  h += X.sec('Læs digtet højt et par gange.', () => toVers(d));
  if (level === 1) {
    h += X.sec('Hvilket ord i digtet rimer på ordet?', () => D.skrivrad(d.rim.map((r, i) => ((i + v) % 2 ? r : [r[1], r[0]])), { calc: 'rim', lw: 300 }));
    h += X.sec('Et digt må sige, at noget ligner noget andet. Svar på spørgsmålene.', () => billed() + D.spm(rng, d.bil.map((b) => [b[1], b[2], b[3]]), { calc: 'billed' }));
    h += X.sec('Hvilken linje kan du bedst lide? Skriv den af.', () => D.apen('Eleven vælger en linje.', X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv de to par ord, der rimer.', () => D.par(d.rim.map((r) => D.apen(r.join(' – '), X.lines(1, { w: H2 }), 'rimpar'))));
    h += X.sec('Hvad betyder det sproglige billede?', () => D.spm(rng, d.bil.map((b) => [`»${b[0]}«`, b[4], b[5]]), { calc: 'betyder', under: true }));
    h += X.sec('Lav dit eget sproglige billede.', () => D.apen(EGNE, D.start(`${d.egen} ligner`)));
  } else {
    h += X.sec('Hvilke billeder ser du for dig? Skriv eller tegn.', () => D.par([D.apen(EGNE, X.lines(3, { w: H2 })), D.felt('', H2, 138)]));
    h += X.sec('Skriv et vers mere. Linje 2 og linje 4 skal rime. Brug et sprogligt billede.', () => D.apen(EGNE, X.lines(4)));
    h += X.sec('Læs hele digtet højt. Hvor vil du læse langsomt, og hvor vil du holde pause?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Læs digtet i kor, og klap takten. Rytmen er lige så vigtig som rimet. Rim hører man, de kan være stavet forskelligt.');
  return h;
}
function skrivDigt({ level, v }) {
  let h = ''; const a = B.AARSTID[(i5(v) + (level - 1) * 2) % 5];
  if (level === 1) {
    h += X.sec(`Du skal skrive om ${a.n}. Skriv stikord.`, () => X.grid(['Jeg ser', 'Jeg hører', 'Jeg lugter', 'Farverne er'].map((s) => D.plan(s, 1, H2, { k: 'Eleven skriver stikord.' })), 2, 8));
    h += X.sec('Skriv færdig.', () => D.apen(EGNE, [`${stor(a.n)} er som`, `${a.d || 'Den'} lyder som`, `${a.d || 'Den'} dufter af`, 'Jeg har lyst til at'].map((s) => D.start(s)).join('')));
    h += X.sec('Byt om på linjerne, og skriv dit digt. Det behøver ikke at rime.', () => D.apen(EGNE, X.lines(4)));
  } else if (level === 2) {
    const e = B.ELLEVE[i5(v)];
    h += X.sec('Læs digtet. Det har elleve ord.', () => X.row(D.linjer(e, { fs: 19, w: H2 }) + D.C(X.col(['1 ord: en farve', '2 ord: hvad det er', '3 ord: hvor det er, eller hvad det gør', '4 ord: fortæl lidt mere', '1 ord: slutningen'].map((s) => X.p(s, H2 - 28, 16, { lh: 21 })).join(''), 4), H2, 100, 'padding:8px 14px;'), 10, 'align-items:stretch'));
    h += X.sec('Vælg en anden farve. Skriv dit eget digt med elleve ord.', () => D.apen(EGNE, [1, 2, 3, 4, 1].map((k) => D.linje(`${k} ord`, { lw: 60 })).join('')));
    h += X.sec('Skriv et digt mere om noget, du holder af.', () => D.apen(EGNE, [1, 2, 3, 4, 1].map((k) => D.linje(`${k} ord`, { lw: 60, h: 44 })).join('')));
  } else {
    h += X.sec(`Skriv et digt om ${a.n}. Du må gerne bruge ordene.`, () => D.ordrad(a.ord.concat(a.rim.map((r) => r.join(' – ')))));
    h += X.sec('Sæt et flueben, når det er med.', () => D.kryss(['et sprogligt billede', 'en lyd', 'en farve', 'en titel']));
    h += X.sec('Mit digt', () => D.apen(EGNE, D.linje('Titel', { lw: 60 }) + X.lines(7)));
    h += X.sec('Læs digtet for en makker. Hvad så din makker for sig?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Et digt behøver ikke at rime. Spørg: Hvilke ord kan du tage væk, uden at digtet mister noget?');
  return h;
}
const stor = (s) => s[0].toUpperCase() + s.slice(1);
function sang({ level, v }, rng) {
  let h = ''; const s = tx(B.SANG, level, v);
  h += X.sec(level === 1 ? 'Læs verset fra sangen. Syng det, hvis I kender det.' : 'Læs verset fra sangen.', () => D.linjer(s.v, { t: s.t, fs: 16 }) + X.small(`${s.k}.`, W));
  if (level === 1) {
    h += X.sec('Svar på spørgsmålene.', () => D.spm(rng, s.sp, { calc: 'sang' }));
    h += X.sec('Hvilket ord i sangen rimer på ordet?', () => D.skrivrad([((r) => [r[0], r[1] + (r.length > 2 ? ` (også: ${r.slice(2).join(', ')})` : '')])(s.rim[v % s.rim.length])], { calc: 'rim', lw: 300 }));
    h += X.sec('Hvad betyder de gamle ord? Skriv bogstavet.', () => D.koble(rng, s.ord.slice(0, 3), { lw: 300 }));
  } else if (level === 2) {
    h += X.sec('Hvad handler verset om? Skriv med dine egne ord.', () => D.apen(`for eksempel: ${s.om}`, X.lines(3)));
    h += X.sec('Hvilke ord rimer? Skriv dem.', () => D.apen(s.rim.map((r) => r.join(' – ')).join(', '), X.lines(1), 'rimpar'));
    h += X.sec('Hvordan kan man se, at en sangtekst ligner et digt?', () => D.apen('for eksempel: Den har vers, korte linjer og rim.', X.lines(2)));
  } else {
    h += X.sec(`Skriv et nyt vers til samme melodi. ${s.ny}`, () => D.apen(EGNE, X.lines(5)));
    h += X.sec('Hvilke ord siger vi ikke mere? Hvad siger vi i stedet?', () => D.apen(`for eksempel: ${s.ord.slice(0, 2).map((o) => `${o[0]} – ${o[1]}`).join(', ')}`, X.lines(2)));
  }
  X.note('Et vers er en gruppe linjer i en sang eller et digt. En del, der kommer igen efter hvert vers, hedder et omkvæd. Find gerne resten af sangen i en sangbog.');
  return h;
}
function leg({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('I bogstavrim begynder ordene med den samme lyd. Hvilket ord passer?', () => D.rad(rng, n(B.BOGSTAV, 1, v, 4, 'bo'), { calc: 'bogstavrim', id: (q) => q[1] }));
    h += X.sec('Hvad er svaret på gåden? Skriv bogstavet.', () => D.koble(rng, n(B.GAADE, 1, v, 4, 'ga'), { lw: 440 }));
    h += X.sec('Skriv et bogstavrim med dit eget navn.', () => D.apen('for eksempel: Karla koger kakao.', X.lines(2)));
  } else if (level === 2) {
    const x = tx(B.VITS, 1, v), y = tx(B.VITS, 1, v, 2);
    h += X.sec('Læs vitserne. Ét ord betyder to ting på én gang. Hvilke to ting?', () => D.boks('*Vits:* en kort, sjov historie.'.replace(/\*/g, '')) + [x, y].map((q, i) => D.K(X.col(X.row(X.num(i) + X.p(`${q.a}  Ordet er »${q.o}«.`.replace(/ {2}/g, ' '), W - 60, 17, { lh: 23 }), 8, 'align-items:flex-start') + X.multi(X.unpat(rng, [[q.b[0], 1], [q.b[1], 1], [q.w[0], 0]], (z) => z[1]).map(([text, r]) => ({ text, right: !!r })), { fs: 16, h: 33, pad: 10, gap: 8, justify: 'flex-start', calc: `vits:${q.o}`, style: 'padding-left:24px' }), 5), W, 80, 'padding:7px 12px;')).join(''));
    h += X.sec('Tegn det, der er sjovt, i en af vitserne.', () => X.draw('', 130));
    h += X.sec('Kender du en vits eller en gåde? Skriv den.', () => D.apen(EGNE, X.lines(3)));
  } else {
    const L = n(B.GAADE, 3, v, 2, 'ga');
    h += X.sec('Læs gåderne. Hvad er svaret?', () => D.skrivrad(L.map(([q, a]) => [q, ({ 'en kam': 'en kam (eller for eksempel en sav)', 'et bord': 'et bord (eller for eksempel en stol)' })[a] || a]), { calc: 'gaade', lw: 260 }));
    h += X.sec('Lav din egen gåde. Vælg en ting, og skriv, hvad den har eller gør.', () => D.apen(EGNE, D.linje('Tingen er', { lw: 90 }) + D.start('Hvad har', 1)));
    h += X.sec('Skriv et bogstavrim på mindst fem ord. Vælg selv bogstavet.', () => D.apen('for eksempel: Seks små sæler synger sange.', X.lines(2)));
    h += X.sec(`Skriv to sætninger, hvor ordet »${['net', 'bank', 'tryk', 'rod', 'lys'][i5(v)]}« betyder to forskellige ting.`, () => D.apen(`for eksempel: ${['Edderkoppen spinder et net. Vi fangede en fisk i et net.', 'Mor hentede penge i banken. Der lød et bank på døren.', 'Et tryk på knappen er nok. Bogen er et gammelt tryk.', 'Der er rod på mit værelse. Træet har en lang rod.', 'Tænd et lys. Jeg har en lys jakke på.'][i5(v)]}`, X.lines(2)));
  }
  X.note('Bogstavrim: Ordene begynder med den samme lyd. Saml klassens gåder i en lille bog, og læs dem højt.');
  return h;
}
const GEN = ['historie', 'digt', 'skuespil'];
function genre({ level, v }, rng) {
  let h = '';
  const e = tx(B.GENRE, level, v), kort = (q, s) => (q === 'h' ? D.avsnitt([s.h], { fs: 16, hvit: true }) : D.linjer(s[q], { fs: 16, hvit: true }));
  if (level === 1) {
    const e2 = tx(B.GENRE, level, v, 1), O = [['h', e], ['d', e2], ['s', e], [['h', 'd', 's'][v % 3], ['h', 's'].includes(['h', 'd', 's'][v % 3]) ? e2 : e]].slice(0, 3), L = X.unpat(rng, O, (x) => x[0]);
    h += X.sec('Læs de tre tekster. Hvilken slags tekst er det?', () => L.map(([q, s], i) => kort(q, s) + D.K(X.row(X.num(i) + X.pick(GEN, 'hds'.indexOf(q), { fs: 16, h: 31, pad: 11, gap: 8, calc: `genre:${q}` }), 8), W, 42, 'padding:4px 12px;')).join(''));
    h += X.sec('Hvordan kan du se det? Skriv om en af teksterne.', () => D.apen('for eksempel: Den er et skuespil, for der står navne foran det, de siger.', X.lines(2)));
  } else if (level === 2) {
    h += X.sec(`Læs to tekster om det samme: »${e.e}«.`, () => kort(v % 2 ? 'h' : 'd', e) + kort('s', e));
    h += X.sec('Hvor hører ordet hjemme? Skriv det i den rigtige kolonne.', () => D.ordrad(D.bland(rng, ['kapitel', 'vers', 'scene', 'replik', 'rim', 'fortæller'])) + D.kolonner([['historie', ['kapitel', 'fortæller']], ['digt', ['vers', 'rim']], ['skuespil', ['scene', 'replik']]], 2, { h: 46 }));
    h += X.sec('Hvad får du at vide i den ene tekst, som ikke står i den anden?', () => D.apen(EGNE, X.lines(2)));
  } else {
    h += X.sec('Læs historien.', () => D.avsnitt([e.h], { t: e.e, fs: 17 }));
    h += X.sec('Skriv historien om til et lille skuespil. Skriv først, hvor vi er, og så replikkerne.', () => D.apen(`for eksempel: ${e.s[0]} ${e.s[1]}`, D.linje('Sted', { lw: 60 }) + X.lines(5)));
    h += X.sec('Skriv to linjer af et digt om det samme.', () => D.apen(`for eksempel: ${e.d[0]} ${e.d[1]}`, X.lines(2)));
  }
  X.note('Genre betyder slags tekst. Historien har en fortæller, digtet har korte linjer og vers, og skuespillet har replikker. Et digt kan også fortælle en historie.');
  return h;
}

const PAGES = {};
PAGES['G3-755'] = { fn: digt, mode: 'digt', short: 'Rim og sproglige billeder', aim: 'Eleven finder rim og sproglige billeder i et digt og forklarer dem.', hint: 'Læs linjen højt. Hvad ser du for dig?' };
PAGES['G3-756'] = { fn: skrivDigt, mode: 'skriv-digt', short: 'Skriv et digt', aim: 'Eleven skriver egne digte ud fra sanser, farver og en fast form.', hint: 'Skriv ét ord ned ad gangen. Hvad ser du, og hvad hører du?' };
PAGES['G3-158'] = { fn: sang, mode: 'sang', short: 'En sang er også et digt', aim: 'Eleven læser et sangvers, finder rim og forstår gamle ord.', hint: 'Læs hele linjen, når du møder et gammelt ord.' };
PAGES['G3-157'] = { fn: leg, mode: 'ordspil', short: 'Bogstavrim, vitser og gåder', aim: 'Eleven leger med ord, der begynder ens eller betyder to ting.', hint: 'Sig ordene højt. Hvilken lyd begynder de med?' };
PAGES['G3-684'] = { fn: genre, mode: 'genre', short: 'Historie, digt eller skuespil', aim: 'Eleven kender forskel på historie, digt og skuespil og bruger de rigtige ord om dem.', hint: 'Er der navne foran det, de siger? Er linjerne korte?' };
module.exports = { PAGES, build: D.builder(PAGES) };
