/**
 * _da-world-k-affald.js: the Danish pages of the børnehaveklasse for the unit about rubbish, repair and electricity (dak-nat-affald). The
 * form of an entry: _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js');
const { SV, T, V, cell, pic, kies, tabel, oordeel, klopt, orde, alle, lijn, teken, vrij, add } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => SV.noOf(env.ctx);

/* ---------------------------------------------------------------- K-141 */
add({ pDaase: ['en dåse med pantmærke', 'g:pant#daaseA'], pGlas: ['en glasflaske med pantmærke', 'g:pant#glasA'], pLille: ['en lille plastflaske med pantmærke', 'g:pant#plastB'], pStor: ['en stor plastflaske med pantmærke', 'g:pant#storC'], kMaelk: ['en mælkekarton', 'su/mjolkpaket-ensam'], kJuice: ['en juicekarton', 'At the Supermarket/juice'], kVin: ['en vinflaske', 'g:vinflaske'], kSylt: ['et syltetøjsglas', 'g:syltetoej'], kYog: ['et yoghurtbæger', 'breakfast/yoghurt'], kDunk: ['en drikkedunk', 'su/trinkflasche'] });
const PANT = ['pDaase', 'pGlas', 'pLille', 'pStor'], EJ = ['kMaelk', 'kJuice', 'kVin', 'kSylt', 'kYog'];
const MAERKE = { A: [['en rød dåse', 'daaseA'], ['en grøn glasflaske', 'glasA'], ['en blå dåse', 'daaseA2'], ['en brun glasflaske', 'glasA2']], B: [['en lille plastflaske', 'plastB'], ['en lille plastflaske med saft', 'plastB2']], C: [['en stor plastflaske', 'storC'], ['en stor plastflaske med vand', 'storC2']] };
p('K-141', 'pant', 'Pant eller ej?',
  ['Er der pant på den? Farv den rigtige ring.', 'Find pantmærket. Er det A, B eller C? Farv den rigtige ring.', 'Lyt. Passer det? Sæt ring om en tommel. Tegn så, hvad en gammel flaske bliver til.'],
  'Barnet leder efter pantmærket, finder ud af, hvilke flasker og dåser der er pant på, og ved, hvorfor vi afleverer dem.', 'Jeg kan finde pantmærket og aflevere flasken til pant.',
  {
    letop: 'Børn samler ikke flasker op på gaden eller i skraldespande: Der kan være glasskår. Vask hænder bagefter.',
    weten: 'A giver 1 krone, B giver 1,50 kr., og C giver 3 kroner. Flasken eller dåsen skal være hel, så maskinen kan læse stregkoden. Mælkekartoner, syltetøjsglas og vinflasker er der ikke pant på. De skal sorteres som affald, og det gør man efter kommunens regler.',
    lv: [
      { zo: 'Vis en rigtig dåse, og led efter pantmærket sammen. Læs så navnet på billedet. Barnet leder efter mærket: Er det der, farver barnet ringen under pantautomaten. Er det der ikke, farver det den anden.',
        b: [tabel({ n: 5, h: 690, headH: 130, colPx: 96, kop: [['pant', 'pant', 'm:pantautomat'], ['ej', 'ikke pant', 'g:ikkepant']], bak: [PANT.map((q) => ({ t: [{ pDaase: 'en dåse', pGlas: 'en glasflaske', pLille: 'en lille plastflaske', pStor: 'en stor plastflaske' }[q], K.pOf(q)] })), EJ] })], praat: 'Hvad sker der inde i pantautomaten?' },
      { zo: 'Se på de tre mærker øverst sammen: A, B og C. Barnet leder efter mærket på flasken eller dåsen og farver ringen under det samme bogstav.',
        b: [tabel({ n: 5, h: 690, headH: 124, colPx: 92, leadW: 150, sizes: [[2, 2, 1], [2, 1, 2]], kop: [['A', '1 krone', 'g:pantmaerke#A'], ['B', '1,50 kr.', 'g:pantmaerke#B'], ['C', '3 kroner', 'g:pantmaerke#C']], bak: Object.values(MAERKE).map((l, i) => l.map(([w, k]) => ({ t: [w, 'g:pant#' + k], key: ['A, 1 krone', 'B, 1,50 kr.', 'C, 3 kroner'][i] }))) })], praat: 'Hvorfor får man flest penge for den store flaske?' },
      { zo: 'Læs sætningen. Tommel op: Det passer. Tommel ned: Det passer ikke. Nederst tegner barnet, hvad den gamle flaske bliver til, når den er smeltet: en ny flaske.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Man får penge tilbage for en flaske med pantmærke.', ok: true }, { t: 'Gamle flasker og dåser bliver smeltet og lavet til nye.', ok: true }, { t: 'Automaten skal kunne læse stregkoden på flasken.', ok: true }, { t: 'En dåse og en stor plastflaske giver ikke lige mange penge.', ok: true }, { t: 'Ligger der en tom dåse i skolegården, siger man det til en voksen.', ok: true }, { t: 'Man får pant for en mælkekarton.', ok: false, key: 'der er intet pantmærke på' }, { t: 'Pantmærket fortæller, hvordan drikken smager.', ok: false, key: 'det fortæller, hvor meget pant der er' }, { t: 'Dåsen skal være mast helt flad, før den er god til pant.', ok: false, key: 'den skal være hel' }, { t: 'Tomme flasker hører til i skoven.', ok: false, key: 'de skal afleveres' }] }), teken({ h: 230, bij: ['g:pant#plastB'] })], praat: 'Hvad kan klassen samle ind sammen?' },
    ],
  });

