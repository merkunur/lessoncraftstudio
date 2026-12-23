/**
 * _no-world-k-nat-b.js: the Norwegian pages of batch no-world-k (last year of barnehage), nature part b: weather, light, tools of the
 * researcher, pushing and pulling, magnets, boats. The same form as part a.
 */
'use strict';
const K = require('./_no-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, proef, teken, vrij, wissel, add, pic, cell, wOf, V } = K;
add(require('../../../data/sach/no-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => K.SV.noOf(env.ctx);
const T = K.T;

/* ================================================================ 4. vinter og vær */
const REGN = 'weather/rainy', SNO = 'm:snovaer', SOL = 'weather/hot', PYTT = 'spring/puddle', KULDE = 'winter/icicle';
add({ hals: ['en hals', 'x:hals'] });
const kl = (say, lead, r, x) => ({ say, lead, r, x });
p('K-690', 'klaer', 'Kle på seg etter været',
  ['Se på været. Hva tar du på? Sett ring rundt det.', 'Se på været. Hva blir hjemme? Sett ring rundt det.', 'Pakk sekken til dette været. Sett ring rundt fire ting. Tegn deg selv.'],
  'Velge klær som passer til været, og fortelle hvorfor.',
  {
    letop: 'Klær koster penger, og noen barn har arvet eller lånt dem. Snakk om hva som er lurt, ikke om hvem som mangler noe.',
    weten: 'Kle barnet lagvis når det er kaldt: ull innerst, så noe varmt, og noe vindtett ytterst. Rim på minusgrader er tørr kulde; sludd og regn krever regntøy.',
    lv: [
      { zo: 'Se ut av vinduet sammen først. Hvordan er været? Se så på været til venstre i raden, og si navnet på de tre tingene. Barnet setter ring rundt det som passer.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, bank: [kl('Slik er været. Hva tar du på overkroppen?', REGN, 'regnjakke', ['badedrakt', 'pysj', 'tskjorte']), kl('Slik er været. Hva tar du på hendene?', SNO, 'votter', ['sandaler', 'solhatt', 'sokker']), kl('Sola steker. Hva tar du på hodet?', SOL, 'solhatt', ['lue', 'votter', 'hals']), kl('Dypt vann på stien. Hva tar du på føttene?', PYTT, 'stovler', ['sandaler', 'votter', 'solhatt']), kl('Det er mange minusgrader. Hva tar du på mellom jakka og lua?', KULDE, 'hals', ['shorts', 'sandaler', 'badedrakt']), kl('Det er varmt, og vi leker med vann. Hva tar du på?', 'weather/sunny', 'badedrakt', ['vinterjakke', 'ullgenser', 'stovler']), kl('Det er mange minusgrader. Hva tar du på hodet?', KULDE, 'lue', ['solhatt', 'sokker', 'shorts']), kl('Det snør. Hva tar du på hele kroppen når vi skal ake?', SNO, 'vinterdress', ['badedrakt', 'pysj', 'regnjakke'])] })],
        praat: 'Hva har du på deg i dag? Passer det til været?' },
      { zo: 'Nå leter barnet etter det som ikke passer. Tre av tingene er lure i dette været. Én ting kan bli hjemme.',
        b: [kies({ n: 4, k: 4, h: 690, picMax: 112, leadW: 150, free: true, bank: [kl('Hva blir hjemme når det er slik?', REGN, 'solhatt', ['regnjakke', 'stovler', 'regnbukse', 'paraply']), kl('Hva blir hjemme når det er slik?', SNO, 'sandaler', ['lue', 'votter', 'vinterdress', 'hals', 'vintersko']), kl('Hva blir hjemme når det er slik?', SOL, 'vinterjakke', ['solhatt', 'solkrem', 'tskjorte', 'sandaler']), kl('Hva blir hjemme når det er slik?', KULDE, 'badedrakt', ['hals', 'ullgenser', 'votter', 'lue']), kl('Hva blir hjemme når det er slik på stien?', PYTT, 'sandaler', ['stovler', 'regnjakke', 'regnbukse']), kl('Vi skal bade med en voksen. Hva blir hjemme?', 'weather/sunny', 'votter', ['badedrakt', 'solkrem', 'solhatt', 'haandkle']), kl('Vi skal ut i sludd og regn. Hva blir hjemme?', REGN, 'shorts', ['regnjakke', 'stovler', 'regnbukse', 'ullgenser'])] })],
        praat: 'Når får du bruk for det som blir hjemme i dag?' },
      { zo: (v) => `Fortell: «${['I morgen skal vi på tur, og det regner hele dagen.', 'I morgen skal vi på tur, og det blir varmt og sol.', 'I morgen skal vi på tur, og det snør.'][(v - 1) % 3]}» Barnet setter ring rundt fire ting som er lure da. I ruta nederst tegner barnet seg selv, kledd for dette været.`,
        b: [wissel(
          alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Det regner hele dagen i morgen. Hva er lurt å ha med eller på seg?', ja: ['regnjakke', 'stovler', 'regnbukse', 'ullgenser'], nee: ['solhatt', 'solkrem', 'badedrakt', 'sandaler', 'shorts'] }),
          alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Det blir varmt og sol i morgen. Hva er lurt å ha med eller på seg?', ja: ['solhatt', 'solkrem', 'shorts', 'tskjorte', 'sandaler'], nee: ['votter', 'hals', 'vinterjakke', 'stovler', 'lue', 'vinterdress'] }),
          alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Det snør i morgen. Hva er lurt å ha med eller på seg?', ja: ['lue', 'votter', 'vinterdress', 'hals', 'vintersko'], nee: ['solhatt', 'solkrem', 'badedrakt', 'sandaler', 'shorts'] })), teken({ h: 340, bij: (v) => [[REGN, SOL, SNO][(v - 1) % 3]] })],
        praat: 'Hva gjør du hvis du blir varm eller våt på turen?' },
    ],
  });

const VD = { flagg: 'flagget', klaer: 'klærne på snora', tre: 'treet', polse: 'vindpølsa' }, VS = ['stille', 'litt', 'mye'], VZ = ['vindstille', 'det blåser litt', 'det blåser mye'], VO = ['når det er vindstille', 'når det blåser litt', 'når det blåser mye'];
add(Object.fromEntries(Object.entries(VD).flatMap(([d, w], i) => VS.map((s, j) => [`v-${d}-${s}`, [`${w} ${VO[j]}`, `x:wind#${i * 3 + j}`]]))));
p('K-688', 'vind', 'Vindvakta: Hvor mye blåser det?',
  ['Hvor blåser det mest? Sett ring rundt bildet.', 'Vindstille, litt vind eller mye vind? Fargelegg ringen.', 'Minst vind er nummer 1. Skriv 1, 2 og 3. Er det lurt? Sett ring rundt tommelen.'],
  'Se på et flagg, et tre eller klær på snora hvor mye det blåser.',
  {
    letop: 'I sterk vind holder vi oss unna store trær: Greiner kan knekke.',
    lv: [
      { zo: 'Gå ut med et silkebånd på en pinne først. Hva gjør båndet? Se så på de tre bildene i raden: Hvor blåser det mest?',
        b: [kies({ n: 4, h: 690, picMax: 150, namen: false, bank: Object.entries(VD).map(([d, w]) => ({ say: `Se på ${w}. Hvor blåser det mest?`, r: `v-${d}-mye`, x: [`v-${d}-stille`, `v-${d}-litt`] })) })], praat: 'Kan du se vinden? Hvordan vet du da at den er der?' },
      { zo: 'Fortell sammen hva som beveger seg, og hvor mye. Barnet fargelegger én ring i raden.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, leadW: 150, kop: [['stille', 'vindstille', 'x:lint#0'], ['litt', 'litt vind', 'x:lint#1'], ['mye', 'mye vind', 'x:lint#2']], bak: VS.map((s, j) => Object.entries(VD).map(([d, w]) => ({ t: `v-${d}-${s}`, say: `${K.cap(w)}.`, key: VZ[j] }))) })], praat: 'Hvor mye blåser det i dag? Hvilket bilde passer?' },
      { zo: 'Barnet skriver tall fra minst til mest vind. Les så setningene. Er det lurt når det blåser mye? Da setter barnet ring rundt tommel opp.',
        b: [orde({ cols: 3, h: 250, nr: true, namen: false, rijen: Object.entries(VD).map(([d, w]) => ({ say: `Se på ${w}. Hvor er det minst vind? Det er nummer 1.`, s: VS.map((s, j) => ({ w: wOf(`v-${d}-${s}`), p: `x:wind#${Object.keys(VD).indexOf(d) * 3 + j}` })) })) }),
          klopt({ n: 4, h: 430, bank: [{ t: 'Det blåser mye. Jeg tar lua godt nedover ørene.', ok: true }, { t: 'Det blåser mye. Vi tar inn putene fra terrassen.', ok: true }, { t: 'Det blåser mye. Jeg holder i døra så den ikke smeller igjen.', ok: true }, { t: 'Det er storm. Vi leker inne i dag.', ok: true }, { t: 'Det er storm. Vi går og står under det store treet.', ok: false }, { t: 'Det blåser mye. Jeg går ut med en stor, åpen paraply.', ok: false }, { t: 'Det blåser mye. Jeg legger tegningen min løs på benken ute.', ok: false }, { t: 'Det blåser mye. Jeg slipper matpapiret ute.', ok: false }] })],
        weten: 'Meteorologisk institutt sender ut farevarsel når været kan bli farlig: gult, oransje eller rødt nivå.', praat: 'Hvilken lyd lager vinden rundt barnehagen?' },
    ],
  });

const SMELT = [['isbiten i sola', 's:g-soleil'], ['isbiten i hånden', 's:g-main'], ['isbiten i varmt vann', 's:g-chaude'], ['isbiten ved den varme ovnen', 's:g-radiateur']], FRYS = [['isbiten i fryseren', 's:g-congel'], ['isbiten i snøen når det er minusgrader', 's:g-neige']];
p('K-747', 'issmelting', 'Hvor smelter isen først?',
  ['Hvor smelter isbiten først? Sett ring rundt bildet.', 'Smelter det, eller holder det seg frossent? Fargelegg ringen.', 'Hva kommer først? Skriv 1 til 4. Gjett og prøv: Fargelegg to ringer i raden.'],
  'Undersøke hvor snø og is smelter fort, og hvor det holder seg frossent.',
  {
    letop: 'Vann på gulvet er glatt: Ha et håndkle klart. En isbit rett fra fryseren kan feste seg til våte fingre. Vent litt.',
    lv: [
      { zo: 'Hent inn ei bøtte snø eller noen isbiter, og legg litt på ulike steder. Gjett sammen hvor det smelter først. Se så på de tre stedene i raden: Hvor er det varmest?',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, namen: false, bank: SMELT.map((r) => ({ say: 'Hvor smelter isbiten først?', g: r[0], r, x: [FRYS[0], ['isbiten i kjøleskapet', 's:g-frigo'], FRYS[1]] })) })], praat: 'Hvor er det varmt i barnehagen vår? Og hvor er det kaldt?' },
      { zo: 'Fortell hva som er på bildet. Er det varmt der, eller er det minusgrader? Barnet fargelegger én ring.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 170, kop: [['smelter', 'det smelter', 'o:fonte#3'], ['frossent', 'det holder seg frossent', 'x:ijsblok']], bak: [SMELT.concat([['snømannen i vårsola', 's:bhsoleil'], ['istappene i vårsola', 's:toitsoleil']]), FRYS.concat([['snømannen når det er minusgrader', 'winter/snowman'], ['skøytebanen når det er minusgrader', 's:patinoire'], ['vannpytten ei natt med minusgrader', 's:nuitfroide']])] })], praat: 'Hvorfor strør vi sand eller salt der det er glatt?' },
      { zo: 'Barnet skriver tall: Den hele er nummer 1. Gjør så forsøket. Det tar en halv time: Legg tre isbiter på de tre stedene. Barnet fargelegger først det det tror, ved hodet med spørsmålstegn. Etter en halv time fargelegger det det dere ser, ved øyet: nesten hel eller nesten borte.',
        b: [orde({ cols: 4, h: 220, nr: true, rijen: [['fonte', 'isbiten'], ['fontebh', 'snømannen'], ['fontefl', 'isen på pytten']].map(([id, w]) => [0, 1, 2, 3].map((n) => ({ w: `${w}: ${['hel', 'har smeltet litt', 'nesten borte', 'bare vann igjen'][n]}`, p: `o:${id}#${n + 1}` }))) }), proef({ n: 3, h: 450, headH: 78, leadW: 130, kop: [['nesten hel', 'x:ijsblok'], ['nesten borte', 'o:fonte#3']], bank: [['en isbit i sola', 's:g-soleil'], ['en isbit i skyggen', 's:g-ombre'], ['en isbit på bordet', 'x:isbord'], ['en isbit i kaldt vann', 's:g-froide'], ['en isbit ved ovnen', 's:g-radiateur']] })], key: 'Forsøket har ikke noe rett svar: Det er isbiten som svarer.', praat: 'Hva ble annerledes enn dere trodde?' },
    ],
  });

/* ================================================================ 5. lys og skygge */
const TING = { bamse: 'bamsen', ball: 'ballen', bok: 'boka', sykkel: 'sykkelen', and: 'badeanda' };
add(Object.fromEntries(Object.entries(TING).flatMap(([d, w], i) => ['lys', 'skumring', 'mork'].map((l, j) => [`r-${d}-${l}`, [`${w} i ${{ lys: 'et lyst rom', skumring: 'et halvmørkt rom', mork: 'et mørkt rom' }[l]}`, `x:kamer#${i * 3 + j}`]]))));
add({ sola: ['sola', 'o:soleil'], maanen: ['månen', 'o:lune'], nattlampe: ['ei nattlampe', 'x:nachtlamp'], sykkellykt: ['ei sykkellykt', 'n:f-voor'], lyktestolpe: ['en lyktestolpe', 'm:lyktestolpe'], baal: ['et bål', 'camping/campfire'] });
p('K-898', 'lys', 'Lyst, skumring og mørkt: Lys hjelper oss å se',
  ['I hvilket rom ser du best? Sett ring rundt rommet.', 'Lager det lys selv eller ikke? Fargelegg ringen.', 'Mørkest er nummer 1. Skriv 1, 2 og 3. Hvilket lys passer? Sett ring rundt det.'],
  'Oppdage at vi trenger lys for å se, og hva som lager lys.',
  {
    letop: 'Se aldri rett på sola, og lys aldri noen i øynene. Bål og stearinlys passer de voksne på.',
    lv: [
      { zo: 'Gjør det mørkt i rommet. Tenn ei lita lommelykt, og så taklampa. Hva ser dere bedre og bedre? Les spørsmålet til raden. Barnet setter ring rundt rommet der det ser best.',
        b: [kies({ n: 4, h: 690, picMax: 150, namen: false, bank: Object.entries(TING).map(([d, w]) => ({ say: `Hvor ser du ${w} best?`, r: `r-${d}-lys`, x: [`r-${d}-skumring`, `r-${d}-mork`] })) })], praat: 'Hva gjør du når du våkner om natta og må på do?' },
      { zo: 'Si hva som er på bildet. Ville du ha sett det i et helt mørkt rom fordi det lager lys selv? Da fargelegger barnet ringen til venstre.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 86, kop: [['lys', 'lager lys selv', 'o:ampoule#1'], ['ikke', 'lager ikke lys', 'o:ampoule#0']], bak: [['sola', 'lampe', 'lommelykt', 'stearinlys', 'baal', 'lyktestolpe', 'sykkellykt'], ['bok', 'ball', 'stol', 'kopp', 'speil', 'refleks', 'bamse', 'paraply', 'sko']] })],
        weten: 'Speilet og refleksen skinner, men de lager ikke lys selv: De sender lyset tilbake. Det gjør månen også. Prøv med ei lommelykt i en mørk krok.', praat: 'Hvilke lys ser vi ute når det er mørkt om vinteren?' },
      { zo: 'Barnet skriver tall under de tre rommene, fra mørkest til lysest. I radene under leter barnet etter lyset som passer best til det som skjer.',
        b: [orde({ cols: 3, h: 250, nr: true, namen: false, rijen: Object.keys(TING).map((d) => ({ say: 'Hvilket rom er mørkest? Det er nummer 1.', s: ['mork', 'skumring', 'lys'].map((l) => ({ w: wOf(`r-${d}-${l}`), p: `x:kamer#${Object.keys(TING).indexOf(d) * 3 + ['lys', 'skumring', 'mork'].indexOf(l)}` })) })) }),
          kies({ n: 3, h: 430, leadW: 180, picMax: 124, bank: [{ say: 'Vi sykler hjem, og det er mørkt. Hvilket lys sitter på sykkelen?', lead: 'n:fietsdonker', r: 'sykkellykt', x: ['stearinlys', 'nattlampe', 'speil'] }, { say: 'Du skal sove og vil ha et bitte lite lys på rommet.', lead: 'x:slaapkamer', r: 'nattlampe', x: ['baal', 'sykkellykt', 'sola'] }, { say: 'Du leter etter en ball under det mørke skapet.', lead: 'x:onderkast', r: 'lommelykt', x: ['baal', 'sola', 'speil'] }, { say: 'Vi leker ute midt på dagen om sommeren. Hvor kommer lyset fra?', lead: 's:toboggan', r: 'sola', x: ['lyktestolpe', 'nattlampe', 'lommelykt'] }, { say: 'Vi vil lese i sofaen, men det er for mørkt. Hva slår vi på?', lead: 'a:saga', r: 'lampe', x: ['lyktestolpe', 'sykkellykt', 'baal'] }, { say: 'Det er kveld ute i gata. Hva tennes av seg selv?', lead: 's:nuitetoiles', r: 'lyktestolpe', x: ['sola', 'stearinlys', 'nattlampe'] }] })],
        weten: 'Skumring er tida da det ikke er helt lyst og ikke helt mørkt. Nord i landet er sola borte noen uker midt på vinteren, men midt på dagen er det blått, svakt lys ute.', praat: 'Ser du farger når det nesten er mørkt?' },
    ],
  });

const SIL = [['saks', 'schaar'], ['nokkel', 'sleutel'], ['sykkel', 'fiets'], ['vannkanne', 'gieter'], ['paraply', 'paraplu'], ['skje', 'lepel'], ['gaffel', 'vork'], ['and', 'eend'], ['kanin', 'konijn'], ['hammer', 'hamer'], ['sofa', 'bank'], ['kam', 'kam']];
add({ sofa: ['en sofa', 'furniture/couch'] });
add(Object.fromEntries(SIL.map(([k, d]) => ['sk-' + k, ['skyggen av ' + wOf(k), 'x:schaduw#' + d]])));
const LEK = { bamse: ['bamsen', 'ours'], and: ['anda', 'canard'], kanin: ['kaninen', 'lapin'] };
p('K-967', 'skygge', 'Skyggelek med lommelykt',
  ['Hvem eier skyggen? Sett ring rundt den rette skyggen.', 'Er skyggen på rett side? Sett ring rundt tommel opp eller ned.', 'Nær lykta eller langt unna? Sett ring rundt den rette skyggen. Tegn en skygge.'],
  'Bruke ei lommelykt og finne ut hvor skyggen havner, og hvor stor den blir.',
  {
    letop: 'Lys aldri noen i øynene, og se aldri rett på sola.',
    lv: [
      { zo: 'Gjør det mørkt, og lek først med ei lommelykt og ting fra rommet. Si hva som er til venstre. Barnet leter etter skyggen med akkurat samme form.',
        b: [kies({ n: 4, h: 690, picMax: 134, leadW: 150, namen: false, bank: SIL.map(([k], i) => ({ say: `${K.cap(wOf(k))}. Hvilken skygge hører til?`, lead: K.pOf(k), r: 'sk-' + k, x: [3, 5, 7, 8].map((d) => 'sk-' + SIL[(i + d) % SIL.length][0]) })) })], praat: 'Har skyggen din øyne? Har den farger?' },
      { zo: 'Pek på lykta, og følg lyset med fingeren. Skyggen faller på den sida som er lengst unna lykta. Stemmer bildet? Da setter barnet ring rundt tommel opp.',
        b: [oordeel({ n: 4, h: 690, bank: Object.values(LEK).flatMap(([w, f]) => ['g', 'd'].flatMap((s) => ['ok', 'non'].map((q) => ({ p: `s:lampe-${f}-${s}-${q}`, ok: q === 'ok', say: `Lykta er til ${s === 'g' ? 'venstre' : 'høyre'}. Er skyggen av ${w} på rett side?` })))) })], praat: 'Hvor må du holde lykta for å få skyggen over på den andre sida?' },
      { zo: 'Prøv det først: Hold lykta tett inntil leken, og gå så lenger og lenger bort. Hva skjer med skyggen? Barnet ser til venstre hvor lykta er, og setter ring rundt skyggen som passer. I ruta nederst tegner det en ting, ei lykt og en skygge.',
        b: [kies({ n: 3, k: 2, h: 470, picMax: 138, leadW: 206, namen: false, bank: Object.values(LEK).flatMap(([, f]) => ['pres', 'loin'].map((d) => ({ say: d === 'pres' ? 'Lykta er tett inntil. Hvordan blir skyggen?' : 'Lykta er langt unna. Hvordan blir skyggen?', lead: `s:dist-${f}-${d}`, r: [d === 'pres' ? 'en stor skygge' : 'en liten skygge', `o:mur-ombre#${f}.${d === 'pres' ? 'grande' : 'petite'}.${d[0]}`], x: [[d === 'pres' ? 'en liten skygge' : 'en stor skygge', `o:mur-ombre#${f}.${d === 'pres' ? 'petite' : 'grande'}.${d[0]}`]] }))) }), teken({ h: 200 })], praat: 'Hvilket dyr kan du lage på veggen med hendene?' },
    ],
  });

/* ================================================================ 6. forskerverktøy */
add({ vekt: ['ei vekt', 'kitchen tools/kitchen_scale'], maalebeger: ['et målebeger', 'kitchen tools/measuring_cup'] });
const VERK = [['lupe', 'Vi vil se prikkene på marihøna på nært hold.', 'su/nyckelpiga-ovan'], ['lupe', 'Vi vil se de små trådene i bladet på nært hold.', 'o:dore#bouleau'], ['lupe', 'Vi vil se hvordan beina til mauren ser ut.', 'su/myra-ovan'], ['lupe', 'Vi vil se om det bor noe lite i mosen.', 'su/mossa'], ['vekt', 'Vi vil vite hvor tung steinen er.', 'o:caillou'], ['vekt', 'Vi vil vite hvor tung poteten er.', 'vegetables/potato'], ['vekt', 'Vi vil vite om eplet eller appelsinen er tyngst.', 'fruits/apple'], ['linjal', 'Vi vil vite hvor lang pinnen er.', 'o:baton'], ['linjal', 'Vi vil vite hvor lang meitemarken er.', 'su/daggmask'], ['linjal', 'Vi vil vite hvor lang kongla er.', 'su/grankotte'], ['maalebeger', 'Vi vil vite hvor mye sand det er i bøtta.', 'toys/bucket'], ['maalebeger', 'Vi skal ha to desiliter melk i røra.', 'breakfast/milk'], ['maalebeger', 'Vi vil vite hvor mye vann det er plass til i krukka.', 'o:pot']];
const VT = ['lupe', 'vekt', 'linjal', 'maalebeger'];
p('K-896', 'verktoy', 'Forskerverktøy: lupe, vekt, linjal og målebeger',
  ['Hør hva vi vil finne ut. Hva bruker vi? Sett ring rundt det.', 'Hva hjelper oss å finne det ut? Fargelegg ringen.', 'Hva bruker vi nå? Sett ring rundt det. Tegn noe dere undersøkte.'],
  'Velge verktøyet som hjelper når vi vil finne ut noe.',
  {
    lv: [
      { zo: 'Legg fram verktøyene, og la barna prøve dem først. Si navnet på dem. Les så hva vi vil finne ut; barnet setter ring rundt det vi bruker.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, leadW: 160, free: true, bank: VERK.map(([r, say, lead]) => ({ g: r, say, lead, r, x: VT.filter((q) => q !== r) })) })], praat: 'Hvilket av verktøyene har dere brukt før? Til hva?' },
      { zo: 'Alle fire verktøyene står øverst. Les hva vi vil finne ut. Barnet følger kolonnen ned og fargelegger ringen.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, leadW: 120, kop: [['lupe', 'lupe', 'o:lupp'], ['vekt', 'vekt', 'kitchen tools/kitchen_scale'], ['linjal', 'linjal', 'classroom/ruler'], ['maalebeger', 'målebeger', 'kitchen tools/measuring_cup']], bak: VT.map((q) => VERK.filter((r) => r[0] === q).map(([, say, l]) => ({ t: [say.replace(/^Vi (vil|skal) /, '').replace(/\.$/, ''), l], say, key: wOf(q) }))) })], praat: 'Hvordan kan vi finne ut hvor langt et bord er hvis linjalen er for kort?' },
      { zo: 'Her er alle fire verktøyene i hver rad. Les spørsmålet, og la barnet fortelle hvordan det ville ha gjort det. I ruta nederst tegner barnet noe dere har undersøkt på ordentlig.',
        b: [kies({ n: 4, k: 4, h: 480, picMax: 100, leadW: 130, free: true, bank: [{ g: 'lupe', say: 'Har edderkoppen hår på beina?', lead: 'su/spindel-ovan', r: 'lupe' }, { g: 'lupe', say: 'Hva er det inni den lille blomsten?', lead: 'su/pflanze-rotklee', r: 'lupe' }, { g: 'vekt', say: 'Hva er tyngst, bamsen eller ballen?', lead: 'toys/teddy_bear', r: 'vekt' }, { g: 'vekt', say: 'Blir brødet lettere når det er stekt?', lead: 'At the Supermarket/bread', r: 'vekt' }, { g: 'linjal', say: 'Har bønneplanten vokst siden mandag?', lead: 'o:haricot#6', r: 'linjal' }, { g: 'linjal', say: 'Hvilken gulrot er lengst, din eller min?', lead: 'vegetables/carrot', r: 'linjal' }, { g: 'maalebeger', say: 'Hvor mye vann er det plass til i hagekanna?', lead: 'around the house/watering_can', r: 'maalebeger' }, { g: 'maalebeger', say: 'Hvor mye vann drikker planten på ei uke?', lead: 'x:potteplante', r: 'maalebeger' }].map((q) => ({ ...q, x: VT.filter((z) => z !== q.r) })) }), teken({ h: 200 })], praat: 'Hva lurer dere på i dag? Hvilket verktøy trenger dere?' },
    ],
  });

/* ================================================================ 7. krefter */
const DYTT = [['handlevogna', 'a:k_kart'], ['den tunge eska', 'a:k_lada'], ['huska', 'a:k_gunga'], ['snøballen', 'a:k_snoboll'], ['barnevogna', 'a:k_barnvagn'], ['trillebåra', 'a:k_skottkarra']], DRA = [['akebrettet', 'a:d_pulka'], ['vogna', 'a:d_vagn'], ['tauet', 'a:d_rep'], ['skuffen', 'a:d_lada']];
p('K-694', 'dyttdra', 'Dytte eller dra?',
  ['Hvem dytter? Sett ring rundt bildet.', 'Dytter de, eller drar de? Fargelegg ringen.', 'Dytte eller dra? Sett ring rundt pila. Tegn noe du dytter eller drar.'],
  'Oppdage når vi dytter og når vi drar for å få noe til å bevege seg.',
  {
    letop: 'Vi dytter ting, ikke hverandre. Ha aldri tau rundt halsen eller håndleddet når du drar noe.',
    lv: [
      { zo: 'Prøv på gulvet først: Dytt en stol foran deg, og dra den etterpå etter deg. Se så på armene i hver rad. Hvem skyver noe bort fra seg? Barnet setter ring rundt den som dytter.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, free: true, namen: false, bank: DYTT.map((r, i) => ({ say: 'Hvem dytter?', r, key: 'bildet med ' + r[0], x: [DRA[i % 4], DRA[(i + 1) % 4]] })) })], praat: 'Hva skjer når du dytter forsiktig? Og når du dytter hardt?' },
      { zo: 'Si hva som beveger seg. Pila bort fra eska betyr dra; pila mot eska betyr dytte. Ei trillebår kan vi både dytte og dra; se hva barnet gjør på bildet.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 96, leadW: 180, kop: [['dytter', 'dytter', 'x:pijl#duw'], ['drar', 'drar', 'x:pijl#trek']], bak: [DYTT.map(([w, q]) => ({ t: [w, q], say: `Se på ${w}.` })), DRA.map(([w, q]) => ({ t: [w, q], say: `Se på ${w}.` }))] })], praat: 'Finn tre ting i rommet som du kan dytte, og tre som du kan dra.' },
      { zo: 'Gjør bevegelsen i lufta først: Hva gjør armene? Barnet setter ring rundt pila som passer. I ruta nederst tegner det noe det selv dytter eller drar.',
        b: [kies({ n: 4, k: 2, h: 480, picMax: 110, leadW: 150, free: true, dubbel: 2, namen: false, bank: [['Du trykker på ringeklokka ved døra.', 'x:ding#bel', 'd'], ['Du får sokken opp over hælen.', 'w:strumpor', 't'], ['Du får gulrota opp av jorda.', 'x:ding#wortel', 't'], ['Du går bak handlevogna til kassa.', 'At the Supermarket/cart', 'd'], ['Du står på brygga og får båten inn til deg med tauet.', 'x:ding#boot', 't'], ['Du får den siste puslespillbiten på plass med fingeren.', 'n:puzzel', 'd'], ['Du legger en mynt ned i sparegrisen med fingeren.', 'x:ding#spaarpot', 'd'], ['Du lukker glidelåsen helt opp til haka.', 'x:ding#rits', 't']].map(([say, lead, w]) => ({ say, lead, r: w === 'd' ? ['dytte', 'x:pijl#duw'] : ['dra', 'x:pijl#trek'], x: [w === 'd' ? ['dra', 'x:pijl#trek'] : ['dytte', 'x:pijl#duw']] })) }), teken({ h: 200 })], praat: 'Ei dør kan du både dytte og dra. Hvordan vet du hva du skal gjøre?' },
    ],
  });

const rull = (n) => [`ballen som rullet ${n} ${n === 1 ? 'rute' : 'ruter'}`, `x:rull#${n}`];
/** a floor of six squares the child colours in */
const golv = (h) => `<div style="display:flex;flex:1 1 0">${[1, 2, 3, 4, 5, 6].map((n) => `<span data-dk-box style="flex:1 1 0;box-sizing:border-box;border:2.5px solid ${T.ink};${n > 1 ? 'border-left-width:0;' : ''}background:#fff;height:${h}px"></span>`).join('')}</div>`;
p('K-695', 'dytt', 'Dytt litt, dytt hardt: Hvor langt ruller ballen?',
  ['Se på dytten. Hvor stoppet ballen? Sett ring rundt bildet.', 'Kortest er nummer 1. Skriv 1, 2, 3 og 4.', 'Dytt tre ganger. Fargelegg ruta der ballen stopper. Tegn det du dyttet.'],
  'Finne ut at en hardere dytt får ballen til å rulle lenger.',
  {
    letop: 'Rull ballen langs gulvet, og se at ingen sitter der ballen skal.',
    lv: [
      { zo: 'Prøv først med en ball på gulvet: en forsiktig dytt og en hard dytt. Se så på hånden til venstre: Ei kort pil er en forsiktig dytt, ei lang pil er en hard dytt. Det er samme ball og samme gulv. Hvor stoppet ballen?',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 160, leadW: 190, free: true, dubbel: 2, namen: false, bank: [[1, 1, 5], [3, 6, 2], [1, 2, 6], [3, 5, 1], [1, 1, 4], [3, 6, 3], [1, 2, 5], [3, 5, 2]].map(([d, r, x], i) => ({ say: 'Se på pila. Hvor stoppet ballen da?', lead: `x:dytt#${d}~${i + 1}`, r: rull(r), x: [rull(x)] })) })], praat: 'Hvordan får du ballen til å stoppe akkurat foran føttene dine?' },
      { zo: 'Tell rutene mellom streken og ballen. Ballen som rullet kortest, er nummer 1. Hvilken ball fikk den hardeste dytten?',
        b: [orde({ cols: 2, h: 690, namen: false, rijen: [[1, 3, 4, 6], [2, 3, 5, 6], [1, 2, 4, 5], [1, 3, 5, 6], [2, 4, 5, 6]].map((l) => l.map((n) => ({ w: rull(n)[0], p: rull(n)[1] }))) })], praat: 'Hva skjer når dere dytter helt forsiktig?' },
      { zo: 'Lag seks ruter på gulvet med teip. Barnet dytter samme ball tre ganger: forsiktig, litt hardere, hardt. Hver gang fargelegger det ruta der ballen stoppet; ruller ballen forbi, fargelegger det den siste ruta. I den store ruta tegner barnet ballen eller en annen ting det har dyttet.',
        b: [vrij((env) => { const o = [[1, 2, 3], [3, 1, 2], [2, 3, 1], [1, 3, 2], [3, 2, 1]][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:12px;width:${V}px">${o.map((d) => `<div style="display:flex;gap:12px;align-items:center;height:130px">${cell(pic('x:dytt#' + d, 118, 118), 'width:150px;height:130px;padding:4px')}${golv(100)}</div>`).join('')}</div>`, words: o }; }), teken({ h: 240 })], key: 'Gulvet gir svaret. Som regel ruller ballen lengst etter den hardeste dytten.', praat: 'Hva skjer på et teppe? Og på gras?' },
    ],
  });

const RAMPE = (h, g = 'lisse') => [`${['', 'den lave rampa', 'den middels høye rampa', 'den høye rampa'][h]}`, `o:pente#${h}.${g}`];
p('K-697', 'rampe', 'Rampa: Treff koppen!',
  ['Fra hvilken rampe ruller ballen lengst? Sett ring rundt den.', 'Gjett og prøv: Hvor stopper ballen? Fargelegg to ruter ved hver rampe.', 'Hva hjelper? Sett ring rundt tallet. Tegn rampa og koppen deres.'],
  'Endre ei rampe til ballen ruller akkurat langt nok.',
  {
    letop: 'Rampa står på gulvet, ikke på et bord. Slipp ballen; ikke kast den.',
    lv: [
      { zo: 'Legg ei fjøl på én bok, så på to og så på tre. Slipp ballen fra toppen uten å dytte. Se så på de to rampene i raden: Fra hvilken ruller ballen lengst?',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 200, free: true, namen: false, bank: [[3, 1], [2, 1], [3, 2]].flatMap(([a, b]) => ['lisse', 'tapis'].map((s) => ({ g: s + a + b, say: s === 'lisse' ? 'Gulvet er glatt. Fra hvilken rampe ruller ballen lengst?' : 'Det ligger et teppe nedenfor. Fra hvilken rampe ruller ballen lengst?', r: RAMPE(a, s), x: [RAMPE(b, s)] }))) })], key: 'Den høyeste rampa i raden.', praat: 'Hvorfor skal vi ikke dytte ballen når vi sammenligner?' },
      { zo: 'Lag fem ruter på gulvet nedenfor rampa. Øverst, ved hodet med spørsmålstegn, fargelegger barnet ruta der det tror ballen stopper. Slipp ballen. Nederst, ved øyet, fargelegger det ruta der ballen stoppet.',
        b: [vrij((env) => { const o = [[1, 2, 3], [3, 1, 2], [2, 3, 1], [1, 3, 2], [3, 2, 1]][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:14px;width:${V}px">${o.map((q) => `<div style="display:flex;gap:12px;align-items:stretch">${cell(pic(RAMPE(q)[1], 190, 190), 'width:206px;height:214px;padding:4px')}<div style="flex:1 1 0;display:flex;flex-direction:column;gap:10px;justify-content:center">${['x:denk', 'x:kijk'].map((z) => `<div style="display:flex;gap:10px;align-items:center;height:98px">${pic(z, 60, 60, K.again)}<div style="display:flex;flex:1 1 0">${[1, 2, 3, 4, 5].map((n) => `<span data-dk-box style="flex:1 1 0;box-sizing:border-box;border:2.5px solid ${T.ink};${n > 1 ? 'border-left-width:0;' : ''}background:#fff;height:90px"></span>`).join('')}</div></div>`).join('')}</div></div>`).join('')}</div>`, words: o }; })], key: 'Gulvet og ballen gir svaret.', praat: 'Ble det slik dere trodde? Hva var annerledes?' },
      { zo: 'Les spørsmålet og de tre svarene; vis ett, to og tre med fingrene. Barnet setter ring rundt tallet. I ruta nederst tegner det rampa og koppen deres. Prøv så på ordentlig til dere treffer.',
        b: [hoor({ n: 3, k: 3, h: 420, leadW: 178, bank: [
          { v: 'Ballen stopper før koppen. Hva gjør vi?', lead: 'o:pente#1.cible', r: 'legger ei bok til under rampa', x: ['tar bort en kloss under rampa', 'flytter koppen lenger bort'] }, { v: 'Ballen ruller forbi koppen. Hva gjør vi?', lead: 'o:pente#3.depasse', r: 'gjør rampa litt lavere', x: ['gjør rampa enda høyere', 'flytter koppen nærmere rampa'] },
          { v: 'Vi vil vite hvilken rampe som er best. Hvilken ball bruker vi?', lead: 'o:pente#2.lisse', r: 'den samme ballen hver gang', x: ['en ny ball hver gang', 'en stor og en liten ball'] }, { v: 'Vi legger et tykt teppe nedenfor rampa. Hva gjør ballen?', lead: 'o:pente#2.tapis', r: 'den stopper tidligere', x: ['den ruller lenger', 'den ruller opp igjen'] },
          { v: 'Fjøla ligger rett på gulvet. Hva gjør ballen når vi slipper den?', lead: 'o:pente#0.lisse', r: 'den blir liggende', x: ['den ruller langt bort', 'den ruller fram og tilbake'] }, { v: 'Vi legger en kloss på rampa i stedet for ballen. Hva gjør den?', lead: 'o:pente#2.cube', r: 'den sklir, eller den blir liggende', x: ['den ruller som ballen', 'den ruller lenger enn ballen'] },
        ] }), teken({ h: 246 })], praat: 'Hvor mange ganger måtte dere prøve? Hva forandret dere?' },
    ],
  });

const FEST = ['spiker', 'binders', 'skrue', 'mutter'], LIGG = ['trekloss', 'kork', 'plastlinjal', 'perle', 'strikk', 'ark', 'visker', 'garn'];
add({ jernnokkel: ['en jernnøkkel', 'o:clefer'], jernkule: ['ei jernkule', 'o:billeacier'], skjell: ['et skjell', 'beach/seashell'] });
p('K-897', 'magnet', 'Hva drar magneten til seg?',
  ['Henger det fast i magneten? Fargelegg ringen.', 'Hva henger fast i magneten? Sett ring rundt fire ting.', 'Drar eller dytter de? Sett ring rundt det. Prøv fire ting: Tegn, og fargelegg ringen.'],
  'Undersøke hva magneten drar til seg, og hva den lar ligge.',
  {
    letop: 'Bruk store, hele magneter. Små, løse magneter er livsfarlige å svelge. Hold magneter unna telefoner og bankkort, og unna den som har pacemaker.',
    weten: 'Magneten drar til seg jern og mange typer stål. Tre, plast, papir, kobber og aluminium blir liggende. Ikke alt metall henger altså fast: Prøv hver gang.',
    lv: [
      { zo: 'Sett fram ei kasse med ting, og undersøk på ordentlig først. Si hva som er på bildet; barnet fargelegger: Henger det fast, eller blir det liggende?',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['fast', 'henger fast', 'o:aimant'], ['ligger', 'blir liggende', 'x:magneetleeg']], bak: [FEST.concat(['jernnokkel']), LIGG] })], praat: 'Hvor finner vi magneter i barnehagen? Tenk på kjøleskapet og skapdørene.' },
      { zo: 'Magneten fisker i kassa. Barnet setter ring rundt de fire tingene som henger fast.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 146, say: 'Hva henger fast i magneten?', ja: FEST.concat(['jernnokkel', 'jernkule']), nee: LIGG.concat(['fjaer', 'skjell']) })], praat: 'Alt som henger fast, er laget av jern. Hvordan kjennes jern ut i hånden?' },
      { zo: 'En magnet har to ender. Her er den ene rød og den andre blå. Prøv med to stavmagneter: Rød mot blå drar, to like farger dytter. Prøv så fire ting fra rommet. Barnet tegner én ting i hver rute og fargelegger ringen under det som skjedde.',
        b: [kies({ n: 3, k: 2, h: 366, leadW: 230, picMax: 104, free: true, namen: false, dubbel: 2, bank: [['rb', 1], ['rr', 0], ['br', 1], ['bb', 0], ['rbv', 1], ['rrv', 0], ['brv', 1], ['bbv', 0]].map(([k, ok]) => ({ g: ok, say: 'Hva gjør disse to magnetene?', lead: 'x:magneten#' + k, r: ok ? ['de drar mot hverandre', 'x:magdoet#aan'] : ['de dytter hverandre bort', 'x:magdoet#weg'], x: [ok ? ['de dytter hverandre bort', 'x:magdoet#weg'] : ['de drar mot hverandre', 'x:magdoet#aan']] })) }), vrij(() => ({ html: `<div style="display:flex;gap:12px;width:${V}px">${[0, 1, 2, 3].map(() => `<div style="flex:1 1 0;display:flex;flex-direction:column;gap:8px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;height:200px"></div>${cell(`<div style="display:flex;gap:16px;align-items:center">${['o:aimant', 'x:magneetleeg'].map((q) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${pic(q, 52, 52, K.again)}${K.RING(T.ink)}</div>`).join('')}</div>`, 'height:104px;padding:4px')}</div>`).join('')}</div>` }))], key: 'De fire rutene har ikke fasit: Barnet tegner det dere prøvde.', praat: 'Klarer magneten å flytte en binders gjennom et ark?' },
    ],
  });

/* ================================================================ 8. båter */
const BAATER = () => [['en båt av folie', 'x:droog#folie'], ['en båt av papir', 'x:droog#papier'], ['en plastboks', 'x:droog#bakje'], ['en flåte av pinner', 'x:droog#vlot'], ['et halvt valnøttskall med seil', 'x:droog#noot'], ['en båt av korker', 'x:droog#kurk'], ['en ball av modelleire', 'x:droog#klei'], ['ei skål av modelleire', 'x:droog#kleischaal']];
p('K-700', 'baattest', 'Vi prøver båtene våre',
  ['Flyter den? Fargelegg ringen for det du tror. Prøv, og fargelegg ringen for det du ser.', 'Fargelegg ringen for det du tror og for det du ser. Tegn den beste båten.', 'Noe er galt med båten. Hva hjelper? Sett ring rundt tallet. Tegn båten din.'],
  'Gjette hva båten gjør, prøve den i vann og finne ei løsning.',
  {
    letop: 'En voksen er ved vannet hele tida, også når det bare er et lite kar. Tørk opp søl med en gang.',
    lv: [
      { zo: 'Lag de tre båtene på arket først. Ved hodet med spørsmålstegn fargelegger barnet det det tror: Flyter den, eller synker den? Legg båten på vannet. Ved øyet fargelegger barnet det dere ser.',
        b: [proef({ n: 3, h: 690, headH: 110, leadW: 210, kop: [['flyter', 'o:bat-flotte'], ['synker', 'o:bat-coule']], bank: BAATER() })], key: 'Vannet gir svaret. Ble det annerledes enn dere trodde? Fint, slik lærer vi noe nytt.', praat: 'Hva skjedde? Hvilken båt fløt lengst?' },
      { zo: 'Prøv de fire båtene. Barnet fargelegger først alle ringene ved hodet med spørsmålstegn. Prøv så én og én, og fargelegg ved øyet. I ruta nederst tegner barnet båten som fløt best.',
        b: [proef({ n: 4, h: 500, headH: 84, leadW: 156, kop: [['flyter', 'o:bat-flotte'], ['synker', 'o:bat-coule']], bank: BAATER() }), teken({ h: 180 })], key: 'Vannet gir svaret.', praat: 'Hvilken båt gjorde noe annet enn du trodde?' },
      { zo: 'Les hva som er galt, og de tre forslagene; vis ett, to og tre med fingrene. Hvilket forslag hjelper? Bygg og prøv etterpå. I ruta nederst tegner barnet båten sin.',
        b: [hoor({ n: 4, h: 470, bank: [
          { lead: 'o:bat-penche', v: 'Båten ligger skeivt. Hva hjelper?', r: 'legge lasten midt i båten', x: ['legge all lasten på én side', 'legge noe tungt på den lave sida'] }, { lead: 'o:bat-coule', v: 'Det er for mange steiner i båten. Hva hjelper?', r: 'ta ut noen av dem', x: ['legge i én stein til', 'male båten i en ny farge'] },
          { lead: 'x:bootgat', v: 'Det er et hull i bunnen. Hva hjelper?', r: 'sette på vanntett teip', x: ['gjøre hullet større', 'stappe i en papirserviett'] }, { lead: 'x:bootlaag', v: 'Vannet renner inn over kanten. Hva hjelper?', r: 'lage høyere kanter', x: ['klippe av kantene', 'blåse hardere på båten'] },
          { lead: 'x:bootpapier', v: 'Papiret blir vått og mykt. Hva hjelper?', r: 'pakke det inn i folie', x: ['legge på mer dopapir', 'helle på mer vann'] }, { lead: 'x:bootzeil', v: 'Båten ligger stille. Hvordan får vi den framover uten å dytte?', r: 'sette på et seil og blåse', x: ['binde en tung stein i et tau', 'vente til i morgen'] },
          { lead: 'x:bootmast', v: 'Seilet velter hele tida. Hva hjelper?', r: 'sette masta i en klump leire', x: ['lage seilet mye større', 'legge masta løst i båten'] },
        ] }), teken({ h: 200 })], praat: 'Hvilket forslag vil dere prøve først?' },
    ],
  });

const VORM = [[0, 1], [2, 0], [1, 2], [0, 2], [2, 1]];
const LAST = (b, n) => [`en båt med ${n} ${n === 1 ? 'klinkekule' : 'klinkekuler'}`, `x:laad#${b}-${n}`];
p('K-974', 'baatlast', 'Hvilken båt bærer mest?',
  ['Hvilken båt bærer flest klinkekuler? Sett ring rundt den.', 'Færrest klinkekuler er nummer 1. Skriv 1, 2, 3 og 4.', 'Hvor mange kuler bærer båten? Gjett og prøv: Sett streker. Tegn den sterkeste.'],
  'Telle hvor mange klinkekuler båtene bærer, og sammenligne dem.',
  {
    letop: 'Klinkekuler er ikke for barn som putter ting i munnen. Tell dem sammen tilbake i boksen etterpå. En voksen er ved vannet hele tida.',
    weten: 'Er båtene laget av like mye folie, bærer en brei båt med høye kanter som regel mer enn en smal eller flat båt.',
    lv: [
      { zo: 'Gjør forsøket først: Lag en smal og en brei båt av like store biter folie, og legg i klinkekuler, én om gangen. På arket teller barnet kulene i hver båt.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[7, 4, 2], [6, 3, 5], [8, 5, 3], [5, 2, 4], [9, 6, 3], [7, 5, 6], [4, 1, 3], [8, 6, 7]].map(([r, ...x], i) => ({ say: 'Hvilken båt bærer flest klinkekuler?', r: LAST(i % 3, r), key: `båten med ${r} klinkekuler`, x: x.map((q, j) => LAST((i + j + 1) % 3, q)) })) })], praat: 'Hva gjør båten når den får én kule for mye?' },
      { zo: 'Barnet teller kulene i hver båt. Båten med færrest kuler er nummer 1.',
        b: [orde({ cols: 2, h: 690, namen: false, rijen: [[2, 4, 5, 8], [1, 3, 6, 7], [3, 4, 6, 9], [2, 5, 6, 7], [1, 4, 7, 8]].map((l, i) => l.map((n, j) => ({ w: LAST(0, n)[0], p: LAST((i + j) % 3, n)[1] }))) })], praat: 'Hvor mange klinkekuler er det i alle båtene til sammen? Hvordan teller du smart?' },
      { zo: 'Barnet gjetter hvor mange kuler båten bærer, og setter like mange streker ved hodet med spørsmålstegn. Så legger det i kuler, én om gangen, til båten synker. Ved øyet setter det en strek for hver kule som fløt. I den store ruta tegner barnet båten som bar mest.',
        b: [vrij((env) => ({ html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${[0, 1].map((i) => `<div style="display:flex;gap:12px;align-items:center;height:160px;width:${V}px">${K.num(i + 1)}${cell(pic(`x:laad#${VORM[(nr(env) - 1) % 5][i]}-0`, 130, 130), 'width:150px;height:150px;padding:4px')}${['x:denk', 'x:kijk'].map((q) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;flex:1 1 0;height:156px"><div style="position:absolute;left:6px;top:6px">${pic(q, 56, 56, K.again)}</div></div>`).join('')}</div>`).join('')}</div>`, words: VORM[(nr(env) - 1) % 5] })), teken({ h: 340 })], key: 'Forsøket gir svaret.', praat: 'Hva forandret dere på båten? Bar den mer etterpå, eller mindre?' },
    ],
  });
module.exports = LIST;
