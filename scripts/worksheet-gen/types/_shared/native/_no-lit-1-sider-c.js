/**
 * _no-lit-1-sider-c.js: Norwegian 1. trinn pages on reading sentences and small stories (Batch no-lit-1, Daily Teaching System,
 * 2026-12-22). Every text stands in data/literacy/no-lit-1-tekster.js and is readable at the steg of its lesson.
 */
'use strict';
const D = require('./_no-lit-1-deler.js');
const { X, P, W, T, esc, H2, pc, rowCard, wpick, ppick, textCard, quiz, ring, mix, sjekk, start } = D;
const B = require('../../../data/literacy/no-lit-1-tekster.js');
const third = (W - 16) / 3;
const step = (list, v, n, k, salt) => X.rot(X.deal(list, 99, 1, salt), (v - 1) * k).slice(0, n);
/** which third of the copies: a text comes back with other questions */
const round = (v, n) => Math.floor((v - 1) / n);
const runder = (labels) => X.row(labels.map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:20px;line-height:25px;color:${T.teal}">${i + 1}</span>` + X.small(s, third - 104) + ring(32), 10), third, 56, 'padding:0 12px;justify-content:space-between;')).join(''), 8);
/** sentences in the wrong order, a box before each for its number */
function nummer(rng, list, calc, h = 46) { let idx; for (let k = 0; k < 50; k++) { idx = mix(rng, list.map((_, i) => i)); if (idx[0] !== 0 && idx.some((x, i) => x !== list.length - 1 - i)) break; } return X.grid(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 38, h: 34, calc: `${calc}:${k + 1}` }) + X.t(list[k], 18), 12), H2, h, 'padding:0 10px;')), 2, 6); }
/** compact questions: the question over its options, two columns when n is even and short */
const spm = (rng, q, o = {}) => quiz(rng, q, { fs: 18, qs: 18, h: 74, oh: 32, gap: 6, ...o });

/* ================================================================ G1-718 */
function setninger({ level, v }, rng) {
  let h = ''; const S = X.rot(X.deal(B.SETN, 99, 1, 'st' + level), (v - 1) * 5);
  const les = (n, sz, rh) => { const pos = X.positions(rng, n, 3); return S.slice(0, n).map(([s, w, x], i) => rowCard(i, `<div style="width:310px">${X.t(s, 23)}</div>` + ppick(rng, w, x, pos[i], { sz, calc: 'setbilde:' + s, gap: 12 }), rh)).join(''); };
  if (level === 1) {
    h += X.sec('Les setningen. Sett ring rundt bildet som passer.', () => les(5, 56, 74), { gap: 6 });
    h += X.sec('Fargelegg den store bokstaven og punktumet.', () => X.grid(S.slice(5, 7).map(([s]) => X.card(X.open(`${s[0]} og punktumet`, X.t(s, s.length > 21 ? 24 : 27, { style: 'letter-spacing:1px' }), 'storpunkt:' + s), H2, 60, 'padding:0 14px;')), 2, 8));
    h += X.sec('Skriv av setningen. Husk stor bokstav og punktum.', () => X.word1(S[7][0], { h: 58 }) + X.lines(1, { h: 58 }), { gap: 5 });
  } else if (level === 2) {
    const five = S.slice(0, 5), pos = X.positions(rng, 5, 3), low = (s) => s[0].toLowerCase() + s.slice(1);
    h += X.sec('Hvilken setning er skrevet riktig? Sett ring rundt.', () => five.map(([s], i) => rowCard(i, wpick(rng, s, [low(s), s.slice(0, -1)], pos[i], { fs: five.some(([x]) => x.length > 21) ? 15 : 17, h: 40, pad: five.some(([x]) => x.length > 21) ? 7 : 9, minW: 190, gap: 8, calc: 'riktig:' + s, cls: 'no-pos' }), 56)).join(''), { gap: 6 });
    h += X.sec('Les setningen. Tegn det som står der.', () => X.row(S.slice(5, 7).map(([s]) => X.card(X.col(X.t(s, 20) + `<div data-lc-open="1" style="display:flex">${X.K.drawBox(H2 - 26, 110, '')}</div>`, 6), H2, 160, 'justify-content:center;')).join(''), 10));
    h += X.sec('Skriv av setningen.', () => X.word1(S[7][0], { h: 58 }) + X.lines(1, { h: 58 }), { gap: 5 });
  } else {
    const U = X.rot(X.deal(B.UTEN, 99, 1, 'ut'), (v - 1) * 2).slice(0, 2);
    h += X.sec('Her er to setninger i hver rute. Skriv dem riktig, med stor bokstav og punktum.', () => U.map((u) => X.card(X.col(X.t(u.map((s) => s.slice(0, -1)).map((s) => s[0].toLowerCase() + s.slice(1)).join(' '), 22) + X.open(u.join(' '), X.lines(2, { w: W - 28, h: 56, write: u.join(' ') }), 'uten:' + u.join('|')), 6), W, 172, 'justify-content:center;padding:0 14px;')).join(''), { gap: 7 });
    X.note('Navn har alltid stor bokstav, også midt i en setning.');
    h += X.sec('Les setningen. Sett ring rundt bildet som passer.', () => les(2, 50, 66), { gap: 6 });
    h += X.sec('Skriv en egen setning. Bruk stor bokstav og punktum.', () => X.lines(1, { h: 58 }));
  }
  X.note('En setning begynner med stor bokstav og slutter med punktum. Les setningen høyt, og stopp med stemmen ved punktumet.');
  return h;
}

