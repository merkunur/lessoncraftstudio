/**
 * _da-lit-3-sider-c.js: Danish 3. klasse pages of the units »Små ord, der driller« and »Retskrivning: ord, man skal tænke over«
 * (Batch da-lit-3, 2026-12-28).
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2, P, pc } = D;
const R = require('../../../data/literacy/da-lit-3-ret.js');
const EGNE = 'Eleven vælger selv.', EGNEORD = 'Eleven samler egne ord.';
const n = (bank, level, v, k, salt, o = {}) => D.velg(bank, level, v, k, salt, { fritt: true, ...o });
/** k entries of each kind, never one kind three times in a row */
const lige = (rng, bank, key, level, v, ks, salt) => X.unpat(rng, Object.keys(ks).flatMap((x) => n(bank.filter((b) => String(key(b)) === x), level, v, ks[x], salt + x)), (b) => (Object.keys(ks).length === 2 ? String(key(b)) === Object.keys(ks)[0] : String(key(b))));
/** the bank without what level 1 of the same copy uses */
const uden1 = (bank, key, v, ks, salt) => { const b = Object.keys(ks).flatMap((x) => n(bank.filter((y) => String(key(y)) === x), 1, v, ks[x], salt + x)); return bank.filter((y) => !b.includes(y)); };
const antal = (a) => D.fejl(a).par.length;
const lille = (s) => s.toLowerCase();

