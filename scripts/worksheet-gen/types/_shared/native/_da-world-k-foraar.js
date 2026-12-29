/**
 * _da-world-k-foraar.js: the Danish pages of the børnehaveklasse for spring: sprouts, the raised bed, the butterfly, small animals, animals
 * in our care, migrating birds. The form of an entry: _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js');
const { SV, T, V, cell, pic, kies, tabel, oordeel, klopt, orde, teken, vrij, add, wOf } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => SV.noOf(env.ctx);

/* ---------------------------------------------------------------- K-702 */
const KW = ['', 'frøene ligger på vattet', 'der kommer små hvide rødder', 'stænglerne vokser op', 'de første blade er grønne', 'karsen er høj og tæt'], KA = (l) => l.map((n) => ({ w: KW[n], p: 'g:karse#' + n }));
const BW = ['', 'bønnen ligger på det våde vat', 'roden vokser ned', 'spiren kommer op', 'spiren retter sig op', 'der er små blade', 'planten er høj og har mange blade'], BO = (l) => l.map((n) => ({ w: BW[n], p: 'o:haricot#' + n }));
p('K-702', 'spire', 'Min spiredagbog',
  ['Hvad sker der først? Skriv 1, 2 og 3. Tegn nederst din egen karse.', 'Tegn din plante fire gange. Er den vokset siden sidst? Farv den rigtige ring hver gang.', 'Nummer 1 er skrevet. Skriv 2, 3, 4 og 5. Tegn nederst din egen plante.'],
  'Barnet sår karse eller bønner, passer planten, ser tålmodigt på den og tegner i dagbogen, hvad der har ændret sig.', 'Jeg følger min plante og tegner, hvordan den vokser.',
  {
    weten: 'Karse på vådt vat spirer allerede efter et par dage. En ært eller et solsikkefrø i en mælkekarton med jord er længere tid om det. Kommer der ingenting op, så sår I igen: Det gør forskere også.',
    letop: 'Brug frø til at spise eller så, for nogle frø er behandlet med gift. Rå tørrede bønner smager vi ikke på, men karsen må I gerne klippe og spise på et stykke brød.',
    lv: [
      { zo: 'Læg karsefrø på vådt vat sammen med barnet, og hold det fugtigt. Se på billederne: Hvad ligner det i dag? Barnet finder frøene, skriver 1 under dem og skriver så 2 og 3.',
        b: [orde({ cols: 3, h: 350, rijen: [KA([1, 3, 5]), KA([1, 2, 4]), KA([2, 3, 4]), KA([1, 2, 5]), KA([1, 4, 5])] }), teken({ h: 320 })], key: 'Nederst tegner barnet sin egen karse, som den ser ud i dag.', praat: 'Hvad har karsen brug for hver dag?' },
      { zo: 'Vælg fire dage med et par dage imellem, og skriv datoen i hvert felt. Barnet ser nøje på planten og tegner den. Under tegningen farver det én ring: ved den høje plante, hvis den er vokset siden sidst, og ved den lille, hvis den ligner sig selv. Det er lige meget, om jeres plante er en anden end den på billedet.',
        b: [vrij((env) => { const [stor, lille] = [['g:karse#5', 'g:karse#2'], ['o:haricot#6', 'o:haricot#4'], ['g:solsikke#3', 'g:solsikke#2'], ['g:aert#3', 'g:aert#2'], ['g:solsikke#4', 'g:solsikke#3']][(SV.noOf(env.ctx) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;width:${V}px">${[1, 2, 3, 4].map((n) => cell(`<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:310px;height:222px"><div style="position:absolute;left:8px;top:8px">${pic('x:getal#' + n, 48, 48, K.again)}</div></div><div style="display:flex;gap:44px;align-items:center;justify-content:center">${[stor, lille].map((q) => `<div style="display:flex;align-items:center;gap:10px">${pic(q, 66, 66, K.again)}${K.RING(T.ink)}</div>`).join('')}</div>`, 'height:326px;flex-direction:column;gap:8px;padding:6px')).join('')}</div>`, words: [stor, lille] }; })], key: 'Alle svar er rigtige. Tegningen skal passe til den plante, barnet passer.', praat: 'Hvad voksede først: roden, stænglen eller bladet?' },
      { zo: 'Her vokser en bønne. Fortæl barnet, at billede nummer 1 er skrevet i forvejen. Barnet sætter tal på resten. Nederst tegner det sin egen plante lige så høj, som den er i dag.',
        b: [orde({ cols: 5, given: 1, h: 250, rijen: [[1, 2, 3, 4, 5], [1, 2, 4, 5, 6], [2, 3, 4, 5, 6], [1, 3, 4, 5, 6], [1, 2, 3, 5, 6]].map(BO) }), teken({ h: 420 })], praat: 'Hvordan bruger vi tallene på linealen, når vi måler planten?' },
    ],
  });

/* ---------------------------------------------------------------- K-972 */
add({ skovlen: ['en planteskovl', 'su/pflanzkelle'], froepose: ['en pose med frø', 'o:sachetgraines'], riven: ['en rive', 'o:rateaufer'], kurven: ['en kurv', 'o:paniervide'], haandsker: ['havehandsker', 'w:handskar'] });
const S3 = [['vi laver et lille hul i jorden', 'w:sa1'], ['vi lægger frøene i hullet', 'w:sa2'], ['vi dækker frøene med jord', 'w:sa3'], ['vi vander', 'w:sa4']].map(([w, q]) => ({ w, p: q }));
const RAD = [['vi sår radiserne', 'a:o1'], ['vi vander højbedet', 'a:o2'], ['bladene vokser frem', 'a:o3'], ['radiserne er klar', 'a:o4']].map(([w, q]) => ({ w, p: q }));
const JB = [['jordbærplanten blomstrer', 'g:jordbaer#1'], ['bærrene er små og grønne', 'g:jordbaer#2'], ['bærrene er røde', 'g:jordbaer#3'], ['bærrene er plukket og ligger i kurven', 'g:jordbaer#4']].map(([w, q]) => ({ w, p: q }));
const SOL = [['solsikkens frø ligger i jorden', 'g:solsikke#1'], ['der kommer en lille spire', 'g:solsikke#2'], ['stænglen er høj, og blomsten er lukket', 'g:solsikke#3'], ['solsikken blomstrer', 'g:solsikke#4']].map(([w, q]) => ({ w, p: q }));
const PAR = [[S3, RAD], [RAD, JB], [SOL, S3], [JB, SOL], [S3, JB]], PNAVN = new Map([[S3, 'vi sår og vander'], [RAD, 'radisen vokser, til vi kan høste'], [JB, 'jordbærrene bliver modne'], [SOL, 'solsikken vokser']]);
const HAVE = [{ say: 'Vi løsner jorden og laver huller til de små planter.', r: 'skovlen', x: ['kam', 'ske', 'kurven', 'gaffel'] }, { say: 'Jorden er tør, og planterne hænger. Hvad henter vi?', r: 'vandkande', x: ['kurven', 'saks', 'hammer', 'kost'] }, { say: 'Vi vil så radiser. Hvad skal vi have med?', r: 'froepose', x: ['lup', 'blyant', 'kam', 'bogen'] }, { say: 'Vi vil gøre jorden helt jævn i højbedet.', r: 'riven', x: ['kam', 'blyant', 'saks', 'gaffel'] }, { say: 'Vi har taget gulerødder op. Hvad lægger vi dem i?', r: 'kurven', x: ['lup', 'froepose', 'glas'] }, { say: 'Brændenælderne må ikke brænde hænderne. Hvad tager vi på?', r: 'haandsker', x: ['hue', 'stromper', 'solhat'] }];
p('K-972', 'saahost', 'Så, vand og høst i højbedet',
  ['Hvad kommer først? Skriv 1, 2 og 3. Tegn nederst det, du vil så.', 'Hvad kommer først? Skriv 2, 3 og 4 i hver række.', 'Hvad skal vi bruge i højbedet? Sæt ring om det. Tegn nederst det, du har høstet.'],
  'Barnet er med til at så, vande og høste i et højbed eller en krukke og fortæller, i hvilken rækkefølge arbejdet bliver gjort.', 'Jeg kan så, vande og høste og siger, hvad der kommer først.',
  {
    letop: 'Vask hænder efter havearbejdet. Børnene spiser kun det, en voksen har sagt ja til.',
    weten: 'Radiser sår vi fra april, når frosten har sluppet jorden. Så kan I ofte høste dem før sommerferien. Gulerødder er længere tid undervejs. Har I ikke et højbed, er en krukke i vindueskarmen fin.',
    lv: [
      { zo: 'Så noget rigtigt samme dag. Fortæl, hvad der sker på hvert billede. Barnet skriver 1 under det, der kommer først, og så 2 og 3.',
        b: [orde({ cols: 3, h: 350, rijen: [[S3[0], S3[1], S3[2]], [S3[1], S3[2], S3[3]], [S3[0], S3[1], S3[3]], [S3[0], S3[2], S3[3]], [RAD[0], RAD[2], RAD[3]]] }), teken({ h: 320 })], praat: 'Hvem vander, når skolen har lukket i weekenden?' },
      { zo: PAR.map(([a, b]) => `Øverst: ${PNAVN.get(a)}. Nederst: ${PNAVN.get(b)}. Fortæl sammen, hvad der sker på billederne. Tallet 1 er skrevet i forvejen, og barnet skriver 2, 3 og 4 i hver række.`),
        b: [orde({ cols: 2, given: 1, h: 340, nr: true, rijen: PAR.map((q) => q[0]) }), orde({ cols: 2, given: 1, h: 340, nr: true, rijen: PAR.map((q) => q[1]) })], praat: 'Hvad skete der under jorden, mens vi ventede?' },
      { zo: 'Læs, hvad vi vil gøre i højbedet. Barnet finder redskabet og viser bevægelsen med hænderne. Nederst tegner barnet det, I har høstet, eller det, I gerne vil høste.',
        b: [kies({ n: 4, h: 510, picMax: 114, free: true, bank: HAVE }), teken({ h: 170 })], praat: 'Hvilke dele af planten spiser vi: roden, bladet eller frugten? Tænk på radiser, salat og ærter.' },
    ],
  });

/* ---------------------------------------------------------------- K-973 */
const TANT = ['regnorm', 'sneglhus', 'snegl'], SEKS = ['mariehone', 'myre', 'bi', 'humlebi', 'sommerfugl'], MANGE = ['edderkop', 'baenkebider', 'tusindben'];
p('K-973', 'smaadyr', 'Smådyr: regnorm, snegl, mariehøne og bænkebider',
  ['Tæl benene. Hvem har seks ben? Sæt ring om ét dyr i hver række.', 'Hvor mange ben har dyret? Farv den rigtige ring.', 'Lyt til gåden. Hvem er det? Sæt ring om dyret. Tegn nederst et smådyr, du har fundet.'],
  'Barnet leder efter smådyr ude, ser på dem gennem luppen, tæller benene og sætter dyret tilbage, hvor det fandt det.', 'Jeg undersøger smådyr og tæller deres ben.',
  {
    letop: 'Dyrene kommer tilbage til det samme sted. Bier og humlebier ser vi kun på fra afstand. Sig til hjemmet, at barnet skal ses efter for flåter efter turen. En voksen fjerner en flåt med det samme.',
    lv: [
      { zo: 'Gå ud med luppen først: Se under sten og visne blade og på træernes stammer. Tæl så benene på billederne. Barnet sætter ring om det dyr, der har præcis seks ben.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: SEKS.map((r) => ({ say: 'Hvem har seks ben?', r, x: TANT.concat(MANGE) })) })], praat: 'Dyr med seks ben er insekter. Hvilke insekter har du set i skolegården?' },
      { zo: 'Kolonnerne er: ingen ben, seks ben og otte ben eller flere. Barnet tæller benene og farver ringen.',
        b: [tabel({ n: 6, h: 690, headH: 112, kop: [['nul', 'ingen ben', 'x:poten#0'], ['seks', '6 ben', 'x:poten#6'], ['otte', '8 eller flere', 'x:poten#8']], bak: [TANT, SEKS, MANGE] })], weten: 'Edderkoppen har otte ben, og bænkebideren har fjorten. Bænkebideren er ikke et insekt: Den er i familie med rejer og krabber.', praat: 'Hvordan kommer sneglen frem uden ben?' },
      { zo: 'Læs gåden to gange. Barnet hører begge spor, før det sætter ring. Nederst tegner det et smådyr, det har fundet ude.',
        b: [kies({ n: 4, k: 4, h: 510, picMax: 112, free: true, bank: [
          { say: 'Jeg har otte ben, og jeg spinder et net.', r: 'edderkop', x: ['myre', 'sneglhus', 'mariehone', 'regnorm'] }, { say: 'Jeg har seks ben. Jeg er rød med sorte prikker.', r: 'mariehone', x: ['edderkop', 'humlebi', 'snegl', 'baenkebider'] },
          { say: 'Jeg har ingen ben, og jeg bærer mit hus på ryggen.', r: 'sneglhus', x: ['regnorm', 'myre', 'baenkebider', 'edderkop'] }, { say: 'Jeg har ingen ben, og jeg graver gange i jorden.', r: 'regnorm', x: ['tusindben', 'sneglhus', 'myre', 'sommerfugl'] },
          { say: 'Jeg har seks ben. Jeg er rund og lodden og brummer fra blomst til blomst.', r: 'humlebi', x: ['sommerfugl', 'edderkop', 'myre', 'baenkebider'] }, { say: 'Jeg har fjorten ben, og jeg er grå. Jeg bor under en fugtig sten.', r: 'baenkebider', x: ['myre', 'edderkop', 'mariehone', 'snegl'] },
          { say: 'Jeg har seks ben og fire store, flotte vinger.', r: 'sommerfugl', x: ['sneglhus', 'mariehone', 'tusindben', 'regnorm'] }, { say: 'Jeg er lille og har seks ben. Vi er mange, og vi bor i en tue.', r: 'myre', x: ['sommerfugl', 'edderkop', 'regnorm', 'sneglhus'] },
        ] }), teken({ h: 170 })], praat: 'Hvorfor sætter vi dyret tilbage, hvor vi fandt det?' },
    ],
  });

/* ---------------------------------------------------------------- K-996 */
const NT = [['æggene sidder på et blad', 'a:agg'], ['larven spiser og vokser', 'a:larv'], ['larven er blevet til en puppe', 'a:puppa'], ['sommerfuglen er kommet ud', 'a:fjaril']].map(([w, q]) => ({ w, p: q }));
const FF = [{ say: 'Hvem spiser sig stor i blade?', r: ['larven', 'a:larv'], x: [['puppen', 'a:puppa'], ['æggene', 'a:agg']] }, { say: 'Hvem kan flyve?', r: ['sommerfuglen', 'a:fjaril'], x: [['larven', 'a:larv'], ['puppen', 'a:puppa']] }, { say: 'Hvem hænger helt stille uden at spise?', r: ['puppen', 'a:puppa'], x: [['larven', 'a:larv'], ['sommerfuglen', 'a:fjaril']] }, { say: 'Hvem drikker saft fra blomsterne?', r: ['sommerfuglen', 'a:fjaril'], x: [['puppen', 'a:puppa'], ['æggene', 'a:agg']] }, { say: 'Hvad lægger sommerfuglen på nældens blad?', r: ['æggene', 'a:agg'], x: [['puppen', 'a:puppa'], ['larven', 'a:larv']] }];
p('K-996', 'larve', 'Fra larve til sommerfugl',
  ['Hvad kommer først? Skriv 1, 2 og 3. Tegn nederst en sommerfugl.', 'Æggene er nummer 1. Skriv 2, 3 og 4. Lyt så til spørgsmålene, og sæt ring om billedet.', 'Tegn det, der mangler i ringen: æg, larve, puppe og sommerfugl.'],
  'Barnet følger nældens takvinge fra æg til larve, puppe og sommerfugl og fortæller, hvordan dyret forandrer sig.', 'Jeg kan fortælle, hvordan en larve bliver til en sommerfugl.',
  {
    weten: 'Nældens takvinge lægger sine æg på brændenælder, og larverne spiser bladene. Derfor er det godt at lade nogle brændenælder stå.',
    letop: 'Brændenælder rører vi kun ved med handsker. Larver ser vi på uden at samle dem op.',
    lv: [
      { zo: 'Fortæl, hvad der er på hvert billede. Barnet finder det, der kommer først, og skriver 1, 2 og 3. Brug armene: Kryb som en larve, vær stille som en puppe, og flyv.',
        b: [orde({ cols: 3, h: 350, rijen: [[NT[0], NT[1], NT[3]], [NT[1], NT[2], NT[3]], [NT[0], NT[2], NT[3]], [NT[0], NT[1], NT[2]], [NT[2], NT[3], { w: 'sommerfuglen drikker saft fra en blomst', p: 'g:takvinge' }]] }), teken({ h: 320 })], praat: 'Hvilke farver har du set på en sommerfugl?' },
      { zo: 'Æggene er nummer 1 og er skrevet i forvejen. Barnet skriver 2, 3 og 4. Læs så spørgsmålene. Barnet sætter ring om svaret.',
        b: [orde({ cols: 4, given: 1, h: 230, nr: true, rijen: [0, 1, 2, 3, 4].map(() => NT) }), kies({ n: 3, k: 3, h: 440, picMax: 124, free: true, bank: FF.map((q) => ({ ...q, g: q.r[0], r: [q.r[0], q.r[1] + '~1'], x: q.x.map(([w, z]) => [w, z + '~1']) })) })], praat: 'Hvorfor kan larven ikke flyve?' },
      { zo: 'Følg pilene rundt i ringen med fingeren. To billeder er der, og to felter er tomme. Barnet finder ud af, hvad der mangler, og tegner det. Når sommerfuglen har lagt æg, begynder ringen forfra.',
        b: [vrij((env) => { const i = (nr(env) - 1) % 5, open = [[1, 3], [0, 2], [1, 2], [2, 3], [0, 3]][i]; const pos = [[212, 0], [424, 216], [212, 432], [0, 216]]; const box = (j) => { const [x, y] = pos[j]; return open.includes(j) ? `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:absolute;left:${x + 6}px;top:${y}px;width:236px;height:216px"></div>` : `<div style="position:absolute;left:${x + 6}px;top:${y}px">${cell(pic(NT[j].p, 190, 196), 'width:236px;height:216px;padding:4px')}</div>`; };
          const pil = [[470, 122, 45], [470, 482, 135], [150, 482, 225], [150, 122, 315]].map(([x, y, a]) => `<div style="position:absolute;left:${x}px;top:${y}px;width:60px;height:46px;transform:rotate(${a}deg)"><svg width="60" height="46" viewBox="0 0 60 46"><path d="M6,23 H46 M32,9 L48,23 L32,37" fill="none" stroke="${T.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`).join('');
          return { html: `<div data-vk-open="1" style="position:relative;width:${V}px;height:650px">${[0, 1, 2, 3].map(box).join('')}${pil}</div>`, say: [`I ringen ses ${[0, 1, 2, 3].filter((j) => !open.includes(j)).map((j) => ['æggene', 'larven', 'puppen', 'sommerfuglen'][j]).join(' og ')}. To felter er tomme.`], key: ['I de tomme felter: ' + open.map((j) => ['æg', 'larve', 'puppe', 'sommerfugl'][j]).join(' og ') + '.'], words: open }; })], praat: 'Hvor begynder ringen, og hvor slutter den?' },
    ],
  });

/* ---------------------------------------------------------------- K-971 */
add({ hoo: ['hø', 'w:ho'], hundefoder: ['hundemad', 'w:torrfoder'], chokolade: ['en plade chokolade', 'At the Supermarket/chocolate_bar'], fiskefoder: ['fiskefoder', 'o:flocons'], klostrae: ['et kradsetræ', 'w:klosbrada'], akvarium: ['et akvarium', 'o:aquariumvide'], hundekurv: ['en hundekurv', 'x:mand'], bur: ['et bur', 'w:bur'], bakken: ['en kattebakke', 'w:kattlada'], vandskaal: ['en skål vand', 'w:vattenskal'], isvaffel: ['en isvaffel', 'beach/ice_cream'] });
p('K-971', 'dyrpasning', 'Vi er forsigtige med dyrene',
  ['Har dyret det godt? Sæt ring om en tommel.', 'Hvad har dyret brug for? Sæt ring om ét billede i hver række.', 'Er det rart for dyret? Sæt ring om en tommel. Tegn nederst et dyr, du er god ved.'],
  'Barnet tænker over, hvad et dyr har brug for, og hvordan det har det, og lærer at spørge om lov, før det rører ved en fremmed hund.', 'Jeg er rolig ved dyrene og spørger, før jeg rører.',
  {
    letop: 'Spørg altid hundens ejer om lov, og lad hunden komme hen og snuse først. Vask hænder, når I har rørt ved dyr. Spørg hjemmene, om et barn er allergisk over for dyr.',
    lv: [
      { zo: 'I glasset bor der snegle, som børnene passer i nogle dage. Fortæl, hvad barnet på billedet gør, og spørg: Har dyret det godt? Barnet sætter ring om en tommel.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:e-salade#1', ok: true, say: 'Barnet giver sneglen et salatblad.' }, { p: 's:e-eau#4', ok: true, say: 'Barnet sprøjter lidt vand i glasset.' }, { p: 's:e-regarde#3', ok: true, say: 'Barnet ser stille på sneglen gennem luppen.' }, { p: 's:e-pose#5', ok: true, say: 'Barnet sætter sneglen tilbage på jorden.' }, { p: 's:e-secoue#*', ok: false, say: 'Barnet ryster glasset.', key: 'sneglen bliver bange' }, { p: 's:e-tape#*', ok: false, say: 'Barnet banker hårdt på akvariet.', key: 'fisken bliver bange' }, { p: 's:e-bonbon#*', ok: false, say: 'Barnet giver sneglen et bolsje.', key: 'snegle spiser planter' }, { p: 's:e-soleil#*', ok: false, say: 'Barnet går og lader glasset stå i den varme sol.', key: 'sneglen tørrer ud' }] })], praat: 'Hvordan kan man se, at et dyr er bange? Sneglen trækker følehornene ind og kryber ind i sit hus.' },
      { zo: 'Læs sætningen, og sæt navn på billederne. Barnet sætter ring om det, dyret har brug for.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: [{ g: 'hund', say: 'Hunden er sulten. Hvad får den?', lead: 'pets/dog', r: 'hundefoder', x: ['chokolade', 'hoo', 'fiskefoder'] }, { say: 'Kaninen gnaver hele dagen. Hvad skal den have meget af?', lead: 'farm animals/rabbit', r: 'hoo', x: ['fiskefoder', 'isvaffel', 'chokolade'] }, { g: 'kat', say: 'Katten slider sine kløer. Hvad må den kradse i?', lead: 'pets/cat', r: 'klostrae', x: ['sofa', 'sko', 'bogen'] }, { say: 'Hvor bor guldfisken?', lead: 'pets/goldfish', r: 'akvarium', x: ['hundekurv', 'bur', 'papkasse'] }, { say: 'Hvor kan marsvinet bo indenfor?', lead: 'pets/guinea_pig', r: 'bur', x: ['akvarium', 'spand', 'rygsaek'] }, { g: 'kat', say: 'Katten er inde og skal tisse. Hvor går den hen?', lead: 'farm animals/cat', r: 'bakken', x: ['seng', 'akvarium', 'sko'] }, { g: 'hund', say: 'Det er varmt. Hvad har hunden brug for?', lead: 'farm animals/dog', r: 'vandskaal', x: ['isvaffel', 'stovsuger', 'hoo'] }] })], praat: 'Hvem kan passe dyret, når familien er væk?' },
      { zo: 'Læs sætningen, og spørg: Er det rart for dyret? Barnet sætter ring om en tommel. Nederst tegner det et dyr, det er god ved.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Sofie spørger ejeren, om hun må klappe hunden.', ok: true }, { t: 'Katten går sin vej. Mikkel lader den gå.', ok: true }, { t: 'Aya taler stille og sidder roligt hos dyret.', ok: true }, { t: 'Hunden spiser. Oscar venter, til den er færdig.', ok: true }, { t: 'Fatima sætter mariehønen tilbage på bladet.', ok: true }, { t: 'Hunden sover. Storm kravler op på dens ryg.', ok: false, key: 'lad den sove' }, { t: 'William løfter kaninen i ørerne.', ok: false, key: 'det gør ondt' }, { t: 'Ella tager frøen med hjem i lommen.', ok: false, key: 'den skal blive, hvor den bor' }, { t: 'Malthe løber hen mod fårene og råber.', ok: false, key: 'de bliver bange' }, { t: 'Agnes giver hunden et stykke chokolade.', ok: false, key: 'hunde kan blive syge af det' }] }), teken({ h: 230 })], praat: 'Dyr kan ikke tale. Hvordan viser de, hvad de vil?' },
    ],
  });

