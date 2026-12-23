/**
 * _no-world-k-sam-c.js: the Norwegian pages of batch no-world-k (last year of barnehage), society part c: the national minorities, a song,
 * safe in traffic and at play, 110-112-113, my address, trusted adults, bullying, something nasty on the screen.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, teken, plaat, eigen, add, pic, wOf, V } = K;
const Z = require('./_no-world-k-blok.js');
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 11. mange folk i Norge (bare det minoritetene selv har publisert) */
const FOLK = [
  { g: 'jode', say: 'Noen jøder tenner ett lys mer for hver kveld i hanukka.', ask: 'Hva gjør noen jøder til hanukka?', gaate: 'Noen jøder gjør dette åtte kvelder på rad. Hver kveld brenner det én flamme til.', r: ['tenne lys i hanukkastaken', 'n:kaarsen8'] },
  { g: 'kven', say: 'I noen barnehager hører barna fortellinger på kvensk.', ask: 'Hvor hører noen barn språket kvensk?', gaate: 'Her lytter barna til en voksen. Ordene er på språket til kvenene.', r: ['høre fortellinger på kvensk i barnehagen', 's:histoirelue'] },
  { g: 'skogfinne', say: 'Noen skogfinner tar vare på røykstua. Der varmet de opp med en stor ovn av stein.', ask: 'Hva tar noen skogfinner vare på?', gaate: 'Dette gamle huset tar noen skogfinner vare på. Inne er det en stor ovn av stein.', r: ['ei røykstue i skogen', 'x:roykstue'] },
  { g: 'rom', say: 'Noen barn som er rom, lærer ord på romanes. De trykker på et bilde og hører ordet.', ask: 'Hvordan lærer noen barn ord på romanes?', gaate: 'Slik lærer noen barn som er rom, språket sitt. De bruker fingeren og ørene.', r: ['trykke på et bilde og høre ordet på romanes', 'x:bildeord'] },
  { g: 'tater', say: 'Noen romanifolk/tatere spiller og synger på konsert før jul.', ask: 'Hva gjør noen romanifolk/tatere før jul?', gaate: 'Dette gjør noen romanifolk/tatere før jul. De som ser på, klapper til slutt.', r: ['spille og synge på konsert', 'x:konsert'] },
];
const FOLKX = [['gå på ski', 'x:skijorde'], ['spille fotball', 'a:fotboll'], ['bygge med klosser', 'a:bygga'], ['bade i svømmehallen', 'm:svommehall'], ['sykle', 'a:cyklar']];
p('K-521', 'folk', 'Mange folk i Norge: fem nasjonale minoriteter',
  ['Lytt. Hvilket bilde passer? Sett ring rundt det.', 'Lytt til alt først. Husker du det? Sett ring rundt riktig bilde.', 'Lytt til gåta. Sett ring rundt bildet som passer. Tegn noe familien din tar vare på.'],
  'Vite at jøder, kvener, skogfinner, rom og romanifolk/tatere bor i Norge.',
  {
    letop: 'Si «noen», ikke «alle»: Folk i samme gruppe lever på mange måter. Pek aldri ut et barn, og spør aldri noen om å fortelle på vegne av en gruppe. Navnet romanifolket/taterne brukes av organisasjonene selv; ordene skal ikke brukes til å erte.',
    weten: 'Jøder, kvener/norskfinner, skogfinner, rom og romanifolk/tatere er nasjonale minoriteter i Norge. De har hørt til i landet i lang tid og har egne organisasjoner og språk eller tradisjoner.',
    lv: [
      { zo: 'Fortell at mange folk har bodd i Norge i lang tid. Les setningen og se på bildene sammen. Barnet setter ring rundt bildet som passer til setningen.', b: [kies({ n: 4, k: 2, h: 690, picMax: 180, bank: FOLK.map((q) => ({ g: q.g, say: q.say, r: q.r, x: FOLKX })) })], praat: 'Hvilket bilde har du lyst til å vite mer om?' },
      { zo: 'Les først alle setningene under «Godt å vite», og se på bildene. Still så spørsmålene. Barnet setter ring rundt det det husker.', weten: 'Noen jøder tenner ett lys mer for hver kveld i hanukka. I noen barnehager hører barna fortellinger på kvensk. Noen skogfinner tar vare på røykstua. Noen barn som er rom, trykker på et bilde og hører ordet på romanes. Noen romanifolk/tatere spiller og synger på konsert før jul.', b: [kies({ n: 4, k: 3, h: 690, picMax: 160, free: true, bank: FOLK.map((q) => ({ g: q.g, say: q.ask, r: q.r, x: FOLK.filter((z) => z !== q).map((z) => z.r) })) })], praat: 'Hvilke språk hører vi i gruppa vår?' },
      { zo: 'Nå er det gåter. Les begge hintene før barnet svarer. Barnet setter ring rundt bildet som passer til begge. I ruta tegner barnet noe familien tar vare på: en ting, en sang, et ord eller noe de lager.', b: [kies({ n: 3, k: 3, h: 440, picMax: 130, free: true, bank: FOLK.map((q) => ({ g: q.g, say: q.gaate, r: q.r, x: FOLK.filter((z) => z !== q).map((z) => z.r) })) }), teken({ h: 240 })], key: 'I ruta: Alt er riktig.', praat: 'Hvorfor er det fint å ta vare på gamle ord og sanger?' },
    ],
  }, { slug: 'national-minorities', name: 'Many Peoples in Norway' });

