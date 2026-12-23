/**
 * _no-world-k-sam-a.js: the Norwegian pages of batch no-world-k (last year of barnehage), society part a: me and my friend, the group,
 * feelings, sharing, kind words, families, then and now. The same form as the nature parts.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, proef, teken, vrij, wissel, eigen, add, pic, cell, wOf, V } = K;
const Z = require('./_no-world-k-blok.js');
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 6. jeg og gruppa */
const LIKER = {
  dyr: [['en hund', 'pets/dog'], ['en katt', 'pets/cat'], ['en kanin', 'farm animals/rabbit'], ['en hest', 'farm animals/horse'], ['en gullfisk', 'pets/goldfish'], ['ei skilpadde', 'pets/tortoise']],
  mat: [['pannekaker', 'o:pannkakor'], ['suppe', 'x:suppe'], ['brødskive', 'x:brodskive'], ['spagetti', 'su/spaghetti'], ['frukt', 'o:frukt'], ['taco', 'x:taco']],
  lek: [['spille fotball', 'a:fotboll'], ['bygge', 'a:bygga'], ['tegne', 's:du-dessin'], ['sykle', 'a:cyklar'], ['danse', 'a:dansar'], ['leke med dukker', 'a:docka']],
  sted: [['stranda', 's:plage'], ['skogen', 'a:skogen'], ['lekeplassen', 'a:parken'], ['biblioteket', 's:salle-biblio'], ['akebakken', 'a:backe'], ['senga mi', 'around the house/bed']],
};
const LIKRAD = [{ lead: 'o:ico-coeurvite', say: 'Hvilket dyr liker du best?', o: LIKER.dyr }, { lead: 'o:couvert', say: 'Hva liker du å spise?', o: LIKER.mat }, { lead: 'toys/ball', say: 'Hva liker du å leke?', o: LIKER.lek }, { lead: 'o:rep-arbre', say: 'Hvor liker du å være?', o: LIKER.sted }];
p('K-750', 'meg', 'Dette er meg: Det liker jeg',
  ['Tegn deg selv. Fargelegg ringen under det du liker.', 'Hva liker du? Fargelegg ringen under det. Tegn noe annet i ruta.', 'Tegn deg selv og en venn. Skriv navnet ditt. Fargelegg ringen under stedet dere liker.'],
  'Fortelle om seg selv: hva jeg liker, hva jeg heter, og hvem jeg er glad i.',
  {
    lv: [
      { zo: 'Gi barnet et speil. Se sammen: Hvordan ser øynene ut? Hvordan er håret? Så tegner barnet seg selv og fargelegger ringen under det det liker i hver rad.', b: [teken({ h: 370 }), eigen({ rijen: LIKRAD.slice(0, 2), k: 4, h: 310 })], key: 'Alt er riktig. Skriv på baksiden det barnet forteller.', praat: 'Hva er det ingen vet om deg ennå?' },
      { zo: 'Les spørsmålet. Barnet fargelegger ringen under det det liker. I den tomme ruta sist i raden tegner barnet noe annet det liker.', b: [eigen({ rijen: LIKRAD, k: 3, h: 690, leeg: true, leadW: 104 })], key: 'Alt er riktig. Spør videre: «Hva er fint med det?»', praat: 'Hvem i gruppa liker det samme som deg?' },
      { zo: 'Barnet skriver navnet sitt på linja, så godt det vil. I den ene ruta tegner barnet seg selv, i den andre en venn: fra barnehagen, familien eller gata. Så velger de et sted sammen og fargelegger ringen under det.', b: [Z.naam({ h: 96, p: 'o:ico-moi' }), teken({ n: 2, h: 380 }), eigen({ rijen: [{ lead: 'o:rep-arbre', say: 'Hvor liker dere å være sammen?', o: LIKER.sted }], k: 4, h: 180 })], key: 'Alt er riktig. La barnet fortelle hvem som er på tegningen.', praat: 'Hva liker du å gjøre sammen med vennen din?' },
    ],
  });