/* ---------------------------------------------------------------- small words */
function sin({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('Det er hans eller hendes *egen*: sin, sit, sine      Det er *en andens*: hans, hendes');
  if (level === 1) {
    const L = lige(rng, R.SIN, (s) => /^si/.test(s[1]), 1, v, { true: 4, false: 3 }, 's');
    h += X.sec('Hvis ting er det? Sæt ring om det ord, der passer.', () => bok() + D.rad(rng, L.map((s) => [s[0], s[1], [s[2]]]), { calc: 'sin', fs: 16, qs: 17 }));
    h += X.sec('Skriv en sætning med »sin«.', () => D.apen('for eksempel: Ida henter sin cykel.', X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Er der én eller flere, der ejer det? Sæt ring om ordet.', () => D.regel('Én ejer: sin, sit, sine      To eller flere ejere: *deres*') + D.rad(rng, lige(rng, R.DERES, (s) => s[1] === 'deres', 2, v, { true: 3, false: 2 }, 'd').map((s) => [s[0], s[1], [s[2]]]), { calc: 'deres', fs: 16, qs: 17 }));
    h += X.sec('Skriv sin, sit, sine, hans eller hendes.', () => D.skrivrad(n(uden1(R.SIN, (s) => /^si/.test(s[1]), v, { true: 4, false: 3 }, 's'), 2, v, 4, 's').map((s) => [s[0], s[1]]), { lw: 120, calc: 'sin' }));
  } else {
    const t = R.SINT[(v - 1) % 5];
    h += X.sec('Læs historien. Skriv det ord, der mangler.', () => D.regel('sin  sit  sine  hans  hendes  deres'.replace(/ {2}/g, ' – ')) + D.hultekst(t[0], t[1], { calc: `sin3:${(v - 1) % 5}` }));
    h += X.sec('Skriv to sætninger om en person og hans eller hendes ting: en med sin, sit eller sine og en med hans eller hendes.', () => D.apen('for eksempel: Bo tager sin hue. Eva låner hans hue.', X.lines(2)));
    h += X.sec('Forklar forskellen: »Emil kysser sin mor« og »Emil kysser hans mor«.', () => D.apen('Sin mor er Emils egen mor. Hans mor er en anden drengs mor.', X.lines(2), 'forskel'));
  }
  X.note('Spørg hver gang: Hvem gør det? Er det også den person, der ejer tingen? Så er det sin, sit eller sine. Med to eller flere ejere er det altid deres.');
  return h;
}
function dem({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('Kan man sige *vi*, skal der stå *de*.      Kan man sige *os*, skal der stå *dem*.');
  if (level === 1) {
    h += X.sec('Prøv med »vi« og »os«. Hvilket ord passer?', () => bok() + D.rad(rng, lige(rng, R.DEM, (s) => lille(s[1]), 1, v, { de: 4, dem: 3 }, 'd').map((s) => [s[0], s[1], [/^D/.test(s[1]) ? 'Dem' : s[1] === 'de' ? 'dem' : 'de']]), { calc: 'dem' }));
    h += X.sec('Skriv en sætning med »de«.', () => D.apen('for eksempel: De spiser is.', X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv »de« eller »dem«.', () => bok() + D.skrivrad(lige(rng, uden1(R.DEM, (s) => lille(s[1]), v, { de: 4, dem: 3 }, 'd'), (s) => lille(s[1]), 2, v, { de: 3, dem: 3 }, 'd').map((s) => [s[0], s[1]]), { lw: 120, calc: 'dem' }));
    h += X.sec('Skriv sætningen igen med »de« eller »dem« i stedet for navnene.', () => { const a = [['Ida og Bo bager. Jeg hjælper Ida og Bo.', 'De bager. Jeg hjælper dem.'], ['Anna og Per løber. Hunden følger Anna og Per.', 'De løber. Hunden følger dem.'], ['Mor og far synger. Naboen hører mor og far.', 'De synger. Naboen hører dem.'], ['Liv og Emil gemmer sig. Jeg finder Liv og Emil.', 'De gemmer sig. Jeg finder dem.'], ['Bo og Eva taber. Vi trøster Bo og Eva.', 'De taber. Vi trøster dem.']][(v - 1) % 5]; return D.svar([a], 1, { calc: 'navne' }); });
  } else {
    const t = R.DEMF[(v - 1) % 5];
    h += X.sec(`Der er ${antal(t.a)} fejl med de og dem. Find dem, og skriv ordene rigtigt.`, () => D.fejltekst(t.a, { t: t.t }) + D.fejllinjer(t.a, { cols: 4 }));
    h += X.sec('Hvordan kan du bruge »vi« og »os« til at finde det rigtige ord?', () => D.apen('for eksempel: Jeg læser sætningen med vi. Passer det, skal der stå de.', X.lines(3)));
    h += X.sec('Skriv to sætninger om dine venner. Brug både »de« og »dem«.', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('»De« siges »di«, og »dem« siges »dæm«. Sig sætningen med vi eller os i stedet. Så hører man, hvilket ord der skal stå.');
  return h;
}
function daNaar({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('*da*: det skete én gang      *når*: hver gang, eller det er ikke sket endnu'), and = (w) => ({ Da: 'Når', Når: 'Da', da: 'når', når: 'da' }[w]);
  if (level === 1) {
    h += X.sec('Skete det én gang? Eller sker det hver gang eller senere?', () => bok() + D.rad(rng, lige(rng, R.DAN, (s) => lille(s[1]), 1, v, { da: 3, når: 4 }, 'd').map((s) => [s[0], s[1], [and(s[1])]]), { calc: 'da', fs: 16, qs: 17 }));
    h += X.sec('Skriv sætningen færdig.', () => D.apen(EGNE, D.start('Når jeg er sulten,', 0)));
  } else if (level === 2) {
    h += X.sec('Skriv »da« eller »når«.', () => bok() + D.skrivrad(lige(rng, uden1(R.DAN, (s) => lille(s[1]), v, { da: 3, når: 4 }, 'd'), (s) => lille(s[1]), 2, v, { da: 3, når: 3 }, 'd').map((s) => [s[0], s[1]]), { lw: 120, calc: 'da' }));
    h += X.sec('Skriv sætningerne færdige.', () => D.apen(EGNE, D.start('Da jeg var lille,', 0)) + D.apen(EGNE, D.start('Når det sner,', 0)));
  } else {
    const t = R.DAF[(v - 1) % 5];
    h += X.sec(`Der er ${antal(t.a)} fejl med da og når. Find dem, og skriv ordene rigtigt.`, () => D.fejltekst(t.a, { t: t.t }) + D.fejllinjer(t.a, { cols: 4 }));
    h += X.sec('Skriv om noget, der skete én gang. Brug »da«.', () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Skriv om noget, du gør hver gang. Brug »når«.', () => D.apen(EGNE, X.lines(3)));
  }
  X.note('Huskeregel fra gamle dage: Den gang da, hver gang når. Om det, der skal ske senere, er det også når.');
  return h;
}
function nogen({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('*nogle* = flere, et par      *nogen* sammen med ikke og aldrig og i spørgsmål'), and = (w) => ({ nogen: 'nogle', nogle: 'nogen', Nogle: 'Nogen' }[w]);
  if (level === 1) {
    const ord = [...new Set(R.NOGENB.map((x) => x[0]))], a = X.vuoro(ord, 6, v, 'no'), ja = X.vuoro([0, 1, 2, 3, 4, 5], 3, v, 'ja'), L = X.unpat(rng, a.map((w, i) => R.NOGENB.find((x) => x[0] === w && !!x[1] === ja.includes(i))), (x) => x[3]);
    h += X.sec('Se på billedet. Hvilket ord passer?', () => { const pos = X.positions(rng, L.length, 2); return bok() + X.grid(L.map((x, i) => D.K(X.row(X.num(i) + `<div style="width:168px;height:62px;display:flex;gap:4px;align-items:center;justify-content:center;border:1.5px solid ${T.line || '#D9CDB4'};border-radius:10px">${x[1] ? Array.from({ length: x[1] }, () => pc(x[0], 46)).join('') : ''}</div>` + X.t(x[2], 18, { w: 250 }) + D.wpick(rng, x[3], [and(x[3])], pos[i], { fs: 17, h: 34, minW: 60, calc: `nogen:${x[2]}` }), 12, 'width:100%;justify-content:space-between'), W, 74, 'padding:5px 12px;')), 1, 6); });
    h += X.sec('Skriv en sætning med »nogle«.', () => D.apen('for eksempel: Jeg har nogle nye blyanter.', X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv »nogen« eller »nogle«. Sæt streg under det, der hjælper dig.', () => bok() + D.skrivrad(lige(rng, R.NOGEN, (s) => lille(s[1]), 2, v, { nogen: 4, nogle: 4 }, 'n').map((s) => [s[0], s[1]]), { lw: 120, calc: 'nogen', lh: 42, h: 46 }));
    h += X.sec('Skriv en sætning med »ikke nogen«.', () => D.apen('for eksempel: Jeg har ikke nogen kat.', X.lines(1)));
  } else {
    const t = R.NOGENT[(v - 1) % 5], k = (v - 1) % 5;
    h += X.sec('Læs brevet. Skriv »nogen« eller »nogle«.', () => D.hultekst(t[0], t[1], { calc: `nogen3:${k}` }));
    h += X.sec('Der er et ord med fejl. Skriv det rigtigt.', () => D.fejltekst(t[2]) + D.fejllinjer(t[2], { cols: 3 }));
    h += X.sec('Skriv et spørgsmål og et svar. Brug begge ord.', () => D.apen('for eksempel: Er der nogen, der vil lege? Ja, nogle af de store.', X.lines(3)));
  }
  X.note('Begge ord siges »nogen«. Se først efter ikke, aldrig eller et spørgsmål: Så skriver man nogen. Ellers prøver man med »et par«: Passer det, skal der stå nogle.');
  return h;
}
function ligge({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('Bogen *ligger*.      Fuglen *sidder*.      Du *lægger* bogen.      Du *sætter* stolen.');
  if (level === 1) {
    const L = X.unpat(rng, [...n(R.LIGB.filter((x) => x[2] === 'ligger'), 1, v, 3, 'l'), ...n(R.LIGB.filter((x) => x[2] === 'lægger'), 1, v, 3, 'g', {})], (x) => x[2]);
    h += X.sec('Ligger tingen der selv, eller er der nogen, der flytter den?', () => { const pos = X.positions(rng, L.length, 2); return D.regel('Bogen *ligger* på bordet.      Mor *lægger* bogen på bordet.') + X.grid(L.map((x, i) => D.K(X.row(X.num(i) + pc(x[0], 52) + X.t(x[1], 19, { w: 330 }) + D.wpick(rng, x[2], [x[2] === 'ligger' ? 'lægger' : 'ligger'], pos[i], { fs: 17, h: 36, minW: 66, calc: `ligge:${x[1]}` }), 14, 'width:100%;justify-content:space-between'), W, 64, 'padding:4px 14px;')), 1, 6); });
    h += X.sec('Læg din blyant på bordet. Skriv, hvad du gør, og hvor den er nu.', () => D.apen('Jeg lægger blyanten på bordet. Nu ligger den der.', X.lines(2), 'blyant'));
  } else if (level === 2) {
    const L = X.unpat(rng, ['ligger', 'lægger', 'sidder', 'sætter'].flatMap((k, i) => n(R.LIG.filter((x) => x[1] === k), 2, v, 2, 'l' + i)), (x) => x[1]);
    h += X.sec('Skriv det ord, der passer: ligger, lægger, sidder eller sætter.', () => bok() + D.skrivrad(L.map((x) => [x[0], x[1]]), { lw: 130, calc: 'lig4', lh: 42, h: 46 }));
    h += X.sec('Skriv en sætning med »lægger« og en med »ligger«.', () => D.apen('for eksempel: Jeg lægger avisen her. Nu ligger den der.', X.lines(2)));
  } else {
    const k = (v - 1) % 5, t = R.LIGT[k];
    h += X.sec('Læs historien. Skriv det ord, der mangler. Brug hvert ord én gang.', () => D.regel('ligger → *lå*      lægger → *lagde*      sidder → *sad*      sætter → *satte*') + D.hultekst(t[0], t[1], { cols: 4, calc: `lig3:${k}` }));
    h += X.sec('Hvilket ord passer, når det skete i går?', () => { const PAR = { lå: 'lagde', lagde: 'lå', sad: 'satte', satte: 'sad' }; return D.rad(rng, ['lå', 'lagde', 'sad', 'satte'].flatMap((q, i) => n(R.LIG.filter((x) => x[2] === q && !/ og /.test(x[0])), 3, v, 1, 'g' + i)).map((x) => [x[0], x[2], [PAR[x[2]]]]).sort((a, b) => a[0].length - b[0].length), { calc: 'ligdatid' }); });
    h += X.sec('Skriv en sætning med hvert ord: lå, lagde, sad, satte.', () => D.apen(EGNE, X.lines(4)));
  }
  X.note('Lad en elev lægge en bog på bordet, mens klassen siger sætningen. Bagefter ligger bogen der, og ingen rører den.');
  return h;
}
function ende({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('Prøv med *alle de*: alle de får → fårene. Så skal der stå *-ene*.');
  if (level === 1) {
    h += X.sec('Er det noget, man gør, eller er det flere ting eller dyr?', () => D.regel('løb*ende*: det gør nogen      dyr*ene*: flere dyr') + D.gruppe(rng, lige(rng, R.ENDE, (x) => x[1], 1, v, { 0: 4, 1: 4 }, 'e').map((x) => [x[0], x[1]]), ['det gør nogen', 'flere ting eller dyr'], { calc: 'ende', fast: true, qs: 19 }));
    h += X.sec('Skriv to ord på -ende, du selv finder på.', () => D.apen('for eksempel: kravlende, malende', X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv hele ordet med -ende eller -ene.', () => bok() + D.skrivrad(lige(rng, R.ENDES, (x) => x[1], 2, v, { '-ende': 4, '-ene': 4 }, 'e').map((x) => { const w = x[0].match(/(\S+)____/)[1]; return [x[0], w + x[1].slice(1)]; }), { lw: 150, calc: 'endes', lh: 42, h: 46 }));
    h += X.sec('Hvad er forskellen på »legende« og »legene«?', () => D.apen('Legende er nogen, der leger. Legene er flere lege (alle de lege).', X.lines(1), 'forskel'));
  } else {
    const t = R.ENDEF[(v - 1) % 5];
    h += X.sec(`Der er ${antal(t.a)} forkerte endelser i teksten. Find dem.`, () => D.fejltekst(t.a, { t: t.t }));
    h += X.sec('Skriv ordene rigtigt.', () => D.fejllinjer(t.a, { cols: 3 }));
    h += X.sec('Vælg et af ordene. Forklar, hvordan du fandt den rigtige endelse.', () => D.apen('for eksempel: Alle de børn, altså børnene.', X.lines(2)));
    h += X.sec('Skriv to sætninger: en med et ord på -ende og en med et ord på -ene.', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Endelserne lyder ens. Prøven »alle de« viser navneordet: alle de huse, husene. Kan man ikke sige alle de, er det -ende.');
  return h;
}

/* ---------------------------------------------------------------- spelling */
function ogAt({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('*at* står foran et udsagnsord i navnemåde: at hoppe      *og* binder to ens slags ord sammen: sidder og læser');
  if (level === 1) {
    h += X.sec('Skal der stå »og« eller »at«?', () => bok() + D.rad(rng, lige(rng, R.OGAT, (x) => x[1], 1, v, { og: 4, at: 3 }, 'o').map((x) => [x[0], x[1], [x[1] === 'og' ? 'at' : 'og']]), { calc: 'ogat' }));
    h += X.sec('Skriv sætningen færdig.', () => D.apen(EGNE, D.start('Det er sjovt at', 0)));
  } else if (level === 2) {
    h += X.sec('Skriv »og« eller »at«.', () => bok() + D.skrivrad(lige(rng, uden1(R.OGAT, (x) => x[1], v, { og: 4, at: 3 }, 'o'), (x) => x[1], 2, v, { og: 3, at: 3 }, 'o').map((x) => [x[0], x[1]]), { lw: 110, calc: 'ogat' }));
    h += X.sec('Skriv sætningerne færdige.', () => D.apen(EGNE, D.start('Jeg står og', 0)) + D.apen(EGNE, D.start('Jeg har glemt at', 0)));
  } else {
    const t = R.OGATF[(v - 1) % 5];
    h += X.sec(`Der er ${antal(t.a)} fejl med og og at. Find dem.`.replace('og og at', '»og« og »at«'), () => D.fejltekst(t.a, { t: t.t }));
    h += X.sec('Skriv hver fejl rigtigt sammen med ordet lige efter, for eksempel »at hoppe«.', () => { const L = [...t.a.matchAll(/\[([^|\]]*)\|([^\]]*)\] ([\p{L}]+)/gu)].filter((m) => m[1] !== m[2]); return X.grid(L.map((m) => X.open(`${m[2]} ${m[3]}`, X.lines(1, { w: 215, h: 48, write: `${m[2]} ${m[3]}` }), `fejl:${m[1]} ${m[3]}`)), 3, 4); });
    h += X.sec('Skriv to sætninger, hvor både »og« og »at« er med.', () => D.apen('for eksempel: Jeg sidder og prøver at læse.', X.lines(4)));
  }
  X.note('Begge ord siges »å«. Prøv at skifte til »hoppe«: at hoppe. Passer det, og er det ikke »hopper«, skal der stå at.');
  return h;
}
function ensLyd({ level, v }, rng) {
  let h = ''; const L = n(R.ENSLYD, level, v, level === 1 ? 3 : 4, 'l');
  if (level === 1) {
    const M = n(L.flatMap((x) => [[x[0], x[2]], [x[1], x[3]]]), 1, 1, 6, 'm');
    h += X.sec('Hvad betyder ordet? Skriv bogstavet.', () => D.koble(rng, M, { lw: 230 }));
    h += X.sec('Hvilket ord passer i sætningen?', () => D.rad(rng, L.map((x, i) => ((i + v) % 2 ? [x[4], stort(x[4], x[0]), [stort(x[4], x[1])]] : [x[5], stort(x[5], x[1]), [stort(x[5], x[0])]])), { calc: 'enslyd' }));
    h += X.sec('Skriv en sætning med et af ordene.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Skriv det ord, der passer. To og to lyder ordene ens, men de staves forskelligt.', () => D.skrivrad(L.slice(0, 3).flatMap((x, i) => { const a = [`${x[4]} (${x[2].toLowerCase()})`, stort(x[4], x[0])], b = [`${x[5]} (${x[3].toLowerCase()})`, stort(x[5], x[1])]; return i % 2 ? [b, a] : [a, b]; }), { lw: 120, calc: 'enslyd2', fs: 16 }));
    h += X.sec('Find et par mere. Skriv begge ord.', () => D.apen('for eksempel: vejr og værd', X.lines(1)));
  } else {
    const p = [['I [hjul|jul] fik min bror en [hun|hund]. »Den er til [dej|dig],« sagde bedste. [Hver|Hver] morgen går han ud med den.', 0], ['Er [hær|her] en, der har et [løj|løg]? Vi mangler [lov|låg] til gryden også. [Vor|Hvor] er opskriften?', 0], ['En [man|mand] kom ind i det dårlige [hver|vejr]. »Er suppen til [maj|mig]?« spurgte [hun|han].', 0], ['Mine bukser er alt for [hvide|vide], siger mor. Hun køber et par nye til [mig|mig] i [mig|maj]. De gamle får [hver|vores] nabo.', 0], ['Vi har fået [låg|lov] til at bage. At ælte [dig|dej] tager tid. [Hvor|Hvor] er smørret? [Hund|Hun] har spist det!', 0]][(v - 1) % 5][0];
    const q = { 2: 'En [man|mand] kom ind ad døren i det dårlige [hver|vejr]. »Er suppen til [maj|mig]?« spurgte han. [Hvor|Hvor] er skeen?', 3: 'Mine bukser er alt for [hvide|vide] om maven. Mor køber et par nye til mig i [mig|maj]. De nye er ti kroner [vejr|værd], siger min bror.' }[(v - 1) % 5] || p;
    h += X.sec('Ordet lyder rigtigt, men er stavet forkert. Find fejlene.', () => D.fejltekst(q) + D.fejllinjer(q, { cols: antal(q) }));
    h += X.sec('Skriv en sætning med begge ord.', () => D.svar(n(R.ENSLYD, 3, v + 2, 2, 'to').map((x) => [`${x[0]} – ${x[1]}`, 'Eleven vælger selv.']), 1, { calc: 'fri' }));
    h += X.sec('Tegn en lille tegning, så du kan huske forskellen på to af ordene.', () => X.draw('', 190));
  }
  X.note('Ørerne kan ikke hjælpe her, for ordene lyder ens eller næsten ens. Det er sætningen, der viser, hvilket ord det er.');
  return h;
}
const stort = (s, w) => (/^____/.test(s) ? w[0].toUpperCase() + w.slice(1) : w);
function eAe({ level, v }, rng) {
  let h = '', S2 = []; const AE = R.EAE.filter((x) => x[1] === 'æ'), bok = () => D.regel('Er der et ord med *a* eller *å* i familien? Skriv *æ*: stang → stænger. Ellers tit *e*.');
  if (level === 1) {
    const M = n(AE, 1, v, 5, 'm');
    h += X.sec('Hvilket ord i familien hjælper dig? Skriv bogstavet.', () => D.koble(rng, M.map((x) => [x[0], x[2]]), {}));
    h += X.sec('Mangler der e eller æ?', () => bok() + D.rad(rng, lige(rng, R.EAES.filter((x) => !M.some((m) => m[0] === x[2])), (x) => x[1], 1, v, { e: 2, æ: 2 }, 's').map((x) => [x[0].replace('__', '_'), x[1], [x[1] === 'e' ? 'æ' : 'e']]), { calc: 'eae' }));
  } else if (level === 2) {
    h += X.sec('Skriv hele ordet med e eller æ.', () => bok() + D.skrivrad((S2 = lige(rng, R.EAES.filter((x) => x[2] !== 'tænder'), (x) => x[1], 2, v, { e: 3, æ: 3 }, 's')).map((x) => [x[0].replace('__', '_'), x[2]]), { lw: 150, calc: 'eae2' }));
    h += X.sec('Skriv det ord i familien, der hjælper.', () => D.skrivrad(n(AE.filter((x) => x[0] !== 'tænder' && !S2.some((s) => s[2] === x[0])), 2, v, 2, 'h').map((x) => [`${x[0]} kommer af`, x[2]]), { lw: 170, calc: 'familie' }));
  } else {
    const F = ['Min [vestest|vestest]', '', '', '', ''], t = ['To [mend|mænd] stod på en [bæstemt|bestemt] plads. Deres [hender|hænder] var kolde. »Skal vi [velge|vælge] en anden vej?« spurgte den ene. En [hæst|hest] kom forbi og gav dem en idé.', 'Tre [ges|gæs] sov i vores [tælt|telt]. Vi var væk i to [netter|nætter], så de havde god plads. »Kan de [telle|tælle] til tre?« spurgte min [væn|ven].', 'På markedet kan man [selge|sælge] og købe. Jeg har [pænge|penge] nok til en bog. En [kempe|kæmpe] med store [tender|tænder] er på forsiden. Den slutter med en [fæst|fest].', 'Jeg er [ellæve|elleve] år. Fire [ender|ænder] bor ved min skole. Jeg må [sette|sætte] mig på en [stæn|sten] og kigge på dem. De giver mig mange [krefter|kræfter].', 'Jeg har ny [væst|vest] på. Den er lavet af gammelt [sængetøj|sengetøj]. Mor målte dens [lengde|længde]. »Den bliver din [glede|glæde] i [ræng|regn] og blæst,« sagde hun.'.replace('[ræng|regn]', '[rægn|regn]')][(v - 1) % 5]; void F;
    h += X.sec(`Der er ${antal(t)} fejl med e og æ. Find dem, og skriv ordene rigtigt.`, () => bok() + D.fejltekst(t) + D.fejllinjer(t, { cols: antal(t) > 4 ? 3 : 4 }));
    h += X.sec('Skriv det ord i familien, der hjælper.', () => D.skrivrad(n(AE.filter((x) => !/^(?:hænder|tænder)$/.test(x[0]) && !t.includes(x[0])), 3, v, 2, 'h').map((x) => [`${x[0]} kommer af`, x[2]]), { lw: 170, calc: 'familie' }));
    h += X.sec('Forklar, hvordan du ved, at »hænder« staves med æ.', () => D.apen('for eksempel: Det kommer af hånd.', X.lines(1), 'forklar'));
    h += X.sec('Skriv en huskesætning med tre ord, der staves med e.', () => D.apen('for eksempel: Min ven sover i et telt på en sten.', X.lines(1)));
  }
  X.note('Man kan ikke høre, om hest staves med e eller æ. Et ord i familien hjælper: Tænder kommer af tand, og a bliver til æ.');
  return h;
}
function dobbelt({ level, v }, rng) {
  let h = ''; const bok = () => D.regel('ga*mm*el → ga*m*le      gle*mm*e → gle*m*te      Kommer der en ny konsonant lige efter, forsvinder den ene.');
  if (level === 1) {
    const DB = R.DOBB.filter((x) => !/^(?:gammel|glemme)$/.test(x[0])), L = n(DB, 1, v, 5, 'd');
    h += X.sec('Hvilket ord er stavet rigtigt?', () => bok() + D.rad(rng, L.map((x) => [`${x[0]} → ____`, x[1], [x[1].replace(/(.)(?=[^aeiouyæøå]?[^aeiouyæøå])/, (m) => m) === x[1] ? forkert(x) : forkert(x)]]), { calc: 'dobbelt' }));
    h += X.sec('Skriv ordene, som de staves.', () => X.grid(n(DB.filter((x) => !L.includes(x)), 1, v, 4, 'e').map((x, i) => D.K(X.row(X.num(i) + X.t(x[0], 18) + X.t('→', 18) + X.open(x[1], X.lines(1, { w: 170, h: 46, write: x[1] }), `form:${x[0]}`), 8), H2, 54, 'padding:2px 12px;')), 2, 6));
  } else if (level === 2) {
    h += X.sec('Skriv ordet i den form, der passer.', () => bok() + D.skrivrad(n(R.DOBB.filter((x) => !/^(?:gammel|glemme)$/.test(x[0])), 2, v, 6, 'd').map((x) => [x[2].replace('____', `(${x[0]})`), x[1]]), { lw: 150, calc: 'dobbelt' }));
    h += X.sec('Skriv en sætning med »gammel« og en med »gamle«.', () => D.apen('for eksempel: Den er gammel. De er gamle.', X.lines(2)));
  } else {
    const t = ['Den [gammle|gamle] smed havde to [hammre|hamre]. Han [glemmte|glemte] tit, hvor de lå. »Er du [sikker|sikker]?« spurgte hans kone. »Jeg er [sikkker|sikker]!« råbte han.'.replace('»Er du [sikker|sikker]?« spurgte hans kone. »Jeg er [sikkker|sikker]!« råbte han.', 'Hans kone og børn var [sikkre|sikre] på, at katten tog dem.'), 'Mine to [fættre|fætre] kan spise ti [vaffler|vafler] hver. De kommer med deres egne [gaffler|gafler]. »Det er [lækkre|lækre] sager!« siger de. Min [sommer|sommer] er aldrig stille.', 'I nat [drømmte|drømte] jeg om en by uden [nummre|numre] på husene. Postbuddet [gemmte|gemte] sig bag en hæk. Himlen regnede med [kartoffler|kartofler]. Så [vågnede|vågnede] jeg.', 'Klassen [stemmte|stemte] om en tur. De [gammle|gamle] både eller de nye busser? Vi [glemmte|glemte], at det kunne blive regnvejr. Nu er vi [sikkre|sikre] på, at busserne var bedst.', 'I tre [sommre|somre] har vi haft et telt. En gren [rammte|ramte] det i går. Vi har spist [kartoffler|kartofler] uden [gaffler|gafler]. Det var [sjovt|sjovt] alligevel.'][(v - 1) % 5];
    h += X.sec(`Der er ${antal(t)} ord med et bogstav for meget. Skriv dem rigtigt.`, () => D.fejltekst(t) + D.fejllinjer(t, { cols: 4 }));
    h += X.sec('Hvilket ord kommer formen af?', () => D.skrivrad(n(R.DOBB.filter((x) => !t.includes(x[0])), 3, v, 3, 'k').map((x) => [`${x[1]} kommer af`, x[0]]), { lw: 170, calc: 'grundord' }));
    h += X.sec('»Spillede« har to l’er. Hvorfor forsvinder det ene ikke?', () => D.apen('for eksempel: Der kommer en vokal efter: spill-ede.', X.lines(1), 'forklar'));
  }
  X.note('Dobbelt konsonant bliver til enkelt, når der kommer en konsonant lige efter: gammel – gamle. Kommer der en vokal, bliver begge: spille – spillede.');
  return h;
}
const forkert = (x) => { const m = /([^aeiouyæøå])\1/.exec(x[0])[1]; return x[1].replace(m, m + m); };
function svaere({ level, v }, rng) {
  let h = ''; const L = level === 2 ? D.bland(rng, R.SVAER5[(v - 1) % 5]) : n(R.SVAER, level, v, 6, 'o');
  if (level === 1) {
    h += X.sec('Læs ordet, dæk det til, og skriv det. Tjek bagefter.', () => D.tabell(['Læs', 'Skriv', 'Skriv igen'], L.map((x) => [x[0], { k: x[0], c: 'skriv' }, { k: x[0], c: 'skriv' }]), [1, 1.3, 1.3]));
    h += X.sec('Vælg to af ordene. Skriv det bogstav i hvert ord, der er svært at høre.', () => D.apen('for eksempel: h i hvordan, g i også', X.lines(2)));
    h += X.sec('Skriv en sætning med et af ordene.', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Hvilket ord mangler? Skriv det. Ordene står i boksen.', () => D.ordrad(D.bland(rng, L).map((x) => x[0]), { fs: 18 }) + D.skrivrad(L.map((x) => [x[3], stort(x[3], x[0])]), { lw: 180, calc: 'svaer' }));
    h += X.sec('Skriv de to ord, du synes er sværest, tre gange.', () => D.apen(EGNE, X.lines(2)));
  } else {
    const M = L.slice(0, 5);
    h += X.sec('Et ord i hver sætning er stavet forkert. Skriv det rigtigt.', () => X.grid(M.map((x, i) => { const s = x[3].replace('____', stort(x[3], x[1])); return D.K(X.row(X.num(i) + `<div data-no-text="1" data-no-fejl="${x[1]}>${x[0]}">${X.t(s, 17, { w: 370 })}</div>` + X.open(stort(x[3], x[0]), X.lines(1, { w: 190, h: 46, write: stort(x[3], x[0]) }), `fejl:${stort(x[3], x[1])}`), 10, 'width:100%;justify-content:space-between'), W, 54, 'padding:3px 14px;'); }), 1, 6));
    h += X.sec('Lav din egen liste: tre ord, du tit staver forkert.', () => D.apen(EGNEORD, X.lines(1)));
    h += X.sec('Find på en huskeregel til et af dem.', () => D.apen('for eksempel: Der er en hval i hvordan, hvorfor og hvilken: hv!', X.lines(2)));
  }
  X.note('Lad eleverne samle deres egne svære ord i en lille bog og øve to om dagen. Se på ordet, dæk det til, skriv, og tjek.');
  return h;
}
function ordbog({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const A = D.tekstNr(R.ALFA, 1, v, [0, 4, 7]), B = D.tekstNr(R.ALFA, 1, v, [5, 5, 5]);
    h += X.sec('Skriv ordene i ordbogens rækkefølge. Æ, Ø og Å står sidst.', () => D.ordrad(D.bland(rng, A), { fs: 18 }) + X.grid(A.map((w, i) => X.row(X.t(`${i + 1}.`, 17) + X.open(w, X.lines(1, { w: 170, h: 46, write: w }), `alfa:${i}`), 6)), 3, 2));
    const par = [[0, 3], [4, 5], [1, 4], [2, 3], [0, 5], [1, 2], [3, 4], [2, 5]].filter((x, i) => (i + v) % 4 !== 0), pos = X.positions(rng, 6, 2);
    h += X.sec('Hvilket ord står først i ordbogen? Sæt ring om det.', () => X.grid(par.map((x, i) => D.K(X.row(X.num(i) + D.wpick(rng, B[x[0]], [B[x[1]]], pos[i], { fs: 18, h: 38, minW: 96, calc: 'foerst' }), 14), H2, 62, 'padding:4px 14px;')), 2, 7));
    h += X.sec('Slå et af ordene op i en ordbog. Hvilket ord står lige efter?', () => D.apen('Det kommer an på ordbogen.', X.lines(1)));
  } else {
    const O = n(R.ORDBOG, level, v, 3, 'o'), a = O[0];
    const opslag = (x) => D.C(X.col(X.t(x[0], 20, { style: `color:${T.teal}` }) + X.p(x[1], W - 40, 16, { lh: 21 }) + X.p(`${x[2]}`, W - 40, 17, { lh: 22 }) + X.p(`»${x[3]}«`, W - 40, 16, { lh: 21, st: 'font-style:italic' }), 2), W, 90, 'padding:8px 16px;');
    if (level === 2) {
      h += X.sec('Læs opslaget fra ordbogen.', () => opslag(a));
      h += X.sec('Sæt ring om svaret.', () => D.spm(rng, [[`Hvilken form passer her: »Jeg ser mange ____«?`, a[1].split(', ')[1], [a[1].split(', ')[0], a[1].split(', ')[2]]], ...X.rot([['Hvad står der i linjen lige under ordet?', 'ordets former', ['hvad ordet betyder', 'en sætning med ordet']], ['Hvad er den sidste linje?', 'en sætning med ordet', ['ordets former', 'hvad ordet betyder']], ['Hvor kan man læse, hvad ordet betyder?', 'i den tredje linje', ['i den anden linje', 'i den sidste linje']]], v).slice(0, 2)], { calc: 'opslag' }));
      h += X.sec('Hvad betyder ordet? Skriv bogstavet.', () => D.koble(rng, [...O.slice(1), ...n(R.ORDBOG.filter((x) => !O.includes(x)), 2, v + 1, 2, 'p')].map((x) => [x[0], x[2]]), { lw: 190, fs: 17, rfs: 16 }));
      h += X.sec('Skriv din egen sætning med ordet fra opslaget.', () => D.apen(EGNE, X.lines(1)));
    } else {
      h += X.sec('Læs opslaget fra ordbogen.', () => opslag(a));
      h += X.sec('Lav et opslag på samme måde.', () => D.tabell(null, [['Ord', { k: O[1][0] }], ['Former', { k: O[1][1] }], ['Betydning', { k: O[1][2] }], ['Eksempel', { k: 'Eleven skriver en sætning.' }]].map((r) => (r[0] === 'Ord' ? ['Ord', O[1][0]] : [r[0], { ...r[1], c: 'opslag' }])), [1, 4]));
      h += X.sec('Find et ord, du ikke kender, i en ordbog. Skriv, hvad det betyder.', () => D.apen(EGNE, X.lines(2)));
      h += X.sec(`Hvilket ord skal du slå op, hvis du vil finde »${SLAAOP[(v - 1) % 5][0]}«?`, () => D.apen(SLAAOP[(v - 1) % 5][1], D.linje('Jeg slår op under', { lw: 150, w: 360 }), 'opslagsord'));
    }
  }
  X.note('I ordbogen står navneord i ental og udsagnsord i navnemåde. Vis klassen både en ordbog af papir og en på nettet.');
  return h;
}
function diktat({ level, v }, rng) {
  let h = ''; const k = level === 3 ? 4 : level + 3, L = level === 3 ? n(R.DIKTAT3, 1, v, k, 'd3') : n(R.DIKTAT, level, v, k, 'd');
  h += X.sec('Lyt til hele sætningen. Sig den selv, og skriv den.', () => X.grid(L.map((x, i) => X.row(X.num(i) + X.open(x[0], X.lines(level === 3 ? 2 : 1, { w: W - 34 }), 'diktat'), 8)), 1, [0, 36, 18, 10][level]));
  h += X.sec('Tjek dine sætninger. Sæt et flueben, når du har set efter.', () => D.sjekk(['Stort bogstav først', 'Tegn til sidst', ['', 'Alle ord er med', 'R i nutid', 'Komma de rigtige steder'][level], level === 1 ? 'Mellemrum mellem ordene' : 'Lange ord står i ét ord']));
  if (level === 1) h += X.sec('Hvilke to ord var sværest? Skriv dem to gange.', () => D.apen(EGNE, X.lines(2)));
  else if (level === 2) h += X.sec('Find et ord, der havde et bogstav, du ikke kunne høre. Skriv det.', () => D.apen('for eksempel: hunden (d), bilerne (r)', X.lines(2)));
  else h += X.sec('Lav to sætninger til en makker. Læs dem højt, mens din makker skriver på et andet stykke papir.', () => D.apen(EGNE, X.lines(2)));
  X.note(`Efter s lyder k næsten som g, p som b og t som d. Læs hver sætning tre gange: først hele, så i bidder og til sidst hele igen. Sætningerne står i facit. ${level === 3 ? 'Makkerens to sætninger rettes af den, der har lavet dem.' : 'Eleverne retter selv med en farve.'}`);
  return h;
}
function detektiv({ level, v }, rng) {
  let h = ''; const t = D.tekstNr(R.DETEKTIV, level, v, [0, 1, 3]), F = D.fejl(t.a).par;
  const slags = (p) => (/[.?]$/.test(p[0]) ? 3 : p[0].toLowerCase() === p[1].toLowerCase() ? 0 : / /.test(p[0]) ? 4 : /[^r]$/.test(p[0]) && p[1] === `${p[0]}r` ? 1 : 2);
  const NAVN = ['stort bogstav', 'r i nutid', 'dobbelt konsonant', 'tegn', 'ét ord'];
  if (level === 1) {
    const ren = (x) => D.fejl(x).ret; /* one mistake from each sentence: two rows of one sentence would print each other's answer */
    const en = (p) => t.a.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => (a === p[0] && b === p[1] ? m : b)).split(/(?<=[.?!«]) (?=[\p{Lu}»[])/u).find((s) => s.includes('[')), S = F.filter((p, i) => F.findIndex((q) => en(q) && ren(en(q)) === ren(en(p))) === i).slice(0, 4);
    h += X.sec('Der er én fejl i hver sætning. Hvad er galt?', () => X.grid(S.map((p, i) => D.K(X.col(X.row(X.num(i) + `<div data-no-text="1" data-no-fejl="${p.join('>')}">${X.t(D.fejl(en(p)).vis, 17, { w: 600 })}</div>`, 8) + X.row(D.wpick(rng, NAVN[slags(p)], D.bland(rng, NAVN.filter((x, k) => k !== slags(p))).slice(0, 2), (i * (1 + (v % 2)) + v + (i > 2 ? 1 : 0)) % 3, { fs: 16, h: 34, minW: 90, calc: `slags:${p[0]}` }), 8, 'padding-left:26px'), 4), W, 84, 'padding:7px 14px;')), 1, 7));
    h += X.sec('Skriv de fire ord rigtigt.', () => X.grid(S.map((p, i) => X.row(X.num(i) + X.open(p[1], X.lines(1, { w: 130, h: 46, write: p[1] }), `fejl:${p[0]}`), 3)), 4, 2));
  } else {
    h += X.sec(`Der er ${F.length} fejl. Led efter én slags ad gangen.`, () => D.sjekk(['Stort bogstav først og i navne', 'Tegn til sidst', 'R i nutid', 'Lange ord og dobbelt konsonant']) + D.fejltekst(t.a, { t: t.t, fs: 18 }) + D.fejllinjer(t.a, { cols: 3 }));
    if (level === 2) h += X.sec('Skriv de to første sætninger uden fejl.', () => D.apen(D.fejl(t.a).ret.match(/^(?:.*?[.?!]«?(?: |$)){2}/)[0].trim(), X.lines(3), 'rettet'));
    if (level === 2) h += X.sec('Hvilken slags fejl var lettest at finde?', () => D.apen(EGNE, X.lines(1)));
    else { h += X.sec('Find en tekst, du selv har skrevet. Ret den med listen. Skriv to ting, du rettede.', () => D.apen(EGNE, X.lines(2))); h += X.sec('Hvad skal du holde øje med næste gang?', () => D.apen(EGNE, D.start('Jeg skal huske at', 0))); }
  }
  X.note('Læs teksten én gang for hver slags fejl. Den, der leder efter alt på én gang, overser det meste.');
  return h;
}
const SLAAOP = [['hænderne', 'hånd'], ['bøgerne', 'bog'], ['mændene', 'mand'], ['tænderne', 'tand'], ['større', 'stor']];
const PAGES = {
  'G3-001': { fn: sin, mode: 'sin-hans', short: 'sin, hans eller hendes', aim: 'Eleven vælger sin, sit eller sine, når tingen er personens egen, og ellers hans, hendes eller deres.', hint: 'Lad to elever bytte huer, og lad klassen sige, hvis hue hver af dem har på.' },
  'G3-002': { fn: dem, mode: 'de-dem', short: 'de eller dem', aim: 'Eleven bruger prøven med vi og os og skriver de eller dem.', hint: 'Lad eleverne læse en sætning op to gange: først med vi eller os, så med de eller dem.' },
  'G3-155': { fn: daNaar, mode: 'da-naar', short: 'da eller når', aim: 'Eleven skriver da om det, der skete én gang, og når om det, der sker hver gang eller senere.', hint: 'Lad eleverne begynde deres egne sætninger med »Da jeg var lille« og »Når jeg bliver stor«.' },
  'G3-247': { fn: nogen, mode: 'nogen-nogle', short: 'nogen eller nogle', aim: 'Eleven skriver nogle om flere og nogen sammen med ikke og aldrig og i spørgsmål.', hint: 'Lad eleverne række to fingre op, når ordet betyder flere.' },
  'G3-248': { fn: ligge, mode: 'ligge-laegge', short: 'ligge eller lægge', aim: 'Eleven skelner mellem ligge og lægge, sidde og sætte og bruger dem i nutid og datid.', hint: 'Leg med en bog og en stol: En elev gør noget, og klassen siger sætningen i nutid og bagefter i datid.' },
  'G3-249': { fn: ende, mode: 'ende-ene', short: '-ende eller -ene', aim: 'Eleven skelner mellem -ende og -ene og bruger prøven »alle de« til at finde navneordet.', hint: 'Sig et ord på -ende og lad en elev vise det: hoppende, grinende, sovende.' },
  'G3-759': { fn: ogAt, mode: 'og-at', short: 'og eller at', aim: 'Eleven skriver at foran et udsagnsord i navnemåde og og mellem to ord af samme slags.', hint: 'Lad eleverne samle tre sætninger med »og« og tre med »at« i en bog, de læser.' },
  'G3-771': { fn: ensLyd, mode: 'lyder-ens', short: 'ord, der lyder ens', aim: 'Eleven bruger sætningen til at finde ud af, hvilket af to ord, der lyder ens, det er.', hint: 'Sig en sætning højt, og lad eleverne skrive ordet på en lille tavle.' },
  'G3-153': { fn: eAe, mode: 'e-ae', short: 'e eller æ', aim: 'Eleven bruger et ord i familien til at afgøre, om et ord staves med e eller æ.', hint: 'Saml ordfamilier på væggen: tand, tænder, tandlæge.' },
  'G3-154': { fn: dobbelt, mode: 'dobbelt-forsvinder', short: 'gammel og gamle', aim: 'Eleven skriver enkelt konsonant, når der kommer en ny konsonant lige efter: gammel, gamle.', hint: 'Byg ordene med bogstavbrikker, og tag den ene brik væk, når endelsen kommer.' },
  'G3-770': { fn: svaere, mode: 'svaere-ord', short: 'svære ord', aim: 'Eleven øver ord, som mange staver forkert, og finder på egne huskeregler.', hint: 'Lad eleverne hænge ugens to ord op ved døren og stave dem, når de går ud.' },
  'G3-772': { fn: ordbog, mode: 'ordbog', short: 'slå op i ordbogen', aim: 'Eleven finder ord i alfabetisk rækkefølge og læser former, betydning og eksempel i et opslag.', hint: 'Lav et væddeløb i makkerpar: Hvem finder først ordet »sæbe«?' },
  'G3-103': { fn: diktat, mode: 'diktat', short: 'sætningsdiktat', aim: 'Eleven skriver hele sætninger efter diktat og retter dem med en tjekliste.', hint: 'Lad eleverne gentage sætningen højt, før de skriver den.' },
  'G3-668': { fn: detektiv, mode: 'fejldetektiv', short: 'fejldetektiven', aim: 'Eleven retter en tekst i runder: stort bogstav, tegn, r i nutid og sammensatte ord.', hint: 'Giv makkerpar hver sin slags fejl at lede efter i den samme tekst.' },
};
module.exports = { PAGES, build: D.builder(PAGES) };