const INSTR = [['ei tromme', 'music/drum'], ['en gitar', 'music/guitar'], ['ei fløyte', 'music/flute'], ['en fiolin', 'music/violin'], ['et trekkspill', 'music/accordion'], ['en trompet', 'music/trumpet'], ['ei harpe', 'music/harp'], ['bare stemmer', 'a:sjunger']];
const BEV = [['klappe', 'w:klapp'], ['snurre', 'w:snurr'], ['trampe', 'x:stamp'], ['danse', 'a:dansar'], ['lytte stille', 's:histoirelue'], ['gå i ring', 'a:ringdans']];
const SANGR = [{ lead: 'music/note', say: 'Hva hører du i sangen?', o: INSTR }, { lead: 'w:snurr', say: 'Hva vil du gjøre til sangen?', o: BEV }, { lead: 'o:rg-ecoute', say: 'Hvordan høres sangen ut for deg?', o: [['glad', 'emotions/happy'], ['trist', 'emotions/sad'], ['spennende', 'emotions/surprised'], ['søvnig', 'emotions/tired']] }];
// the child always sees the pattern at least twice before the question: [the part that comes back, how many signs are shown]
const RYTME2 = [['ks', 4], ['sk', 5], ['kh', 5], ['hk', 4], ['sh', 4], ['hs', 5]], RYTME3 = [['kks', 6], ['ssk', 7], ['khs', 7], ['shk', 6], ['hhk', 6], ['kss', 7], ['skh', 7], ['hks', 6]];
const RW = { k: ['klappe', 'o:tp-clap'], s: ['trampe', 'x:stamp'], h: ['vinke', 'o:bj-main'] };
const rytme = (l) => l.map(([m, len]) => { const t = (m + m + m).slice(0, len), r = (m + m + m)[len]; return { say: 'Hva kommer nå?', lead: `x:${len > 5 ? 'rijl' : 'rij'}#${t}?`, g: m, r: RW[r], x: ['k', 's', 'h'].filter((q) => q !== r).map((q) => RW[q]) }; });
p('K-791', 'sangkort', 'Sanger fra hele verden: sangkortet vårt',
  ['Lytt til sangen. Fargelegg ringen under det du hører, og under det du vil gjøre.', 'Hva kommer nå? Sett ring rundt det. Fargelegg ringen under det du hører og vil gjøre.', 'En lengre rytme: Hva kommer nå? Sett ring rundt det. Tegn sangen.'],
  'Lytte til en sang på et annet språk, være med og fortelle hva jeg hørte.',
  {
    weten: 'Spør familiene om en sang fra da de voksne var små, på språket de synger hjemme. Ta den opp hvis de sier ja, så alle kan høre den flere ganger. Fortell hvilket språk den er på.',
    lv: [
      { zo: 'Lytt to ganger: først med øynene igjen, så med hele kroppen. Så fargelegger barnet ringen under det det hørte, det det vil gjøre, og hvordan sangen høres ut.', b: [eigen({ rijen: SANGR, k: 3, h: 690, leadW: 130, picMax: 150 })], key: 'Alt er riktig. To barn kan høre forskjellige ting i den samme sangen.', praat: 'Hvem kan en sang på et annet språk? Vil du lære den bort?' },
      { zo: 'Gjør rytmen sammen først: klappe, trampe, vinke. Si rekka høyt, og la barnet gjøre det som mangler der spørsmålstegnet er. Så lager dere sangkortet ved å fargelegge ringene under det dere hører, og det dere vil gjøre.', b: [kies({ n: 2, k: 3, h: 320, leadW: 270, picMax: 116, free: true, bank: rytme(RYTME2) }), eigen({ rijen: SANGR.slice(0, 2), k: 4, h: 350 })], praat: 'Hvilken rytme passer til sangen vår?' },
      { zo: 'Gjør hver rytme sammen, og finn den delen som kommer igjen. I ruta tegner barnet det sangen handler om. Skriv navnet på sangen og språket ved siden av.', b: [kies({ n: 3, k: 3, h: 440, leadW: 400, picMax: 78, free: true, bank: rytme(RYTME3) }), teken({ h: 236 })], praat: 'Hva handler sangen om? Kan du høre det uten å kunne ordene?' },
    ],
  });

