/**
 * _da-world-1-a.js: 1. klasse, natur/teknologi, efterår: undringen, vores plet, træerne, svampene, trækfuglene.
 */
'use strict';
const D = require('./_da-world-1-art.js');
module.exports = (K) => {
  const P = [];

  P.push({ id: 'G1-971', per: 1, title: 'Jeg undrer mig, jeg prøver, jeg fortæller', but: 'Stille et spørgsmål om naturen, finde svaret og fortælle, hvordan jeg gjorde.',
    ins: ['Vælg en ting og et spørgsmål. Sæt kryds. Tegn det, du gjorde.', 'Prøve eller spørge? Sæt ring om. Vælg et spørgsmål, og tegn.', 'Prøve eller spørge? Sæt ring om. Skriv et spørgsmål. Tegn og fortæl.'],
    how: 'Find tingene i skolegården. Børnene arbejder to og to: Først gætter de, så prøver de, og til sidst fortæller de. Hav en balje med vand og en vægt klar.',
    know: 'At undre sig, prøve og fortælle er det, en forsker gør. Det er lige så godt at finde ud af, at man gættede forkert. Nogle spørgsmål kan man selv prøve af. Andre må man læse om, eller man må spørge nogen.',
    safe: 'I smager ikke på det, I finder. Vask hænder bagefter.',
    lv: (lv, c) => {
      const T = [['su/grankotte', 'en kogle'], ['!fjaer', 'en fjer'], ['w:sten', 'en sten'], ['g:bogblad', 'et blad'], ['o:pinne', 'en pind'], ['insects and bugs/snail', 'et sneglehus']], S = [['!synker', 'Flyder eller synker den?'], ['!vektskal', 'Er den tung eller let?'], ['!ruller', 'Kan den rulle?'], ['o:lupp', 'Er den ru eller glat?'], ['!flyrbort', 'Kan vinden blæse den væk?']];
      const H = [['body parts/eye', 'Jeg så på den.'], ['body parts/hand', 'Jeg prøvede det.'], ['!spor', 'Jeg spurgte nogen.']];
      const pr = ['Flyder en kogle?', 'Er stenen tungere end fjeren?', 'Kan et agern rulle?', 'Synker en pind?', 'Kan vinden blæse bladet væk?'], sp = ['Hvornår blev skolen bygget?', 'Hvem plantede træet?', 'Hvad hedder kogle på engelsk?', 'Hvem ejer skoven?', 'Hvad legede farmor med?'];
      const vis = c.liste('Hvordan fandt du ud af det? Sæt kryds.', H, { cols: 3, min: 62, max: 84 });
      if (lv === 1) return [c.choix('Vælg en ting. Sæt kryds.', c.prends(T.slice(0, 5), 3), { cols: 3, max: 150 }), c.choix('Vælg et spørgsmål. Sæt kryds.', c.prends(S, 3), { cols: 3, max: 150 }), c.dessine('Tegn det, du gjorde.', '', { min: 150, max: 300 }), vis];
      if (lv === 2) return [c.vf('Kan du prøve det selv, eller må du spørge nogen? Sæt ring om.', pr, sp, 4, { labels: ['prøve', 'spørge'], min: 42, max: 52 }), c.choix('Find en ting ude. Vælg et spørgsmål om den. Sæt kryds.', c.prends(S, 3), { cols: 3, max: 140 }), c.dessine('Tegn.', ['min ting', 'det, jeg gjorde'], { min: 130, max: 260 }), vis];
      return [c.vf('Kan du prøve det selv, eller må du spørge nogen? Sæt ring om.', pr, sp, 3, { labels: ['prøve', 'spørge'], min: 42, max: 46 }), c.ecris(`Skriv et spørgsmål om ${c.un(['en kogle', 'en sten', 'en fjer', 'et blad', 'en pind'])}.`, 1, ''), c.dessine('Tegn det, du gjorde.', '', { min: 116, max: 240 }), vis, c.ecris('Fortæl, hvad du fandt ud af.', 2, 'Jeg fandt ud af, at')];
    } });

  const BES = [['September', 'i september'], ['December', 'i december'], ['Marts', 'i marts'], ['Maj', 'i maj'], ['Et ekstra besøg', 'i dag']];
  P.push({ id: 'G1-011', per: 1, title: 'Vores plet i naturen: samme sted fire gange', but: 'Undersøge det samme sted på fire årstider og sammenligne.',
    ins: ['Tegn pletten, præcis som den er. Sæt kryds ved det, du finder.', 'Skriv datoen. Tegn pletten. Sæt kryds. Skriv sætningen færdig.', 'Skriv dato og grader. Tegn, og sæt kryds. Skriv om det, der er nyt.'],
    how: 'Læg en snor om en plet på en gange en meter, helst under et træ eller ved en hæk tæt på skolen. Gå derhen fire gange: i september, december, marts og maj. Hvert besøg har sin egen side, og der er en ekstra side.',
    know: 'Børnene tegner det, de ser, ikke det, de husker. Hæng siderne op ved siden af hinanden: Så kan alle se, hvad der har ændret sig. Regnvejr er også et godt vejr til et besøg: Så kommer regnormene op.',
    safe: 'Aftal, hvor langt man må gå. Smådyrene bliver på pletten.',
    lv: (lv, c) => {
      const i = (c.no - 1) % 5, [md] = BES[i], F = [['su/pflanze-margerite', 'en blomst'], ['g:bogblad', 'et blad'], ['o:pinne', 'en pind'], ['w:sten', 'en sten'], ['forest creatures/earthworm', 'en regnorm'], ['insects and bugs/snail', 'en snegl'], ['g:froe', 'frø'], ['P:kompost', 'fugtig jord'], ['2:grasstra', 'grønt græs']];
      const liste = c.melange(F).slice(0, lv === 1 ? 6 : 8), plain = (p) => ({ ...p, plain: true });
      const felt = (rows) => plain(c.art('', () => `<div style="display:flex;gap:16px">${rows.map(([l, w]) => K.K.fieldRow(l, w, 44)).join('')}</div>`, { min: 48 }));
      const tegn = plain(c.dessine(`${md}: Tegn pletten, som den er.`, '', { min: 170, max: lv === 1 ? 340 : 260 })), kryds = plain(c.liste('Hvad finder du? Sæt kryds.', liste, { cols: lv === 1 ? 3 : 4, min: 62, max: 84 }));
      if (lv === 1) return [tegn, kryds];
      if (lv === 2) return [felt([['Dato:', 330]]), tegn, kryds, plain(c.ecris('Skriv sætningen færdig.', 2, c.vaih(['Næste gang er der måske', 'Siden efteråret er der ikke mere', 'Efter vinteren er der kommet', 'I løbet af foråret er der kommet', 'Siden sidste gang er'])))];
      return [felt([['Dato:', 330], ['Grader:', 329]]), tegn, kryds, plain(c.ecris(c.vaih(['Hvad er måske anderledes til vinter? Skriv.', 'Hvad er væk siden efteråret? Skriv.', 'Hvad er nyt efter vinteren? Skriv.', 'Hvad er anderledes end i september? Skriv.', 'Hvad er anderledes end sidste gang? Skriv.']), 2, ''))];
    } });

  P.push({ id: 'G1-754', per: 1, title: 'Løvtræ og nåletræ: rod, stamme og krone', but: 'Kende træets dele og kende forskel på løvtræ og nåletræ.',
    ins: ['Skriv bogstavet for hver del. Løvtræ eller nåletræ? Sæt ring om.', 'Skriv bogstavet for hver del. Hvad gør delen? Træk streger.', 'Skriv delens navn. Rigtigt eller forkert? Sæt ring om. Tegn et træ.'],
    how: 'Gå først ud til et træ. Mærk på stammen, følg en gren med øjnene, og find rødder i jorden. Find både blade og nåle.',
    know: 'Bøgen er et løvtræ og taber sine blade om efteråret. Rødgranen er et nåletræ og er grøn hele året. Lærken er også et nåletræ, men den taber nålene. Bark er træets skal.',
    lv: (lv, c) => {
      const PA = ['krone', 'stamme', 'gren', 'rod'], L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const billede = { ...c.grand('Bøgen er et løvtræ. Rødgranen er et nåletræ.', 'traeer', [440, 250], () => D.traeer(at), { min: [182, 176, 146][lv - 1], max: 262 }), plain: true };
      const loev = [['g:bogblad', 'blad fra en bøg'], ['su/eichenblatt', 'blad fra en eg'], ['1:feuilleErable', 'blad fra en ahorn'], ['su/bjorklov', 'blad fra en birk']], naal = [['su/fichtenzweig', 'gren fra en rødgran'], ['su/tallkvist', 'gren fra en skovfyr'], ['su/grankotte', 'kogle fra en rødgran']];
      const goer = c.no % 2 ? [['', 'roden', '', 'suger vand op af jorden'], ['', 'stammen', '', 'holder kronen oppe'], ['', 'bladene', '', 'fanger lyset fra solen'], ['', 'barken', '', 'passer på træet som en jakke']] : [['', 'grenene', '', 'bærer blade og kogler'], ['', 'frøet', '', 'kan blive til et nyt træ'], ['', 'roden', '', 'holder træet fast i jorden'], ['', 'barken', '', 'passer på træet som en jakke']];
      const bog = (o) => c.lettres('Hvilket bogstav står ved delen? Skriv.', PA.map((t) => [t, at[t]]), o);
      if (lv === 1) return [billede, bog({ min: 44, max: 54 }), c.tri('Kommer det fra et løvtræ eller et nåletræ? Sæt ring om.', ['løvtræ', 'nåletræ'], [loev, naal], 3, { min: 56, max: 72 })];
      if (lv === 2) return [billede, bog({ min: 44, max: 50 }), c.relie('Hvad gør delen? Træk streger.', goer, 4, { min: 46, max: 60, lw: 220, rw: 350 })];
      return [billede, c.mots('Hvad hedder delen ved bogstavet? Skriv ordet.', 'ABCD'.split('').map((l, i) => ['', l, L[i]]), 4, { cols: 2, min: 44, fixe: true }), c.vf('Rigtigt eller forkert? Sæt ring om.', ['Rødderne er nede i jorden.', 'Bøgen taber sine blade om efteråret.', 'Rødgranen er også grøn om vinteren.', 'Grenene vokser ud fra stammen.'], ['Rødderne sidder øverst på træet.', 'Rødgranen taber alle sine nåle om efteråret.', 'Bøgen har nåle.', 'Stammen vokser ud fra et blad.'], 3, { min: 42 }), c.dessine('Tegn et træ, du kender. Tegn også rødderne.', '', { min: 80, max: 200 })];
    } });

  P.push({ id: 'G1-764', per: 1, title: 'Hvilket træ er det? Blade, frø og kogler', but: 'Kende almindelige træer på deres blade, frø og kogler.',
    ins: ['Hvad hører sammen? Træk streger. Lim eller tegn et blad.', 'Hvad hører til det samme træ? Træk streger. Hvilket træ er jeg? Sæt kryds.', 'Hvilket træ er det? Skriv. Læs, og sæt kryds. Tegn dit eget blad.'],
    how: 'Saml blade, frø og kogler fra jorden. Læg dem ved siden af billederne: Se på form, kant og størrelse. Sig træernes navne højt sammen.',
    know: 'Frøene fra ahorn har vinger og snurrer rundt, når de falder. Bøgens frø hedder bog, og egens hedder agern. Hestekastanjen hedder tit bare kastanje, men den kan man ikke spise. Bøgen er Danmarks almindeligste løvtræ.',
    safe: 'I smager ikke på bær og frø, I finder ude.',
    lv: (lv, c) => {
      const A = { boeg: ['g:bogblad', 'bøg', 'g:bogknop', 'frø i en skal med pigge'], eg: ['su/eichenblatt', 'eg', '1:gland', 'agern'], ahorn: ['1:feuilleErable', 'ahorn', 'su/ahornfrucht', 'frø med vinger'], birk: ['su/bjorklov', 'birk', 'su/bjorkhange', 'rakler'], gran: ['su/fichtenzweig', 'rødgran', 'su/grankotte', 'en lang kogle'], fyr: ['su/tallkvist', 'skovfyr', 'camping/pinecone', 'en lille, rund kogle'] };
      const fr = (k) => { const [b, n, f, t] = A[k]; return [b, n, f, t, n, t]; }, form = { boeg: 'et ovalt blad med glat kant', eg: 'et blad med runde bugter i kanten', ahorn: 'et stort blad med spidser', birk: 'et lille blad med takket kant' }, ud = (k) => [A[k][0], '', '', form[k], 'blad fra ' + A[k][1], form[k]];
      const q = [['Min stamme er hvid.', 'birk', ['rødgran', 'eg']], ['Mine frø snurrer rundt som en propel.', 'ahorn', ['bøg', 'eg']], ['Mine nåle er korte og stikker lidt. Jeg er grøn hele året.', 'rødgran', ['birk', 'ahorn']], ['Mine blade er ovale og har glat kant.', 'bøg', ['skovfyr', 'ahorn']], ['Mine agern har en lille hat.', 'eg', ['bøg', 'birk']]];
      const blade = [['g:bogblad', '', 'bøg'], ['su/eichenblatt', '', 'eg'], ['1:feuilleErable', '', 'ahorn'], ['su/bjorklov', '', 'birk'], ['su/fichtenzweig', '', 'rødgran']];
      const tre = c.vaih([['eg', 'ahorn', 'gran'].map(fr), ['boeg', 'eg', 'ahorn'].map(ud), ['birk', 'ahorn', 'fyr'].map(fr), ['birk', 'eg', 'boeg'].map(ud), ['eg', 'birk', 'gran'].map(fr)]);
      if (lv === 1) return [c.relie(c.no % 2 ? 'Hvad sidder på det samme træ? Træk streger.' : 'Hvordan ser bladet ud? Træk streger.', tre, 3, { min: 74, max: 104 }), c.dessine(c.un(['Lim eller tegn et blad, du har fundet.', 'Lim eller tegn to forskellige blade.', 'Lim eller tegn et stort og et lille blad.', 'Tegn et blad og de fine streger i det.', 'Lim eller tegn et blad med en flot farve.']), '', { min: 190, max: 320 })];
      if (lv === 2) return [c.relie('Hvad hører til det samme træ? Træk streger.', c.prends(['eg', 'ahorn', 'birk', 'gran', 'fyr'], 4).map(fr), 4, { min: 60, max: 84 }), c.q('Hvilket træ er jeg? Sæt kryds.', q, 3)];
      return [c.mots('Hvilket træ er det? Skriv.', blade, 4, { cols: 2, min: 58 }), c.q('Hvilket træ er jeg? Læs, og sæt kryds.', [q[(c.no - 1) % 5]], 1), c.dessine('Tegn dit eget blad.', '', { min: 100, max: 180 }), c.ecris('Hvordan ser bladet ud? Skriv om form eller farve.', 2, 'Mit blad er')];
    } });

  P.push({ id: 'G1-769', per: 1, title: 'Svampe: Vi kigger, men smager ikke', but: 'Kende svampens dele og vide, hvad jeg gør, når jeg finder en svamp.',
    ins: ['Skriv bogstavet for hver del. Er det klogt? Sæt ring om.', 'Skriv bogstavet for hver del. Hvad gør du? Sæt kryds.', 'Skriv delens navn. Rigtigt eller forkert? Sæt ring om. Skriv et råd.'],
    how: 'Kig under hatten med et lille spejl. Så ser I lamellerne eller de små rør uden at plukke svampen. I klassen kan I undersøge en champignon fra butikken.',
    know: 'En svamp er hverken en plante eller et dyr. Nede i jorden vokser lange, tynde tråde. Det, vi ser, er svampens frugtlegeme. Svampe er med til at nedbryde gamle blade og træ. Nogle svampe har små rør under hatten i stedet for lameller.',
    safe: 'Nogle af de giftigste svampe ligner spisesvampe. Har et barn smagt på en svamp, så ring straks til Giftlinjen 82 12 12 12, som er åben hele døgnet. Er barnet meget dårligt, så ring 1-1-2. Gem svampen eller resten af den.',
    lv: (lv, c) => {
      const PA = ['hat', 'stok', 'lameller', 'tråde i jorden'].slice(0, lv === 1 ? 3 : 4), L = c.melange(PA), at = Object.fromEntries(L.map((x, i) => [x, 'ABCD'[i]]));
      const billede = { ...c.grand('Se på svampen.', 'svamp', [440, 240], () => D.svamp(at), { min: [200, 170, 164][lv - 1], max: 250 }), plain: true };
      const ja = [['P:svampvisa', 'Jeg viser den voksne svampen.'], ['k:tvatta', 'Jeg vasker hænder efter turen.'], ['o:lupp', 'Jeg ser på svampen med lup.'], ['!sopptegning', 'Jeg tegner svampen.']], nej = [['!fluesopp', 'Jeg smager på svampen.'], ['su/kantarell', 'Jeg tager svampen med hjem i smug.'], ['animals/dog', 'Jeg giver hunden svampen.'], ['su/karljohan', 'Jeg sparker til svampen.']];
      const q = [['Din lillebror putter en svamp i munden. Hvad gør du?', 'Jeg henter en voksen med det samme.', ['Jeg venter og ser, om han får det dårligt.', 'Jeg giver ham vand og siger det ikke til nogen.']], ['Du finder en rød svamp med hvide prikker. Hvad gør du?', 'Jeg kigger på den og tegner den.', ['Jeg smager en lille bid af den.', 'Jeg lægger den i min madkasse.']], ['Nogen har spist en svamp. Hvad skal den voksne vide?', 'hvordan svampen så ud', ['hvem der fandt svampen først', 'hvor vi spiste vores madpakker']]];
      const rig = ['Nogle svampe er giftige.', 'Hatten sidder øverst på svampen.', 'Svampen har tråde nede i jorden.', 'Rød fluesvamp er giftig.'], fo = ['Man kan spise alle svampe.', 'Hatten sidder nederst på svampen.', 'En svamp er et dyr.', 'Man kan smage, om en svamp er giftig.'];
      const bog = (o) => c.lettres('Hvilket bogstav står ved delen? Skriv.', PA.map((t) => [t, at[t]]), o);
      if (lv === 1) return [billede, bog({ cols: 3, min: 46, max: 56 }), c.vf('Er det klogt? Sæt ring om.', ja, nej, 3, { labels: ['ja', 'nej'], min: 58, max: 76 })];
      if (lv === 2) return [billede, bog({ min: 44, max: 50 }), c.q('Hvad gør du? Sæt kryds.', q, 2, { stack: true })];
      return [billede, c.mots('Skriv delens navn. Ord: hat, stok, lameller, tråde.', 'ABCD'.split('').map((l, i) => ['', l, L[i].split(' ')[0]]), 4, { cols: 2, min: 48, fixe: true, nobank: true }), c.vf('Rigtigt eller forkert? Sæt ring om.', rig, fo, 3, { min: 42, max: 50 }), c.ecris('Skriv et godt råd om svampe til en ven.', 2, 'Husk, at')];
    } });

  P.push({ id: 'G1-952', per: 1, title: 'Trækfugle og standfugle', but: 'Kende forskel på trækfugle og fugle, der bliver i Danmark om vinteren.',
    ins: ['Flyver fuglen væk, eller bliver den her? Sæt kryds. Tegn en fugl.', 'Flyver fuglen væk, eller bliver den her? Sæt kryds. Hvorfor? Sæt kryds.', 'Skriv fuglens navn. Hvad er rigtigt? Sæt kryds. Skriv om en fugl.'],
    how: 'Kig efter fugle i skolegården en gang om ugen, og skriv op, hvad I ser. Hvornår er svalerne væk? Hvem er her stadig i januar?',
    know: 'En trækfugl flyver til varmere lande om efteråret, fordi der er for lidt mad til den her om vinteren. En standfugl bliver her hele året. Svalen, gøgen og storken flyver til Afrika. Nogle arter gør begge dele: Nogle solsorte trækker væk, og andre bliver.',
    lv: (lv, c) => {
      const vaek = [['P:svala', 'svale'], ['P:gok', 'gøg'], ['birds 2/stork', 'stork']], her = [['w:talgoxe', 'musvit'], ['P:blames', 'blåmejse'], ['!skjaere', 'skade'], ['!graspurv', 'gråspurv']];
      const kol = [['!sorover', 'flyver væk'], ['g:kirke', 'bliver her']];
      const q = [['Hvorfor flyver svalen væk om efteråret?', 'Der er for få insekter om vinteren.', ['Dens unger bor i et andet land.', 'Den er bange for mørket.']], ['Hvad spiser musvitten om vinteren?', 'frø fra foderbrættet', ['små fisk fra søen', 'myg, der flyver over vandet']], ['Hvornår kommer svalen tilbage til Danmark?', 'om foråret', ['juleaften', 'når det er koldest']], ['Hvilken fugl kan du se i haven i januar?', 'en skade', ['en svale', 'en gøg']]];
      if (lv === 3) q.push(['Hvad kalder vi en fugl, der bliver her hele året?', 'en standfugl', ['en trækfugl', 'en rovfugl']]);
      const navn = [['!skjaere', '', 'skade'], ['w:talgoxe', '', 'musvit'], ['P:blames', '', 'blåmejse'], ['P:svala', '', 'svale'], ['P:gok', '', 'gøg'], ['birds 2/stork', '', 'stork']];
      const h = 'Hvad gør fuglen, når vinteren kommer? Sæt kryds.';
      if (lv === 1) return [c.tri(h, kol, [vaek, her], 5, { min: 60, max: 80 }), c.dessine('Tegn en fugl, du har set tæt på skolen.', '', { min: 140, max: 250 })];
      if (lv === 2) return [c.tri(h, kol, [vaek, her], 4, { min: 56, max: 66 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true })];
      return [c.mots('Hvilken fugl er det? Skriv navnet.', navn, 4, { cols: 2, min: 58, max: 74 }), c.q('Hvad er rigtigt? Sæt kryds.', q, 2, { stack: true }), c.ecris('Vælg en fugl. Flyver den væk, eller bliver den her? Skriv.', 2, '')];
    } });

  return P;
};
