/**
 * _da-math-k1-tal.js: the two new Danish 1. klasse types of batch da-math-k1 (Daily Teaching System, 2026-12-28):
 *   G1-182 the names of the tens (halvtreds, tres, halvfjerds, firs, halvfems) · G1-181 the ones come first (syvogtredive is 37).
 * Names: data/math/da-math-k1-tal.js. Kit: _da-math-k1-kit.js.
 */
'use strict';
const K = require('./_da-math-k1-kit.js');
const { T, W, part, lab, card, cols, row, text, box, choice, svg, tx, flex, colm, look, spots, deal, ri, pick, mix, seat, until, many, note, say, page, lines, KIDS, kid } = K;
const { TAL, navn } = require('../../../data/math/da-math-k1-tal.js');
const D = TAL.da, INK = T.ink, ROED = '#B8322A', BLAA = '#1F5FA8';
const PAGES = {};
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
/** t bundles of ten sticks and o single sticks; every bundle has exactly ten sticks and a band */
const pinde = (t, o = 0, s = 1) => {
  const bw = 41, h = 58, per = 5, colsN = Math.min(t, per), two = t > per ? 2 : 1, w1 = colsN * bw + (o ? 12 + Math.ceil(o / 1) * 9 : 0), H = two * (h + 6);
  let b = '';
  for (let i = 0; i < t; i++) { const x = (i % per) * bw + 2, y = Math.floor(i / per) * (h + 6) + 2; for (let k = 0; k < 10; k++) b += `<rect x="${x + k * 3.6}" y="${y + (k % 2)}" width="3.6" height="${h - 3}" rx="1.4" fill="#E9BE82" stroke="${INK}" stroke-width="0.9"/>`; b += `<rect x="${x - 1}" y="${y + h * 0.42}" width="38" height="8" rx="3" fill="#D9483B" stroke="${INK}" stroke-width="1.2"/>`; }
  for (let i = 0; i < o; i++) b += `<rect x="${colsN * bw + 12 + i * 9}" y="3" width="4.4" height="${h - 3}" rx="1.6" fill="#E9BE82" stroke="${INK}" stroke-width="1"/>`;
  const w = Math.max(w1, 20); return svg(w + 2, H, b, { px: Math.round((w + 2) * s), attr: ` data-dm-pinde="${t},${o}"` });
};
const navnEl = (s, fs = 23) => text(s, { fs });
/** the name in two colours: the ones blue, the tens red */
const farvet = (n, fs = 25) => { const e = n % 10, t = n - e; page().printed.push(navn(n)); return `<span data-dm-box data-dm-navn="${n}" style="font-weight:800;font-size:${fs}px;line-height:${fs + 8}px;white-space:nowrap"><span style="color:${BLAA}">${D.ENERE[e]}</span>og<span style="color:${ROED}">${D.TIERE[t]}</span></span>`; };
const farveBox = (key, c, o = {}) => box(key, o).replace('style="', `style="border-color:${c};`);
const legend = (s) => { page().printed.push(s); return ''; };

