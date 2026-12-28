/**
 * _da-lit-3-sider-e.js: Danish 3. klasse pages of the units »Eventyr, sagn og myter« and »Fagtekster« (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2 } = D;
const E = require('../../../data/literacy/da-lit-3-eventyr.js'), { FAKTA } = require('../../../data/literacy/da-lit-3-fakta.js'), F2 = require('../../../data/literacy/da-lit-3-fakta2.js');
const EGNE = 'Eleven skriver selv.';
const n = (bank, level, v, k, salt, o = {}) => D.velg(bank, level, v, k, salt, { fritt: true, ...o });
const i5 = (v) => (v - 1) % 5, tx = (list, level, v, s = 0) => list[(i5(v) + (level - 1) * 2 + s) % list.length];
const lige = (rng, bank, key, level, v, ks, salt) => X.unpat(rng, Object.keys(ks).flatMap((x) => n(bank.filter((b) => String(key(b)) === x), level, v, ks[x], salt + x)), (b) => (Object.keys(ks).length === 2 ? String(key(b)) === Object.keys(ks)[0] : String(key(b))));
const stor = (s) => s[0].toUpperCase() + s.slice(1);
/** cells to choose freely from */
const frit = (list, o = {}) => D.K(X.multi(list.map((t) => ({ text: t, right: false })), { fs: o.fs || 16, h: 33, pad: 10, gap: 7, justify: 'flex-start', calc: 'fri', keyText: 'Eleven vælger selv.' }), W, 48, 'padding:7px 12px;');