const PAR = [['x:schoenpaar#schoenp', 1, 'skoene', 'Se på skoene.'], ['x:schoenpaar#schoend', 0, 'skoene', 'Se på skoene.'], ['s:paire-tshirtp', 1, 'genseren', 'Se på gensrene.'], ['s:paire-tshirtd', 0, 'genseren', 'Se på gensrene.'], ['s:paire-mainsp', 1, 'armene', 'Se hva de gjør med armene.'], ['x:holder#p', 1, 'det de holder', 'Se hva de holder i hånden.'], ['x:holder#d', 0, 'det de holder', 'Se hva de holder i hånden.'], ['x:luer#p', 1, 'luene', 'Se på luene.'], ['x:luer#d', 0, 'luene', 'Se på luene.']];
p('K-887', 'likulik', 'Likt eller ulikt? Jeg og en venn',
  ['Er det likt eller ulikt? Sett ring rundt riktig tegn.', 'Fargelegg én ring hver. Du: svart ring. Vennen din: oransje ring.', 'Fargelegg én ring hver nederst. Tegn noe som er likt hos dere, og noe som er ulikt.'],
  'Finne noe som er likt, og noe som er ulikt, hos meg og en venn.',
  {
    letop: 'Sammenlign aldri kropp, hudfarge eller hva noen ikke får til. Barna velger selv hva de vil fortelle om seg selv.',
    lv: [
      { zo: 'Les hva barnet skal se etter. Er akkurat det likt hos de to barna, setter barnet ring rundt de to grønne prikkene. Er det ulikt, blir det ring rundt den grønne og den oransje.', b: [oordeel({ n: 4, h: 690, tekens: [['likt', (px) => pic('o:ico-pareil2', px, px, K.again)], ['ulikt', (px) => pic('o:ico-diff', px, px, K.again)]], bank: PAR.map(([q, ok, key, say]) => ({ ok: !!ok, p: q, say, key })) })], praat: 'Hva har du og den som sitter ved siden av deg, som er likt?' },
      { zo: 'To barn arbeider sammen. Barnet som eier arket, bruker den svarte ringen, vennen bruker den oransje. Se etterpå: Hvor har dere valgt det samme?', b: [eigen({ rijen: [{ lead: 'o:couvert', say: 'Hva liker du best å spise?', o: LIKER.mat }, { lead: 'toys/ball', say: 'Hva liker du best å leke?', o: LIKER.lek }, { lead: 'o:ico-coeurvite', say: 'Hvilket dyr liker du best?', o: LIKER.dyr }, { lead: 'o:rep-arbre', say: 'Hvor liker du best å være?', o: LIKER.sted }], k: 4, h: 690, twee: true, leadW: 104 })], key: 'Alt er riktig. Samtalen er det viktige: Hvor valgte dere det samme, og hvor valgte dere ulikt?', praat: 'Kan dere være venner når dere liker forskjellige ting?' },
      { zo: 'To barn sitter sammen. Begynn nederst: Hva vil dere gjøre sammen etterpå? Barnet som eier arket, bruker den svarte ringen, vennen den oransje. Snakk så om hva dere liker. I ruta med to like prikker tegner de noe som er likt hos dem, i den andre ruta noe som er ulikt.', b: [teken({ n: 2, h: 420, bij: ['o:ico-pareil2', 'o:ico-diff'] }), eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Hva vil dere gjøre sammen etterpå?', o: LIKER.lek }], k: 4, h: 250, twee: true, leadW: 104 })], key: 'Alt er riktig. Hjelp med et spørsmål hvis de ikke kommer på noe: «Liker dere begge å danse? Har dere samme farge på luene?»', praat: 'Hva har dere lyst til å lære av hverandre?' },
    ],
  });

const RO_JA = [['puste dypt', 'a:andas'], ['telle sakte', 'a:rakna'], ['se i ei bok', 'a:lashorna'], ['få en klem', 'a:kram'], ['drikke et glass vann', 'a:vatten'], ['gå en tur rundt', 'a:gaut'], ['finne et rolig sted', 'n:rustplek']], RO_NEI = [['slå', 'a:slar#0'], ['kaste ting', 'a:kastar#5'], ['dytte', 'a:knuffar#2'], ['rive ned tårnet', 'a:river#4']];
p('K-708', 'ro', 'Når følelsene blir store: Hva hjelper?',
  ['Du er kjempesint. Hva hjelper? Sett ring rundt alt som hjelper.', 'Først sint, så rolig igjen: Skriv 1, 2, 3 og 4 i riktig rekkefølge.', 'Prøv. Hjalp det deg? Fargelegg én ring i raden. Tegn stedet der du blir rolig.'],
  'Kjenne igjen store følelser og prøve ut hva som hjelper meg å bli rolig.',
  {
    letop: 'Øv på dette i en rolig stund. Et barn midt i et raseri kan ikke lytte ennå: Vær der, snakk lite og pass på at ingen blir skadet.',
    lv: [
      { zo: 'Alle følelser er lov. Det er ikke lov å skade noen eller ødelegge noe. Barnet setter ring rundt det som hjelper så kroppen blir rolig.', b: [alle({ need: 4, n: 8, cols: 2, h: 700, ja: RO_JA, nee: RO_NEI })], praat: 'Hvor i kroppen kjenner du at du er sint?' },
      { zo: 'Fortell til bildene: Et barn er sint. Det sier stopp til seg selv. Det puster rolig. Så forteller det hva som hendte. Barnet skriver tallene.', b: [orde({ cols: 2, h: 690, rijen: [4, 1, 5, 7, 2].map((v) => ['være sint', 'si stopp til seg selv', 'puste rolig', 'fortelle hva som hendte'].map((w, i) => ({ w, p: `s:colere${i + 1}#${v}` }))) })], praat: 'Blås fem ganger sammen, som om dere kjøler varm suppe. Hva merker dere?' },
      { zo: 'Prøv hver ting sammen i ett minutt. Barnet fargelegger ringen etterpå: smil hvis det hjalp, rett munn hvis det hjalp litt, strek hvis det ikke hjalp. I ruta tegner barnet stedet der det blir rolig.', b: [proef({ n: 4, h: 490, headH: 84, leadW: 190, keer: ['x:kijk'], kop: [['det hjelper meg', 'w:hallermed'], ['det hjelper litt', 'w:hallerinte'], ['det hjelper ikke meg', 'x:nietvoormij']], bank: RO_JA }), teken({ h: 190 })], key: 'Svaret er forskjellig fra barn til barn. Heng arket der gruppa har det rolige stedet sitt.', praat: 'Hva kan vi ha på det rolige stedet i barnehagen?' },
    ],
  });

const RG_OK = [
  { ok: true, p: 's:couloir', say: 'Se på gangen.', key: 'går rolig' }, { ok: true, p: 'x:haandopp', say: 'Det er samling. Se på barna.', key: 'rekker opp hånden' }, { ok: true, p: 's:range-caisse', say: 'Leken er slutt. Se på klossene.', key: 'rydder' },
  { ok: true, p: 'a:tvatta#*', say: 'Det er mat om litt. Se på hendene.', key: 'vasker hendene' }, { ok: true, p: 's:balancoire2', say: 'Se på huska.', key: 'venter på tur' }, { ok: true, p: 'a:trostar#*', say: 'Ett av barna er lei seg. Se på det andre.', key: 'trøster' }, { ok: true, p: 's:histoirelue', say: 'En voksen leser. Se på barna.', key: 'lytter' },
];
const RG_NEI = [
  { ok: false, p: 's:couloircourt#*', say: 'Se på gangen.', key: 'løper i gangen' }, { ok: false, p: 's:parlenttous', say: 'Det er samling. Se på barna.', key: 'alle snakker på én gang' }, { ok: false, p: 's:feutresparterre#*', say: 'Tegningen er ferdig. Se på tusjene.', key: 'rydder ikke' },
  { ok: false, p: 's:doublefile', say: 'Se på køen.', key: 'sniker i køen' }, { ok: false, p: 'a:tarallt#*', say: 'Se på tusjene på bordet.', key: 'deler ikke' }, { ok: false, p: 'a:knuffar#*', say: 'Se på hendene til barna.', key: 'dytter' },
];
p('K-960', 'regler', 'Reglene i gruppa vår',
  ['Lytt til regelen. Hvilket bilde passer? Sett ring rundt det.', 'Følger de reglene våre? Sett ring rundt tommel opp eller tommel ned.', 'Hvorfor har vi regelen? Tegn en strek. Tegn en regel du synes er viktig.'],
  'Kjenne reglene i gruppa og forklare hvorfor vi har dem.',
  {
    weten: 'Regler fungerer best når barna har vært med på å lage dem. Tre til fem regler er nok. Ta bilder av barna som viser reglene, og heng dem opp.',
    lv: [
      { zo: 'Les regelen. Barnet finner bildet der barna gjør akkurat det.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 190, bank: [
          { say: 'Inne går vi rolig.', r: ['gå rolig', 's:couloir'], x: [['løpe', 's:couloircourt#3']] }, { say: 'Vi rekker opp hånden i samlingen.', r: ['rekke opp hånden', 'x:haandopp'], x: [['snakke på én gang', 's:parlenttous']] },
          { say: 'Vi rydder etter leken.', r: ['rydde', 's:range-caisse'], x: [['la tusjene ligge', 's:feutresparterre#5']] }, { say: 'Vi deler det som er felles.', r: ['dele tusjene', 'a:delar'], x: [['ha alt selv', 'a:tarallt#2']] },
          { say: 'Vi venter på tur.', r: ['vente ved huska', 's:balancoire2'], x: [['snike i køen', 's:doublefile']] }, { say: 'Vi trøster den som er lei seg.', r: ['trøste', 'a:trostar#5'], x: [['le av noen', 'a:skrattar#1']] },
        ] })], praat: 'Hvilke andre regler har vi? Hvordan kan vi vise dem?' },
      { zo: 'Se på ett bilde om gangen. Spør først: Hva skjer her? Gjør barna det vi har avtalt, blir det ring rundt tommel opp. Hvis ikke, blir det ring rundt tommel ned.',
        b: [oordeel({ n: 6, h: 690, bank: RG_OK.concat(RG_NEI) })], praat: 'Hva kan barnet på bildet med tommel ned gjøre i stedet? Lek det for hverandre.' },
      { zo: 'Spør ved hver regel: Hva kan hende hvis vi ikke gjør det? Barnet tegner en strek fra regelen til grunnen. I ruta tegner barnet en regel som er viktig for det.',
        b: [lijn({ n: 4, h: 480, paren: [{ say: 'Vi går rolig inne. Hvorfor?', l: ['gå rolig', 's:couloir'], r: ['ellers faller noen og slår seg', 's:genou'] }, { say: 'Vi vasker hendene. Hvorfor?', l: ['vaske hendene', 'a:tvatta#1'], r: ['ellers blir flere av oss syke', 'a:hemmasjuk'] }, { say: 'Vi snakker én om gangen. Hvorfor?', l: ['rekke opp hånden', 'x:haandopp'], r: ['ellers blir det for mye støy', 's:af-bruit'] }, { say: 'Vi rydder klossene. Hvorfor?', l: ['rydde', 's:range-caisse'], r: ['ellers finner vi ikke klossene igjen', 'x:leteklosser'] }, { say: 'Vi bytter på leken. Hvorfor?', l: ['bytte på', 's:velotour'], r: ['ellers blir det krangel', 's:sol-tire'] }] }), teken({ h: 196 })],
        key: 'I ruta: barnets egen regel. La barnet fortelle om den.', praat: 'Hvilken regel er vanskelig noen ganger? Hva hjelper da?' },
    ],
  });

