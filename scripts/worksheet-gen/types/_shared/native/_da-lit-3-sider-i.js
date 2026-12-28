/**
 * _da-lit-3-sider-i.js: Danish 3. klasse pages of the units »På nettet«, »Skriften« and »Sprog i Norden og i verden«
 * (Batch da-lit-3, Daily Teaching System, 2026-12-28). Modes that end in -norden print words of other languages on purpose.
 */
'use strict';
const D = require('./_da-lit-3-deler.js');
const { X, W, T, H2, third } = D;
const B = require('../../../data/literacy/da-lit-3-net.js');
const EGNE = 'Eleven skriver selv.';
const i5 = (v) => (v - 1) % 5, tx = (list, level, v, s = 0) => list[(i5(v) + (level - 1) * 2 + s) % list.length], nth = (list, v) => list[i5(v) % list.length];
const n = (bank, level, v, k, salt) => D.velg(bank, level, v, k, salt, { fritt: true });
const lige = (rng, bank, key, level, v, ks, salt) => X.unpat(rng, Object.keys(ks).flatMap((x) => n(bank.filter((b) => String(key(b)) === x), level, v, ks[x], salt + x)), (b) => (Object.keys(ks).length === 2 ? String(key(b)) === Object.keys(ks)[0] : String(key(b))));
const rest = (bank, v, k, salt) => { const b = n(bank, 1, v, k, salt); return bank.filter((x) => !b.includes(x)); };
const stor = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- on the net */
function tjek({ level, v }, rng) {
  let h = ''; const p = tx(B.PAASTAND, level, v);
  const kilder = (l) => l.map(([a, s], i) => D.C(X.row(D.nrBox('ABC'[i]) + X.p(`${stor(a)}: »${s}«`, W - 70, 17, { lh: 23 }), 9), W, 44, 'padding:5px 12px;', ' data-no-text="1"')).join('');
  const K3 = X.rot(p.k, v);
  if (level === 1) {
    const L = n(B.GOD, 1, v, 4, 'go'), pos = X.positions(rng, 4, 2);
    h += X.sec('Hvem kan du bedst stole på? Sæt ring om den bedste kilde.', () => L.map((x, i) => D.K(X.row(X.num(i) + D.wpick(rng, x[0], [x[1]], pos[i], { fs: 16, h: 34, pad: 11, gap: 10, cls: 'no-pos', calc: `kilde:${x[1]}` }), 9), W, 46, 'padding:4px 12px;')).join(''));
    h += X.sec('Læs de tre kilder. Passer påstanden?', () => D.C(X.row(D.pc(p.p, 46) + X.p(p.s, W - 100, 19), 12), W, 58) + kilder(K3) + D.spm(rng, [['', p.r ? 'Ja, to gode kilder siger det.' : 'Nej, to gode kilder siger noget andet.', [p.r ? 'Nej, to gode kilder siger noget andet.' : 'Ja, to gode kilder siger det.']]], { calc: 'passer', id: () => p.s, under: true }));
    h += X.sec('Hvilken kilde kan du ikke bruge? Hvorfor?', () => D.apen(`${'ABC'[K3.findIndex((k) => !k[2])]}, for eksempel fordi man ikke ved, om ${/reklame/.test(K3.find((k) => !k[2])[0]) ? 'en reklame fortæller sandheden, og fordi den ikke svarer' : 'personen ved noget om det'}`, X.lines(1), 'daarligkilde'));
  } else if (level === 2) {
    h += X.sec('Hvad spørger du om, når du tjekker en kilde? Skriv bogstavet.', () => D.koble(rng, X.rot(B.TJEK, v), { lw: 250, fs: 16 }));
    h += X.sec('Læs påstanden og de tre kilder. Hvem er enige?', () => D.C(X.row(D.pc(p.p, 46) + X.p(p.s, W - 100, 19), 12), W, 58) + kilder(K3) + D.apen(`${K3.map((k, i) => (k[2] ? 'ABC'[i] : '')).filter(Boolean).join(' og ')}`, X.lines(1), 'enige'));
    h += X.sec('Passer påstanden? Skriv, hvad der er rigtigt.', () => D.apen(`${p.r ? 'Ja' : 'Nej'}. ${p.ret}`, X.lines(2), 'rigtigt'));
  } else {
    const e = nth(['Edderkopper har otte ben.', 'En blæksprutte har tre hjerter.', 'Solen er større end Jorden.', 'Køer sover stående.', 'Danmark har over 400 øer.'], v);
    h += X.sec('Tjek en påstand. Brug denne, eller find selv på en.', () => D.boks(e, { fs: 18, mid: true }) + D.apen(EGNE, D.linje('Min påstand', { lw: 110 })));
    h += X.sec('Find to kilder: en bog, et leksikon eller en hjemmeside.', () => D.par(['Kilde 1', 'Kilde 2'].map((s) => D.C(X.col(X.t(s, 17, { style: `color:${T.teal}` }) + D.apen('Eleven udfylder selv.', ['Hvem?', 'Hvornår?', 'Hvad siger den?'].map((q) => D.linje(q, { lw: q.length * 8.6 + 14, w: H2 - 26, h: 46, fs: 16 })).join('') + X.lines(1, { w: H2 - 26, h: 46 })), 2), H2, 200, 'padding:7px 12px;align-items:flex-start;'))));
    h += X.sec('Er kilderne enige? Hvad er dit svar?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvad gør du, hvis de ikke er enige?', () => D.apen('for eksempel: Jeg finder en tredje kilde eller spørger en, der ved noget om det.', X.lines(1)));
  }
  X.note('Personer og sider er opfundet til arket. Det vigtige er de tre spørgsmål: Hvem siger det, hvornår, og siger andre det samme?');
  return h;
}
function ophav({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Må jeg det uden at spørge?', () => D.regel('*Ophavsret* betyder, at den, der har lavet et billede eller en tekst, bestemmer over den.', { fs: 16 }) + D.stemmer(rng, lige(rng, B.MAA, (x) => x[1], 1, v, { 0: v % 2 ? 2 : 3, 1: v % 2 ? 3 : 2 }, 'maa').map((x) => [stor(x[0]) + '.', x[1]]), { navn: ['ja', 'nej'], calc: 'maa', fast: true, qs: 16 }));
    h += X.sec('Vælg en, hvor svaret er nej. Hvem skal man spørge?', () => D.apen('for eksempel: den, der har lavet billedet eller teksten, og dem, der er med på billedet', X.lines(2)));
    h += X.sec('Hvordan vil du have det, hvis nogen tager din tegning?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const L = [0, 1, 3].map((s) => tx(B.KILDE, 1, v, s));
    h += X.sec('Skriv kilden under billedet: Hvem har lavet det? Hvor er det fra? Hvilket år?', () => L.map((k, i) => D.C(X.row(X.num(i) + D.pc(k.p, 76) + X.col(X.p(`${k.v}. ${D.bland(rng, [`Lavet af ${k.hvem}`, `Fundet ${k.hvor}`, `Fra ${k.aar}`]).join('. ')}.`, W - 150, 17, { lh: 23 }) + D.apen(`${k.v}: ${k.hvem}, ${k.hvor.replace(/^(i bogen|i bladet|på siden|på) /, '')}, ${k.aar}`, X.lines(1, { w: W - 150 }), 'kildeskriv'), 3), 12), W, 110, 'padding:8px 12px;')).join(''));
    h += X.sec('Du har læst om et dyr. Hvordan bruger du teksten uden at skrive af?', () => D.apen('for eksempel: Jeg lukker bogen, skriver med mine egne ord og nævner bogen til sidst.', X.lines(2)));
    h += X.sec('Hvilken kilde brugte du sidst, du lavede en opgave?', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec('Læs. Skriv en besked, hvor du spørger om lov.', () => D.boks(nth(B.SPORG, v), { fs: 18 }) + D.apen('for eksempel: Hej …! Må jeg bruge …? Jeg skriver, at det er dig, der har lavet det.', X.lines(4)));
    h += X.sec('Hvad gør du, hvis svaret er nej?', () => D.apen('for eksempel: Så bruger jeg det ikke. Jeg laver noget selv eller finder noget, som alle må bruge.', X.lines(2)));
    h += X.sec('Skriv tre regler til klassen om billeder og tekster.', () => D.apen('for eksempel: Spørg først. Skriv, hvem der har lavet det. Skriv med dine egne ord.', X.lines(3)));
    h += X.sec('Hvorfor er det rart for andre, at du skriver kilden?', () => D.apen('for eksempel: Så kan de finde den og læse mere, og den, der har lavet det, får ros.', X.lines(1)));
  }
  X.note('Reglen på arket er den korte: Spørg først, og skriv, hvem der har lavet det. Billeder af andre børn skal hjemmet også sige ja til.');
  return h;
}
function computer({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Hvad gør værktøjet? Skriv bogstavet.', () => D.koble(rng, n(B.VAERK, 1, v, 5, 'vk'), { lw: 220, fs: 17 }));
    h += X.sec('Hvad gør du først, når du skriver på computer? Skriv 1 til 4.', () => D.orden(rng, ['Jeg finder ud af, hvad jeg vil skrive om.', 'Jeg skriver den første udgave.', 'Jeg læser teksten og retter den.', 'Jeg afleverer den færdige tekst.'], { h: 40 }));
    h += X.sec('Hvilket værktøj bruger du mest? Hvad bruger du det til?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    h += X.sec('Computeren siger ikke noget, men et ord er forkert. Skriv det rigtige.', () => D.skrivrad(X.rot(B.TAVS, i5(v) * 3 + 1).slice(0, 5).map((x) => [x[0], x[2]]), { calc: 'tavs', lw: 210 }));
    h += X.sec('Hvorfor fandt stavekontrollen ikke fejlene?', () => D.apen('Ordene findes på dansk. De passer bare ikke i sætningen.', X.lines(1), 'hvorfortavs'));
    h += X.sec('Skriv tre sætninger om i går på computer. Læs dem. Hvad rettede du?', () => D.apen(EGNE, X.lines(3)));
  } else {
    const f = nth(B.FLYTTET, v), L = f.a.slice(), [x] = L.splice(f.n, 1); L.splice(f.til, 0, x);
    h += X.sec('En af sætningerne står et forkert sted. Hvilken skal klippes ud og flyttes?', () => D.boks(L.join(' '), { fs: 17 }) + D.spm(rng, [['', x, L.filter((s) => s !== x)]], { calc: 'flyt', id: () => f.a.join(' '), under: true }));
    h += X.sec('Hvor skal den sættes ind? Skriv teksten rigtigt.', () => D.apen(f.a.join(' '), X.lines(4), 'flytskriv'));
    h += X.sec(`Skriv på computer om ${nth(B.SKRIVOM, v)}. Sæt et flueben undervejs.`, () => D.kryss(['Jeg har en overskrift.', 'Jeg har flyttet eller slettet noget.', 'Jeg har brugt stavekontrollen.', 'Jeg har selv læst teksten bagefter.', 'Jeg har gemt teksten.', 'En anden har læst den.']));
  }
  X.note('Tegnene for værktøjerne ser forskellige ud fra program til program. Stavekontrollen kender ordet, men den forstår ikke altid sætningen.');
  return h;
}
function paanettet({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += X.sec('Må alle på nettet se det?', () => D.regel('Det, du lægger på nettet, kan blive der længe. Det kaldes *digitale fodspor*.', { fs: 16 }) + D.stemmer(rng, lige(rng, B.ALLE, (x) => x[1], 1, v, { 0: v % 2 ? 3 : 2, 1: v % 2 ? 2 : 3 }, 'al').map((x) => [stor(x[0]), x[1]]), { navn: ['ja', 'nej'], calc: 'alle', fast: true }));
    h += X.sec('Hvem kan du spørge, hvis du er i tvivl?', () => D.apen('for eksempel: en voksen, jeg er tryg ved', X.lines(1)));
    h += X.sec('Hvad vil du gerne vise andre på nettet? Hvorfor er det i orden?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const L = n(B.KOMM, 2, v, 4, 'ko');
    h += X.sec('Skriv kommentaren, så den hjælper den, der læser den.', () => D.svar(L.map((x) => [`»${x[0]}«`, `for eksempel: ${x[1]}`]), 2, { calc: 'komm' }));
    h += X.sec('Hvad er forskellen på at sige det og at skrive det på nettet?', () => D.apen('for eksempel: Man kan ikke se ansigtet, og mange kan læse det i lang tid.', X.lines(2)));
  } else {
    const [a, b] = [nth(B.KOMM, v), nth(X.rot(B.KOMM, 3), v)]; void b;
    h += X.sec('Tænk på en tekst eller tegning, du kan lide. Skriv en kommentar til den.', () => D.apen('for eksempel: ' + a[1], D.linje('Det er godt, fordi', { lw: 150 }) + D.linje('Jeg vil gerne vide', { lw: 150 })));
    h += X.sec(nth(['Hvem læser med, når du skriver i en gruppe? Skriv alle dem, du kan komme i tanke om.', 'Hvor kan et billede ende, når du har sendt det? Skriv tre steder.', 'Hvem kan se det, du skriver i dag, om ti år? Skriv dem.', 'Hvad kan en fremmed finde ud af om dig på nettet? Skriv tre ting.', 'Hvornår er det bedre at ringe end at skrive? Skriv tre eksempler.'], v), () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Lav tre regler, så alle i klassen har det godt på nettet.', () => D.apen('for eksempel: Spørg, før du deler. Skriv kun det, du ville sige. Sig det til en voksen, hvis nogen bliver kede af det.', X.lines(3)));
    h += X.sec('Hvad gør du, hvis du er kommet til at skrive noget dumt?', () => D.apen('for eksempel: Jeg sletter det og siger undskyld.', X.lines(1)));
  }
  X.note('Arket nævner ingen tjenester. Bliver et barn ked af noget på nettet, skal det kunne gå til en voksen uden at få skæld ud.');
  return h;
}
function ansigt({ level, v }, rng) {
  let h = ''; const Q = X.rot(B.BESK, i5(v) * 2), L1 = Q.slice(0, 4);
  if (level === 1) {
    h += X.sec('Beskeden kan misforstås. Hvilken er venlig og klar?', () => D.spm(rng, L1.map((x) => [`»${x[0]}«`, x[3], [x[4]]]), { calc: 'besked', under: true }));
    h += X.sec('Hvad er det, man ikke kan se i en besked?', () => D.apen('for eksempel: ansigtet, og om stemmen er glad eller sur', X.lines(2)));
  } else if (level === 2) {
    const L = Q.slice(4, 7);
    h += X.sec('Hvordan kan beskeden læses? Skriv to måder.', () => D.tabell(['Beskeden', 'Den, der skriver, er måske', 'eller måske'], L.map((x) => [`»${x[0]}«`, { k: `for eksempel ${x[1]}`, c: 'maade1' }, { k: `for eksempel ${x[2]}`, c: 'maade2' }]), [1, 1.2, 1.2], { fs: 17 }));
    h += X.sec('Vælg en af beskederne. Skriv den, så ingen er i tvivl.', () => D.apen(`for eksempel: ${L[0][3]}`, X.lines(3)));
    h += X.sec('Tegn et ansigt til beskeden. Hvordan har personen det?', () => D.par([X.open('Eleven tegner selv.', D.felt('', 200, 150), 'egne'), D.apen(EGNE, X.lines(3, { w: W - 210 }))]));
  } else {
    const L = Q.slice(7, 9);
    h += X.sec('Skriv beskeden, så den er venlig og klar. Hvorfor er den bedre nu?', () => L.map((x, i) => X.row(X.num(i) + X.t(`»${x[0]}«`, 18), 8) + D.apen(`for eksempel: ${x[3]} Nu ved man, hvad jeg mener.`, D.linje('Besked', { lw: 90 }) + D.linje('Den er bedre, fordi', { lw: 160 }))).join(''));
    h += X.sec(nth(['Din ven skriver: »Jeg gider ikke i dag.« Hvad svarer du?', 'Din makker skriver: »Hvorfor sagde du det?« Hvad svarer du?', 'En fra klassen skriver: »Nå.« Hvad svarer du?', 'Din fætter skriver: »Du er da mærkelig.« Hvad svarer du?', 'Din ven skriver: »Lad mig være.« Hvad svarer du?'], v), () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvornår er det bedst at vente med at svare?', () => D.apen('for eksempel: når jeg er vred', X.lines(1)));
    h += X.sec('Skriv et godt råd om beskeder til en, der lige har fået telefon.', () => D.apen(EGNE, X.lines(2)));
  }
  X.note('En kort besked er ikke uvenlig i sig selv. Den mangler bare det, stemmen plejer at fortælle. Læs beskederne højt på flere måder.');
  return h;
}

/* ---------------------------------------------------------------- handwriting */
function haand({ level, v }) {
  let h = ''; const a = tx(B.HAAND, level, v), b = tx(B.HAAND, level, v, 1);
  const forbillede = (s) => D.C(X.t(s, 21), W, 44, 'padding:4px 14px;');
  if (level === 1) {
    h += X.sec('Skriv sætningen med din pæneste skrift.', () => a.s.map((s) => forbillede(s) + D.apen(s, X.lines(1, { h: 56 }), 'afskrift')).join(''));
    h += X.sec('Se på din skrift. Farv cirklen, når det passer.', () => D.sjekk(['Bogstaverne er lige store.', 'Der er plads mellem ordene.', 'Bogstaverne står på linjen.'], 48));
    h += X.sec('Vælg den sætning, du vil gøre pænere. Skriv den igen.', () => D.apen(a.s.join(' / '), X.lines(1, { h: 56 }), 'afskrift'));
    h += X.sec('Hvad blev bedre?', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Bind bogstaverne sammen. Skriv hvert par, til linjen er fuld.', () => a.par.split(' ').map((p) => X.row(`<div style="width:48px">${X.t(p, 24)}</div>` + D.apen(`${p} ${p} ${p}`, X.lines(1, { w: W - 56, h: 56 }), 'bogstavpar'), 8)).join(''));
    h += X.sec('Skriv ordene. Løft kun blyanten, når du skal.', () => X.row(a.ord.map((o) => X.col(X.t(o, 21) + D.apen(o, X.lines(1, { w: third, h: 56 }), 'afskrift'), 2)).join(''), 8));
    h += X.sec('Skriv de to sætninger så jævnt, du kan.', () => D.C(X.p(b.s.join(' '), W - 32, 19), W, 44) + D.apen(b.s.join(' '), X.lines(2, { h: 56 }), 'afskrift'));
    h += X.sec('Hvilket par er sværest at binde sammen?', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec(`Skriv ${nth(B.HAANDOM, v)}. Skriv, så en anden kan læse det.`, () => D.apen(EGNE, X.lines(6, { h: 52 })));
    h += X.sec('Lad en makker læse højt. Hvilke ord var svære at læse?', () => D.apen(EGNE, X.lines(1)));
    h += X.sec('Skriv de ord igen, så de er lette at læse.', () => D.apen(EGNE, X.lines(1, { h: 52 })));
    h += X.sec('Se på din skrift. Farv cirklen, når det passer.', () => D.sjekk(['lige store', 'plads mellem', 'på linjen', 'bundet sammen'], 44));
  }
  X.note('Målet er en skrift, som andre kan læse, ikke en bestemt slags skrift. Brug den form for bogstaver, som klassen har lært. Sid med støtte til armen og papiret lidt på skrå.');
  return h;
}

/* ---------------------------------------------------------------- the Nordic languages, dialects, many languages, old and new, speech and writing */
function norden({ level, v }, rng) {
  let h = ''; const L1 = n(B.ORD3, 1, v, 5, 'o3'), R = B.ORD3.filter((x) => !L1.includes(x)), f1 = [nth(B.FALSK.filter((x) => x[1] === 'svensk'), v), nth(B.FALSK.filter((x) => x[1] === 'norsk'), v)], fr = B.FALSK.filter((x) => !f1.includes(x));
  if (level === 1) {
    h += X.sec('Hvad betyder ordet på dansk? Skriv bogstavet.', () => { const L = L1.filter((x) => x[0] !== x[1] || x[0] !== x[2]).slice(0, 4); return D.koble(rng, L.map((x, i) => [i % 2 && x[1] !== x[0] ? `${x[1]} (norsk)` : x[2] !== x[0] ? `${x[2]} (svensk)` : `${x[1]} (norsk)`, x[0]]), { lw: H2, fs: 18 }); });
    h += X.sec('Pas på! Ordet ligner et dansk ord, men det betyder noget andet. Hvad betyder det?', () => D.spm(rng, f1.map((x) => [`${x[0]} (${x[1]}): »${x[2]}«`, x[3], [x[4]]]), { calc: 'falsk' }));
    h += X.sec('Hvilket af ordene var lettest at gætte? Hvorfor?', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const L = X.rot(R, v * 2).slice(0, 5), F = X.rot(fr, v).slice(0, 2);
    h += X.sec('Læs ordene højt. Skriv dem på dansk.', () => D.tabell(['norsk', 'svensk', 'dansk'], L.map((x) => [x[1], x[2], { k: x[0], c: 'tilbage' }]), [1, 1, 1.4], { fs: 18 }));
    h += X.sec('Falske venner: Hvad tror en dansker? Hvad betyder ordet?', () => D.tabell(['ordet', 'en dansker tror', 'det betyder'], F.map((x) => [`${x[0]} (${x[1]})`, { k: x[4], c: 'tror' }, { k: x[3], c: 'betyder' }]), [1, 1.2, 1.2], { fs: 17 }) + D.boks(X.unpat(rng, F.flatMap((x) => [x[3], x[4]]), () => 0).slice().sort().join(' · '), { fs: 17, mid: true }));
    h += X.sec('Skriv en sætning på dansk med et af ordene.', () => D.apen(EGNE, X.lines(1)));
  } else {
    const L = X.rot(R, v * 2 + 5).slice(0, 4), F = X.rot(fr, v + 2).slice(0, 2);
    h += X.sec('Læs de tre sprog. Hvor ligner ordene hinanden mest? Forklar med to eksempler.', () => D.tabell(['dansk', 'norsk', 'svensk'], L, [1, 1, 1], { fs: 18 }) + D.apen('Eleven peger på ord, der har de samme bogstaver, for eksempel dansk og norsk.', X.lines(2)));
    h += X.sec('Hvad kan gå galt, når en dansker hører det her? Forklar.', () => D.svar(F.map((x) => [`»${x[2]}« (${x[1]})`, `${x[0]} betyder ${x[3]}, men danskeren tror, det er ${x[4]}`]), 1, { calc: 'galt' }));
    h += X.sec('Hvad kan man gøre, når man ikke forstår en fra Norge eller Sverige?', () => D.apen('for eksempel: Bede om at få det sagt langsommere, pege, tegne eller bruge et andet ord.', X.lines(2)));
  }
  X.note('Ordene kan høres udtalt på nettet i ordbøgerne for svensk og norsk. »Falske venner« er ord, der ligner hinanden, men betyder noget forskelligt.');
  return h;
}
function tvilling({ level, v }, rng) {
  let h = ''; const L1 = n(B.TVIL, 1, v, 5, 'tw'), MO = ['g–k', 'b–p', 'd–t'];
  if (level === 1) {
    h += X.sec('Find det svenske ord, der passer. Skriv bogstavet.', () => D.koble(rng, n(B.TVIL2.filter((x) => x[0] !== x[1]), 1, v, 5, 't2').map((x) => [x[0], x[1]]), { lw: H2, fs: 19 }));
    h += X.sec('Hvad er skiftet ud i det svenske ord?', () => D.gruppe(rng, lige(rng, B.TVIL, (x) => x[2], 1, v, { 'g–k': 1, 'b–p': 1, 'd–t': 1 }, 'mo').map((x) => [`${x[0]} → ${x[1]}`, MO.indexOf(x[2])]), MO, { calc: 'moenster', fast: true, qs: 19 }));
    h += X.sec('Skriv et ord, der er ens på dansk og svensk.', () => D.apen('for eksempel: hund, kniv, katt er næsten ens'.replace(', katt er næsten ens', ' eller hus'), X.lines(1)));
  } else if (level === 2) {
    const M = lige(rng, B.TVIL.filter((x) => !['hvid', 'æble', 'råbe'].includes(x[0])), (x) => x[2], 2, v, { 'g–k': 1, 'b–p': 1, 'd–t': 1 }, 'mk'), L = X.rot(B.TVIL.filter((x) => !L1.includes(x) && !M.includes(x)), v).slice(0, 4);
    h += X.sec('Skriv det danske ord.', () => D.skrivrad(L.map((x) => [`${x[1]} (svensk)`, x[0]]), { calc: 'svda', lw: 300, qs: 19 }));
    h += X.sec('Brug mønsteret. Gæt det svenske ord.', () => D.regel('Hvor vi på dansk skriver *b, d* eller *g*, skriver man på svensk tit *p, t* eller *k*.', { fs: 16 }) + D.skrivrad(M.map((x) => [`${x[0]} (${x[2]}${/e$/.test(x[0]) && /a$/.test(x[1]) ? ', e–a' : ''}${/ø/.test(x[0]) ? ', ø–ö' : ''})`, x[1]]), { calc: 'dasv', lw: 300, qs: 19 }));
    h += X.sec('Hvilket svensk bogstav ligner æ? Hvilket ligner ø?', () => D.apen('ä ligner æ, og ö ligner ø', X.lines(1), 'bogstaver'));
  } else {
    const S = [['Jag har en hund och en katt.', 'Jeg har en hund og en kat.'], ['Kan du se en röd båt?', 'Kan du se en rød båd?'], ['Min skola är stor och vit.', 'Min skole er stor og hvid.'], ['Vi vill köpa mjölk och en kaka.', 'Vi vil købe mælk og en kage.'], ['Hunden kan simma i sjön.', 'Hunden kan svømme i søen.'], ['Jag äter ett äpple i dag.', 'Jeg spiser et æble i dag.'], ['Hon ropar på sin katt.', 'Hun råber på sin kat.'], ['Vi bor i ett litet hus.', 'Vi bor i et lille hus.'], ['Han äter bröd och ost.', 'Han spiser brød og ost.'], ['Jag dricker saft i skolan.', 'Jeg drikker saft i skolen.']], a = X.rot(S, v * 3).slice(0, 3);
    h += X.sec('Læs de svenske sætninger højt. Skriv dem på dansk.', () => D.svar(a.map((x) => x), 1, { calc: 'svsaet', qs: 18 }));
    h += X.sec('Hvilke ord hjalp dig med at forstå? Hvilke var svære?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvilke mønstre har du fundet? Skriv et eksempel til hvert.', () => D.apen('for eksempel: g bliver til k: bog, bok; b bliver til p: æble, äpple; e bliver til a: skole, skola', X.lines(3), 'moenstre'));
  }
  X.note('Dansk og svensk kommer af det samme gamle sprog. Derfor er mange ord næsten ens. Mønstrene passer tit, men ikke altid.');
  return h;
}
function norsk({ level, v }, rng) {
  let h = ''; const t = tx(B.NORSK, level, v);
  h += X.sec('Læs teksten på norsk. Læs den gerne højt.', () => D.avsnitt(t.a, { t: t.t, p: t.p, sz: 84, fs: level === 1 ? 18 : 17 }));
  const ord = () => D.boks(t.o.map(([a, b]) => `${a} = ${b}`).join('  ·  ').replace(/ {2}/g, ' '), { fs: 16, mid: true });
  if (level === 1) {
    h += X.sec('Brug ordene. Sæt ring om det rigtige svar.', () => ord() + D.spm(rng, t.q, { calc: 'norsk' }));
    h += X.sec('Skriv et norsk ord fra teksten, du forstod med det samme.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    h += X.sec('Er sætningen rigtig?', () => ord() + D.stemmer(rng, t.s, { navn: ['ja', 'nej'], calc: 'norskja' }));
    h += X.sec('Svar på dansk.', () => D.svar(t.q.slice(0, 2).map((q) => [q[0], q[1]]), 1, { calc: 'norskskriv' }));
    h += X.sec('Find to norske ord, der næsten er danske. Skriv dem på begge sprog.', () => D.apen(EGNE, X.lines(1)));
  } else {
    h += X.sec('Hvad tror du, de norske ord betyder? Brug teksten.', () => X.grid(t.o.map(([a, b]) => D.K(X.row(`<div style="width:120px">${X.t(a, 18)}</div>` + X.open(b, X.lines(1, { w: H2 - 154, h: 46, write: b }), 'norskord:' + a), 6), H2, 52, 'padding:2px 12px;')), 2, 6));
    h += X.sec('Fortæl på dansk, hvad der sker. Skriv det vigtigste.', () => D.apen('Eleven genfortæller på dansk.', X.lines(4, { h: 41 })));
    h += X.sec('Hvad er forskelligt på norsk og dansk? Skriv to ting.', () => D.apen('for eksempel: Der er flere k, p og t og flere dobbelte bogstaver til sidst.', X.lines(2, { h: 41 })));
  }
  X.note('Teksten er på bokmål. Norske citattegn vender den anden vej: «Hei». Lad eleverne læse højt med det samme; mange ord er lettere at høre end at se.');
  return h;
}
function dialekt({ level, v }, rng) {
  let h = ''; const Q = X.rot(B.DIAL, i5(v) * 2), L1 = Q.slice(0, 5), R = Q.slice(5);
  const under = (x) => (s) => D.esc(s).replace(new RegExp(`(^|[^\\p{L}])(${x[2]})(?!\\p{L})`, 'iu'), (m, a, b) => `${a}<span style="${D.RM}">${b}</span>`);
  if (level === 1) {
    h += X.sec('Hvad betyder det røde ord? Skriv bogstavet.', () => D.regel('En *dialekt* er den måde, man taler dansk på i en del af landet.', { fs: 16 }) + D.koble(rng, L1.map((x) => [`${x[0]}: »${x[1].replace(new RegExp(x[2], 'i'), (m) => `*${m}*`)}«`, x[3]]), { lw: 470, html: (s) => D.esc(s).replace(/\*([^*]+)\*/g, `<span style="${D.RM}">$1</span>`) }));
    h += X.sec('Læs sætningerne højt. Vælg tre, og skriv dem på rigsdansk.', () => D.apen(L1.map((x) => `${x[2]}: ${x[4]}`).join(' '), X.lines(3), 'torigsdansk'));
    h += X.sec('Hvad siger man, hvor du bor? Skriv et ord, som ikke alle i landet bruger.', () => D.apen(EGNE, X.lines(2)));
  } else if (level === 2) {
    const L = R.slice(0, 3);
    h += X.sec('Skriv sætningen på rigsdansk.', () => D.regel('*Rigsdansk* er det dansk, som man bruger i hele landet.', { fs: 16 }) + D.svar(L.map((x) => [`${x[0]}: »${x[1]}«`, x[4]]), 1, { calc: 'rigsdansk' }));
    h += X.sec('To børn mødes. Den ene bruger et af ordene. Skriv, hvad de siger.', () => D.apen(EGNE, X.lines(3)));
    h += X.sec('Hvorfor er det godt, at vi har dialekter?', () => D.apen(EGNE, X.lines(2)));
  } else {
    const L = R.slice(3, 5);
    h += X.sec('Hvordan siger man det der, på rigsdansk og hos jer?', () => D.tabell(['der', 'på rigsdansk', 'hos os'], L.map((x) => [`»${x[2]}« (${x[0]})`, { k: x[3], c: 'rigsord' }, { k: 'Eleven skriver, hvad man siger, hvor eleven bor.', c: 'egne' }]), [1.3, 1, 1.2], { fs: 17 }));
    h += X.sec('Spørg tre voksne: Hvilket ord sagde man, hvor du voksede op? Skriv det, og skriv, hvad det betyder.', () => D.tabell(['navn', 'sted', 'ordet', 'betyder'], [1, 2, 3].map(() => [{ k: 'Eleven spørger.', c: 'egne' }, { k: 'Eleven spørger.', c: 'egne' }, { k: 'Eleven spørger.', c: 'egne' }, { k: 'Eleven spørger.', c: 'egne' }]), [1, 1, 1, 1.2]));
    h += X.sec('Hvilket ord kan du bedst lide? Hvorfor?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvornår er det bedst at skrive på rigsdansk?', () => D.apen('for eksempel: når alle i landet skal kunne læse det', X.lines(1)));
  }
  X.note('Kun det ene ord er dialekt; resten er skrevet som rigsdansk, så alle kan læse det. Ingen måde at tale på er rigtigere end en anden. Folk fra det samme sted taler også forskelligt.');
  void under; return h;
}
function mange({ level, v }, rng) {
  let h = ''; const L1 = X.rot(B.UDEN, i5(v)).slice(0, 4), M3 = B.MANGE;
  if (level === 1) {
    const pos = X.positions(rng, 4, 4);
    h += X.sec('I hver række betyder ordene det samme. Hvilket begynder med et andet bogstav?', () => L1.map((x, i) => D.K(X.row(X.num(i) + (['mor', 'te'].includes(x[2]) ? '<div style="width:42px"></div>' : D.pc(x[2], 42)) + D.wpick(rng, x[1], x[0], pos[i], { fs: 18, h: 36, pad: 13, gap: 10, cls: 'no-pos', calc: `andet:${x[2]}` }), 12), W, 52, 'padding:4px 12px;')).join(''));
    h += X.sec('Hvad betyder ordet på dansk? Skriv bogstavet.', () => { const S = n(M3.filter((x) => !L1.some((y) => y[2] === x[0])), 1, v, 4, 'mg'); return D.koble(rng, S.map((x, i) => [`${x[1 + ((i + v) % 3)]} (${B.SPROG[1 + ((i + v) % 3)]})`, x[0]]), { lw: H2, fs: 18 }); });
    h += X.sec('Hvordan siger du »mor« på et andet sprog? Skriv det.', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    const L = n(M3, 2, v, 4, 'm2');
    h += X.sec('Se på ordene på fem sprog. Skriv det danske ord.', () => D.tabell(['dansk', 'engelsk', 'tysk', 'polsk', 'arabisk'], L.map((x) => [{ k: x[0], c: 'padansk' }, x[1], x[2], x[3], x[4]]), [1.3, 1, 1.2, 1, 1], { fs: 17 }));
    h += X.sec('Hvilke to af ordene fra samme række ligner hinanden mest? Skriv dem.', () => D.apen('for eksempel: det engelske og det tyske ord', X.lines(1)));
    h += X.sec('Lær en makker et ord på et sprog, du kender. Skriv ordet, og hvad det betyder.', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Hvorfor tror du, at nogle ord næsten er ens på mange sprog?', () => D.apen('for eksempel: Sprogene er i familie, eller ordet er rejst med en ting, folk købte og solgte.', X.lines(2)));
  } else {
    const L = n(M3, 3, v, 2, 'm3');
    h += X.sec('Skriv ordene på et sprog, du kender, eller spørg en, der taler et andet sprog.', () => D.tabell(['dansk', 'engelsk', 'tysk', 'polsk', 'arabisk', 'mit sprog'], L.concat([M3.find((x) => !L.includes(x))]).map((x) => [...x, { k: EGNE, c: 'egne' }]), [0.9, 1, 1.1, 1, 1, 1.5], { fs: 16 }));
    h += X.sec('Hvilket sprog ligner dit ord mest? Hvordan kan du se det?', () => D.apen(EGNE, X.lines(2)));
    h += X.sec('Skriv en hilsen på tre sprog. Skriv, hvilket sprog det er.', () => D.apen('for eksempel: hej (dansk), hello (engelsk), hallo (tysk)', X.lines(3)));
    h += X.sec('Hvad er godt ved at kunne flere sprog?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('De arabiske ord er skrevet med vores bogstaver, som de omtrent lyder. Lad børnene være eksperter i deres egne sprog, men spørg først, om de har lyst.');
  return h;
}
function gamle({ level, v }, rng) {
  let h = ''; const G = n(B.GAMLE, 1, v, 4, 'ga'), N = n(B.NYE, 1, v, 4, 'ny'), Gr = B.GAMLE.filter((x) => !G.includes(x)), Nr = B.NYE.filter((x) => !N.includes(x));
  if (level === 1) {
    h += X.sec('Hvad betyder det gamle ord? Skriv bogstavet.', () => D.koble(rng, G, { lw: 256, fs: 17 }));
    h += X.sec('Var ordet i brug, da din oldemor var barn, eller er det nyt?', () => D.gruppe(rng, X.unpat(rng, X.rot(Gr, v).slice(0, v % 2 ? 2 : 3).map((x) => [x[0], 0]).concat(N.slice(0, v % 2 ? 3 : 2).map((x) => [x[0], 1])), (x) => x[1]), ['gammelt', 'nyt'], { calc: 'alder', fast: true }));
    h += X.sec('Hvilket nyt ord bruger du tit? Hvad betyder det?', () => D.apen(EGNE, X.lines(1)));
  } else if (level === 2) {
    const L = X.rot(Gr, v).slice(0, 3), M2 = X.rot(Nr, v).slice(0, 2);
    h += X.sec('Forklar de gamle ord. Gæt først, og spørg eller slå op bagefter.', () => D.svar(L.map((x) => [x[0], x[1]]), 1, { calc: 'gammelt' }));
    h += X.sec('Forklar de nye ord for en, der levede for hundrede år siden.', () => D.svar(M2.map((x) => [x[0], `for eksempel: ${x[1]}`]), 1, { calc: 'nyt' }));
    h += X.sec('Hvorfor holder vi op med at bruge nogle ord?', () => D.apen('for eksempel: Vi bruger ikke tingen mere, eller den har fået et nyt navn.', X.lines(2)));
  } else {
    const L = X.rot(Gr, v + 3).slice(0, 2);
    h += X.sec('Spørg en, der er meget ældre end dig, om tre gamle ord. Skriv dem.', () => D.tabell(['ordet', 'det betyder', 'hvem fortalte det?'], [1, 2, 3].map(() => [{ k: 'Eleven spørger.', c: 'egne' }, { k: 'Eleven spørger.', c: 'egne' }, { k: 'Eleven spørger.', c: 'egne' }]), [1, 1.6, 1]));
    h += X.sec('Skriv to sætninger, der kunne stå i en gammel bog. Brug de to ord.', () => D.ordrad(L.map((x) => x[0]), { fs: 18 }) + D.apen(`${L.map((x) => `${x[0]}: ${x[1]}`).join('; ')}`, X.lines(3)));
    h += X.sec(`Find på et ord til ${nth(['en ting, der kan finde mistede vanter', 'en maskine, der laver lektier om til is', 'en cykel, der kan sejle', 'et tæppe, der synger', 'briller, der kan se i mørke'], v)}. Hvilke ord er det sat sammen af?`, () => D.apen(EGNE, X.lines(2)));
  }
  X.note('Ord kommer og går sammen med tingene. De gamle ord kan stadig stå i bøger. Tag gerne en gammel ting med, hvis skolen har en.');
  return h;
}
function tale({ level, v }, rng) {
  let h = ''; const L1 = n(B.TALE, 1, v, 6, 'ta'), R = B.TALE.filter((x) => !L1.includes(x)).filter((x) => /’/.test(x[0]) && !/tager den uden|af sted/.test(x[1]));
  if (level === 1) {
    h += X.sec('Hvad ligner det mest: tale eller skrift?', () => D.regel('*Tale*: Ord er skåret af (ka’, sku’), eller sætningen går i stå. *Skrift*: hele ord og hele sætninger.') + D.gruppe(rng, X.unpat(rng, L1.map((x, i) => [x[i % 2], i % 2]), (x) => x[1]), ['tale', 'skrift'], { calc: 'taleskrift', fast: true, qs: 17 }));
    h += X.sec('Find selv på en sætning. Skriv den som tale og som skrift.', () => D.apen('for eksempel: Ka’ du hjælpe mig?', D.linje('Tale:', { lw: 70 })) + D.apen('for eksempel: Kan du hjælpe mig?', D.linje('Skrift:', { lw: 70 })));
    h += X.sec('Hvornår skriver man, sådan som man taler?', () => D.apen('for eksempel: i en besked til en ven, i en replik eller i en tegneserie', X.lines(1)));
  } else if (level === 2) {
    const KORT = [['ka’', 'kan'], ['sku’', 'skulle'], ['ha’', 'have'], ['ta’r', 'tager'], ['hva’', 'hvad'], ['ska’', 'skal'], ['ikk’', 'ikke'], ['ve’', 'ved'], ['vil’', 'vil'], ['gi’r', 'giver'], ['bli’r', 'bliver'], ['go’', 'god']].filter((x) => x[0] !== 'vil’'), k = X.rot(KORT, v * 2).slice(0, 6), i = i5(v);
    h += X.sec('Skriv ordet, som det skal stå i skrift.', () => X.grid(k.map(([a, b], j) => D.K(X.row(X.num(j) + `<div style="width:64px">${X.t(a, 20)}</div>` + X.open(b, X.lines(1, { w: H2 - 136, h: 46, write: b }), 'kortord:' + a), 6), H2, 52, 'padding:2px 12px;')), 2, 6));
    h += X.sec('Nogen fortæller. Skriv det, som det kan stå i en bog.', () => D.C(X.p(`»${B.FORT[i]}«`, W - 34, 18, { lh: 26 }), W, 70, 'padding:9px 16px;', ' data-no-text="1"') + D.apen(`for eksempel: ${B.FORTSV[i]}`, X.lines(4), 'taletilskrift'));
    h += X.sec('Hvad har du taget væk?', () => D.apen('for eksempel: øh, altså, gentagelser og halve sætninger', X.lines(1)));
  } else {
    h += X.sec(`Bed en makker fortælle i et halvt minut om ${nth(['sin morgen', 'en sjov film', 'et dyr', 'noget, der gik galt', 'den bedste leg'], v)}. Skriv præcis det, du hører.`, () => D.apen('Eleven skriver, hvad makkeren siger.', X.lines(4)));
    h += X.sec('Skriv det samme, så det kan stå i skolebladet.', () => D.apen(EGNE, X.lines(4)));
    h += X.sec('Hvad kan man høre i tale, som man ikke kan se på skrift?', () => D.apen('for eksempel: stemmen, tempoet, pauserne og latteren', X.lines(1)));
    h += X.sec('Hvad er lettest for dig: at sige det eller at skrive det? Hvorfor?', () => D.apen(EGNE, X.lines(1)));
  }
  X.note('Tale er ikke forkert. Den, der lytter, kan se og spørge. Den, der læser, har kun teksten. Derfor skriver vi hele ord og hele sætninger i breve og fagtekster.');
  return h;
}

const PAGES = {};
PAGES['G3-047'] = { fn: tjek, mode: 'tjek-pastand', short: 'Passer det? Tjek en påstand', aim: 'Eleven tjekker en påstand ved at se, hvem der siger det, hvornår, og om andre siger det samme.', hint: 'Ved personen noget om emnet?' };
PAGES['G3-020'] = { fn: ophav, mode: 'ophavsret', short: 'Hvis billede? Hvis tekst?', aim: 'Eleven spørger om lov og nævner kilden, når andres billeder og tekster bliver brugt.', hint: 'Hvem har lavet det? Har de sagt ja?' };
PAGES['G3-781'] = { fn: computer, mode: 'computer', short: 'Skriv og ret på computer', aim: 'Eleven bruger værktøjer som klip, sæt ind, fortryd og stavekontrol, når en tekst skal rettes.', hint: 'Læs hele sætningen. Giver den mening?' };
PAGES['G3-784'] = { fn: paanettet, mode: 'paa-nettet', short: 'Tænk dig om på nettet', aim: 'Eleven overvejer, hvem der læser med på nettet, og skriver kommentarer, der hjælper.', hint: 'Ville du hænge det op på skolens opslagstavle?' };
PAGES['G3-816'] = { fn: ansigt, mode: 'beskeder', short: 'Beskeder uden ansigt', aim: 'Eleven ser, at en besked kan læses på flere måder, og skriver den venligt og klart.', hint: 'Læs beskeden højt med to forskellige stemmer.' };
PAGES['G3-782'] = { fn: haand, mode: 'haandskrift', short: 'En håndskrift, andre kan læse', aim: 'Eleven skriver i hånden med jævn størrelse, mellemrum, bogstaver på linjen og sammenbinding.', hint: 'Skriv langsomt. Se på linjen, ikke på spidsen af blyanten.' };
PAGES['G3-162'] = { fn: norden, mode: 'nabosprog-norden', short: 'Dansk, norsk og svensk', aim: 'Eleven sammenligner ord på dansk, norsk og svensk og kender nogle falske venner.', hint: 'Sig ordet højt. Hvilket dansk ord lyder det som?' };
PAGES['G3-159'] = { fn: tvilling, mode: 'ordtvillinger-norden', short: 'Dansk og svensk: ordtvillinger', aim: 'Eleven finder mønstre mellem danske og svenske ord, for eksempel g og k, b og p.', hint: 'Skift ét bogstav ad gangen.' };
PAGES['G3-161'] = { fn: norsk, mode: 'laes-norden', short: 'Læs en tekst på norsk', aim: 'Eleven læser en kort tekst på norsk bokmål og svarer på dansk.', hint: 'Spring et svært ord over, og læs videre. Hjælper resten?' };
PAGES['G3-262'] = { fn: dialekt, mode: 'dialekt-norden', short: 'Dialekter i Danmark', aim: 'Eleven kender dialektord fra flere dele af landet og ved, at alle måder at tale på er lige gode.', hint: 'Hvilket ord kunne stå i sætningen i stedet?' };
PAGES['G3-986'] = { fn: mange, mode: 'mange-norden', short: 'Ét ord på mange sprog', aim: 'Eleven sammenligner det samme ord på flere sprog og bruger det sprog, eleven selv kender.', hint: 'Se på det første bogstav, og sig ordet højt.' };
PAGES['G3-113'] = { fn: gamle, mode: 'gamle-ord', short: 'Gamle ord og nye ord', aim: 'Eleven forklarer gamle og nye ord og ser, at sproget ændrer sig sammen med tingene.', hint: 'Se på delene i ordet. Hvad fortæller de?' };
PAGES['G3-707'] = { fn: tale, mode: 'tale-skrift', short: 'Tale og skrift', aim: 'Eleven ser forskel på tale og skrift og skriver talt sprog om til en tekst.', hint: 'Ville du skrive det sådan i en bog?' };
module.exports = { PAGES, build: D.builder(PAGES) };