/* ================================================================ 12. trygg */
const UTSTYR = [
  { g: 'sykkel', say: 'Vi skal sykle. Hva trenger vi?', l: 's:eq-velo', r: ['en sykkelhjelm', 'o:hjalm'], nei: ['skoyte', 'bil'] }, { g: 'skoyte', say: 'Vi skal kjøre på rulleskøyter. Hva trenger vi?', l: 'n:skeeler', r: ['hjelm og knebeskyttere', 'n:helmknie'], nei: ['sykkel'] },
  { g: 'bil', say: 'Vi skal kjøre bil. Hva trenger barnet?', l: 'vehicles/car', r: ['et bilbarnesete', 'x:bilstol'], nei: [] }, { g: 'morke', say: 'Vi skal gå tur, og det er mørkt ute. Hva trenger vi?', l: 'x:uro-eq-sombre', r: ['en refleks', 'x:refleks'], nei: [] },
  { g: 'baat', say: 'Vi skal ut i båt. Hva trenger vi?', l: 'vehicles/sailboat', r: ['en redningsvest', 'a:flytvast'], nei: ['bade'] }, { g: 'bade', say: 'Barnet skal bade. Hvem må være med i vannet?', l: 's:eq-piscine', r: ['en voksen', 'o:brassards'], nei: ['baat', 'sykkel', 'skoyte', 'bil', 'morke'], x: [['en hund', 'pets/dog'], ['en bamse', 'toys/teddy_bear'], ['ei badeand', 'x:badeand']] },
];
const UO = [{ ok: true, p: 's:eq-casque', say: 'Se på hodet til barnet som sykler.', key: 'hjelmen sitter godt' }, { ok: true, p: 's:eq-rehausseur', say: 'Se på barnet i bilen.', key: 'sitter fastspent i eget sete' }, { ok: true, p: 's:eq-gilet', say: 'Gruppa går langs veien. Se på klærne.', key: 'refleksvester' }, { ok: true, p: 's:eq-trotcasque', say: 'Se på hodet til barnet på sparkesykkelen.', key: 'hjelmen sitter godt' }, { ok: true, p: 'm:bussbelte', say: 'Se på barnet i bussen.', key: 'beltet er på' }];
const UN = [{ ok: false, p: 'x:uro-eq-debout', say: 'Se på barnet i bilen.', key: 'står og er ikke fastspent' }, { ok: false, p: 'x:uro-eq-bras', say: 'Se på det lille barnet i bilen.', key: 'sitter på fanget og ikke i eget sete' }, { ok: false, p: 'x:uro-eq-casquemal', say: 'Se på hjelmen til barnet.', key: 'hjelmen sitter skjevt, og spenna er åpen' }, { ok: false, p: 'x:uro-eq-sombre', say: 'Barna går langs veien. Se på klærne.', key: 'ingen refleks i mørket' }];
p('K-803', 'utstyr', 'Belte, barnesete og hjelm: godt festet, lett å se',
  ['Hva trenger vi? Sett ring rundt det.', 'Er dette trygt? Sett ring rundt tommel opp eller tommel ned.', 'Er det riktig? Sett ring rundt tommelen. Tegn deg selv, klar til å sykle.'],
  'Vite hvorfor vi bruker belte, barnesete, hjelm, refleks og redningsvest.',
  {
    letop: 'Et barn skal aldri være alene ved eller i vannet. En voksen er med, så nær at han eller hun kan ta tak i barnet.',
    weten: 'Refleksen lyser når lyset fra en bil treffer den. Barn under 135 cm skal bruke godkjent barnesete i bil. Hjelmen skal sitte rett på hodet, langt ned i panna, og spenna skal være lukket.',
    lv: [
      { zo: 'Fortell hva vi skal gjøre. Hva trenger vi for å være trygge? Barnet setter ring rundt det.', b: [kies({ n: 4, k: 3, h: 690, leadW: 170, picMax: 120, free: true, bank: UTSTYR.map((q) => ({ g: q.g, say: q.say, lead: q.l, r: q.r, x: q.x || UTSTYR.filter((z) => z !== q && z.g !== 'bade' && !q.nei.includes(z.g) && !(['sykkel', 'skoyte'].includes(q.g) && ['morke'].includes(z.g)) && !(q.g === 'morke' && ['sykkel', 'skoyte'].includes(z.g))).map((z) => z.r).concat([['en paraply', 'accessories/umbrella'], ['ei sandspade', 'toys/shovel']]) })) })], praat: 'Hvem hjelper deg med beltet?' },
      { zo: 'Les setningen og se nøye på bildet. Er det trygt slik?', b: [oordeel({ n: 4, h: 690, bank: UO.concat(UN) })], praat: 'Hva må de gjøre annerledes på bildet med tommel ned?' },
      { zo: 'Les setningene. I ruta tegner barnet seg selv med alt det trenger for å sykle trygt.', b: [klopt({ n: 5, h: 470, bank: [{ t: 'I bilen sitter jeg i mitt eget barnesete.', ok: true }, { t: 'Beltet er på før bilen kjører.', ok: true }, { t: 'Spenna på hjelmen skal være lukket.', ok: true }, { t: 'Når det er mørkt, har jeg refleks på.', ok: true }, { t: 'De voksne bruker også belte i bilen.', ok: true }, { t: 'Vi kan ta av beltet når vi nesten er hjemme.', ok: false }, { t: 'Hjelmen skal sitte langt bak på hodet.', ok: false }, { t: 'I mørket kan den som kjører bil, alltid se meg.', ok: false }, { t: 'Det er lov å stå i bilen mens den kjører.', ok: false }] }), teken({ h: 206 })], praat: 'Hvorfor gjør vi dette også når vi bare skal et lite stykke?' },
    ],
  });