/* ================================================================ G1-722 */
function flyt({ level, v }, rng) {
  const F = X.nth(B.FLYT, v); let h = X.sec('Les teksten.', () => textCard(F.l, { t: F.t, p: F.p, fs: 21, lh: level === 1 ? 32 : 30, sz: 92 }));
  h += X.sec('Les tre ganger. Fargelegg en ring for hver gang.', () => runder(level === 1 ? ['Jeg peker på ordene.', 'Jeg leser hele linja.', 'Jeg leser for en annen.'] : ['Jeg leser sakte.', 'Jeg leser hele setninger.', 'Jeg leser for en annen.']));
  if (level === 1) h += X.sec('Hva står i teksten? Sett ring rundt svaret.', () => spm(rng, F.q.slice(0, 2), { n: 2, h: 80 })); else if (level === 2) h += X.sec('Hva står i teksten? Sett ring rundt svaret.', () => spm(rng, F.q, { n: 3 })); else {
    h += X.sec('Hva står i teksten? Sett ring rundt svaret.', () => spm(rng, X.rot(F.q, 1).slice(0, 2), { n: 3 }));
    h += X.sec('Hvorfor? Det står ikke rett ut. Sett ring rundt det du tror.', () => X.together(['hvorfor']) + spm(rng, [F.hvorfor], { n: 3, fs: 17 })); X.note('Svaret på hvorfor-spørsmålet står ikke rett ut i teksten. Be eleven vise linja som hjelper.');
    h += X.sec('Hvilken setning liker du best? Skriv den av.', () => X.lines(1, { h: 58 }), { gap: 5 });
  }
  X.note('Teksten har rundt 40 ord. Flyt betyr at ordene henger sammen, ikke at det går fort. Les gjerne en linje først, og la eleven lese den etter deg.');
  return h;
}