/* ------------------------------------------------------------------ G1-182 */
const lyder = (n, pool) => { const w = D.LIGNER[n].filter((x) => pool.includes(x)); return [...w, ...mix(pool.filter((x) => x !== n && !w.includes(x)))].slice(0, 2); };
PAGES['G1-182'] = {
  mode: 'tiernes-navne', title: 'Halvtreds, tres, halvfjerds, firs, halvfems',
  how: {
    1: 'Et bundt er ti pinde. Tæl bundterne højt sammen: ti, tyve, tredive. Læs navnene højt for barnet i opgave 2 og 3. Barnet sætter ring om svaret eller skriver tallet.',
    2: 'Sig først de fem svære navne sammen, og klap dem: halvtreds, tres, halvfjerds, firs, halvfems. Barnet finder tallet til navnet og navnet til tallet. Læs højt, hvis barnet har brug for det.',
    3: 'Nu er der ingen billeder. Barnet læser navnet, skriver tallet og sammenligner to navne, der ligner hinanden. Lad barnet sige tallene højt undervejs.',
  },
  need: { 1: '50 pinde eller sugerør og fem elastikker, så I selv kan lave bundter.', 2: 'En blyant. Bundter med ti pinde, hvis barnet er i tvivl.', 3: 'En blyant.' },
  know: { 1: 'Halvtreds er 50. Navnet er gammelt og betyder to en halv gange tyve. Barnet skal kun lære navnet, ikke forklaringen.', 2: 'Navnene er gamle og tæller i tyvere: Tres er tre gange tyve, firs er fire gange tyve, og halvtreds er to en halv gange tyve. Barnet skal kun lære navnene, ikke forklaringen.', 3: 'Navnene er gamle og tæller i tyvere: Halvfjerds er tre en halv gange tyve, og halvfems er fire en halv gange tyve. Barnet skal kun lære navnene, ikke forklaringen.' },
  talk: { 1: 'Hvor mange bundter skal vi bruge til halvtreds?', 2: 'Hvilke to navne er lettest at bytte om på? Hvordan kan du huske dem?', 3: 'Kender du en, der er halvfjerds eller firs år?' },
  fn(lv) {
    const let5 = [10, 20, 30, 40, 50], sv5 = [50, 60, 70, 80, 90], pool = lv === 1 ? let5 : sv5;
    const billed = (L, h, c, s) => cols(L.map((n, i) => { const l = lab(i); note(String(n)); return card(`${l}${mid(pinde(n / 10, 0, s), 'flex:1')}${box(String(n), { w: 62, h: 46, fact: { t: 'bundt', n } })}`, { h }); }), c);
    const navnTal = (L, at, ps) => cols(L.map((n, i) => card(`${lab(i)}${text(navn(n), { fs: 19, st: 'flex:1;white-space:nowrap' })}${choice(seat(n, lyder(n, ps), at[i]).map(String), String(n), { fs: 19, gap: 4, nw: 1, fact: { t: 'navn', n } })}`, { h: lv === 1 ? 76 : 60, st: 'padding-left:10px;padding-right:10px;gap:8px' })), 2);
    const talNavn = (L, at, ps, s, h) => cols(L.map((n, i) => card(`${lab(i)}${mid(pinde(n / 10, 0, s), 'flex:1')}${choice(seat(n, lyder(n, ps).slice(0, 1), at[i]).map((x) => navn(x)), navn(n), { fs: 18, stack: 1, minW: 112, fact: { t: 'billednavn', n } })}`, { h })), 2);
    if (lv === 1) {
      const A = deal(let5, 4, 'a'), B = deal(let5, 4, 'b'), C = deal(let5, 4, 'c');
      return { html: [
        part('Der er 10 pinde i hvert bundt. Hvor mange pinde er der? Skriv tallet.', () => billed(A, 92, 2, 0.98)),
        part('Hør navnet. Hvilket tal er det? Sæt ring om det.', () => { say('Læs navnene op: ' + B.map((n) => navn(n)).join(', ') + '.'); return navnTal(B, spots(4, 3), let5); }),
        part('Hvad hedder tallet? Tæl pindene, og sæt ring om navnet.', () => talNavn(C, spots(4, 2), let5, 0.76, 104)),
      ] };
    }
    if (lv === 2) {
      const A = deal(sv5, 2, 'a'), B = deal(sv5, 4, 'b'), C = deal(sv5, 2, 'c');
      return { html: [
        part('Der er 10 pinde i hvert bundt. Hvor mange pinde er der? Skriv tallet.', () => billed(A, 124, 2, 0.88)),
        part('Læs navnet. Hvilket tal er det? Sæt ring om det.', () => navnTal(B, spots(4, 3), [...sv5, 40])),
        part('Hvad hedder tallet? Tæl pindene, og sæt ring om navnet.', () => talNavn(C, spots(2, 2), sv5, 0.68, 110)),
        part('Skriv det rigtige navn under hvert tal.', () => { const R = mix(sv5), S5 = until(() => { const o = mix(sv5); return o.some((n, i) => n === sv5[i] || (i && n === o[i - 1] + 10)) ? null : o; }); note(S5.map((n) => `${n} ${navn(n)}`).join(', ')); const cell = (n, given) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span style="font-weight:800;font-size:22px;line-height:27px">${n}</span>${given ? `<span data-dm-box style="font-weight:700;font-size:18px;line-height:26px">${navn(n)}</span>` : box(navn(n), { w: 128, h: 42, fact: { t: 'skrivnavn', n } })}</div>`; page().printed.push(...[10, 20, 30, 40].map((n) => navn(n))); return [`<div style="display:flex;justify-content:space-around;width:${W}px">${[10, 20, 30, 40].map((n) => cell(n, 1)).join('')}</div>`, `<div style="display:flex;justify-content:space-between;width:${W}px">${S5.map((n) => cell(n)).join('')}</div>`, mid(text('Navne: ' + R.map((n) => navn(n)).join(', '), { fs: 17 }))]; }),
      ] };
    }
    const A = deal([40, 50, 60, 70, 80, 90], 6, 'a'), PR = deal([[50, 60], [70, 90], [40, 80], [50, 70], [60, 80], [70, 60], [90, 80], [50, 90]], 4, 'par'), at = spots(4, 2), S = deal([20, 30, 40, 50, 60], 3, 'videre');
    return { html: [
      part('Læs navnet, og skriv tallet.', () => cols(A.map((n, i) => { const l = lab(i); note(String(n)); return card(`${l}${text(navn(n), { fs: 19, st: 'flex:1' })}${box(String(n), { w: 52, h: 42, fact: { t: 'const', n } })}`, { h: 60, st: 'gap:7px;padding-left:9px;padding-right:9px' }); }), 3)),
      part('Hvilket tal er størst? Sæt ring om navnet.', () => cols(PR.map(([a, b], i) => { const r = Math.max(a, b), q = Math.min(a, b); return card(`${lab(i)}${mid(choice(seat(r, [q], at[i]).map((x) => navn(x)), navn(r), { fs: 20, gap: 14, fact: { t: 'stoerst' } }), 'flex:1')}`, { h: 60 }); }), 2)),
      part('Tæl videre i tiere. Skriv de næste fire tal.', () => S.map((n, i) => { const l = lab(i), N = [1, 2, 3, 4].map((k) => n + 10 * k), f = N.filter((x) => x <= 100); note(f.join(', ')); return card(`${l}${text(navn(n), { fs: 21, w: 150 })}<div data-dm-fact='${JSON.stringify({ t: 'videre', n })}' style="display:flex;align-items:center;gap:12px">${f.map((x) => `<span style="font-weight:800;font-size:22px;color:${T.teal}">→</span>${box(String(x), { w: 66, h: 38 })}`).join('')}</div>`, { h: 54 }); })),
      part('Hvem er ældst? Sæt ring om navnet, og skriv alderen med tal.', () => { const g = deal([[50, 60, 70], [70, 80, 90], [60, 70, 90], [50, 80, 90], [50, 60, 80]], 1, 'alder')[0], H = mix(['Farmor', 'Morfar', 'Mormor', 'Farfar']).slice(0, 3), O = mix(g), r = Math.max(...g); note(O.map((n, i) => `${H[i]} ${n}`).join(', ') + `; ældst: ${H[O.indexOf(r)]}`); return `<div data-dm-item="q" data-dm-need="1" data-dm-fact='${JSON.stringify({ t: 'aeldst' })}' style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;width:${W}px">${O.map((n, i) => card(`<div style="display:grid;grid-template-columns:auto auto;gap:6px 10px;align-items:center;justify-content:center;width:100%"><span class="dm-p" data-dm-opt="${H[i]} (${n})" data-dm-right="${n === r ? 1 : 0}" data-dm-box style="font-size:18px;line-height:24px">${(page().printed.push(H[i]), H[i])}</span>${box(String(n), { w: 56, h: 40 })}${text(`er ${navn(n)} år.`, { fs: 18, st: 'grid-column:1 / 3;text-align:center' })}</div>`, { h: 88 })).join('')}</div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-181 */
const nn = (lo, hi, ok = () => true) => { const L = []; for (let n = lo; n <= hi; n++) if (n % 10 && ok(n)) L.push(n); return L; };
const byt = (n) => (n % 10) * 10 + Math.floor(n / 10);
/** k numbers: the same tens or ones at most twice, never a number and its twin */
const vaelg = (k, L, salt, used = []) => { let got = null; const ok = (n, o) => !o.includes(n) && !o.includes(byt(n)) && !used.includes(n) && !used.includes(byt(n)) && o.filter((x) => x % 10 === n % 10).length < 1 + (k > 5 ? 1 : 0) && o.filter((x) => Math.floor(x / 10) === Math.floor(n / 10)).length < Math.max(1, Math.ceil(k / 2)); got = until(() => { const o = []; for (const n of mix(L)) if (ok(n, o)) { o.push(n); if (o.length === k) return o; } return null; }, salt); return got; };
PAGES['G1-181'] = {
  mode: 'enerne-foerst', title: 'Enerne først: syvogtredive er 37',
  how: {
    1: 'Sig ordet langsomt sammen. Den blå del fortæller, hvor mange enere der er, og den røde del fortæller, hvor mange tiere. Barnet skriver tierne i den røde rude og enerne i den blå.',
    2: 'Vi siger enerne først, men vi skriver tierne først. Lad barnet sige ordet højt, før det vælger eller skriver tallet. Læs ordet højt, hvis barnet ikke selv kan læse det. Peg på tierne først, hvis barnet bytter om.',
    3: 'Barnet læser ordet og skriver tallet. Læs ordet højt, hvis barnet ikke selv kan læse det. Så bygger barnet selv ordet af tre dele. Husk, at hele tallet skrives som ét ord.',
  },
  need: { 1: 'En blyant. Tre bundter med ti pinde og ni løse pinde.', 2: 'En blyant.', 3: 'En blyant.' },
  know: 'På dansk siger vi enerne før tierne: syv-og-tredive. Mange børn skriver derfor 73, når de hører 37. Tal under hundrede skrives i ét ord.',
  talk: { 1: 'Hvor mange enere er der i femogtyve? Hvor mange tiere?', 2: 'Hvad er forskellen på 37 og 73?', 3: 'Hvordan siger man tallet 64? Hvad siger du først?' },
  fn(lv) {
    if (lv === 1) {
      const P = nn(21, 39, (n) => n !== 37), A = vaelg(4, P, 'a'), B = vaelg(4, P, 'b', A.slice(0, 2)), C = vaelg(2, P.filter((n) => n !== 22 && n !== 33), 'c', [...A.slice(2), ...B.slice(0, 2)]), at = spots(4, 2), as = spots(2, 3);
      return { html: [
        look(`${row([`<span style="font-weight:800;font-size:20px;line-height:26px"><span style="color:${ROED}">rød: tiere</span></span>`, `<span style="font-weight:800;font-size:20px;line-height:26px"><span style="color:${BLAA}">blå: enere</span></span>`], 60)}${legend('rød: tiere')}${legend('blå: enere')}`, 36),
        part('Læs ordet. Skriv tierne i den røde rude og enerne i den blå.', () => cols(A.map((n, i) => { const l = lab(i); note(String(n)); return card(`${l}<span style="flex:1">${farvet(n, 23)}</span><span data-dm-fact='${JSON.stringify({ t: 'delt', n })}' style="display:flex;gap:4px">${farveBox(String(Math.floor(n / 10)), ROED, { w: 46, h: 44 })}${farveBox(String(n % 10), BLAA, { w: 46, h: 44 })}</span>`, { h: 64 }); }), 2)),
        part('Der er 10 pinde i hvert bundt. Tæl bundterne og pindene. Sæt ring om det rigtige ord.', () => cols(B.map((n, i) => { const e = n % 10, t = Math.floor(n / 10), w = pick([e > 1 ? n - 1 : n + 1, t === 2 ? n + 10 : n - 10].filter((x) => x !== 37)); return card(`<div style="display:flex;flex-direction:column;gap:5px;align-items:center;width:100%"><div style="display:flex;width:100%">${lab(i)}${mid(pinde(t, e, 0.88), 'flex:1')}</div>${choice(seat(n, [w], at[i]).map((x) => navn(x)), navn(n), { fs: 18, gap: 8, fact: { t: 'pinde', n } })}</div>`, { h: 114 }); }), 2)),
        part('Hvor mange pinde er der? Hør ordet, og sæt ring om billedet.', () => { say('Læs ordene op: ' + C.map((n) => navn(n)).join(', ') + '.'); return C.map((n, i) => { const e = n % 10, t = Math.floor(n / 10), o = seat([t, e], mix([[t === 2 ? 3 : 2, e], [t, e > 5 ? e - 2 : e + 2]]), as[i]); return card(`${lab(i)}${text(navn(n), { fs: 20, w: 150 })}${K.pics(o.map(([a, b]) => ({ w: `${a} bundter og ${b} ${b === 1 ? 'pind' : 'pinde'}`, right: a === t && b === e, html: pinde(a, b, 0.66) })), { h: 50, gap: 8, st: 'flex:1', fact: { t: 'ordpinde', n } })}`, { h: 66 }); }); }),
      ] };
    }
    if (lv === 2) {
      const P = nn(21, 99, (n) => n !== 37), Q = P.filter((n) => Math.floor(n / 10) !== n % 10 && n % 10 > 1), A = vaelg(6, Q, 'a'), B = vaelg(6, P, 'b', A), at = spots(6, 2), T2 = until(() => { const n = pick(Q.filter((x) => x < byt(x))); return A.includes(n) || B.includes(n) || A.includes(byt(n)) || B.includes(byt(n)) ? null : n; }), T3 = until(() => { const n = pick(Q.filter((x) => x < byt(x))); return n === T2 || [...A, ...B].some((x) => x === n || x === byt(n)) ? null : n; });
      return { html: [
        part('Hvilket tal er det? Sæt ring om det.', () => cols(A.map((n, i) => card(`${lab(i)}${text(navn(n), { fs: 19, st: 'flex:1;white-space:nowrap' })}${choice(seat(n, [byt(n)], at[i]).map(String), String(n), { fs: 20, gap: 6, nw: 1, fact: { t: 'navn', n } })}`, { h: 66 })), 2)),
        part('Læs ordet, og skriv tallet.', () => cols(B.map((n, i) => { const l = lab(i); note(String(n)); return card(`${l}${text(navn(n), { fs: 20, st: 'flex:1' })}${box(String(n), { w: 64, h: 44, fact: { t: 'const', n } })}`, { h: 66 }); }), 2)),
        part('Tal, der er lette at bytte om: Skriv begge tal. Sæt ring om det største.', () => cols([T2, T3].map((n, i) => { const l = lab(i), o = (page().v + i) % 2 ? [n, byt(n)] : [byt(n), n], r = Math.max(...o); note(`${o.join(' og ')}; størst: ${r}`); return card(`${l}<div data-dm-item="q" data-dm-need="1" data-dm-fact='${JSON.stringify({ t: 'tvilling' })}' style="display:flex;flex-direction:column;gap:9px;flex:1">${o.map((x) => `<span data-dm-opt="${navn(x)} (${x})" data-dm-right="${x === r ? 1 : 0}" style="display:flex;align-items:center;gap:8px;padding:2px 4px">${text(navn(x), { fs: 19, st: 'flex:1' })}${box(String(x), { w: 62, h: 44 })}</span>`).join('')}</div>`, { h: 124 }); }), 2)),
      ] };
    }
    const P = nn(21, 99, (n) => n !== 37), A = vaelg(6, P, 'a'), B = vaelg(4, P.filter((n) => n % 10 > 1), 'b', A), C = vaelg(3, P, 'c', [...A, ...B]), O = until(() => { const o = mix(C); return o[0] < o[1] && o[1] < o[2] ? null : o; }), who = deal([0, 1, 2, 3, 4, 5, 6, 7], 1, 'barn')[0], fejl = until(() => { const n = pick(P.filter((x) => x % 10 > 1 && Math.floor(x / 10) !== x % 10)); return [...A, ...B, ...C].some((x) => x === n || x === byt(n)) ? null : n; });
    return { html: [
      part('Læs ordet, og skriv tallet.', () => cols(A.map((n, i) => { const l = lab(i); note(String(n)); return card(`${l}${text(navn(n), { fs: 20, st: 'flex:1' })}${box(String(n), { w: 64, h: 41, fact: { t: 'const', n } })}`, { h: 57 }); }), 2)),
      part('Byg ordet af de tre dele. Skriv det som ét ord.', () => cols(B.map((n, i) => { const l = lab(i), d = until(() => { const m = mix([D.ENERE[n % 10], 'og', D.TIERE[n - n % 10]]); return m.join('') !== navn(n) ? m : null; }); note(navn(n)); return card(`<div data-dm-fact='${JSON.stringify({ t: 'byg', n, d })}' style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex;align-items:center;gap:9px">${l}<span style="font-weight:800;font-size:25px;line-height:30px;width:44px">${n}</span>${d.map((x) => { page().printed.push(x); return `<span data-dm-box style="border:2px solid ${T.creamDeep};border-radius:8px;background:#FFFDF6;padding:3px 9px;font-weight:700;font-size:18px;line-height:24px">${x}</span>`; }).join('')}</div>${box(navn(n), { w: 300, h: 40 })}</div>`, { h: 104 }); }), 2)),
      part('Skriv tallene i rækkefølge. Begynd med det mindste.', () => { const s = C.slice().sort((a, b) => a - b); note(s.join(', ')); return card(`${text(O.map((n) => navn(n)).join(', '), { fs: 18, w: 430 })}<span style="flex:1"></span><div data-dm-fact='${JSON.stringify({ t: 'orden', o: O })}' style="display:flex;gap:10px">${s.map((n) => box(String(n), { w: 62, h: 44 })).join('')}</div>`, { h: 64 }); }),
      part('Barnet har byttet om. Skriv det rigtige tal.', () => { note(String(fejl)); return card(`${kid(who, 50)}${text(`${KIDS[who]} hører ordet ${navn(fejl)} og skriver ${byt(fejl)}.`, { w: 450 })}<span style="flex:1"></span>${box(String(fejl), { w: 66, h: 44, fact: { t: 'const', n: fejl } })}`, { h: 66 }); }),
    ] };
  },
};
/** the two types themselves */
const makeType = (def) => ({
  id: def.id, slug: def.slug, gradeBand: 'G1', assetClass: 'worksheet', exerciseType: def.exerciseType, themeAxis: { applicable: false }, onlyLocales: ['da'],
  difficulty: { 1: {}, 2: {}, 3: {} }, i18n: def.i18n, skillSentence: { da: { full: def.goal, short: def.goal } }, ageRangeByLocale: { da: '6-8' },
  build: (args, ctx) => K.build(PAGES[def.id], args, ctx), verify: K.verify, levelSetWords: K.levelSetWords,
});
module.exports = { PAGES, makeType, pinde, navn };
