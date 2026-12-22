/**
 * _no-lit-2-sider-b.js: Norwegian 2. trinn: long and short vowels, double consonants (G2-703 to G2-709) and sentences (G2-725, G2-726,
 * G1-594, G2-892). Words and sentences: data/literacy/no-lit-2-ord.js.
 */
'use strict';
const D = require('./_no-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, step, fri, bank, kolonner, velg, hull, hullskriv, skriv, rett, linje, huskeliste, rowCard, wpick, sjekk, start, mix } = D;
const B = require('../../../data/literacy/no-lit-2-ord.js');
const cap = (s) => s[0].toUpperCase() + s.slice(1);

const strek = '<svg width="44" height="20" viewBox="0 0 44 20" style="display:block"><path d="M4 10 H40" stroke="#1F6F78" stroke-width="5" stroke-linecap="round"/></svg>'.replace('#1F6F78', T.teal), prikk = `<svg width="44" height="20" viewBox="0 0 44 20" style="display:block"><circle cx="22" cy="10" r="4.6" fill="${T.teal}"/></svg>`;
const lk = (long, o = {}) => X.pick([{ html: strek, text: 'lang' }, { html: prikk, text: 'kort' }], long ? 0 : 1, { h: 34, minW: 62, pad: 6, gap: 8, cls: 'no-pos', ...o });
const lkhode = () => X.row([[strek, 'lang vokal, som i tak'], [prikk, 'kort vokal, som i takk']].map(([s, t]) => X.cream(X.row(s + X.small(t), 14), H2, 44, 'justify-content:center;')).join(''), 10);
/** letters of a word with one or two boxes for what is missing */
const hulord = (g, key, o = {}) => { const [a, b] = g.split('_'); const f = o.fs || 28; return X.row((a ? X.t(a, f, { read: false }) : '') + X.ans(key, { w: o.w || 58, h: 42, calc: 'bokst:' + g, keyText: a + key + (b || ''), write: undefined }) + (b ? X.t(b, f, { read: false }) : ''), 3); };
const fylle2 = (items) => { X.names(items.map((x) => x[0])); return X.grid(items.map(([w, , k, g]) => X.card(X.row(pc(w, 60) + hulord(g, k, {}), 16), H2, 74, 'padding:0 20px;')), 2, 8); };
const fylle = (items, o = {}) => { X.names(items.map((x) => x[0])); return X.grid(items.map(([w, , k, g]) => X.card(X.row(pc(w, o.sz || 58) + hulord(g, k, o), 12), third, o.h || 74, 'padding:0 10px;')), 3, 8); };

/* ================================================================ G2-703 */
function langkort({ level, v }, rng) {
  const L = step(B.LANG, v, 6, 3, 'l'), S = step(B.KORT, v, 6, 3, 's'); let h = X.sec('Si ordet. Er vokalen lang eller kort?', () => lkhode());
  if (level === 1) {
    const it = X.unpat(rng, L.slice(0, 5).concat(S.slice(0, 5)), (w) => L.includes(w)); X.names(it);
    h += X.sec('Sett ring rundt strek for lang og prikk for kort.', () => X.grid(it.map((w) => X.card(X.row(pc(w, 50) + X.t(w, 20, { read: true }) + '<span style="flex:1"></span>' + lk(L.includes(w), { calc: 'lengde:' + w, minW: 52, gap: 6 }), 8), H2, 72, 'padding:0 12px;')), 2, 7));
    h += X.sec('Skriv ett ord med lang vokal og ett med kort.', () => X.row([strek, prikk].map((s) => X.row(`<div data-dk-box>${s}</div>` + X.lines(1, { w: H2 - 56, h: 54 }), 10)).join(''), 10));
  } else if (level === 2) {
    const it = X.unpat(rng, L.slice(0, 5).concat(S.slice(0, 5)), (w) => L.includes(w)), is = (w) => L.includes(w); X.names(it);
    h += X.sec('Si ordene. Skriv dem under riktig tegn.', () => X.cream(it.map((w) => pc(w, 56)).join(''), W, 74, 'justify-content:space-between;padding:0 12px;') + kolonner([['strek (lang)', it.filter(is), `<div data-dk-box>${strek}</div>`], ['prikk (kort)', it.filter((w) => !is(w)), `<div data-dk-box>${prikk}</div>`]], 5, { h: 50 }));
    h += X.sec('Hva ser du etter den korte vokalen? Fortell.', () => X.cream(X.t('takk', 24) + X.t('fest', 24) + X.t('hopp', 24) + X.t('post', 24), W, 48, 'justify-content:space-around;'));
  } else {
    const a = step(B.LESLANG, v, 5, 3, 'a', 6), b = step(B.LESKORT, v, 5, 3, 'b', 6), it = X.unpat(rng, a.concat(b), (w) => a.includes(w));
    h += X.sec('Les ordene. Sett strek eller prikk under vokalen du hører først.', () => X.grid(it.map((w) => X.card(X.open(`${w}: ${a.includes(w) ? 'strek' : 'prikk'}`, X.t(w, 26, { style: 'height:46px;letter-spacing:2px' }), 'lkles:' + w), (W - 32) / 5, 64, 'justify-content:center;')), 5, 8));
    h += X.sec('Ett ord har en annen vokallengde enn de andre. Sett ring rundt det.', () => { const pos = X.positions(rng, 3, 4), l2 = step(B.LESLANG, v + 1, 6, 3, 'a'), s2 = step(B.LESKORT, v + 1, 6, 3, 'b'); return [[s2[0], l2.slice(0, 3)], [l2[3], s2.slice(1, 4)], [s2[4], step(B.LANG, v, 3, 3, 'q')]].map(([r, x], i) => rowCard(i, wpick(rng, r, x, pos[i], { fs: 20, h: 38, minW: 110, gap: 14, calc: 'ikkelik:' + x.join('-') }), 50)).join(''); }, { gap: 6 });
    h += X.sec('Skriv tre ord med lang vokal og tre med kort.', () => X.row([strek, prikk].map((s) => X.col(`<div data-dk-box style="align-self:center">${s}</div>` + X.lines(3, { w: H2, h: 50 }), 4)).join(''), 10));
  }
  X.note('Vokalene er a, e, i, o, u, y, æ, ø og å. Si ordet to ganger: først med lang vokal, så med kort. Bare en av måtene blir et ord vi kjenner. I noen dialekter er enkelte vokaler lange der andre har kort; hør på hvordan eleven selv sier ordet.');
  return h;
}

/* ================================================================ G2-704 */
function dobbel({ level, v }, rng) {
  const D2 = step(B.DOBBEL, v, 9, 3, 'd'), E = step(B.ENKEL, v, 4, 2, 'e'), one = (w) => E.some((x) => x[0] === w[0]); let h = '';
  const regel = X.cream(X.col(X.row(X.t('ne', 26, { read: false }) + X.t('tt', 26, { read: false, style: D.RM }) + X.small('Kort vokal: Vi skriver ofte konsonanten to ganger.', null, 'margin-left:14px'), 2) + X.row(X.t('ma', 26, { read: false }) + X.t('t', 26, { read: false, style: D.RM }) + X.small('Lang vokal: Vi skriver én konsonant.', null, 'margin-left:20px'), 2), 2), W, 84, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('Les regelen.', () => regel);
    const it = X.unpat(rng, D2.slice(0, 5).concat(E.slice(0, 3)), one).map(([w, x]) => [w, w, [x]]);
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => velg(rng, it, { sz: 60, h: 74, calc: 'skrives' }));
    h += X.sec('Skriv to av ordene med to like konsonanter.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Én konsonant eller to? Skriv det som mangler.', () => fylle(X.unpat(rng, D2.slice(0, 6).concat(E.slice(0, 3)), one)));
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => hull(rng, step(fri(B.PAR, D2.map((x) => x[0]), E.map((x) => x[0])), v, 3, 2, 'p').map(([a, b, s, t], i) => ((i + v) % 2 ? [s, a, [b]] : [t, b, [a]])), { calc: 'par', h: 50 }), { gap: 6 });
    h += X.sec('Skriv av ordene uten å se. Sjekk etterpå.', () => X.grid(D2.slice(6, 8).map(([w]) => X.row(`<div style="width:86px">${X.t(w, 23)}</div>` + X.lines(1, { w: H2 - 98, h: 52 }), 12)), 2, 6));
  } else {
    X.names([]); const it = D2.slice(0, 5).concat(E.slice(0, 3));
    h += X.sec('Skriv ordet. Hør om vokalen er lang eller kort.', () => skriv(X.unpat(rng, it, one).map((x) => x[0]), { h: 70 }));
    h += X.sec('Ett ord i hver setning er feil. Skriv det riktig.', () => step(B.FEILDOBBEL, v, 3, 2, 'f').map(([s, , r], i) => rowCard(i, `<div style="width:410px">${X.p(s, 410, 19, { lh: 24, read: false })}</div>` + X.open(r, X.lines(1, { w: 180, h: 48, write: r }), 'rett:' + r), 56, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Skriv en setning med to av ordene fra oppgave 1.', () => X.lines(2, { h: 52 }));
  }
  X.note('Regelen har unntak: m skrives aldri to ganger sist i ordet (rom, hjem), og noen småord har bare én konsonant (en, til, men, han). Når to ulike konsonanter følger etter vokalen, dobler vi som regel ikke (fisk).');
  return h;
}

/* ================================================================ G2-705 */
function toulike({ level, v }, rng) {
  const U = step(B.ULIKE, v, 6, 3, 'u'), L = step(B.LIKE, v, 6, 3, 'l'); let h = '';
  const par = (w) => (w.match(/([bdfgklmnprst])\1/) || w.match(/(?<=[aeiouyæøå])(?:ng|[bdfgklmnprstv]{2,3})/) || [''])[0];
  const regel = X.row([['hopp', 'pp', 'to like'], ['fest', 'st', 'to ulike']].map(([w, p, s]) => X.cream(X.row(X.t(w, 26, { read: true, html: esc(w).replace(p, `<span style="${D.RM}">${p}</span>`) }) + X.small(`${s} etter kort vokal`), 14), H2, 50, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Etter en kort vokal kommer det to konsonanter.', () => regel);
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => velg(rng, X.unpat(rng, U.slice(0, 4).concat(L.slice(0, 4)), (x) => U.includes(x)).map(([w, x]) => [w, w, [x]]), { sz: 58, h: 72, calc: 'skrives' }));
    h += X.sec('Fargelegg de to konsonantene etter vokalen.', () => D.farge(X.unpat(rng, [U[4], L[4], U[5]], (x) => U.includes(x)).map(([w]) => [w, par(w)]), { h: 62 }));
  } else if (level === 2) {
    const it = X.unpat(rng, U.slice(0, 5).concat(L.slice(0, 5)), (x) => U.includes(x)).map((x) => x[0]), is = (w) => U.some((x) => x[0] === w); X.names(it);
    h += X.sec('Skriv ordene der de hører til.', () => X.cream(it.map((w) => pc(w, 56)).join(''), W, 74, 'justify-content:space-between;padding:0 12px;') + kolonner([['to like, som i hopp', it.filter((w) => !is(w))], ['to ulike, som i fest', it.filter(is)]], 5, { h: 50 }));
    h += X.sec('Les ordene. Sett strek under de to konsonantene etter vokalen.', () => X.grid(X.unpat(rng, step(B.ULIKELES, v, 4, 3, 'x').concat(step(B.LIKELES, v, 4, 3, 'y')), (w) => B.ULIKELES.includes(w)).map((w) => X.card(X.open(`${w}: ${par(w)}`, X.t(w, 23, { style: 'letter-spacing:2px' }), 'konspar'), (W - 24) / 4, 52, 'justify-content:center;')), 4, 7));
  } else {
    h += X.sec('Skriv ordet til bildet.', () => skriv(X.unpat(rng, U.slice(0, 3).concat(L.slice(0, 3)), (x) => U.includes(x)).map((x) => x[0]), { h: 72 }));
    const f = X.unpat(rng, step(B.ULIKE.filter((x) => !U.slice(0, 3).includes(x)), v + 1, 2, 3, 'f').map((x) => [x[1], x[0]]).concat(step(B.LIKE.filter((x) => !L.slice(0, 3).includes(x)), v + 1, 2, 3, 'g').map((x) => [x[1], x[0]])), (x) => B.ULIKE.some((q) => q[0] === x[1]));
    h += X.sec('Her er ordene skrevet feil. Skriv dem riktig.', () => rett(f));
    h += X.sec('Skriv ord du kan med to like og med to ulike konsonanter.', () => X.row(['to like', 'to ulike'].map((s) => X.col(X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(3, { w: H2, h: 50 }), 3)).join(''), 10));
  }
  X.note('Vi dobler bare når vi hører én konsonant etter den korte vokalen. Hører vi to ulike, som s og k i fisk, skriver vi hver av dem én gang. Noen ord følger ikke regelen, for eksempel når en endelse kommer til: full – fullt. I «kart» og «slange» hører mange én lyd der vi skriver to bokstaver; slike ord er ikke med på arket.');
  return h;
}

/* ================================================================ G2-706 */
function ordpar({ level, v }, rng) {
  const L = step(B.PAR, v, 6, 3, 'pa'), box = (a, b) => X.cream(X.row(X.t(a, 24) + `<div data-dk-box>${strek}</div><span style="width:16px"></span>` + X.t(b, 24) + `<div data-dk-box>${prikk}</div>`, 8), H2, 48, 'justify-content:center;'); let h = '';
  if (level === 1) {
    h += X.sec('Les parene. Hør forskjellen.', () => X.grid(L.slice(0, 4).map(([a, b]) => box(a, b)), 2, 6));
    const it = X.unpat(rng, L.slice(0, 4).flatMap(([a, b, s, t]) => [[s, a, [b]], [t, b, [a]]]).slice(0, 6), (x) => /(.)\1/.test(x[1]));
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => hull(rng, it, { calc: 'par', h: 48 }), { gap: 5 });
    h += X.sec('Velg et par. Tegn begge ordene, og skriv dem under.', () => X.row([0, 1].map(() => X.col(D.felt('', H2, 74) + X.lines(1, { w: H2, h: 48 }), 3)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Skriv ordet som passer. Velg fra paret.', () => L.slice(0, 4).map(([a, b, s, t], i) => X.card(X.row(X.num(i) + X.col(X.row(X.t(a, 20, { style: `color:${T.teal}` }) + X.t('–', 20, { read: false }) + X.t(b, 20, { style: `color:${T.teal}` }), 8), 2, 'width:146px') + X.col((i + v) % 2 ? [[s, a], [t, b]].map(([q, r]) => X.row(`<div style="width:312px">${X.p(q.replace('_', '____'), 312, 18, { lh: 23 })}</div>` + X.open(r, X.lines(1, { w: 130, h: 46, write: r }), 'par:' + q), 6)).join('') : [[t, b], [s, a]].map(([q, r]) => X.row(`<div style="width:312px">${X.p(q.replace('_', '____'), 312, 18, { lh: 23 })}</div>` + X.open(r, X.lines(1, { w: 130, h: 46, write: r }), 'par:' + q), 6)).join(''), 2), 8), W, 108, 'padding:0 12px;')).join(''), { gap: 7 });
    h += X.sec('Hva hører du? Lytt til læreren, og sett ring rundt ordet.', () => { const q = L.slice(4, 6).concat(L.slice(0, 2)), pos = X.positions(rng, 4, 2); X.readAloud('Les ett ord fra hvert par', X.rows(q.map(([a, b], i) => (pos[i] ? b : a)))); return X.grid(q.map(([a, b], i) => X.card(X.row(X.num(i) + X.pick([a, b], pos[i], { fs: 20, h: 36, minW: 90, gap: 12, calc: 'lytt' }), 12), H2, 50, 'padding:0 12px;')), 2, 6); });
  } else {
    h += X.sec('Skriv en setning med hvert ord.', () => L.slice(0, 2).map(([a, b]) => [a, b].map((w) => X.row(`<div style="width:78px">${X.t(w, 23, { style: `color:${T.teal}` })}</div>` + X.lines(1, { w: W - 88, h: 54 }), 10)).join('')).join('<div style="height:4px"></div>'), { gap: 3 });
    h += X.sec('Skriv ordet som mangler.', () => hullskriv(X.unpat(rng, [[L[2][2], L[2][0]], [L[2][3], L[2][1]], [L[3][2], L[3][0]], [L[3][3], L[3][1]]], (x) => /(.)\1/.test(x[1])), { calc: 'par', h: 54, lw: 150 }), { gap: 6 });
    h += X.sec('Lag en morsom setning der begge ordene i et par er med.', () => X.lines(2, { h: 54 }));
    X.note(`Eksempel til oppgave 3: ${[['tak', '«Takk for at du kom opp på taket!»'], ['x', '«En pen penn er best.»']][v % 2][1]}`);
  }
  X.note('Si begge ordene i paret rett etter hverandre. Vokalen er lang i det første og kort i det andre. Da hører elevene hvorfor vi trenger to konsonanter. I «våt» og «vott» er lyden den samme, men vi skriver å i det ene og o i det andre. «Lette» betyr her å ta av fra bakken.');
  return h;
}

/* ================================================================ G2-707 */
function kkk({ level, v }, rng) {
  const mod = level === 1 ? ['sokk', 'bok', 'sekk', 'pannekake'] : level === 2 ? ['sekk', 'reke', 'pannekake'] : ['sekk'], A = step(B.KK.filter((x) => !mod.includes(x[0])), v, level === 1 ? 5 : 6, 2, 'kk'), K9 = B.K1.filter((x) => !['fisk', 'melk', ...mod].includes(x[0])), K1 = step(K9, v, 4, 1, 'k1'), en = (x) => K1.includes(x); let h = '';
  if (level === 1) {
    h += X.sec('Si ordet, og se på bokstavene.', () => X.row([['sokk', 'kk', 'kort vokal: kk'], ['bok', 'k', 'lang vokal: k']].map(([w, p, s]) => X.cream(X.row(pc(w, 46) + X.t(w, 26, { html: w.replace(new RegExp(p + '$'), `<span style="${D.RM}">${p}</span>`) }) + X.small(s), 12), H2, 60, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => velg(rng, X.unpat(rng, A.slice(0, 4).concat(K1.slice(0, 4)), en).map(([w, x]) => [w, w, [x]]), { sz: 52, h: 74, fs: 18, calc: 'skrives' }));
    h += X.sec('Skriv ordene en gang til.', () => X.row([A[4], X.nth(K9.filter((x) => !K1.includes(x)), v)].map(([w]) => X.row(`<div style="width:92px">${X.t(w, 23)}</div>` + X.lines(1, { w: H2 - 102, h: 54 }), 10)).join(''), 10));
  } else if (level === 2) {
    h += X.sec('Skriv k eller kk.', () => fylle2(X.unpat(rng, A.slice(0, 3).concat(K1.slice(0, 3)), en)));
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => hull(rng, step(fri(B.KSETN.filter((x) => !['se', 'tak', 'takk'].includes(x[1])), A.slice(0, 3).map((x) => x[0]), K1.slice(0, 3).map((x) => x[0])), v, 8, 2, 'ks').filter((x, i, l) => l.findIndex((y) => [y[1], y[2][0]].includes(x[1])) === i).slice(0, 4), { calc: 'kset', h: 50 }), { gap: 6 });
    h += X.sec('Hvilke ord fra oppgave 1 har kort vokal? Skriv to.', () => X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10));
  } else {
    h += X.sec('Skriv ordet til bildet.', () => skriv(X.unpat(rng, A.slice(0, 5).concat(K1.slice(0, 3)), en).map((x) => x[0]), { h: 70 }));
    h += X.sec('Skriv ordet som mangler.', () => { const KS = step(B.KSETN.filter((x) => x[1] !== 'se' && !A.concat(K1).some((a) => [x[1], x[2][0]].includes(a[0]))), v + 1, 3, 2, 'ks'); return hullskriv(KS.map(([s, r]) => [s, r]), { calc: 'kset', h: 54, lw: 160 }) + X.small('Velg blant: ' + [...new Set(KS.flatMap((x) => [x[1], x[2][0]]))].sort((a, b) => a.localeCompare(b, 'no')).join(', ')); }, { gap: 6 });
    h += X.sec('Skriv en setning med et ord som har kk.', () => X.lines(1, { h: 52 }));
  }
  X.note('k og kk høres like ut. Det er vokalen foran som avgjør. Etter en konsonant, som i melk og fisk, skriver vi alltid bare én k. «Kok» og «kokke» i valgene er feil skrevet eller et annet ord.');
  return h;
}

/* ================================================================ G2-708 */
function emm({ level, v }, rng) {
  const L = step(B.M, v, 6, 2, 'm'); let h = '';
  const regel = X.cream(X.col([['skum', `sku${D.merk('m')}`, 'm sist i ordet: alltid én'], ['skummet', `sku${D.merk('mm')}et`, 'mm når vokalen er kort og det kommer en vokal etter']].map(([w, html, s]) => X.row(`<div style="width:112px">${X.t(w, 25, { html })}</div>` + X.small(s), 12)).join(''), 2), W, 80, 'padding:0 18px;');
  if (level === 1) {
    h += X.sec('m er litt spesiell. Les regelen.', () => regel);
    h += X.sec('Fargelegg m eller mm i ordene.', () => X.grid(L.slice(0, 3).flatMap(([a, b]) => [X.card(X.open(`${a}: m`, X.t(a, 27, { style: 'letter-spacing:3px;color:#8A857C' }), 'farge:' + a), H2, 54, 'justify-content:center;'), X.card(X.open(`${b}: mm`, X.t(b, 27, { style: 'letter-spacing:3px;color:#8A857C' }), 'farge:' + b), H2, 54, 'justify-content:center;')]), 2, 6));
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => hull(rng, X.unpat(rng, L.slice(0, 5).map(([a, b, s, t], i) => ((i + v) % 2 ? [s, a, [b]] : [t, b, [a]])).map(([s, r, x]) => (s.startsWith('_') ? [s, cap(r), x.map(cap)] : [s, r, x])), (x) => /mm/.test(x[1])), { calc: 'emm', h: 52, w: 360 }), { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Skriv ordet som mangler. Velg fra paret.', () => L.slice(0, 4).map(([a, b, s, t], i) => { const one = (i + v) % 2, q = one ? s : t, r0 = one ? a : b, r = q.startsWith('_') ? cap(r0) : r0; return rowCard(i, `<div style="width:182px">${X.t(`${a} – ${b}`, 16, { style: `color:${T.teal}` })}</div><div style="width:262px">${X.p(q.replace('_', '____'), 262, 18, { lh: 23 })}</div>` + X.open(r, X.lines(1, { w: 150, h: 48, write: r }), 'emm:' + q), 58, W, 'justify-content:space-between'); }).join(''), { gap: 6 });
    h += X.sec('Her er ordene skrevet feil. Skriv dem riktig.', () => rett(step(fri(B.MFEIL, L.slice(0, 4), 'skum rom hjem'), v, 4, 2, 'mf')));
    h += X.sec('Hvorfor skriver vi skum med én m? Fortell det til en venn.', () => sjekk(['Jeg har fortalt det.'], 44));
  } else {
    h += X.sec('Lag det lange ordet og det korte ordet.', () => X.grid(L.slice(0, 6).map(([a, b], i) => { const k = (i + v) % 2; return X.card(X.row(`<div style="width:104px">${X.t(k ? a : b, 22)}</div>` + D.arrow + X.open(k ? b : a, X.lines(1, { w: H2 - 176, h: 48, write: k ? b : a }), 'embytt'), 8), H2, 60, 'padding:0 12px;'); }), 2, 7) + X.small('skum → skummet, strømmen → strøm'), { gap: 5 });
    const N3 = step(B.M.filter((x) => !L.includes(x)), v, 3, 2, 'm3');
    h += X.sec('Skriv ordet som mangler.', () => hullskriv(N3.map(([a, b, s, t], i) => ((i + v) % 2 ? [t, t.startsWith('_') ? cap(b) : b] : [s, s.startsWith('_') ? cap(a) : a])), { calc: 'emm', h: 54, lw: 160 }) + X.small('Ordene: ' + N3.flatMap((x) => x.slice(0, 2)).join(', ')), { gap: 6 });
    h += X.sec('Skriv om en drøm. Bruk minst to ord med m eller mm.', () => X.lines(3, { h: 52 }));
    X.note('Oppgave 1: Godta også andre former med mm, for eksempel kommer og svømmer.');
  }
  X.note('M har en egen regel i norsk: Selv om vokalen er kort, skriver vi bare én m sist i ordet: hjem, rom, lam, drøm, kom. Kommer det en vokal etter, skriver vi mm: hjemme, rommet, drømmen.');
  return h;
}

/* ================================================================ G2-709 dictation */
const HULL1 = (w) => { const m = /([bdfgklmnprst])\1/.exec(w); if (m) return [w.replace(m[0], '_'), m[0]]; const k = /^([^aeiouyæøå]*[aeiouyæøå])([^aeiouyæøå])(.*)$/.exec(w); return [k[1] + '_' + k[3], k[2]]; };
function diktat({ level, v }, rng) {
  const Q = X.nth(B.DIKTAT, v), ten = Q.ord; let h = '';
  X.readAloud('Les ordet, en kort setning med ordet og ordet en gang til', ten.map((w, i) => `${i + 1}. ${w}`).join('   ')); if (level > 1) X.readAloud('Setningene (les dem to ganger)', Q.setn.join('\n'));
  const nr = (i) => `<span class="no-t" data-dk-box style="font-size:17px;line-height:22px;color:${T.teal};width:24px">${i + 1}</span>`;
  if (level === 1) {
    h += X.sec('Lytt. Skriv bokstavene som mangler: én eller to?', () => X.grid(ten.map((w, i) => { const [g, k] = HULL1(w); return X.card(X.row(nr(i) + hulord(g, k, { fs: 30, w: 62 }), 12), H2, 62, 'padding:0 16px;'); }), 2, 7));
    h += X.sec('Les ordene høyt. Skriv to av dem en gang til.', () => X.row(X.lines(1, { w: H2, h: 56 }) + X.lines(1, { w: H2, h: 56 }), 10));
    h += X.sec('Sjekk med fasiten. Hvor mange ble riktige?', () => X.cream(X.row(X.small('Riktige ord:') + `<div class="no-ans" data-dk-box data-no-box="1" data-lc-open="1" style="width:56px;height:40px"></div>` + X.small('av 10'), 12), W, 56, 'justify-content:center;'));
  } else if (level === 2) {
    h += X.sec('Lytt, og skriv ordene.', () => X.grid(ten.map((w, i) => X.row(nr(i) + X.open(w, X.lines(1, { w: H2 - 36, h: 54, write: w }), 'diktat:' + w), 8)), 2, 4));
    h += X.sec('Lytt, og skriv setningen.', () => X.open(Q.setn[0], X.lines(1, { h: 56, write: Q.setn[0] }), 'diktats'));
    h += X.sec('Sjekk hvert ord. Fargelegg ringen når du er ferdig.', () => sjekk(['lang eller kort vokal', 'én eller to konsonanter', 'stor bokstav og punktum'], 50));
    h += X.sec('Skriv ordet du vil øve mer på.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Lytt, og skriv ordene der de hører til.', () => { const l = ten.filter((w) => !/([bdfgklmnprst])\1/.test(w) && /^[^aeiouyæøå]*[aeiouyæøå](?:[^aeiouyæøå](?:[aeiouyæøå]|$)|$)/.test(w)), s = ten.filter((w) => !l.includes(w)); return kolonner([['strek (lang)', l, `<div data-dk-box>${strek}</div>`], ['prikk (kort)', s, `<div data-dk-box>${prikk}</div>`]], 6, { h: 47 }); });
    h += X.sec('Lytt, og skriv setningene.', () => Q.setn.map((s) => X.open(s, X.lines(1, { h: 54, write: s }), 'diktats')).join(''), { gap: 3 });
    h += X.sec('Rett med en annen farge. Skriv ordene du vil øve på.', () => X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10));
    X.note('I oppgave 1 er det seks linjer i hver kolonne, men ikke seks ord i hver. Noen linjer blir tomme.');
  }
  X.note('En diktat her er øving, ikke en prøve. Si ordet, bruk det i en kort setning, og si det igjen. La elevene hviske ordet til seg selv og kjenne om vokalen er lang eller kort før de skriver.');
  return h;
}

/* ================================================================ G2-725 */
const TN = { '.': 'punktum', '?': 'spørsmålstegn', '!': 'utropstegn' };
const tegnPick = (m, o = {}) => X.pick(['.', '?', '!'].map((t) => ({ html: X.t(t, 26, { read: false }), text: TN[t] })), ['.', '?', '!'].indexOf(m), { fs: 26, h: 38, minW: 46, pad: 4, gap: 8, read: false, ...o });
function tegn({ level, v }, rng) {
  const by = (m) => step(B.TEGN.filter((x) => x[1] === m), v, 3, 1, 't' + m), al = [by('.'), by('?'), by('!')], S = al.map((l) => l[0]).concat(al.map((l) => l[1]), al.map((l) => l[2])); let h = '';
  const hode = X.row([['.', 'punktum', 'Vi forteller noe.'], ['?', 'spørsmålstegn', 'Vi spør om noe.'], ['!', 'utropstegn', 'Vi roper eller mener det sterkt.']].map(([a, b, c]) => X.cream(X.row(X.t(a, 34, { read: false, style: `color:${T.coral}` }) + X.col(X.small(b, third - 60, 'font-weight:800') + X.small(c, third - 60), 0), 12), third, 66, 'padding:0 12px;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Ett av disse tre tegnene står sist i setningen.', () => hode);
    const it = mix(rng, S.slice(0, 7)); h += X.sec('Les setningen. Hvilket tegn passer? Sett ring rundt det.', () => it.map(([s, m], i) => rowCard(i, `<div style="width:420px">${X.t(s, 20)}</div>` + tegnPick(m, { calc: 'tegn:' + s }), 50, W, 'justify-content:space-between')).join(''), { gap: 6 });
    h += X.sec('Si setningene høyt. Hør hva stemmen gjør.', () => sjekk(['Jeg har sagt dem.', 'Vennen min hørte tegnet.'], 46));
  } else if (level === 2) {
    const it = mix(rng, S.slice(2, 8)); h += X.sec('Skriv tegnet som mangler.', () => X.grid(it.map(([s, m], i) => X.card(X.row(X.num(i) + X.t(s, 17) + X.ans(m, { w: 36, h: 38, keyText: TN[m], calc: 'tegn:' + s }), 8), H2, 54, 'padding:0 10px;')), 2, 6));
    const Q = X.nth(B.SAMTALE, v); h += X.sec('To venner snakker sammen. Sett inn riktig tegn.', () => Q.map(([s, m], i) => X.row(`<div style="width:${i % 2 ? 190 : 20}px"></div>` + X.cream(X.row(X.t(s, 19) + X.ans(m, { w: 36, h: 36, keyText: TN[m], calc: 'tegn:' + s }), 12), 440, 48, 'padding:0 16px;'), 0)).join(''), { gap: 5 });
    h += X.sec('Skriv ett spørsmål du vil stille en i klassen.', () => X.lines(1, { h: 56 }));
  } else {
    h += X.sec('Se på bildet. Skriv en setning til hvert tegn.', () => X.card(pc(X.nth(B.TEGNBILDE, v), 120), W, 134, 'justify-content:center;') + ['.', '?', '!'].map((m) => X.row(`<div style="width:34px">${X.t(m, 32, { read: false, style: `color:${T.coral}` })}</div>` + X.lines(1, { w: W - 44, h: 56 }), 8)).join(''), { gap: 5 });
    const l = X.nth(B.SAMTALE, v + 1).slice(0, 3); h += X.sec('Her mangler store bokstaver og tegn. Skriv riktig.', () => X.t(l.map(([s]) => s[0].toLowerCase() + s.slice(1)).join('  '), 17, { read: true }) + X.open(l.map(([s, m]) => s + m).join(' '), X.lines(3, { h: 54, write: l.map(([s, m]) => s + m).join(' ') }), 'tegnsetn'), { gap: 5 });
  }
  X.note('Et utropstegn viser at noe sies med kraft. Etter en rolig hilsen eller oppfordring kan punktum også passe; på arket har vi valgt setninger der ett tegn passer klart best. Godta et annet tegn når eleven sier setningen slik.');
  return h;
}

/* ================================================================ G2-726 */
function storbokstav({ level, v }, rng) {
  let h = ''; const N = B.NAVN, S = step(B.STOR, v, 5, 2, 'st');
  const hode = X.row([['Stor bokstav', 'først i setningen, og i navn på folk, dyr og steder'], ['Liten bokstav', 'i dager, måneder, språk og høytider']].map(([a, b]) => X.cream(X.col(X.small(a, H2 - 28, 'font-weight:800') + X.small(b, H2 - 28), 1), H2, 70, 'padding:0 14px;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Når bruker vi stor bokstav?', () => hode);
    const l = X.unpat(rng, step(N.filter((x) => x[1]), v, 5, 2, 'n1').concat(step(N.filter((x) => !x[1]), v, 5, 2, 'n2')), (x) => x[1]);
    h += X.sec('Hvilke ord er navn? Sett ring rundt dem.', () => X.card(X.multi(l.map(([w, t]) => ({ text: w, right: t })), { h: 40, minW: 112, fs: 20, pad: 8, gap: 8, calc: 'navn' }), W, 104, 'padding:4px 12px;'));
    h += X.sec('Skriv navnene med stor bokstav.', () => { const q = l.filter((x) => x[1]).slice(0, 4); return X.grid(q.map(([w]) => X.card(X.row(`<div style="width:92px">${X.t(w, 21)}</div>` + D.arrow + X.open(cap(w), X.lines(1, { w: H2 - 164, h: 50, write: cap(w) }), 'storord'), 8), H2, 60, 'padding:0 12px;')), 2, 6); });
    h += X.sec('Skriv navnet ditt og stedet der du bor.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Sett ring rundt ordene som skal ha stor bokstav.', () => S.map(([s, r], i) => { const low = r.map((x) => x.toLowerCase()); return rowCard(i, X.multi(s.replace('.', '').split(' ').map((w, j) => ({ text: w, right: low.includes(w) && (j === 0 || w !== 'i') })), { h: 36, minW: 30, fs: 18, pad: 8, gap: 6, wrap: false, justify: 'flex-start', calc: 'storset' }), 50); }).join(''), { gap: 6 });
    h += X.sec('Skriv to av setningene riktig.', () => X.lines(3, { h: 54 }));
    h += X.sec('Stor eller liten bokstav? Sett ring rundt.', () => { const q = [['_andag', 'm', 'M', 'dag'], ['_slo', 'O', 'o', 'by'], ['_uli', 'j', 'J', 'måned'], ['_orsk', 'n', 'N', 'språk'], ['_orge', 'N', 'n', 'land'], ['_ul', 'j', 'J', 'høytid']], it = X.unpat(rng, X.rot(q, v).slice(0, 4), (x) => /[A-ZÆØÅ]/.test(x[1])), pos = X.positions(rng, 4, 2); return X.grid(it.map(([g, r, x], i) => X.card(X.row(X.num(i) + wpick(rng, r + g.slice(1), [x + g.slice(1)], pos[i], { fs: 20, h: 38, minW: 104, gap: 12, calc: 'storliten' }), 12), H2, 52, 'padding:0 12px;')), 2, 6); });
  } else {
    h += X.sec('Skriv setningene riktig.', () => S.slice(0, 4).map(([s, r]) => { const low = r.map((x) => x.toLowerCase()), good = s.split(' ').map((w, j) => (low.includes(w.replace('.', '')) && (j === 0 || w !== 'i') ? cap(w) : w)).join(' '); return X.t(s, 20) + X.open(good, X.lines(1, { h: 54, write: good }), 'storsetn'); }).join(''), { gap: 4 });
    h += X.sec('Skriv om deg selv. Svar med hele setninger.', () => ['Hvem er du, og hvor bor du?', 'Hvem vil du besøke, og hvor bor de?', 'Hvilken dag er best, og hvorfor?'].map((s) => X.t(s, 18, { style: `color:${T.teal}` }) + X.lines(1, { h: 54 })).join(''), { gap: 3 });
  }
  X.note('På norsk skriver vi dager, måneder, språk og høytider med liten bokstav: mandag, juli, norsk, jul. På engelsk har slike ord stor bokstav. Dagros er et kunavn, Bella er en hund, og Pus er en katt.');
  return h;
}

/* ================================================================ G1-594 */
const BO = [['og', 'legger til noe'], ['men', 'snur det vi ventet'], ['for', 'sier hvorfor'], ['så', 'sier hva det førte til']];
function bindeord({ level, v }, rng) {
  const by = (w) => step(B.BIND.filter((x) => x[2] === w), v, 3, 1, 'b' + w), all = ['men', 'for', 'så'].map(by); let h = '';
  const forklar = X.row(BO.map(([w, s]) => X.cream(X.col(X.t(w, 24, { style: `color:${T.coral}` }) + X.small(s, (W - 24) / 4 - 20, 'text-align:center'), 1, 'align-items:center'), (W - 24) / 4, 70, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('Bindeord binder sammen to setninger.', () => forklar);
    h += X.sec('Hvilket bindeord passer? Sett ring rundt det.', () => hull(rng, mix(rng, [...all.map((l) => l[0]), ...all.map((l) => l[1])]).map(([a, b, r, x]) => [`${a}, _ ${b}.`, r, x]), { w: 400, h: 58, fs: 18, minW: 48, ofs: 18, calc: 'bind' }), { gap: 6 });
    const o = X.nth(B.OG, v); h += X.sec('Bind sammen med og.', () => X.cream(X.t(o[0] + '.', 20) + X.t(cap(o[1]) + '.', 20), W, 42, 'justify-content:space-around;') + X.open(`${o[0]}, og ${o[1]}.`, X.lines(1, { h: 56 }), 'og'), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Skriv men, for eller så.', () => mix(rng, [...all.map((l) => l[0]), ...all.map((l) => l[1])]).map(([a, b, r], i) => rowCard(i, `<div style="width:230px">${X.p(a + ',', 230, 18, { lh: 22 })}</div>` + X.ans(r, { w: 74, h: 42, calc: `bind:${a}, _ ${b}.` }) + `<div style="width:250px">${X.p(b + '.', 250, 18, { lh: 22 })}</div>`, 60)).join(''), { gap: 6 });
    const q = all[(v) % 3][2]; h += X.sec(`Bind sammen de to setningene med ${q[2]}. Husk komma.`, () => X.cream(X.t(q[0] + '.', 19) + X.t(cap(q[1]) + '.', 19), W, 42, 'justify-content:space-around;') + X.open(`${q[0]}, ${q[2]} ${q[1]}.`, X.lines(2, { h: 54 }), 'binds'), { gap: 5 });
  } else {
    const q = mix(rng, all.map((l) => l[1])); h += X.sec('Velg bindeord selv. Skriv de to setningene som én.', () => q.map(([a, b, r]) => X.t(`${a}. ${cap(b)}.`, 19) + X.open(`${a}, ${r} ${b}.`, X.lines(1, { h: 54 }), 'binds')).join(''), { gap: 4 });
    h += X.sec('Skriv ferdig setningene.', () => step(B.SLUTT, v, 3, 2, 'sl').map(([a, w]) => start(`${a}, ${w}`, { h: 52 }) + X.lines(1, { h: 50 })).join(''), { gap: 2 });
  }
  X.note('Foran bindeordet setter vi komma når det binder sammen to hele setninger. På nivå 1 er kommaet trykt. På nivå 2 og 3 skriver eleven det selv; minn om det, men rett det ikke som feil. I skrift bruker vi oftere «fordi» enn «for»: Jeg fryser fordi jeg glemte jakka (uten komma).');
  return h;
}

/* ================================================================ G2-892 */
function utvid({ level, v }, rng) {
  const U = step(B.UTVID, v, 3, 1, 'ut'), HV = ['når', 'hvor', 'hvordan'], key = { 'når': 'naar', hvor: 'hvor', hvordan: 'hvordan' }; let h = '';
  const full = (u) => `${cap(u.naar)} ${u.v} ${u.hvem} ${u.hvor}.`;
  if (level === 1) {
    const it = mix(rng, HV.flatMap((k) => step(B.BITER[k], v, 3, 1, k).map((w) => [w, k]))); while (it.length > 2 && it[0][1] === it[1][1] && it[1][1] === it[2][1]) it.push(it.shift());
    h += X.sec('Hva forteller ordene? Sett ring rundt spørsmålet.', () => X.grid(it.slice(0, 8).map(([w, k], i) => X.card(X.col(X.row(X.num(i) + X.t(w, 19), 8) + `<div style="padding-left:28px">${X.pick(HV, HV.indexOf(k), { fs: 16, h: 32, pad: 10, gap: 7, minW: 44, calc: 'bit:' + w })}</div>`, 4), H2, 76, 'padding:0 12px;')), 2, 6));
    const u = U[0]; h += X.sec('Les hvordan setningen vokser.', () => X.card(X.row(pc(u.p, 92) + X.col([[u.s, ''], [`${cap(u.hvem)} ${u.v} ${u.hvor}.`, 'hvor'], [`${cap(u.hvem)} ${u.v} ${u.hvor} ${u.naar}.`, 'når']].map(([s, k]) => X.row(X.t(s, 21) + (k ? X.small(k, null, `color:${T.coral}`) : ''), 12)).join(''), 5), 18), W, 112, 'padding:0 18px;'));
    h += X.sec(`Skriv en lengre setning: ${U[1].s.slice(0, -1)} …`, () => X.row(X.cream(X.t(U[1].hvor, 18), 200, 40, 'justify-content:center;') + X.cream(X.t(U[1].naar, 18), 200, 40, 'justify-content:center;'), 10) + X.open(`${cap(U[1].hvem)} ${U[1].v} ${U[1].hvor} ${U[1].naar}. (Andre rekkefølger kan også passe.)`, X.lines(2, { h: 54 }), 'utvid'), { gap: 5 });
  } else if (level === 2) {
    h += X.sec('Gjør setningen lengre. Svar på spørsmålene, og skriv hele setningen.', () => U.slice(0, 2).map((u) => X.card(X.col(X.row(pc(u.p, 58) + X.t(u.s, 23), 14) + X.row(['hvor', 'når'].map((k) => linje(k + '?', { lw: 52, w: H2 - 18, h: 50 })).join(''), 8) + X.lines(1, { w: W - 34, h: 54 }), 4), W, 190, 'padding:0 14px;')).join(''));
    h += X.sec('Begynn med når. Skriv ferdig setningen.', () => { X.pushKey(`${X.page().sec}a`, full(U[2])); return X.cream(X.t(`${cap(U[2].hvem)} ${U[2].v} ${U[2].hvor} ${U[2].naar}.`, 20), W, 42, 'justify-content:center;') + start(cap(U[2].naar), { h: 56 }); }, { gap: 5 });
    h += X.sec(`Hvilket ord kom rett etter «${cap(U[2].naar)}»? Skriv det.`, () => X.open(U[2].v, X.lines(1, { h: 52, write: U[2].v }), 'plass2'));
  } else {
    h += X.sec('Flytt på ordene: Begynn med når. Skriv hele setningen.', () => U.slice(0, 2).map((u) => X.t(`${cap(u.hvem)} ${u.v} ${u.hvor} ${u.naar}.`, 20) + X.open(full(u), X.lines(1, { h: 54, write: full(u) }), 'flytt')).join(''), { gap: 4 });
    h += X.sec('Hva er feil? Skriv setningen riktig.', () => X.t(`${cap(U[2].naar)} ${U[2].hvem} ${U[2].v} ${U[2].hvor}.`, 20, { style: 'text-decoration:underline wavy #D9694F 2px;text-underline-offset:5px' }) + X.open(full(U[2]), X.lines(1, { h: 54, write: full(U[2]) }), 'flytt'), { gap: 4 });
    h += X.sec('Skriv en egen kort setning. Gjør den så lengre to ganger.', () => ['kort', 'med hvor', 'med hvor og når'].map((s) => linje(s, { lw: 128, h: 54, fs: 17 })).join(''), { gap: 3 });
    h += X.sec('Hvilken setning gir best bilde i hodet? Fortell hvorfor.', () => sjekk(['Jeg har fortalt det til en venn.'], 44));
  }
  X.note('På norsk står verbet på plass nummer to: «I går badet Elsa», ikke «I går Elsa badet». Mange elever som lærer norsk som andrespråk, trenger å høre dette ofte. Si setningen høyt, og flytt på ordkort.');
  return h;
}

const PAGES = {
  'G2-703': { fn: langkort, mode: 'vokallengde', short: 'lang eller kort vokal', stage: 13, aim: 'Eleven hører om vokalen er lang eller kort, og viser det med strek eller prikk.', hint: 'Dra i et strikk når vokalen er lang, og klapp når den er kort.' },
  'G2-704': { fn: dobbel, mode: 'dobbelkons', short: 'én konsonant eller to', stage: 13, aim: 'Eleven bruker regelen om at vi ofte skriver konsonanten to ganger etter en kort vokal.', hint: 'Spør alltid i samme rekkefølge: Er vokalen kort? Hører jeg bare én konsonant?' },
  'G2-705': { fn: toulike, mode: 'toulike', short: 'to like eller to ulike', stage: 13, aim: 'Eleven hører om det kommer én eller to ulike konsonanter etter en kort vokal, og skriver ordet riktig.', hint: 'Legg en brikke for hver lyd: f-i-s-k får fire, k-a-t får tre.' },
  'G2-706': { fn: ordpar, mode: 'ordpar', short: 'tak eller takk', stage: 13, aim: 'Eleven skiller ordpar der bare lengden på vokalen og antall konsonanter er ulikt.', hint: 'Si det ene ordet, og la elevene peke på riktig ordkort.' },
  'G2-707': { fn: kkk, mode: 'kkk', short: 'k eller kk', stage: 13, aim: 'Eleven velger k etter lang vokal og kk etter kort vokal.', hint: 'Lag en vegg med to spalter og heng opp nye ord gjennom uka.' },
  'G2-708': { fn: emm, mode: 'emm', short: 'm eller mm', stage: 13, aim: 'Eleven skriver én m sist i ordet og mm når vokalen er kort og det kommer en vokal etter.', hint: 'Lag en liten sang av regelen: Sist i ordet, bare én!' },
  'G2-709': { fn: diktat, mode: 'diktat2', short: 'diktat: lang og kort vokal', stage: 13, aim: 'Eleven skriver ord med lang og kort vokal etter det den hører, og retter selv.', hint: 'La elevene velge om de vil skrive fem eller ti ord første gang.' },
  'G2-725': { fn: tegn, mode: 'tegn3', short: 'punktum, spørsmålstegn og utropstegn', stage: 13, aim: 'Eleven velger tegnet som passer til slutt i setningen.', hint: 'Les den samme setningen med tre ulike tegn: «Du kommer.» «Du kommer?» «Du kommer!»' },
  'G2-726': { fn: storbokstav, mode: 'storbokstav', short: 'stor bokstav i navn', stage: 13, aim: 'Eleven skriver stor bokstav først i setningen og i navn, og liten bokstav i dager, måneder og språk.', hint: 'Gå på jakt etter store bokstaver i en bok dere leser.' },
  'G1-594': { fn: bindeord, mode: 'bindeord', short: 'og, men, for og så', stage: 13, aim: 'Eleven binder sammen to setninger med og, men, for eller så og velger det ordet som gir mening.', hint: 'La to elever holde hvert sitt setningskort, og la en tredje være bindeordet.' },
  'G2-892': { fn: utvid, mode: 'utvid', short: 'når, hvor og hvordan', stage: 13, aim: 'Eleven gjør en kort setning tydeligere ved å si når, hvor og hvordan.', hint: 'Begynn muntlig: «Katten sov.» Hvor? Når? La hver elev legge til en bit.' },
};
module.exports = { PAGES, build: D.builder(PAGES), hulord, strek, prikk, BO };
