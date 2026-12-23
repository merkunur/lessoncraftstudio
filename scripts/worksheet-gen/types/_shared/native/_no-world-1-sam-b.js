/**
 * _no-world-1-sam-b.js: 1. trinn, samfunnsfag: familier og språk, stedet vi bor, yrker, 17. mai og Norges symboler. Families
 * of every kind, no money measured, no real address. What belongs to one's own family or place is never keyed.
 */
'use strict';
const D = require('./_no-world-1-art.js');
module.exports = (K) => {
  const P = [];
  const JN = ['ja', 'nei'];

  /* ================= familier og språk */
  P.push({ id: 'G1-774', per: 3, title: 'Spør noen i familien: Hvilke språk snakker vi?', but: 'Spørre noen hjemme om språk og fortelle det i klassen.',
    ins: ['Når sier vi det? Trekk strek. Spør noen hjemme. Kryss av og tegn.', 'Når sier vi det? Trekk strek. Spør noen hjemme. Kryss av og skriv.', 'Hvilket språk er det? Trekk strek. Spør tre spørsmål. Skriv svarene.'],
    how: 'Send arket hjem over helga. Heng opp alle språkene i klassen på en plakat, og lær å si hei på hvert av dem. Dialekter teller også.',
    know: 'Norsk har to skriftspråk, bokmål og nynorsk, og mange dialekter. Samiske språk og norsk er likeverdige i loven. Norsk tegnspråk er også et eget språk. I mange klasser snakker barna flere språk.',
    safe: 'Den barnet spør, kan være en hvilken som helst voksen. Språk er en styrke. Ikke be et barn oversette foran klassen hvis det ikke vil.',
    lv: (lv, c) => {
      const N1 = [['!hilse', 'når vi møtes', '', 'Hei!'], ['k:vinkja', 'når vi går', '', 'Ha det!'], ['k:sover', 'når vi legger oss', '', 'God natt!'], ['c:dukar', 'når vi har spist', '', 'Takk for maten!']];
      const V = [['', 'Hello!', '', 'engelsk'], ['', 'Cześć!', '', 'polsk'], ['', 'Hola!', '', 'spansk'], ['', 'Merhaba!', '', 'tyrkisk'], ['', 'Hejsan!', '', 'svensk'], ['', 'Salaan!', '', 'somali']];
      const M = ['engelsk', 'arabisk', 'polsk', 'somali', 'spansk', 'litauisk', 'ukrainsk'];
      const kryss = (n, h) => c.liste(h, ['norsk', 'samisk', 'tegnspråk'].concat(c.prends(M, n - 4), ['et annet språk']), { cols: 3, min: 44, max: 58 });
      if (lv === 1) return [c.relie('Når sier vi det? Trekk strek.', N1, 3, { min: 78, max: 104 }), kryss(6, 'Spør noen hjemme: Hvilke språk kan du? Kryss av.'), c.dessine('Tegn den du spurte.', '', { min: 150, max: 260 })];
      if (lv === 2) return [c.relie('Når sier vi det? Trekk strek.', N1, 4, { min: 64, max: 80 }), kryss(6, 'Spør noen hjemme: Hvilke språk kan du? Kryss av.'), c.ecris('Hvordan sier du hei på et annet språk?', 1, ''), c.ecris('Hvem spurte du?', 1, 'Jeg spurte')];
      return [c.relie('Alle sier hei. Hvilket språk er det? Trekk strek.', V.filter((x) => x[1] !== 'Cześć!'), 4, { min: 44, max: 54 }), c.ecris('Spør: Hvilke språk kan du?', 2, ''), c.ecris('Spør: Hvilket språk snakket du da du var liten?', 1, ''), c.ecris('Spør: Hvilket ord liker du best? Hva betyr det?', 2, '')];
    } });

  P.push({ id: 'G1-846', per: 3, title: 'Familier gjør det på ulike måter', but: 'Fortelle hva alle familier trenger, og at de gjør det på ulike måter.',
    ins: ['Hva trenger alle barn? Kryss av. Tegn familien din når dere gjør noe.', 'Hva trenger alle barn? Kryss av. Les om Mina og Elias. Kryss av. Tegn.', 'Les om Mina og Elias. Kryss av. Skriv om hjemmet ditt.'],
    how: 'Les om Mina og Elias. Spør: Hva er likt? Hva er ulikt? La barna fortelle det de har lyst til. Ingen måte er mer riktig enn en annen.',
    know: 'Alle barn trenger mat, klær, et sted å bo og noen som tar vare på dem. En familie kan ha én voksen, to mammaer, to pappaer, to hjem, besteforeldre eller fosterforeldre.',
    safe: 'Ikke sammenlign størrelse på hus eller gaver. Vet du om et barn som mangler noe, tar du det opp med hjemmet på tomannshånd.',
    lv: (lv, c) => {
      const ja = [['P:lunch', 'mat'], ['clothing/t-shirt', 'klær'], ['k:sover', 'et sted å sove'], ['k:kram', 'omsorg'], ['k:hemmasjuk', 'hjelp når vi er syke']], nei = [['su/platt-tv', 'stor tv'], ['toys/kite', 'drage'], ['At the Supermarket/candy', 'godteri'], ['1:smartphone', 'mobil']];
      const les = c.lis('', ['Mina bor med mamma i en blokk. Bestefar lager middag på tirsdag.', 'Elias har to hjem. Hos pappa spiser de på gulvteppet, hos mamma ved bordet.'], '');
      const q = [['Hvem lager middag hos Mina på tirsdag?', 'bestefar', ['mamma', 'pappa']], ['Hvor mange hjem har Elias?', 'to', ['ett', 'tre']], ['Hva er likt hos Mina og Elias?', 'De får mat og omsorg.', ['De bor i samme hus.', 'De har samme mamma.']], ['Hvor spiser Elias hos pappa?', 'på gulvteppet', ['ved bordet', 'på trappa']]];
      const fire = c.coche('Hva trenger alle barn? Kryss av.', ja, nei, 2, 2, { cols: 4, min: 130, max: 170 });
      if (lv === 1) return [fire, c.dessine('Tegn familien din når dere gjør noe sammen.', '', { min: 240, max: 400 })];
      if (lv === 2) return [fire, les, c.q('Les om Mina og Elias. Kryss av.', q, 1), c.dessine('Tegn noe dere gjør hjemme hos deg.', '', { min: 100, max: 220 })];
      return [les, c.q('Les om Mina og Elias. Kryss av.', q, 2), c.ecris('Hvordan gjør dere det hjemme hos deg?', 3, 'Hos oss')];
    } });

  /* ================= stedet vi bor */
  const STED = [['w:kyrkan', 'kirke'], ['w:affar', 'butikk'], ['c:back', 'bekk'], ['!minnestein', 'bauta'], ['!lofthus', 'gammelt hus'], ['P:parken', 'lekeplass'], ['c:skog', 'skog'], ['!busskilt', 'busstopp'], ['!naust', 'naust']];
  P.push({ id: 'G1-778', per: 3, title: 'Oppdagelsestur i nærmiljøet', but: 'Gå på tur der vi bor, se nøye etter og fortelle hva vi fant.',
    ins: ['Gå på tur. Kryss av det dere ser. Tegn det du likte best.', 'Hva ser dere? Kryss av. Natur eller laget av mennesker? Kryss av. Tegn.', 'Hva ser dere? Kryss av. Natur eller laget av mennesker? Kryss av. Tegn og skriv.'],
    how: 'Gå en runde på en halvtime. Stopp fire steder og se, lytt og kjenn. Ta med klemmebrett og blyant. Finn ut ett navn: Hvorfor heter veien det den heter?',
    know: 'Et lite sted uten butikk har også spor etter mennesker: et naust, en steingard, en gammel vei. En bauta er en stein som er reist til minne om noe eller noen.',
    safe: 'Gå to og to, med refleksvest og nok voksne. Avtal hvor dere stopper før dere krysser vei.',
    lv: (lv, c) => {
      const n = lv === 1 ? 6 : 6, L = c.prends(STED, n), vis = (a, b) => c.liste('Hva ser dere? Kryss av.', L, { cols: 3, min: a, max: b });
      const mx = ['en bru', 'et hus', 'en benk', 'en vei', 'et skilt'], nx = ['en bekk', 'et tre', 'en stor stein', 'en maur', 'en sky'];
      if (lv === 1) return [vis(80, 112), c.dessine('Tegn det du likte best på turen.', '', { min: 240, max: 400 })];
      if (lv === 2) return [vis(74, 92), c.vf('Er det natur, eller har mennesker laget det? Kryss av.', nx, mx, 4, { labels: ['natur', 'mennesker'], min: 42, max: 50 }), c.dessine('Tegn noe dere fant.', '', { min: 100, max: 200 })];
      return [vis(70, 80), c.vf('Er det natur, eller har mennesker laget det? Kryss av.', nx, mx, 3, { labels: ['natur', 'mennesker'], min: 42, max: 46 }), c.dessine('Tegn noe dere fant.', '', { min: 90, max: 170 }), c.ecris('Skriv hva det er, og hvor det var.', 2, 'Jeg fant')];
    } });

  const PL = [['!bibliotek', 'bibliotek', 'Vi låner bøker.', 'Jeg vil låne en bok.'], ['!legekontor', 'legekontor', 'Legen undersøker oss.', 'Jeg har vondt i øret.'], ['!brannstasjon', 'brannstasjon', 'Brannbilene står klare.', 'Jeg vil se en brannbil.'], ['!kommunehus', 'kommunehus', 'Kommunen har kontor her.', 'Vi skal møte ordføreren.'], ['!idrettsplass', 'idrettsplass', 'Vi trener og spiller kamp.', 'Jeg skal på fotballtrening.'], ['w:affar', 'butikk', 'Vi kjøper mat.', 'Vi trenger melk og brød.']];
  P.push({ id: 'G1-959', per: 3, title: 'Steder der vi bor', but: 'Fortelle hva vi gjør på vanlige steder i kommunen.',
    ins: ['Hva gjør vi der? Trekk strek. Tegn et sted du kjenner.', 'Hva gjør vi der? Trekk strek. Hvor skal de? Kryss av.', 'Hvor skal de? Kryss av. Skriv navnet på stedet. Skriv om et sted.'],
    how: 'Bruk et kart over kommunen, og sett en nål på stedene barna kjenner. Noen steder ligger i nabobygda. Snakk om hvem som jobber der.',
    know: 'Norge er delt i kommuner. Kommunen har ansvar for blant annet skole, barnehage, bibliotek, vann og brannvesen. De som bor der, velger kommunestyret hvert fjerde år.',
    lv: (lv, c) => {
      const R = PL.map(([f, n, g]) => [f, n, '', g]), q = PL.map(([, n, , s], i) => ['«' + s + '»', n, [PL[(i + 2) % 6][1], PL[(i + 4) % 6][1]]]);
      if (lv === 1) return [c.relie('Hva gjør vi der? Trekk strek.', R, 4, { min: 78, max: 102 }), c.dessine('Tegn et sted du kjenner. Hva gjør du der?', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Hva gjør vi der? Trekk strek.', R, 5, { min: 62, max: 74 }), c.q('Hvor skal de? Kryss av.', q, 2)];
      return [c.q('Hvor skal de? Kryss av.', q, 2), c.mots('Hva heter stedet? Se på skiltet og skriv.', PL.map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 66, max: 80 }), c.ecris('Skriv om et sted der du bor.', 2, 'Der jeg bor, er det')];
    } });

  const YRKER = (no) => [['!fisker', 'fisker', 'o:torsk', 'drar garn opp av sjøen', 'Jeg er på sjøen med båten min.'], ['occupations/farmer', 'bonde', 'farm animals/cow', 'steller dyr og dyrker mat', 'Jeg står tidlig opp og melker kuene.'], [no % 2 ? '!sykepleier1' : '!sykepleier2', 'sykepleier', '1:platre', 'hjelper dem som er syke', 'Jeg gir medisin og skifter bandasje.'], ['6:qui-bus', 'bussjåfør', 'vehicles/bus', 'kjører folk trygt fram', 'Jeg åpner dørene på hver holdeplass.'], ['occupations/carpenter', 'snekker', 'around the house/hammer', 'bygger hus', 'Jeg måler, sager og spikrer.'], ['occupations/barber', 'frisør', 'around the house/scissors', 'klipper hår', 'Jeg bruker saks og kam.']];
  P.push({ id: 'G2-687', per: 4, title: 'Yrker der vi bor', but: 'Fortelle hva folk jobber med der vi bor, og hva de bruker.',
    ins: ['Hva gjør de på jobben? Trekk strek. Tegn en jobb du har lyst på.', 'Hva gjør de? Trekk strek. Hvem er jeg? Les og kryss av.', 'Hvem er jeg? Les og kryss av. Skriv navnet på yrket. Skriv om en jobb.'],
    how: 'Inviter en voksen som forteller om jobben sin, gjerne med en ting de bruker. Barna gjetter først hva tingen er til.',
    know: 'Alle yrker er for alle, uansett om man er jente eller gutt. Hva folk jobber med, henger ofte sammen med stedet: fiske langs kysten, gårdsarbeid i bygdene, kontor i byene.',
    lv: (lv, c) => {
      const YR = YRKER(c.no), R = YR.map(([f, n, g, t]) => [f, n, g, t]), q = YR.map(([, n, , , s], i) => [s, n, [YR[(i + 2) % 6][1], YR[(i + 3) % 6][1]]]);
      if (lv === 1) return [c.relie('Hva gjør de på jobben? Trekk strek.', R, 4, { min: 78, max: 100 }), c.dessine('Hvilken jobb har du lyst på? Tegn.', '', { min: 170, max: 280 })];
      if (lv === 2) return [c.relie('Hva gjør de på jobben? Trekk strek.', R, 5, { min: 64, max: 76 }), c.q('Hvem er jeg? Kryss av.', q, 2)];
      return [c.q('Hvem er jeg? Kryss av.', q, 2), c.mots('Hva heter yrket? Skriv.', YR.map(([f, n]) => [f, '', n]), 4, { cols: 2, min: 66, max: 80 }), c.ecris('Hvilken jobb har du lyst på, og hvorfor?', 2, 'Jeg vil bli')];
    } });

  P.push({ id: 'G1-661', replaces: true, per: 5, title: 'Vi tar vare på stedet vårt: ryddedugnad', but: 'Finne ut hva som må ryddes, og fortelle hvordan vi tar vare på stedet.',
    ins: ['Finn fem ting som ikke hører til i parken. Sett ring rundt. Kryss av.', 'Finn sju ting som må ryddes. Tar vi vare på stedet? Kryss av. Tegn.', 'Finn sju ting. Hvor kaster vi det? Kryss av. Skriv et løfte.'],
    how: 'Bli med på en ryddedugnad i april eller mai (i Oslo: Rusken). Bruk hansker, poser og plukkepinner. Tell hva dere finner, og sorter det slik kommunen deres gjør.',
    know: 'Plast blir liggende i naturen i mange, mange år, og dyr kan spise den. Tomme flasker og bokser gir pant i butikken. Sorteringen er ikke lik i alle kommuner.',
    safe: 'Barn plukker ikke glasskår, sprøyter eller sneiper. De roper på en voksen. Vask hendene etterpå.',
    lv: (lv, c) => {
      const n = lv === 1 ? 5 : 7, m = D.rusk(c.no, n), bilde = c.grand(`Finn ${n === 5 ? 'fem' : 'sju'} ting som må ryddes. Sett ring rundt dem.`, 'rusk', [660, 290], () => m.svg, { min: [280, 240, 228][lv - 1], max: 300, key: m.navn.join(', '), words: [m.sign] });
      const ja = [['k:sorterar', 'Vi sorterer søpla.'], ['!ruskpose', 'Vi rydder søppel.'], ['1:arrose', 'Vi vanner blomstene.'], ['c:back', 'Vi lar bekken være ren.']], nei = [['6:dechetparc', 'Vi kaster papir på gresset.'], ['!knekkgrein', 'Vi knekker greiner på treet.'], ['!tagging', 'Vi tegner på benken.']];
      const vf = (k, a, b) => c.vf('Tar vi vare på stedet? Kryss av.', ja, nei, k, { labels: JN, min: a, max: b });
      const kol = [['!kassepapp', 'papp'], ['!pantautomat', 'pant'], ['!matpose', 'matavfall']], pools = [[['P:lada', 'pappeske'], ['P:mjolk', 'melkekartong']], [['w:petstor', 'stor flaske'], ['w:pantburk', 'brusboks']], [['!eggeskall', 'eggeskall'], ['!epleskrott', 'epleskrott']]];
      if (lv === 1) return [bilde, vf(4, 60, 76)];
      if (lv === 2) return [bilde, vf(3, 64, 70), c.dessine('Hva vil du rydde der du bor? Tegn.', '', { min: 92, max: 130 })];
      return [bilde, c.tri('Hvor hører det til? Kryss av.', kol, pools, 3, { colW: 116, min: 60, max: 64 }), c.ecris('Skriv et løfte til stedet ditt.', 1, 'Jeg lover å')];
    } });

  /* ================= 17. mai og Norges symboler */
  const DAG = [['!frokost17', 'Vi spiser frokost.'], ['!flaggheis', 'Flagget blir heist.'], ['!barnetog', 'Vi går i barnetog.'], ['!is17', 'Vi spiser is og leker.'], ['!flaggned', 'Flagget blir tatt ned.']];
  P.push({ id: 'G1-976', slug: 'why-we-celebrate-17-may', type: 'reading-comprehension', point: '1:why-17-may', strand: 'Social Studies', skillEn: 'Tell why Norway celebrates 17 May and put the day in order.', en: ['17 May: What Are We Celebrating?', 'Listen. True or not true? Listen to Emma\'s day. Number three pictures.', 'Listen. True or not true? Listen to Emma\'s day. Number four pictures.', 'Read. True or not true? Listen to Emma\'s day. Number four pictures.'],
    per: 5, title: '17. mai: Hva er det vi feirer?', but: 'Fortelle hvorfor vi feirer 17. mai, og hva som skjer den dagen.',
    ins: ['Hør teksten. Sant eller usant? Kryss av. Hør om dagen til Emma. Skriv 1 til 3.', 'Hør teksten. Sant eller usant? Kryss av. Hør om dagen til Emma. Skriv 1 til 4.', 'Les. Sant eller usant? Kryss av. Hør om dagen til Emma. Skriv 1 til 4. Skriv.'],
    how: 'Les tekstene høyt to ganger. Dagen til Emma er ett eksempel: Dagen kan være annerledes der dere bor. Lag flagg og øv på å gå i tog med sang. Se et bilde fra det gamle huset på Eidsvoll. La alle barn fortelle, også de som ikke har feiret 17. mai før.',
    know: 'Grunnloven ble vedtatt 16. mai og underskrevet 17. mai 1814. Det første barnetoget i Kristiania i 1870 var bare for gutter. Jentene fikk være med fra 1889. Flagget blir heist klokka åtte og tatt ned når sola går ned, men senest klokka 21.',
    safe: 'Ikke alle familier feirer likt. Et barn trenger verken bunad eller penger til is for å høre til.',
    lv: (lv, c) => {
      const T1 = ['I 1814 møttes 112 menn på Eidsvoll. De skrev Grunnloven.', 'Den sier hvordan landet skal styres.', 'Derfor feirer vi 17. mai med barnetog.'];
      const s = ['Mennene møttes på Eidsvoll.', 'Grunnloven sier hvordan landet skal styres.', 'Vi feirer Grunnloven 17. mai.', 'Det var i 1814.'], u = ['17. mai er bursdagen til kongen.', 'Grunnloven er en bok om dyr.', 'Mennene møttes på en strand.', 'Vi feirer at skolen er slutt.'];
      const vf = (n, a, b) => c.vf('Sant eller usant? Kryss av.', s, u, n, { min: a, max: b });
      const les = c.lis('', T1, '!eidsvoll'), dag = (n) => c.lis('', n === 3 ? 'Emma forteller: «Først spiser vi frokost. Så går vi i barnetog. Etterpå spiser vi is og leker.»' : 'Emma forteller: «Først heiser vi flagget. Så går vi i barnetog. Etterpå spiser vi is og leker. Om kvelden tar vi ned flagget.»', ''), HOR = 'Hør om dagen til Emma. Hva skjer først? Skriv ';
      if (lv === 1) return [les, vf(3, 44, 56), dag(3), c.ordre(HOR + '1, 2 og 3.', [DAG[0], DAG[2], DAG[3]], { max: 240 })];
      if (lv === 2) return [les, vf(3, 42, 50), dag(4), c.ordre(HOR + '1 til 4.', DAG.slice(1), { cols: 2, min: 104, max: 124 })];
      return [les, vf(3, 42, 44), dag(4), c.etapes(HOR + '1 til 4.', DAG.slice(1), { cols: 2, min: 76, max: 92 }), c.ecris('Hva gjør du på 17. mai?', 1, 'Jeg')];
    } });

  P.push({ id: 'G1-977', slug: 'flag-king-and-coat-of-arms', type: 'sorting-categories', point: '1:symbols-of-norway', strand: 'Social Studies', skillEn: 'Find the Norwegian flag and know the king and the coat of arms as symbols.', en: ['The Flag, the King and the Coat of Arms', 'Which flag is Norwegian? Check the box. Color the flag.', 'Which flag is Norwegian? Color it. Draw lines to the words.', 'Color the flag. Write the words. True or not true?'],
    per: 5, title: 'Flagget, kongen og riksvåpenet', but: 'Kjenne igjen det norske flagget, kongekrona og riksvåpenet.',
    ins: ['Hvilket flagg er norsk? Kryss av. Fargelegg flagget. Hvor har du sett det?', 'Hvilket flagg er norsk? Kryss av. Fargelegg. Trekk strek.', 'Fargelegg flagget. Skriv ordene. Sant eller usant? Kryss av.'],
    how: 'Se på en mynt, et pass og skiltet ved politistasjonen: Hvor finner dere løven? Heis flagget sammen hvis skolen har flaggstang.',
    know: 'Flagget er rødt med et blått kors i et hvitt kors. De nordiske flaggene har samme kors, men andre farger. Riksvåpenet er en gullløve med krone og sølvøks på rød bunn. Kongen bestemmer ikke landets lover. Det gjør Stortinget, som folket velger. Kongen går ikke med krone. Den ligger i Trondheim.',
    lv: (lv, c) => {
      const FN = [['w:flSverige', 'Sverige'], ['w:flDanmark', 'Danmark'], ['w:flFinland', 'Finland'], ['w:flIsland', 'Island']], v = c.prends(FN, lv === 1 ? 2 : 4), L = v.slice(); L.splice((c.no * 2 + 1) % (v.length + 1), 0, ['w:flNorge', 'Norge']);
      const fl = K.pick('Hvilket flagg er norsk? Kryss av.', L.map((x) => ({ f: c.fig(x[0]), text: 'ABCDE'[L.indexOf(x)], right: x[1] === 'Norge' })), { cols: L.length, min: 110, max: 150 }); fl.words = L.map((x) => x[1]); fl.key = 'flagg ' + 'ABCDE'[L.findIndex((x) => x[1] === 'Norge')];
      const farg = (a, b) => c.grand('Fargelegg flagget: R = rødt, H = hvitt, B = blått.', 'fargeflagg', [660, 196], () => D.fargeflagg(), { min: a, max: b, key: 'rød bunn, hvitt kors, blått kors inni det hvite' });
      const R = [['!riksvaapen', '', '', 'riksvåpenet'], ['w:kronan', '', '', 'kongekrona'], ['!kongen', '', '', 'kongen'], ['!stortinget', '', '', 'Stortinget']].map((x) => [x[0], '', '', x[3], x[3], x[3]]);
      const s = ['Det er en løve i riksvåpenet.', 'Det norske flagget har et kors.', 'Løven holder en øks.', 'Folket velger Stortinget.'], u = ['Det er en elg i riksvåpenet.', 'Det norske flagget er grønt.', 'Løven holder en ball.', 'Kongen bestemmer lovene alene.'];
      if (lv === 1) return [fl, farg(190, 196), c.liste('Hvor har du sett flagget? Kryss av.', [['!flaggheis', 'i hagen'], ['!barnetog', '17. mai'], ['vehicles/ferry', 'på båt']], { cols: 3, min: 110, max: 160 })];
      if (lv === 2) return [fl, farg(170, 196), c.relie('Hva heter det? Trekk strek.', R, 3, { min: 66, max: 78, lw: 200, rw: 300 })];
      return [farg(170, 196), c.mots('Hva er det? Skriv.', [['!riksvaapen', '', 'riksvåpenet'], ['w:kronan', '', 'krona'], ['!kongen', '', 'kongen'], ['w:flNorge', '', 'flagget']], 4, { cols: 2, min: 64, max: 74 }), c.vf('Sant eller usant? Kryss av.', s, u, 3, { min: 42, max: 52 })];
    } });

  return P;
};