/* ================================================================ G1-967 */
const BLINK = ['og', 'det', 'på', 'som', 'til', 'var', 'ikke', 'med'], BL = { og: ['so', 'go', 'eg', 'on'], det: ['ted', 'der', 'dat', 'de'], på: ['bå', 'åp', 'pø', 'så'], som: ['sam', 'mos', 'rom', 'so'], til: ['lit', 'tid', 'ti', 'fil'], var: ['rav', 'vår', 'har', 'val'], ikke: ['ikle', 'ekke', 'ille', 'kikk'], med: ['dem', 'mel', 'mad', 'ned'] };
const BSET = [['Mor og Ali er på tur.', ['og', 'på']], ['Det var en rev som sov.', ['Det', 'var', 'som']], ['Jeg har ikke med lue.', ['ikke', 'med']], ['Vi skal til byen med bussen.', ['til', 'med']], ['Pusen var ikke på stolen.', ['var', 'ikke', 'på']], ['Det er en bil som er rosa.', ['Det', 'som']], ['Boka er til mor og far.', ['til', 'og']], ['Han var med på fisketur.', ['var', 'med', 'på']]];
const BGAP = [['Vi skal _ skolen.', 'til', ['og', 'ikke']], ['Nora _ Leo spiser.', 'og', ['til', 'som']], ['Boka ligger _ benken.', 'på', ['og', 'som']], ['_ er en stor fisk.', 'Det', ['Med', 'Til']], ['Vi har en katt _ heter Pus.', 'som', ['ikke', 'til']], ['Jeg vil _ sove nå.', 'ikke', ['med', 'til']], ['I natt _ det torden.', 'var', ['som', 'til']], ['Vil du ha is _ bær?', 'med', ['det', 'var']]];
function blinkord({ level, v }, rng) {
  let h = ''; const w8 = X.rot(BLINK, (v - 1) * 3), tavle = (n, cols, fs) => { const l = []; while (l.length < n) { const m = mix(rng, BLINK); if (!l.length || l[l.length - 1] !== m[0]) l.push(...m); } return X.grid(l.slice(0, n).map((w) => X.cream(X.t(w, fs), (W - (cols - 1) * 7) / cols, fs + 22, 'justify-content:center;')), cols, 7); };
  if (level === 1) {
    h += X.sec('Les ordene. Pek på hvert ord.', () => tavle(8, 4, 28));
    h += X.sec('Finn ordet i raden. Sett ring rundt det.', () => w8.slice(0, 5).map((w, i) => { const hits = 2 + ((v + i) % 3), cells = X.unpat(rng, Array.from({ length: hits }, () => ({ text: w, right: true })).concat(Array.from({ length: 7 - hits }, (_, q) => ({ text: BL[w][(q + v) % 4], right: false }))), (c) => c.right); return X.row(X.num(i) + `<div style="width:64px">${X.t(w, 23, { style: `color:${T.teal}` })}</div>` + X.multi(cells, { h: 38, minW: 68, fs: 21, pad: 4, gap: 7, wrap: false, read: false, calc: 'finnord:' + w, keyText: `${hits} ganger ${w}` }), 8); }).join(''), { gap: 6 });
    h += X.sec('Spor ordet, og skriv det selv.', () => X.grid(w8.slice(0, 4).map((w) => X.letterLane(w, { h: 58, w: H2, plain: true })), 2, 4));
  } else if (level === 2) {
    h += X.sec('Les ordene tre ganger. Fargelegg en ring for hver gang.', () => tavle(16, 4, 23) + X.row(ring(32) + ring(32) + ring(32), 18, 'justify-content:center'), { gap: 8 });
    const g = step(BGAP, v, 5, 3, 'bg'), pos = X.positions(rng, 5, 3);
    h += X.sec('Hvilket ord mangler? Sett ring rundt det.', () => g.map(([s, r, x], i) => rowCard(i, `<div style="width:310px">${X.t(s.replace('_', '____'), 21)}</div>` + wpick(rng, r, x, pos[i], { minW: 74, calc: 'mangler:' + s }), 52)).join(''), { gap: 6 });
    h += X.sec('Skriv ordene.', () => X.grid(w8.slice(0, 2).map((w) => X.word1(w, { h: 54, w: H2 })), 2, 4));
  } else {
    h += X.sec('Les ordene, fort men riktig.', () => tavle(16, 8, 21));
    h += X.sec('Les setningen. Sett ring rundt ordene du finner i oppgave 1.', () => step(BSET, v, 4, 3, 'bs').map(([s], i) => rowCard(i, X.multi(s.slice(0, -1).split(' ').map((w) => ({ text: w, right: BLINK.includes(w.toLowerCase()) })), { h: 38, minW: 36, fs: 20, pad: 9, gap: 8, wrap: false, justify: 'flex-start', calc: 'blink' }) + X.t('.', 22, { read: false }), 52)).join(''), { gap: 6 });
    h += X.sec('Se på ordet. Dekk det til, og skriv det.', () => X.grid(w8.slice(0, 6).map((w) => X.card(X.row(`<div style="width:66px">${X.t(w, 25)}</div>` + X.lines(1, { w: H2 - 102, h: 52 }), 12), H2, 58, 'padding:0 12px;')), 2, 6));
    h += X.sec('Skriv en setning med to av ordene.', () => X.lines(1, { h: 56 }));
  }
  X.note('Dette er ord vi møter i nesten alle tekster. Målet er å kjenne dem igjen med en gang. Klokka er ikke viktig: les heller de samme ordene litt hver dag.');
  return h;
}

