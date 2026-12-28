/**
 * _da-lit-2-sider-c.js: Danish 2. klasse: writing a story (G2-733 to G2-737), silent letters and sounds with more than one spelling (G2-722 j and
 * hj, G2-872 d, G2-921 small words, G2-176 hv, G2-177 g, G2-178 ej eg ig, G2-179 o and å, G2-180 dictation). Batch da-lit-2, 2026-12-28.
 * Words and texts: data/literacy/da-lit-2-skrive.js.
 */
'use strict';
const D = require('./_da-lit-2-deler.js');
const { X, W, T, esc, H2, pc, third, step, fri, tekst, bank, kolonner, velg, hull, hullskriv, skriv, farge, rett, valg, nummer, felt, linje, huskeliste, rowCard, wpick, sjekk, start, mix } = D;
const B = require('../../../data/literacy/da-lit-2-skrive.js');
const { hulord } = require('./_da-lit-2-sider-b.js');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const DEL3 = ['begyndelse', 'midte', 'slutning'];
const rut = (lab, h, w = W, o = {}) => X.cream(X.col(X.small(lab, w - 28, `font-weight:800;color:${T.teal}`) + (o.draw ? felt('', w - 28, h - 34) : X.lines(o.n || 1, { w: w - 28, h: o.lh || 48 })), 3), w, h, 'padding:4px 14px;');