const LEK = [
  { p: 's:parcmaman#0', ok: true, key: 'parken, med en voksen' }, { p: 's:sablenounou#1', ok: true, key: 'sandkassa, med en voksen' }, { p: 's:hage#2', ok: true, key: 'uteplassen, med en voksen' }, { p: 's:skogvuxen#3', ok: true, key: 'skogen, sammen med en voksen' }, { p: 's:toboggan#4', ok: true, key: 'lekeplassen, med en voksen' },
  { p: 'x:uro-brygga#*', ok: false, key: 'alene ved vannet' }, { p: 'x:uro-bygge#*', ok: false, key: 'byggeplassen' }, { p: 'x:uro-vag#*', ok: false, key: 'veien' }, { p: 'x:uro-parking#*', ok: false, key: 'parkeringsplassen' }, { p: 's:isen#*', ok: false, key: 'isen, alene' },
].map((q) => ({ ...q, say: 'Se hvor de er, og hvem som er der. Er dette et trygt sted å leke?' }));
const LEKS = [{ t: '«Jeg leker der den voksne kan se meg.» Er det lurt?', ok: true }, { t: '«Ballen triller ut på veien. Jeg stopper og roper på en voksen.» Er det lurt?', ok: true }, { t: '«Jeg spør før jeg går et annet sted for å leke.» Er det lurt?', ok: true }, { t: '«Jeg kryper under gjerdet til byggeplassen, bare litt.» Er det lurt?', ok: false }, { t: '«Jeg gjemmer meg bak en bil som står parkert.» Er det lurt?', ok: false }, { t: '«Jeg går ned til vannet alene, for jeg kan svømme.» Er det lurt?', ok: false }];
const ENDRE = [
  { v: 'Barnet er alene ved vannet. Hva må vi gjøre annerledes?', r: 'En voksen er med, helt inntil barnet.', x: ['Barnet tar av seg skoene først.', 'Barnet går litt nærmere kanten.', 'Barnet synger høyt.'], lead: 'x:uro-brygga#6' }, { v: 'Barnet leker med ball ved veien. Hva må vi gjøre annerledes?', r: 'Barnet leker i parken.', x: ['Barnet leker på den andre sida av veien.', 'Barnet leker litt fortere.', 'Barnet bytter til en større ball.'], lead: 'x:uro-vag#5' },
  { v: 'Porten mot veien er åpen. Hva må vi gjøre annerledes?', r: 'En voksen lukker porten.', x: ['Barna leker tett ved porten.', 'Vi lar porten stå åpen i dag.', 'Barna løper ut og ser etter biler.'], lead: 'x:uro-grilleouverte#0' }, { v: 'Barnet sykler uten noe på hodet. Hva må vi gjøre annerledes?', r: 'Barnet tar på hjelmen.', x: ['Barnet tar på ei lue.', 'Barnet sykler fortere.', 'Barnet holder i styret med én hånd.'], lead: 'x:uro-velotete#4' },
  { v: 'Barnet er alene på isen. Hva må vi gjøre annerledes?', r: 'Barnet leker i snøen på land.', x: ['Barnet går saktere på isen.', 'Barnet hopper for å se om isen holder.', 'Barnet tar på skøyter.'], lead: 's:isen#0' }, { v: 'Barnet står tett ved byggeplassen. Hva må vi gjøre annerledes?', r: 'Barnet går vekk og leker et annet sted.', x: ['Barnet kryper under gjerdet.', 'Barnet tar på støvler.', 'Barnet klatrer opp for å se bedre.'], lead: 'x:uro-bygge#7' },
];
p('K-804', 'trygtsted', 'Hvor er det trygt å leke?',
  ['Er dette et trygt sted å leke? Sett ring rundt tommelen.', 'Se på bildene, og lytt til setningene. Sett ring rundt tommelen.', 'Hva må vi gjøre annerledes? Sett ring rundt 1, 2 eller 3. Tegn stedet trygt.'],
  'Kjenne igjen et trygt sted å leke: vekk fra vei og vann, nær en voksen.',
  {
    letop: 'Et barn skal aldri være alene ved vann, heller ikke når vannet er grunt, og heller ikke om det kan svømme. Is er bare trygg når en voksen som kan det, har målt den.',
    lv: [
      { zo: 'Se på bildet sammen: Hvor er barna? Er det biler, vann eller en voksen der? Barnet setter ring rundt tommelen og forteller hvorfor.', b: [oordeel({ n: 4, h: 690, bank: LEK })], praat: 'Hva kan barnet gjøre i stedet på bildet med tommel ned?' },
      { zo: 'Begynn med bildene. Les så de to setningene. Barnet setter ring rundt én tommel hver gang og forteller hvorfor.', b: [oordeel({ n: 4, cols: 2, h: 490, bank: LEK }), klopt({ n: 2, h: 186, bank: LEKS })], praat: 'Hvor langt er det lov å gå på uteplassen vår?' },
      { zo: 'Ingen av stedene er trygge ennå. Barnet sier først hva som er farlig. Les så de tre setningene. I ruta tegner barnet et av stedene slik at det blir trygt: med en voksen, en lukket port eller en hjelm.', b: [hoor({ n: 3, h: 420, leadW: 178, bank: ENDRE }), teken({ h: 250 })], praat: 'Ballen triller ut på veien. Hva gjør vi? Vi stopper og roper.' },
    ],
  });

