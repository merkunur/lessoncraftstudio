/**
 * _da-lit-2-sider-b.js: Danish 2. klasse: long and short vowels, double consonants (G2-703 to G2-706, G2-708, G2-709) and sentences (G2-725,
 * G2-726, G1-594, G2-892). Batch da-lit-2, 2026-12-28. Words and sentences: data/literacy/da-lit-2-stave.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, step, fri, bank, kolonner, velg, hull, hullskriv, skriv, rett, linje, huskeliste, rowCard, wpick, sjekk, start, mix } = D;
const B = require('../../../data/literacy/da-lit-2-stave.js');
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const strek = '<svg width="44" height="20" viewBox="0 0 44 20" style="display:block"><path d="M4 10 H40" stroke="#1F6F78" stroke-width="5" stroke-linecap="round"/></svg>'.replace('#1F6F78', T.teal), prikk = `<svg width="44" height="20" viewBox="0 0 44 20" style="display:block"><circle cx="22" cy="10" r="4.6" fill="${T.teal}"/></svg>`;
const lk = (long, o = {}) => X.pick([{ html: strek, text: 'lang' }, { html: prikk, text: 'kort' }], long ? 0 : 1, { h: 34, minW: 62, pad: 6, gap: 8, cls: 'no-pos', ...o });
const lkhode = () => X.row([[strek, 'lang vokal, som i måne'], [prikk, 'kort vokal, som i kat']].map(([s, t]) => X.cream(X.row(s + X.small(t), 14), H2, 44, 'justify-content:center;')).join(''), 10);
/** letters of a word with one or two boxes for what is missing */
const hulord = (g, key, o = {}) => { const [a, b] = g.split('_'); const f = o.fs || 28; return X.row((a ? X.t(a, f, { read: false }) : '') + X.ans(key, { w: o.w || 58, h: 42, calc: 'bokst:' + g, keyText: a + key + (b || ''), write: undefined }) + (b ? X.t(b, f, { read: false }) : ''), 3); };
const fylle2 = (items) => { X.names(items.map((x) => x[0])); return X.grid(items.map(([w, , k, g]) => X.card(X.row(pc(w, 60) + hulord(g, k, {}), 16), H2, 74, 'padding:0 20px;')), 2, 8); };
const fylle = (items, o = {}) => { X.names(items.map((x) => x[0])); return X.grid(items.map(([w, , k, g]) => X.card(X.row(pc(w, o.sz || 58) + hulord(g, k, o), 12), third, o.h || 74, 'padding:0 10px;')), 3, 8); };