/* ---------------------------------------------------------------- K-158 */
add({ vibe: ['en vibe', 'g:vibe'], laerke: ['en lærke', 'g:laerke'], krage: ['en krage', 'su/krake'] });
const BLIVER = [['graaspurv', 'Gråspurven finder frø og krummer ved husene.'], ['solsort', 'Solsorten finder æbler og bær i haven.'], ['musvit', 'Musvitten spiser frø på foderbrættet.'], ['krage', 'Kragen spiser næsten alt, den finder.'], ['skade', 'Skaden spiser næsten alt, også om vinteren.']], REJSER = [['svale', 'Svalen fanger fluer i luften.'], ['stork', 'Storken spiser frøer.'], ['gog', 'Gøgen spiser larver.'], ['vibe', 'Viben spiser regnorme på de våde marker.'], ['laerke', 'Lærken fanger insekter på marken.']];
p('K-158', 'traekfugle', 'Trækfuglene kommer tilbage',
  ['Bliver fuglen her om vinteren, eller rejser den? Farv den rigtige ring.', 'Lyt til, hvad fuglen spiser. Bliver den, eller rejser den? Farv ringen.', 'Lyt til gåden. Hvilken fugl er det? Sæt ring om den. Tegn nederst din egen fugl.'],
  'Barnet lærer, at nogle fugle rejser sydpå om efteråret og kommer tilbage om foråret, og at andre bliver her, og kender dem på billeder og ude.', 'Jeg kender nogle fugle, der kommer tilbage om foråret.',
  {
    weten: 'Vibe, lærke, svale, stork og gøg er trækfugle. Svalen, storken og gøgen flyver helt til Afrika. Når vinteren er mild, bliver nogle viber og lærker i Danmark. Gråspurv, solsort, musvit, krage og skade ser vi hele året.',
    letop: 'Finder I en død fugl eller en fjer, så lad den ligge, og vask hænder bagefter.',
    lv: [
      { zo: 'Fortæl først: Om vinteren er der næsten ingen insekter. Derfor flyver nogle fugle sydpå, og om foråret kommer de tilbage. Læs fuglens navn. Barnet farver ringen under foderbrættet, hvis fuglen bliver, og under solen, hvis den rejser til varmere lande.',
        b: [tabel({ n: 4, h: 690, headH: 150, colPx: 110, leadW: 150, kop: [['bliver', 'bliver her', 'su/lintulauta'], ['rejser', 'rejser sydpå', 'o:soleil']], bak: [BLIVER.map((q) => q[0]), REJSER.filter((q) => !/vibe|laerke/.test(q[0])).map((q) => q[0])] })], praat: 'Hvilke fugle har I set i dag?' },
      { zo: 'Læs, hvad fuglen spiser. Spørg: Kan den finde den mad her om vinteren, når det er koldt? Barnet tænker sig om og farver ringen. Hop som en fugl, der bliver, og flyv som en fugl, der rejser.',
        b: [tabel({ n: 6, h: 690, headH: 130, colPx: 90, kop: [['bliver', 'bliver her', 'su/lintulauta'], ['rejser', 'rejser sydpå', 'o:soleil']], bak: [BLIVER, REJSER].map((l, i) => l.map(([q, say]) => ({ t: q, say, key: ['bliver her', 'rejser sydpå'][i] }))) })], praat: 'Hvad kan vi lægge på foderbrættet?' },
      { zo: 'Læs gåden to gange. Barnet sætter ring om fuglen og fortæller, om den bliver her eller rejser. Nederst tegner det en fugl, det selv har set.',
        b: [kies({ n: 4, h: 540, picMax: 116, free: true, bank: [
          { say: 'Jeg er sort og har et gult næb. Jeg synger fra taget om aftenen.', r: 'solsort', x: ['stork', 'graaspurv', 'svale'] }, { say: 'Jeg har lange røde ben og et langt rødt næb. Jeg bygger rede højt oppe.', r: 'stork', x: ['krage', 'vibe', 'solsort'] }, { say: 'Jeg har en top på hovedet og sort bryst. Jeg bor på de våde marker.', r: 'vibe', x: ['musvit', 'skade', 'graaspurv'] },
          { say: 'Jeg er brun og lille. Jeg flyver højt op over marken, mens jeg synger.', r: 'laerke', x: ['skade', 'krage', 'musvit'] }, { say: 'Min hale er delt i to spidser. Jeg bygger rede af små klumper ler.', r: 'svale', x: ['solsort', 'laerke', 'krage'] }, { say: 'Jeg har gul mave og en sort stribe ned over brystet.', r: 'musvit', x: ['graaspurv', 'svale', 'vibe'] },
          { say: 'Jeg er grå og sort og siger kra, kra.', r: 'krage', x: ['laerke', 'musvit', 'stork'] }, { say: 'Jeg er sort og hvid og har en meget lang hale.', r: 'skade', x: ['laerke', 'stork', 'solsort'] },
        ] }), teken({ h: 146 })], praat: 'Hvilken fugl hører I først om morgenen?' },
    ],
  });
module.exports = LIST;