/* ---------------------------------------------------------------- K-976 */
add({ naal: ['nål og tråd', 'o:aiguillefil'], pumpe: ['en pumpe', 'a:pump'], batterier: ['nye batterier', 'a:batteri'] });
const ITU = [['o:chaussettetrou', 'naal', 'Der er hul i strømpen.'], ['o:livredechire', 'tape', 'Siden i bogen er revet over.'], ['o:manteaubouton', 'naal', 'Der er faldet en knap af jakken.'], ['o:chaisevis', 'skruetraekker', 'Stolen vipper. En skrue sidder løst.'], ['o:air#football.0', 'pumpe', 'Der er for lidt luft i bolden, men der er ikke hul i den.'], ['o:tassecarton', 'lim', 'Hanken er faldet af kruset.'], ['o:robotpile', 'batterier', 'Robotten vil ikke gå. Den er løbet tør for strøm.'], ['o:nichoircasse', 'hammer', 'Taget er faldet af fuglekassen.']];
p('K-976', 'reparere', 'Vi reparerer i stedet for at smide ud',
  ['Hvad skal vi reparere den med? Sæt ring om ét billede i hver række.', 'Find den samme ting, når den er lavet. Tegn en streg fra prik til prik.', 'Er det en god idé? Sæt ring om en tommel. Tegn nederst, hvad du laver af en tom kasse.'],
  'Barnet finder ud af, hvad man skal bruge for at reparere noget, og får idéer til, hvordan gamle ting kan bruges igen.', 'Jeg finder ud af, hvordan man kan reparere noget.',
  {
    letop: 'Nål, hammer og lim bruger barnet sammen med en voksen. Den voksne skifter batterier.',
    weten: 'Mange kommuner har en genbrugsplads med et hjørne, hvor man kan give brugte ting væk. Nogle steder kan man også få hjælp til at reparere på en reparationscafé.',
    lv: [
      { zo: 'Led sammen: Er der noget i klassen, der er gået i stykker? Læs så, hvad der er sket med tingen. Barnet sætter ring om det, vi skal bruge.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, free: true, bank: ITU.map(([lead, r, say], i) => ({ say: say + ' Hvad skal vi bruge?', lead, r, g: r, x: ['naal', 'tape', 'skruetraekker', 'pumpe', 'lim', 'batterier', 'hammer', 'vandkande', 'ske', 'kam'].filter((q) => q !== r && !(r === 'lim' && q === 'tape') && !(r === 'tape' && q === 'lim') && !(r === 'hammer' && /lim|skrue/.test(q)) && !(r === 'skruetraekker' && /hammer|lim/.test(q)) && !(r === 'naal' && /tape|lim/.test(q))).slice(i % 3, i % 3 + 4) })) })], praat: 'Hvem på skolen er god til at reparere?' },
      { zo: 'Til venstre er tingen gået i stykker, til højre er den lavet. Barnet finder den samme ting og tegner en streg.',
        b: [lijn({ n: 4, h: 690, picMax: 140, paren: [{ l: ['en strømpe med hul', 'o:chaussettetrou'], r: ['en stoppet strømpe', 'x:heel#sok'] }, { l: ['en bog, der er revet', 'o:livredechire'], r: ['en bog med tape', 'x:heel#boek'] }, { l: ['en stol, der vipper', 'o:chaisevis'], r: ['en stol, der står fast', 'x:heel#stoel'] }, { l: ['en flad bold', 'o:air#football.0'], r: ['en bold med luft i', 'o:air#football.1'] }, { l: ['et krus uden hank', 'o:tassecarton'], r: ['et limet krus', 'x:heel#mok'] }, { l: ['en knækket blyant', 'o:crayoncasse'], r: ['en spidset blyant', 'x:heel#potlood'] }] })], praat: 'Hvad er bedst for naturen: at reparere eller at købe nyt?' },
      { zo: 'Læs sætningen, og spørg: Er det en god idé? Barnet sætter ring om en tommel. Nederst tegner det, hvad man kan lave af en tom kasse.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Jakken er blevet for lille. Vi giver den til et barn, der kan passe den.', ok: true }, { t: 'Papiret er tomt på bagsiden. Agnes tegner på den.', ok: true }, { t: 'Vi har samlet puslespillet mange gange. Vi bytter med en anden klasse.', ok: true }, { t: 'Cyklen er punkteret. Vi lapper slangen.', ok: true }, { t: 'Malthe laver en garage af en tom kasse.', ok: true }, { t: 'Én tusch er blevet væk. Ella smider hele æsken ud.', ok: false, key: 'de andre tuscher virker' }, { t: 'Der er en plet på bukserne. Storm smider dem ud.', ok: false, key: 'de kan vaskes' }, { t: 'Bogen er revet lidt. William river den mere over.', ok: false, key: 'den kan lappes med tape' }, { t: 'Batteriet er fladt. Asger smider hele legetøjet ud.', ok: false, key: 'batteriet kan skiftes' }, { t: 'Stolen vipper. Vi smider den ud og køber en ny.', ok: false, key: 'skruen kan strammes' }] }), teken({ h: 230 })], praat: 'Hvad kan vi reparere sammen i denne uge?' },
    ],
  });

