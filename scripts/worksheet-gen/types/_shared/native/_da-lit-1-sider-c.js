/**
 * _da-lit-1-sider-c.js: Danish 1. klasse pages on reading sentences and small stories (Batch da-lit-1, Daily Teaching System,
 * 2026-12-28). Every text stands in data/literacy/da-lit-1-tekster.js; a word above the trin of the lesson stands in the frame
 * «Læs disse sammen først».
 */
'use strict';
const D = require('./_da-lit-1-deler.js');
const { X, P, W, T, esc, H2, pc, rowCard, wpick, ppick, textCard, quiz, ring, mix, sjekk, start } = D;
const B = require('../../../data/literacy/da-lit-1-tekster.js');
const third = (W - 16) / 3;
const step = (list, v, n, k, salt) => X.vuoro(list, n, v, salt);
/** the frame with the words above the trin of the lesson, then the text */
const foer = (l, body) => X.firstTogether(l) + body;
/** which third of the copies: a text comes back with other questions */
const round = (v, n) => Math.floor((v - 1) / n);
const runder = (labels) => X.row(labels.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.small(s, third - 104) + ring(32), 10), third, 56, 'padding:0 12px;justify-content:space-between;')).join(''), 8);
/** sentences in the wrong order, a box before each for its number */
function nummer(rng, list, calc, h = 46) { let idx; for (let k = 0; k < 50; k++) { idx = mix(rng, list.map((_, i) => i)); if (idx[0] !== 0 && idx.some((x, i) => x !== list.length - 1 - i)) break; } return X.grid(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: `${calc}:${k + 1}` }) + X.t(list[k], 18), 12), H2, h, 'padding:0 10px;')), 2, 6); }
/** compact questions: the question over its options, two columns when n is even and short */
const spm = (rng, q, o = {}) => quiz(rng, q, { fs: 18, qs: 18, h: 74, oh: 32, gap: 6, ...o });

