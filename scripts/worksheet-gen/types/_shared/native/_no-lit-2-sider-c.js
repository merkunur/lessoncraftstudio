/**
 * _no-lit-2-sider-c.js: Norwegian 2. trinn: writing (G2-733 to G2-737) and silent letters (G2-722, G2-872, G2-921 and the new types
 * G2-176 to G2-180). Texts and words: data/literacy/no-lit-2-skrive.js.
 */
'use strict';
const D = require('./_no-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, step, fri, tekst, bank, kolonner, velg, hull, hullskriv, skriv, farge, rett, valg, nummer, felt, linje, huskeliste, rowCard, wpick, sjekk, start, mix } = D;
const B = require('../../../data/literacy/no-lit-2-skrive.js');
const { hulord } = require('./_no-lit-2-sider-b.js');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const DEL3 = ['begynnelse', 'hendelse', 'slutt'];
const rut = (lab, h, w = W, o = {}) => X.cream(X.col(X.small(lab, w - 28, `font-weight:800;color:${T.teal}`) + (o.draw ? felt('', w - 28, h - 34) : X.lines(o.n || 1, { w: w - 28, h: o.lh || 48 })), 3), w, h, 'padding:4px 14px;');

/* ================================================================ G2-733 */
function deler3({ level, v }, rng) {
  const F = X.nth(B.DELER, v); let h = '';
  const hode = X.row([['begynnelse', 'Hvem er med? Hvor er de?'], ['hendelse', 'Hva skjer?'], ['slutt', 'Hvordan går det?']].map(([a, b]) => X.cream(X.col(X.t(a, 19, { style: `color:${T.teal}` }) + X.small(b, third - 20, 'text-align:center'), 1, 'align-items:center'), third, 62, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('En fortelling har tre deler.', () => hode);
    h += X.sec('Les setningene. Hvilken del er det? Sett ring rundt.', () => { let o; do { o = mix(rng, [0, 1, 2]); } while (o.join('') === '012'); return X.card(X.row(pc(F.p, 74) + X.t(F.t, 23, { style: `color:${T.teal}` }), 16), W, 84, 'padding:0 18px;') + o.map((k) => X.card(X.col(X.t(F.d[k], 19) + X.pick(DEL3, k, { fs: 17, h: 34, gap: 10, calc: 'del:' + F.d[k] }), 6), W, 78, 'padding:0 16px;')).join(''); }, { gap: 7 });
    h += X.sec('Tegn de tre delene i riktig rekkefølge.', () => X.row([1, 2, 3].map((n) => X.col(X.small(DEL3[n - 1]) + felt('', third, 116), 3)).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Les begynnelsen og hendelsen.', () => tekst(F.ny, { fs: 20 }));
    h += X.sec('Hvilken slutt passer? Sett ring rundt den.', () => valg(rng, F.slutt[0], F.slutt[1], (v + 1) % 3, { calc: 'slutt:' + F.t, fs: 16 }));
    h += X.sec('Skriv slutten på din egen måte.', () => X.lines(3, { h: 54 }));
    h += X.sec('Tegn slutten.', () => X.draw('', 120), { grow: true });
  } else {
    h += X.sec('Velg en av setningene, eller finn på en selv.', () => X.cream(X.col(step(B.STARTER, v, 3, 3, 'sta').map((s) => X.t(s, 19)).join(''), 3), W, 92, 'padding:0 18px;'));
    h += X.sec('Tenk ut de tre delene. Skriv bare stikkord.', () => X.row(DEL3.map((s) => rut(s, 134, third, { n: 2, lh: 46 })).join(''), 8));
    h += X.sec('Skriv fortellingen.', () => X.lines(6, { h: 52 }));
  }
  X.note('Mange fortellinger stopper midt i hendelsen. Spør: «Hvordan ordnet det seg?» I nivå 2 passer bare slutten som gjør noe med problemet; de andre setningene kan være sanne, men de avslutter ikke.');
  return h;
}

/* ================================================================ G2-734 */
function figur({ level, v }, rng) {
  const F = step(B.FOLK, v, 6, 2, 'fo'), TR = step(B.TREKK, v, 4, 2, 'tr'), N = X.nth(B.FIGUR, v); let h = '';
  if (level === 1) {
    h += X.sec('En setning kan vise hvordan noen ser ut, eller hvordan noen er.', () => X.row([['ser ut', 'Han har rød lue.'], ['er', 'Han hjelper alltid til.']].map(([a, b]) => X.cream(X.row(X.t(a, 19, { style: `color:${T.teal}` }) + X.t(b, 18), 14), H2, 46, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hva forteller setningen? Sett ring rundt.', () => X.unpat(rng, F, (x) => x[1] === 'u').map(([s, k], i) => rowCard(i, `<div style="width:400px">${X.p(s, 400, 19, { lh: 24 })}</div>` + X.pick(['ser ut', 'er'], k === 'u' ? 0 : 1, { fs: 17, h: 34, minW: 58, gap: 8, calc: 'figur:' + s }), 48, W, 'justify-content:space-between')).join(''), { gap: 5 });
    h += X.sec(`Finn på hvordan ${N} ser ut. Tegn, og skriv en setning.`, () => X.row(felt('', 200, 150) + X.lines(3, { w: W - 210, h: 50 }), 10));
  } else if (level === 2) {
    h += X.sec('Hvordan er de? Sett ring rundt ordet som passer.', () => { const pos = X.positions(rng, 4, 3); return TR.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.p(s, W - 70, 18, { lh: 23 }), 8) + `<div style="padding-left:28px">${wpick(rng, r, x, pos[i], { fs: 17, h: 33, minW: 80, gap: 10, calc: 'trekk:' + s })}</div>`, 4), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Vis at noen er snill uten å bruke ordet snill. Hva gjør de?', () => X.lines(2, { h: 54 }));
    h += X.sec('Skriv om en du liker i en bok eller på film.', () => ['Navn', 'Ser ut', 'Er'].map((s) => linje(s, { lw: 74, h: 52 })).join(''), { gap: 2 });
  } else {
    h += X.sec('Lag en figur. Tegn, og fyll ut.', () => X.row(felt('', 210, 210) + X.col(['Navn', 'Ser ut', 'Er', 'Liker'].map((s) => linje(s, { lw: 64, w: W - 222, h: 52 })).join(''), 2), 12));
    h += X.sec('Hvordan er figuren? Her er noen ord du kan bruke.', () => X.cream(`<div style="display:flex;flex-wrap:wrap;gap:4px 26px;justify-content:center;width:${W - 30}px">${step(B.TREKKORD, v, 8, 8, 'trk').map((w) => X.t(w, 18)).join('')}</div>`, W, 66));
    h += X.sec('Skriv om figuren. Vis hvordan den er, med noe den gjør.', () => X.lines(5, { h: 53 }));
  }
  X.note('Vi skriver om klær, hår, briller og måten noen går på, ikke om kroppen er tykk eller tynn. Vis heller enn å si: «Hun ga bort den siste bollen» sier mer enn «hun er snill».');
  return h;
}

/* ================================================================ G2-735 */
const PL = ['Hvem?', 'Hvor?', 'Problem', 'Løsning'];
function plan({ level, v }, rng) {
  const F = X.nth(B.PLAN, v); let h = '';
  if (level === 1) {
    h += X.sec('Les fortellingen.', () => tekst(F.t, { p: F.p, sz: 84, fs: 20 }));
    h += X.sec('Hva hører hjemme i planen? Sett ring rundt svaret.', () => { const pos = X.positions(rng, 4, 3); return X.grid([F.hvem, F.hvor, F.prob, F.los].map((q, i) => X.card(X.col(X.t(PL[i], 18, { style: `color:${T.teal}` }) + wpick(rng, q[0], q.slice(1), pos[i], { fs: 16, h: 32, pad: 9, gap: 5, vertical: true, calc: 'plan:' + PL[i] + F.p, cls: 'no-pos' }), 4), H2, 152, 'padding:4px 12px;')), 2, 8); });
    h += X.sec('Lag en ny løsning. Tegn den.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec('Velg hvem og hvor. Sett ring rundt ett av hver.', () => [step(B.HVEM, v, 3, 1, 'hv'), step(B.HVOR, v, 3, 1, 'ho')].map((l, i) => X.row(`<div style="width:62px">${X.t(PL[i], 18, { style: `color:${T.teal}` })}</div>` + l.map((s) => X.cream(X.t(s, 17), (W - 96) / 3, 42, 'justify-content:center;')).join(''), 8)).join(''), { gap: 6 });
    h += X.sec('Tenk ut et problem og en løsning. Skriv.', () => ['Problem', 'Løsning'].map((s) => rut(s, 134, W, { n: 2, lh: 50 })).join(''), { gap: 8 });
    h += X.sec('Tegn det viktigste bildet i fortellingen.', () => X.draw('', 130), { grow: true });
    h += X.sec('Fortell den til en annen før du skriver.', () => sjekk(['Jeg har fortalt den.', 'Jeg har endret noe.'], 44));
  } else {
    h += X.sec('Lag planen din. Bruk stikkord.', () => X.grid(PL.map((s) => rut(s, 112, H2, { n: 2, lh: 40 })), 2, 8) + X.small('Problem, for eksempel: ' + step(B.PROB, v, 3, 1, 'pr').join(', ')), { gap: 6 });
    h += X.sec('Skriv de første setningene. Bruk hvem og hvor fra planen.', () => X.lines(4, { h: 54 }));
    h += X.sec('Hvorfor passer løsningen til problemet?', () => start('Den passer fordi', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  }
  X.note('En plan er kort. Stikkord holder; hele setninger kommer når eleven skriver. Den vanligste mangelen er at løsningen ikke har noe med problemet å gjøre. Spør: «Hva var galt? Hva hjalp?»');
  return h;
}

/* ================================================================ G2-736 */
const ST = ['En dag', 'Plutselig', 'Til slutt'];
function starte({ level, v }, rng) {
  const F = X.nth(B.STARTORD, v), G = X.nth(B.FORTELL, v); let h = '';
  if (level === 1) {
    h += X.sec('Hvilke ord passer først i setningen? Sett ring rundt.', () => X.card(X.row(pc(F.p, 78) + X.t('Les setningene i rekkefølge fra 1 til 4.', 18, { read: false }), 16), W, 88, 'padding:0 18px;') + F.s.map(([a, s], i) => { const alt = ['En dag', 'Først', 'Plutselig', 'Til slutt'].filter((x) => x !== a), wr = a === 'Først' ? 'Til slutt' : a === 'En dag' ? 'Til slutt' : a === 'Plutselig' ? 'En dag' : 'En dag'; void alt; return X.card(X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;color:${T.teal};width:16px">${i + 1}</span>` + wpick(rng, a, [wr], (i + v) % 2, { fs: 17, h: 34, pad: 8, gap: 6, minW: 74, calc: 'starte:' + s }) + X.p(s, W - 262, 18, { lh: 23 }), 8), W, 58, 'padding:0 12px;'); }).join(''), { gap: 6 });
    h += X.sec(`Hva skjer så? ${X.nth(B.PLUTSELIG, v)}`, () => start('Plutselig', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Tegn det som skjer.', () => X.draw('', 100), { grow: true });
  } else if (level === 2) {
    h += X.sec('Fortell til bildet. Skriv ferdig de tre setningene.', () => X.row(X.card(pc(G.p, 104), 180, 120, 'justify-content:center;') + X.cream(`<div style="display:flex;flex-wrap:wrap;gap:6px 24px;justify-content:center;width:${W - 230}px">${G.ord.map((w) => X.t(w, 20)).join('')}</div>`, W - 190, 120), 10) + ST.map((s) => start(s, { h: 54 }) + X.lines(1, { h: 54 })).join(''), { gap: 3 });
    h += X.sec('Les for en annen. Hva vil de vite mer om? Skriv det.', () => X.lines(1, { h: 54 }));
    h += X.sec('Finn på en overskrift.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Skriv en fortelling til bildet. Finn en god overskrift.', () => X.row(X.card(pc(G.p, 92), 150, 108, 'justify-content:center;') + X.col(X.cream(['En dag', 'Først', 'Plutselig', 'Til slutt'].map((w) => X.t(w, 18)).join(''), W - 160, 50, 'justify-content:space-around;') + X.cream(G.ord.map((w) => X.t(w, 18)).join(''), W - 160, 50, 'justify-content:space-around;'), 8), 10) + X.lines(8, { h: 52 }), { gap: 5 });
    h += X.sec('Sjekk teksten din.', () => huskeliste(['Den har en begynnelse, en hendelse og en slutt.', 'Hver setning har stor bokstav og tegn.'], { h: 50 }));
  }
  X.note('Setningsstarterne er en hjelp, ikke et krav. Når eleven kan dem, prøver dere andre: «Tidlig neste morgen …», «Akkurat da …», «Heldigvis …». Etter starteren kommer verbet: «Plutselig hører hun noe», ikke «Plutselig hun hører».');
  return h;
}

/* ================================================================ G2-737 */
const KIND = { stor: 'stor bokstav', tegn: 'punktum', dobbel: 'to like' };
function skrivesjekk({ level, v }, rng) {
  const F = X.nth(B.SJEKK, v), feil = F.s.filter((x) => x[2]); let h = '';
  if (level === 1) {
    h += X.sec('Les teksten. Tre setninger har en feil.', () => tekst(F.s.map((x) => x[0]), { t: F.t, fs: 21, lh: 33, numbers: true }));
    h += X.sec('Hva mangler? Sett ring rundt.', () => feil.map(([s, , k]) => X.card(X.row(X.small('linje ' + (F.s.findIndex((x) => x[0] === s) + 1), null, `font-weight:800;color:${T.teal};width:56px`) + X.pick(['stor bokstav', 'punktum', 'to like bokstaver'], ['stor', 'tegn', 'dobbel'].indexOf(k), { fs: 17, h: 36, gap: 10, calc: 'mangler:' + s }), 14), W, 52, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Skriv de tre setningene riktig.', () => feil.map(([, g]) => X.open(g, X.lines(1, { h: 54, write: g }), 'rettsetn')).join(''), { gap: 2 });
  } else if (level === 2) {
    h += X.sec('Rett teksten med en farge.', () => X.open(F.s.map((x) => x[1]).join(' '), tekst(F.s.map((x) => x[0]), { t: F.t, fs: 21, lh: 36 }), 'rettekst'));
    h += X.sec(`Skriv tre setninger om ${X.nth(B.SKRIVOM, v)}.`, () => X.lines(4, { h: 54 }));
    h += X.sec('Sjekk din egen tekst. Kryss av.', () => huskeliste(['stor bokstav først og i navn', 'punktum eller spørsmålstegn', 'to like etter kort vokal', 'mellomrom mellom ordene'], { h: 44 }));
  } else {
    h += X.sec(`Skriv om ${X.nth(B.SKRIVOM, v)}.`, () => X.lines(5, { h: 53 }));
    h += X.sec('Les din egen tekst tre ganger. Rett en ting hver gang.', () => D.runder(['stor bokstav', 'punktum og spørsmålstegn', 'to like bokstaver']));
    h += X.sec('Bytt tekst med en venn. Skriv til vennen din.', () => linje('Jeg likte', { lw: 108, h: 54 }) + linje('Jeg lurer på', { lw: 108, h: 54 }), { gap: 2 });
    h += X.sec('Hva vil du endre? Skriv den nye setningen.', () => X.lines(2, { h: 53 }));
  }
  X.note('Be eleven lete etter én ting om gangen; da finner den mer. Vennen skriver først noe den likte, og så ett spørsmål. Vennen retter ikke skrivefeil.');
  return h;
}

/* ================================================================ G2-722 */
const JH = ['j', 'gj', 'hj', 'g'];
function jlyd({ level, v }, rng) {
  const J = B.J, of = (w) => JH.find((k) => J[k].includes(w)) || 'j'; let h = '';
  const hode = X.row([['j', 'jul'], ['gj', 'gjest'], ['hj', 'hjem'], ['g', 'gi']].map(([a, w]) => X.cream(X.row(X.t(a, 27, { style: `color:${T.coral}` }) + X.t(w, 21), 16), D.fourth, 56, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    const it = X.unpat(rng, step(['jente', 'jordbær', 'hjerne', 'hjerte', 'gjerde', 'gjøk', 'geit', 'jakke', 'julenisse', 'julekule'], v, 4, 2, 'j1'), (w) => of(w) === 'j');
    h += X.sec('Fire måter å skrive samme lyd på. Si ordene.', () => hode);
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => velg(rng, it.map((w) => [w, w, [B.JFEIL[w]]]), { sz: 70, h: 98, calc: 'staves', fs: 17.5 }));
    h += X.sec('Fargelegg bokstavene som sier j.', () => farge(mix(rng, [['hjul', 'hjelp', 'hjort', 'hjelm', 'hjemme'], ['gjøre', 'gjemme', 'gjedde', 'gjort', 'gjøk'], ['jobb', 'januar', 'jord', 'jeger', 'juni'], ['gift', 'gyllen', 'gynge', 'gikk']].flatMap((l, i) => step(l.filter((w) => !it.includes(w)), v, 2, 2, 'jf' + i))).map((w) => [w, /^(hj|gj|g|j)/.exec(w)[0]]), { cols: 4, h: 56, fs: 24 }));
    h += X.sec('Skriv to av ordene.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    const l = JH.map((k) => step(J[k].filter((w) => w !== 'begynne'), v, k === 'g' ? 2 : 3, 2, 'j2' + k)), it = X.unpat(rng, l.flat(), (w) => of(w) === 'j');
    h += X.sec('Les ordene. Alle har samme lyd først.', () => X.grid(it.map((w) => X.cream(X.t(w, 21), (W - 40) / 6, 42, 'justify-content:center;')), 6, 6));
    h += X.sec('Skriv ordene i riktig hus.', () => kolonner(JH.map((k, i) => [k, l[i]]), 3, { h: 52 }));
    h += X.sec('Hvilket ord passer i setningen? Sett ring rundt.', () => hull(rng, step(B.JSETN, v, 5, 2, 'js'), { calc: 'jset', h: 50 }), { gap: 6 });
  } else {
    h += X.sec('Skriv ordet som mangler. Alle har j-lyd.', () => hullskriv(step(B.JSETN, v, 5, 2, 'jt').map(([s, r]) => [s, r]), { calc: 'jset', h: 56, lw: 170 }) + X.cream(step(B.JSETN, v, 5, 2, 'jt').map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'no')).map((w) => X.t(w.replace(/^(hj|gj|g|j)|(?<=be)g/, '__'), 18, { read: false })).join(''), W, 42, 'justify-content:space-around;'), { gap: 6 });
    h += X.sec('Her er ordene skrevet feil. Skriv dem riktig.', () => rett(step(B.JRETT, v, 4, 2, 'jr')));
    h += X.sec('Skriv en setning med to ord som har j-lyd.', () => X.lines(2, { h: 54 }));
  }
  X.note('g foran i, y og ei uttales ofte som j: gi, gynge, geit. Skrivemåten må vi huske. Noen få ord skrives med lj og dj: ljå, ljome, djevel, djerv; dem lærer vi senere. I noen dialekter høres g, h eller d: «hjarte», «djup». Da hjelper dialekten i skrivingen.');
  return h;
}

/* ================================================================ G2-872 */
function stumd({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const S = step(B.STUMD.filter((w) => w !== 'hånd'), v, 5, 2, 'sd'), H = step(B.HORD.filter((w) => w !== 'drage'), v, 3, 1, 'hd');
    h += X.sec('Vi skriver d i hånd, men vi hører den ikke.', () => X.cream(X.row(pc('hånd', 54) + X.t('hånd', 30, { html: `hån<span style="color:${T.coral};opacity:.55">d</span>` }) + '<span style="width:40px"></span>' + pc('drage', 54) + X.t('drage', 30, { html: `<span style="${D.RM}">d</span>rage` }) + X.small('Her hører vi d.'), 14), W, 66, 'justify-content:center;'));
    h += X.sec('Si ordet. Hører du d?', () => { const it = X.unpat(rng, S.concat(H), (w) => S.includes(w)); X.names(it); return X.grid(it.map((w) => X.card(X.row(pc(w, 54) + `<div style="width:112px">${X.t(w, 20)}</div>` + X.pick(['ja', 'nei'], S.includes(w) ? 1 : 0, { fs: 17, h: 34, minW: 42, gap: 6, calc: 'hord:' + w }), 8), H2, 66, 'padding:0 10px;')), 2, 6); });
    h += X.sec('Fargelegg den stumme d-en.', () => farge(step(['kveld', 'land', 'vind', 'ord', 'god', 'ild', 'rund', 'sild'], v, 4, 3, 'sf').map((w) => [w, 'd']), { cols: 4, h: 58, fs: 26 }));
    h += X.sec('Skriv to av ordene med stum d.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    const ds = step(B.DSETN.filter((x) => !['land', 'hånda', 'røde'].includes(x[1])), v, 4, 2, 'ds'), a = step(fri(B.DVALG, ds, 'land hånd rød'), v, 4, 1, 'dv'), b = step(fri(B.UTEND, ds), v, 2, 1, 'ue'), DF = B.DFAM.filter((x) => !['land', 'hånd'].includes(x[0]) && !ds.some((y) => y[1].startsWith(x[0])) && !a.some((y) => x[0] === y[0] || x[1].includes(y[0])));
    h += X.sec('Hvordan skriver vi ordet? Pass på: Ikke alle har d.', () => velg(rng, X.unpat(rng, a.concat(b), (x) => a.includes(x)).map(([w, x]) => [w, w, [x]]), { sz: 58, h: 72, calc: 'staves' }));
    h += X.sec('Hvilket ord er riktig? Sett ring rundt.', () => hull(rng, ds, { calc: 'dset', h: 50 }), { gap: 6 });
    h += X.sec('Finn ordet med stum d i det lange ordet. Skriv det.', () => X.grid(step(DF, v, 4, 2, 'df').map(([w, l]) => X.card(X.row(`<div style="width:112px">${X.t(l, 19)}</div>` + D.arrow + X.open(w, X.lines(1, { w: H2 - 184, h: 48, write: w }), 'dfam:' + l), 8), H2, 56, 'padding:0 12px;')), 2, 6));
  } else {
    const q = step(B.DSETN.filter((x) => !['land', 'røde'].includes(x[1])), v, 5, 2, 'dt'); h += X.sec('Skriv ordet som mangler. Husk den stumme d-en.', () => hullskriv(q.map(([s, r]) => [s, r]), { calc: 'dset', h: 54, lw: 160 }) + X.cream(q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'no')).map((w) => X.t(w.replace(/d/, '_'), 19, { read: false })).join(''), W, 42, 'justify-content:space-around;'), { gap: 6 });
    h += X.sec('Lag et nytt ord. Skriv det sammen.', () => X.grid(step(B.DFAM.filter((x) => x[0] !== 'land' && !q.some((y) => y[1].startsWith(x[0]))), v, 4, 2, 'dg').map(([w, l]) => { const r = l.slice(w.length), s = r.startsWith('e') && w === 'hund' ? 'e' : w === 'kveld' ? 's' : '', e = r.slice(s.length); return X.card(X.row(`<div style="width:134px">${X.t(`${w} + ${e}`, 18)}</div>` + D.arrow + X.open(l, X.lines(1, { w: H2 - 206, h: 48, write: undefined }), 'dfam:' + l), 8), H2, 56, 'padding:0 12px;'); }), 2, 6));
    h += X.sec('Skriv to setninger med ord som har stum d.', () => X.lines(3, { h: 53 }));
    X.note('Mellom ordene kommer det noen ganger en e eller en s: hund + hus = hundehus, kveld + mat = kveldsmat. Si ordet høyt og hør etter.');
  }
  X.note('Stum d kommer ofte etter n, l og r: hund, ild, bord. I flere dialekter høres d-en eller deler av den. Si til elevene: «I skrift står den der, uansett hvordan vi snakker.» I «gjerde» og «jordbær» er det også stum d.');
  return h;
}

/* ================================================================ G2-921 */
function huskord({ level, v }, rng) {
  const L = step(B.HUSK, v, level === 3 ? 9 : 6, 3, 'hu'); let h = '';
  /** the other word comes from the words on the same sheet, so that the list above does not show which one is right */
  const annet = (x, i) => { const s = L.slice(0, 6), ok = [1, 2, 3, 4, 5].map((k) => s[(i + k) % 6]).filter((y) => !x[3].includes(y[0])); return ok[0][0]; };
  const riktig = ([w, , s]) => (s.startsWith('_') ? cap(w) : w);
  if (level === 1) {
    h += X.sec('Les ordet. Se nøye på bokstavene med strek under.', () => X.grid(L.slice(0, 6).map(([w, b]) => { const at = b === 'en' ? w.lastIndexOf(b) : w.indexOf(b); return X.cream(X.t(w, 27, { html: `${w.slice(0, at)}<span style="${D.RM}">${b}</span>${w.slice(at + b.length)}` }), third, 54, 'justify-content:center;'); }), 3, 6));
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => { const q = L.slice(0, 6), pos = X.positions(rng, 6, 2); return q.map((x, i) => rowCard(i, `<div style="width:370px;flex:1 0 auto">${X.p(x[2].replace('_', '____'), 370, 19, { lh: 24 })}</div>` + wpick(rng, riktig(x), [x[2].startsWith('_') ? cap(annet(x, i)) : annet(x, i)], pos[i], { fs: 18, h: 36, minW: 70, calc: 'husk:' + x[2] }), 50, W, 'justify-content:space-between')).join(''); }, { gap: 6 });
    h += X.sec('Skriv de to ordene du synes er vanskeligst.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Les, dekk til, skriv og sjekk.', () => X.row(['les', 'skriv', 'skriv igjen'].map((s, i) => `<div style="width:${i ? (W - 150) / 2 - 8 : 134}px">${X.small(s, null, `font-weight:800;color:${T.teal}`)}</div>`).join(''), 8) + L.slice(0, 6).map(([w]) => X.row(`<div style="width:134px">${X.t(w, 23)}</div>` + [0, 1].map(() => X.lines(1, { w: (W - 150) / 2 - 8, h: 52 })).join(''), 8)).join(''), { gap: 3 });
    h += X.sec('Skriv ordet som mangler. Bruk ordene over.', () => { const q = L.slice(0, 3); return hullskriv(q.map((x) => [x[2], riktig(x)]), { calc: 'husk', h: 54, lw: 170 }); }, { gap: 6 });
    h += X.sec('Hvilket ord var vanskeligst? Lag en regle eller tegning.', () => X.draw('', 90), { grow: true });
  } else {
    const q = L.slice(0, 4); h += X.sec('Hvilket ord mangler? Tenk selv.', () => hullskriv(q.map((x) => [x[2], riktig(x)]), { calc: 'husk', h: 54, lw: 170 }) + X.small('Første bokstav: ' + q.map((x, i) => `${i + 1} ${riktig(x)[0]}`).join(' · ')), { gap: 5 });
    h += X.sec('Fem ord er gjemt. Skriv dem med mellomrom.', () => { const w = L.slice(4, 9).map((x) => x[0]); return X.cream(X.t(w.join(''), 23, { read: false, style: 'letter-spacing:1px' }), W, 48, 'justify-content:center;') + X.open(w.join(' '), X.lines(2, { h: 54 }), 'gjemt'); }, { gap: 4 });
    h += X.sec('Skriv en liten tekst. Bruk minst fire av ordene.', () => X.lines(4, { h: 54 }));
  }
  X.note('Noen av ordene skrives ikke slik de høres ut (hvorfor, hvordan, også). Andre er lette å blande (noe og noen, ville og vil). Vi møter dem hele tiden. Ta to eller tre om gangen, og heng dem opp der elevene skriver. «Også» har o fordi det kommer av «og».');
  return h;
}

/* ================================================================ G2-176 hv */
function hvord({ level, v }, rng) {
  let h = ''; const S = step(B.HVSP, v, 8, 3, 'hs');
  if (level === 1) {
    const ex = X.nth(B.HV, v), a = step(B.HV.filter((w) => w !== ex), v, 3, 1, 'ha'), b = step(B.V.filter((w) => w !== 'vott'), v, 3, 1, 'hb');
    h += X.sec('h er stum foran v. Si ordene.', () => X.cream(X.row(pc(ex, 58) + X.t(ex, 28, { html: `<span style="color:${T.coral};opacity:.55">h</span>${ex.slice(1)}` }) + '<span style="width:50px"></span>' + pc('vott', 54) + X.t('vott', 28), 14), W, 70, 'justify-content:center;'));
    h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => velg(rng, X.unpat(rng, a.concat(b), (w) => a.includes(w)).map((w) => [w, w, [B.HVFEIL[w]]]), { sz: 48, h: 84, calc: 'staves', fs: 17 }));
    h += X.sec('Alle spørreordene har hv. Fargelegg hv.', () => farge(['hva', 'hvem', 'hvor', 'hvordan'].map((w) => [w, 'hv']), { cols: 4, h: 54, fs: 25 }));
    h += X.sec('Skriv et spørsmål til en venn.', () => start('Hvor', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    const q = X.unpat(rng, S, (x) => x[1] === 'Hvor'); h += X.sec('Les svaret. Skriv spørreordet som mangler.', () => bank([...new Set(q.map((x) => x[1]))].sort((a, b) => a.localeCompare(b, 'no'))) + q.map(([s, r, a], i) => X.card(X.row(X.num(i) + X.open(r, X.lines(1, { w: 150, h: 46, write: r }), 'hvsp:' + s) + `<div style="width:206px">${X.t(s.slice(2), 19)}</div>` + X.t(a, 18, { style: `color:${T.teal}` }), 10), W, 54, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Skriv et spørsmål om is.', () => start(X.nth(['Hvilken', 'Hvem', 'Hvor', 'Hva', 'Hvorfor'], v), { h: 54 }));
  } else {
    const o = step(B.HVUT, v, 4, 2, 'hu'), q = S.slice(0, 2); h += X.sec('Skriv ordet som mangler. Er det hv eller bare v?', () => hullskriv(o.map(([s, r]) => [s, r]), { calc: 'hvut', h: 52, lw: 160 }) + X.cream(o.map((x) => x[1]).slice().sort((a, b) => a.length - b.length || a.localeCompare(b, 'no')).map((w) => X.t(w.replace(/^hv?|^v/, '__'), 18, { read: false })).join(''), W, 40, 'justify-content:space-around;'), { gap: 5 });
    h += X.sec('Skriv spørreordet. Svaret hjelper deg.', () => q.map(([s, r, a], i) => X.card(X.row(X.num(i) + X.open(r, X.lines(1, { w: 150, h: 46, write: r }), 'hvsp:' + s) + `<div style="width:206px">${X.t(s.slice(2), 19)}</div>` + X.t(a, 18, { style: `color:${T.teal}` }), 10), W, 54, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Skriv to spørsmål til en som er god til noe.', () => X.lines(3, { h: 53 }));
  }
  X.note('«Hver» og «vær», «hvis» og «vis» høres like ut. Setningen viser hvilket ord det er. Flere steder i landet sier folk «ka», «kem» og «kor»; i skrift på bokmål er det hv.');
  return h;
}

/* ================================================================ G2-177 silent t and g */
const stumT = (w) => `${esc(w.slice(0, -1))}<span style="color:${T.coral};opacity:.55">${w.slice(-1)}</span>`;
function stumtg({ level, v }, rng) {
  const BE = step(B.BESTEMT, v, 6, 3, 'be'), IG = step(level === 1 ? B.IG.filter((x) => x[1] !== 'farlig') : B.IG, v, level === 1 ? 6 : 5, 2, 'ig'); let h = '';
  const hode = X.row([['hus', 'huset', 'Vi skriver t, men sier «huse».'], ['bie', 'farlig', 'Vi skriver g, men sier «farli».']].map(([p, w, s]) => X.cream(X.row((p === 'hus' ? pc(p, 44) : '') + X.t(w, 25, { html: stumT(w) }) + X.small(s, 150), 12), H2, 58, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('To stumme bokstaver sist i ordet.', () => hode);
    h += X.sec('Fargelegg den stumme bokstaven.', () => farge(X.unpat(rng, BE.slice(0, 3).map((x) => x[1]).concat(IG.slice(3, 6).map((x) => x[1])), (w) => /t$/.test(w)).map((w) => [w, w.slice(-1)]), { cols: 3, h: 60, fs: 25 }));
    const it = step(B.BESTEMT.filter(([w]) => !['hus', 'eple', 'telt', 'flagg'].includes(w) && !BE.slice(0, 3).some((x) => x[0] === w)), v, 3, 3, 'bs').map(([w, b]) => [w, b, [b.slice(0, -1)]]); h += X.sec('Hvordan skriver vi ordet? Sett ring rundt.', () => velg(rng, it.map(([w, b, x]) => [b, b, x, w]), { cols: 3, sz: 62, h: 122, calc: 'staves', fs: 19 }));
    h += X.sec('Hvilket ord passer? Sett ring rundt det.', () => { const q = IG.slice(0, 3), pos = X.positions(rng, 3, 2); return q.map((x, i) => rowCard(i, `<div style="width:350px;flex:1 0 auto">${X.p(x[2].replace('_', '____'), 350, 19, { lh: 24 })}</div>` + wpick(rng, x[1], [x[3]], pos[i], { fs: 18, h: 36, minW: 84, calc: 'ig:' + x[2] }), 50, W, 'justify-content:space-between')).join(''); }, { gap: 6 });
    h += X.sec('Skriv et av ordene med stum g.', () => X.lines(1, { h: 54 }));
  } else if (level === 2) {
    h += X.sec('Skriv ordet i bestemt form.', () => { X.names(BE.map((x) => x[0])); return X.cream(X.row(pc('hus', 40) + X.t('et hus', 20) + D.arrow + X.t('huset', 20, { html: stumT('huset') }), 14), W, 52, 'justify-content:center;') + X.grid(BE.filter((x) => x[0] !== 'hus').slice(0, 6).map(([w, b]) => X.card(X.row(pc(w, 50) + `<div style="width:66px">${X.t('et ' + w, 17)}</div>` + X.open(b, X.lines(1, { w: H2 - 158, h: 48, write: b }), 'best:' + w), 8), H2, 64, 'padding:0 10px;')), 2, 6); });
    const q = IG.slice(0, 5); h += X.sec('Skriv ordet som mangler. Bruk hvert ord én gang.', () => bank(q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'no')), { fs: 18, h: 42 }) + hullskriv(q.map((x) => [x[2], x[1]]), { calc: 'ig', h: 52, lw: 160 }), { gap: 5 });
  } else {
    const a = step(B.STUMSETN, v, 4, 2, 'ss'), q = X.unpat(rng, a.concat(IG.filter((x) => x[1] !== 'hyggelig').slice(0, 2).map((x) => [x[2], x[1]])), (x) => /t$/i.test(x[1])); h += X.sec('Skriv ordet som mangler. Husk den stumme bokstaven.', () => hullskriv(q, { calc: 'stum', h: 52, lw: 160 }) + X.cream(`<div style="display:flex;flex-wrap:wrap;gap:0 22px;justify-content:center;width:${W - 24}px">${q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'no')).map((w) => X.t(w.slice(0, -1) + '_', 18, { read: false })).join('')}</div>`, W, q.map((x) => x[1]).join('').length > 40 ? 60 : 42), { gap: 5 });
    const r = step(fri(B.STUMRETT, q, 'huset hyggelig'), v, 4, 2, 'sr'); h += X.sec('Alle fire mangler den stumme bokstaven til slutt. Skriv dem riktig.', () => rett(r));
    h += X.sec('Skriv til en venn om noe du gleder deg til.', () => X.lines(2, { h: 54 }));
  }
  X.note('t er stum i «det» og i bestemt form av intetkjønn: huset, treet. g er stum i ord på -ig: viktig, ferdig. Noen dialekter sier «huset» med tydelig t eller «viktig» med g. Skrivemåten er lik for alle. I «tog» og «sag» hører vi g.');
  return h;
}

/* ================================================================ G2-178 ei, eg, egn */
function eilyd({ level, v }, rng) {
  const E = B.EI, H = ['ei', 'eg', 'egn'], of = (w) => H.slice().reverse().find((k) => E[k].includes(w)); let h = '';
  const mark = (w) => { const k = of(w), i = w.indexOf(k === 'egn' ? 'eg' : k); return `${w.slice(0, i)}<span style="${D.RM}">${w.slice(i, i + k.length)}</span>${w.slice(i + k.length)}`; };
  const hode = X.row([['ei', 'bein'], ['eg', 'jeg'], ['egn', 'regn']].map(([k, w]) => X.cream(X.row(X.t(k, 25, { style: `color:${T.coral}` }) + X.t(w, 25, { html: mark(w) }), 22), third, 50, 'justify-content:center;')).join(''), 8);
  const sett = () => X.unpat(rng, step(E.ei, v, 4, 2, 'e1').concat(step(E.eg, v, 2, 1, 'e2'), step(E.egn, v, 3, 2, 'e3')), (w) => of(w) === 'ei');
  if (level === 1) {
    const it = sett().slice(0, 9), pics = step(['stein', 'reir', 'rein', 'geit', 'peis', 'speil', 'seilbåt'].filter((w) => !it.includes(w)), v, 3, 1, 'ep').concat(step(['regnbue', 'regnjakke', 'regn'], v, 1, 1, 'eq'));
    h += X.sec('Tre måter å skrive ei-lyden på. Les ordene.', () => hode);
    h += X.sec('Sett ring rundt ei, eg eller egn i ordet.', () => X.grid(it.map((w) => X.card(X.open(`${w}: ${of(w)}`, X.t(w, 26, { style: 'letter-spacing:3px' }), 'ei:' + w), third, 50, 'justify-content:center;')), 3, 6));
    h += X.sec('Skriv ordene i riktig hus.', () => kolonner(H.map((k) => [k, it.filter((w) => of(w) === k)]), 4, { h: 49 }));
    h += X.sec('Hva er på bildet? Sett ring rundt ordet.', () => X.grid(pics.slice(0, 2).concat(pics[3]).map((w, i) => { const x = pics.filter((q) => q !== w)[i % 3]; return X.card(X.col(pc(w, 52) + wpick(rng, w, [x], (i + v) % 2, { fs: 17, h: 32, pad: 7, gap: 5, calc: 'bilde:' + w }), 3, 'align-items:center'), third, 96, 'justify-content:center;'); }), 3, 6));
  } else if (level === 2) {
    const q = X.unpat(rng, step(B.EISETN.filter((x) => !['hei', 'jeg', 'regn'].includes(x[1].toLowerCase())), v, 7, 3, 'es'), (x) => x[3] === 'ei'), pos = X.positions(rng, 7, 3);
    h += X.sec('Tre måter å skrive samme lyd på.', () => hode);
    h += X.sec('Hva mangler i ordet? Sett ring rundt.', () => q.map(([s, r, g, k], i) => { const f = s.replace('_', g.replace('_', '___')); return rowCard(i, `<div style="width:350px">${X.p(f, 350, 19, { lh: 24 })}</div>` + X.pick(X.place(rng, k, H.filter((x) => x !== k), pos[i]).opts, pos[i], { fs: 18, h: 34, minW: 50, gap: 8, calc: 'eig:' + r }), 48, W, 'justify-content:space-between'); }).join(''), { gap: 5 });
    h += X.sec('Skriv tre av ordene.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8));
  } else {
    const q = X.unpat(rng, step(B.EISETN.filter((x) => !['deg', 'deig'].includes(x[1])), v, 5, 2, 'et'), (x) => x[3] === 'ei').concat([B.EISETN.find((x) => x[1] === 'deg'), B.EISETN.find((x) => x[1] === 'deig')]);
    h += X.sec('Skriv hele ordet. Alle har ei-lyd.', () => q.map(([s, r, g], i) => rowCard(i % 8, `<div style="width:370px">${X.p(s.replace('_', g.replace('_', '___')), 370, 19, { lh: 24 })}</div>` + X.open(r, X.lines(1, { w: 176, h: 45, write: r }), 'eiskriv:' + r), 50, W, 'justify-content:space-between')).join(''), { gap: 5 });
    h += X.sec('Hva er forskjellen på deg og deig? Skriv en setning med hvert ord.', () => X.lines(2, { h: 53 }));
    h += X.sec('Skriv om en dag med regn.', () => X.lines(3, { h: 53 }));
  }
  X.note('jeg, meg, deg og seg er småord vi bruker hele tiden; de læres som hele ord. egn står i ord i slekt med regn og tegn. I dialekter kan det hete «eg», «æ», «mæ» eller «regn» med tydelig g; vis gjerne fram hva som sies der dere bor.');
  return h;
}

/* ================================================================ G2-179 short å spelled o */
function kortaa({ level, v }, rng) {
  let h = ''; const mod = ['sokk', 'klokke', 'også', ...(level < 3 ? ['sommerfugl'] : []), ...(level === 1 ? ['båt'] : [])], O = step(B.OAA.filter((w) => !mod.includes(w)), v, 5, 2, 'oo'), A = step(B.AA.filter((w) => !mod.includes(w)), v, level === 1 ? 3 : 4, 2, 'aa'), it = X.unpat(rng, O.concat(A.slice(0, 3)), (w) => O.includes(w)), par = (w) => [w, w, [B.OFEIL[w]]];
  const regel = X.row([['sokk', 'o', 'kort lyd: ofte o'], ['båt', 'å', 'lang lyd: ofte å']].map(([w, k, s]) => X.cream(X.row(pc(w, 44) + X.t(w, 26, { html: w.replace(k, `<span style="${D.RM}">${k}</span>`) }) + X.small(s), 12), H2, 58, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Vi hører å i begge ordene, men skriver ulikt.', () => regel);
    h += X.sec('o eller å? Sett ring rundt det riktige ordet.', () => velg(rng, it.map(par), { sz: 60, h: 76, calc: 'staves', fs: 20 }));
    h += X.sec('Skriv ordene som har o.', () => X.grid([0, 1, 2, 3].map(() => X.lines(1, { w: H2, h: 52 })), 2, 4)); X.pushKey(`${X.page().sec}a`, it.filter((w) => O.includes(w)).join(', '));
  } else if (level === 2) {
    h += X.sec('Skriv o eller å.', () => { X.names(it); return X.grid(it.concat(A[3]).map((w) => { const c = O.includes(w) ? 'o' : 'å'; return X.card(X.row(pc(w, 52) + hulord(w.replace(c, '_'), c, { fs: 24, w: 42 }), 10), third, 70, 'padding:0 8px;'); }), 3, 6); });
    const q = step(B.OHUSK, v, 6, 3, 'oh'); h += X.sec('Disse må vi huske. Les, dekk til og skriv.', () => X.grid(q.map((w) => X.row(`<div style="width:66px">${X.t(w, 22)}</div>` + X.lines(1, { w: H2 - 76, h: 50 }), 10)), 2, 4));
    h += X.sec('Hvilke har å-lyd som skrives med o? Skriv to.', () => { X.pushKey(`${X.page().sec}a`, q.filter((w) => /o/.test(w) && w !== 'når').join(', ')); return X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10); });
  } else {
    const q = step(B.OSETN.filter((x) => x[1] !== 'også'), v, 5, 2, 'os'); h += X.sec('Skriv ordet som mangler: o eller å?', () => hullskriv(q, { calc: 'oset', h: 52, lw: 160 }) + X.cream(q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'no')).map((w) => X.t(w.replace(/[oå]/i, '_'), 18, { read: false })).join(''), W, 42, 'justify-content:space-around;'), { gap: 5 });
    h += X.sec('Her er ordene skrevet feil. Skriv dem riktig.', () => rett(step(fri(B.ORETT, q, 'sokk klokke også'), v, 4, 2, 'or')));
    h += X.sec('Skriv en setning med to av ordene.', () => X.lines(2, { h: 53 }));
  }
  X.note('Kort å-lyd skrives som regel med o: sokk, klokke, folk. Noen ord har kort å likevel, for eksempel «hånd» og «åtte», og noen har lang å skrevet med o: tog, sove, over. De må vi huske. I noen dialekter er å-lyden lengre eller lukket; la elevene si ordene på sin måte.');
  return h;
}

/* ================================================================ G2-180 dictation */
const SLAG = ['stor bokstav', 'stum bokstav', 'dobbel konsonant', 'sj-lyd eller kj-lyd'];
function setndiktat({ level, v }) {
  const S = X.nth(B.SETN, v), n = level === 3 ? 6 : 4; let h = '';
  X.readAloud('Les hele setningen, så del for del, og til slutt hele setningen en gang til', S.slice(0, n).map((s, i) => `${i + 1}. ${s[0]}`).join('\n'));
  const nr = (i) => `<span class="no-t" data-dk-box style="font-size:19px;line-height:24px;color:${T.teal};width:18px">${i + 1}</span>`;
  const linjer = () => S.slice(0, n).map(([s], i) => X.row(nr(i) + X.open(s, X.lines(1, { w: W - 28, h: level === 3 ? 53 : 56, write: s }), 'setn'), 8)).join('');
  const feil = X.grid(SLAG.map((s) => X.cream(X.row(X.small(s, H2 - 78) + `<div class="no-ans" data-dk-box data-no-box="1" data-lc-open="1" style="width:40px;height:34px"></div>`, 8), H2, 48, 'padding:0 14px;justify-content:space-between;')), 2, 6);
  if (level === 1) {
    h += X.sec('Hør på setningen. Skriv ordet som mangler.', () => S.slice(0, 4).map(([s, w], i) => { const [a, b] = s.split(new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'u')), q = (t) => (t.trim() || /^[.?!]$/.test(t) ? X.t(t.trim(), 22, { read: true }) : ''); return X.card(X.row(nr(i) + q(a) + X.open(w, X.lines(1, { w: Math.max(120, w.length * 20), h: 50, write: w }), 'setnhull:' + s) + q(b), 8), W, 74, 'padding:0 14px;'); }).join(''), { gap: 8 });
    h += X.sec('Les setningene. Sett strek under stumme bokstaver du finner.', () => { X.pushKey(`${X.page().sec}a`, X.nth(B.STUM, v)); return sjekk(['Jeg har lest alle.', 'Jeg fant minst én.'], 46); });
    h += X.sec('Velg en setning. Skriv den helt selv.', () => X.lines(2, { h: 56 }));
    h += X.sec('Tegn setningen.', () => X.draw('', 90), { grow: true });
  } else if (level === 2) {
    h += X.sec('Hør, og skriv hele setningen.', linjer, { gap: 6 });
    h += X.sec('Se på fasiten. Rett med en annen farge.', () => sjekk(['Jeg har rettet.', 'Alle setninger har tegn til slutt.'], 48));
    h += X.sec('Hva må du øve på? Skriv hvor mange ganger det ble feil.', () => feil);
    h += X.sec('Skriv ett ord du vil huske til neste gang.', () => X.lines(1, { h: 56 }));
  } else {
    h += X.sec('Hør, og skriv setningene.', linjer, { gap: 1 });
    h += X.sec('Rett selv. Skriv hvor mange ganger det ble feil.', () => feil);
    h += X.sec('Velg tre ord til øvelista di. Skriv dem.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 53 })).join(''), 8));
  }
  X.note('Dette er øving, ikke en prøve. La elevene høre setningen så mange ganger de trenger. Den som skriver to setninger godt, har gjort nok. Tallene er for eleven selv: De viser hva den skal øve på, og de sammenlignes ikke med andres.');
  return h;
}

const PAGES = {
  'G2-733': { fn: deler3, mode: 'deler3', short: 'begynnelse, hendelse, slutt', stage: 15, aim: 'Eleven finner begynnelse, hendelse og slutt i en fortelling og lager en slutt som henger sammen med resten.', hint: 'Fortell en kjent historie, og stopp midt i. Hva mangler?' },
  'G2-734': { fn: figur, mode: 'figur', short: 'en figur blir levende', stage: 15, aim: 'Eleven beskriver en figur med både utseende og væremåte.', hint: 'Lek: «Gå inn i klasserommet som en som er sjenert, vilter, trøtt.»' },
  'G2-735': { fn: plan, mode: 'plan', short: 'hvem, hvor, problem, løsning', stage: 15, aim: 'Eleven planlegger en fortelling med hvem, hvor, problem og løsning.', hint: 'Lag klassens plan på tavla først, og fortell den sammen.' },
  'G2-736': { fn: starte, mode: 'starte', short: 'en dag, plutselig, til slutt', stage: 15, aim: 'Eleven skriver en fortelling som henger sammen, ved hjelp av setningsstartere.', hint: 'Heng starterne opp, og la elevene samle flere fra bøker de leser.' },
  'G2-737': { fn: skrivesjekk, mode: 'skrivesjekk', short: 'sjekk teksten din', stage: 15, aim: 'Eleven leser gjennom en tekst, retter én ting om gangen og gir vennlig tilbakemelding.', hint: 'Vis hvordan du retter i din egen tekst på tavla, med feil og alt.' },
  'G2-722': { fn: jlyd, mode: 'jlyd', short: 'j, gj, hj og g', stage: 16, aim: 'Eleven skriver ord der j-lyden staves med j, gj, hj eller g.', hint: 'Lag fire hus på veggen, og flytt inn nye ord gjennom uka.' },
  'G2-176': { fn: hvord, mode: 'hvord', short: 'ord med hv', stage: 16, aim: 'Eleven skriver spørreord og andre ord med stum h foran v.', hint: 'Lek spørrelek: En sier svaret, og de andre finner spørsmålet.' },
  'G2-872': { fn: stumd, mode: 'stumd', short: 'stum d', stage: 17, aim: 'Eleven skriver ord med en d vi ikke hører.', hint: 'Spøk med ordene: Si «hun-d» med tydelig d når dere øver på å huske den.' },
  'G2-177': { fn: stumtg, mode: 'stumtg', short: 'stum t og g', stage: 17, aim: 'Eleven skriver den stumme t-en i huset og det og den stumme g-en i hyggelig og farlig.', hint: 'Pek på ting i rommet: et bord, bordet; et vindu, vinduet.' },
  'G2-178': { fn: eilyd, mode: 'eilyd', short: 'ei, eg og egn', stage: 17, aim: 'Eleven skriver ei-lyden med ei, eg eller egn.', hint: 'Skriv «jeg», «meg», «deg» og «seg» på fire kort, og lag setninger med dem.' },
  'G2-179': { fn: kortaa, mode: 'kortaa', short: 'når å skrives med o', stage: 17, aim: 'Eleven skriver kort å-lyd med o i vanlige ord og husker noen ord som er annerledes.', hint: 'La elevene sortere bildekort i to bunker: o og å.' },
  'G2-921': { fn: huskord, mode: 'huskord', short: 'småord å huske', stage: 17, aim: 'Eleven leser og skriver vanlige småord som er lette å skrive feil eller å blande.', hint: 'Let etter ordene i en bok dere leser sammen.' },
  'G2-180': { fn: setndiktat, mode: 'setndiktat', short: 'setningsdiktat', stage: 17, aim: 'Eleven skriver setninger etter diktat, retter selv og finner ut hva den må øve på.', hint: 'Si setningen med vanlig stemme, ikke stavelse for stavelse.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