/* ---------------------------------------------------------------- tales */
function kendetegn({ level, v }, rng) {
  let h = ''; const e = tx(E.EVENTYR, level, v);
  h += X.sec('Læs eventyret.', () => D.avsnitt([e.a], { t: e.t, fs: 17 }));
  if (level === 1) {
    h += X.sec('Hvor ser du kendetegnet i eventyret? Skriv bogstavet.', () => D.koble(rng, e.tegn, { lw: 300 }));
    h += X.sec('Hvem er god, og hvem er ond?', () => D.par([D.apen(e.god, D.linje('God:', { lw: 60, w: H2 })), D.apen(e.ond, D.linje('Ond:', { lw: 60, w: H2 }))]));
    h += X.sec('Tegn det sted i eventyret, hvor der sker noget magisk.', () => X.draw('', 130));
  } else if (level === 2) {
    h += X.sec('Udfyld skemaet.', () => D.tabell(['Kendetegn', 'I dette eventyr'], [['Hvem er god?', e.god], ['Hvem er ond?', e.ond], ['Hvem hjælper?', e.hj], ['Hvad kommer der tre af?', e.tegn[1][1]], ['Hvordan ender det?', e.loen]].map(([a, k]) => [a, { k, c: 'skema' }]), [230, 440], { fs: 17 }));
    h += X.sec('Eventyr har modsætninger, for eksempel fattig og rig. Hvilke modsætninger finder du her?', () => D.apen(`for eksempel: ${[...new Set([e.mod.join(' og '), 'god og ond'])].join(', ')}`, X.lines(2)));
  } else {
    h += X.sec('Hvilke tre kendetegn finder du? Skriv også, hvor du ser dem.', () => D.apen(e.tegn.slice(1).map((x) => `${x[0]}: ${x[1]}`).join('; '), X.lines(3)));
    h += X.sec(`Fortæl eventyret videre. ${stor(e.ond)} kommer tilbage. Brug tallet tre.`, () => D.apen(EGNE, X.lines(5)));
  }
  X.note('Kendetegn: »Der var engang«, tallet tre, gode og onde, noget magisk, en hjælper og en god slutning. Et eventyr har mange af dem, men ikke altid alle.');
  return h;
}
const SLAG = ['eventyr', 'fabel', 'sagn'];
const slagsRegel = () => D.regel('*Eventyr:* Noget magisk sker, og det ender som regel godt.\n*Fabel:* En kort historie, som man kan lære noget af. Dyrene taler eller handler som mennesker.\n*Sagn:* Bliver fortalt, som om det er sket. Tit nævner det et rigtigt sted.', { fs: 16, lh: 23 });
function eventyrFabelSagn({ level, v }, rng) {
  let h = ''; const q = (x, d) => E.SLAGS[x][(i5(v) + d + (level - 1) * 2) % 5];
  if (level === 1) {
    const L = X.unpat(rng, [['e', 0], ['f', 0], ['s', 0], [['e', 'f', 's'][v % 3], 1]].map(([x, d]) => [q(x, d), 'efs'.indexOf(x)]), (x) => x[1]);
    h += X.sec('Læs forklaringerne.', slagsRegel);
    h += X.sec('Er det et eventyr, en fabel eller et sagn?', () => L.map((x, i) => D.K(X.col(X.row(X.num(i) + X.col(D.over(x[0][0], { fs: 17 }) + X.p(x[0][1], W - 60, 16, { lh: 22 }), 0), 8, 'align-items:flex-start') + X.row(X.pick(SLAG, x[1], { fs: 16, h: 31, pad: 11, gap: 8, calc: `slags:${x[0][0]}` }), 8, 'padding-left:24px'), 4), W, 80, 'padding:6px 12px;')).join(''));
  } else if (level === 2) {
    const f = q('f', 0), s = q('s', 0), andre = E.SLAGS.f.filter((x) => x !== f), st = E.SLAGS.s.filter((x) => x !== s);
    h += X.sec('Læs fablen. Hvad kan man lære af den?', () => D.avsnitt([f[1]], { t: f[0], fs: 17 }) + D.spm(rng, [['', f[2], [andre[v % 4][2], andre[(v + 1) % 4][2]]]], { calc: 'laere', id: () => f[0], under: true }));
    h += X.sec('Læs sagnet. Hvilket sted handler det om?', () => D.avsnitt([s[1]], { t: s[0], fs: 17 }) + D.spm(rng, [['', s[2], [st[v % 4][2], st[(v + 2) % 4][2]]]], { calc: 'sted', id: () => s[0] }));
    h += X.sec('Hvad er forskellen på en fabel og et sagn?', () => D.apen('for eksempel: En fabel skal lære os noget. Et sagn fortæller om noget, man siger er sket.', X.lines(3)));
  } else {
    const s = q('s', 0);
    h += X.sec('Læs sagnet.', () => D.avsnitt([s[1]], { t: s[0], fs: 18 }));
    h += X.sec('Hvad kan være rigtigt i sagnet, og hvad er fundet på?', () => D.par([D.plan('Det kan være rigtigt', 2, H2, { k: s[2] === 'en gård' ? 'for eksempel: at en bonde flyttede' : `for eksempel: stedet ${s[2]}` }), D.plan('Det er fundet på', 2, H2, { k: 'for eksempel: ' + { 'Holger Danske': 'at en mand kan sove i flere hundrede år', 'Nissen flytter med': 'at der sad en nisse på læsset', Damestenen: 'at en kone kunne kaste stenen', Klintekongen: 'at en konge kører hen over havet', Dannebrog: 'at flaget faldt ned fra himlen' }[s[0]] })]));
    h += X.sec('Skriv dit eget sagn om et sted, du kender. Fortæl, hvordan stedet fik sit navn, eller hvorfor det ser sådan ud.', () => D.apen(EGNE, X.lines(6)));
  }
  X.note('Sagnene er gamle fortællinger, ikke historie. De er genfortalt kort. Lad eleverne begrunde med ord fra teksten.');
  return h;
}
const landFelt = (l) => D.boks(l.kilde + '.', { fs: 15 });
function lande({ level, v }, rng) {
  let h = ''; const l = tx(E.LANDE, level, v), andre = E.LANDE.filter((x) => x !== l);
  h += X.sec('Læs eventyret.', () => D.avsnitt([l.a], { t: l.t, fs: 17 }) + landFelt(l));
  if (level === 1) {
    h += X.sec('Svar på spørgsmålene.', () => D.spm(rng, l.spm.concat([['Hvilket land kommer eventyret fra?', l.land, [andre[v % 4].land, andre[(v + 1) % 4].land]]]), { calc: 'land' }));
    h += X.sec('Tegn det vigtigste, der sker.', () => X.draw('', 150));
    h += X.sec('Hvad kan du bedst lide i eventyret?', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    const m = tx(E.LANDE, level, v, 1);
    h += X.sec('Læs også dette eventyr.', () => D.avsnitt([m.a], { t: m.t, fs: 16 }) + landFelt(m));
    h += X.sec('Sammenlign de to eventyr. Skriv stikord.', () => D.tabell(['', l.t, m.t], [['Hvem?', { k: l.hvem }, { k: m.hvem }], ['Problem', { k: l.prob }, { k: m.prob }], ['Slutning', { k: l.loes }, { k: m.loes }]], [90, 285, 285], { fs: 16, h: 45 }));
  } else {
    h += X.sec('Hvad handler eventyret mest om?', () => D.spm(rng, [['', l.tema, [andre[(v + 1) % 4].tema, andre[(v + 2) % 4].tema]]], { calc: 'tema', id: () => l.t, under: true }));
    h += X.sec('Hvilket eventyr, du kender, ligner det lidt? Hvad er ens?', () => D.apen('for eksempel: Der er tre, der prøver, og den sidste klarer det.', X.lines(2)));
    h += X.sec('Skriv eventyret om, så det foregår, hvor du bor. Hvem er med, og hvor sker det?', () => D.apen(EGNE, X.lines(4)));
  }
  X.note(`Eventyrene er genfortalt kort efter ældre kilder. Find landet på et kort: ${l.land}. Spørg, om nogen kender eventyret i en anden udgave.`);
  return h;
}
function guder({ level, v }, rng) {
  let h = ''; const m = tx(E.MYTER, level, v), g = X.rot(E.GUDER, i5(v) + level - 1).slice(0, 3);
  h += X.sec('Læs myten.', () => D.avsnitt(m.a, { t: m.t, fs: level === 1 ? 17 : 16 }));
  if (level === 1) {
    h += X.sec('Svar på spørgsmålene.', () => D.spm(rng, m.spm.slice(0, 3), { calc: 'myte' }));
    h += X.sec(m.hv[0], () => D.apen(m.hv[1], X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Hvem er det? Skriv navnet på guden.', () => D.ordrad(g.map((x) => x[0]).sort((a, b) => a.localeCompare(b, 'da'))) + D.skrivrad(D.bland(rng, g).map((x) => [stor(x[1]), x[0]]), { calc: 'gud', qs: 17 }));
    h += X.sec('Fortæl myten med dine egne ord. Skriv én sætning til hver del.', () => ['Først', 'Så', 'Til sidst'].map((s) => D.apen('Eleven genfortæller.', D.linje(s, { lw: 80 }))).join(''));
  } else {
    h += X.sec(m.hv[0], () => D.apen(m.hv[1], X.lines(1)));
    h += X.sec('Hvad viser myten? Er du enig? Skriv hvorfor.', () => D.boks(m.godt, { fs: 18 }) + D.apen('Eleven begrunder med noget fra myten.', X.lines(2)));
    h += X.sec('Hvilken gud vil du helst møde? Hvad vil du spørge om?', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('Myterne er genfortalt kort. I vikingetiden troede folk i Norden på mange guder. I bøger kan navnene være stavet lidt forskelligt, for eksempel Tor og Thor.');
  return h;
}
const FSET = [['Han blev født i Odense.', 0], ['Han var lærer.', 1], ['Han tegnede selv billederne i sine bøger.', 1], ['Hans far var skomager.', 0], ['Han klippede figurer i papir.', 0], ['Han skrev om et næsehorn.', 1], ['Han skrev om en grim ælling.', 0], ['Han døde i 1875.', 0], ['Han blev født i 1940.', 1], ['Han skrev »Lille Virgil«.', 1], ['Han kom fra Aarhus.', 1], ['Han skrev »Fyrtøjet«.', 0], ['Han skrev »Orla Frøsnapper«.', 1], ['Han døde i 1979.', 1], ['Han skrev eventyr.', 0], ['Han blev født i 1805.', 0], ['Han skrev »Klods-Hans«.', 0]];
function forfatter({ level, v }, rng) {
  let h = ''; const A = E.FORFATTER[(i5(v) + level - 1) % 5];
  if (level === 1) {
    h += X.sec('Læs om forfatteren.', () => D.avsnitt(A.a, { t: A.navn, fs: 17 }));
    h += X.sec('Svar på spørgsmålene.', () => D.spm(rng, A.spm, { calc: 'forf' }));
    h += X.sec(['Hvilket af eventyrene har du lyst til at læse? Hvorfor?', 'Hvad er det mest spændende, du læste?', 'Hvad vil du gerne vide mere om?', 'Hvad overraskede dig? Skriv det.', 'Hvilket af hans eventyr kender du?'][i5(v)], () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Læs om forfatteren.', () => D.avsnitt(A.a, { t: A.navn, fs: 17 }));
    h += X.sec('Udfyld faktakortet.', () => D.tabell(null, X.rot(A.fakta, 0).map(([a, k]) => [a, { k, c: 'fakta' }]).concat([[`To af hans ${A.kort === 'Andersen' ? 'eventyr' : 'bøger'}`, { k: `for eksempel: ${A.boger.slice(0, 2).join(' og ')}` }]]), [200, 465], { fs: 17, h: 45 }));
    h += X.sec(['Hvad skal klassen huske om ham? Skriv én sætning.', 'Skriv en overskrift til en plakat om ham.', 'Hvad vil du spørge ham om?', 'Hvad ved du nu, som du ikke vidste før?', 'Fortæl om ham i to sætninger.'][i5(v)], () => D.apen(EGNE, X.lines(1)));
  } else {
    const kort = (f, ex) => D.C(X.col(D.over(f.navn, { fs: 18 }) + f.fakta.concat([ex]).map(([a, b]) => X.p(`${a}: ${b}`, H2 - 32, 16, { lh: 21 })).join('') + X.p(`${f.kort === 'Andersen' ? 'Eventyr' : 'Bøger'}: ${f.boger.slice(0, 3).join(', ')}`, H2 - 32, 16, { lh: 21 }), 1), H2, 100, 'padding:8px 16px;');
    h += X.sec('Læs de to faktakort.', () => D.par([kort(E.FORFATTER[0], ['Kunne også', 'klippe figurer i papir']), kort(E.FORFATTER[1], ['Kunne også', 'tegne sine egne billeder'])]));
    h += X.sec('Hvem passer sætningen til?', () => D.gruppe(rng, lige(rng, FSET, (x) => x[1], 1, v, { 0: v % 2 ? 3 : 2, 1: v % 2 ? 2 : 3 }, 'fs'), ['Andersen', 'Kirkegaard'], { calc: 'forf', fast: true }));
    h += X.sec('Vælg en forfatter, du selv har læst. Lav et faktakort.', () => D.par([D.plan('Navn og bøger', 2, H2, { k: EGNE }), D.plan('Det handler bøgerne om', 2, H2, { k: EGNE })]));
  }
  X.note('Lav en udstilling: Læg bøger af de to forfattere frem, og læs første side højt af et par stykker. Kender eleverne bøgerne?');
  return h;
}
function egetEventyr({ level, v }, rng) {
  let h = ''; const k = i5(v), G = E.EGET, r = (l, q) => X.rot(l, k * q + level).slice(0, 4);
  if (level === 1) {
    h += X.sec('Hvem handler dit eventyr om? Sæt ring om en, eller find selv på.', () => frit(r(G.hvem, 2)));
    h += X.sec('Hvem er ond?', () => frit(r(G.ond, 1)));
    h += X.sec('Hvilken magisk ting er med?', () => frit(r(G.ting, 1).slice(0, 3)));
    h += X.sec('Hvad er de tre prøver?', () => D.apen(EGNE, ['Først', 'Så', 'Til sidst'].map((s) => D.linje(s, { lw: 80 })).join('')));
    h += X.sec('Skriv begyndelsen på dit eventyr.', () => D.apen(EGNE, D.start('Der var engang', v % 5 === 0 ? 2 : 3)));
  } else if (level === 2) {
    h += X.sec('Vend et kendt eventyr om.', () => D.boks('', { ph: `<b style="color:${T.teal}">${D.esc(G.kendt[k])}</b><br>${D.esc(G.vend[k])}`, fs: 18, lh: 26 }));
    h += X.sec('Lav en plan. Skriv stikord.', () => X.grid(['Hvem er med?', 'Hvad er omvendt?', 'Hvad går galt?', 'Hvordan ender det?'].map((s) => D.plan(s, 1, H2, { k: 'Eleven skriver stikord.' })), 2, 8));
    h += X.sec('Skriv dit eventyr.', () => D.apen(EGNE, D.start('Der var engang', 6)));
  } else {
    h += X.sec('Skriv et eventyr om de to. Find selv på resten.', () => frit([X.rot(G.hvem, k * 2 + 3)[0], X.rot(G.ond, k + 4)[0]]));
    h += X.sec('Husk det her, når du skriver.', () => D.kryss(['Tallet tre er med.', 'Der er noget magisk.', 'Nogen hjælper.', 'Det ender godt.']));
    h += X.sec('Skriv dit eventyr. Skriv videre på et andet papir, hvis du mangler plads.', () => D.apen(EGNE, X.lines(9)));
  }
  X.note('Lad eleverne fortælle eventyret for en makker, før de skriver. Så er det lettere at begynde.');
  return h;
}

/* ---------------------------------------------------------------- fact texts */
const BI = ['baever', 'sael', 'pindsvin', 'graevling', 'orn'], STED = ['teksten', 'faktaboksen', 'billedteksten'];
const faktaKort = (f, b) => { const w = 200; return D.C(X.col(D.pc(f.p, 104) + X.p(b.cap, w - 26, 15, { lh: 19, style: 'text-align:center' }) + X.col(D.over('Fakta', { fs: 17 }) + b.rk.map(([a, c]) => X.p(`${a}: ${c}`, w - 26, 15, { lh: 20 })).join(''), 1), 8, 'align-items:center'), w, 200, 'padding:9px 12px;justify-content:center;'); };
const faktaSide = (f, b, fs) => X.row(D.avsnitt(f.a, { t: f.t, fs, w: W - 210 }) + faktaKort(f, b), 10, 'align-items:stretch');
function fagtekst({ level, v }, rng) {
  let h = ''; const id = BI[(i5(v) + (level - 1) * 2) % 5], f = FAKTA.find((x) => x.id === id), b = F2.BOKS[id];
  h += X.sec('Læs hele siden: teksten, faktaboksen og billedteksten.', () => faktaSide(f, b, 16));
  if (level === 1) {
    h += X.sec('Hvor står svaret?', () => D.gruppe(rng, X.unpat(rng, X.rot(b.q, v).slice(0, 4), (x) => x[1]), STED, { calc: 'hvor', fast: true, fs: 15, qs: 16 }));
  } else if (level === 2) {
    h += X.sec('Find svaret på siden. Skriv det.', () => D.skrivrad(X.rot(b.q, v).slice(0, 4).map((x) => [x[0], x[2]]), { calc: 'faktasvar', lw: 290, qs: 16 }));
  } else {
    h += X.sec('Hvorfor har siden både en tekst og en faktaboks?', () => D.apen('for eksempel: I boksen finder man hurtigt tal. I teksten får man forklaringer.', X.lines(1)));
    h += X.sec('Skriv to nye rækker til faktaboksen. Brug teksten.', () => D.apen(`for eksempel: ${f.a[0].stik[0]}`, X.lines(2)));
    h += X.sec('Skriv et spørgsmål, som siden ikke svarer på.', () => D.apen(f.videre, X.lines(1)));
  }
  X.note('En fagtekst læser man ikke altid fra øverst til nederst. Lad eleverne se på overskrifter, billede og faktaboks først.');
  return h;
}
const kapListe = (b, w = H2) => D.C(X.col(D.over('Indhold', { fs: 18 }) + b.kap.map(([a, s]) => X.row(X.t(a, 16) + `<span style="flex:1;border-bottom:2px dotted ${T.grid};margin:0 4px 5px"></span>` + X.t(String(s), 16), 2, `width:${w - 34}px;line-height:24px`)).join(''), 2), w, 100, 'padding:8px 16px;');
const regListe = (b, w = H2) => D.C(X.col(D.over('Stikordsregister', { fs: 18 }) + b.reg.map(([a, s]) => X.t(`${a} ${s.join(', ')}`, 16, { style: 'line-height:24px' })).join(''), 2), w, 100, 'padding:8px 16px;');
const kapAf = (b, s) => { let k = 0; b.kap.forEach((x, i) => { if (x[1] <= s) k = i; }); return k; };
function indhold({ level, v }, rng) {
  let h = ''; const b = tx(F2.FAGBOG, level, v), titel = `${b.t} af ${b.f}`;
  if (level === 1) {
    h += X.sec(`Se på indholdet i bogen »${b.t}«.`, () => kapListe(b, W));
    h += X.sec('Hvilken side vil du slå op på? Skriv sidetallet.', () => D.bland(rng, b.find).map(([s, k], i) => D.K(X.row(X.num(i) + X.p(s, W - 130, 17, { lh: 22 }) + X.ans(b.kap[k][1], { w: 56, h: 38, calc: `kapside:${s}` }), 10, 'width:100%;justify-content:space-between'), W, 50, 'padding:4px 12px;')).join(''));
    h += X.sec('Hvilket kapitel vil du læse først? Hvorfor?', () => D.apen(EGNE, X.lines(3)));
  } else if (level === 2) {
    const P0 = X.rot(b.reg, v).slice(0, 3);
    h += X.sec(`Se i stikordsregisteret fra bogen »${b.t}«. Ordene står i alfabetisk orden.`, () => regListe(b, W));
    h += X.sec('På hvilke sider står der noget om det her?', () => D.skrivrad(P0.map(([a, s]) => [a, s.join(' og ')]), { calc: 'regside', lw: 200, h: 48 }));
    h += X.sec('Sæt de tre ord ind i registeret. Hvilket ord skal de stå lige efter?', () => D.skrivrad(NYORD[b.t].map((w) => [w, b.reg.map((x) => x[0]).filter((x) => x.localeCompare(w, 'da') < 0).pop()]), { calc: 'efter', lw: 200, h: 48 }));
  } else {
    h += X.sec(`Brug både indholdet og registeret fra »${b.t}«.`, () => D.par([kapListe(b), regListe(b)]));
    const L = X.rot(b.reg.filter((x) => x[1].length === 1), v).slice(0, 3);
    h += X.sec('I hvilket kapitel står ordet? Slå først siden op i registeret.', () => D.skrivrad(L.map(([a, s]) => [a, b.kap[kapAf(b, s[0])][0]]), { calc: 'kapitel', lw: 360, h: 48 }));
    h += X.sec('Hvornår bruger du indholdet, og hvornår bruger du registeret?', () => D.apen('for eksempel: Indholdet, når jeg vil læse om et helt emne. Registeret, når jeg leder efter ét ord.', X.lines(2)));
    h += X.sec('Lav et stikordsregister til en side i en af dine egne bøger. Skriv fem ord i alfabetisk orden.', () => D.apen(EGNE, X.lines(1)));
  }
  X.note(`Bogen er fundet på: ${titel}. Prøv det samme i en rigtig fagbog fra biblioteket. Indholdet står forrest, og registeret står bagest.`);
  return h;
}
const NYORD = { 'Alt om ugler': ['hule', 'øjne', 'rede'], Vulkaner: ['bjerg', 'krater', 'røg'], Brandvæsenet: ['ild', 'maske', 'stige'], 'Hestens bog': ['føl', 'hale', 'trav'], 'Havets kæmper': ['fisk', 'net', 'svømme'] };
function sog({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Læs rådene.', () => D.regel('Brug kun de vigtigste ord.\nVælg to eller tre ord: *hvad* det handler om, og *det, du vil vide* om det.\nEt enkelt ord giver alt for mange svar.', { fs: 16, lh: 23 }));
    h += X.sec('Hvilke søgeord giver de bedste svar?', () => D.spm(rng, n(F2.SOG, 1, v, 5, 'so').map((x) => [x[0], x[1], x[2]]), { calc: 'sog' }));
  } else if (level === 2) {
    const L = n(F2.SOG.filter((x) => !n(F2.SOG, 1, v, 5, 'so').includes(x)), 2, v, 4, 'so'), t = tx(F2.TRAEF, 1, v);
    h += X.sec('Skriv to eller tre gode søgeord.', () => D.skrivrad(L.map((x) => [x[0], x[1]]), { calc: 'sogskriv', lw: 290, qs: 17 }));
    h += X.sec(`Du vil vide: ${t.q} Du søger på »${t.s}«. Hvilket svar åbner du først?`, () => D.spm(rng, [['', ...delt(t)]], { calc: 'traef', id: () => t.q, under: true }));
    h += X.sec('Hvorfor valgte du det?', () => D.apen('for eksempel: Der er viden, og det er ikke en butik.', X.lines(1)));
  } else {
    const L = n(F2.SOG, 3, v, 2, 'so'), t = tx(F2.TRAEF, 1, v, 2);
    h += X.sec('Søgeordene giver for mange svar. Skriv bedre søgeord.', () => D.tabell(['Du vil vide', 'Du skrev', 'Bedre'], L.map((x) => [x[0], x[2][0], { k: x[1] }]), [270, 120, 270], { fs: 16 }));
    h += X.sec(`Du vil vide: ${t.q} Se på de tre svar.`, () => t.r.map((r, i) => D.C(X.row(D.nrBox('ABC'[i]) + X.col(D.over(r[0], { fs: 17 }) + X.p(`${r[1]}: ${r[2]}`, W - 80, 16, { lh: 21 }), 0), 10, 'align-items:flex-start'), W, 54, 'padding:5px 14px;')).join(''));
    h += X.sec('Hvilket svar er bedst? Hvad er der galt med de to andre?', () => D.apen(`${'ABC'[t.r.findIndex((r) => r[3])]} er bedst. ${t.r.map((r, i) => (r[3] ? '' : `${'ABC'[i]}: ${/utik|center|bureau|udsalg|marked|Tilbud|Køb|klubben/i.test(r.join(' ')) ? 'vil sælge noget' : 'handler om noget andet'}`)).filter(Boolean).join('; ')}`, X.lines(3)));
    h += X.sec('Hvad vil du selv gerne vide noget om? Skriv et spørgsmål og dine søgeord.', () => D.apen(EGNE, D.linje('Spørgsmål', { lw: 100 }) + D.linje('Søgeord', { lw: 100 })));
  }
  X.note('Der er flere gode søgeord end dem i facit. De skal være få og præcise. Søg sammen på et par af dem, og se, hvad der kommer frem.');
  return h;
}
const delt = (t) => { const s = (r) => `${r[0]} (${r[1]})`; return [s(t.r.find((r) => r[3])), t.r.filter((r) => !r[3]).map(s)]; };
const FORM = ['informere', 'underholde', 'overtale'];
const formRegel = () => D.regel('*Informere:* Læseren får noget at vide.   *Underholde:* Læseren skal grine eller hygge sig.   *Overtale:* Læseren skal gøre eller mene noget.', { fs: 16, lh: 23 });
function formaal({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvorfor er teksten skrevet? Sæt ring om svaret.', () => formRegel() + D.gruppe(rng, lige(rng, F2.FORMAAL, (x) => x[1], 1, v, { 0: 2, 1: v % 2 ? 1 : 2, 2: v % 2 ? 2 : 1 }, 'fo'), FORM, { calc: 'formaal', fast: true, fs: 15, qs: 16 }));
    h += X.sec('Skriv en kort tekst, der skal få klassen til at læse din yndlingsbog.', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const a = tx(F2.AFSENDER, 2, v), b = tx(F2.AFSENDER, 2, v, 1), nr = (x) => D.avsnitt([x.a], { t: x.t, fs: 16 });
    h += X.sec('Læs de to tekster.', () => nr(a) + nr(b));
    h += X.sec('Udfyld skemaet.', () => D.tabell(['', a.t, b.t], [['Afsender: Hvem skriver?', { k: a.af }, { k: b.af }], ['Modtager: Hvem skal læse?', { k: a.mo }, { k: b.mo }], ['Formål: informere, underholde eller overtale?', { k: FORM[a.f] }, { k: FORM[b.f] }]], [185, 240, 240], { fs: 15, h: 46 }));
    h += X.sec('Hvilke ord viser formålet i den første tekst?', () => D.apen(`for eksempel: »${a.o}«`, X.lines(1)));
  } else {
    const a = tx(F2.AFSENDER, 3, v), e = F2.EMNER[i5(v)];
    h += X.sec('Læs teksten.', () => D.avsnitt([a.a], { t: a.t, fs: 17 }));
    h += X.sec('Hvad vil afsenderen? Hvordan kan du se det?', () => D.apen(`${stor(FORM[a.f])}. ${a.hv} For eksempel: »${a.o}«`, X.lines(2)));
    h += X.sec(`Skriv tre små tekster om ${e[0]}. Den første skal informere.`, () => ['Informere', 'Underholde', 'Overtale'].map((s, i) => D.apen(i ? EGNE : `for eksempel: ${e[1]}`, D.linje(s, { lw: 110 }) + X.lines(1))).join(''));
  }
  X.note('Afsenderen er den, der skriver. Modtageren er den, teksten er til. En tekst kan have mere end ét formål. Tal om, hvilket der er det vigtigste.');
  return h;
}
function stikord({ level, v }, rng) {
  let h = ''; const f = D.tekstNr(FAKTA, level, v, [3, 8, 6]);
  if (level === 1) {
    const { IKKE } = require('../../../data/literacy/da-lit-3-laese.js'), q = f.a.map((a, i) => ['', a.stik.join(' – '), [a.t.match(/^[^.!?]*[.!?]/)[0], IKKE[f.id][i].slice(0, 3).join(' – ')]]), pos = X.positions(rng, 3, 3);
    h += X.sec('Læs teksten.', () => D.avsnitt(f.a, { t: f.t, fs: 16, num: true }));
    h += X.sec('Hvad er gode stikord til afsnittet?', () => q.map((x, i) => D.K(X.row(D.nrBox(i + 1) + D.wpick(rng, x[1], x[2], pos[i], { fs: 15, h: 30, pad: 10, gap: 4, vertical: true, cls: 'no-pos', calc: `stik:${f.id}${i}` }), 10, 'align-items:flex-start'), W, 60, 'padding:5px 12px;')).join(''));
  } else if (level === 2) {
    h += X.sec('Læs teksten.', () => D.avsnitt(f.a, { t: f.t, fs: 17, num: true }));
    h += X.sec('Skriv to stikord til hvert afsnit. Skriv ikke hele sætninger.', () => f.a.map((a, i) => X.row(D.nrBox(i + 1) + D.apen(`for eksempel: ${a.stik.join(' – ')}`, X.lines(1, { w: W - 40 })), 10)).join(''));
    h += X.sec('Dæk teksten til. Fortæl om dyret ud fra dine stikord. Hvad glemte du?', () => D.apen(EGNE, X.lines(2)));
  } else {
    h += X.sec(`Stikordene er taget fra en tekst om ${f.navn}.`, () => D.par(f.a.map((a) => D.C(X.col(D.over(a.o, { fs: 16 }) + a.stik.map((s) => X.p(s, D.third - 24, 16, { lh: 21 })).join(''), 3), D.third, 80, 'padding:6px 12px;align-items:flex-start;')), 8));
    h += X.sec('Skriv teksten ud fra stikordene. Brug hele sætninger.', () => D.apen(`for eksempel: ${f.a[0].t.split('. ')[0]}.`, X.lines(7)));
    h += X.sec('Hvorfor er det en god idé at skrive stikord?', () => D.apen('for eksempel: Man husker det vigtigste, og man skriver ikke af.', X.lines(2)));
  }
  X.note('Stikord er enkelte ord eller helt korte udtryk. Der er flere gode muligheder. Prøven er: Kan du fortælle teksten ud fra dem?');
  return h;
}
/** a bar chart; tomt = without bars, to be drawn by the child */
function soejler(d, o = {}) {
  const w = W, h = o.h || 210, L = 52, B = 30, Tp = 12, iw = w - L - 14, ih = h - B - Tp, top = d.akse[1], k = d.r.length, sw = iw / k, y = (q) => Tp + ih - (q / top) * ih; let g = '';
  for (let q = 0; q <= top; q += d.akse[0]) g += `<line x1="${L}" y1="${y(q)}" x2="${w - 8}" y2="${y(q)}" stroke="${T.grid}" stroke-width="${q ? 1.4 : 2.6}"/><text x="${L - 8}" y="${y(q) + 5}" text-anchor="end" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="${T.ink}">${q}</text>`;
  d.r.forEach(([m, q], i) => { const x = L + sw * i + sw * 0.22, bw = sw * 0.56; g += (o.tomt ? '' : `<rect x="${x}" y="${y(q)}" width="${bw}" height="${y(0) - y(q)}" fill="#7FB8B2" stroke="${T.ink}" stroke-width="2"/>${o.tal === false ? '' : `<text x="${x + bw / 2}" y="${y(q) + (y(0) - y(q) > 26 ? 19 : -5)}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="${T.ink}">${q}</text>`}`) + `<text x="${x + bw / 2}" y="${h - 9}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="${T.ink}">${m}</text>`; });
  return D.svgBox(`<svg data-lcs-prim="sk-art" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${g}</svg>`, w, h, ` data-no-diag="${D.esc(d.r.map((x) => x.join(':')).join('|'))}"`);
}
const kilde = (d) => X.small(`Tal fra DMI: ${d.kort.toLowerCase()} i en almindelig måned, gennemsnit for årene 1991–2020. Tallene er rundet af til hele ${d.enhed}.`, W);
function diagram({ level, v }, rng) {
  let h = ''; const d = tx(F2.DIAG, level, v), R = d.r, max = R.reduce((a, b) => (b[1] > a[1] ? b : a)), min = R.reduce((a, b) => (b[1] < a[1] ? b : a)), mellem = R.filter((x) => x !== max && x !== min), a = mellem[v % mellem.length], andre = (m) => R.filter((x) => x[0] !== m).map((x) => x[0]);
  const har = d.kort === 'Temperatur' ? 'er' : 'har'; /* the months of the table, not of the whole year */
  if (level === 1) {
    h += X.sec('Læs tabellen.', () => D.C(X.col(D.over(d.t, { fs: 19 }) + X.row(X.t('Måned', 17, { style: `width:200px;color:${T.teal}` }) + X.t(stor(d.enhed), 17, { style: `color:${T.teal}` })) + R.map((x) => X.row(X.t(x[0], 18, { style: 'width:200px' }) + X.t(String(x[1]), 18), 10, `border-top:1.5px solid ${T.grid};width:${W - 40}px;padding:3px 0`)).join(''), 3), W, 100, 'padding:9px 20px;') + kilde(d));
    h += X.sec('Svar på spørgsmålene.', () => D.spm(rng, [[`Hvilken måned i tabellen ${har} ${d.mest}?`, max[0], n(andre(max[0]), 1, v, 2, 'a')], [`Hvilken måned i tabellen ${har} ${d.mindst}?`, min[0], n(andre(min[0]), 1, v, 2, 'b')], [`Hvor mange ${d.enhed} står der ved ${a[0]}?`, String(a[1]), n(R.filter((x) => x !== a), 1, v, 2, 'c').map((x) => String(x[1]))]], { calc: 'diag' }));
    h += X.sec('Skriv en sætning om, hvad tabellen viser.', () => D.apen(`for eksempel: Af disse måneder ${har} ${max[0]} ${d.mest}.`, X.lines(2)));
  } else if (level === 2) {
    const b = mellem[(v + 1) % mellem.length], [hi, lo] = a[1] > b[1] ? [a, b] : [b, a];
    h += X.sec('Læs diagrammet.', () => D.C(X.col(D.over(d.t, { fs: 19 }) + X.small(stor(d.enhed)), 2), W, 40, 'padding:5px 16px;') + soejler(d) + kilde(d));
    h += X.sec('Skriv svaret.', () => D.skrivrad([[`Hvilken måned i diagrammet ${har} ${d.mest}?`, max[0]], [`Hvor mange ${d.enhed} viser søjlen ved ${lo[0]}?`, String(lo[1])], [`Hvor mange ${d.end} ${max[0]} end i ${min[0]}?`, String(max[1] - min[1])], [`Hvor mange ${d.end} ${hi[0]} end i ${lo[0]}?`, String(hi[1] - lo[1])]], { calc: 'diag', qs: 17 }));
    h += X.sec('Hvad er nemmest at læse: en tabel eller et diagram? Hvorfor?', () => D.apen('for eksempel: Et diagram, fordi man hurtigt ser, hvad der er størst.', X.lines(1)));
  } else {
    h += X.sec('Læs tabellen. Tegn søjlerne i diagrammet.', () => D.C(X.col(D.over(d.t, { fs: 18 }) + X.row(R.map((x) => X.t(`${x[0]} ${x[1]}`, 17)).join(''), 22), 3), W, 50, 'padding:6px 16px;') + X.small(stor(d.enhed)) + D.apen(R.map((x) => `${x[0]} ${x[1]}`).join(', '), soejler(d, { tomt: true, h: 240 })) + kilde(d));
    h += X.sec('Skriv to sætninger om det, diagrammet viser.', () => D.apen(`for eksempel: Af disse måneder ${har} ${max[0]} ${d.mest} og ${min[0]} ${d.mindst}.`, X.lines(2)));
    h += X.sec('Skriv et spørgsmål, som en makker kan svare på ved at se på diagrammet.', () => D.apen(EGNE, X.lines(1)));
  }
  X.note(level === 3 ? 'Søjlerne skal passe cirka: Se, om de ender på det rigtige sted mellem to linjer.' : 'Peg først på overskriften, enheden og kilden. Spørg: Hvad kan vi ikke få at vide her?');
  return h;
}
const AA = ['åbent', 'lukket'];
function interview({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const L = n(F2.AABENT, 1, v, 5, 'aa'), u = X.unpat(rng, L.map((x, i) => [x[(i + v) % 2 ? 1 : 0], (i + v) % 2 ? 0 : 1]), (x) => x[1]);
    h += X.sec('Er spørgsmålet åbent eller lukket?', () => D.regel('*Lukket:* Man kan svare med ja eller nej.   *Åbent:* Man må fortælle noget. Det begynder tit med hvad, hvordan eller hvorfor.', { fs: 16, lh: 23 }) + D.gruppe(rng, u, AA, { calc: 'aaben', fast: true }));
    h += X.sec('Du skal interviewe en voksen på skolen. Hvem vælger du? Skriv tre åbne spørgsmål.', () => D.apen('for eksempel: Hvad er det sjoveste, du har oplevet her?', D.linje('Jeg vælger', { lw: 100 }) + ['Hvad', 'Hvordan', 'Hvorfor'].map((s) => D.start(s)).join('')));
  } else if (level === 2) {
    const L = n(F2.AABENT, 2, v, 4, 'aa'), f = F2.FOLGE[i5(v)];
    h += X.sec('Gør spørgsmålet åbent. Skriv et nyt.', () => D.svar(L.map((x) => [x[0], `for eksempel: ${x[1]}`]), 1, { calc: 'aabent' }));
    h += X.sec(`${stor(f[0])} siger: »${f[1]}« Hvad spørger du om nu?`, () => D.spm(rng, [['', f[2], f[3]]], { calc: 'folge', id: () => f[1], under: true }));
    h += X.sec('Hvorfor er det et godt spørgsmål?', () => D.apen('for eksempel: Det går videre med det, der lige blev fortalt.', X.lines(2)));
  } else {
    h += X.sec('Hvem vil du interviewe? Sæt ring om en, eller find selv på.', () => frit(n(F2.PERSONER, 3, v, 4, 'pe')));
    h += X.sec('Skriv fem åbne spørgsmål i en god rækkefølge.', () => D.apen(EGNE, [1, 2, 3, 4, 5].map((i) => D.linje(`${i}.`, { lw: 26 })).join('')));
    h += X.sec('Hold interviewet. Skriv stikord til de to bedste svar.', () => D.par([D.plan('Svar 1', 2, H2, { k: 'Eleven skriver stikord.' }), D.plan('Svar 2', 2, H2, { k: 'Eleven skriver stikord.' })]));
    h += X.sec('Hvad fik du at vide, som du ikke vidste?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Lad eleverne spørge om lov, sige, hvad interviewet skal bruges til, og sige tak bagefter.');
  return h;
}
function skrivFag({ level, v }, rng) {
  let h = ''; const f = D.tekstNr(FAKTA, level, v, [6, 1, 0]);
  if (level === 1) {
    h += X.sec('Læs teksten. Den mangler overskrifter.', () => D.avsnitt(f.a.map((a) => a.t), { t: f.t, fs: 17, num: true }));
    h += X.sec('Hvilken overskrift passer til afsnittet? Skriv bogstavet.', () => D.koble(rng, f.a.map((a, i) => [`Afsnit ${i + 1}`, a.o]), { lw: 200 }));
    h += X.sec('Skriv en slutning på teksten. Fortæl det vigtigste én gang til.', () => D.apen(`for eksempel: Nu ved du, ${f.mal}.`, X.lines(3)));
  } else if (level === 2) {
    h += X.sec(`Læs stikordene om ${f.navn}.`, () => D.par(f.a.map((a, i) => D.C(X.col(D.over(`${i + 1}. ${a.o}`, { fs: 15 }) + a.stik.map((s) => X.p(s, D.third - 24, 15, { lh: 20 })).join(''), 3), D.third, 80, 'padding:6px 12px;align-items:flex-start;')), 8));
    h += X.sec('Skriv en indledning. Få læseren til at blive nysgerrig.', () => D.apen('for eksempel: Har du nogensinde set et dyr, der …?', X.lines(2)));
    h += X.sec('Vælg to af de tre emner. Skriv et afsnit om hvert med dine egne ord.', () => D.apen(EGNE, D.linje('Overskrift', { lw: 90 }) + X.lines(2) + D.linje('Overskrift', { lw: 90 }) + X.lines(2)));
  } else {
    h += X.sec('Vælg et dyr, der lever i Danmark. Find viden, og skriv stikord.', () => D.linje('Mit dyr', { lw: 80 }) + X.grid(['Sådan ser det ud', 'Her bor det', 'Det spiser det', 'Det vidste jeg ikke'].map((s) => D.plan(s, 1, H2, { k: 'Eleven skriver stikord.' })), 2, 6));
    h += X.sec('Skriv din fagtekst. Husk overskrift, indledning og slutning.', () => D.boks(['Skriv ikke af. Luk bogen, når du skriver.', 'Skriv, hvor du har fundet din viden.', 'Begynd med noget, der overrasker.', 'Forklar de svære ord.', 'Tegn eller find et billede til teksten.'][i5(v)], { fs: 16 }) + D.apen(EGNE, X.lines(7)));
  }
  X.note('Med egne ord betyder: Læs, luk bogen, og skriv så. Lad eleverne bruge deres stikord, ikke teksten.');
  return h;
}

const PAGES = {};
PAGES['G3-751'] = { fn: kendetegn, mode: 'kendetegn', short: 'Eventyrets kendetegn', aim: 'Eleven finder folkeeventyrets kendetegn i en tekst og bruger dem selv.', hint: 'Se efter tallet tre og efter noget magisk.' };
PAGES['G3-979'] = { fn: eventyrFabelSagn, mode: 'eventyrfabelsagn', short: 'Eventyr, fabel eller sagn', aim: 'Eleven skelner mellem eventyr, fabel og sagn og begrunder med teksten.', hint: 'Taler dyrene? Nævner teksten et rigtigt sted?' };
PAGES['G3-752'] = { fn: lande, mode: 'lande', short: 'Eventyr fra andre lande', aim: 'Eleven læser eventyr fra forskellige lande og sammenligner dem.', hint: 'Hvem er med, og hvad er problemet?' };
PAGES['G3-754'] = { fn: guder, mode: 'guder', short: 'Nordiske guder', aim: 'Eleven læser og genfortæller en nordisk myte og kender de vigtigste guder.', hint: 'Læs om guden én gang til, og se, hvad han eller hun gør.' };
PAGES['G3-757'] = { fn: forfatter, mode: 'forfatter', short: 'To forfattere', aim: 'Eleven læser om en forfatter og samler oplysningerne i et faktakort.', hint: 'Find årstallet eller ordet i teksten.' };
PAGES['G3-753'] = { fn: egetEventyr, mode: 'eget-eventyr', short: 'Mit eget eventyr', aim: 'Eleven planlægger og skriver et eventyr med genrens kendetegn.', hint: 'Begynd med »Der var engang«.' };
PAGES['G3-760'] = { fn: fagtekst, mode: 'fagtekst', short: 'Hvor står svaret?', aim: 'Eleven bruger tekst, faktaboks og billedtekst til at finde svar.', hint: 'Se først i faktaboksen, når du leder efter et tal.' };
PAGES['G3-761'] = { fn: indhold, mode: 'indhold', short: 'Slå op i en fagbog', aim: 'Eleven finder oplysninger ved hjælp af indholdsfortegnelse og stikordsregister.', hint: 'Hvilket kapitel handler om det, du vil vide?' };
PAGES['G3-762'] = { fn: sog, mode: 'sogeord', short: 'Gode søgeord', aim: 'Eleven vælger præcise søgeord og vurderer, hvilket svar der er bedst.', hint: 'Fjern de små ord. Hvilke ord er tilbage?' };
PAGES['G3-763'] = { fn: formaal, mode: 'formaal', short: 'Hvorfor er teksten skrevet?', aim: 'Eleven finder afsender, modtager og formål i korte tekster.', hint: 'Får du noget at vide, griner du, eller vil nogen have dig til noget?' };
PAGES['G3-764'] = { fn: stikord, mode: 'stikord', short: 'Stikord', aim: 'Eleven noterer det vigtigste som stikord og bruger dem til at genfortælle.', hint: 'Et stikord er kort. Det er ikke en hel sætning.' };
PAGES['G3-765'] = { fn: diagram, mode: 'diagram', short: 'Tabel og diagram', aim: 'Eleven læser og laver tabeller og søjlediagrammer og fortæller, hvad de viser.', hint: 'Find måneden, og se på tallet eller søjlen.' };
PAGES['G3-683'] = { fn: interview, mode: 'interview', short: 'Gode spørgsmål', aim: 'Eleven skelner mellem åbne og lukkede spørgsmål og forbereder et interview.', hint: 'Kan man svare ja eller nej? Så er spørgsmålet lukket.' };
PAGES['G3-766'] = { fn: skrivFag, mode: 'skriv-fag', short: 'Skriv en fagtekst', aim: 'Eleven bygger en fagtekst op med overskrift, indledning, afsnit og slutning.', hint: 'Hvad handler hele afsnittet om?' };
module.exports = { PAGES, build: D.builder(PAGES) };
