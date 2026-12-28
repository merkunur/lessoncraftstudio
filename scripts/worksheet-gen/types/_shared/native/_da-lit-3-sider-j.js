/**
 * _da-lit-3-sider-j.js: the Danish catalogue page of the verb table (G2-485) for 3. klasse. The workshop table is one of persons, and Danish has
 * one form for every person, so the workshop refuses Danish; this page is the table a Danish class learns: navnemåde, nutid, datid, førnutid.
 * A maker page (ctx.overrides, ctx.slotsOut) stays the page of the type. Batch da-lit-3, 2026-12-28. Verbs: data/literacy/da-lit-3-gram.js.
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X } = D;
const G = require('../../../data/literacy/da-lit-3-gram.js');
const EGNE = 'Eleven skriver selv.', TIDER = ['nutid', 'datid', 'førnutid'], HODE = ['navnemåde', 'nutid', 'datid', 'førnutid'];
const i5 = (v) => (v - 1) % 5;
const U = G.UDS.filter((u) => u[0] !== 'læse'), af = (k) => U.filter((u) => u[5] === k);
const form = (u, k) => (k === 0 ? `at ${u[0]}` : k === 3 ? `${u[4]} ${u[3]}` : u[k]);
/** a row of the table: the forms in `vis` are printed, the child writes the rest */
const rad = (u, vis) => [0, 1, 2, 3].map((k) => (vis.includes(k) ? form(u, k) : { k: form(u, k), c: `ud:${u[0]}|${k}` }));
const vaelg = (level, v, ks) => ['e', 't', 's'].flatMap((k) => { const b = af(k); return X.rot(b, (i5(v) * (k === 's' ? 3 : 2)) + (level - 1) * Math.floor(b.length / 3)).slice(0, ks[k]); });
/** the same thing told now, before, and as finished */
const SAET = [['Jeg skriver et brev.', 'Jeg skrev et brev.', 'Jeg har skrevet et brev.'], ['Toget kommer.', 'Toget kom.', 'Toget er kommet.'], ['Hun finder en nøgle.', 'Hun fandt en nøgle.', 'Hun har fundet en nøgle.'], ['Vi synger for farfar.', 'Vi sang for farfar.', 'Vi har sunget for farfar.'], ['Bladet falder ned.', 'Bladet faldt ned.', 'Bladet er faldet ned.']];
const HVILKEN = [['Jeg vasker mine hænder.', 0], ['Hunden drak af skålen.', 1], ['Vi har købt en plante.', 2], ['Månen kommer frem.', 0], ['Fatima vandt i kortspil.', 1], ['Far er gået en tur.', 2], ['De bygger en hule.', 0], ['Vi sov i telt.', 1], ['Jeg har glemt min paraply.', 2], ['Katten sidder på trappen.', 0], ['Hun rejste med tog.', 1], ['Flyet er landet.', 2], ['Oscar kaster bolden.', 0], ['Vi gav hønsene mad.', 1], ['Hun har spist to pærer.', 2]];
function skema({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = D.bland(rng, vaelg(1, v, { e: 2, t: 1, s: 2 })), mangler = [[1, 2, 3, 2, 3], [2, 3, 1, 3, 2], [3, 2, 2, 1, 3], [2, 1, 3, 2, 3], [3, 2, 1, 3, 2]][i5(v)];
    h += X.sec('Skriv den form, der mangler. Den øverste linje er færdig.', () => D.tabell(HODE, [['at læse', 'læser', 'læste', 'har læst'], ...L.map((u, i) => rad(u, [0, 1, 2, 3].filter((k) => k !== mangler[i])))], [1, 1, 1, 1.2], { fs: 18, gap: 5 }));
    h += X.sec('Hvilken tid står udsagnsordet i?', () => D.gruppe(rng, X.unpat(rng, X.rot(HVILKEN, i5(v) * 3).slice(0, 3), (x) => x[1]), TIDER, { calc: 'tiden', fast: true }));
    h += X.sec('Vælg et af ordene. Skriv en sætning i datid.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    const L = D.bland(rng, vaelg(2, v, { e: 1, t: 2, s: 2 })), vis = [[1, 2, 3, 2, 1], [2, 1, 2, 3, 1], [3, 1, 2, 1, 2], [1, 3, 1, 2, 2], [2, 1, 3, 1, 2]][i5(v)];
    h += X.sec('Der står kun én form. Skriv de tre andre.', () => D.tabell(HODE, L.map((u, i) => rad(u, [vis[i]])), [1, 1, 1, 1.2], { fs: 18, gap: 5 }));
    h += X.sec('Hvilke ord får en helt ny form i datid? Hvad er nyt?', () => D.apen(`for eksempel: ${L.filter((u) => u[5] === 's').map((u) => `${u[0]} – ${u[2]}`).join(', ')}; man hører ikke -ede eller -te`, X.lines(2)));
    h += X.sec('Brug et af ordene i to sætninger: en i datid og en i førnutid.', () => D.apen(EGNE, X.lines(2)));
  } else {
    const s = X.rot(SAET, i5(v)).slice(0, 2), L = vaelg(3, v, { e: 0, t: 1, s: 5 }).filter((u) => !s.some((x) => x[1].split(' ').includes(u[2]))).slice(0, 3);
    h += X.sec('Skriv alle former af de tre ord.', () => D.tabell(HODE, L.map((u) => rad(u, [0])), [1, 1, 1, 1.2], { fs: 18, gap: 5 }));
    h += X.sec('Skriv sætningen i datid og i førnutid.', () => s.map((x, i) => X.row(X.num(i) + X.t(x[0], 18), 8) + D.apen(x[1], D.linje('datid', { lw: 90 }), 'saetdatid') + D.apen(x[2], D.linje('førnutid', { lw: 90 }), 'saetfoernutid')).join(''));
    h += X.sec('Hvordan kan du huske de former, der er svære? Skriv et råd.', () => D.apen('for eksempel: Jeg siger »i går« og »jeg har« foran ordet.', X.lines(2)));
  }
  X.note('Prøv med små ord foran: at læse, jeg læser nu, jeg læste i går, jeg har læst. Førnutid har altid har eller er. Ved ord som gå og rejse kan begge være rigtige: Vi har gået hele dagen. Han er gået.');
  return h;
}
const PAGES = { 'G2-485': { fn: skema, mode: 'udsagnsordsskema', short: 'Skema over udsagnsord', aim: 'Eleven bøjer udsagnsord i navnemåde, nutid, datid og førnutid.', hint: 'Sig »at«, »nu«, »i går« og »har« foran ordet.' } };
const one = D.builder(PAGES);
const katalog = (a, ctx) => String((a && a.locale) || 'en').slice(0, 2) === 'da' && !(ctx && (ctx.overrides || ctx.slotsOut)) && !a.theme && !a.unit;
/** wraps the build, the check and the words of the type, for the Danish catalogue page alone; T = { t, l, k } from strings-da.js */
const chain = (id, T) => (spec) => {
  const own = spec.build, ownV = spec.verify, ownW = spec.levelSetWords, ownS = spec.seoName, q = PAGES[id];
  return {
    seoName: (title, loc) => (loc === 'da' ? T.t : (ownS && ownS(title, loc)) || title),
    ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), da: '8-10' }, skillSentence: { ...(spec.skillSentence || {}), da: { full: T.k[0], short: T.k[1] } },
    build(a, ctx) { if (!katalog(a, ctx)) return own.call(this, a, ctx); const r = one(id, a, ctx); return { ...r, strings: { ...(r.strings || {}), instruction: T.l[a.difficulty - 1], __inPlace: true }, meta: { ...r.meta, dalHjem: 1 } }; },
    async verify(page, ...rest) { return (await page.evaluate((m) => !!document.querySelector(`[data-no-mode="${m}"],[data-dk="${m}"]`) || !!document.querySelector('.no-sec'), q.mode)) ? X.verifyAll.call(this, page, ...rest) : ownV ? ownV.call(this, page, ...rest) : []; },
    levelSetWords(meta, ...rest) { return meta && meta.dalHjem ? X.levelSetWords.call(this, meta, ...rest) : ownW ? ownW.call(this, meta, ...rest) : []; },
  };
};
module.exports = { PAGES, build: one, chain };