/* ================================================================ G2-703 */
function langkort({ level, v }, rng) {
  const L = step(B.LANG, v, 6, 3, 'l'), S = step(B.KORT, v, 6, 3, 's'); let h = X.sec('Sig ordet. Er den første vokal lang eller kort?', () => lkhode());
  if (level === 1) {
    const it = X.unpat(rng, L.slice(0, 5).concat(S.slice(0, 5)), (w) => L.includes(w)); X.names(it);
    h += X.sec('Sæt ring om stregen, når vokalen er lang, og om prikken, når den er kort.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 50) + X.t(w, 20, { read: true }) + '<span style="flex:1"></span>' + lk(L.includes(w), { calc: 'lengde:' + w, minW: 52, gap: 6 }), 8), H2, 72, 'padding:0 12px;')), 2, 7));
    h += X.sec('Skriv et ord med lang vokal og et med kort.', () => X.row([strek, prikk].map((s) => X.row(`<div data-dk-box>${s}</div>` + X.lines(1, { w: H2 - 56, h: 54 }), 10)).join(''), 10));
  } else if (level === 2) {
    const it = X.unpat(rng, L.slice(0, 5).concat(S.slice(0, 5)), (w) => L.includes(w)), is = (w) => L.includes(w); X.names(it);
    h += X.sec('Sig ordene. Skriv dem under det rigtige tegn.', () => X.cream(it.map((w) => pc(w, 56)).join(''), W, 74, 'justify-content:space-between;padding:0 12px;') + kolonner([['streg (lang)', it.filter(is), `<div data-dk-box>${strek}</div>`], ['prik (kort)', it.filter((w) => !is(w)), `<div data-dk-box>${prikk}</div>`]], 5, { h: 50 }));
    h += X.sec('Hvad ser du efter den korte vokal? Fortæl.', () => X.cream(X.t('hoppe', 24) + X.t('fest', 24) + X.t('kasse', 24) + X.t('post', 24), W, 48, 'justify-content:space-around;'));
  } else {
    const a = step(B.LESLANG, v, 5, 3, 'a', 6), b = step(B.LESKORT, v, 5, 3, 'b', 6), it = X.unpat(rng, a.concat(b), (w) => a.includes(w));
    h += X.sec('Læs ordene. Sæt en streg eller en prik under den første vokal.', () => X.grid(it.map((w) => X.card(X.open(`${w}: ${a.includes(w) ? 'streg' : 'prik'}`, X.t(w, 26, { style: 'height:46px;letter-spacing:2px' }), 'lkles:' + w), (W - 32) / 5, 64, 'justify-content:center;')), 5, 8));
    h += X.sec('Ét ord har en anden vokallængde end de andre. Sæt ring om det.', () => { const pos = X.positions(rng, 3, 4), l2 = step(B.LESLANG, v, 6, 3, 'a3'), s2 = step(B.LESKORT, v, 6, 3, 'b3'); return [[s2[0], l2.slice(0, 3)], [l2[3], s2.slice(1, 4)], [s2[4], step(B.LANG, v, 3, 3, 'q')]].map(([r, x], i) => rowCard(i, wpick(rng, r, x, pos[i], { fs: 20, h: 38, minW: 110, gap: 14, calc: 'ikkelik:' + x.join('-') }), 50)).join(''); }, { gap: 6 });
    h += X.sec('Skriv tre ord med lang vokal og tre med kort.', () => X.row([strek, prikk].map((s) => X.col(`<div data-dk-box style="align-self:center">${s}</div>` + X.lines(3, { w: H2, h: 50 }), 4)).join(''), 10));
  }
  X.note('Vokalerne er a, e, i, o, u, y, æ, ø og å. Sig ordet to gange: først med lang vokal, så med kort. Kun den ene måde bliver til et ord, vi kender. Ord, hvor vokalen glider over i en ny lyd (løg, ræv, øje), er ikke med her. I nogle dialekter er en vokal lang, hvor andre siger den kort; hør, hvordan eleven selv siger ordet.');
  return h;
}

/* ================================================================ G2-704 */
function dobbel({ level, v }, rng) {
  const D2 = step(B.DOBBEL, v, 9, 3, 'd'), E = step(B.ENKEL, v, 4, 2, 'e'), one = (w) => E.some((x) => x[0] === w[0]); let h = '';
  const regel = X.cream(X.col([[`ho${D.merk('pp')}e`, 'Kort vokal, og en vokal efter: to ens konsonanter.'], [`bå${D.merk('d')}e`, 'Lang vokal: én konsonant.'], [`ka${D.merk('t')}`, 'Sidst i ordet: altid én konsonant.']].map(([html, s]) => X.row(`<div style="width:104px">${X.t(html.replace(/<[^>]*>/g, ''), 25, { html, read: false })}</div>` + X.small(s), 12)).join(''), 4), W, 120, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Læs reglen.', () => regel);
    const it = X.unpat(rng, D2.slice(0, 5).concat(E.slice(0, 3)), one).map(([w, x]) => [w, w, [x]]);
    h += X.sec('Hvordan staver vi ordet? Sæt ring om det.', () => velg(rng, it, { sz: 60, h: 74, calc: 'skrives' }));
    h += X.sec('Skriv to af ordene med to ens konsonanter.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Én konsonant eller to? Skriv det, der mangler.', () => fylle(X.unpat(rng, D2.slice(0, 6).concat(E.slice(0, 3)), one)));
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => hull(rng, step(fri(B.PAR, D2.map((x) => x[0]), E.map((x) => x[0])), v, 3, 2, 'p').map(([a, b, s, t], i) => ((i + v) % 2 ? [s, a, [b]] : [t, b, [a]])), { calc: 'par', h: 50 }), { gap: 6 });
    h += X.sec('Se på ordet, dæk det til, og skriv det. Tjek bagefter.', () => X.grid(D2.slice(6, 8).map(([w]) => X.row(`<div style="width:86px">${X.t(w, 23)}</div>` + X.lines(1, { w: H2 - 98, h: 52 }), 12)), 2, 6));
  } else {
    X.names([]); const it = D2.slice(0, 5).concat(E.slice(0, 3));
    h += X.sec('Skriv ordet. Hør, om vokalen er lang eller kort.', () => skriv(X.unpat(rng, it, one).map((x) => x[0]), { h: 70 }));
    h += X.sec('Ét ord i hver sætning er forkert. Skriv det rigtigt.', () => step(B.FEILDOBBEL, v, 3, 2, 'f').map(([s, , r], i) => rowCard(i, `<div style="width:410px">${X.p(s, 410, 19, { lh: 24, read: false })}</div>` + X.open(r, X.lines(1, { w: 180, h: 48, write: r }), 'rett:' + r), 56, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Skriv en sætning med to af ordene fra opgave 1.', () => X.lines(2, { h: 52 }));
  }
  X.note('På dansk skriver vi to ens konsonanter mellem to vokaler, når den første er kort: hoppe, kasse. Sidst i ordet skriver vi kun én, også når vokalen er kort: hop, kat. Efter en lang vokal skriver vi også én: måne, bage. Der er undtagelser, for eksempel ordene kamel og vanilje, hvor trykket ligger senere i ordet.');
  return h;
}

/* ================================================================ G2-705 */
function toulike({ level, v }, rng) {
  const U = step(B.ULIKE, v, 6, 3, 'u'), L = step(B.LIKE, v, 6, 3, 'l'); let h = '';
  const par = (w) => (w.match(/([bdfgklmnprst])\1/) || w.match(/(?<=[aeiouyæøå])(?:ng|[bdfgklmnprstv]{2,3})/) || [''])[0];
  const regel = X.row([['hoppe', 'pp', 'to ens'], ['fest', 'st', 'to forskellige']].map(([w, p, s]) => X.cream(X.row(X.t(w, 26, { read: true, html: esc(w).replace(p, `<span style="${D.RM}">${p}</span>`) }) + X.small(`${s} efter kort vokal`), 14), H2, 50, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Efter den korte vokal kommer der to konsonanter.', () => regel);
    h += X.sec('Hvordan staver vi ordet? Sæt ring om det.', () => velg(rng, X.unpat(rng, U.slice(0, 4).concat(L.slice(0, 4)), (x) => U.includes(x)).map(([w, x]) => [w, w, [x]]), { sz: 58, h: 72, calc: 'skrives' }));
    h += X.sec('Farv de to konsonanter efter vokalen.', () => D.farge(X.unpat(rng, [U[4], L[4], U[5]], (x) => U.includes(x)).map(([w]) => [w, par(w)]), { h: 62 }));
  } else if (level === 2) {
    const it = X.unpat(rng, U.slice(0, 5).concat(L.slice(0, 5)), (x) => U.includes(x)).map((x) => x[0]), is = (w) => U.some((x) => x[0] === w); X.names(it);
    h += X.sec('Skriv ordene, hvor de hører til.', () => X.cream(it.map((w) => pc(w, 56)).join(''), W, 74, 'justify-content:space-between;padding:0 12px;') + kolonner([['to ens, som i hoppe', it.filter((w) => !is(w))], ['to forskellige, som i fest', it.filter(is)]], 5, { h: 50 }));
    h += X.sec('Læs ordene. Sæt streg under de to konsonanter efter den første vokal.', () => X.grid(X.unpat(rng, step(B.ULIKELES, v, 4, 3, 'x').concat(step(B.LIKELES, v, 4, 3, 'y')), (w) => B.ULIKELES.includes(w)).map((w) => X.card(X.open(`${w}: ${par(w)}`, X.t(w, 23, { style: 'letter-spacing:2px' }), 'konspar'), (W - 24) / 4, 52, 'justify-content:center;')), 4, 7));
  } else {
    h += X.sec('Skriv ordet til billedet.', () => skriv(X.unpat(rng, U.slice(0, 3).concat(L.slice(0, 3)), (x) => U.includes(x)).map((x) => x[0]), { h: 72 }));
    const f = X.unpat(rng, step(B.ULIKE.filter((x) => !U.slice(0, 3).includes(x)), v, 2, 3, 'f').map((x) => [x[1], x[0]]).concat(step(B.LIKE.filter((x) => !L.slice(0, 3).includes(x)), v, 2, 3, 'g').map((x) => [x[1], x[0]])), (x) => B.ULIKE.some((q) => q[0] === x[1]));
    h += X.sec('Her er ordene stavet forkert. Skriv dem rigtigt.', () => rett(f));
    h += X.sec('Skriv ord, du kender, med to ens og med to forskellige konsonanter.', () => X.row(['to ens', 'to forskellige'].map((s) => X.col(X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(3, { w: H2, h: 50 }), 3)).join(''), 10));
  }
  X.note('Vi skriver kun to ens, når vi hører én konsonant mellem to vokaler, og den første vokal er kort: ka-ss-e. Hører vi to forskellige, som s og k i fisk, skriver vi hver af dem én gang. I kande og slange skriver vi to bogstaver, hvor mange hører én lyd; den slags ord er ikke med på arket.');
  return h;
}

/* ================================================================ G2-706 */
function ordpar({ level, v }, rng) {
  const L = level === 3 ? step(B.PAR.filter((x) => x[0] !== 'læge'), v, 4, 3, 'pa3') : step(B.PAR, v, 6, 3, 'pa'), box = (a, b) => X.cream(X.row(X.t(a, 24) + `<div data-dk-box>${strek}</div><span style="width:16px"></span>` + X.t(b, 24) + `<div data-dk-box>${prikk}</div>`, 8), H2, 48, 'justify-content:center;'); let h = '';
  if (level === 1) {
    h += X.sec('Læs parrene. Hør forskellen.', () => X.grid(L.slice(0, 4).map(([a, b]) => box(a, b)), 2, 6));
    const it = X.unpat(rng, L.slice(0, 4).flatMap(([a, b, s, t]) => [[s, a, [b]], [t, b, [a]]]).slice(0, 6), (x) => /(.)\1/.test(x[1]));
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => hull(rng, it, { calc: 'par', h: 48 }), { gap: 5 });
    h += X.sec('Vælg et par. Tegn begge ord, og skriv dem under.', () => X.row([0, 1].map(() => X.col(D.felt('', H2, 74) + X.lines(1, { w: H2, h: 48 }), 3)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Skriv det ord, der passer. Vælg fra parret.', () => L.slice(0, 4).map(([a, b, s, t], i) => X.card(X.row(X.num(i) + X.col(X.row(X.t(a, 20, { style: `color:${T.teal}` }) + X.t('–', 20, { read: false }) + X.t(b, 20, { style: `color:${T.teal}` }), 8), 2, 'width:146px') + X.col((i + v) % 2 ? [[s, a], [t, b]].map(([q, r]) => X.row(`<div style="width:312px">${X.p(q.replace('_', '____'), 312, 18, { lh: 23 })}</div>` + X.open(r, X.lines(1, { w: 130, h: 46, write: r }), 'par:' + q), 6)).join('') : [[t, b], [s, a]].map(([q, r]) => X.row(`<div style="width:312px">${X.p(q.replace('_', '____'), 312, 18, { lh: 23 })}</div>` + X.open(r, X.lines(1, { w: 130, h: 46, write: r }), 'par:' + q), 6)).join(''), 2), 8), W, 108, 'padding:0 12px;')).join(''), { gap: 7 });
    h += X.sec('Hvad hører du? Lyt til læreren, og sæt ring om ordet.', () => { const q = L.slice(4, 6).concat(L.slice(0, 2)), pos = X.positions(rng, 4, 2); X.readAloud('Læs ét ord fra hvert par', X.rows(q.map(([a, b], i) => (pos[i] ? b : a)))); return X.grid(q.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([a, b], pos[i], { fs: 20, h: 36, minW: 90, gap: 12, calc: 'lytt' }), 12), H2, 50, 'padding:0 12px;')), 2, 6); });
  } else {
    h += X.sec('Skriv en sætning med hvert ord.', () => L.slice(0, 2).map(([a, b]) => [a, b].map((w) => X.row(`<div style="width:78px">${X.t(w, 23, { style: `color:${T.teal}` })}</div>` + X.lines(1, { w: W - 88, h: 54 }), 10)).join('')).join('<div style="height:4px"></div>'), { gap: 3 });
    h += X.sec('Skriv det ord, der mangler.', () => hullskriv(X.unpat(rng, [[L[2][2], L[2][0]], [L[2][3], L[2][1]], [L[3][2], L[3][0]], [L[3][3], L[3][1]]], (x) => /(.)\1/.test(x[1])), { calc: 'par', h: 50, lw: 150 }) + X.small('Vælg mellem: ' + [...L[2].slice(0, 2), ...L[3].slice(0, 2)].join(', ')), { gap: 6 });
    h += X.sec('Lav en sjov sætning, hvor begge ord i et par er med.', () => X.lines(2, { h: 52 }));
    X.note(`Eksempel til opgave 3: ${[['tak', '»Vi vil læse, før vi skal læsse sandet på bilen.«'], ['x', '»En malle kan ikke male.«']][v % 2][1]}`);
  }
  X.note('Sig de to ord i parret lige efter hinanden. Vokalen er lang i det første og kort i det andet. Så hører eleverne, hvorfor vi har brug for to konsonanter. At hulle papir er at lave huller i det; en malle er en stor fisk, der lever i søer og floder; at mase er at trykke noget fladt; en stil er det, man skriver i skolen; en hede er åbent land med lyng. I pige, lige og læge hører vi ikke g som i pigge, ligge og lægge; vokalen er stadig lang.');
  return h;
}

/* ================================================================ G2-708 one at the end, two when an ending comes */
const sidst = (a) => a.slice(-1), naer = (q, w) => (q.startsWith('_') ? cap(w) : w);
function sidste({ level, v }, rng) {
  const L = step(B.M, v, 6, 2, 'm'); let h = '';
  const regel = X.cream(X.col([['kat', `ka${D.merk('t')}`, 'sidst i ordet: altid én'], ['katten', `ka${D.merk('tt')}en`, 'kort vokal, og der kommer en vokal efter: to ens']].map(([w, html, s]) => X.row(`<div style="width:112px">${X.t(w, 25, { html })}</div>` + X.small(s), 12)).join(''), 2), W, 80, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Hvorfor får katten to t’er? Læs reglen.', () => regel);
    h += X.sec('Farv den ene eller de to konsonanter efter vokalen.', () => X.grid(L.slice(0, 3).flatMap(([a, b]) => [[a, sidst(a)], [b, sidst(a) + sidst(a)]].map(([w, k]) => X.card(X.open(`${w}: ${k}`, X.t(w, 27, { style: 'letter-spacing:3px;color:#8A857C' }), 'farge:' + w), H2, 54, 'justify-content:center;'))), 2, 6));
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => hull(rng, X.unpat(rng, L.slice(0, 5).map(([a, b, s, t], i) => ((i + v) % 2 ? [s, a, [b]] : [t, b, [a]])).map(([s, q, x]) => [s, naer(s, q), x.map((y) => naer(s, y))]), (x) => /([a-z])\1/.test(x[1])), { calc: 'endelse', h: 52, w: 360 }), { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Skriv det ord, der mangler. Vælg fra parret.', () => L.slice(0, 4).map(([a, b, s, t], i) => { const one = (i + v) % 2, q = one ? s : t, w = naer(q, one ? a : b); return rowCard(i, `<div style="width:182px">${X.t(`${a} – ${b}`, 16, { style: `color:${T.teal}` })}</div><div style="width:262px">${X.p(q.replace('_', '____'), 262, 18, { lh: 23 })}</div>` + X.open(w, X.lines(1, { w: 150, h: 48, write: w }), 'endelse:' + q), 58, W, 'justify-content:space-between'); }).join(''), { gap: 6 });
    h += X.sec('Her er ordene stavet forkert. Skriv dem rigtigt.', () => rett(step(fri(B.MFEIL, L.slice(0, 4).flatMap((x) => x.slice(0, 2))), v, 4, 2, 'mf')));
    h += X.sec('Hvorfor står der ét t i kat og to i katten? Fortæl det til en ven.', () => sjekk(['Jeg har fortalt det.'], 44));
  } else {
    h += X.sec('Lav det lange ord eller det korte ord.', () => X.grid(L.slice(0, 6).map(([a, b], i) => { const k = (i + v) % 2; return X.card(X.row(`<div style="width:104px">${X.t(k ? a : b, 22)}</div>` + D.arrow + X.open(k ? b : a, X.lines(1, { w: H2 - 176, h: 48, write: k ? b : a }), 'embytt'), 8), H2, 60, 'padding:0 12px;'); }), 2, 7) + X.small('Sådan: kat → katten, prikken → prik'), { gap: 5 });
    const N3 = step(B.M.filter((x) => !L.includes(x)), v, 3, 2, 'm3');
    h += X.sec('Skriv det ord, der mangler.', () => hullskriv(N3.map(([a, b, s, t], i) => ((i + v) % 2 ? [t, naer(t, b)] : [s, naer(s, a)])), { calc: 'endelse', h: 54, lw: 160 }) + X.small('Vælg mellem: ' + N3.flatMap((x) => x.slice(0, 2)).join(', ')), { gap: 6 });
    h += X.sec('Skriv om en kat. Brug mindst to ord med to ens konsonanter.', () => X.lines(3, { h: 52 }));
    X.note('Opgave 1: Godtag også andre former med to ens, for eksempel busser og kattene.');
  }
  X.note('Sidst i ordet skriver vi på dansk kun én konsonant, også når vokalen er kort: kat, bus, top, hjem. Kommer der en vokal efter, skriver vi to: katten, bussen, toppen, hjemme. Det kan ikke høres på ordet kat, at der kun skal ét t; det læres som en regel.');
  return h;
}

/* ================================================================ G2-709 dictation */
/** the letters after the first vowel */
const HULL1 = (w) => { const m = /([bdfgklmnprst])\1/.exec(w); if (m) return [w.replace(m[0], '_'), m[0]]; const k = /^([^aeiouyæøå]*[aeiouyæøå])([^aeiouyæøå])(.*)$/.exec(w); return [k[1] + '_' + k[3], k[2]]; };
function diktat({ level, v }, rng) {
  const Q = X.nth(B.DIKTAT, v), ten = Q.ord, EFTERS = [...new Set(ten.concat(level > 1 ? Q.setn.join(' ').toLowerCase().split(/[^a-zæøå]+/) : []))].filter((w) => /s[kpt]/.test(w)); let h = '';
  if (EFTERS.length) X.note(`Efter s lyder k næsten som g, p næsten som b og t næsten som d. Det gælder her i ${EFTERS.length > 1 ? EFTERS.slice(0, -1).join(', ') + ' og ' + EFTERS[EFTERS.length - 1] : EFTERS[0]}. Sig ordet langsomt, og mind om, at vi skriver k, p og t.`);
  X.readAloud('Læs ordet, en kort sætning med ordet og ordet en gang til', ten.map((w, i) => `${i + 1}. ${w}`).join('   ')); if (level > 1) X.readAloud('Sætningerne (læs dem to gange)', Q.setn.join('\n'));
  const nr = (i) => `<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:${T.teal};width:24px">${i + 1}</span>`;
  if (level === 1) {
    h += X.sec('Lyt. Skriv de bogstaver, der mangler: ét eller to?', () => X.grid(ten.map((w, i) => { const [g, k] = HULL1(w); return X.card(X.row(nr(i) + hulord(g, k, { fs: 30, w: 62 }), 12), H2, 62, 'padding:0 16px;'); }), 2, 7));
    h += X.sec('Læs ordene højt. Skriv to af dem en gang til.', () => X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10));
    h += X.sec('Ret med facit. Hvor mange blev rigtige?', () => X.cream(X.row(X.small('Rigtige ord:') + `<div class="no-ans" data-dk-box data-no-box="1" data-lc-open="1" style="width:56px;height:40px"></div>` + X.small('ud af 10'), 12), W, 56, 'justify-content:center;'));
  } else if (level === 2) {
    h += X.sec('Lyt, og skriv ordene.', () => X.grid(ten.map((w, i) => X.row(nr(i) + X.open(w, X.lines(1, { w: H2 - 36, h: 54, write: w }), 'diktat:' + w), 8)), 2, 4));
    h += X.sec('Lyt, og skriv sætningen.', () => X.open(Q.setn[0], X.lines(1, { h: 56, write: Q.setn[0] }), 'diktats'));
    h += X.sec('Tjek hvert ord. Farv ringen, når du er færdig.', () => sjekk(['lang eller kort vokal', 'én eller to konsonanter', 'stort bogstav og punktum'], 50));
    h += X.sec('Skriv det ord, du vil øve mere på.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Lyt, og skriv ordene, hvor de hører til.', () => { const l = Q.l, s = ten.filter((w) => !l.includes(w)); return kolonner([['streg (lang)', l, `<div data-dk-box>${strek}</div>`], ['prik (kort)', s, `<div data-dk-box>${prikk}</div>`]], 6, { h: 47 }); });
    h += X.sec('Lyt, og skriv sætningerne.', () => Q.setn.map((s) => X.open(s, X.lines(1, { h: 54, write: s }), 'diktats')).join(''), { gap: 3 });
    h += X.sec('Ret med en anden farve. Skriv de ord, du vil øve.', () => X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10));
    X.note('I opgave 1 er der seks linjer i hver kolonne, men ikke altid seks ord. Nogle linjer kan blive tomme.');
  }
  X.note('En diktat er her øvelse, ikke en prøve. Sig ordet, brug det i en kort sætning, og sig det igen. Lad eleverne hviske ordet og mærke, om vokalen er lang eller kort, før de skriver.');
  return h;
}

/* ================================================================ G2-725 */
const TN = { '.': 'punktum', '?': 'spørgsmålstegn', '!': 'udråbstegn' };
const tegnPick = (m, o = {}) => X.pick(['.', '?', '!'].map((t) => ({ html: X.t(t, 26, { read: false }), text: TN[t] })), ['.', '?', '!'].indexOf(m), { fs: 26, h: 38, minW: 46, pad: 4, gap: 8, read: false, ...o });
function tegn({ level, v }, rng) {
  const by = (m) => step(B.TEGN.filter((x) => x[1] === m), v, 3, 1, 't' + m), al = [by('.'), by('?'), by('!')], S = al.map((l) => l[0]).concat(al.map((l) => l[1]), al.map((l) => l[2])); let h = '';
  const hode = X.row([['.', 'punktum', 'Vi fortæller noget.'], ['?', 'spørgsmålstegn', 'Vi spørger om noget.'], ['!', 'udråbstegn', 'Vi råber eller mener det stærkt.']].map(([a, b, c]) => X.cream(X.row(X.t(a, 34, { read: false, style: `color:${T.coral}` }) + X.col(X.small(b, third - 60, 'font-weight:800') + X.small(c, third - 60), 0), 12), third, 66, 'padding:0 12px;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Ét af de tre tegn står sidst i sætningen.', () => hode);
    const it = mix(rng, S.slice(0, 7)); h += X.sec('Læs sætningen. Hvilket tegn passer? Sæt ring om det.', () => it.map(([s, m], i) => rowCard(i, `<div style="width:420px">${X.t(s, 20)}</div>` + tegnPick(m, { calc: 'tegn:' + s }), 50, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Sig sætningerne højt. Hør, hvad stemmen gør.', () => sjekk(['Jeg har sagt dem.', 'Min makker hørte tegnet.'], 46));
  } else if (level === 2) {
    const it = mix(rng, S.slice(2, 8)); h += X.sec('Skriv det tegn, der mangler.', () => X.grid(it.map(([s, m], i) => X.card(X.row(X.num(i) + X.t(s, 17) + X.ans(m, { w: 36, h: 38, keyText: TN[m], calc: 'tegn:' + s }), 8), H2, 54, 'padding:0 10px;')), 2, 6));
    const Q = X.nth(B.SAMTALE, v); h += X.sec('To venner snakker sammen. Sæt det rigtige tegn.', () => Q.map(([s, m], i) => X.row(`<div style="width:${i % 2 ? 190 : 20}px"></div>` + X.cream(X.row(X.t(s, 19) + X.ans(m, { w: 36, h: 36, keyText: TN[m], calc: 'tegn:' + s }), 12), 440, 48, 'padding:0 16px;'), 0)).join(''), { gap: 5 });
    h += X.sec('Skriv et spørgsmål til en i klassen.', () => X.lines(1, { h: 56 }));
  } else {
    h += X.sec('Se på billedet. Skriv en sætning til hvert tegn.', () => X.card(pc(X.nth(B.TEGNBILDE, v), 120), W, 134, 'justify-content:center;') + ['.', '?', '!'].map((m) => X.row(`<div style="width:34px">${X.t(m, 32, { read: false, style: `color:${T.coral}` })}</div>` + X.lines(1, { w: W - 44, h: 56 }), 8)).join(''), { gap: 5 });
    const l = X.nth(B.SAMTALE, v + 1).slice(0, 3); h += X.sec('Her mangler store bogstaver og tegn. Skriv det rigtigt.', () => X.t(l.map(([s]) => s[0].toLowerCase() + s.slice(1)).join('  '), 17, { read: true }) + X.open(l.map(([s, m]) => s + m).join(' '), X.lines(3, { h: 54, write: l.map(([s, m]) => s + m).join(' ') }), 'tegnsetn'), { gap: 5 });
  }
  X.note('Et udråbstegn viser, at noget siges med kraft. Efter en rolig hilsen eller opfordring kan der også stå punktum; på arket er der valgt sætninger, hvor ét tegn passer klart bedst. Godtag et andet tegn, når eleven siger sætningen på den måde.');
  return h;
}

/* ================================================================ G2-726 */
function storbokstav({ level, v }, rng) {
  let h = ''; const N = B.NAVN, S = step(B.STOR, v, 5, 2, 'st');
  const hode = X.row([['Stort bogstav', 'først i sætningen og i navne på mennesker, dyr og steder'], ['Lille bogstav', 'i dage, måneder, sprog og højtider']].map(([a, b]) => X.cream(X.col(X.small(a, H2 - 28, 'font-weight:800') + X.small(b, H2 - 28), 1), H2, 70, 'padding:0 14px;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Hvornår skriver vi stort bogstav?', () => hode);
    const l = X.unpat(rng, step(N.filter((x) => x[1]), v, 5, 2, 'n1').concat(step(N.filter((x) => !x[1]), v, 5, 2, 'n2')), (x) => x[1]);
    h += X.sec('Hvilke ord er navne? Sæt ring om dem.', () => X.card(X.multi(l.map(([w, t]) => ({ text: w, right: t })), { h: 40, minW: 112, fs: 20, pad: 8, gap: 8, calc: 'navn' }), W, 104, 'padding:4px 12px;'));
    h += X.sec('Skriv navnene med stort bogstav.', () => { const q = l.filter((x) => x[1]).slice(0, 4); return X.grid(q.map(([w]) => X.card(X.row(`<div style="width:92px">${X.t(w, 21)}</div>` + D.arrow + X.open(cap(w), X.lines(1, { w: H2 - 164, h: 50, write: cap(w) }), 'storord'), 8), H2, 60, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Skriv dit navn og det sted, hvor du bor.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Sæt ring om de ord, der skal have stort bogstav.', () => S.map(([s, r], i) => { const low = r.map((x) => x.toLowerCase()); return rowCard(i, X.multi(s.replace('.', '').split(' ').map((w, j) => ({ text: w, right: low.includes(w) && (j === 0 || w !== 'i') })), { h: 36, minW: 30, fs: 18, pad: 8, gap: 6, wrap: false, justify: 'flex-start', calc: 'storset' }), 50); }).join(''), { gap: 6 });
    h += X.sec('Skriv to af sætningerne rigtigt.', () => X.lines(3, { h: 54 }));
    h += X.sec('Stort eller lille bogstav? Sæt ring om det rigtige ord.', () => { const q = [['_andag', 'm', 'M', 'dag'], ['_dense', 'O', 'o', 'by'], ['_uli', 'j', 'J', 'måned'], ['_ansk', 'd', 'D', 'sprog'], ['_orge', 'N', 'n', 'land'], ['_ul', 'j', 'J', 'højtid']], it = X.unpat(rng, X.rot(q, v).slice(0, 4), (x) => /[A-ZÆØÅ]/.test(x[1])), pos = X.positions(rng, 4, 2); return X.grid(it.map(([g, r, x], i) => X.card(X.row(X.num(i) + wpick(rng, r + g.slice(1), [x + g.slice(1)], pos[i], { fs: 20, h: 38, minW: 104, gap: 12, calc: 'storliten' }), 12), H2, 52, 'padding:0 12px;')), 2, 6); });
  } else {
    h += X.sec('Skriv sætningerne rigtigt.', () => S.slice(0, 4).map(([s, r]) => { const low = r.map((x) => x.toLowerCase()), good = s.split(' ').map((w, j) => (low.includes(w.replace('.', '')) && (j === 0 || w !== 'i') ? cap(w) : w)).join(' '); return X.t(s, 20) + X.open(good, X.lines(1, { h: 54, write: good }), 'storsetn'); }).join(''), { gap: 4 });
    h += X.sec('Skriv om dig selv. Svar med hele sætninger.', () => ['Hvem er du, og hvor bor du?', 'Hvem vil du gerne besøge, og hvor bor de?', 'Hvilken dag er bedst, og hvorfor?'].map((s) => X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(1, { h: 54 })).join(''), { gap: 3 });
  }
  X.note('På dansk skriver vi dage, måneder, sprog og højtider med lille bogstav: mandag, juli, dansk, jul. På engelsk har de stort bogstav. Ordet I, når vi taler til flere, skrives altid med stort: »Kommer I nu?« Buster er en hest, Bella er en hund, og Mis er en kat.');
  return h;
}

/* ================================================================ G1-594 */
const BO = [['og', 'lægger noget til'], ['men', 'vender det om'], ['for', 'siger hvorfor'], ['så', 'siger, hvad der så skete']];
function bindeord({ level, v }, rng) {
  const by = (w) => step(B.BIND.filter((x) => x[2] === w), v, 3, 1, 'b' + w), all = ['men', 'for', 'så'].map(by); let h = '';
  const forklar = X.row(BO.map(([w, s]) => X.cream(X.col(X.t(w, 24, { style: `color:${T.coral}` }) + X.small(s, (W - 24) / 4 - 20, 'text-align:center'), 1, 'align-items:center'), (W - 24) / 4, 70, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Bindeord binder to sætninger sammen.', () => forklar);
    h += X.sec('Hvilket bindeord passer? Sæt ring om det.', () => hull(rng, mix(rng, [...all.map((l) => l[0]), ...all.map((l) => l[1])]).map(([a, b, r, x]) => [`${a}, _ ${b}.`, r, x]), { w: 400, h: 58, fs: 18, minW: 48, ofs: 18, calc: 'bind' }), { gap: 6 });
    const o = X.nth(B.OG, v); h += X.sec('Bind de to sætninger sammen med og.', () => X.cream(X.t(o[0] + '.', 20) + X.t(cap(o[1]) + '.', 20), W, 42, 'justify-content:space-around;') + X.open(`${o[0]}, og ${o[1]}.`, X.lines(1, { h: 56 }), 'og'), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Skriv men, for eller så.', () => mix(rng, [...all.map((l) => l[0]), ...all.map((l) => l[1])]).map(([a, b, r], i) => rowCard(i, `<div style="width:230px">${X.p(a + ',', 230, 18, { lh: 22 })}</div>` + X.ans(r, { w: 74, h: 42, calc: `bind:${a}, _ ${b}.` }) + `<div style="width:250px">${X.p(b + '.', 250, 18, { lh: 22 })}</div>`, 60)).join(''), { gap: 6 });
    const q = all[(v) % 3][2]; h += X.sec(`Bind de to sætninger sammen med ${q[2]}. Husk komma.`, () => X.cream(X.t(q[0] + '.', 19) + X.t(cap(q[1]) + '.', 19), W, 42, 'justify-content:space-around;') + X.open(`${q[0]}, ${q[2]} ${q[1]}.`, X.lines(2, { h: 54 }), 'binds'), { gap: 5 });
  } else {
    const q = mix(rng, all.map((l) => l[1])); h += X.sec('Vælg selv et bindeord. Skriv de to sætninger som én.', () => q.map(([a, b, r]) => X.t(`${a}. ${cap(b)}.`, 19) + X.open(`${a}, ${r} ${b}.`, X.lines(1, { h: 54 }), 'binds')).join(''), { gap: 4 });
    h += X.sec('Skriv sætningerne færdige.', () => step(B.SLUTT, v, 3, 2, 'sl').map(([a, w]) => start(`${a}, ${w}`, { h: 52 }) + X.lines(1, { h: 50 })).join(''), { gap: 2 });
  }
  X.note((level === 3 ? 'Facit viser ét forslag; godtag andre bindeord, der giver mening. ' : '') + 'Foran bindeordet sætter vi komma, når det binder to hele sætninger sammen. På niveau 1 og i opgave 1 på niveau 2 er kommaet trykt. Ellers skriver eleven det selv; mind om det, men ret det ikke som en fejl. Når vi taler, siger vi oftere »fordi« end »for«: Jeg fryser, fordi jeg har glemt min jakke.');
  return h;
}

/* ================================================================ G2-892 */
function utvid({ level, v }, rng) {
  const U = step(B.UTVID, v, 3, 1, 'ut'), HV = ['hvornår', 'hvor', 'hvordan'], key = { 'når': 'naar', hvor: 'hvor', hvordan: 'hvordan' }; let h = '';
  const full = (u) => `${cap(u.naar)} ${u.v} ${u.hvem} ${u.hvor}.`;
  if (level === 1) {
    const it = mix(rng, HV.flatMap((k) => step(B.BITER[k], v, 3, 1, k).map((w) => [w, k]))); while (it.length > 2 && it[0][1] === it[1][1] && it[1][1] === it[2][1]) it.push(it.shift());
    h += X.sec('Hvad fortæller ordene? Sæt ring om spørgsmålet.', () => X.grid(it.slice(0, 8).map(([w, k], i) => X.card(X.col(X.row(X.num(i) + X.t(w, 19), 8) + `<div style="padding-left:28px">${X.pick(HV, HV.indexOf(k), { fs: 16, h: 32, pad: 10, gap: 7, minW: 44, calc: 'bit:' + w })}</div>`, 4), H2, 71, 'padding:0 12px;')), 2, 6));
    const u = U[0]; h += X.sec('Læs, hvordan sætningen vokser.', () => X.card(X.row(pc(u.p, 92) + X.col([[u.s, ''], [`${cap(u.hvem)} ${u.v} ${u.hvor}.`, 'hvor'], [`${cap(u.hvem)} ${u.v} ${u.hvor} ${u.naar}.`, 'hvornår']].map(([s, k]) => X.row(X.t(s, 21) + (k ? X.small(k, null, `color:${T.coral}`) : ''), 12)).join(''), 5), 18), W, 112, 'padding:0 18px;'));
    h += X.sec(`Skriv en længere sætning: ${U[1].s.slice(0, -1)} …`, () => X.row(X.cream(X.t(U[1].hvor, 18), 200, 40, 'justify-content:center;') + X.cream(X.t(U[1].naar, 18), 200, 40, 'justify-content:center;'), 10) + X.open(`${cap(U[1].hvem)} ${U[1].v} ${U[1].hvor} ${U[1].naar}. (Ordene kan også stå i en anden rækkefølge.)`, X.lines(2, { h: 54 }), 'utvid'), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Gør sætningen længere. Svar på spørgsmålene, og skriv hele sætningen.', () => U.slice(0, 2).map((u) => X.card(X.col(X.row(pc(u.p, 58) + X.t(u.s, 23), 14) + X.row(['hvor', 'hvornår'].map((k) => linje(k + '?', { lw: 90, w: H2 - 18, h: 50 })).join(''), 8) + X.lines(1, { w: W - 34, h: 54 }), 4), W, 190, 'padding:0 14px;')).join(''));
    h += X.sec('Begynd med hvornår. Skriv sætningen færdig.', () => { X.pushKey(`${X.page().sec}a`, full(U[2])); return X.cream(X.t(`${cap(U[2].hvem)} ${U[2].v} ${U[2].hvor} ${U[2].naar}.`, 20), W, 42, 'justify-content:center;') + start(cap(U[2].naar), { h: 56 }); }, { gap: 5 });
    h += X.sec(`Hvilket ord kom lige efter »${cap(U[2].naar)}«? Skriv det.`, () => X.open(U[2].v, X.lines(1, { h: 52, write: U[2].v }), 'plass2'));
  } else {
    h += X.sec('Flyt ordene: Begynd med hvornår. Skriv hele sætningen.', () => U.slice(0, 2).map((u) => X.t(`${cap(u.hvem)} ${u.v} ${u.hvor} ${u.naar}.`, 20) + X.open(full(u), X.lines(1, { h: 54, write: full(u) }), 'flytt')).join(''), { gap: 4 });
    h += X.sec('Hvad er forkert? Skriv sætningen rigtigt.', () => X.t(`${cap(U[2].naar)} ${U[2].hvem} ${U[2].v} ${U[2].hvor}.`, 20, { style: 'text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px' }) + X.open(full(U[2]), X.lines(1, { h: 54, write: full(U[2]) }), 'flytt'), { gap: 4 });
    h += X.sec('Skriv din egen korte sætning. Gør den længere to gange.', () => ['kort', 'med hvor', 'med hvor og hvornår'].map((s) => linje(s, { lw: 128, h: 54, fs: 17 })).join(''), { gap: 3 });
    h += X.sec('Hvilken sætning giver det bedste billede i hovedet? Fortæl hvorfor.', () => sjekk(['Jeg har fortalt det til en ven.'], 44));
  }
  X.note('På dansk står udsagnsordet på plads nummer to: »I går badede Alma«, ikke »I går Alma badede«. Mange elever, der lærer dansk som andetsprog, skal høre det tit. Sig sætningen højt, og flyt rundt på ordkort.');
  return h;
}

const PAGES = {
  'G2-703': { fn: langkort, mode: 'vokallengde', short: 'lang eller kort vokal', stage: 14, aim: 'Eleven hører, om den første vokal er lang eller kort, og viser det med en streg eller en prik.', hint: 'Træk i en elastik, når vokalen er lang, og klap, når den er kort.' },
  'G2-704': { fn: dobbel, mode: 'dobbelkons', short: 'én konsonant eller to', stage: 14, aim: 'Eleven bruger reglen om to ens konsonanter mellem to vokaler efter en kort vokal.', hint: 'Spørg altid i samme rækkefølge: Er vokalen kort? Kommer der en vokal efter konsonanten?' },
  'G2-705': { fn: toulike, mode: 'toulike', short: 'to ens eller to forskellige', stage: 14, aim: 'Eleven hører, om der kommer to ens eller to forskellige konsonanter efter en kort vokal, og staver ordet rigtigt.', hint: 'Læg en brik for hver lyd: f-i-s-k får fire, k-a-ss-e får også fire. I kasse har én lyd to bogstaver.' },
  'G2-706': { fn: ordpar, mode: 'ordpar', short: 'læse eller læsse', stage: 14, aim: 'Eleven kender forskel på ordpar, hvor kun vokalens længde og antallet af konsonanter er forskellig.', hint: 'Sig det ene ord, og lad eleverne pege på det rigtige ordkort.' },
  'G2-708': { fn: sidste, mode: 'sidstkons', short: 'kat og katten', stage: 14, aim: 'Eleven skriver én konsonant sidst i ordet og to ens, når der kommer en endelse med vokal efter en kort vokal.', hint: 'Skriv kat på tavlen, og sæt -en på. Lad eleverne sige, hvad der skal ske med t.' },
  'G2-709': { fn: diktat, mode: 'diktat2', short: 'diktat: lang og kort vokal', stage: 14, aim: 'Eleven skriver ord med lang og kort vokal efter det, den hører, og retter selv.', hint: 'Lad eleverne vælge, om de vil skrive fem eller ti ord første gang.' },
  'G2-725': { fn: tegn, mode: 'tegn3', short: 'punktum, spørgsmålstegn og udråbstegn', stage: 15, aim: 'Eleven vælger det tegn, der passer sidst i sætningen.', hint: 'Læs den samme sætning med tre forskellige tegn: »Du kommer.« »Du kommer?« »Du kommer!«' },
  'G2-726': { fn: storbokstav, mode: 'storbokstav', short: 'stort bogstav i navne', stage: 15, aim: 'Eleven skriver stort bogstav først i sætningen og i navne og lille bogstav i dage, måneder og sprog.', hint: 'Gå på jagt efter store bogstaver i en bog, I læser.' },
  'G1-594': { fn: bindeord, mode: 'bindeord', short: 'og, men, for og så', stage: 15, aim: 'Eleven binder to sætninger sammen med og, men, for eller så og vælger det ord, der giver mening.', hint: 'Lad to elever holde hver sit sætningskort, og lad en tredje være bindeordet.' },
  'G2-892': { fn: utvid, mode: 'utvid', short: 'hvornår, hvor og hvordan', stage: 15, aim: 'Eleven gør en kort sætning tydeligere ved at sige hvornår, hvor og hvordan.', hint: 'Begynd med at tale: »Katten sov.« Hvor? Hvornår? Lad hver elev lægge noget til.' },
};
module.exports = { PAGES, build: D.builder(PAGES), hulord, strek, prikk, BO };