/* ================================================================ G1-739 */
function fortelling({ level, v }, rng) {
  const F = X.nth(B.FORT, v), n = F.l.length; let h = '';
  if (level === 3) h += X.together(['hvorfor']);
  h += X.sec('Les fortellingen.', () => textCard(F.l, { t: F.t, p: F.p, fs: 20, lh: level === 1 ? 30 : 28, sz: n > 9 ? 88 : 92 }));
  if (level === 1) h += X.sec('Finn svaret i teksten. Sett ring rundt det.', () => spm(rng, F.q.slice(0, 3), { n: 2, h: 80 })); else if (level === 2) h += X.sec('Finn svaret i teksten. Sett ring rundt det.', () => spm(rng, F.q, { n: 3, h: 72, gap: 5 })); else {
    h += X.sec('Hva skjer først? Skriv 1, 2 og 3.', () => { const l = F.sett; let idx; do idx = mix(rng, [0, 1, 2]); while (idx[0] === 0); return X.row(idx.map((k) => X.card(X.row(X.ans(k + 1, { w: 36, h: 34, calc: `sett:${k + 1}` }) + X.p(l[k], third - 72, 17, { lh: 21 }), 10), third, 62, 'padding:0 10px;')).join(''), 8); });
    h += X.sec('Svar med en setning.', () => { X.pushKey(`${X.page().sec}a`, F.hvorfor[1] + ' (elevens egne ord)'); return X.t(F.hvorfor[0], 20) + X.lines(2, { h: 54 }); }, { gap: 5 });
  }
  X.note('Vis hvordan dere finner svaret: Les spørsmålet, let i teksten, og legg fingeren på linja der svaret står.');
  return h;
}