const BIL = { brann: ['brannbilen', 'vehicles/fire_truck'], politi: ['politibilen', 'm:politibil'], syk: ['ambulansen', 'vehicles/ambulance'] }, NUM = { brann: ['110', 'm:n110'], politi: ['112', 'm:n112'], syk: ['113', 'm:n113'] };
const HENDT = [{ g: 'brann', lead: 'm:huset_brenner', say: 'Det brenner i et hus.' }, { g: 'brann', lead: 'x:skogbrann', say: 'Det brenner i skogen.' }, { g: 'politi', lead: 'x:borte#skog', say: 'Et barn er borte i skogen. De voksne finner det ikke.' }, { g: 'politi', lead: 'x:borte#by', say: 'Et barn er borte i byen. De voksne finner det ikke.' }, { g: 'syk', lead: 'a:medvetslos', say: 'En voksen ligger på bakken og våkner ikke.' }, { g: 'syk', lead: 'x:opaligt', say: 'Bestefar ligger på gulvet og våkner ikke.' }];
const RING = [['et hus som brenner', 'm:huset_brenner'], ['en som ikke våkner', 'a:medvetslos'], ['en som har falt gjennom isen', 'a:isvak'], ['ei bilulykke', 'a:krock'], ['en skog som brenner', 'x:skogbrann']], VENT = [['en bamse som er borte', 'a:tappat'], ['en blyant som er brukket', 'a:bruten'], ['et skrubbsår', 's:genou'], ['melk på bordet', 's:laitrenverse'], ['en jakke som ikke går igjen', 's:blousonbloque']];
const tre = (o, g) => Object.keys(o).filter((k) => k !== g).map((k) => o[k]);
p('K-970', 'nodnummer', '110, 112 og 113: Vi ringer etter hjelp',
  ['Hvem trenger vi først? Sett ring rundt bilen.', 'Hvilket nummer hører til? Tegn en strek. Når ringer vi? Sett ring rundt tre bilder.', 'Hvilket nummer ringer du? Sett ring rundt det. Hva sier du? Sett ring rundt 1, 2 eller 3.'],
  'Vite når vi ringer 110, 112 eller 113, og hva vi sier når noen svarer.',
  {
    letop: 'Øv aldri på en ekte telefon, for da kan dere komme til å ringe nødsentralen. Ikke skrem barna; fortell at det alltid er noen som svarer og hjelper.',
    weten: '110 er brann, 112 er politi, og 113 er ambulanse og lege. Er en voksen til stede, er det den voksne som ringer.',
    lv: [
      { zo: 'Fortell det som har hendt. Barnet setter ring rundt bilen vi trenger først: brannbilen når det brenner, ambulansen når noen er skadet eller veldig syk, politibilen når noen er borte. Ofte kommer det flere biler. Her leter vi etter den vi trenger først.', b: [kies({ n: 4, k: 3, h: 690, leadW: 210, picMax: 112, free: true, dubbel: 2, bank: HENDT.map((q) => ({ say: q.say + ' Hvem trenger vi først?', lead: q.lead, r: BIL[q.g], x: tre(BIL, q.g) })) })], praat: 'Hva hører du når bilene kommer?' },
      { zo: 'Si tallene høyt: 1-1-0 for brann, 1-1-2 for politi, 1-1-3 for ambulanse. Barnet tegner strekene. Nederst setter barnet ring rundt tre bilder der vi må ringe etter hjelp med én gang. På de andre bildene kan en voksen hjelpe.', b: [lijn({ n: 3, h: 330, picMax: 96, paren: Object.keys(BIL).map((k) => ({ say: `Hvilket nummer hører til ${BIL[k][0]}?`, l: BIL[k], r: [`telefonen med ${NUM[k][0]}`, NUM[k][1]] })) }), alle({ need: 3, n: 6, cols: 3, h: 350, say: 'Når må vi ringe etter hjelp med én gang?', ja: RING, nee: VENT })], praat: 'Hvem spør du om hjelp når du har fått et skrubbsår?' },
      { zo: 'Øverst: Les det som har hendt. Barnet finner telefonen med riktig nummer. Nederst: Les spørsmålet fra nødsentralen og de tre svarene. Lek samtalen med en leketelefon etterpå.', b: [kies({ n: 2, k: 3, h: 260, leadW: 170, picMax: 104, free: true, bank: HENDT.filter((q) => !['m:huset_brenner', 'x:opaligt'].includes(q.lead)).map((q) => ({ g: q.g, say: q.say + ' Hvilket nummer ringer du?', lead: q.lead, r: [`telefonen med ${NUM[q.g][0]}`, NUM[q.g][1]], x: tre(NUM, q.g).map((z) => [`telefonen med ${z[0]}`, z[1]]) })) }), hoor({ n: 3, h: 420, leadW: 130, bank: [
        { v: '«Hvor er du?»', lead: 'o:hab-pavillon', r: 'Jeg er hjemme. Adressen min er …', x: ['Jeg er her inne.', 'Det vil jeg ikke si til noen.', 'Jeg er fem og et halvt år.'] }, { v: '«Hva har hendt?» Se på bildet, og velg det du sier.', lead: 'x:opaligt', r: 'Bestefar ligger på gulvet og våkner ikke.', x: ['Bestefar lagde suppe til oss i går.', 'Det har ikke hendt noe her.', 'Jeg kan en vits om en bestefar.'] },
        { v: '«Hva heter du?»', lead: 'o:ico-moi', r: 'Jeg sier fornavnet og etternavnet mitt.', x: ['Gjett hva jeg heter!', 'Alle vet jo hva jeg heter.', 'Jeg forteller hva katten til naboen heter.'] }, { v: '«Ikke legg på. Hjelpen kommer.»', lead: 'm:n113', r: 'Jeg blir i telefonen og lytter.', x: ['Jeg legger på og leker videre.', 'Jeg legger telefonen i en skuff.', 'Jeg ringer til en venn i stedet.'] }, { v: '«Hva har hendt?» Hva ser du på bildet?', lead: 'm:huset_brenner', r: 'Det brenner i et hus!', x: ['Jeg vil bestille en pizza.', 'Hunden min heter Pelle.', 'Det kan du bestemme selv.'] },
      ] })], praat: 'Hva gjør du hvis du ringer et nødnummer ved en feil? Ikke legg på, men si at det var en feil.' },
    ],
  });