const DELE = [{ ok: true, p: 'a:delar', say: 'To barn tegner. Se på tusjene.', key: 'deler tusjene' }, { ok: true, p: 's:velotour', say: 'Se på sykkelen.', key: 'bytter på' }, { ok: true, p: 'a:delarbil', say: 'Se på bilen.', key: 'kjører etter tur' }, { ok: true, p: 'a:hinkdela', say: 'Se på bøtta.', key: 'bærer sammen' }, { ok: true, p: 's:sol-ensemble', say: 'Se på sykkelen.', key: 'sykler sammen' }, { ok: true, p: 'a:turnalle', say: 'Se på bamsen.', key: 'leker sammen' },
  { ok: false, p: 'a:tarallt#*', say: 'To barn vil tegne. Se på tusjene.', key: 'har alt selv' }, { ok: false, p: 'a:drarbil#*', say: 'Se på bilen.', key: 'drar i bilen' }, { ok: false, p: 's:arrache#*', say: 'Se på leken.', key: 'tar leken fra en annen' }, { ok: false, p: 'a:hinktar#*', say: 'Se på bøtta.', key: 'har bøtta selv' }, { ok: false, p: 's:doublefile', say: 'Se på køen.', key: 'sniker i køen' }];
const HODE = { 0: 'o:tete-noe', 1: 'o:tete-ines', 2: 'o:tete-jeanne', 3: 'o:tete-awa', 4: 'o:tete-lea', 5: 'o:tete-karim', 6: 'o:tete-malo' };
add({ h0: ['barnet med lyst hår', HODE[0]], h1: ['barnet med svarte krøller', HODE[1]], h2: ['barnet med brun hestehale', HODE[2]], h3: ['barnet med to knuter i håret', HODE[3]], h4: ['barnet med langt, rødt hår', HODE[4]], h5: ['barnet med blå genser', HODE[5]], h6: ['barnet med kort, svart hår', HODE[6]] });
const TUR = [['0101', 0], ['23232', 3], ['4545', 4], ['061061', 0], ['315315', 3], ['246246', 2], ['16161', 6], ['524524', 5]];
p('K-713', 'dele', 'Bytte på og dele: Hvem sin tur er det?',
  ['Kan begge ha det gøy nå? Sett ring rundt tommel opp eller tommel ned.', 'Hvordan kan de løse det? Tegn en strek fra krangelen til løsningen.', 'Hvem sin tur er det nå? Se godt på rekka, og sett ring rundt barnet.'],
  'Dele leker, vente på tur og finne ut hvem som står for tur.',
  {
    lv: [
      { zo: 'Spør ved hvert bilde: Kan begge ha det gøy når de gjør det slik? Da blir det ring rundt tommel opp. Hvis ikke, blir det ring rundt tommel ned.', b: [oordeel({ n: 4, h: 690, bank: DELE })], praat: 'Hva er greit å dele? Hva er vanskelig å dele?' },
      { zo: 'Til venstre krangler to barn om noe. Til høyre har de løst det. Finn den samme leken og tegn en strek.',
        b: [lijn({ n: 4, h: 690, paren: [{ say: 'Begge vil ha bilen.', l: ['dra i bilen', 'a:drarbil'], r: ['kjøre bilen etter tur', 'a:delarbil'] }, { say: 'Begge vil ha bamsen.', l: ['ikke gi fra seg bamsen', 'a:tarnalle'], r: ['leke sammen med bamsen', 'a:turnalle'] }, { say: 'Ett barn har alle tusjene.', l: ['ha alle tusjene selv', 'a:tarallt'], r: ['ha tusjene midt på bordet', 'a:delar'] }, { say: 'Begge vil sykle.', l: ['dra i sykkelen', 's:sol-tire'], r: ['sykle sammen', 's:sol-ensemble'] }, { say: 'Begge vil huske.', l: ['krangle ved huska', 'a:b1'], r: ['bytte på: ett barn dytter, ett husker', 'a:b6'] }] })], praat: 'Finn på en løsning til. Det er nesten alltid mer enn én.' },
      { zo: 'Fortell: «Barna bytter på huska. Når alle har hatt tur, begynner de forfra igjen.» Barnet leser rekka fra venstre mot høyre og finner ut hvem som skal stå der spørsmålstegnet er.',
        b: [kies({ n: 4, k: 3, h: 690, leadW: 372, picMax: 84, free: true, bank: TUR.map(([s, r]) => ({ say: 'Hvem sin tur er det nå?', lead: `x:${s.length > 5 ? 'rijl' : 'rij'}#${s}?`, r: 'h' + r, x: ['h' + ((r + 2) % 7), ...[...new Set([...s])].filter((q) => Number(q) !== r).map((q) => 'h' + q), 'h' + ((r + 4) % 7)].filter((q, i, a) => a.indexOf(q) === i) })) })],
        weten: 'I noen rekker bytter to barn på, i andre er det tre. Pek og si rekka høyt: «først, så, så, og nå er det …».', praat: 'Hvordan avgjør vi hvem som begynner? Kan dere en telleregle, for eksempel «Elle melle deg fortelle»?' },
    ],
  });