/* ================================================================ G1-786 */
function treganger({ level, v }, rng) {
  const F = X.nth(B.TRE, v), txt = F.l.join(' '), cnt = (c) => txt.split(c).length - 1; let h = X.sec('Les teksten.', () => textCard(F.l, { t: F.t, p: F.p, fs: 20, lh: level === 3 ? 25 : 27, sz: 84 }));
  h += X.sec('Les tre ganger. Fargelegg en ring for hver gang.', () => runder(['Jeg leser alle ordene riktig.', 'Jeg stopper ved punktum.', 'Jeg bruker stemmen.']));
  if (level === 1) { h += X.sec('Tell tegnene i teksten. Skriv tallet.', () => X.row([['?', cnt('?')], ['!', cnt('!')]].map(([c, n]) => X.card(X.row(X.t(c, 34, { read: false }) + X.ans(n, { w: 56, h: 42, calc: 'tegn:' + c, keyText: `${n} (${c})` }), 20), H2, 60, 'justify-content:center;')).join(''), 10)); h += X.sec('Var det lettere å lese til slutt? Fargelegg.', () => X.row([0, 1, 2].map((m) => X.cream(D.face(m, 40), third, 52, 'justify-content:center;')).join(''), 8)); } else if (level === 2) h += X.sec('Finn svaret i teksten. Sett ring rundt det.', () => spm(rng, F.q, { n: 3, h: 74 })); else {
    const [s, r, x] = F.hvordan;
    h += X.sec('Hvordan sier du dette? Sett ring rundt ordet som passer.', () => rowCard(null, X.t(s, 19) + wpick(rng, r, x, (v + 1) % 3, { fs: 18, h: 34, calc: 'hvordan:' + s }), 50, W, 'justify-content:space-between'));
    h += X.sec('Skriv det du tror de sier etterpå.', () => X.lines(2, { h: 50 }), { gap: 3 });
  }
  X.note('Les teksten høyt en gang først. Den som hører på, teller ikke ord og tar ikke tid, men sier én ting som gikk lettere enn i stad. Tegnet ? betyr spørsmål, og ! betyr at noe sies med kraft.');
  return h;
}

/* ================================================================ G1-581 */
function fabel({ level, v }, rng) {
  const F = X.nth(B.FABEL, v), tur = round(v, 4); let h = X.together(F.sammen) + X.sec('Lytt først. Les så fabelen sammen.', () => textCard(F.l, { t: F.t, fs: 19, lh: level === 2 ? 27 : 25, sz: 0 }));
  const laer = (nr) => X.sec('Hva lærer vi av fabelen? Sett ring rundt setningen.', () => X.card(wpick(rng, F.laer[0], F.laer.slice(1), nr, { fs: 18, h: 34, vertical: true, gap: 6, cls: 'no-pos', calc: 'laer:' + F.t }), W, 128, 'padding:0 14px;'));
  X.names(F.to);
  if (level === 1) {
    const q = X.rot(F.q, tur).slice(0, 2), pos = X.positions(rng, 2, 2);
    h += X.sec('Hvem eller hva er det? Sett ring rundt bildet.', () => X.row(q.map((x, i) => X.card(X.row(X.num(i) + `<div style="width:150px">${X.p(x[0], 150, 18, { lh: 23 })}</div>` + ppick(rng, x[1], x[2], pos[i], { sz: 50, gap: 8, minW: 58, calc: 'fabel:' + x[0] }), 8), H2, 76, 'padding:0 10px;')).join(''), 10));
    h += laer((v + 1) % 3); h += X.sec('Tegn det som skjer til slutt.', () => X.draw('', 84), { grow: true });
  } else if (level === 2) {
    h += X.sec('Fortell igjen: skriv 1, 2, 3 og 4 i riktig rekkefølge.', () => nummer(rng, F.rekke, 'fabel')); h += laer(v % 3);
    h += X.sec('Fortell fabelen til en annen. Fargelegg ringene.', () => sjekk(['hvem det handler om', 'hva som skjer', 'hva vi lærer'], 50));
  } else {
    h += X.sec('Fortell fabelen igjen med egne ord.', () => ['Først', 'Så', 'Til slutt'].map((s) => start(s, { h: 54 })).join(''), { gap: 5 });
    h += laer((v + 2) % 3); X.readAloud('Snakk sammen', 'Har du opplevd noe som ligner? Hva kunne dyrene gjort i stedet?');
  }
  X.note('Fabelen er fritt gjenfortalt etter Æsop. I en fabel er det ofte dyr som snakker, og vi lærer noe til slutt. Godta også andre gode forklaringer når eleven kan vise til fabelen.');
  return h;
}