/* ================================================================ G1-718 */
function saetninger({ level, v }, rng) {
  let h = ''; const S = X.vuoro(B.SETN, level === 3 ? 2 : 8, v, 'st' + level);
  const les = (n, sz, rh) => { const pos = X.positions(rng, n, 3); return S.slice(0, n).map(([s, w, x], i) => rowCard(i, `<div style="width:310px">${X.t(s, 23)}</div>` + ppick(rng, w, x, pos[i], { sz, calc: 'saetbillede:' + s, gap: 12 }), rh)).join(''); };
  if (level === 1) {
    h += X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => les(5, 56, 74), { gap: 6 });
    h += X.sec('Farv det store bogstav og punktummet.', () => X.grid(S.slice(5, 7).map(([s]) => X.card(X.open(`${s[0]} og punktummet`, X.t(s, s.length > 21 ? 24 : 27, { style: 'letter-spacing:1px' }), 'storpunkt:' + s), H2, 60, 'padding:0 14px;')), 2, 8));
    h += X.sec('Skriv sætningen af. Husk stort bogstav og punktum.', () => X.word1(S[7][0], { h: 58 }) + X.lines(1, { h: 58 }), { gap: 5 });
  } else if (level === 2) {
    const five = S.slice(0, 5), pos = X.positions(rng, 5, 3), low = (s) => s[0].toLowerCase() + s.slice(1);
    h += X.sec('Hvilken sætning er skrevet rigtigt? Sæt ring om den.', () => five.map(([s], i) => rowCard(i, wpick(rng, s, [low(s), s.slice(0, -1)], pos[i], { fs: five.some(([x]) => x.length > 21) ? 15 : 17, h: 40, pad: five.some(([x]) => x.length > 21) ? 7 : 9, minW: 190, gap: 8, calc: 'rigtigt:' + s, cls: 'no-pos' }), 56)).join(''), { gap: 6 });
    h += X.sec('Læs sætningen. Tegn det, der står.', () => X.row(S.slice(5, 7).map(([s]) => X.card(X.col(X.t(s, 20) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2 - 26, 110, '')}</div>`, 6), H2, 160, 'justify-content:center;')).join(''), 10));
    h += X.sec('Skriv sætningen af.', () => X.word1(S[7][0], { h: 58 }) + X.lines(1, { h: 58 }), { gap: 5 });
  } else {
    const U = X.vuoro(B.UTEN, 2, v, 'ut');
    h += X.sec('Skriv de to sætninger rigtigt med stort bogstav og punktum.', () => U.map((u) => X.card(X.col(X.t(u.map((s) => s.slice(0, -1)).map((s) => s[0].toLowerCase() + s.slice(1)).join(' '), 22) + X.open(u.join(' '), X.lines(2, { w: W - 28, h: 56, write: u.join(' ') }), 'uten:' + u.join('|')), 6), W, 172, 'justify-content:center;padding:0 14px;')).join(''), { gap: 7 });
    X.note('Navne har altid stort bogstav, også midt i en sætning.');
    h += X.sec('Læs sætningen. Sæt ring om det billede, der passer.', () => les(2, 50, 66), { gap: 6 });
    h += X.sec('Skriv din egen sætning. Brug stort bogstav og punktum.', () => X.lines(1, { h: 58 }));
  }
  X.note('En sætning begynder med stort bogstav og slutter med punktum. Læs sætningen højt, og lad stemmen holde pause ved punktummet.');
  return h;
}

/* ================================================================ G1-722 */
function flyd({ level, v }, rng) {
  const F = X.nth(B.FLYT, v); let h = X.sec('Læs teksten.', () => foer(F.l.concat(F.t, level === 3 ? F.q[1].concat(F.hvorfor) : level === 2 ? F.q.flat() : F.q.slice(0, 2).flatMap((x) => x.slice(0, 3))), '') + textCard(F.l, { t: F.t, p: F.p, fs: 21, lh: level === 1 ? 32 : F.l.length > 8 ? 26 : 29, sz: 92 }));
  h += X.sec('Læs tre gange. Farv en ring for hver gang.', () => runder(level === 1 ? ['Jeg peger på ordene.', 'Jeg læser hele linjen.', 'Jeg læser for en anden.'] : ['Jeg læser langsomt.', 'Jeg læser hele sætninger.', 'Jeg læser for en anden.']));
  if (level === 1) h += X.sec('Hvad står der i teksten? Sæt ring om svaret.', () => spm(rng, F.q.slice(0, 2), { n: 2, h: 80 })); else if (level === 2) h += X.sec('Hvad står der i teksten? Sæt ring om svaret.', () => spm(rng, F.q, { n: 3, h: 70, gap: 5 })); else {
    h += X.sec('Hvad står der i teksten? Sæt ring om svaret.', () => spm(rng, X.rot(F.q, 1).slice(0, 1), { n: 3 }));
    h += X.sec('Hvorfor? Det står ikke direkte. Sæt ring om det, du tror.', () => spm(rng, [F.hvorfor], { n: 3, fs: 17 })); X.note('Svaret på spørgsmålet med hvorfor står ikke direkte i teksten. Bed eleven vise den linje, der hjælper.');
  }
  X.note('Teksten har mellem 40 og 50 ord. Flyd betyder, at ordene hænger sammen, ikke at det går hurtigt. Læs gerne en linje først, og lad eleven læse den efter dig.');
  return h;
}

/* ================================================================ G1-967 */
const { BLINK, BL, BSET, BGAP } = B;
function blinkord({ level, v }, rng) {
  let h = ''; const w8 = X.rot(BLINK, (v - 1) * 3), tavle = (n, cols, fs) => { const l = []; while (l.length < n) { const m = mix(rng, BLINK); if (!l.length || l[l.length - 1] !== m[0]) l.push(...m); } return X.grid(l.slice(0, n).map((w) => X.cream(X.t(w, fs), (W - (cols - 1) * 7) / cols, fs + 20, 'justify-content:center;')), cols, 7); };
  if (level === 1) {
    h += X.sec('Læs ordene. Peg på hvert ord.', () => tavle(8, 4, 28));
    h += X.sec('Find ordet i rækken. Sæt ring om det.', () => w8.slice(0, 5).map((w, i) => { const hits = 2 + ((v + i) % 3), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: w, right: true })).concat(Array.from({ length: 7 - hits }, (_, q) => ({ text: BL[w][(q + v) % 4], right: false }))), (c) => c.right); return X.row(X.num(i) + `<div style="width:64px">${X.t(w, 23, { style: `color:${T.teal}` })}</div>` + X.multi(cells, { h: 38, minW: 68, fs: 21, pad: 4, gap: 7, wrap: false, read: false, calc: 'findord:' + w, keyText: `${hits} gange ${w}` }), 8); }).join(''), { gap: 6 });
    h += X.sec('Skriv oven på ordet. Skriv det så selv.', () => X.grid(w8.slice(0, 4).map((w) => X.letterLane(w, { h: 58, w: H2, plain: true })), 2, 4));
  } else if (level === 2) {
    h += X.sec('Læs ordene tre gange. Farv en ring for hver gang.', () => tavle(16, 4, 23) + X.row(ring(32) + ring(32) + ring(32), 18, 'justify-content:center'), { gap: 8 });
    const g = step(BGAP, v, 5, 3, 'bg'), pos = X.positions(rng, 5, 3);
    h += X.sec('Hvilket ord mangler? Sæt ring om det.', () => foer(g.map((x) => x[0]), '') + g.map(([s, r, x], i) => rowCard(i, `<div style="width:326px">${X.t(s.replace('_', '____'), s.length > 29 ? 19 : 21)}</div>` + wpick(rng, r, x, pos[i], { minW: 70, calc: 'mangler:' + s }), 51)).join(''), { gap: 6 });
    h += X.sec('Skriv ordene.', () => X.grid(w8.slice(0, 2).map((w) => X.word1(w, { h: 50, w: H2 })), 2, 4));
  } else {
    h += X.sec('Læs hver række uden at gå i stå.', () => tavle(16, 8, 21));
    h += X.sec('Læs sætningen. Sæt ring om de ord, der også står i opgave 1.', () => ((l) => foer(l, '') + l.map((s, i) => rowCard(i, X.multi(s.slice(0, -1).split(' ').map((w) => ({ text: w, right: BLINK.includes(w.toLowerCase().replace(',', '')) })), { h: 38, minW: 36, fs: 20, pad: 9, gap: 8, wrap: false, justify: 'flex-start', calc: 'blink' }) + X.t(s.slice(-1), 22, { read: false }), 48)).join(''))(step(BSET, v, 4, 3, 'bs')), { gap: 6 });
    h += X.sec('Se på ordet. Dæk det til, og skriv det.', () => X.grid(w8.slice(0, 6).map((w) => X.card(X.row(`<div style="width:66px">${X.t(w, 25)}</div>` + X.lines(1, { w: H2 - 102, h: 48 }), 12), H2, 53, 'padding:0 12px;')), 2, 6));
    h += X.sec('Skriv en sætning med to af ordene.', () => X.lines(1, { h: 50 }));
  }
  X.note('Det er ord, vi møder i næsten alle tekster. Målet er at kende dem igen med det samme. Tag ikke tid: Læs hellere de samme ord lidt hver dag.');
  return h;
}

/* ================================================================ G1-739 */
function historie({ level, v }, rng) {
  const F = X.nth(B.FORT, v), n = F.l.length; let h = '';
  h += X.sec('Læs historien.', () => foer(F.l.concat(F.t, level === 3 ? F.sett.concat(F.hvorfor[0]) : level === 2 ? F.q.flat() : F.q.slice(0, 3).flatMap((x) => x.slice(0, 3))), '') + textCard(F.l, { t: F.t, p: F.p, fs: 20, lh: level === 1 ? (n < 8 ? 34 : 30) : n < 8 ? 32 : 28, sz: n > 9 ? 88 : 92 }));
  if (level === 1) h += X.sec('Find svaret i teksten. Sæt ring om det.', () => spm(rng, F.q.slice(0, 3), { n: 2, h: 80 })); else if (level === 2) h += X.sec('Find svaret i teksten. Sæt ring om det.', () => spm(rng, F.q, { n: 3, h: 72, gap: 5 })); else {
    h += X.sec('Hvad sker først, så og til sidst? Skriv 1, 2 og 3.', () => { const l = F.sett; let idx; do idx = mix(rng, [0, 1, 2]); while (idx[0] === 0); return X.row(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 36, h: 34, calc: `sett:${k + 1}` }) + X.p(l[k], third - 72, 17, { lh: 21 }), 10), third, 62, 'padding:0 10px;')).join(''), 8); });
    h += X.sec('Svar med en sætning.', () => { X.pushKey(`${X.page().sec}a`, F.hvorfor[1] + ' (med elevens egne ord)'); return X.t(F.hvorfor[0], 20) + X.lines(n < 8 ? 3 : 2, { h: n < 8 ? 56 : 54 }); }, { gap: 5 });
  }
  X.note('Vis, hvordan man finder svaret: Læs spørgsmålet, led i teksten, og læg fingeren på den linje, hvor svaret står.');
  return h;
}

/* ================================================================ G1-786 */
function tregange({ level, v }, rng) {
  const F = X.nth(B.TRE, v), txt = F.l.join(' '), cnt = (c) => txt.split(c).length - 1; let h = X.sec('Læs teksten.', () => foer(F.l.concat(level === 2 ? F.q.flat() : level === 3 ? F.hvordan.flat() : []), '') + textCard(F.l, { t: F.t, p: F.p, fs: 20, lh: level === 3 ? 25 : 27, sz: 84 }));
  h += X.sec('Læs tre gange. Farv en ring for hver gang.', () => runder(['Jeg læser alle ord rigtigt.', 'Jeg holder små pauser.', 'Jeg bruger stemmen.']));
  if (level === 1) { h += X.sec('Tæl tegnene i teksten. Skriv tallet.', () => X.row([['?', cnt('?')], ['!', cnt('!')]].map(([c, n]) => X.card(X.row(X.t(c, 34, { read: false }) + X.ans(n, { w: 56, h: 42, calc: 'tegn:' + c, keyText: `${n} (${c})` }), 20), H2, 60, 'justify-content:center;')).join(''), 10)); h += X.sec('Var teksten lettere end før? Farv.', () => X.row([0, 1, 2].map((m) => X.cream(D.face(m, 40), third, 52, 'justify-content:center;')).join(''), 8)); } else if (level === 2) h += X.sec('Find svaret i teksten. Sæt ring om det.', () => spm(rng, F.q, { n: 3, h: 74 })); else {
    const [s, r, x] = F.hvordan;
    h += X.sec('Hvordan siges det i historien? Sæt ring om det ord, der passer.', () => rowCard(null, X.t(s, 19) + wpick(rng, r, x, (v + 1) % 3, { fs: 18, h: 34, calc: 'hvordan:' + s }), 48, W, 'justify-content:space-between'));
    h += X.sec('Skriv det, du tror, de siger bagefter.', () => X.lines(2, { h: 46 }), { gap: 3 });
  }
  X.note('Læs teksten højt én gang først. Den, der lytter, tæller ikke ord og tager ikke tid, men siger én ting, der gik lettere end før. Tegnet ? betyder spørgsmål, og ! betyder, at noget siges med kraft.');
  return h;
}

/* ================================================================ G1-581 */
function fabel({ level, v }, rng) {
  const F = X.nth(B.FABEL, v), tur = round(v, 5); let h = X.firstTogether(F.l.concat(F.laer, level === 1 ? F.q.map((x) => x[0]) : level === 2 ? F.rekke : [])) + X.sec('Lyt først. Læs så fablen sammen.', () => textCard(F.l, { t: F.t, fs: 19, lh: level === 2 ? 27 : 25, sz: 0 }));
  const laer = (nr) => X.sec('Hvad lærer vi af fablen? Sæt ring om sætningen.', () => X.card(wpick(rng, F.laer[0], F.laer.slice(1), nr, { fs: 17, h: 34, vertical: true, gap: 6, cls: 'no-pos', calc: 'laer:' + F.t }), W, 128, 'padding:0 14px;'));
  X.names(F.to);
  if (level === 1) {
    const q = X.rot(F.q, tur).slice(0, 2), pos = X.positions(rng, 2, 2);
    h += X.sec('Hvem eller hvad er det? Sæt ring om billedet.', () => X.row(q.map((x, i) => X.card(X.row(X.num(i) + `<div style="width:150px">${X.p(x[0], 150, 18, { lh: 23 })}</div>` + ppick(rng, x[1], x[2], pos[i], { sz: 50, gap: 8, minW: 58, calc: 'fabel:' + x[0] }), 8), H2, 76, 'padding:0 10px;')).join(''), 10));
    h += laer((v + 1) % 3); h += X.sec('Tegn det, der sker til sidst.', () => X.draw('', 84), { grow: true });
  } else if (level === 2) {
    h += X.sec('Fortæl igen: Skriv 1, 2, 3 og 4 i den rigtige rækkefølge.', () => nummer(rng, F.rekke, 'fabel')); h += laer(v % 3);
    h += X.sec('Fortæl fablen til en anden. Farv ringene.', () => sjekk(['hvem den handler om', 'hvad der sker', 'hvad vi lærer'], 50));
  } else {
    h += X.sec('Fortæl fablen igen med dine egne ord.', () => ['Først', 'Så', 'Til sidst'].map((s) => start(s, { h: 54 })).join(''), { gap: 5 });
    h += laer((v + 2) % 3); X.readAloud('Tal sammen', 'Har du oplevet noget, der ligner? Hvad kunne de have gjort i stedet?');
  }
  X.note('Fablen er frit genfortalt efter Æsop. I en fabel er det tit dyr, der taler, og vi lærer noget til sidst. Tag også imod andre gode forklaringer, når eleven kan vise stedet i fablen.');
  return h;
}

/* ================================================================ G1-582 */
function foelelser({ level, v }, rng) {
  const F = X.nth(B.FOL, v); let h = '';
  const ORD = ['glad', 'ked af det', 'bange', 'stolt', 'spændt', 'skuffet'];
  const items = (q, n, w) => { const pos = X.positions(rng, q.length, n); return q.map((x, i) => rowCard(i, `<div style="width:${w}px">${X.p(x[0], w, 19, { lh: 24 })}</div>` + wpick(rng, x[1], x.slice(2, n + 1), pos[i], { fs: 18, h: 36, minW: 74, calc: 'foelelse:' + x[0] }), 50)).join(''); };
  if (level < 3) {
    h += X.firstTogether(F.l.concat(F.q.flatMap((x) => x.slice(0, level + 2))));
    h += X.sec('Læs historien.', () => textCard(F.l, { t: F.t, p: F.p, fs: 20, lh: 28, sz: 88 }));
    const navn = F.navn;
    h += X.sec(`Hvordan har ${navn} det? Sæt ring om ordet.`, () => items(F.q, level === 1 ? 2 : 3, 320), { gap: 6 });
    if (level === 1) h += X.sec(`Tegn ${navn}s ansigt først og til sidst.`, () => X.drawRow(['først', 'til sidst'], 110)); else h += X.sec('Vælg to af ordene. Hvornår har man det sådan? Tegn, og skriv ordet.', () => X.drawRow(['', ''], 68) + X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10), { gap: 6 });
  } else {
    h += X.sec('Læs ordene. Vis dem med ansigtet.', () => X.row(ORD.map((w) => X.cream(X.t(w, w.length > 7 ? 17 : 19), (W - 35) / 6, 44, 'justify-content:center;')).join(''), 7));
    const q = step(B.FOLMER, v, 5, 3, 'fm'); h = X.firstTogether(q.flat().concat(ORD)) + h;
    h += X.sec('Læs sætningen. Hvilket ord passer? Sæt ring om det.', () => items(q, 3, 292), { gap: 6 });
    h += X.sec('Vælg to af ordene fra opgave 1. Skriv om dig selv eller en, du kender.', () => [0, 1].map(() => X.row(X.lines(1, { w: 230, h: 54 }) + start('var', { h: 54, w: 230 }) + start(', da', { h: 54, w: W - 476 }), 8) + X.lines(1, { h: 52 })).join(''), { gap: 3 });
  }
  X.note('Ansigt, krop og ord viser, hvordan nogen har det. Spørg: Hvor i teksten ser du det? To børn kan have det forskelligt i den samme situation; på arket vælger vi det ord, der passer bedst til det, der står. Ingen skal fortælle om svære følelser.');
  return h;
}

/* ================================================================ G1-888 */
function skuespil({ level, v }, rng) {
  const S = X.nth(B.SPILL, v), tur = round(v, 5); let h = '';
  const box = X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:28px;color:${T.teal}">${esc(S.t)}</span>` + S.l.map(([r, s]) => X.row(`<span class="no-t" data-dk-box data-no-role="${esc(r)}" style="font-size:16px;line-height:25px;width:84px;color:${T.teal}">${esc(r)}:</span>` + X.t(s, 19, { style: 'line-height:25px' }), 6)).join(''), 0), W, S.l.length * 25 + 46, 'padding:0 18px;', ' data-no-text="1"');
  h += X.sec('Læs skuespillet sammen. Vælg hver sin rolle.', () => foer(S.l.map((x) => x.join(' ')).concat((level === 1 ? X.rot(S.q, tur).slice(0, 2) : level === 2 ? S.q : X.rot(S.q, 1 + tur).slice(0, 2)).flat(), level === 1 ? [] : S.valg), '') + box);
  const hvem = (q, n) => { const pos = X.positions(rng, q.length, n); return X.grid(q.map(([s, r], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 17), 8) + `<div style="padding-left:28px">${wpick(rng, r, X.deal(S.roller.filter((x) => x !== r), n - 1, v + i, 'r' + s), pos[i], { fs: 17, h: 32, minW: 66, pad: 7, calc: 'rolle:' + s })}</div>`, 4), H2, 74, 'padding:0 10px;')), 2, 6); };
  const sted = () => X.sec('Hvor er de? Sæt ring om svaret.', () => X.card(wpick(rng, S.sted, S.valg.filter((x) => x !== S.sted), v % 3, { fs: 18, h: 36, calc: 'sted:' + S.t }), W, 48, 'justify-content:center;'));
  if (level === 1) { h += X.sec('Hvem er det? Sæt ring om navnet.', () => hvem(X.rot(S.q, tur).slice(0, 2), 2)); h += X.sec('Hvem vil du være? Tegn din rolle.', () => X.draw('', 130), { grow: true }); } else if (level === 2) { h += X.sec('Hvem er det? Sæt ring om navnet.', () => hvem(S.q, 3)); h += sted(); } else { h += X.sec('Hvem er det? Sæt ring om navnet.', () => hvem(X.rot(S.q, 1 + tur).slice(0, 2), 3)); h += sted(); h += X.sec('Skriv én replik mere til skuespillet. Hvem siger den?', () => X.lines(1, { h: 50 })); }
  X.note(`Navnet foran kolon viser, hvem der taler; det læses ikke højt. Stykket har fire roller og tolv korte replikker${S.l.some((x) => x[0] === 'Alle') ? ', og alle siger replikken ved »Alle«' : ''}. Øv i grupper på fire, og spil for hinanden.`);
  return h;
}