const FARGE = ['rod', 'gul', 'hvit', 'bla', 'gronn'], hus = (n, i) => [`huset med nummer ${n}`, `x:hus#${FARGE[i % 5]}.${n}`], TALL = { 1: 'én', 2: 'to', 3: 'tre', 4: 'fire', 5: 'fem', 6: 'seks', 7: 'sju', 8: 'åtte', 9: 'ni', 10: 'ti', 11: 'elleve', 12: 'tolv' };
p('K-983', 'adresse', 'Adressen min kan jeg: Hvor bor jeg?',
  ['Lytt til nummeret. Hvilket hus er det? Sett ring rundt det.', 'Hvilket nummer kommer først? Skriv 1 ved det minste tallet, så 2, 3 og 4.', 'Finn huset, og sett ring rundt det. Skriv adressen din med en voksen. Tegn døra di.'],
  'Si navnet på gata eller veien, husnummeret og stedet der jeg bor.',
  {
    letop: 'En adresse er privat: Ta vare på arket i barnehagen, eller send det med barnet hjem. Et barn som bor to steder, har to adresser. Noen barn har hemmelig adresse. Vet dere at det gjelder et barn i gruppa, så la barnet bruke barnehagens adresse.',
    lv: [
      { zo: 'Les nummeret. Barnet finner huset som har nummeret over døra.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[3, 8, 5], [6, 9, 4], [7, 1, 2], [9, 6, 8], [4, 7, 1], [5, 2, 3], [8, 3, 6], [2, 5, 7]].map(([n, a, b], i) => ({ g: i, say: `Brevet skal til nummer ${TALL[n]}. Hvilket hus er det?`, r: hus(n, i), x: [hus(a, i + 1), hus(b, i + 2)] })) })], praat: 'Hvor kan vi se numrene på husene her?' },
      { zo: 'Les numrene sammen. I mange gater har husene på den ene sida oddetall (1, 3, 5) og husene på den andre sida partall (2, 4, 6). Barnet skriver 1 ved det minste nummeret.', b: [orde({ cols: 2, h: 690, rijen: [[3, 5, 7, 9], [2, 4, 6, 8], [1, 4, 8, 12], [5, 6, 9, 11], [2, 7, 10, 12]].map((l, j) => l.map((n, i) => ({ w: 'nummer ' + n, p: hus(n, i + j)[1] }))) })], praat: 'Hvordan finner den som kommer med posten, riktig hus?' },
      { zo: 'Barnet sier navnet sitt, gata eller veien med nummer, og stedet. Skriv det på linjene; det barnet kan skrive selv, skriver det selv. I ruta tegner barnet døra der det bor, med nummeret.', b: [kies({ n: 1, k: 5, h: 170, picMax: 112, free: true, namen: false, bank: [[12, 2, 11, 10, 1], [10, 1, 12, 11, 9], [11, 1, 10, 12, 7], [9, 6, 10, 8, 5], [12, 10, 2, 11, 6]].map(([n, ...x], i) => ({ g: i, say: `Hvilket hus har nummer ${TALL[n]}?`, r: hus(n, i), x: x.map((z, j) => hus(z, i + j + 1)) })) }), Z.regels({ h: 240, rijen: ['o:ico-moi', 'x:hus#rod', 'w:kyrkan'] }), teken({ h: 256 })], key: 'På linjene: navn, gate eller vei med husnummer, og sted. Øv på adressen som et rim.', praat: 'Når er det bra å kunne adressen sin utenat?' },
    ],
  });

const VOKSNE = [['en hjemme', 'o:hab-pavillon'], ['bestemor eller bestefar', 'x:wie#oma'], ['en i barnehagen', 'x:personale'], ['en nabo', 'x:wie#buur'], ['en annen voksen jeg kjenner godt', 'o:ico-adulte']];
p('K-707', 'voksne', 'Trygge voksne: Hvem kan jeg si det til?',
  ['Er det riktig? Sett ring rundt tommel opp eller tommel ned.', 'Tegn voksne du stoler på, på fingrene. Fargelegg én ring nederst.', 'God eller vond hemmelighet? Sett ring rundt tommelen. Tegn en trygg voksen.'],
  'Vite hvilke voksne jeg kan gå til, og at vonde hemmeligheter skal fortelles.',
  {
    letop: 'Forteller et barn noe som uroer deg, så vær rolig, lytt og si: «Så bra at du sa det. Det er ikke din feil.» Lov aldri å holde det hemmelig. Har du grunn til å tro at barnet blir mishandlet eller utsatt for alvorlig omsorgssvikt, skal du selv melde til barnevernet med en gang. Alarmtelefonen for barn og unge har nummer 116 111, er gratis og åpen hele døgnet.',
    lv: [
      { zo: 'Les setningene og snakk om dem. Bruk gjerne dukker, og lek situasjonene med dem. Bruk tommel opp når det er riktig.', b: [klopt({ n: 6, h: 690, bank: [{ t: 'Når jeg er redd, kan jeg be en voksen om hjelp.', ok: true }, { t: 'Hjelper ikke den første voksne, går jeg til en annen.', ok: true }, { t: 'Jeg sier fra før jeg blir med noen.', ok: true }, { t: 'Kroppen min er min.', ok: true }, { t: 'Jeg kan si nei, også til noen jeg kjenner.', ok: true }, { t: 'Gjør noen meg vondt, er det ikke min feil.', ok: true }, { t: 'Når det skjer noe vondt, må jeg ordne det alene.', ok: false }, { t: 'Én voksen lyttet ikke. Da kan jeg aldri si det til noen.', ok: false }, { t: 'Noen gir meg godteri. Da må jeg gjøre alt den personen sier.', ok: false }, { t: 'Jeg kan bare be om hjelp når jeg blør.', ok: false }, { t: 'Når noen sier at jeg må tie, kan jeg ikke fortelle det.', ok: false }] })], praat: 'Hva er lett å spørre om hjelp til? Hva er vanskelig?' },
      { zo: 'To eller tre ansikter på hånden er nok, og ett er også fint. Fingrene kan stå tomme. Barnet velger selv: hjemme, i barnehagen eller et annet sted. Ikke be barnet forklare foran de andre. Les så spørsmålet nederst. Barnet fargelegger ringen under den det helst vil gå til da.', b: [Z.hand({ h: 480 }), eigen({ rijen: [{ lead: 's:genou', say: 'Du har falt. Hvem kan du gå til?', o: VOKSNE }, { lead: 'a:ensam', say: 'Ingen vil leke med deg. Hvem kan du si det til?', o: VOKSNE }, { lead: 'x:torenom', say: 'Noen river ned det du bygger, igjen og igjen. Hvem kan du si det til?', o: VOKSNE }, { lead: 'o:lune', say: 'Du har drømt noe skummelt. Hvem kan du si det til?', o: VOKSNE }, { lead: 'a:tappat', say: 'Du har mistet noe. Hvem kan du spørre?', o: VOKSNE }], n: 1, k: 4, h: 196, leadW: 130 })], key: 'Barnet velger selv.', praat: 'Hvordan kan du si det hvis det er vanskelig å begynne?' },
      { zo: 'Forklar: En god hemmelighet er en overraskelse, og alle får snart vite den. En vond hemmelighet gir vondt i magen, og den skal du alltid fortelle. Les setningene: tommel opp for en god hemmelighet, tommel ned for en vond. I ruta tegner barnet en det kan si det til.', b: [klopt({ n: 5, h: 480, bank: [{ t: 'Vi baker en kake til bestemor og sier ikke noe ennå.', ok: true }, { t: 'Jeg vet hva broren min får i gave.', ok: true }, { t: 'I morgen skal vi synge for en som har bursdag.', ok: true }, { t: 'Vi har gjemt bursdagsgaven til pappa i skapet.', ok: true }, { t: 'Noen gjør meg vondt og sier: «Ikke si det til noen!»', ok: false }, { t: 'Noen vil ta et bilde av meg når jeg ikke har klær på. Jeg får ikke lov til å si det.', ok: false }, { t: 'Et stort barn tar maten min hver dag. Jeg får ikke lov til å si det.', ok: false }, { t: 'Denne hemmeligheten gir meg vondt i magen.', ok: false }, { t: 'Noen sier: «Forteller du det, blir jeg sint.»', ok: false }] }), teken({ h: 196 })], key: 'I ruta: Barnet velger selv.', praat: 'Hva kan du si når noen vil at du skal holde på en vond hemmelighet?' },
    ],
  });

const MOBB = ['si stopp', 'trøste', 'si det til en voksen', 'den voksne hjelper'];
p('K-808', 'mobbing', 'Stopp! Hjelp og si ifra',
  ['Hjelper det barna gjør her? Sett ring rundt tommel opp eller tommel ned.', 'Si stopp, trøste, si ifra: Skriv 1, 2, 3 og 4 i riktig rekkefølge.', 'Er det riktig? Sett ring rundt tommelen. Tegn på fingrene hvem som kan hjelpe.'],
  'Vite hva jeg kan gjøre når noen blir plaget: si stopp, hjelpe og si ifra.',
  {
    letop: 'En krangel går over. Mobbing er når noen blir plaget eller stengt ute, og det er aldri barnets skyld. Alle barn har rett til et trygt barnehagemiljø. Barnehageloven sier at personalet skal følge med, gripe inn, melde fra til styreren, undersøke og sette inn tiltak.',
    lv: [
      { zo: 'Spør ved hvert bilde: Hva skjer her? Hjelper det den som har det vondt?', b: [oordeel({ n: 4, h: 690, bank: [{ ok: true, p: 's:st1', say: 'Se på barnet til venstre. Hva gjør det?', key: 'si stopp' }, { ok: true, p: 's:st2', say: 'Ett barn er lei seg. Se på det andre.', key: 'trøste' }, { ok: true, p: 's:st3', say: 'Se på barna og den voksne.', key: 'si det til en voksen' }, { ok: true, p: 'a:trostar', say: 'Ett barn er lei seg. Se på det andre.', key: 'bli hos den som er lei seg' }, { ok: true, p: 'a:bjuder', say: 'Se hva barna gjør for den nye.', key: 'invitere noen med' }, { ok: false, p: 'a:skrattar#*', say: 'Ett barn er lei seg. Se på de andre.', key: 'le av noen' }, { ok: false, p: 'a:stangerute#*', say: 'Se på barnet som står for seg selv. Se på de andre.', key: 'stenge noen ute' }, { ok: false, p: 'a:tarmossan#*', say: 'To barn og ei lue. Se på barna.', key: 'ta lua' }, { ok: false, p: 'a:knuffar#*', say: 'To barn. Se på hendene.', key: 'dytte' }] })], praat: 'Hva kan du si når du ser at noen blir plaget?' },
      { zo: 'Fortell rolig til bildene: Ett barn sier stopp. Så trøster det. Så sier de det til en voksen. Den voksne hjelper alle. Barnet skriver tallene.', b: [orde({ cols: 2, h: 690, rijen: [[1, 2, 3, 4].map((i) => ({ w: MOBB[i - 1], p: 's:st' + i }))] })], praat: 'Er det å sladre når du sier ifra for å hjelpe noen? Nei, da hjelper du.' },
      { zo: 'Les setningene. To eller tre ansikter på hånden er nok, og fingrene kan stå tomme. Barnet velger selv hvem.', key: 'På hånden velger barnet selv.', b: [klopt({ n: 4, h: 360, bank: [{ t: 'Mobbing er å gjøre noen vondt igjen og igjen, med ord eller med hender.', ok: true }, { t: 'Blir jeg plaget, er det aldri min feil.', ok: true }, { t: 'Jeg kan alltid be en voksen om hjelp.', ok: true }, { t: 'Når jeg setter meg ved siden av, er barnet ikke alene lenger.', ok: true }, { t: 'Lytter ikke den første voksne, sier jeg det til en annen.', ok: true }, { t: 'Når jeg ler av den som blir plaget, hjelper jeg.', ok: false }, { t: 'Det er sladring å si at noen blir plaget.', ok: false }, { t: 'Den som blir plaget, må ordne opp selv.', ok: false }, { t: 'Mobbing er bare en spøk.', ok: false }] }), Z.hand({ h: 320 })], praat: 'Hvordan får vi det til at alle i gruppa er med?' },
    ],
  });

const SKJ = ['se noe ekkelt på skjermen', 'legge skjermen vekk', 'gå til en voksen', 'snakke om det sammen'];
p('K-854', 'skjerm', 'Noe ekkelt på skjermen? Vis en voksen',
  ['Du ser noe skummelt på skjermen. Hva hjelper? Sett ring rundt tommelen.', 'Bli skremt, stoppe, si ifra: Skriv 1, 2, 3 og 4 i riktig rekkefølge.', 'Skriv 1, 2, 3 og 4. Er det riktig? Sett ring rundt tommelen. Tegn en som hjelper deg.'],
  'Slutte å se når noe er ekkelt på skjermen, og si det til en voksen.',
  {
    letop: 'Si alltid: «Så bra at du sa det.» Ikke ta skjermen som straff, for da sier ikke barnet ifra neste gang.',
    lv: [
      { zo: 'Fortell: «Du ser en film på nettbrettet. Plutselig kommer det noe skummelt.» Les så setningene. Hva hjelper?', b: [plaat({ p: 'a:sk1', h: 170 }), klopt({ n: 5, h: 500, bank: [{ t: 'Jeg legger vekk nettbrettet.', ok: true }, { t: 'Jeg viser det til en voksen.', ok: true }, { t: 'Jeg sier: «Jeg ble redd.»', ok: true }, { t: 'Jeg roper på noen som kan se sammen med meg.', ok: true }, { t: 'Jeg går og gjør noe annet en stund.', ok: true }, { t: 'Jeg ser den skumle filmen en gang til.', ok: false }, { t: 'Jeg sier ikke til noen at jeg er redd.', ok: false }, { t: 'Jeg viser den skumle filmen til et mindre barn.', ok: false }, { t: 'Jeg trykker på enda flere skumle filmer.', ok: false }] })], praat: 'Hva er fint å se på sammen med en voksen?' },
      { zo: 'Fortell rolig til bildene: Barnet blir skremt. Det legger skjermen vekk. Det går til en voksen. Så snakker de sammen. Barnet skriver tallene.', b: [orde({ cols: 2, h: 690, rijen: [[1, 2, 3, 4].map((i) => ({ w: SKJ[i - 1], p: 'a:sk' + i }))] })], praat: 'Hvordan kjennes det å fortelle om noe som var skummelt?' },
      { zo: 'Barnet skriver først tallene. Les så setningene; barnet setter ring rundt tommelen. I ruta tegner barnet en som kan hjelpe.', b: [orde({ cols: 4, h: 200, nr: true, rijen: [[1, 2, 3, 4].map((i) => ({ w: SKJ[i - 1], p: 'a:sk' + i }))] }), klopt({ n: 3, h: 270, bank: [{ t: 'Det er ikke min feil at det kom noe skummelt.', ok: true }, { t: 'Jeg kan alltid slutte å se.', ok: true }, { t: 'En voksen kan stoppe skumle filmer på nettbrettet.', ok: true }, { t: 'Alt som er på skjermen, har hendt på ordentlig.', ok: false }, { t: 'Er noen ekle på nettet, skal jeg være ekkel tilbake.', ok: false }, { t: 'Sier jeg ifra, får jeg straff.', ok: false }] }), teken({ h: 200 })], praat: 'Hvilke filmer liker du? Se en av dem sammen.' },
    ],
  });

module.exports = LIST;