p('K-709', 'snille', 'Snille ord og snille hender',
  ['Er dette snille hender? Sett ring rundt tommel opp eller tommel ned.', 'Er det snilt sagt? Sett ring rundt tommel opp eller tommel ned.', 'Hvordan kan du si det vennligere? Sett ring rundt 1, 2 eller 3.'],
  'Bruke vennlige ord og rolige hender og merke hvordan andre får det.',
  {
    lv: [
      { zo: 'Se sammen på hva hendene gjør. Er det godt for den andre?', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:trostar', say: 'To barn. Se på hendene.', key: 'trøste' }, { ok: true, p: 'a:high', say: 'To barn. Se på hendene.', key: 'gi en high five' }, { ok: true, p: 'a:hjalpupp', say: 'To barn. Se på hendene.', key: 'hjelpe noen opp' }, { ok: true, p: 'a:knyt', say: 'To barn. Se på hendene.', key: 'gi en knokehilsen' }, { ok: true, p: 's:caresse', say: 'Et barn og en hund. Se på hånden.', key: 'klappe hunden' }, { ok: false, p: 'a:slar#*', say: 'To barn. Se på hendene.', key: 'slå' }, { ok: false, p: 'a:knuffar#*', say: 'To barn. Se på hendene.', key: 'dytte' }, { ok: false, p: 's:arrache#*', say: 'To barn og en bil. Se på hendene.', key: 'ta en leke' }, { ok: false, p: 'a:kastar#*', say: 'To barn og en kloss. Se på hånden.', key: 'kaste' }] })], praat: 'Hva fint kan hender gjøre? Finn på fem ting.' },
      { zo: 'Les setningen med vanlig stemme. Blir den andre glad av å høre det, blir det tommel opp. Gjør det vondt inni den andre, blir det tommel ned.', b: [klopt({ n: 6, h: 690, bank: [{ t: 'Så fint at du er her.', ok: true }, { t: 'Skal jeg hjelpe deg?', ok: true }, { t: 'Unnskyld, det var ikke meningen.', ok: true }, { t: 'Vil du leke med meg?', ok: true }, { t: 'Takk for at jeg fikk låne den.', ok: true }, { t: 'Du kan få begynne.', ok: true }, { t: 'Du får ikke være med oss.', ok: false }, { t: 'Så dum du er.', ok: false }, { t: 'Gå vekk, deg leker jeg aldri med.', ok: false }, { t: 'Ha ha, du kan ikke løpe engang.', ok: false }, { t: 'Tegningen din er stygg.', ok: false }, { t: 'Ti stille, du kan ingenting.', ok: false }] })], praat: 'Hvilket snilt ord vil du si til noen i dag?' },
      { zo: 'Les det ett barn sier. Det høres ikke vennlig ut. Les så de tre andre setningene. Hvilken er vennlig og sier likevel det barnet mener?', b: [hoor({ n: 4, h: 690, leadW: 100, bank: [
        { v: '«Gi meg den!»', r: 'Kan jeg få låne den etter deg?', x: ['Nå med én gang, for jeg vil!', 'Du har alltid alt.', 'Ellers er du ikke vennen min.'] }, { v: '«Flytt deg!»', r: 'Kan jeg få komme forbi?', x: ['Du står alltid i veien for alle.', 'Hvis du ikke går, dytter jeg.', 'Skynd deg litt, da.'] },
        { v: '«Det får du ikke til.»', r: 'Skal vi prøve sammen?', x: ['La meg gjøre det, du er for liten.', 'Det klarer til og med en baby.', 'Jeg sa jo at det ville gå galt.'] }, { v: '«Dum tegning!»', r: 'Fortell meg hva du har tegnet.', x: ['Min er mye finere enn din.', 'Jeg ser ingenting i den.', 'Den kan du bare kaste i søpla.'] },
        { v: '«Du får ikke være med.»', r: 'Vi er snart ferdige, så kan du bli med.', x: ['Finn deg noen andre.', 'Vi liker ikke deg.', 'Bare hvis du gir meg noe godt.'] }, { v: '«Slutt med den lyden!»', r: 'Kan du gjøre det litt lavere?', x: ['Du er den som bråker mest av alle.', 'Da lager jeg enda mer lyd enn deg.', 'Du gjør meg gal.'] },
        { v: '«Du ødela tårnet mitt!»', r: 'Tårnet mitt falt. Vil du hjelpe meg?', x: ['Da ødelegger jeg ditt også.', 'Du får aldri bygge her mer.', 'Du gjorde det med vilje, det vet jeg.'] }, { v: '«Nei! Gå vekk!»', r: 'Jeg vil være litt alene nå.', x: ['Jeg liker deg ikke.', 'Du får aldri komme til meg igjen.', 'Hva gjør du her?'] },
      ] })], praat: 'Hvordan høres «vær så snill» ut med sint stemme?' },
    ],
  });

p('K-807', 'nyvenn', 'Bli kjent med en ny venn: Kan jeg være med?',
  ['Er dette en fin måte å bli med på? Sett ring rundt tommelen.', 'Se, si hei, spørre og leke: Skriv 1, 2, 3 og 4 i riktig rekkefølge.', 'Hva kan du si eller gjøre? Sett ring rundt 1, 2 eller 3. Tegn en venn.'],
  'Ta kontakt på en vennlig måte og spørre om å få være med i leken.',
  {
    letop: 'Sier barna nei, trenger barnet en voksen som hjelper. Det er de voksnes ansvar at ingen blir gående alene.',
    lv: [
      { zo: 'To barn leker allerede. Et barn til vil være med. Er det en fin måte å gjøre det på?', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 'a:hej', say: 'Et barn vil være med. Se hva det gjør.', key: 'si hei' }, { ok: true, p: 'a:fraga', say: 'Et barn vil være med. Se hva det gjør.', key: 'spørre: «Kan jeg være med?»' }, { ok: true, p: 'a:bjuder', say: 'Et barn til vil være med. Se hva de andre gjør.', key: 'si: «Kom, så leker vi!»' }, { ok: true, p: 'a:leker', say: 'Se hva barna gjør med ballen.', key: 'leke sammen' }, { ok: true, p: 'a:ser', say: 'Barnet ser først på leken. Så vil det spørre om å få være med.', key: 'se på leken først' }, { ok: false, p: 'a:knuffar#*', say: 'Et barn vil være med. Se hva det gjør.', key: 'dytte' }, { ok: false, p: 's:arrache#*', say: 'Et barn vil være med. Se hva det gjør.', key: 'ta leken' }, { ok: false, p: 'a:tarmossan#*', say: 'Et barn vil være med. Se hva det gjør.', key: 'ta lua' }, { ok: false, p: 'a:river#*', say: 'Et barn vil være med. Se hva det gjør.', key: 'rive ned tårnet' }] })], praat: 'Hva sier du når du vil være med?' },
      { zo: 'Fortell: Et barn ser hva de andre leker. Så sier det hei. Så spør det om å få være med. Til slutt leker de sammen. Barnet skriver tallene.', b: [orde({ cols: 2, h: 690, rijen: [0, 5, 2, 7, 4].map((v) => [['se først', 'ser'], ['si hei', 'hej'], ['spørre om å få være med', 'fraga'], ['leke sammen', 'leker']].map(([w, k]) => ({ w, p: `a:${k}#${v}` }))) })], praat: 'Hva gjør du hvis de sier: «Ikke akkurat nå»?' },
      { zo: 'Les det som hender, og les så de tre setningene. Hvilken hjelper mest? I ruta nederst tegner barnet en venn, eller noen det har lyst til å leke med.', b: [hoor({ n: 3, h: 440, leadW: 200, bank: [
        { v: 'Et nytt barn sitter alene.', lead: 'a:ensam', r: 'Hei, skal vi leke sammen?', x: ['Det er min plass, gå vekk.', 'Du sitter alltid alene, du.', 'Jeg har nok venner fra før.'] }, { v: 'Du vil være med i en lek som er i gang.', lead: 'a:fraga', r: 'Kan jeg få være med etterpå?', x: ['Leken deres er dum.', 'Nå er det jeg som bestemmer i leken.', 'Jeg tar ballen og løper.'] },
        { v: 'Du vet ikke hva et barn heter.', lead: 'a:hej', r: 'Hva heter du? Jeg heter Sam.', x: ['Du der, kom hit med en gang!', 'Jeg kaller deg bare for Rødtopp.', 'Jeg bryr meg ikke om hvem du er.'] }, { v: 'Et barn kan ikke norsk ennå.', lead: 'o:bj-main', r: 'Jeg peker og viser hva vi leker.', x: ['Jeg sier det en gang til, veldig høyt.', 'Da kan du ikke være med.', 'Jeg går, for du skjønner ikke hva jeg sier.'] },
        { v: 'Den andre sier: «Jeg vil tegne alene nå.»', lead: 's:du-dessin', r: 'Greit, kanskje etterpå.', x: ['Da er du ikke vennen min mer.', 'Jeg setter meg her uansett hva du sier.', 'Da sier jeg det til alle.'] }, { v: 'Dere har hatt det gøy, og du skal hjem.', lead: 'n:lopen', r: 'Skal vi leke sammen i morgen også?', x: ['Neste gang velger jeg en annen.', 'Du løper altfor sakte.', 'Du kan rydde alt sammen.'] },
      ] }), teken({ h: 236 })], praat: 'Hvordan kjennes det når noen spør om du vil være med?' },
    ],
  });