const PAGES = {
  'G1-718': { hj: 3, fn: saetninger, mode: 'saetninger', short: 'stort bogstav og punktum', stage: 14, aim: 'Eleven læser korte sætninger og bruger stort bogstav først og punktum til sidst.', hint: 'Lad eleven læse én sætning, lægge fingeren på punktummet og trække vejret.' },
  'G1-722': { fn: flyd, mode: 'flyd', short: 'læs en lille tekst med flyd', stage: 13, aim: 'Eleven læser en lille tekst på 40 til 50 ord flere gange, så ordene hænger sammen.', hint: 'Går eleven i stå ved et ord, så sig den første lyd, og vent lidt, før du hjælper mere.' },
  'G1-967': { fn: blinkord, mode: 'blinkord', short: 'blinkord', stage: 13, aim: 'Eleven læser og, det, på, som, til, var, ikke og med uden at gå i stå.', hint: 'Skriv ordene på kort, og tag fem kort hver morgen. Skift et kort ud, når det sidder fast.' },
  'G1-739': { fn: historie, mode: 'historie', short: 'læs, og find svaret', stage: 14, aim: 'Eleven læser en kort historie selv og finder svarene i teksten.', hint: 'Er teksten lang, så del den i to, og tal om den første del, før I læser videre.' },
  'G1-786': { fn: tregange, mode: 'tregange', short: 'læs tre gange', stage: 14, aim: 'Eleven læser den samme tekst tre gange: rigtigt, med pauser og med indlevelse.', hint: 'Læs replikkerne med forskellige stemmer, og lad eleven gøre det efter.' },
  'G1-581': { fn: fabel, mode: 'fabel', short: 'hvad lærer vi af fablen?', stage: 14, aim: 'Eleven genfortæller en fabel og siger, hvad vi kan lære af den.', hint: 'Spørg: Hvad var der sket, hvis de havde gjort noget andet?' },
  'G1-582': { fn: foelelser, mode: 'foelelser', short: 'ord for følelser', stage: 14, aim: 'Eleven finder ud af, hvordan nogen i en historie har det, og bruger et ord for følelsen.', hint: 'Læs en sætning, og vis følelsen med ansigtet, før I vælger ordet.' },
  'G1-888': { fn: skuespil, mode: 'skuespil', short: 'et lille skuespil', stage: 14, aim: 'Eleven læser en rolle i et skuespil og finder ud af, hvem der siger hvad, og hvor det sker.', hint: 'Lad eleverne sætte streg under deres egen rolle med en farve, før I begynder.' },
};
module.exports = { PAGES, build: D.builder(PAGES), B, BLINK, BL, BGAP, BSET };