/* ================================================================ G1-582 */
function folelser({ level, v }, rng) {
  const F = X.nth(B.FOL, v); let h = '';
  const ORD = ['glad', 'lei seg', 'redd', 'stolt', 'spent', 'skuffet'], has = (q) => q.flat().includes('skuffet');
  const items = (q, n, w) => { const pos = X.positions(rng, q.length, n); return q.map((x, i) => rowCard(i, `<div style="width:${w}px">${X.p(x[0], w, 19, { lh: 24 })}</div>` + wpick(rng, x[1], x.slice(2, n + 1), pos[i], { fs: 18, h: 36, minW: 74, calc: 'folelse:' + x[0] }), 50)).join(''); };
  if (level < 3) {
    if (has(F.q)) h += X.together(['skuffet']);
    h += X.sec('Les fortellingen.', () => textCard(F.l, { t: F.t, p: F.p, fs: 20, lh: 28, sz: 88 }));
    const navn = F.l[0].match(/Frida|Karim|Mia|Emil|Sara/)[0];
    h += X.sec(`Hvordan har ${navn} det? Sett ring rundt ordet.`, () => items(F.q, level === 1 ? 2 : 3, 320), { gap: 6 });
    if (level === 1) h += X.sec(`Tegn ansiktet til ${navn} først og til slutt.`, () => X.drawRow(['først', 'til slutt'], has(F.q) ? 100 : 124)); else h += X.sec('Når har du hatt det slik? Tegn, og skriv ordet.', () => X.drawRow(['', ''], has(F.q) ? 66 : 94) + X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10), { gap: 6 });
  } else {
    h += X.sec('Les ordene. Vis dem med ansiktet.', () => X.row(ORD.map((w) => X.cream(X.t(w, 19, { read: w !== 'skuffet' }), (W - 35) / 6, 44, 'justify-content:center;')).join(''), 7));
    const q = step(B.FOLMER, v, 5, 3, 'fm'); if (has(q)) h = X.together(['skuffet']) + h;
    h += X.sec('Les setningen. Hvilket ord passer? Sett ring rundt det.', () => items(q, 3, 330), { gap: 6 });
    h += X.sec('Velg to av ordene fra oppgave 1. Skriv om deg selv.', () => [0, 1].map(() => X.row(start('Jeg var', { h: 54, w: 330 }) + start('da', { h: 54, w: W - 338 }), 8) + X.lines(1, { h: 52 })).join(''), { gap: 3 });
  }
  X.note('Ansikt, kropp og ord viser hvordan noen har det. Spør: Hvor i teksten ser du det? To barn kan føle ulikt i samme situasjon; på arket velger vi det ordet som passer best til det som står. Ingen må fortelle om egne vonde følelser.');
  return h;
}

/* ================================================================ G1-888 */
function skuespill({ level, v }, rng) {
  const S = X.nth(B.SPILL, v), tur = round(v, 3); let h = '';
  const box = X.cream(X.col(`<span class="no-t" data-dk-box data-no-read="1" data-no-title="1" style="font-size:21px;line-height:28px;color:${T.teal}">${esc(S.t)}</span>` + S.l.map(([r, s]) => X.row(`<span class="no-t" data-dk-box data-no-role="${esc(r)}" style="font-size:16px;line-height:26px;width:84px;color:${T.teal}">${esc(r)}:</span>` + X.t(s, 19, { style: 'line-height:26px' }), 6)).join(''), 0), W, S.l.length * 26 + 48, 'padding:0 18px;', ' data-no-text="1"');
  h += X.sec('Les skuespillet sammen. Velg hver sin rolle.', () => box);
  const hvem = (q, n) => { const pos = X.positions(rng, q.length, n); return X.grid(q.map(([s, r], i) => X.card(X.col(X.row(X.num(i) + X.t(s, 17), 8) + `<div style="padding-left:28px">${wpick(rng, r, X.deal(S.roller.filter((x) => x !== r), n - 1, v + i, 'r' + s), pos[i], { fs: 17, h: 32, minW: 66, pad: 7, calc: 'rolle:' + s })}</div>`, 4), H2, 74, 'padding:0 10px;')), 2, 6); };
  const sted = () => X.sec('Hvor er de? Sett ring rundt svaret.', () => X.card(wpick(rng, S.sted, S.valg.filter((x) => x !== S.sted), v % 3, { fs: 18, h: 36, calc: 'sted:' + S.t }), W, 52, 'justify-content:center;'));
  if (level === 1) { h += X.sec('Hvem er det? Sett ring rundt navnet.', () => hvem(X.rot(S.q, tur).slice(0, 2), 2)); h += X.sec('Hvem vil du være? Tegn rollen din.', () => X.draw('', 130), { grow: true }); } else if (level === 2) { h += X.sec('Hvem er det? Sett ring rundt navnet.', () => hvem(S.q, 3)); h += sted(); } else { h += X.sec('Hvem er det? Sett ring rundt navnet.', () => hvem(X.rot(S.q, 1 + tur).slice(0, 2), 3)); h += sted(); h += X.sec('Skriv én linje til i skuespillet. Hvem sier den?', () => X.lines(1, { h: 54 })); }
  X.note(`Navnet foran kolon viser hvem som snakker; det leses ikke høyt. Stykket har fire roller og tolv korte replikker${S.l.some((x) => x[0] === 'Alle') ? ', og alle sier linja ved «Alle»' : ''}. Øv i grupper på fire, og spill for hverandre.`);
  return h;
}