/* ---------------------------------------------------------------- K-975 */
add({ vaekkeur: ['et vækkeur', 'around the house/alarm_clock'], strygejern: ['et strygejern', 'g:strygejern'], armbaandsur: ['et armbåndsur', 'accessories/watch'], fjernbetj: ['en fjernbetjening', 'around the house/remote_control'], robot: ['en legetøjsrobot', 'toys/robot'] });
const LEDNING = ['stovsuger', 'koleskab', 'vaskemaskine', 'brodrister', 'fjernsyn', 'strygejern'], BATTERI = ['lommelygte', 'fjernbetj', 'vaekkeur', 'armbaandsur', 'robot'], UDEN = ['saks', 'bogen', 'kost', 'bold', 'piskeris', 'ske', 'bamse', 'hammer'];
p('K-975', 'strom', 'Strømdetektiverne',
  ['Skal den bruge strøm? Farv den rigtige ring.', 'Stikkontakt, batteri eller ingen strøm? Farv den rigtige ring.', 'Er det klogt? Sæt ring om en tommel. Tegn nederst noget, der skal bruge strøm.'],
  'Barnet går på jagt efter ting, der bruger strøm, finder ud af, hvor strømmen kommer fra, og ved, hvordan man passer på sig selv.', 'Jeg ved, hvad der bruger strøm, og hvad der ikke gør.',
  {
    letop: 'Børn rører ikke ved stikkontakter eller ødelagte ledninger. Små runde batterier er livsfarlige at sluge. Den voksne skifter altid batterier.',
    weten: 'I Danmark laver vindmøller og solceller en stor del af strømmen. Har I en vindmølle i nærheden, så gå ud og se på den.',
    lv: [
      { zo: 'Gå på jagt med øjnene først: Hvad bruger strøm i klassen? Læs så navnet på billedet. Barnet farver én ring.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['strom', 'bruger strøm', 'o:ampoule#1'], ['uden', 'bruger ikke strøm', 'o:ampoule#0']], bak: [LEDNING.concat(['lommelygte', 'fjernbetj']), UDEN] })], praat: 'Strømmen går. Hvad virker så ikke i klassen?' },
      { zo: 'Vis et batteri, og peg på en stikkontakt på afstand. Læs navnet på billedet. Er der ledning og stik på den, er der batteri i, eller virker den helt uden strøm?',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['stik', 'stikkontakt', 'g:stikkontakt'], ['batteri', 'batteri', 'a:batteri'], ['ingen', 'ingen strøm', 'o:ampoule#0']], bak: [LEDNING, BATTERI, UDEN] })], weten: 'Nogle ting findes på flere måder: Der er støvsugere med batteri og ure, der skal trækkes op. Fortæller et barn om sådan en, har det ret. Her ser vi på billedet.', praat: 'Hvorfor er der ingen ledning på lommelygten?' },
      { zo: 'Læs, hvad barnet gør. Tommel op: Det er klogt. Tommel ned: Det er farligt eller spild af strøm. Tal om, hvad man gør i stedet.',
        b: [klopt({ n: 4, h: 440, bank: [
          { t: 'Stikkontakten er gået i stykker. Alma rører den ikke og henter en voksen.', ok: true }, { t: 'Alle går ud. Amir slukker lyset.', ok: true }, { t: 'Lommelygten virker ikke. Ida beder en voksen om at skifte batteriet.', ok: true }, { t: 'Noah har våde hænder. Han tørrer dem, før han tænder lampen.', ok: true }, { t: 'Der kommer røg fra brødristeren. Zara henter en voksen med det samme.', ok: true },
          { t: 'Oscar skiller robotten ad og leger med batteriet.', ok: false, key: 'et batteri er ikke legetøj' }, { t: 'Freja trækker i ledningen, når stikket skal ud.', ok: false, key: 'en voksen trækker i stikket' }, { t: 'Yusuf stiller et glas vand helt tæt på computeren.', ok: false, key: 'vand og strøm er farligt sammen' }, { t: 'Der er hul i ledningen. Agnes sætter selv tape på.', ok: false, key: 'rør den ikke, hent en voksen' }, { t: 'William stikker en ske ned i brødristeren.', ok: false, key: 'man kan få stød' },
        ] }), teken({ h: 230 })], praat: 'Hvordan kan vi bruge mindre strøm i klassen?' },
    ],
  });

