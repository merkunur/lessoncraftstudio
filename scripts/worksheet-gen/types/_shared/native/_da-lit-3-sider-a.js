/**
 * _da-lit-3-sider-a.js: Danish 3. klasse pages of the units »Læse historier og vælge bøger« and »Læse for at lære« (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, esc, H2, P, pc } = D;
const { TEMA, HIST } = require('../../../data/literacy/da-lit-3-historier.js');
const { FAKTA } = require('../../../data/literacy/da-lit-3-fakta.js');
const { HYLDE, FORF, FORF_AE, FORF_OE, FORF_AA, FIKTION, BLURB, DK5, KAP } = require('../../../data/literacy/da-lit-3-boger.js');
const { IKKE, REP, FOLES, MINI, SNAK, CTX, ARSAG, FM, FMT } = require('../../../data/literacy/da-lit-3-laese.js');
const pic = (p) => (P[p] ? p : undefined);
const hist = (level, v, skift) => D.tekstNr(HIST, level, v, skift), fakta = (level, v, skift) => D.tekstNr(FAKTA, level, v, skift);
const tekst = (h, o = {}) => D.avsnitt(h.a.map((x) => (typeof x === 'string' ? x : o.o === false ? x.t : x)), { t: h.t, p: pic(h.p), sz: 84, ...o });
const EGNE = 'Eleven vælger selv.';

/* ---------------------------------------------------------------- books */
const bagside = (b, i) => D.C(X.col(X.row(D.nrBox('ABCD'[i]) + `<span class="no-t" data-dk-box data-no-read="1" style="font-size:17px;line-height:21px;color:${T.teal}">${esc(b[0])}</span>`, 7) + X.small(b[1]) + X.p(b[2], H2 - 24, 15, { lh: 20 }), 2), H2, 60, 'padding:6px 12px;align-items:flex-start;');
const bagsider = (B) => D.par([bagside(B[0], 0), bagside(B[1], 1)]) + D.par([bagside(B[2], 2), bagside(B[3], 3)]);
function vaelgBog({ level, v }, rng) {
  const B = X.rot(D.tekstNr(HYLDE, level, v, [0, 2, 4]), v % 4), slags = ['spænding', 'humor', 'fakta', 'tegneserie']; let h = '';
  h += X.sec('Læs bagsiden af de fire bøger.', () => bagsider(B));
  if (level === 1) {
    h += X.sec('Hvilken slags bog er det? Sæt ring om svaret.', () => B.map((b, i) => D.K(X.row(D.nrBox('ABCD'[i]) + X.p(b[0], 220, 17, { lh: 22 }) + X.pick(slags, slags.indexOf(b[3]), { fs: 16, h: 32, pad: 9, gap: 7, minW: 40, calc: `slags:${b[0]}` }), 10, 'width:100%;justify-content:space-between'), W, 40, 'padding:3px 12px;')).join(''));
    h += X.sec('Hvilken bog vil du helst læse? Skriv hvorfor.', () => D.apen(EGNE, D.start('Jeg vil helst læse', 1)));
  } else if (level === 2) {
    h += X.sec('Hvilken bog passer til barnet? Skriv bogstavet.', () => { const L = rng.shuffle(B.map((b, i) => [b[4], 'ABCD'[i]])); return L.map(([s, k], i) => D.K(X.row(X.num(i) + X.p(`»${s}«`, W - 120, 17, { lh: 22 }) + X.ans(k, { w: 42, h: 34, calc: `passer:${s}` }), 10, 'width:100%;justify-content:space-between'), W, 42, 'padding:3px 12px;')).join(''); });
    h += X.sec('Hvad kan du selv lide at læse om?', () => D.apen(EGNE, D.start('Jeg kan godt lide', 1)));
  } else {
    h += X.sec('Vælg to bøger. Skriv ord fra bagsiden, der gør dig nysgerrig.', () => D.tabell(['Bogens titel', 'Ord, der gør mig nysgerrig'], [[{ k: EGNE }, { k: EGNE }], [{ k: EGNE }, { k: EGNE }]], [2, 3]));
    h += X.sec('En ven kan ikke finde en bog. Skriv, hvilken du vil foreslå, og hvorfor.', () => D.apen('for eksempel: Du skal læse … fordi du kan lide …', D.start('Du skal læse', 1)));
  }
  X.note('Bøgerne er fundet på til arket. Vælg derefter rigtige bøger på samme måde: forside, bagside og en side midt i bogen.');
  return h;
}
const ryg = (navn, titel, i) => D.K(X.col(`<span class="no-t" data-dk-box data-no-read="1" style="font-size:17px;line-height:21px;color:${T.teal}">${esc(navn)}</span>` + X.p(titel, (W - 40) / 3 - 22, 15, { lh: 19 }), 1), (W - 16) / 3, 50, 'padding:4px 10px;') + (i === undefined ? '' : '');
const alfa = (a) => a.toLowerCase().replace(/aa/g, 'å'), abc = (a, b) => { const A = 'abcdefghijklmnopqrstuvwxyzæøå', x = alfa(a), y = alfa(b); for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return A.indexOf(x[i]) - A.indexOf(y[i]); return x.length - y.length; };
const forfattere = (salt, v, n, hale) => [...X.rot(X.deal(FORF, 99, 1, salt), (v - 1) * 4).slice(0, n - hale.length), ...hale].sort(abc);
function bibliotek({ level, v }, rng) {
  let h = ''; const T3 = X.rot(X.deal(FIKTION, 99, 1, 'fik'), v * 2 + level), hale = [FORF_AE[v % 2], FORF_OE[(v + level) % 2], FORF_AA[v % 2]];
  const raekke = (navne) => { const M = D.bland(rng, navne), w = (W - 16) / 3; return X.grid(M.map((n, i) => D.K(X.row(X.col(`<span class="no-t" data-dk-box data-no-read="1" style="font-size:17px;line-height:21px;color:${T.teal}">${esc(n)}</span>` + X.p(T3[i], w - 84, 15, { lh: 19 }), 1) + X.ans(navne.indexOf(n) + 1, { w: 40, h: 34, calc: `alfabet:${n}` }), 8, 'width:100%;justify-content:space-between'), w, 54, 'padding:4px 10px;')), 3, 7); };
  const fag = X.rot(X.deal(DK5, 99, 1, 'dk' + level), (v - 1) * 3), tavle = D.ordrad(DK5.map((x) => `${x[0]} ${x[1]}`), { fs: 15 });
  if (level === 1) {
    h += X.sec('Skønlitteratur står efter forfatterens efternavn. Skriv 1 til 6.', () => D.regel('Navne, der begynder med *Æ*, *Ø* eller *Å*, står sidst. *Aa* i et navn tæller som *Å*.') + raekke(forfattere('f1', v, 6, v % 2 ? [hale[0], hale[1]] : [hale[1], hale[2]])));
    h += X.sec('Fagbøger står efter nummer. Hvilket nummer skal bogen stå ved?', () => tavle + D.rad(rng, fag.slice(0, 4).map((x, i) => [x[2][v % 2], x[0], [fag[(i + 3) % 8][0], fag[(i + 5) % 8][0]]]), { calc: 'dk5', html: (s) => esc(s) }));
    h += X.sec('Hvilken bog leder du selv efter? Skriv emnet og nummeret.', () => D.apen(EGNE, D.linje('Emne og nummer:', { lw: 160 })));
  } else if (level === 2) {
    h += X.sec('Er det skønlitteratur eller en fagbog?', () => D.gruppe(rng, X.unpat(rng, [...fag.slice(0, 2).map((x) => [`»${x[2][0]}«: ${x[3]}`, 1]), ...T3.slice(6, 8).map((t) => [`»${t}«: ${BLURB[t]}`, 0])], (x) => x[1]), ['skønlitteratur', 'fagbog'], { calc: 'fag', fast: true }));
    h += X.sec('Sæt forfatterne i rækkefølge. Skriv 1 til 6.', () => raekke(forfattere('f2', v, 6, hale)));
    h += X.sec('Hvilket nummer skal du lede ved? Skriv det.', () => tavle + D.skrivrad(fag.slice(3, 6).map((x) => [`Du vil vide noget om ${{ 46: 'Fyn', 52: 'månen', 57: 'mælkebøtter', 58: 'pingviner', 64.1: 'at bage boller', 78: 'violiner', 79: 'reglerne i bordtennis', 96: 'vikinger i Danmark' }[x[0]]}.`, x[0]]), { lw: 110, calc: 'dk5' }));
  } else {
    h += X.sec('Hvem står mellem de to? Skriv navnet på linjen.', () => { const F = [...FORF, ...FORF_AE, ...FORF_OE, ...FORF_AA].sort(abc), n = F.length, at = [(v * 3) % 15 + 1, n - 5, n - 2].map((i) => Math.min(i, n - 2)); return D.ordrad(D.bland(rng, at.map((i) => F[i])), { fs: 18 }) + at.map((i, k) => D.K(X.row(X.num(k) + `<div style="width:150px">${X.t(F[i - 1], 18)}</div>` + X.open(F[i], X.lines(1, { w: 250, h: 46, write: F[i] }), `mellem:${F[i - 1]}|${F[i + 1]}`) + X.t(F[i + 1], 18), 12), W, 52, 'padding:2px 12px;')).join(''); });
    h += X.sec('Hvor står bogen? Skriv efternavnet eller nummeret.', () => tavle + D.skrivrad([[`»${T3[1]}«, en roman af Lise ${FORF[(v * 5 + 3) % 18]}`, FORF[(v * 5 + 3) % 18]], [`»${fag[0][2][1]}«, en fagbog`, fag[0][0]], [`»${T3[2]}«, en roman af Per ${FORF[(v * 5 + 9) % 18]}`, FORF[(v * 5 + 9) % 18]]], { lw: 150, calc: 'plads' }));
    h += X.sec('Find tre bøger på biblioteket. Skriv, hvor de står.', () => D.tabell(['Titel', 'Navn eller nummer'], [1, 2, 3].map(() => [{ k: 'Eleven finder selv tre bøger.' }, { k: 'Eleven finder selv tre bøger.' }]), [3, 2], { h: 42 }));
  }
  X.note('Numrene følger bibliotekernes system, DK5. Biblioteket kan have egne skilte: Find numrene på hylderne sammen.');
  return h;
}