/* ================================================================ 7. forskjellige, sammen */
const HJELPM = [{ say: 'Dette barnet sitter i rullestol. Ved døra er det et trinn.', l: ['en rullestol ved et trinn', 's:af-marche'], r: ['ei rampe', 'o:af-rampe'] }, { say: 'Dette barnet hører dårlig.', l: ['høre dårlig', 's:af-entend'], r: ['et høreapparat', 'o:af-appareil'] }, { say: 'Dette barnet synes at lyder er slitsomme.', l: ['slitsomme lyder', 's:af-bruit'], r: ['hørselvern', 'o:af-casque'] }, { say: 'Dette barnet ser alt uklart.', l: ['se uklart', 's:af-voit'], r: ['briller', 'o:lunettes'] }, { say: 'Dette barnet snakker ikke med ord, men peker.', l: ['peke i stedet for å snakke', 's:af-parle'], r: ['kort med bilder', 'x:praatkaart'] }];
p('K-852', 'egenmaate', 'Vi lærer på hver vår måte',
  ['Hva hjelper dette barnet? Tegn en strek.', 'Er dette greit? Sett ring rundt tommel opp eller tommel ned.', 'Det er mange måter. Sett ring rundt alle som går an. Tegn det som hjelper deg.'],
  'Vite at vi lærer på ulike måter, og spørre før vi hjelper noen.',
  {
    letop: 'Snakk om hva som hjelper, ikke om hva noen «mangler». Er det et barn i gruppa som bruker et hjelpemiddel, spør barnet og de hjemme først om det vil fortelle.',
    lv: [
      { zo: 'Les setningen og se sammen: Hva gjør at barnet kan være med?', b: [lijn({ n: 4, h: 690, picMax: 140, paren: HJELPM })], praat: 'Hva hjelper deg når du skal lære noe nytt?' },
      { zo: 'Les det et barn sier eller gjør. Er det greit for den andre?', b: [klopt({ n: 6, h: 690, bank: [{ t: 'Jeg spør: «Vil du ha hjelp, eller vil du klare det selv?»', ok: true }, { t: 'Jeg venter rolig, for du trenger mer tid.', ok: true }, { t: 'Vi forandrer leken så alle kan være med.', ok: true }, { t: 'Jeg ser på deg når jeg snakker, så du kan forstå.', ok: true }, { t: 'Jeg spør hva hørselvernet er til.', ok: true }, { t: 'Jeg dytter rullestolen din uten å spørre.', ok: false }, { t: 'Jeg hermer etter måten du snakker på, for å le.', ok: false }, { t: 'Jeg sier: «Du får ikke være med, du er for sein.»', ok: false }, { t: 'Jeg tar brillene dine for å prøve dem.', ok: false }, { t: 'Jeg snakker til deg som om du var en baby.', ok: false }] })], praat: 'Hvordan kan du spørre om noen vil ha hjelp?' },
      { zo: 'Les spørsmålet. Det er mer enn én måte. Barnet setter ring rundt alle som går an.', b: [alle({ need: 3, n: 5, cols: 5, h: 200, picMax: 104, say: 'Hvordan kan du bli kjent med en fortelling?', ja: [['lytte til den', 'w:ljudbok'], ['se på bildene', 'classroom/book'], ['noen leser høyt', 'a:saga'], ['kjenne med fingrene', 'x:braille']], nee: [['en kost', 'around the house/broom'], ['en kjele', 'kitchen tools/saucepan'], ['en ball', 'toys/ball'], ['en paraply', 'accessories/umbrella']] }), alle({ need: 3, n: 5, cols: 5, h: 200, picMax: 104, say: 'Hvordan kan du fortelle noe til en annen?', ja: [['med stemmen', 's:hej'], ['med tegn', 'o:af-signes'], ['med bildekort', 'x:praatkaart'], ['med en tegning', 'o:ac-peinture']], nee: [['sko', 'x:schoenen'], ['en banan', 'fruits/banana'], ['en svamp', 'kitchen tools/sponge'], ['en stol', 'classroom/chair']] }), teken({ h: 250 })], key: 'I ruta tegner barnet det som hjelper det når det skal lære noe.', praat: 'Hvordan liker du best å lære noe nytt: se, lytte eller prøve selv?' },
    ],
  });