/* ---------------------------------------------------------------- K-151 */
add({ aebleskrael: ['æbleskræller', 'g:skraeller'], brunblad: ['et brunt blad', 'g:bogblad#brun'], salatblad: ['salat', 'vegetables/lettuce'], gulerodstop: ['en gulerod', 'vegetables/carrot'], bananskr: ['en banan', 'fruits/banana'], dPose: ['en plastpose', 'o:sachet~3'], dDaase: ['en dåse', 'su/panttitolkki'], dLegoklods: ['klodser af plast', 'g:plastklodser'], dSten: ['en sten', 'o:caillou~1'], dGlas: ['et glas', 'kitchen tools/glass'], dSke: ['en ske', 'kitchen tools/spoon'] });
const JORDVEN = ['regnorm', 'baenkebider', 'tusindben'], RESTER = [['skrael', 'skrællerne'], ['blad', 'bladene'], ['salat', 'salatbladene']];
const JG = (k, w, l) => l.map((n) => ({ w: [`${w} er lagt på jorden`, `${w} er blevet brune`, `kun lidt er tilbage af ${w}`, `der er kun jord`][n - 1], p: `g:jordglas#${k}.${n}` }));
p('K-151', 'skraeljord', 'Skrællen bliver til jord',
  ['Kan det blive til jord? Farv den rigtige ring.', 'Hvad sker der i glasset? Skriv 1, 2, 3 og 4. Sæt så ring om de tre dyr, der hjælper til.', 'Tegn glasset i dag og om fire uger. Lyt så: Passer det? Sæt ring om en tommel.'],
  'Barnet lægger skræller og blade i et glas med jord, følger det i fire uger og ser, at smådyr hjælper med at lave dem om til ny jord.', 'Jeg kan fortælle, hvordan en skræl bliver til jord.',
  {
    letop: 'Dyrene kommer tilbage til haven eller skoven bagefter. Vask hænder, når I har rørt ved jord. Kød, ost og brød kommer ikke i glasset, for så lugter det.',
    weten: 'Sådan gør I: Kom fugtig jord i et stort glas, læg æbleskræller og visne blade øverst, og prik huller i låget. Hold jorden fugtig. Mange steder bliver madaffald samlet i grønne poser og lavet til biogas og gødning.',
    lv: [
      { zo: 'Vis en æbleskræl og en plastklods. Spørg: Hvad sker der med dem, hvis de ligger i jorden længe? Læs navnet på billedet. Barnet farver ringen under jorden, når dyr og jord kan spise det op, og den anden, når det bliver liggende.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['jord', 'bliver til jord', 'o:sousterre'], ['ikke', 'bliver liggende', 'g:ligger']], bak: [['aebleskrael', 'brunblad', 'salatblad', 'gulerodstop', 'bananskr'], ['dPose', 'dDaase', 'dSten', 'dGlas', 'dSke', 'dLegoklods']] })], praat: 'Hvor bliver alle de visne blade i skoven af?' },
      { zo: 'Fortæl sammen, hvad der er i glasset på hvert billede. Barnet finder den første dag og skriver 1, 2, 3 og 4. Nederst er der seks dyr. Tre af dem spiser visne planter og hjælper med at lave ny jord. Barnet sætter ring om dem.',
        b: [orde({ cols: 4, h: 250, nr: true, rijen: [0, 1, 2, 0, 1].map((i) => JG(RESTER[i][0], RESTER[i][1], [1, 2, 3, 4])) }), alle({ need: 3, n: 6, cols: 3, h: 520, picMax: 200, say: 'Hvilke tre dyr hjælper med at lave ny jord?', ja: JORDVEN, nee: ['kat', 'hund', 'kanin', 'gog', 'musvit', 'hest'] })], praat: 'Hvordan har regnormen det bedst: tørt og lyst eller mørkt og fugtigt?' },
      { zo: 'Lav glasset samme dag. Barnet tegner det i dag i det første felt. Gem arket i fire uger, og tegn så glasset igen i det andet felt. Læs sætningerne nederst. Tommel op: Det passer. Tommel ned: Det passer ikke.',
        b: [teken({ n: 2, h: 330, bij: ['x:getal#1', 'x:getal#4'] }), klopt({ n: 3, h: 340, bank: [{ t: 'Regnormen spiser visne blade.', ok: true }, { t: 'Ny jord er god for planter.', ok: true }, { t: 'En æbleskræl bliver blød og brun, når den ligger længe på jorden.', ok: true }, { t: 'Bænkebideren hjælper til med at spise de visne blade.', ok: true }, { t: 'En plastpose forsvinder på en uge.', ok: false, key: 'plast bliver liggende' }, { t: 'Regnormen er farlig, fordi den bider.', ok: false, key: 'den gør ingen noget' }, { t: 'Skrællen bliver til et nyt æble.', ok: false, key: 'den bliver til jord' }, { t: 'Glasset skal stå helt tørt.', ok: false, key: 'jorden skal være fugtig' }] })], key: 'Felt 1 er den første dag, felt 4 er efter fire uger. Begge tegninger er rigtige.', praat: 'Hvad har ændret sig mest i glasset?' },
    ],
  });

/* ---------------------------------------------------------------- K-778 */
add({ stofpose: ['en stofpose', 'o:sactissu'], nyPose: ['en ny plastpose', 'w:kasse'], papirhaand: ['køkkenrulle', 'o:essuietout'], madkasse: ['en madkasse', 'su/brotdose'], frysepose: ['en plastpose', 'o:sachet'], karton1: ['en lille karton', 'At the Supermarket/juice'], dunk: ['en drikkedunk', 'su/trinkflasche'] });
p('K-778', 'godtfornatur', 'Godt for naturen i morgen',
  ['Er det godt for naturen? Sæt ring om en tommel.', 'Hvad er bedst for naturen? Sæt ring om ét billede i hver række.', 'Hvad gjorde vi i dag? Farv dagens ring. Tegn nederst, hvordan vi hjælper naturen.'],
  'Barnet tænker over, hvordan små ting i hverdagen hjælper naturen: vandhanen lukket, lyset slukket, affaldet sorteret og ture til fods, når der ikke er langt.', 'Jeg gør noget hver dag, der er godt for naturen.',
  {
    letop: 'Naturen er ikke barnets ansvar. Tal kun om det, barnet selv kan gøre, og glæd jer over det, der lykkes. Ingen skal føle sig skyldig, fordi familien kører i bil.',
    weten: 'Kommunerne har ikke alle de samme spande. Se sammen på, hvilke spande der er på skolen. Skarpt affald i naturen rører kun den voksne ved.',
    lv: [
      { zo: 'Fortæl, hvad der sker på billedet. Spørg: Er det godt for naturen? Barnet sætter ring om en tommel og fortæller, hvad man ellers kunne gøre.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:ferme-robinet#1', ok: true, say: 'Barnet lukker for vandet.' }, { p: 's:eteint#5', ok: true, say: 'Alle går ud. Barnet slukker lyset.' }, { p: 's:deuxcotes#2', ok: true, say: 'Barnet tegner også på bagsiden af papiret.' }, { p: 'a:sorterar#4', ok: true, say: 'Børnene sorterer affald.' }, { p: 's:jette#3', ok: true, say: 'Barnet lægger affaldet i skraldespanden.' }, { p: 's:lumiereseule', ok: false, say: 'Der er ingen i rummet. Lampen er tændt.', key: 'sluk lyset' }, { p: 's:dechetparc#*', ok: false, say: 'Barnet lader en tom æske ligge på jorden.', key: 'tag den med til skraldespanden' }, { p: 's:feuilleajetee#*', ok: false, say: 'Der er kun tegnet en lille cirkel på papiret. Barnet smider det ud.', key: 'brug hele papiret' }, { p: 's:fenetrechauffe', ok: false, say: 'Radiatoren er varm, og vinduet står åbent hele dagen.', key: 'luk vinduet igen' }, { p: 'a:kranrinner#*', ok: false, say: 'Barnet går. Vandet løber.', key: 'luk for vandet' }] })], praat: 'Hvad kan vi gøre i klassen allerede i dag?' },
      { zo: 'Læs sætningen, og sæt navn på de to billeder. Barnet sætter ring om det, der er bedst for naturen, og fortæller hvorfor.',
        b: [kies({ n: 5, k: 2, h: 690, picMax: 116, free: true, bank: [{ say: 'Vi skal have vand med på tur. Hvad tager vi det med i?', r: 'dunk', x: ['karton1'] }, { say: 'Butikken ligger tæt på. Hvordan kommer vi derhen?', r: 'cykel', x: [['en bil', 'vehicles/car']] }, { say: 'Vi er ude at købe ind. Hvad bærer vi varerne i?', r: 'stofpose', x: ['nyPose'] }, { say: 'Hænderne er våde. Hvad tørrer du dem i?', r: 'haandklaede', x: ['papirhaand'] }, { say: 'Vi har lyst til at læse en ny bog. Hvor går vi hen?', r: ['biblioteket', 'm:bibliotek'], x: [['butikken', 'w:affar']] }, { say: 'Vi skal have rugbrød med. Hvad lægger vi det i?', r: 'madkasse', x: ['frysepose'] }, { say: 'Sodavandsflasken med pantmærke er tom. Hvor afleverer vi den?', r: ['pantautomaten', 'm:pantautomat'], x: [['skraldespanden', 'around the house/trash_can']] }, { say: 'Du leger ikke med bilen mere. Hvad gør du?', r: ['giver den til en anden', 'o:ico-donne'], x: [['smider den ud', 'x:kaster']] }, { say: 'Ingen er i rummet i aften. Hvordan skal lampen være?', r: ['slukket', 'o:ampoule#0'], x: [['tændt', 'o:ampoule#1']] }] })], praat: 'Det kan ikke altid lade sig gøre, for eksempel når der er langt. Hvad gør vi så?' },
      { zo: 'Vælg noget, som klassen vil gøre hver dag, for eksempel fem minutter med at samle affald i skolegården. De fem ringe er mandag, tirsdag, onsdag, torsdag og fredag. Barnet farver dagens ring i de rækker, hvor det lykkedes.',
        b: [vrij((env) => { const o = [['s:jette#1', 'a:sorterar#2', 's:ferme-robinet#3'], ['s:deuxcotes#4', 's:eteint#6', 'a:sorterar#5'], ['s:ferme-robinet#2', 's:jette#5', 's:deuxcotes#0'], ['a:sorterar#7', 's:eteint#1', 's:jette#4'], ['s:eteint#3', 's:deuxcotes#5', 's:ferme-robinet#6']][(nr(env) - 1) % 5]; return { html: `<div data-vk-open="1" style="display:flex;flex-direction:column;gap:12px;width:${V}px">${o.map((q) => `<div style="display:flex;align-items:center;gap:12px;height:116px;width:${V}px">${cell(pic(q, 144, 106), 'width:156px;height:116px;padding:3px', 'data-vk-look="1"')}${[0, 1, 2, 3, 4].map((i) => cell(pic('x:weekdag#' + i, 44, 44, K.again) + K.RING(T.ink), 'flex:1 1 0;height:116px;flex-direction:column;gap:8px;padding:4px')).join('')}</div>`).join('')}</div>`, words: o }; }), teken({ h: 306 })], key: 'Alle svar er rigtige. En dag må gerne springes over.', praat: 'Hvad lykkedes i denne uge? Hvad prøver vi i næste uge?' },
    ],
  });
module.exports = LIST;