/* ---------------------------------------------------------------- reading stories */
const replik = (s) => esc(s).replace(/»[^«]*«/g, (m) => `<b style="color:${T.teal};font-weight:800">${m}</b>`);
function laesHoejt({ level, v }, rng) {
  const h0 = hist(level, v, [0, 5, 3]), R = REP[h0.id]; let h = '';
  if (level === 1) {
    h += X.sec('Læs teksten. Replikkerne er grønne: Der taler en person.', () => tekst(h0, { html: replik }));
    h += X.sec('Hvem siger det?', () => D.rad(rng, R.map((r) => [`»${r[0]}«`, r[1], r[2]]), { calc: 'hvem', fs: 16, qs: 17 }));
    h += X.sec('Læs teksten tre gange. Farv en ring hver gang.', () => D.runder(['Læs roligt.', 'Lav stemmer.', 'Læs for en ven.']));
  } else if (level === 2) {
    h += X.sec('Læs teksten. Læg mærke til, hvordan personerne taler.', () => tekst(h0));
    h += X.sec('Hvordan skal replikken lyde?', () => D.rad(rng, R.map((r) => [`»${r[0]}«`, r[3], r[4]]), { calc: 'lyder', fs: 16, qs: 17 }));
    h += X.sec('Øv den samme replik på tre måder. Hvilken passer bedst? Skriv.', () => D.apen(EGNE, D.start('Den skal lyde', 0)));
  } else {
    h += X.sec('Sæt / ved en kort pause, og sæt en streg under de ord, du vil trykke på.', () => tekst(h0, { fs: 18 }));
    h += X.sec('Læs højt for en makker. Makkeren farver en ring for det, der lykkes.', () => D.sjekk(['Jeg holder pause.', 'Jeg laver stemmer.', 'Jeg læser roligt.', 'Man kan høre mig.'], 48));
    h += X.sec('Vælg en replik. Skriv, hvordan du siger den, og hvorfor.', () => D.apen('for eksempel: Jeg siger den stille, fordi …', D.linje('Replik:', { lw: 80 }) + D.start('Jeg siger den', 1)));
  }
  X.note('Læs teksten højt en gang først, så klassen hører, hvordan stemmen skifter ved replikkerne.');
  return h;
}
const FARV = 'color:#1F5C8B;font-weight:800';
function linjer({ level, v }, rng) {
  const h0 = hist(level, v, [2, 7, 5]), x2 = v % 2; let h = '';
  h += X.sec('Læs historien.', () => tekst(h0, level === 3 ? {} : { fs: level === 1 ? 15 : 16, sz: level === 1 ? 54 : 72 }));
  const lin = [h0.lin[(v + level) % 3], h0.lin[(v + level + 1) % 3]], mel = h0.mel;
  if (level === 1) {
    h += X.sec('Svarene står på linjen. Sæt ring om dem.', () => D.spm(rng, lin.map((q) => q.slice(0, 3)), { calc: 'tekst' }));
    h += X.sec('Sæt en streg under ordene i teksten, der gav dig svarene.', () => D.boks('Vis stregerne til en makker. Har I sat dem det samme sted?'));
    D.fasit('stregerne: ' + lin.map((q) => `»${q[3]}«`).join(' · '));
    h += X.sec('Her skal du læse mellem linjerne.', () => D.spm(rng, [mel[x2].slice(0, 3)], { calc: 'tekst' }));
  } else if (level === 2) {
    h += X.sec('Hvor er svaret? Sæt ring om det rigtige.', () => D.gruppe(rng, [...h0.lin.slice(0, 2).map((q) => [q[0], 0]), ...mel.map((q) => [q[0], 1])], ['på linjen', 'mellem linjerne'], { calc: 'hvor' }));
    h += X.sec('Svar på de to spørgsmål, der er mellem linjerne.', () => D.svar(mel.map((q) => [q[0], q[1]]), 1, { calc: 'mellem' }));
  } else {
    h += X.sec('Læs mellem linjerne. Skriv svaret og de ord, der hjalp dig.', () => mel.map((q, i) => X.col(X.row(X.num(i) + X.p(q[0], W - 30, 17, { lh: 22 }), 8) + X.open(`${q[1]} (»${q[3]}«)`, D.linje('Svar:', { lw: 110 }) + D.linje('Ord i teksten:', { lw: 110 }), `mellem:${q[0]}`), 2)).join(''));
    h += X.sec('Lav et spørgsmål til en makker. Svaret skal stå mellem linjerne.', () => D.apen('for eksempel: ' + h0.snak, X.lines(2)));
  }
  X.note('På linjen: Man kan pege på svaret. Mellem linjerne: Man lægger to ting sammen og tænker sig til resten.');
  return h;
}
const sigt = (f) => { const n = f[3][0].toUpperCase() + f[3].slice(1); return f[0].includes(n) ? f[0] : `${n}: ${/^»/.test(f[0]) ? f[0] : '»' + f[0] + '«'}`; };
function foler({ level, v }, rng) {
  let h = ''; const h0 = hist(level, v, [3, 4, 8]);
  if (level === 1) {
    h += X.sec('Hvad føler personen? Se på, hvad personen gør.', () => D.rad(rng, D.velg(FOLES, 1, v, 4, 'fo', { fritt: true }), { calc: 'foler', fs: 16, qs: 17 }));
    h += X.sec('Læs historien.', () => tekst(h0, { fs: 16, sz: 72 }));
    h += X.sec('Hvordan har personen det?', () => D.rad(rng, h0.fol.map((f) => [sigt(f), f[1], f[2]]), { calc: 'foler', fs: 16, qs: 16, id: (q) => q[0] }));
  } else if (level === 2) {
    h += X.sec('Læs historien. Kig efter, hvad personerne gør og siger.', () => tekst(h0));
    h += X.sec('Hvordan kan du se det i teksten? Skriv ordene af.', () => D.svar(h0.fol.map((f) => [`${f[3][0].toUpperCase() + f[3].slice(1)} er ${f[1]}.`, `»${f[0].replace(/[»«]/g, '')}«`]), 1, { calc: 'bevis' }));
    h += X.sec('Hvad føler de andre her?', () => D.rad(rng, D.velg(FOLES.filter((f) => !h0.a.join(' ').includes(f[0].split(' ')[0])), 2, v, 2, 'fo', { fritt: true }), { calc: 'foler', fs: 16, qs: 17 }));
  } else {
    const F = D.velg(FOLES, 3, v, 3, 'fo', { fritt: true });
    h += X.sec('Læs historien. Hvad føler hovedpersonen?', () => tekst(h0, { fs: 16, sz: 72 }) + D.tabell(['', 'Følelse', 'Det kan jeg se, fordi …'], ['Først', 'Til sidst'].map((s) => [s, { k: s === 'Først' ? h0.fol[0][1] : 'glad eller lettet', c: 'foelelse' }, { k: s === 'Først' ? `»${h0.fol[0][0].replace(/[»«]/g, '')}«` : 'Eleven finder ord i teksten.', c: 'bevis' }]), [1, 2, 4]));
    h += X.sec('Skriv, hvad personen gør. Du må ikke skrive følelsen.', () => D.svar(F.map((f) => [`${f[0].split(' ')[0]} er ${f[1]}.`, `for eksempel: ${f[0]}`]), 1, { calc: 'vis' }));
  }
  X.note('Spørg: Hvordan kan du se det? En følelse må godt have flere navne, hvis eleven kan pege på noget i teksten.');
  return h;
}
function tema({ level, v }, rng) {
  let h = ''; const h0 = hist(level, v, [1, 6, 4]), m = MINI.map((x) => [x[0], TEMA[x[1]], x[1]]);
  if (level === 1) {
    h += X.sec('Læs historien.', () => tekst(h0));
    h += X.sec('Hvad vil historien vise os?', () => D.regel('Det, en historie handler om inderst inde, hedder *tema*.') + D.spm(rng, [['Hvilken sætning passer til hele historien?', TEMA[h0.tema], h0.ikke.map((k) => TEMA[k])]], { calc: 'tema', id: () => h0.t, under: true }));
    h += X.sec('Fortæl historien. Skriv 1 til 4.', () => D.orden(rng, h0.fire));
  } else if (level === 2) {
    const M = D.velg(m.filter((x) => x[2] !== h0.tema), 2, v, 3, 'mi', { fritt: true });
    h += X.sec('Læs de tre små historier. Hvilket tema passer?', () => D.koble(rng, M.map((x) => [x[0], x[1]]), { lw: 385, fs: 15, rfs: 15, h: 52 }));
    h += X.sec('Læs den lange historie.', () => tekst(h0, { fs: 16, sz: 72 }));
    h += X.sec('Hvad er temaet? Skriv det med en hel sætning.', () => D.apen('for eksempel: ' + TEMA[h0.tema], D.start('Temaet er, at', 1), 'tema'));
  } else {
    const M = D.velg(m.filter((x) => x[2] !== h0.tema), 3, v, 2, 'mi', { fritt: true });
    h += X.sec('Læs historien. Skriv temaet, og find den sætning, der viser det bedst.', () => tekst(h0, { fs: 16, sz: 72 }) + D.apen('for eksempel: ' + TEMA[h0.tema], D.linje('Tema:', { lw: 90 }), 'tema') + D.apen('Eleven finder en sætning i teksten.', D.linje('Sætning:', { lw: 90 })));
    h += X.sec('Skriv temaet i de to små historier.', () => D.svar(M.map((x) => [x[0], 'for eksempel: ' + x[1]]), 1, { calc: 'tema' }));
    h += X.sec('Skriv din egen lille historie om et af temaerne.', () => D.apen(EGNE, X.lines(2, { h: 42 })));
  }
  X.note('Et tema kan siges på flere måder. Godtag alle, der passer til hele historien og ikke kun til en enkelt sætning.');
  return h;
}
const SPQ = ['Det kunne jeg lide.', 'Det kunne jeg ikke lide.', 'Det undrer jeg mig over.', 'Jeg kan se et mønster.'];
function bogsnak({ level, v }, rng) {
  let h = ''; const h0 = hist(level, v, [4, 9, 2]);
  if (level === 1) {
    h += X.sec('Læs historien.', () => tekst(h0));
    h += X.sec('Skriv stikord i hver boks. Fortæl dem så til din gruppe.', () => { const q = [['Hvad kunne du lide?', 'Eleven vælger selv.'], ['Hvad kunne du ikke lide?', 'Eleven vælger selv.'], ['Hvad undrer du dig over?', 'for eksempel: ' + h0.snak], ['Kan du se et mønster?', 'for eksempel: noget, der sker flere gange']].map(([s, k]) => D.plan(s, 2, H2, { k })); return D.par(q.slice(0, 2)) + D.par(q.slice(2)); });
    h += X.sec('Hvad sagde en af de andre?', () => D.apen(EGNE, D.start('En i min gruppe sagde, at', 1)));
  } else if (level === 2) {
    const S = [0, 1, 2, 3].flatMap((k) => D.velg(SNAK.filter((s) => s[1] === k), 2, v, k === (v % 4) || k === ((v + 1) % 4) ? 2 : 1, 'sn' + k, { fritt: true }));
    h += X.sec('Børn taler om bøger. Hvilket spørgsmål svarer de på? Skriv A, B, C eller D.', () => D.par(['Hvad kunne du lide?', 'Hvad kunne du ikke lide?'].map((s, i) => D.C(X.row(D.nrBox('AB'[i]) + X.p(s, H2 - 70, 16, { lh: 21 }), 8), H2, 36))) + D.par(['Hvad undrer du dig over?', 'Kan du se et mønster?'].map((s, i) => D.C(X.row(D.nrBox('CD'[i]) + X.p(s, H2 - 70, 16, { lh: 21 }), 8), H2, 36))) + rng.shuffle(S).map((s, i) => D.K(X.row(X.num(i) + X.p(`»${s[0]}«`, W - 120, 17, { lh: 22 }) + X.ans('ABCD'[s[1]], { w: 42, h: 32, calc: `snak:${s[0]}` }), 10, 'width:100%;justify-content:space-between'), W, 40, 'padding:3px 12px;')).join(''));
    h += X.sec('Tænk på en bog, du har læst. Svar på to af spørgsmålene.', () => D.apen(EGNE, D.linje('Bog:', { lw: 70 }) + X.lines(2)));
  } else {
    h += X.sec('Læs historien. Skriv et rigtigt godt spørgsmål til den.', () => tekst(h0) + D.apen('for eksempel: ' + h0.snak, X.lines(1)));
    h += X.sec('Stil spørgsmålet i gruppen. Skriv to forskellige svar.', () => D.tabell(['Navn', 'Svar'], [1, 2].map(() => [{ k: 'Eleven samler egne ord.' }, { k: 'Eleven samler egne ord.' }]), [1, 3]));
    h += X.sec('Hvem er du enig med? Skriv, og begrund.', () => D.apen('for eksempel: Jeg er enig med … fordi …', D.start('Jeg er enig med', 1)));
  }
  X.note('Lad gruppen begynde med det, de kunne lide. Spørgsmålet »hvorfor« stilles venligst sådan: Hvor i teksten ser du det?');
  return h;
}
function kapitel({ level, v }, rng) {
  const B = D.tekstNr(KAP, level, v, [0, 2, 4]); let h = '';
  const kap = (k, o = {}) => D.avsnitt([k.t], { t: `Kapitel ${k.nr}: ${k.o}`, p: o.p, sz: 76, fs: o.fs || 17 });
  if (level === 1) {
    const k = B.k[0], B2 = KAP[(KAP.indexOf(B) + 1) % 5], k2 = B2.k[0];
    h += X.sec('Læs begyndelsen på bogen.', () => D.ordrad([`Titel: ${B.t}`, `Forfatter: ${B.f}`, `Side ${k.fra} til ${k.til}`], { fs: 16 }) + kap(k, { p: B.p }));
    h += X.sec('Udfyld læseloggen.', () => D.linje('Titel:', { lw: 110 }) + D.linje('Forfatter:', { lw: 110 }) + D.linje('Sider:', { lw: 110 })); D.fasit(`${B.t} · ${B.f} · ${k.fra} til ${k.til}`);
    h += X.sec('Hvilken sætning skal stå i loggen? Vælg det vigtigste.', () => D.spm(rng, [['', k.s, k.n]], { calc: 'log', id: () => `${B.t} ${k.nr}`, under: true }));
    h += X.sec('Hvad tror du, der sker i næste kapitel?', () => D.apen('for eksempel: ' + k.e, X.lines(1)));
    void k2;
  } else if (level === 2) {
    const [a, b] = [B.k[1], B.k[2]];
    h += X.sec(`Læs to kapitler af bogen »${B.t}«.`, () => kap(a) + kap(b, { p: B.p }));
    h += X.sec('Skriv en sætning om hvert kapitel. Vælg det vigtigste.', () => D.tabell(['Kapitel', 'Sider', 'En sætning'], [a, b].map((k) => [`${k.nr}`, `${k.fra}–${k.til}`, { k: 'for eksempel: ' + k.s, c: 'log' }]), [1, 1.2, 7]));
    h += X.sec('Hvilke ord fortæller, hvad der kan ske bagefter?', () => D.apen(`for eksempel: »${b.spor}«: ${b.e}`, D.linje('Ordene:', { lw: 120 }) + D.linje('Jeg tror, at', { lw: 120 }), 'spor'));
  } else {
    const k = B.k[v % 2 ? 1 : 0];
    h += X.sec('Læs kapitlet. Skriv det vigtigste med en enkelt sætning.', () => D.ordrad([`»${B.t}« af ${B.f}`, `side ${k.fra} til ${k.til}`], { fs: 16 }) + kap(k) + D.apen('for eksempel: ' + k.s, X.lines(1), 'log'));
    h += X.sec('Min egen læselog. Skriv en linje, hver gang du har læst.', () => D.tabell(['Dato', 'Sider', 'Det vigtigste, der skete'], [1, 2, 3, 4].map(() => [{ k: 'Eleven samler egne ord.' }, { k: 'Eleven samler egne ord.' }, { k: 'Eleven samler egne ord.' }]), [1, 1, 4], { h: 44 }));
    h += X.sec('Min bog lige nu', () => D.apen(EGNE, D.linje('Titel:', { lw: 150 }) + D.linje('Den er god til en, der', { lw: 170 })));
  }
  X.note('Bøgerne er fundet på til arket. Loggen må gerne være kort: én god sætning er bedre end fem om småting.');
  return h;
}