const FAMILIER = [['oma1', 'Her bor et barn med mormoren sin.', 2, 'en mormor og et barn'], ['opaoma', 'Her bor et barn med mormor og morfar.', 3, 'mormor, morfar og et barn'], ['een1', 'Her bor én voksen og ett barn.', 2, 'én voksen og ett barn'], ['een3', 'Her bor én voksen og tre barn.', 4, 'én voksen og tre barn'], ['twee1', 'Her bor mamma, pappa og ett barn.', 3, 'mamma, pappa og ett barn'], ['papas', 'Her bor to pappaer og to barn.', 4, 'to pappaer og to barn'], ['mamas', 'Her bor to mammaer og ett barn.', 3, 'to mammaer og ett barn'], ['groot', 'Her bor bestemor sammen med familien.', 5, 'bestemor, to voksne og to barn'], ['vijf', 'Her bor mamma, pappa og tre barn.', 5, 'mamma, pappa og tre barn']];
const fam = ([k, , , w]) => [w, 'x:gezin#' + k], byF = Object.fromEntries(FAMILIER.map((q) => [q[0], q]));
const FX = { oma1: ['papas', 'twee1', 'een3', 'mamas'], opaoma: ['een1', 'mamas', 'een3', 'papas', 'twee1'], een1: ['papas', 'vijf', 'opaoma', 'mamas'], een3: ['een1', 'papas', 'groot', 'mamas'], twee1: ['een3', 'mamas', 'papas', 'oma1'], papas: ['een3', 'mamas', 'vijf', 'een1'], mamas: ['papas', 'twee1', 'een1', 'een3'], groot: ['papas', 'mamas', 'een3', 'twee1'], vijf: ['een3', 'papas', 'opaoma', 'mamas'] };
p('K-714', 'familier', 'Familier er forskjellige',
  ['Lytt. Hvilken familie er det? Sett ring rundt den.', 'Hvor mange bor her? Tell, og sett ring rundt tallet.', 'Tegn de som hører til hos deg. Fargelegg ringen under det dere liker å gjøre sammen.'],
  'Se at familier er forskjellige, og fortelle hvem som hører til hos meg.',
  {
    letop: 'Et barn kan bo på to steder, i fosterhjem eller hos slektninger. Spør aldri «Hvor er pappaen din?», men «Hvem hører til hos deg?». Ingen må fortelle. Dyr kan være med hvis barnet vil.',
    lv: [
      { zo: 'Les rolig hvem som bor i huset. Barnet ser og teller, og setter ring rundt riktig familie.', b: [kies({ n: 4, k: 2, h: 690, picMax: 160, free: true, namen: false, bank: FAMILIER.map((q) => ({ say: q[1], r: fam(q), g: q[0], x: FX[q[0]].map((k) => fam(byF[k])) })) })], praat: 'Hvilke familier kjenner vi fra bøker? Hvem hører til i dem?' },
      { zo: 'Spør først: «Hvem ser du?» Så teller barnet alle, store og små, og setter ring rundt tallet.', b: [kies({ n: 4, k: 3, h: 690, picMax: 104, leadW: 240, free: true, dubbel: 2, namen: false, bank: FAMILIER.map((q) => ({ say: 'Hvor mange bor her?', lead: 'x:gezin#' + q[0], r: ['tallet ' + q[2], 'x:getal#' + q[2]], x: [q[2] - 1, q[2] + 1, q[2] + 2].filter((z) => z > 0).map((z) => ['tallet ' + z, 'x:getal#' + z]) })) })], praat: 'Hva kan store og små i en familie hjelpe hverandre med?' },
      { zo: 'Spør: «Hvem hører til hos deg?» Det kan være noen som bor i et annet hus, og dyr også. Så fargelegger barnet ringen under det de liker å gjøre sammen.', b: [teken({ h: 440 }), eigen({ rijen: [{ lead: 'o:coeur', say: 'Hva liker dere å gjøre sammen?', o: [['spise sammen', 's:sab-gouter'], ['lese høyt', 'a:saga'], ['gå tur', 'x:turskog'], ['bake', 's:p4'], ['sykle', 'n:achterop'], ['ringe til noen langt borte', 'a:fjarr'], ['spille spill', 'toys/dice'], ['spille musikk', 's:lien-musique']] }], k: 4, h: 240 })], key: 'Alt er riktig. Skriv navnene barnet sier, hvis barnet vil.', praat: 'Hvem er god å spørre når du trenger hjelp?' },
    ],
  });