const PAGES = {
  'G1-718': { hj: 3, fn: setninger, mode: 'setninger', short: 'stor bokstav og punktum', stage: 9, aim: 'Eleven leser korte setninger og bruker stor bokstav først og punktum til slutt.', hint: 'La eleven lese én setning, legge fingeren på punktumet og trekke pusten.' },
  'G1-722': { fn: flyt, mode: 'flyt', short: 'les en liten tekst med flyt', stage: 13, aim: 'Eleven leser en liten tekst på omtrent 40 ord flere ganger, slik at ordene henger sammen.', hint: 'Stopper eleven ved et ord, si første lyd og vent litt før du hjelper mer.' },
  'G1-967': { fn: blinkord, mode: 'blinkord', short: 'blinkord', stage: 13, aim: 'Eleven leser og, det, på, som, til, var, ikke og med uten å stoppe.', hint: 'Skriv ordene på kort, og ta fem kort hver morgen. Bytt ut et kort når det sitter.' },
  'G1-739': { fn: fortelling, mode: 'fortelling', short: 'les og finn svaret', stage: 13, aim: 'Eleven leser en kort fortelling selv og finner svarene i teksten.', hint: 'Er teksten lang, del den i to og snakk om første del før dere leser videre.' },
  'G1-786': { fn: treganger, mode: 'treganger', short: 'les tre ganger', stage: 13, aim: 'Eleven leser samme tekst tre ganger: riktig, med stopp og med innlevelse.', hint: 'Les replikkene med ulike stemmer, og la eleven herme.' },
  'G1-581': { fn: fabel, mode: 'fabel', short: 'hva lærer vi av fabelen?', stage: 13, aim: 'Eleven forteller en fabel igjen og sier hva vi kan lære av den.', hint: 'Spør: Hva hadde skjedd hvis de hadde gjort noe annet?' },
  'G1-582': { fn: folelser, mode: 'folelser', short: 'følelsesord', stage: 13, aim: 'Eleven finner ut hvordan noen i en fortelling har det, og bruker et følelsesord.', hint: 'Les en setning, og vis følelsen med ansiktet før dere velger ordet.' },
  'G1-888': { fn: skuespill, mode: 'skuespill', short: 'et lite skuespill', stage: 13, aim: 'Eleven leser en rolle i et skuespill og finner ut hvem som sier hva, og hvor det skjer.', hint: 'La elevene streke under sin egen rolle med en farge før dere begynner.' },
};
module.exports = { PAGES, build: D.builder(PAGES), B, BLINK, BL, BGAP, BSET };