/* ---------------------------------------------------------------- reading to learn */
function foerJeg({ level, v }, rng) {
  const f = fakta(level, v, [0, 5, 3]); let h = '';
  if (level === 1) {
    h += X.sec('Før du læser: Hvad tror du? Farv ringen ved ja eller nej.', () => f.pst.slice(0, 3).map((q, i) => D.K(X.row(X.num(i) + X.p(q[0], W - 220, 17, { lh: 22 }) + X.row(X.t('ja', 17) + D.ring(26) + X.t('nej', 17) + D.ring(26), 8), 10, 'width:100%;justify-content:space-between'), W, 38, 'padding:3px 12px;')).join(''));
    h += X.sec('Læs teksten.', () => tekst(f, { o: true, fs: 16, sz: 76 }));
    h += X.sec('Hvad siger teksten? Sæt ring om ja eller nej.', () => D.stemmer(rng, X.unpat(rng, f.pst.slice(0, 3).map((q) => [q[0], q[1]]), (q) => q[1]), { fast: true, qs: 16, h: 38 }));
  } else if (level === 2) {
    h += X.sec(`Du skal læse om ${f.navn}. Skriv, hvad du ved og vil vide.`, () => D.par([D.plan('Det ved jeg', 2, H2, { k: EGNE }), D.plan('Det vil jeg vide', 2, H2, { k: 'for eksempel: ' + f.videre })]));
    h += X.sec('Læs teksten.', () => tekst(f, { fs: 16, sz: 76 }));
    h += X.sec('Skriv to ting, du har lært.', () => D.apen(`for eksempel: ${f.a[1].hoved}`, X.lines(2)));
  } else {
    const Q = X.unpat(rng, [...f.spm.filter((q, i) => i !== v % 3).map((q) => [q[0], 0]), [f.videre, 1], [f.videre2, 1]], (x) => !!x[1]);
    h += X.sec(`Skriv et spørgsmål om ${f.navn}, før du læser.`, () => D.apen('for eksempel: ' + f.videre, X.lines(1, { h: 41 })));
    h += X.sec('Læs teksten.', () => tekst(f, { o: false, fs: 16, sz: 76 }));
    h += X.sec('Kan du finde svaret i teksten?', () => D.gruppe(rng, Q, ['ja', 'nej'], { calc: 'findes', fast: true, qs: 16, h: 38 }));
    h += X.sec('Fik du svar på dit eget spørgsmål? Skriv, hvad du har lært, eller hvor du vil lede.', () => D.apen('for eksempel: Jeg vil lede i en bog om dyr.', X.lines(2, { h: 41 })));
  }
  X.note('Det gør ikke noget at gætte forkert før læsningen. Pointen er at opdage, hvad teksten lærte eleven.');
  return h;
}
function noegle({ level, v }, rng) {
  const f = fakta(level, v, [1, 6, 8]); let h = '';
  if (level === 1) {
    h += X.sec('Læs teksten. Et nøgleord fortæller, hvad afsnittet handler om.', () => tekst(f, { num: 'abc', fs: 16, p: undefined }));
    h += X.sec('Hvilke fire ord er nøgleord i afsnittet?', () => f.a.map((a, i) => { const F = IKKE[f.id][i].filter((w) => !a.nok.includes(w)); return X.row(D.nrBox('ABC'[i]) + X.multi(X.unpat(rng, [...a.nok.map((n) => [n, 1]), ...F.map((n) => [n, 0])], (x) => x[1]).map(([text, r]) => ({ text, right: !!r })), { fs: 16, h: 34, pad: 9, gap: 6, justify: 'flex-start', calc: `noegle:${f.id}|${i}` }), 8); }).join(''));
    h += X.sec('Dæk teksten. Fortæl om et afsnit med nøgleordene.', () => D.sjekk(['Afsnit A', 'Afsnit B', 'Afsnit C'], 44));
  } else if (level === 2) {
    h += X.sec('Læs afsnit A. Nøgleordene har en streg under sig.', () => D.avsnitt([f.a[0].t], { t: f.t, p: pic(f.p), sz: 72, html: D.strekI([f.a[0].nok]) }));
    h += X.sec('Læs afsnit B og C. Sæt selv streg under fire nøgleord i hvert afsnit.', () => D.avsnitt([f.a[1].t, f.a[2].t], { num: 'abc' }).replace('>A<', '>B<').replace(/>B<(?![\s\S]*>B<)/, '>C<'));
    h += X.sec('Skriv nøgleordene. Skriv kun ord, der er vigtige.', () => D.tabell(['Afsnit B', 'Afsnit C'], [0, 1].map((r) => [{ k: `for eksempel: ${f.a[1].nok.slice(r * 2, r * 2 + 2).join(', ')}`, c: 'noegle2', w: f.a[1].nok[0] }, { k: `${f.a[2].nok.slice(r * 2, r * 2 + 2).join(', ')}`, c: 'noegle2', w: f.a[2].nok[0] }]), [1, 1]));
    h += X.sec('Skriv en sætning med to af dine nøgleord.', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec('Læs, og skriv højst fem nøgleord til hvert afsnit.', () => f.a.map((a) => D.par([D.C(X.p(a.t, 380 - 28, 16, { lh: 22 }), 380, 60, 'padding:6px 14px;', ' data-no-text="1"'), D.K(X.open('for eksempel: ' + a.nok.join(', '), X.lines(3, { w: W - 390 - 24, h: 42 }), 'noegle3'), W - 390, 60, 'padding:2px 12px;')])).join(''));
    h += X.sec('Dæk teksten til. Skriv det vigtigste med hele sætninger.', () => D.apen(`for eksempel: ${f.a[0].hoved}`, X.lines(3)));
  }
  X.note('Stop, når der er sat for mange streger: Kan eleven fortælle afsnittet med færre ord? Andre gode nøgleord end facits er også rigtige.');
  return h;
}
function afsnit({ level, v }, rng) {
  const f = fakta(level, v, [2, 7, 9]); let h = '';
  if (level === 1) {
    h += X.sec('Læs teksten.', () => tekst(f, { num: 'abc', o: false, fs: 16 }));
    h += X.sec('Hvad handler hvert afsnit mest om?', () => D.spm(rng, f.a.map((a, i) => [`Afsnit ${'ABC'[i]}`, a.hoved, a.nej]), { calc: 'hoved', under: true, fs: 15, id: (q) => `${f.id}|${q[1]}` }));
  } else if (level === 2) {
    h += X.sec('Læs teksten. Overskrifterne er væk.', () => tekst(f, { num: 'abc', o: false }));
    h += X.sec('Hvilken overskrift hører til hvilket afsnit? Skriv A, B eller C.', () => D.bland(rng, f.a).map((a, i) => D.K(X.row(X.num(i) + X.p(a.o, W - 130, 18, { lh: 23 }) + X.ans('ABC'[f.a.indexOf(a)], { w: 42, h: 34, calc: `overskrift:${f.id}|${a.o}` }), 10, 'width:100%;justify-content:space-between'), W, 42, 'padding:3px 12px;')).join(''));
    h += X.sec('Skriv en detalje fra hvert afsnit.', () => D.tabell(null, f.a.map((a, i) => ['Afsnit ' + 'ABC'[i], { k: 'for eksempel: ' + a.stik[1], c: 'detalje' }]), [1, 5]));
  } else {
    h += X.sec('Læs teksten, og giv hvert afsnit en overskrift.', () => f.a.map((a, i) => X.col(X.open('for eksempel: ' + a.o, D.linje(`${'ABC'[i]}:`, { lw: 30, h: 44 }), 'giv') + D.C(X.p(a.t, W - 28, 16, { lh: 22 }), W, 50, 'padding:5px 14px;', ' data-no-text="1"'), 2)).join(''));
    h += X.sec('Skriv det vigtigste i et af afsnittene og to detaljer.', () => D.apen('for eksempel: ' + f.a[1].hoved, D.linje('Det vigtigste:', { lw: 125 })) + D.apen('for eksempel: ' + f.a[1].stik.join(' · '), D.linje('Detalje 1:', { lw: 125 }) + D.linje('Detalje 2:', { lw: 125 })));
  }
  X.note('Hjælp eleven med spørgsmålet: Hvad har alle sætningerne i afsnittet med hinanden at gøre?');
  return h;
}
/** a mind map: the subject in the middle, three branches under it */
function kort(midte, grene, body) {
  const w3 = (W - 20) / 3, cx = W / 2;
  const top = `<div style="position:relative;width:${W}px;height:92px"><svg width="${W}" height="92" style="position:absolute;left:0;top:0">${[0, 1, 2].map((i) => `<path d="M${cx} 44 C${cx} 74 ${w3 / 2 + i * (w3 + 10)} 58 ${w3 / 2 + i * (w3 + 10)} 92" fill="none" stroke="${T.teal}" stroke-width="3"/>`).join('')}</svg><div data-dk-box style="position:absolute;left:${cx - 130}px;top:2px;width:260px;height:46px;border-radius:23px;border:3px solid ${T.teal};background:#FFFFFF;box-sizing:border-box;display:flex;align-items:center;justify-content:center">${midte}</div></div>`;
  return top + X.row([0, 1, 2].map((i) => D.C(X.col((grene[i] ? X.p(grene[i], w3 - 22, 17, { lh: 21, style: `color:${T.teal};font-weight:800` }) : X.lines(1, { w: w3 - 22, h: 42 })) + body(i, w3 - 22), 3), w3, 80, 'padding:6px 11px;align-items:flex-start;')).join(''), 10, 'align-items:stretch');
}
function tankekort({ level, v }, rng) {
  const f = fakta(level, v, [3, 8, 1]), navn = (s) => X.t(s, 19); let h = '';
  if (level === 1) {
    h += X.sec('Læs teksten.', () => tekst(f, { fs: 16, sz: 76 }));
    h += X.sec('Skriv nøgleordene ved den rigtige gren.', () => { const O = f.a.flatMap((a, i) => a.stik.slice(0, 2).map((s) => [s, i])); return D.ordrad(D.bland(rng, O).map((x) => x[0]), { fs: 16, tett: true }) + kort(navn(f.navn), f.a.map((a) => a.o), (i, w) => X.open(f.a[i].stik.join(' · '), X.lines(2, { w, h: 42 }), `gren:${f.id}|${i}`)); });
    h += X.sec('Dæk teksten. Fortæl efter kortet.', () => D.sjekk(['Første gren', 'Anden gren', 'Tredje gren'], 36));
  } else if (level === 2) {
    h += X.sec('Læs teksten, og find to ting til hver gren.', () => tekst(f, { o: false, fs: 16, sz: 76 }) + kort(navn(f.navn), f.a.map((a) => a.o), (i, w) => X.open('for eksempel: ' + f.a[i].stik.join(' · '), X.lines(3, { w, h: 42 }), 'gren2')));
    h += X.sec('Skriv to sætninger ud fra en af grenene.', () => D.apen('for eksempel: ' + f.a[0].hoved, X.lines(2)));
  } else {
    h += X.sec('Læs teksten. Lav dit eget tankekort.', () => tekst(f, { o: false, fs: 16, sz: 76 }) + kort(X.lines(1, { w: 220, h: 38 }), [0, 0, 0], (i, w) => X.open('for eksempel: ' + f.a[i].o + ': ' + f.a[i].stik.join(' · '), X.lines(3, { w, h: 40 }), 'gren3')));
    h += X.sec('Fortæl en makker om dyret. Brug kun kortet. Hvad spurgte makkeren om?', () => D.apen('for eksempel: ' + f.videre, X.lines(1)));
  }
  X.note('På grenene står der ord, ikke hele sætninger. Kortet skal kunne bruges, når teksten er lagt væk.');
  return h;
}
function ukendt({ level, v }, rng) {
  let h = ''; const vis = (x) => (s) => esc(s).replace(new RegExp(`(${x[1]})`, 'i'), `<span style="${D.RM}">$1</span>`);
  const C = D.velg(CTX, level, v, level === 1 ? 4 : 3, 'ct', { fritt: true });
  if (level === 1) {
    h += X.sec('Læs, og find ud af, hvad det røde ord betyder.', () => { const pos = X.positions(rng, 4, 3); return C.map((x, i) => D.C(X.row(X.num(i) + X.col(X.p(x[0], W - 60, 17, { lh: 23, html: vis(x)(x[0]) }) + D.wpick(rng, x[2], x[3], pos[i], { fs: 16, h: 32, pad: 10, gap: 4, vertical: true, cls: 'no-pos', calc: `betyder:${x[1]}` }), 4), 8, 'align-items:flex-start'), W, 78, 'padding:4px 12px;')).join(''); });
  } else {
    h += X.sec(level === 2 ? 'Hvad betyder det røde ord? Hvilke ord i teksten hjalp dig?' : 'Forklar det røde ord med dine egne ord.', () => { const pos = X.positions(rng, 3, 3); return C.map((x, i) => D.C(X.row(X.num(i) + X.col(X.p(x[0], W - 60, 17, { lh: 23, html: vis(x)(x[0]) }) + (level === 2 ? D.wpick(rng, x[2], x[3], pos[i], { fs: 16, h: 32, pad: 10, gap: 4, vertical: true, cls: 'no-pos', calc: `betyder:${x[1]}` }) + X.open(x[4], D.linje('Sporet:', { lw: 70, w: W - 60 }), 'spor') : X.open('for eksempel: ' + x[2], X.lines(1, { w: W - 60 }), 'forklar')), 5), 8, 'align-items:flex-start'), W, 80, 'padding:7px 12px;')).join(''); });
    if (level === 3) h += X.sec('Skriv en sætning, så andre kan regne ud, hvad ordet betyder.', () => D.ordrad(C.map((x) => x[1]), { fs: 18 }) + D.apen(EGNE, X.lines(2))) + X.sec('Find et svært ord i din egen bog. Skriv, hvad du tror, og tjek i ordbogen.', () => D.tabell(['Ordet', 'Jeg tror', 'Ordbogen siger'], [[{ k: 'Eleven samler egne ord.' }, { k: 'Eleven samler egne ord.' }, { k: 'Eleven samler egne ord.' }]], [1, 1, 1]));
  }
  X.note('Læs sætningen før og sætningen efter, før ordbogen kommer frem. Skriv de nye ord på klassens ordvæg.');
  return h;
}
function aarsag({ level, v }, rng) {
  const a = D.tekstNr(ARSAG, level, v, [0, 2, 4]); let h = ''; const lille = (s, stor) => (stor ? s[0] : s[0].toLowerCase()) + s.slice(1).replace(/\.$/, '');
  h += X.sec('Læs teksten.', () => D.avsnitt(a.a, { t: a.t, p: pic(a.p), sz: 84 }));
  if (level === 1) {
    h += X.sec('Hvad fører hver årsag til? Skriv bogstavet.', () => D.regel('*Årsagen* er det, der får noget til at ske. *Virkningen* er det, der sker.') + X.row(`<div style="width:${H2}px">${X.small('Årsag', H2, `font-weight:800;color:${T.teal}`)}</div>${X.small('Virkning', H2, `font-weight:800;color:${T.teal}`)}`, 10) + D.koble(rng, a.par.map((p) => [p[0], p[4] || p[1]]), { fs: 16 }));
    h += X.sec('Skriv sætningen færdig.', () => D.apen('for eksempel: ' + a.par[1][0], D.start(`${a.par[1][1].replace(/\.$/, '')}, fordi`, 1), 'fordi'));
  } else if (level === 2) {
    h += X.sec('Skal der stå »fordi« eller »derfor«?', () => D.rad(rng, X.unpat(rng, a.par.map((p, i) => ((i + v) % 2 ? [`${lille(p[0], 1)}, og ____ ${p[2]}.`, 'derfor', ['fordi']] : [`${lille(p[1], 1)}, ____ ${p[3] || lille(p[0])}.`, 'fordi', ['derfor']])), (x) => x[1]), { calc: 'binde', fs: 17, qs: 17 }));
    h += X.sec('Hvad er årsagen? Skriv den.', () => D.svar(a.par.slice(v % 2 ? 0 : 2, v % 2 ? 2 : 4).map((p) => [`Virkning: ${p[1]}`, p[0]]), 1, { calc: 'aarsag' }));
  } else {
    h += X.sec('Skriv virkningen. Brug teksten.', () => D.svar(a.par.slice(0, 2).map((p) => [`Årsag: ${p[0]}`, p[1]]), 1, { calc: 'virkning' }));
    h += X.sec('Skriv en sætning med »fordi« og en sætning med »derfor«.', () => D.apen(`for eksempel: ${a.par[2][1].replace(/\.$/, '')}, fordi ${a.par[2][3] || lille(a.par[2][0])}.`, D.linje('fordi:', { lw: 70 })) + D.apen(`for eksempel: ${a.par[3][0]} Derfor ${a.par[3][2]}.`, D.linje('derfor:', { lw: 70 })));
    h += X.sec('Find en årsag og en virkning fra din egen dag.', () => D.apen(EGNE, D.linje('Årsag:', { lw: 90 }) + D.linje('Virkning:', { lw: 90 })));
  }
  X.note('Prøv med spørgsmålet »hvorfor?«: Svaret er årsagen. Spørg »hvad skete der så?«: Svaret er virkningen.');
  return h;
}
function mening({ level, v }, rng) {
  let h = ''; const F1 = FM.filter((x) => x[1]), F0 = FM.filter((x) => !x[1]);
  if (level === 1) {
    const L = [...D.velg(F1, 1, v, 3, 'f1', { fritt: true }), ...D.velg(F0, 1, v, 4, 'f0', { fritt: true })];
    h += X.sec('Er det fakta eller en mening? Sæt ring om svaret.', () => D.regel('*Fakta* kan man tjekke. En *mening* kan man være uenig i.') + D.gruppe(rng, L.map((x) => [x[0], x[1] ? 0 : 1]), ['fakta', 'mening'], { calc: 'fm' }));
    h += X.sec('Vælg en mening fra listen. Er du enig?', () => D.apen(EGNE, D.start('Jeg er', 1)));
    h += X.sec('Skriv selv en ting om din skole, som man kan tjekke.', () => D.apen('for eksempel: Der er 21 elever i min klasse.', X.lines(1)));
  } else if (level === 2) {
    const A = D.velg(F1, 2, v, 3, 'f1', { fritt: true }), M = D.velg(F0, 2, v, 4, 'f0', { fritt: true });
    h += X.sec('Hvordan kan man tjekke det? Skriv bogstavet.', () => D.koble(rng, A.map((x) => [x[0], x[2]]), { fs: 17, lw: 400 }));
    h += X.sec('Hvilket ord viser, at det er en mening? Skriv ordet.', () => D.skrivrad(M.slice(0, 3).map((x) => [x[0], (/(værste|hyggeligste|bedst|flotteste|sjovere|dejlig|ulækre|smukkeste|skøn|kedeligt|bør|søde)/.exec(x[0]) || ['', ''])[1]]), { lw: 160, calc: 'meningsord' }));
    h += X.sec('Lav fakta om til en mening. Skriv om den samme ting.', () => D.svar([[A[0][0], 'for eksempel: en sætning med god, sjov eller bedst']], 1, { calc: 'omskriv' }));
    h += X.sec('Skriv en mening, som din makker er uenig i.', () => D.apen(EGNE, X.lines(1)));
  } else {
    const t = FMT[(v - 1) % 5];
    h += X.sec('Læs teksten. Sæt streg under meningerne.', () => D.avsnitt([t.s.map((x) => x[0]).join(' ')], { t: t.t })); D.fasit('streg under: ' + t.s.filter((x) => !x[1]).map((x) => x[0]).join(' · '));
    h += X.sec('Skriv to sætninger fra teksten, som man kan tjekke. Hvordan?', () => D.tabell(['Fakta', 'Sådan kan man tjekke det'], [0, 1].map((i) => [{ k: `for eksempel: ${t.s.filter((x) => x[1])[i][0]}${i ? ` (også rigtigt: ${t.s.filter((x) => x[1])[2][0]})` : ''}`, c: 'fakta3' }, { k: 'for eksempel: se efter, mål, tæl eller spørg', c: 'tjek' }]), [3, 2]));
    h += X.sec('Skriv om et sted, du kender: to fakta og en mening.', () => D.apen(EGNE, D.linje('Fakta 1:', { lw: 90 }) + D.linje('Fakta 2:', { lw: 90 }) + D.linje('Mening:', { lw: 90 })));
    h += X.sec('Byt med en makker. Er I enige om, hvad der er fakta?', () => D.sjekk(['Vi kan tjekke begge fakta.', 'Man kan være uenig i meningen.'], 44));
  }
  X.note('Fakta er ikke det samme som »sandt«: Et tal kan være forkert, men så kan man finde ud af det. En mening bliver ikke rigtig af at blive sagt højt.');
  return h;
}
const PAGES = {
  'G3-676': { fn: vaelgBog, mode: 'vaelg-bog', short: 'vælg en bog', aim: 'Eleven læser bagsiden af fire bøger, kender dem på slagsen og begrunder sit valg.', hint: 'Lad eleverne skiftes til at være den, der søger en bog, og den, der foreslår en.' },
  'G3-269': { fn: bibliotek, mode: 'bibliotek', short: 'find bogen', aim: 'Eleven finder skønlitteratur efter forfatterens efternavn og fagbøger efter nummer.', hint: 'Giv hver gruppe tre sedler med titler, og lad dem finde bøgerne på biblioteket.' },
  'G3-737': { fn: laesHoejt, mode: 'indlevelse', short: 'læs med indlevelse', aim: 'Eleven læser en tekst med replikker flere gange og bruger pauser, tryk og stemme.', hint: 'Optag den første og den tredje læsning, og lad eleven høre forskellen.' },
  'G3-738': { fn: linjer, mode: 'linjer', short: 'på linjen og mellem linjerne', aim: 'Eleven finder svar, der står i teksten, og svar, man må tænke sig til, og viser, hvad der hjalp.', hint: 'Skift ordet »gæt« ud med »tænk dig til«, og bed altid om et sted i teksten.' },
  'G3-739': { fn: foler, mode: 'foelelser', short: 'hvad føler personen?', aim: 'Eleven ser på, hvad en person gør og siger, og finder ud af, hvad personen føler.', hint: 'Lad en elev vise en følelse uden ord, og lad de andre sige, hvad de så.' },
  'G3-740': { fn: tema, mode: 'tema', short: 'historiens tema', aim: 'Eleven finder ud af, hvad en historie vil fortælle os, og bruger ordet tema.', hint: 'Spørg: Hvis historien var et råd, hvad ville rådet så være?' },
  'G3-678': { fn: bogsnak, mode: 'bogsnak', short: 'bogsnak', aim: 'Eleven taler om en tekst med fire spørgsmål og lytter til, hvad de andre har set.', hint: 'Brug en lille ting, der går rundt: Den, der har den, taler.' },
  'G3-741': { fn: kapitel, mode: 'kapitel', short: 'kapitelbog og læselog', aim: 'Eleven skriver titel, forfatter, sider og en sætning om det vigtigste, når et kapitel er læst.', hint: 'Lad loggen bo i bogen som bogmærke, så den altid er der.' },
  'G3-670': { fn: foerJeg, mode: 'foer', short: 'før jeg læser', aim: 'Eleven bruger det, han eller hun ved, stiller spørgsmål og ser efter, hvad teksten lærte ham eller hende.', hint: 'Skriv klassens spørgsmål på et stort ark, og sæt en stjerne, når nogen finder et svar.' },
  'G3-671': { fn: noegle, mode: 'noegleord', short: 'nøgleord', aim: 'Eleven finder de vigtigste ord i hvert afsnit og kan fortælle teksten med dem.', hint: 'Giv hver elev fem små sedler til en tekst. Er der flere ord end sedler, må et ord væk.' },
  'G3-672': { fn: afsnit, mode: 'afsnit', short: 'hvad handler afsnittet om?', aim: 'Eleven siger, hvad et afsnit mest handler om, og finder detaljer, der hører til.', hint: 'Klip en fagtekst i afsnit, og lad en gruppe give hvert stykke en overskrift.' },
  'G3-003': { fn: tankekort, mode: 'tankekort', short: 'tankekort', aim: 'Eleven samler det vigtigste i et tankekort og bruger det, når teksten er lagt væk.', hint: 'Lad eleven fortælle efter kortet dagen efter. Hvad mangler?' },
  'G3-973': { fn: ukendt, mode: 'ukendte-ord', short: 'ukendte ord', aim: 'Eleven finder ud af et ukendt ord ved at læse sætningerne omkring det.', hint: 'Byt ordet ud med elevens forslag, og læs sætningen igen: Passer det?' },
  'G3-501': { fn: aarsag, mode: 'aarsag', short: 'årsag og virkning', aim: 'Eleven finder årsag og virkning i en fagtekst og bruger fordi og derfor.', hint: 'Lav en kæde på tavlen, hvor hver virkning bliver årsag til det næste.' },
  'G3-548': { fn: mening, mode: 'fakta-mening', short: 'fakta eller mening?', aim: 'Eleven skelner mellem fakta, som man kan tjekke, og meninger, som man kan være uenig i.', hint: 'Lad eleverne samle en fakta-sætning og en mening fra morgensamlingen.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