const VANE = [
  { g: 'taco', hint: 'På fredager skjærer vi opp tomat og salat.', say: 'Hver fredag spiser vi taco.', r: ['taco på bordet', 'x:taco'] }, { g: 'tur', hint: 'På søndager går vi blant trærne.', say: 'Hver søndag går vi tur i skogen.', r: ['tur i skogen', 'x:turskog'] }, { g: 'vaffel', hint: 'Vi lager røre sammen, og så lukter det godt.', say: 'Vi steker vafler sammen med en voksen.', r: ['steke vafler', 'm:vaffel'] }, { g: 'bad', hint: 'På lørdager blir vi våte i håret.', say: 'Hver lørdag er vi i svømmehallen.', r: ['svømme i svømmehallen', 'm:svommehall'] },
  { g: 'telt', hint: 'Om sommeren sover vi ute.', say: 'Hver sommer sover vi i telt.', r: ['et telt i skogen', 'x:teltlangt'] }, { g: 'ring', hint: 'Vi vinker til en som bor langt borte.', say: 'Vi snakker med bestemor på skjermen. Hun bor langt borte.', r: ['snakke med bestemor på skjermen', 'a:fjarr'] }, { g: 'bok', hint: 'Hver kveld får vi høre en fortelling.', say: 'Hver kveld leser vi på senga.', r: ['lese på senga', 's:j-histoire'] }, { g: 'kake', hint: 'Når noen er blitt ett år eldre, synger vi og blåser.', say: 'Når noen har bursdag, lager vi kake med lys.', r: ['ei kake med lys', 'x:taartje#5'] },
  { g: 'baer', hint: 'Om høsten blir vi blå på fingrene.', say: 'Hver høst plukker vi blåbær sammen.', r: ['plukke bær', 'x:baertur'] }, { g: 'musikk', hint: 'Når alle er samlet, lager vi lyd sammen.', say: 'Når vi er sammen, spiller vi musikk.', r: ['spille musikk', 's:lien-musique'] }, { g: 'ake', hint: 'Om vinteren suser vi nedover.', say: 'Hver vinter aker vi i bakken.', r: ['ake i bakken', 'a:backe'] },
];
const VANX = (g) => VANE.filter((q) => q.g !== g && !(['tur', 'baer', 'telt'].includes(g) && ['tur', 'baer', 'telt'].includes(q.g))).map((q) => q.r);
p('K-978', 'vaner', 'Det gjør vi i familien vår',
  ['Lytt til familien. Hvilket bilde passer? Sett ring rundt det.', 'Lytt. Hvilket bilde passer? Sett ring rundt det. Tegn noe dere pleier å gjøre.', 'Fargelegg ringen under det dere gjør, og under det du vil prøve. Tegn to ting dere gjør.'],
  'Fortelle om noe familien pleier å gjøre, og lytte til hva andre gjør.',
  {
    letop: 'En vane trenger ikke å koste penger: Å synge en sang eller gå en bestemt vei hjem er også en tradisjon. Barnet velger selv hva det vil fortelle.',
    lv: [
      { zo: 'Les det ett barn forteller om familien sin. Barnet setter ring rundt bildet som passer.', b: [kies({ n: 4, k: 3, h: 690, picMax: 140, free: true, bank: VANE.map((q) => ({ g: q.g, say: q.say, r: q.r, x: VANX(q.g) })) })], praat: 'Hva har du lyst til å fortelle om?' },
      { zo: 'Les det ett barn forteller. Nå er det en gåte: Hva gjør de? Barnet setter ring rundt bildet. I ruta nederst tegner barnet noe familien pleier å gjøre.', b: [kies({ n: 3, k: 4, h: 440, picMax: 130, free: true, bank: VANE.map((q) => ({ g: q.g, say: q.hint, r: q.r, x: VANX(q.g) })) }), teken({ h: 240 })], key: 'I ruta: Alt er riktig.', praat: 'Hvem fant på det dere pleier å gjøre?' },
      { zo: 'Barnet fargelegger ringen under det familien pleier å gjøre. I rutene tegner barnet to ting: noe de gjør ofte (sola), og noe de gjør en sjelden gang (kaka).', b: [eigen({ rijen: [{ lead: 'o:coeur', say: 'Hva pleier dere å gjøre?', o: VANE.map((q) => q.r) }, { lead: 'o:ico-coeurvite', say: 'Hva har du lyst til å prøve?', o: VANE.map((q) => q.r).reverse() }], k: 4, h: 360 }), teken({ n: 2, h: 310, bij: ['o:soleil', 'x:taartje#5'] })], key: 'Alt er riktig. Heng tegningene opp ved siden av hverandre.', praat: 'Hva kunne gruppa vår pleie å gjøre hver uke?' },
    ],
  });