/* ================================================================ G2-733 */
function deler3({ level, v }, rng) {
  const F = X.nth(B.DELER, v); let h = '';
  const hode = X.row([['begyndelse', 'Hvem er med? Hvor er de?'], ['midte', 'Hvad sker der?'], ['slutning', 'Hvordan går det?']].map(([a, b]) => X.cream(X.col(X.t(a, 19, { style: `color:${T.teal}` }) + X.small(b, third - 20, 'text-align:center'), 1, 'align-items:center'), third, 62, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    h += X.sec('En fortælling har tre dele.', () => hode);
    h += X.sec('Læs sætningerne. Hvilken del er det? Sæt ring om svaret.', () => { let o; do { o = mix(rng, [0, 1, 2]); } while (o.join('') === '012'); return X.card(X.row(pc(F.p, 74) + X.t(F.t, 23, { style: `color:${T.teal}` }), 16), W, 84, 'padding:0 18px;') + o.map((k) => X.card(X.col(X.t(F.d[k], 19) + X.pick(DEL3, k, { fs: 17, h: 34, gap: 10, calc: 'del:' + F.d[k] }), 6), W, 78, 'padding:0 16px;')).join(''); }, { gap: 7 });
    h += X.sec('Tegn de tre dele i den rigtige rækkefølge.', () => X.row([1, 2, 3].map((n) => X.col(X.small(DEL3[n - 1]) + felt('', third, 116), 3)).join(''), 8));
  } else if (level === 2) {
    h += X.sec('Læs begyndelsen og midten.', () => tekst(F.ny, { fs: 20 }));
    h += X.sec('Hvilken slutning passer? Sæt ring om den.', () => valg(rng, F.slutt[0], F.slutt[1], (v + 1) % 3, { calc: 'slutt:' + F.t, fs: 16 }));
    h += X.sec('Skriv slutningen på din egen måde.', () => X.lines(3, { h: 54 }));
    h += X.sec('Tegn slutningen.', () => X.draw('', 120), { grow: true });
  } else {
    h += X.sec('Vælg en af sætningerne, eller find selv på en.', () => X.cream(X.col(step(B.STARTER, v, 3, 3, 'sta').map((s) => X.t(s, 19)).join(''), 3), W, 92, 'padding:0 18px;'));
    h += X.sec('Tænk på de tre dele. Skriv kun stikord.', () => X.row(DEL3.map((s) => rut(s, 134, third, { n: 2, lh: 46 })).join(''), 8));
    h += X.sec('Skriv fortællingen.', () => X.lines(6, { h: 52 }));
  }
  X.note('Mange fortællinger stopper midt i det hele. Spørg: »Hvordan gik det?« På niveau 2 passer kun den slutning, der løser problemet; de andre sætninger kan være sande, men de slutter ikke fortællingen.');
  return h;
}

/* ================================================================ G2-734 */
function figur({ level, v }, rng) {
  const F = step(B.FOLK, v, 6, 2, 'fo'), TR = step(B.TREKK, v, 4, 2, 'tr'), N = X.nth(B.FIGUR, v); let h = '';
  if (level === 1) {
    h += X.sec('En sætning kan vise, hvordan nogen ser ud, eller hvordan nogen er.', () => X.row([['ser ud', 'Han har en rød hue på.'], ['er', 'Han hjælper altid til.']].map(([a, b]) => X.cream(X.row(X.t(a, 19, { style: `color:${T.teal}` }) + X.t(b, 18), 14), H2, 46, 'justify-content:center;')).join(''), 10));
    h += X.sec('Hvad fortæller sætningen? Sæt ring om svaret.', () => X.unpat(rng, F, (x) => x[1] === 'u').map(([s, k], i) => rowCard(i, `<div style="width:400px">${X.p(s, 400, 19, { lh: 24 })}</div>` + X.pick(['ser ud', 'er'], k === 'u' ? 0 : 1, { fs: 17, h: 34, minW: 58, gap: 8, calc: 'figur:' + s }), 48, W, 'justify-content:space-between')).join(''), { gap: 5 });
    h += X.sec(`Find på, hvordan ${N} ser ud. Tegn, og skriv en sætning.`, () => X.row(felt('', 200, 150) + X.lines(3, { w: W - 210, h: 50 }), 10));
  } else if (level === 2) {
    h += X.sec('Hvordan er de? Sæt ring om det ord, der passer.', () => { const pos = X.positions(rng, 4, 3); return TR.map(([s, r, x], i) => X.card(X.col(X.row(X.num(i) + X.p(s, W - 70, 18, { lh: 23 }), 8) + `<div style="padding-left:28px">${wpick(rng, r, x, pos[i], { fs: 17, h: 33, minW: 80, gap: 10, calc: 'trekk:' + s })}</div>`, 4), W, 76, 'padding:0 14px;')).join(''); }, { gap: 6 });
    h += X.sec('Vis, at nogen er venlig, uden at bruge ordet venlig. Hvad gør de?', () => X.lines(2, { h: 54 }));
    h += X.sec('Skriv om en, du kan lide, i en bog eller en film.', () => ['Navn', 'Ser ud', 'Er'].map((s) => linje(s, { lw: 74, h: 52 })).join(''), { gap: 2 });
  } else {
    h += X.sec('Lav en person til en fortælling. Tegn, og skriv.', () => X.row(felt('', 210, 210) + X.col(['Navn', 'Ser ud', 'Er', 'Kan lide'].map((s) => linje(s, { lw: 64, w: W - 222, h: 52 })).join(''), 2), 12));
    h += X.sec('Hvordan er personen? Her er nogle ord, du kan bruge.', () => X.cream(`<div style="display:flex;flex-wrap:wrap;gap:4px 26px;justify-content:center;width:${W - 30}px">${step(B.TREKKORD, v, 8, 8, 'trk').map((w) => X.t(w, 18)).join('')}</div>`, W, 66));
    h += X.sec('Skriv om personen. Vis med noget, personen gør, hvordan den er.', () => X.lines(5, { h: 53 }));
  }
  X.note('Vi skriver om tøj, hår, briller og den måde, nogen går på. Vi skriver ikke om, hvor tyk eller tynd nogen er. Vis i stedet for at sige: »Hun gav den sidste bolle væk« fortæller mere end »hun er venlig«.');
  return h;
}

/* ================================================================ G2-735 */
const PL = ['Hvem?', 'Hvor?', 'Problem', 'Løsning'];
function plan({ level, v }, rng) {
  const F = X.nth(B.PLAN, v); let h = '';
  if (level === 1) {
    h += X.sec('Læs fortællingen.', () => tekst(F.t, { p: F.p, sz: 84, fs: 20 }));
    h += X.sec('Hvad skal stå i planen? Sæt ring om svaret.', () => { const pos = X.positions(rng, 4, 3); return X.grid([F.hvem, F.hvor, F.prob, F.los].map((q, i) => X.card(X.col(X.t(PL[i], 18, { style: `color:${T.teal}` }) + wpick(rng, q[0], q.slice(1), pos[i], { fs: 16, h: 32, pad: 9, gap: 5, vertical: true, calc: 'plan:' + PL[i] + F.p, cls: 'no-pos' }), 4), H2, 152, 'padding:4px 12px;')), 2, 8); });
    h += X.sec('Lav en ny løsning. Tegn den.', () => X.draw('', 110), { grow: true });
  } else if (level === 2) {
    h += X.sec('Vælg hvem og hvor. Sæt ring om én af hver.', () => [step(B.HVEM, v, 3, 1, 'hv'), step(B.HVOR, v, 3, 1, 'ho')].map((l, i) => X.row(`<div style="width:62px">${X.t(PL[i], 18, { style: `color:${T.teal}` })}</div>` + l.map((s) => X.cream(X.t(s, 17), (W - 96) / 3, 42, 'justify-content:center;')).join(''), 8)).join(''), { gap: 6 });
    h += X.sec('Find på et problem og en løsning. Skriv.', () => ['Problem', 'Løsning'].map((s) => rut(s, 134, W, { n: 2, lh: 50 })).join(''), { gap: 8 });
    h += X.sec('Tegn det vigtigste billede i fortællingen.', () => X.draw('', 130), { grow: true });
    h += X.sec('Fortæl den til en anden, før du skriver.', () => sjekk(['Jeg har fortalt den.', 'Jeg har ændret noget.'], 44));
  } else {
    h += X.sec('Lav din plan. Brug stikord.', () => X.grid(PL.map((s) => rut(s, 112, H2, { n: 2, lh: 40 })), 2, 8) + X.small('Problem, for eksempel: ' + step(B.PROB, v, 3, 1, 'pr').join(', ')), { gap: 6 });
    h += X.sec('Skriv de første sætninger. Brug hvem og hvor fra planen.', () => X.lines(4, { h: 54 }));
    h += X.sec('Hvorfor passer løsningen til problemet?', () => start('Den passer, fordi', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  }
  X.note('En plan er kort. Stikord er nok; hele sætninger kommer, når eleven skriver. Det, der oftest mangler, er en løsning, som har noget med problemet at gøre. Spørg: »Hvad var der galt? Hvad hjalp?«');
  return h;
}

/* ================================================================ G2-736 */
const ST = ['En dag', 'Pludselig', 'Til sidst'];
function starte({ level, v }, rng) {
  const F = X.nth(B.STARTORD, v), G = X.nth(B.FORTELL, v + (level === 3 ? 2 : 0)); let h = '';
  if (level === 1) {
    h += X.sec('Hvilke ord passer først i sætningen? Sæt ring om dem.', () => X.card(X.row(pc(F.p, 78) + X.t('Læs sætningerne i rækkefølge fra 1 til 4.', 18, { read: false }), 16), W, 88, 'padding:0 18px;') + F.s.map(([a, s], i) => { const wr = i < 2 ? 'Til sidst' : F.s[0][0]; return X.card(X.row(`<span class="no-t" data-dk-box style="font-size:18px;line-height:24px;color:${T.teal};width:16px">${i + 1}</span>` + wpick(rng, a, [wr], [[0, 1, 1, 0], [1, 0, 0, 1], [0, 0, 1, 0], [1, 1, 0, 1], [0, 1, 0, 0]][(v - 1) % 5][i % 4], { fs: 17, h: 34, pad: 8, gap: 6, minW: 74, calc: 'starte:' + s }) + X.p(s, W - 262, 18, { lh: 23 }), 8), W, 58, 'padding:0 12px;'); }).join(''), { gap: 6 });
    h += X.sec(`Hvad sker der så? ${X.nth(B.PLUTSELIG, v)}`, () => start('Pludselig', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
    h += X.sec('Tegn det, der sker.', () => X.draw('', 100), { grow: true });
  } else if (level === 2) {
    h += X.sec('Fortæl til billedet. Skriv de tre sætninger færdige.', () => X.row(X.card(pc(G.p, 104), 180, 120, 'justify-content:center;') + X.cream(`<div style="display:flex;flex-wrap:wrap;gap:6px 24px;justify-content:center;width:${W - 230}px">${G.ord.map((w) => X.t(w, 20)).join('')}</div>`, W - 190, 120), 10) + ST.map((s) => start(s, { h: 54 }) + X.lines(1, { h: 54 })).join(''), { gap: 3 });
    h += X.sec('Læs for en anden. Hvad vil den anden vide mere om? Skriv det.', () => X.lines(1, { h: 54 }));
    h += X.sec('Find på en overskrift.', () => X.lines(1, { h: 54 }));
  } else {
    h += X.sec('Skriv en fortælling til billedet. Find på en god overskrift.', () => X.row(X.card(pc(G.p, 92), 150, 108, 'justify-content:center;') + X.cream(['En dag', 'Først', 'Pludselig', 'Til sidst'].map((w) => X.t(w, 20)).join(''), W - 160, 108, 'justify-content:space-around;'), 10) + X.lines(8, { h: 52 }), { gap: 5 });
    h += X.sec('Tjek din tekst.', () => huskeliste(['Den har en begyndelse, en midte og en slutning.', 'Hver sætning har stort bogstav og tegn.'], { h: 50 }));
  }
  X.note('De ord, sætningerne begynder med, er en hjælp, ikke et krav. Når eleven kan dem, prøver I andre: »Tidligt næste morgen …«, »Lige da …«, »Heldigvis …«. Efter de første ord kommer udsagnsordet: »Pludselig hører hun noget«, ikke »Pludselig hun hører«.');
  return h;
}

/* ================================================================ G2-737 */
const KIND = { stor: 'stort bogstav', tegn: 'punktum', dobbel: 'to ens' };
function skrivesjekk({ level, v }, rng) {
  const F = X.nth(B.SJEKK, v + (level === 2 ? 2 : 0)), feil = F.s.filter((x) => x[2]); let h = '';
  if (level === 1) {
    h += X.sec('Læs teksten. Tre sætninger har en fejl.', () => tekst(F.s.map((x) => x[0]), { t: F.t, fs: 21, lh: 33, numbers: true }));
    h += X.sec('Hvad mangler der? Sæt ring om svaret.', () => feil.map(([s, , k]) => X.card(X.row(X.small('linje ' + (F.s.findIndex((x) => x[0] === s) + 1), null, `font-weight:800;color:${T.teal};width:56px`) + X.pick(['stort bogstav', 'punktum', 'to ens bogstaver'], ['stor', 'tegn', 'dobbel'].indexOf(k), { fs: 17, h: 36, gap: 10, calc: 'mangler:' + s }), 14), W, 52, 'padding:0 14px;')).join(''), { gap: 6 });
    h += X.sec('Skriv de tre sætninger rigtigt.', () => feil.map(([, g]) => X.open(g, X.lines(1, { h: 54, write: g }), 'rettsetn')).join(''), { gap: 2 });
  } else if (level === 2) {
    h += X.sec('Ret teksten med en farve.', () => X.open(F.s.map((x) => x[1] || x[0]).join(' '), tekst(F.s.map((x) => x[0]), { t: F.t, fs: 21, lh: 36 }), 'rettekst'));
    h += X.sec(`Skriv tre sætninger om ${X.nth(B.SKRIVOM, v)}.`, () => X.lines(4, { h: 54 }));
    h += X.sec('Tjek din egen tekst. Sæt kryds, når du har set efter.', () => huskeliste(['stort bogstav først og i navne', 'punktum eller spørgsmålstegn', 'to ens efter en kort vokal', 'mellemrum mellem ordene'], { h: 44 }));
  } else {
    h += X.sec(`Skriv om ${X.nth(B.SKRIVOM, v)}.`, () => X.lines(5, { h: 53 }));
    h += X.sec('Læs din egen tekst tre gange. Ret én ting hver gang.', () => D.runder(['stort bogstav', 'punktum og spørgsmålstegn', 'to ens bogstaver']));
    h += X.sec('Byt tekst med en ven. Skriv til din ven.', () => linje('Jeg kan lide', { lw: 108, h: 54 }) + linje('Jeg vil vide', { lw: 108, h: 54 }), { gap: 2 });
    h += X.sec('Hvad vil du ændre? Skriv den nye sætning.', () => X.lines(2, { h: 53 }));
  }
  X.note('Bed eleven lede efter én ting ad gangen; så finder den mere. Vennen skriver først noget, den kan lide, og så et spørgsmål. Vennen retter ikke stavefejl.');
  return h;
}

/* ================================================================ G2-722 j and hj */
const JH = ['j', 'hj'];
function jlyd({ level, v }, rng) {
  const J = B.J, of = (w) => (/^hj/.test(w) ? 'hj' : 'j'); let h = '';
  const hode = X.row([['j', 'jul', 'De fleste ord har j.'], ['hj', 'hjem', 'h er stumt foran j.']].map(([a, w, s]) => X.cream(X.row(X.t(a, 27, { style: `color:${T.coral}` }) + X.t(w, 23) + X.small(s), 16), H2, 54, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    const P = Object.keys(B.JFEIL), it = X.unpat(rng, step(P.filter((w) => of(w) === 'j'), v, 3, 1, 'j1').concat(step(P.filter((w) => of(w) === 'hj'), v, 3, 1, 'j2')), (w) => of(w) === 'j');
    h += X.sec('To måder at skrive den samme lyd på. Sig ordene.', () => hode);
    h += X.sec('Hvordan staver vi ordet? Sæt ring om det.', () => velg(rng, it.map((w) => [w, w, [B.JFEIL[w]]]), { cols: 3, sz: 62, h: 118, calc: 'staves', fs: 16.5 }));
    const f = step(J.j.filter((w) => !it.includes(w)), v, 4, 2, 'jf').concat(step(J.hj.filter((w) => !it.includes(w)), v, 4, 2, 'jg'));
    h += X.sec('Farv j eller hj først i ordet.', () => farge(X.unpat(rng, f, (w) => of(w) === 'j').map((w) => [w, of(w)]), { cols: 4, h: 56, fs: 24 }));
    h += X.sec('Skriv to af ordene.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    const l = [step(J.j, v, 5, 2, 'j2j'), step(J.hj, v, 4, 2, 'j2h')], it = X.unpat(rng, l.flat(), (w) => of(w) === 'j');
    h += X.sec('Læs ordene. Alle har den samme lyd først.', () => X.grid(it.map((w) => X.cream(X.t(w, 21), (W - 32) / 5, 38, 'justify-content:center;')), 5, 6));
    h += X.sec('Skriv ordene i det rigtige hus.', () => kolonner(JH.map((k, i) => [k, l[i]]), 5, { h: 50 }));
    h += X.sec('Hvilket ord passer i sætningen? Sæt ring om det.', () => hull(rng, step(B.JSETN, v, 4, 2, 'js'), { calc: 'jset', h: 46 }), { gap: 6 });
  } else {
    const q = step(B.JS3, v, 4, 2, 'jt'), g = X.nth(B.JGJ, v);
    h += X.sec('Skriv det ord, der mangler. Er det j eller hj?', () => hullskriv(q, { calc: 'jset', h: 54, lw: 170 }) + X.cream(q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'da')).map((w) => X.t(w.replace(/^hj|^j/, '__'), 18, { read: false })).join(''), W, 42, 'justify-content:space-around;'), { gap: 6 });
    h += X.sec('To ord har gj: gjorde og gjort. Skriv det, der passer.', () => hullskriv([[g[0], g[1]], [g[2], g[3]]], { calc: 'gj', h: 54, lw: 170 }), { gap: 6 });
    h += X.sec('Her er ordene stavet forkert. Skriv dem rigtigt.', () => rett(step(fri(B.JRETT, q), v, 4, 2, 'jr')));
    h += X.sec('Skriv en sætning med to ord, der begynder med j eller hj.', () => X.lines(1, { h: 54 }));
  }
  X.note('Foran j er h stumt: hjem, hjul, hjælp. Der er kun få ord med hj, og de hører tit sammen i familier: hjem, hjemme, hjemmefra; hjælp, hjælpe, hjælpsom. Med gj skriver vi gjorde og gjort. Lad eleverne lære dem som en lille huskeliste.');
  return h;
}

/* ================================================================ G2-872 */
function stumd({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const S = step(B.STUMD.filter((w) => w !== 'hånd'), v, 5, 2, 'sd'), H = step(B.HORD.filter((w) => w !== 'drage'), v, 3, 1, 'hd');
    h += X.sec('Vi skriver d i hånd, men vi hører det ikke.', () => X.cream(X.row(pc('hånd', 54) + X.t('hånd', 30, { html: `hån<span style="color:${T.coral};opacity:.55">d</span>` }) + '<span style="width:40px"></span>' + pc('drage', 54) + X.t('drage', 30, { html: `<span style="${D.RM}">d</span>rage` }) + X.small('Her hører vi d.'), 14), W, 66, 'justify-content:center;'));
    h += X.sec('Sig ordet. Hører du d?', () => { const it = X.unpat(rng, S.concat(H), (w) => S.includes(w)); X.names(it); return X.grid(it.map((w) => X.card(X.row(pc(w, 54) + `<div style="width:112px">${X.t(w, 20)}</div>` + X.pick(['ja', 'nej'], S.includes(w) ? 1 : 0, { fs: 17, h: 34, minW: 42, gap: 6, calc: 'hord:' + w }), 8), H2, 66, 'padding:0 10px;')), 2, 6); });
    h += X.sec('Farv det stumme d.', () => farge(step(['kold', 'land', 'vind', 'ord', 'guld', 'ild', 'rund', 'vand', 'mand', 'vild'], v, 4, 3, 'sf').map((w) => [w, 'd']), { cols: 4, h: 58, fs: 26 }));
    h += X.sec('Skriv to af ordene med stumt d.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    const ds = step(B.DSETN.filter((x) => !['land', 'hånden', 'runde'].includes(x[1])), v, 4, 2, 'ds'), a = step(fri(B.DVALG, ds, 'land hånd rund'), v, 4, 1, 'dv'), b = step(fri(B.UTEND, ds), v, 2, 1, 'ue'), DF = B.DFAM.filter((x) => !['land', 'hånd'].includes(x[0]) && !ds.some((y) => y[1].startsWith(x[0])) && !a.some((y) => x[0] === y[0] || x[1].includes(y[0])));
    h += X.sec('Hvordan staver vi ordet? Pas på: Ikke alle har d.', () => velg(rng, X.unpat(rng, a.concat(b), (x) => a.includes(x)).map(([w, x]) => [w, w, [x]]), { sz: 58, h: 72, calc: 'staves' }));
    h += X.sec('Hvilket ord er rigtigt? Sæt ring om det.', () => hull(rng, ds, { calc: 'dset', h: 50 }), { gap: 6 });
    h += X.sec('Find ordet med stumt d i det lange ord. Skriv det.', () => X.grid(step(DF, v, 4, 2, 'df').map(([w, l]) => X.card(X.row(`<div style="width:112px">${X.t(l, 19)}</div>` + D.arrow + X.open(w, X.lines(1, { w: H2 - 184, h: 48, write: w }), 'dfam:' + l), 8), H2, 56, 'padding:0 12px;')), 2, 6));
  } else {
    const q = step(B.DS3, v, 5, 2, 'dt'); h += X.sec('Skriv det ord, der mangler. Husk det stumme d.', () => hullskriv(q.map(([s, r]) => [s, r]), { calc: 'dset', h: 54, lw: 160 }) + X.cream(q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'da')).map((w) => X.t(w.replace(/(?<=[nlr])d/, '_'), 19, { read: false })).join(''), W, 42, 'justify-content:space-around;'), { gap: 6 });
    h += X.sec('Lav et nyt ord. Skriv det i ét ord.', () => X.grid(step(B.DFAM.filter((x) => !q.some((y) => y[1].startsWith(x[0]))), v, 4, 2, 'dg').map(([w, l]) => { const r = l.slice(w.length), s = ['hund', 'and'].includes(w) ? 'e' : '', e = r.slice(s.length); return X.card(X.row(`<div style="width:134px">${X.t(`${w}${s && '(e)'} + ${e}`, 18)}</div>` + D.arrow + X.open(l, X.lines(1, { w: H2 - 206, h: 48, write: undefined }), 'dfam:' + l), 8), H2, 56, 'padding:0 12px;'); }), 2, 6));
    h += X.sec('Skriv to sætninger med ord, der har stumt d.', () => X.lines(3, { h: 49 }));
    X.note('Mellem ordene kommer der nogle gange et e: hund + hus = hundehus, and + dam = andedam. Sig ordet højt, og hør efter.');
  }
  X.note('Stumt d står tit efter n, l og r: hund, kold, bord. Efter en vokal er d ikke stumt, men blødt: rød, gade, mad. Sig til eleverne: »Vi skriver det, også når vi ikke hører det.« Når ordet bliver længere, kan man heller ikke høre det: hunden, kolde; ordbilledet skal øves.');
  return h;
}

/* ================================================================ G2-921 */
function huskord({ level, v }, rng) {
  const L = step(B.HUSK, level === 2 ? ((v + 1) % 5) + 1 : v, level === 3 ? 9 : 6, 3, 'hu'); let h = '';
  /** the other word comes from the words on the same sheet, so that the list above does not show which one is right */
  const annet = (x, i) => { const s = L.slice(0, 6), ok = [1, 2, 3, 4, 5].map((k) => s[(i + k) % 6]).filter((y) => !x[3].includes(y[0])); return ok[0][0]; };
  const riktig = ([w, , s]) => (s.startsWith('_') ? cap(w) : w);
  if (level === 1) {
    h += X.sec('Læs ordet. Se godt på de bogstaver, der har streg under.', () => X.grid(L.slice(0, 6).map(([w, b]) => { const at = w.indexOf(b); return X.cream(X.t(w, 27, { html: `${w.slice(0, at)}<span style="${D.RM}">${b}</span>${w.slice(at + b.length)}` }), third, 54, 'justify-content:center;'); }), 3, 6));
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => { const q = L.slice(0, 6), pos = X.positions(rng, 6, 2); return q.map((x, i) => rowCard(i, `<div style="width:370px;flex:1 0 auto">${X.p(x[2].replace('_', '____'), 370, 19, { lh: 24 })}</div>` + wpick(rng, riktig(x), [x[2].startsWith('_') ? cap(annet(x, i)) : annet(x, i)], pos[i], { fs: 18, h: 36, minW: 70, calc: 'husk:' + x[2] }), 50, W, 'justify-content:space-between')).join(''); }, { gap: 6 });
    h += X.sec('Skriv de to ord, du synes er sværest.', () => X.row(X.lines(1, { w: H2, h: 54 }) + X.lines(1, { w: H2, h: 54 }), 10));
  } else if (level === 2) {
    h += X.sec('Læs, dæk til, skriv og tjek.', () => X.row(['læs', 'skriv', 'skriv igen'].map((s, i) => `<div style="width:${i ? (W - 150) / 2 - 8 : 134}px">${X.small(s, null, `font-weight:800;color:${T.teal}`)}</div>`).join(''), 8) + L.slice(0, 6).map(([w]) => X.row(`<div style="width:134px">${X.t(w, 23)}</div>` + [0, 1].map(() => X.lines(1, { w: (W - 150) / 2 - 8, h: 52 })).join(''), 8)).join(''), { gap: 3 });
    h += X.sec('Skriv det ord, der mangler. Brug ordene ovenfor.', () => { const q = L.slice(0, 3); return hullskriv(q.map((x) => [x[2], riktig(x)]), { calc: 'husk', h: 54, lw: 170 }); }, { gap: 6 });
    h += X.sec('Hvilket ord var sværest? Lav en remse eller en tegning.', () => X.draw('', 90), { grow: true });
  } else {
    const q = L.slice(0, 4); h += X.sec('Hvilket ord mangler? Tænk selv.', () => hullskriv(q.map((x) => [x[2], riktig(x)]), { calc: 'husk', h: 54, lw: 170 }) + X.small('Første bogstav: ' + q.map((x, i) => `${i + 1} ${riktig(x)[0]}`).join(' · ')), { gap: 5 });
    h += X.sec('Fem ord har gemt sig. Skriv dem med mellemrum.', () => { const w = L.slice(4, 9).map((x) => x[0]); return X.cream(X.t(w.join(''), 23, { read: false, style: 'letter-spacing:1px' }), W, 48, 'justify-content:center;') + X.open(w.join(' '), X.lines(2, { h: 54 }), 'gjemt'); }, { gap: 4 });
    h += X.sec('Skriv en lille tekst. Brug mindst fire af ordene.', () => X.lines(4, { h: 54 }));
  }
  X.note('Nogle af ordene skrives ikke, som de lyder (meget, noget, også). Andre er lette at blande sammen: noget om ting, nogle om flere; ville i går og vil i dag. Vi møder dem hele tiden. Tag to eller tre ad gangen, og hæng dem op dér, hvor eleverne skriver.');
  return h;
}

/* ================================================================ G2-176 hv */
function hvord({ level, v }, rng) {
  let h = ''; const S = step(B.HVSP, v, 8, 3, 'hs');
  if (level === 1) {
    const ex = X.nth(B.HV, v), a = step(B.HV.filter((w) => w !== ex), v, 3, 1, 'ha'), b = step(B.V.filter((w) => w !== 'vante'), v, 3, 1, 'hb');
    h += X.sec('h er stumt foran v. Sig ordene.', () => X.cream(X.row(pc(ex, 58) + X.t(ex, 28, { html: `<span style="color:${T.coral};opacity:.55">h</span>${ex.slice(1)}` }) + '<span style="width:50px"></span>' + pc('vante', 54) + X.t('vante', 28), 14), W, 70, 'justify-content:center;'));
    h += X.sec('Hvordan staver vi ordet? Sæt ring om det.', () => velg(rng, X.unpat(rng, a.concat(b), (w) => a.includes(w)).map((w) => [w, w, [B.HVFEIL[w]]]), { sz: 48, h: 84, calc: 'staves', fs: 17 }));
    h += X.sec('Alle spørgeordene har hv. Farv hv.', () => farge(['hvad', 'hvem', 'hvor', 'hvordan'].map((w) => [w, 'hv']), { cols: 4, h: 54, fs: 25 }));
    h += X.sec('Skriv et spørgsmål til en ven.', () => start('Hvor', { h: 54 }) + X.lines(1, { h: 54 }), { gap: 3 });
  } else if (level === 2) {
    const q = X.unpat(rng, S, (x) => x[1] === 'Hvor'); h += X.sec('Læs svaret. Skriv det spørgeord, der mangler.', () => bank([...new Set(q.map((x) => x[1]))].sort((a, b) => a.localeCompare(b, 'da'))) + q.map(([s, r, a], i) => X.card(X.row(X.num(i) + X.open(r, X.lines(1, { w: 150, h: 46, write: r }), 'hvsp:' + s) + `<div style="width:206px">${X.t(s.slice(2), 19)}</div>` + X.t(a, 18, { style: `color:${T.teal}` }), 10), W, 54, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Skriv et spørgsmål om is.', () => start(X.nth(['Hvilken', 'Hvem', 'Hvor', 'Hvad', 'Hvorfor'], v), { h: 54 }));
  } else {
    const o = step(B.HVUT, v, 4, 2, 'hu'), q = S.slice(0, 2); h += X.sec('Skriv det ord, der mangler. Er det hv eller kun v?', () => hullskriv(o.map(([s, r]) => [s, r]), { calc: 'hvut', h: 52, lw: 160 }) + X.cream(o.map((x) => x[1]).slice().sort((a, b) => a.length - b.length || a.localeCompare(b, 'da')).map((w) => X.t(w.replace(/^hv?|^v/, '__'), 18, { read: false })).join(''), W, 40, 'justify-content:space-around;'), { gap: 5 });
    h += X.sec('Skriv spørgeordet. Svaret hjælper dig.', () => q.map(([s, r, a], i) => X.card(X.row(X.num(i) + X.open(r, X.lines(1, { w: 150, h: 46, write: r }), 'hvsp:' + s) + `<div style="width:206px">${X.t(s.slice(2), 19)}</div>` + X.t(a, 18, { style: `color:${T.teal}` }), 10), W, 54, 'padding:0 12px;')).join(''), { gap: 5 });
    h += X.sec('Skriv to spørgsmål til en, der er god til noget.', () => X.lines(3, { h: 53 }));
  }
  X.note('»Hver«, »vejr« og »vær« lyder næsten ens. Sætningen viser, hvilket ord det er. Nogle steder i landet kan man endnu høre h\'et i hvem og hvad; de fleste steder er det stumt.');
  return h;
}

/* ================================================================ G2-177 g we do not hear as g */
const stumG = (w) => { const i = w.lastIndexOf('g'); return `${esc(w.slice(0, i))}<span style="color:${T.coral};opacity:.55">g</span>${esc(w.slice(i + 1))}`; };
function stumtg({ level, v }, rng) {
  const IG = step(level === 1 ? B.IG.filter((x) => x[0] !== 'farlig') : B.IG, v, 6, 3, 'ig'); let h = '';
  const hode = X.row([['pige', 'Vi skriver g, men vi hører ikke g som i gås.'], ['farlig', 'Vi skriver g, men vi siger »farli«.']].map(([w, s]) => X.cream(X.row(X.t(w, 25, { html: stumG(w) }) + X.small(s, 200), 14), H2, 62, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    const P = step(B.GORD.filter((x) => x[0] !== 'pige'), v, 3, 1, 'gp');
    h += X.sec('Et g, vi ikke hører, midt i ordet eller sidst.', () => hode);
    h += X.sec('Farv det stumme g.', () => farge(X.unpat(rng, step(B.GMIDT.filter((w) => w !== 'pige' && !P.some((x) => x[0] === w)), v, 3, 2, 'gm').concat(IG.slice(3, 6).map((x) => x[0])), (w) => /g$/.test(w)).map((w) => [w, 'g']), { cols: 3, h: 60, fs: 25 }));
    h += X.sec('Hvordan staver vi ordet? Sæt ring om det.', () => velg(rng, P.map(([w, x]) => [w, w, [x]]), { cols: 3, sz: 62, h: 116, calc: 'staves', fs: 19 }));
    h += X.sec('Hvilket ord passer? Sæt ring om det.', () => { const q = IG.slice(0, 3), pos = X.positions(rng, 3, 2); return q.map((x, i) => rowCard(i, `<div style="width:370px;flex:1 0 auto">${X.p(x[1].replace('_', '____'), 370, 18, { lh: 23 })}</div>` + wpick(rng, x[0], [x[2]], pos[i], { fs: 18, h: 36, minW: 80, calc: 'ig:' + x[1] }), 54, W, 'justify-content:space-between')).join(''); }, { gap: 6 });
  } else if (level === 2) {
    h += X.sec('Lav et ord, der ender på -ig. Skriv det.', () => X.grid(step(B.IGLAV, v, 4, 2, 'il').map(([a, b]) => X.card(X.row(`<div style="width:104px">${X.t(a, 21)}</div>` + D.arrow + X.open(b, X.lines(1, { w: H2 - 176, h: 50, write: b }), 'iglav:' + a), 8), H2, 62, 'padding:0 12px;')), 2, 6) + X.small('Nogle ord får -lig: ven → venlig'), { gap: 5 });
    const q = IG.slice(0, 5); h += X.sec('Skriv det ord, der mangler. Brug hvert ord én gang.', () => bank(q.map((x) => x[0]).slice().sort((a, b) => a.localeCompare(b, 'da')), { fs: 18, h: 42 }) + hullskriv(q.map((x) => [x[1], x[0]]), { calc: 'ig', h: 52, lw: 150 }), { gap: 5 });
    h += X.sec('Hvad er farligt? Skriv en sætning.', () => X.lines(1, { h: 54 }));
  } else {
    const q = X.unpat(rng, step(B.GSETN, v, 4, 2, 'gs').concat(IG.slice(0, 2).map((x) => [x[1], x[0]])), (x) => /g$/.test(x[1]));
    h += X.sec('Skriv det ord, der mangler. Husk det stumme g.', () => hullskriv(q, { calc: 'stum', h: 52, lw: 150 }) + X.cream(`<div style="display:flex;flex-wrap:wrap;gap:0 22px;justify-content:center;width:${W - 24}px">${q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'da')).map((w) => { const i = w.lastIndexOf('g'); return X.t(w.slice(0, i) + '_' + w.slice(i + 1), 18, { read: false }); }).join('')}</div>`, W, 42), { gap: 5 });
    h += X.sec('Alle fire mangler et g. Skriv dem rigtigt.', () => rett(step(fri(B.GRETT, q, 'pige farlig'), v, 4, 2, 'sr')));
    h += X.sec('Det har et stumt t. Skriv en sætning, der begynder med Det.', () => X.lines(1, { h: 54 }));
  }
  X.note('Midt i ordet bliver g tit stumt eller lyder som j eller v: pige, uge, kage, bage, krage. Sidst i ord på -ig er g stumt: vigtig, færdig. I »det« er t stumt. I huset og bordet skriver vi også t, men dér siger vi et blødt d.');
  return h;
}

/* ================================================================ G2-178 ej, eg, ig */
function eilyd({ level, v }, rng) {
  const E = B.EI, H = ['ej', 'eg', 'ig'], of = (w) => H.find((k) => E[k].includes(w)); let h = '';
  const mark = (w) => { const k = of(w), i = w.indexOf(k); return `${w.slice(0, i)}<span style="${D.RM}">${k}</span>${w.slice(i + k.length)}`; };
  const hode = X.row([['ej', 'nej'], ['eg', 'jeg'], ['ig', 'mig']].map(([k, w]) => X.cream(X.row(X.t(k, 25, { style: `color:${T.coral}` }) + X.t(w, 25, { html: mark(w) }), 22), third, 50, 'justify-content:center;')).join(''), 8);
  if (level === 1) {
    const it = X.unpat(rng, step(E.ej.filter((w) => w !== 'nej'), v, 4, 2, 'e1').concat(step(E.eg.filter((w) => w !== 'jeg'), v, 3, 2, 'e2'), ['dig', 'sig']), (w) => of(w) === 'ej'), pics = step(['spejl', 'sejlbåd', 'regnbue', 'haj', 'regnjakke'], v, 3, 1, 'ep');
    h += X.sec('Lyden i nej kan skrives på flere måder. Læs ordene.', () => hode);
    h += X.sec('Sæt ring om ej, eg eller ig i ordet.', () => X.grid(it.map((w) => X.card(X.open(`${w}: ${of(w)}`, X.t(w, 26, { style: 'letter-spacing:3px' }), 'ej:' + w), third, 50, 'justify-content:center;')), 3, 6));
    h += X.sec('Skriv ordene i det rigtige hus.', () => kolonner(H.map((k) => [k, it.filter((w) => of(w) === k)]), 4, { h: 49 }));
    h += X.sec('Hvad er der på billedet? Sæt ring om ordet.', () => X.grid(pics.map((w, i) => X.card(X.col(pc(w, 52) + wpick(rng, w, [pics[(i + 1) % 3]], (i + v) % 2, { fs: 17, h: 32, pad: 7, gap: 5, calc: 'billede:' + w }), 3, 'align-items:center'), third, 96, 'justify-content:center;')), 3, 6));
    X.note('Haj og maj har den samme lyd, men de skrives med aj. Der er kun få ord med aj.');
  } else if (level === 2) {
    const q = X.unpat(rng, step(B.EISETN.filter((x) => !['nej', 'jeg', 'mig'].includes(x[1].toLowerCase())), v, 7, 3, 'es'), (x) => x[3] === 'ej'), pos = X.positions(rng, 7, 3);
    h += X.sec('Tre måder at skrive den samme lyd på.', () => hode);
    h += X.sec('Hvad mangler i ordet? Sæt ring om det.', () => q.map(([s, r, g, k], i) => { const f = s.replace('_', g.replace('_', '___')); return rowCard(i, `<div style="width:350px">${X.p(f, 350, 19, { lh: 24 })}</div>` + X.pick(X.place(rng, k, H.filter((x) => x !== k), pos[i]).opts, pos[i], { fs: 18, h: 34, minW: 50, gap: 8, calc: 'ejg:' + r }), 48, W, 'justify-content:space-between'); }).join(''), { gap: 5 });
    h += X.sec('Skriv tre af ordene.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 54 })).join(''), 8));
  } else {
    const q = X.unpat(rng, step(B.EISETN.filter((x) => x[1] !== 'mig'), v, 5, 2, 'et'), (x) => x[3] === 'ej').concat([B.EISETN.find((x) => x[1] === 'mig'), B.MAJ]);
    h += X.sec('Skriv hele ordet. Alle har den samme lyd.', () => q.map(([s, r, g], i) => rowCard(i % 8, `<div style="width:370px">${X.p(s.replace('_', g.replace('_', '___')), 370, 19, { lh: 24 })}</div>` + X.open(r, X.lines(1, { w: 176, h: 45, write: r }), 'ejskriv:' + r), 50, W, 'justify-content:space-between')).join(''), { gap: 5 });
    h += X.sec('Hvad er forskellen på mig og maj? Skriv en sætning med hvert ord.', () => X.lines(2, { h: 53 }));
    h += X.sec('Skriv om en dag med regn.', () => X.lines(2, { h: 53 }));
  }
  X.note('jeg, mig, dig og sig er små ord, vi bruger hele tiden; de læres som hele ord. eg står i ord som regn, tegne og leg, hvor man kan huske familien: regne, regning, regnede. Resten skrives med ej.');
  return h;
}

/* ================================================================ G2-179 short å spelled o */
function kortaa({ level, v }, rng) {
  let h = ''; const mod = ['sok', 'klokke', 'også', ...(level < 3 ? ['sommerfugl'] : []), ...(level === 1 ? ['båd'] : [])], O = step(B.OAA.filter((w) => !mod.includes(w)), v, 5, 2, 'oo'), A = step(B.AA.filter((w) => !mod.includes(w)), v, level === 1 ? 3 : 4, 2, 'aa'), it = X.unpat(rng, O.concat(A.slice(0, 3)), (w) => O.includes(w)), par = (w) => [w, w, [B.OFEIL[w]]];
  const regel = X.row([['sok', 'o', 'kort lyd: tit o'], ['båd', 'å', 'lang lyd: tit å']].map(([w, k, s]) => X.cream(X.row(pc(w, 44) + X.t(w, 26, { html: w.replace(k, `<span style="${D.RM}">${k}</span>`) }) + X.small(s), 12), H2, 58, 'justify-content:center;')).join(''), 10);
  if (level === 1) {
    h += X.sec('Vi hører å i begge ord, men vi skriver det på to måder.', () => regel);
    h += X.sec('o eller å? Sæt ring om det rigtige ord.', () => velg(rng, it.map(par), { sz: 60, h: 76, calc: 'staves', fs: 20 }));
    h += X.sec('Skriv de ord, der har o.', () => X.grid([0, 1, 2, 3].map(() => X.lines(1, { w: H2, h: 52 })), 2, 4)); X.pushKey(`${X.page().sec}a`, it.filter((w) => O.includes(w)).join(', '));
  } else if (level === 2) {
    h += X.sec('Skriv o eller å.', () => { X.names(it); return X.grid(it.concat(A[3]).map((w) => { const c = O.includes(w) ? 'o' : 'å'; return X.card(X.row(pc(w, 52) + hulord(w.replace(c, '_'), c, { fs: 24, w: 42 }), 10), third, 70, 'padding:0 8px;'); }), 3, 6); });
    const q = step(B.OHUSK, v, 6, 3, 'oh'); h += X.sec('De her ord skal vi huske. Læs, dæk til, og skriv.', () => X.grid(q.map((w) => X.row(`<div style="width:66px">${X.t(w, 22)}</div>` + X.lines(1, { w: H2 - 76, h: 50 }), 10)), 2, 4));
    h += X.sec('Hvilke har en å-lyd, som vi skriver med o? Skriv to.', () => { X.pushKey(`${X.page().sec}a`, q.filter((w) => /^[^å]*o/.test(w) && w !== 'når').join(', ')); return X.row(X.lines(1, { w: H2, h: 52 }) + X.lines(1, { w: H2, h: 52 }), 10); });
  } else {
    const q = step(B.OSETN.filter((x) => x[1] !== 'også'), v, 5, 2, 'os'); h += X.sec('Skriv det ord, der mangler: o eller å?', () => hullskriv(q, { calc: 'oset', h: 52, lw: 160 }) + X.cream(q.map((x) => x[1]).slice().sort((a, b) => a.localeCompare(b, 'da')).map((w) => X.t(w.replace(/[oå]/i, '_'), 18, { read: false })).join(''), W, 42, 'justify-content:space-around;'), { gap: 5 });
    h += X.sec('Her er ordene stavet forkert. Skriv dem rigtigt.', () => rett(step(fri(B.ORETT, q, 'sok klokke også'), v, 4, 2, 'or')));
    h += X.sec('Skriv en sætning med to af ordene.', () => X.lines(2, { h: 53 }));
  }
  X.note('En kort å-lyd skrives som regel med o: sok, klokke, komme. Nogle ord har alligevel å, for eksempel hånd, måtte og sådan, og i ord som tog, sove, over og bog glider å-lyden over i en ny lyd. Dem skal vi huske.');
  return h;
}

/* ================================================================ G2-180 dictation */
const SLAG = ['stort bogstav', 'stumt bogstav', 'dobbeltkonsonant', 'en anden fejl'];
function setndiktat({ level, v }) {
  const S = X.nth(B.SETN, v), n = level === 3 ? 6 : 4; let h = '';
  X.readAloud('Læs hele sætningen, så del for del, og til sidst hele sætningen en gang til', S.slice(0, n).map((s, i) => `${i + 1}. ${s[0]}`).join('\n'));
  const nr = (i) => `<span class="no-t" data-dk-box style="font-size:19px;line-height:24px;color:${T.teal};width:18px">${i + 1}</span>`;
  const linjer = () => S.slice(0, n).map(([s], i) => X.row(nr(i) + X.open(s, X.lines(1, { w: W - 28, h: level === 3 ? 53 : 56, write: s }), 'setn'), 8)).join('');
  const feil = X.grid(SLAG.map((s) => X.cream(X.row(X.small(s, H2 - 78) + `<div class="no-ans" data-dk-box data-no-box="1" data-lc-open="1" style="width:40px;height:34px"></div>`, 8), H2, 48, 'padding:0 14px;justify-content:space-between;')), 2, 6);
  if (level === 1) {
    h += X.sec('Hør sætningen. Skriv det ord, der mangler.', () => S.slice(0, 4).map(([s, w], i) => { const [a, b] = s.split(new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'u')), q = (t) => (t.trim() || /^[.?!]$/.test(t) ? X.t(t.trim(), 22, { read: true }) : ''); return X.card(X.row(nr(i) + q(a) + X.open(w, X.lines(1, { w: Math.max(120, w.length * 20), h: 50, write: w }), 'setnhull:' + s) + q(b), 8), W, 74, 'padding:0 14px;'); }).join(''), { gap: 8 });
    h += X.sec('Læs sætningerne. Sæt streg under de stumme bogstaver, du finder.', () => { X.pushKey(`${X.page().sec}a`, X.nth(B.STUM, v)); return sjekk(['Jeg har læst alle.', 'Jeg fandt mindst ét.'], 46); });
    h += X.sec('Vælg en sætning. Skriv den helt selv.', () => X.lines(2, { h: 56 }));
    h += X.sec('Tegn sætningen.', () => X.draw('', 90), { grow: true });
  } else if (level === 2) {
    h += X.sec('Hør, og skriv hele sætningen.', linjer, { gap: 6 });
    h += X.sec('Se på facit. Ret med en anden farve.', () => sjekk(['Jeg har rettet.', 'Alle sætninger har et tegn til sidst.'], 48));
    h += X.sec('Hvad skal du øve? Skriv, hvor mange fejl der er af hver slags.', () => feil);
    h += X.sec('Skriv et ord, du vil huske til næste gang.', () => X.lines(1, { h: 56 }));
  } else {
    h += X.sec('Hør, og skriv sætningerne.', linjer, { gap: 1 });
    h += X.sec('Ret selv. Skriv, hvor mange fejl der er af hver slags.', () => feil);
    h += X.sec('Vælg tre ord til din øveliste. Skriv dem.', () => X.row([0, 1, 2].map(() => X.lines(1, { w: third, h: 53 })).join(''), 8));
  }
  X.note('Det er øvelse, ikke en prøve. Lad eleverne høre sætningen så mange gange, de har brug for. Den, der skriver to sætninger godt, har gjort nok. Tallene er til eleven selv: De viser, hvad den skal øve, og de sammenlignes ikke med andres.');
  return h;
}

const PAGES = {
  'G2-733': { fn: deler3, mode: 'deler3', short: 'begyndelse, midte og slutning', stage: 17, aim: 'Eleven finder begyndelse, midte og slutning i en fortælling og laver en slutning, der hænger sammen med resten.', hint: 'Fortæl en historie, alle kender, og stop midt i den. Hvad mangler?' },
  'G2-734': { fn: figur, mode: 'figur', short: 'en person bliver levende', stage: 17, aim: 'Eleven beskriver en person i en fortælling, både hvordan den ser ud, og hvordan den er.', hint: 'Leg: »Gå ind i klassen som en, der er genert, vild, træt.«' },
  'G2-735': { fn: plan, mode: 'plan', short: 'hvem, hvor, problem og løsning', stage: 17, aim: 'Eleven planlægger en fortælling med hvem, hvor, problem og løsning.', hint: 'Lav klassens plan på tavlen først, og fortæl den sammen.' },
  'G2-736': { fn: starte, mode: 'starte', short: 'en dag, pludselig, til sidst', stage: 17, aim: 'Eleven skriver en fortælling, der hænger sammen, med ord som en dag, pludselig og til sidst.', hint: 'Hæng ordene op, og lad eleverne samle flere fra de bøger, de læser.' },
  'G2-737': { fn: skrivesjekk, mode: 'skrivesjekk', short: 'tjek din tekst', stage: 17, aim: 'Eleven læser sin tekst igennem, retter én ting ad gangen og giver venlig respons.', hint: 'Vis på tavlen, hvordan du retter i din egen tekst, med fejl og det hele.' },
  'G2-722': { fn: jlyd, mode: 'jlyd', short: 'j eller hj', stage: 15, aim: 'Eleven skriver ord, der begynder med j-lyd, med j eller med hj.', hint: 'Lav to huse på væggen, og flyt nye ord ind i løbet af ugen.' },
  'G2-176': { fn: hvord, mode: 'hvord', short: 'ord med hv', stage: 15, aim: 'Eleven skriver spørgeord og andre ord med stumt h foran v.', hint: 'Leg: Én siger svaret, og de andre finder spørgsmålet.' },
  'G2-872': { fn: stumd, mode: 'stumd', short: 'stumt d', stage: 15, aim: 'Eleven skriver ord med et d, vi ikke hører.', hint: 'Lav sjov med ordene: Sig »hun-d« med tydeligt d, når I øver jer i at huske det.' },
  'G2-177': { fn: stumtg, mode: 'stumtg', short: 'stumt g', stage: 15, aim: 'Eleven skriver det g, vi ikke hører, i ord som pige, uge, farlig og vigtig.', hint: 'Klap ordet pige: pi-ge. Hvad skriver vi, som vi ikke hører?' },
  'G2-178': { fn: eilyd, mode: 'eilyd', short: 'ej, eg og ig', stage: 16, aim: 'Eleven skriver lyden i nej med ej, eg eller ig.', hint: 'Skriv »jeg«, »mig«, »dig« og »sig« på fire kort, og lav sætninger med dem.' },
  'G2-179': { fn: kortaa, mode: 'kortaa', short: 'når å-lyden skrives med o', stage: 16, aim: 'Eleven skriver den korte å-lyd med o i almindelige ord og husker nogle ord, der er anderledes.', hint: 'Lad eleverne lægge billedkort i to bunker: o og å.' },
  'G2-921': { fn: huskord, mode: 'huskord', short: 'små ord at huske', stage: 16, aim: 'Eleven læser og skriver almindelige små ord, der er lette at stave forkert eller blande sammen.', hint: 'Led efter ordene i en bog, I læser sammen.' },
  'G2-180': { fn: setndiktat, mode: 'setndiktat', short: 'diktat med hele sætninger', stage: 15, aim: 'Eleven skriver sætninger efter diktat, retter selv og finder ud af, hvad den skal øve.', hint: 'Sig sætningen med almindelig stemme, ikke stavelse for stavelse.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