const FN = [[['en parafinlampe', 'o:av-lampe'], ['ei bordlampe', 'around the house/lamp'], 'lage lys'], [['et vaskebrett', 'm:vaskebrett'], ['en vaskemaskin', 'o:fil#laveLinge'], 'vaske klær'], [['en telefon', 'o:av-tel'], ['en mobiltelefon', 'o:au-tel'], 'ringe'], [['en penn med blekkhus', 'o:av-plume'], ['en kulepenn', 'm:kulepenn'], 'skrive med hånden'], [['en hest med slede', 'm:hestslede'], ['en lastebil', 'vehicles/truck'], 'frakte ting'], [['en tv', 'm:tv60'], ['en tv', 'o:fil#tele'], 'se på film'], [['ei vannpumpe ute', 'n:handpomp'], ['ei vannkran', 'o:robinet'], 'hente vann'], [['en skrivemaskin', 'm:skrivemaskin'], ['en pc', 'w:laptop'], 'skrive brev med bokstavtaster']];
p('K-716', 'fornaa', 'Før og nå: Hva brukte de?',
  ['Hva gjør vi det med nå? Tegn en strek fra før til nå.', 'Er det fra før eller fra nå? Fargelegg riktig ring.', 'Strømmen er borte. Hva kan vi bruke? Sett ring rundt fire ting. Tegn en slik kveld.'],
  'Sammenligne gamle og nye ting og fortelle hvordan folk gjorde det før.',
  {
    weten: 'Inviter gjerne en eldre person til å fortelle, eller lån en gammel gjenstand. Noen gamle ting bruker vi fortsatt: Kosten og stearinlyset er ikke borte.',
    lv: [
      { zo: 'Til venstre er en ting fra gamle dager. Til høyre er det vi bruker til det samme nå. Spør hver gang: Hva brukte de dette til?', b: [lijn({ n: 5, h: 700, picMax: 122, noem: true, paren: FN.map(([l, r, w]) => ({ l, r: r[0] === l[0] ? ['en flat ' + r[0].slice(3), r[1]] : r, say: `${K.cap(l[0])} brukte de til å ${w}.` })) })], praat: 'Hva tror du er lettest å bruke, det gamle eller det nye?' },
      { zo: 'Øverst er et gammelt bilde og et nytt bilde. Barnet ser på én ting om gangen og fargelegger ringen under før eller nå.', b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 160, kop: [['før', 'før', 'o:ico-autrefois'], ['nå', 'nå', 'o:ico-aujourdhui']], bak: [0, 1].map((i) => FN.map((q) => q[i])) })], praat: 'Hva tror du barna lekte med da oldemor var liten?' },
      { zo: 'Fortell: «Strømmen er borte. Alt som må ha ledning i veggen, stopper.» Barnet setter ring rundt fire ting vi kan bruke likevel. I ruta nederst tegner barnet en kveld uten strøm.', b: [alle({ need: 4, n: 9, cols: 3, h: 480, picMax: 128, say: 'Strømmen er borte. Hva kan vi bruke likevel?', ja: ['stearinlys', 'kost', 'bok', 'sykkel', 'blyant', 'ullgenser', 'saks', 'gitar', 'trillebaar'], nee: ['tv', 'vaskemaskin', 'stovsuger', 'brodrister', 'kjoleskap', 'strykejern'] }), teken({ h: 196 })], letop: 'Bare voksne tenner stearinlys, og vi går aldri fra et lys som brenner.', praat: 'Hvordan holdt folk maten kald før de hadde kjøleskap?' },
    ],
  });

module.exports = LIST;
