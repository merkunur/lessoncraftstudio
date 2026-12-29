/**
 * _da-world-k-mad.js: the Danish pages of the børnehaveklasse for the unit "Mad fra mark, have og hav" (dak-nat-mad). The form of an
 * entry: _da-world-k-efteraar.js.
 */
'use strict';
const K = require('./_da-world-k-kit.js');
const { kies, tabel, klopt, orde, alle, lijn, eigen, teken, add } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ---------------------------------------------------------------- K-094 */
const M = { mark: { w: 'koen spiser græs på marken', p: 'x:koewei' }, malk: { w: 'koen bliver malket', p: 'm:melking' }, bil: { w: 'mælkebilen henter mælken', p: 'm:melkebil' }, mejeri: { w: 'mejeriet hælder mælken på kartoner', p: 'm:meieri' }, butik: { w: 'mælken er i butikken', p: 'a:affar' }, koel: { w: 'mælken står i køleskabet', p: 'm:kjolapent' }, glas: { w: 'barnet drikker et glas mælk', p: 'x:melktafel' } };
add({ is: ['is', 'At the Supermarket/ice_cream'], aegget: ['æg', 'At the Supermarket/egg~1'] });
p('K-094', 'maelk', 'Fra koen til køleskabet',
  ['Hvad sker først? Skriv 1, 2 og 3 under billederne. Tegn din egen drik i det tomme felt.', 'Skriv 1, 2, 3 og 4. Sæt så ring om den mad, der er lavet af mælk.', 'Skriv 1, 2, 3, 4 og 5. Tegn nederst noget andet, vi får fra en gård.'],
  'Barnet følger mælken fra koen på marken til glasset på bordet og finder ud af, hvilken mad der er lavet af mælk.', 'Jeg kan fortælle, hvordan mælken kommer fra koen til os.',
  {
    weten: 'En ko giver først mælk, når den har fået en kalv. På mejeriet bliver mælken varmet kort op, så den holder sig længere. Køer er sorte og hvide, røde eller brune, og mælken er hvid fra dem alle.',
    lv: [
      { zo: 'Fortæl sammen, hvad der sker på hvert billede. Barnet finder det, der sker først, og skriver 1, 2 og 3. I det tomme felt tegner barnet det, det selv kan lide at drikke. Alle drikke er rigtige.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[M.mark, M.malk, M.glas], [M.malk, M.bil, M.butik], [M.malk, M.mejeri, M.glas], [M.mark, M.malk, M.bil], [M.bil, M.butik, M.glas]] })], key: 'I det tomme felt tegner barnet en drik.', praat: 'Hvem har arbejdet, for at vi kan drikke mælk?' },
      { zo: 'Barnet skriver først tal under de fire billeder. Sæt så navn på maden nederst: Tre af de seks ting er lavet af mælk. Barnet sætter ring om dem.',
        b: [orde({ cols: 2, h: 440, nr: true, rijen: [[M.mark, M.malk, M.bil, M.glas], [M.malk, M.bil, M.mejeri, M.glas], [M.mark, M.malk, M.mejeri, M.butik], [M.malk, M.mejeri, M.butik, M.glas], [M.mark, M.bil, M.mejeri, M.glas]] }), alle({ need: 3, n: 6, cols: 3, h: 240, picMax: 100, say: 'Hvilke tre ting er lavet af mælk?', ja: ['ost', 'yoghurt', 'smor', 'is'], nee: ['aeble', 'gulerod', 'aegget', 'rugbrod', 'kartoffel', 'paere', 'banan', 'agurk'] })], praat: 'Hvilken mad med mælk i kender du?' },
      { zo: 'Spørg først: Hvordan kommer mælken fra koen til os? Lad barnet gætte, før I ser på billederne. Barnet skriver 1 til 5 og fortæller hele historien. Nederst tegner det noget andet, vi får fra en gård, for eksempel æg eller uld.',
        b: [orde({ cols: 3, h: 440, rijen: [[M.mark, M.malk, M.bil, M.mejeri, M.butik], [M.malk, M.bil, M.mejeri, M.butik, M.glas], [M.mark, M.malk, M.mejeri, M.butik, M.koel], [M.malk, M.bil, M.mejeri, M.butik, M.koel], [M.mark, M.bil, M.mejeri, M.butik, M.glas]] }), teken({ h: 236 })], praat: 'Hvad ville der ske, hvis mælkebilen ikke kom?' },
    ],
  });

/* ---------------------------------------------------------------- K-964 */
const JORD = ['gulerod', 'kartoffel', 'rodbede', 'radise', 'log', 'pastinak'], PLANTE = ['jordbaer', 'aert', 'agurk', 'graeskar', 'kaal', 'salat', 'tomat', 'brombaer'], TRAEET = ['aeble', 'paere', 'blomme', 'kirsebaer'];
/* the right side of level 3 is named without the plant: the name would give the answer */
add({ pastinak: ['en pastinak', 'vegetables/parsnip'], brombaer: ['et brombær', 'fruits/blackberry'], morkt: ['mørkt brød', 'g:rugbrodet~1'], rug: ['rug fra marken', 'su/roggen'], havre: ['havre fra marken', 'su/hafer'], hvede: ['hvede fra marken', 'su/weizen'], kmosen: ['mos', 'o:puree'], most: ['æblemost', 'g:most'], marmelade: ['marmelade', 'breakfast/jam'], suppen: ['suppe', 'a:artsoppa'], groden: ['grød', 'breakfast/oatmeal'], kSpand: ['en spand kartofler', 'su/peruna-ampari'] });
p('K-964', 'hoest', 'Vi høster: Hvor voksede maden?',
  ['Voksede det i jorden eller på et træ? Farv den rigtige ring.', 'I jorden, lavt over jorden eller på et træ? Farv den rigtige ring i hver række.', 'Hvad laver vi af det, vi har høstet? Tegn en streg fra prik til prik.'],
  'Barnet finder ud af, hvor grøntsager, frugt og korn vokser, og hvad vi kan lave af dem, når de er høstet.', 'Jeg ved, hvor maden voksede, og hvad vi laver af den.',
  {
    lv: [
      { zo: 'Vis en rigtig gulerod med top, og spørg: Hvor var jorden? Læs så navnet på maden. Barnet farver ringen under jorden eller under træet.',
        b: [tabel({ n: 5, h: 690, headH: 130, colPx: 88, kop: [['jord', 'i jorden', 'o:sousterre'], ['trae', 'på et træ', 'o:surarbre']], bak: [JORD, TRAEET] })], praat: 'Hvordan får man en gulerod op af jorden?' },
      { zo: 'Den midterste ring er til planter, hvor vi spiser det, der sidder lavt over jorden: på en busk, en ranke eller en lav plante. Barnet farver én ring i hver række.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['jord', 'i jorden', 'o:sousterre'], ['plante', 'lavt over jorden', 'o:surplante'], ['trae', 'på et træ', 'o:surarbre']], bak: [JORD, PLANTE, TRAEET] })], praat: 'Hvad kan man høste i en have, i en vindueskarm eller på en mark?' },
      { zo: 'Se først på det, der er høstet, til venstre. Sæt så navn på maden til højre. Barnet tegner en streg fra det høstede til maden, prik til prik.',
        b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, niet: (a, b) => [['rug', 'hvede'], ['aeble', 'jordbaer'], ['havre', 'hvede']].some((q) => q.includes(a.l) && q.includes(b.l)), paren: [{ l: 'rug', r: 'morkt', say: 'Det er rug. Hvad bager vi af mel fra rug?' }, { l: 'havre', r: 'groden', say: 'Det er havre. Hvad koger vi af gryn fra havre?' }, { l: 'hvede', r: 'bolle', say: 'Det er hvede. Hvad bager vi af mel fra hvede?' }, { l: 'kSpand', r: 'kmosen', say: 'Kartoflerne er gravet op. Hvad laver vi, når de er kogt og mast?' }, { l: 'aeble', r: 'most', say: 'Æblerne er plukket og presset. Hvad drikker vi nu?' }, { l: 'jordbaer', r: 'marmelade', say: 'Jordbærrene er plukket. Hvad koger vi af dem og hælder på glas?' }, { l: 'aert', r: 'suppen', say: 'Ærterne er tørret. Hvad koger vi af dem?' }] })],
        weten: 'Når kornet er kørt hjem fra marken, holder man nogle steder høstfest, og i mange kirker er der høstgudstjeneste.', praat: 'Hvordan kan man gemme mad, så den holder sig til vinter?' },
    ],
  });

/* ---------------------------------------------------------------- K-312 */
const F = { kutter: { w: 'kutteren er kommet i havn med fisk', p: 'g:kutter' }, is: { w: 'fisken ligger på is i en kasse', p: 'x:fiskis' }, handler: { w: 'fiskehandleren sælger fisken', p: 'g:fiskehandler' }, steger: { w: 'en voksen steger fisken', p: 'x:fiskpanne' }, middag: { w: 'fisk med kartofler til middag', p: 'x:fiskmiddag' }, fars: { w: 'en voksen rører fars af fisken', p: 'x:farse' }, deller: { w: 'en voksen steger fiskefrikadeller', p: 'x:kakepanne' }, spiser: { w: 'barnet spiser fiskefrikadeller', p: 'x:kakebord' } };
add({ ffrik: ['fiskefrikadeller', 'm:fiskekaker'], laks: ['et stykke laks', 'x:laksestykke'], fsuppe: ['fiskesuppe', 'x:fiskesuppe'], fpinde: ['fiskestænger', 'x:fiskepinner'], makrel: ['makrel i tomat på rugbrød', 'x:makrellskive'], ffilet: ['fiskefilet på rugbrød', 'g:mad#fisk'], torskmad: ['kogt torsk med kartofler', 'x:torskpotet'] });
p('K-312', 'fisk', 'Fra havnen til middagsbordet',
  ['Hvad sker først? Skriv 1, 2 og 3 under billederne. Tegn dig selv ved bordet i det tomme felt.', 'Skriv 1, 2, 3 og 4. Farv så ringen under den mad med fisk, du har smagt.', 'Hvordan bliver fisken til frikadeller? Skriv 1 til 5. Tegn din egen fiskemad nederst.'],
  'Barnet følger fisken fra kutteren i havnen til tallerkenen og fortæller, hvilken fisk det selv har smagt.', 'Jeg kan fortælle, hvordan fisken kommer fra havet til bordet.',
  {
    letop: 'Fisk og skaldyr kan give allergi. Se på allergilisten, før I smager. Den voksne bruger kniven og komfuret og ser efter ben i fisken.',
    weten: 'Danske fiskere fanger blandt andet torsk, sild og rødspætte. Nogle familier spiser ikke fisk, og det er lige så fint.',
    lv: [
      { zo: 'Se gerne på en hel fisk først, for eksempel hos fiskehandleren. Fortæl til hvert billede. Barnet finder det, der sker først, og skriver 1, 2 og 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[F.kutter, F.is, F.middag], [F.kutter, F.handler, F.steger], [F.handler, F.steger, F.middag], [F.kutter, F.steger, F.middag], [F.is, F.handler, F.middag]] })], key: 'I det tomme felt tegner barnet sig selv ved bordet.', praat: 'Hvem har arbejdet, for at der er fisk på bordet?' },
      { zo: 'Barnet skriver først tal under de fire billeder. Se så på retterne nederst: Barnet farver ringen under det, det har smagt. En række uden farvede ringe er også rigtig.',
        b: [orde({ cols: 2, h: 400, nr: true, rijen: [[F.kutter, F.is, F.handler, F.middag], [F.kutter, F.handler, F.steger, F.middag], [F.kutter, F.is, F.handler, F.steger], [F.is, F.handler, F.steger, F.middag], [F.kutter, F.is, F.steger, F.middag]] }), eigen({ n: 2, h: 290, picMax: 96, k: 3, rijen: [{ lead: 'x:knivgaffel', say: 'Hvad har du smagt?', o: ['ffrik', 'fsuppe', 'ffilet'] }, { lead: 'x:knivgaffel', say: 'Hvad har du smagt i denne række?', o: ['makrel', 'laks', 'fpinde', 'torskmad'] }] })], key: 'I rækkerne med retter er alle svar rigtige.', praat: 'Hvilken ret med fisk har du lyst til at smage?' },
      { zo: 'Nu er der fem billeder, og fisken bliver til fiskefrikadeller. Barnet skriver 1 til 5 og fortæller med egne ord: først, så, bagefter, til sidst. Nederst tegner det en ret med fisk, som det selv vil lave.',
        b: [orde({ cols: 3, h: 440, rijen: [[F.kutter, F.is, F.fars, F.deller, F.spiser], [F.kutter, F.handler, F.fars, F.deller, F.spiser], [F.kutter, F.is, F.handler, F.fars, F.deller], [F.is, F.handler, F.fars, F.deller, F.spiser], [F.kutter, F.is, F.handler, F.deller, F.spiser]] }), teken({ h: 236 })], praat: 'Hvad skal der ligge ved siden af fisken på din tallerken?' },
    ],
  });

/* ---------------------------------------------------------------- K-969 */
const TALORD = ['', '', 'to', 'tre', 'fire', 'fem', 'seks', 'syv'];
add(Object.fromEntries([2, 3, 4, 5, 6, 7].map((n) => ['tallerkener' + n, [`${TALORD[n]} tallerkener`, `x:borden#${n}`]])));
const BRUGER = [['ske', 'Du skal spise suppe. Hvad spiser du den med?', 'x:suppe', ['gaffel', 'saks', 'lineal', 'kagerulle']], ['kniv', 'Du skal smøre smør på brødet. Hvad smører du med?', 'x:smor', ['lineal', 'saks', 'piskeris', 'hammer']], ['glas', 'Du vil drikke vand. Hvad hælder du det i?', 'o:robinet', ['tallerken', 'gaffel', 'spand', 'kam']], ['saebe', 'Du skal vaske hænder før maden. Hvad skal du bruge sammen med vandet?', 'o:rg-mains', ['tandpasta', 'tallerken', 'lim', 'kam']], ['skaal', 'Du skal have yoghurt. Hvad hælder du den i?', 'breakfast/yoghurt', ['spand', 'saks', 'lineal', 'gaffel']], ['gaffel', 'Du skal spise spaghetti. Hvad spiser du den med?', 'su/spaghetti', ['piskeris', 'pensel', 'kam', 'kagerulle']], ['haandklaede', 'Hænderne er våde. Hvad tørrer du dem i?', 'x:vask#4', ['pude', 'hue', 'bogen']], ['oseske', 'Du skal tage suppe op af gryden. Hvad bruger du?', 'kitchen tools/pot', ['gaffel', 'skovl', 'kniv']], ['kost', 'Der er krummer på gulvet. Hvad fejer du med?', 'breakfast/toast', ['kam', 'tandborste', 'piskeris']]];
add({ oseske: ['en stor suppeske', 'kitchen tools/ladle'] });
const PAALAEG = { mAeg: ['rugbrød med æg', 'g:mad#aeg'], mLever: ['rugbrød med leverpostej og agurk', 'g:mad#leverpostej'], mKartoffel: ['rugbrød med kartoffel', 'g:mad#kartoffel'], mAvocado: ['rugbrød med avocado', 'g:mad#avocado'], mHummus: ['rugbrød med hummus', 'g:mad#hummus'], mFisk: ['rugbrød med fiskefilet', 'g:mad#fisk'], mOst: ['rugbrød med ost', 'g:mad#ost'] };
add(PAALAEG);
p('K-969', 'daekbord', 'Vi dækker bord og smører rugbrød',
  ['Hvad skal på bordet, når vi skal spise? Sæt ring om fem ting.', 'Lyt. Hvad skal du bruge? Sæt ring om én ting i hver række.', 'Tæl børnene, og sæt ring om de tallerkener, der skal bruges. Farv så ringen under det rugbrød, du vil have.'],
  'Barnet hjælper til ved et fælles måltid: Det dækker bord, vælger det rigtige redskab og tæller, så der er en tallerken til hver.', 'Jeg dækker bord, så der er plads og en tallerken til alle.',
  {
    letop: 'Vask hænder, før I rører ved maden. Se på allergilisten, og hold pålæg med allergener for sig. Nogle spiser ikke svinekød eller kød; sæt kartoffel, avocado og hummus frem ved siden af det andet, så alle har noget at vælge.',
    weten: 'Sådan dækker I et enkelt bord: tallerkenen i midten, gaflen til venstre, kniven til højre og glasset ovenover. Øv også ordene: »Må jeg bede om smørret?« og »Tak for mad«.',
    lv: [
      { zo: 'Dæk et rigtigt bord først, og sæt navn på tingene. På arket er der ni ting. Fem af dem skal på bordet, når vi spiser. Barnet sætter ring om dem og siger, hvad de skal bruges til.',
        b: [alle({ need: 5, n: 9, cols: 3, h: 690, picMax: 150, say: 'Hvilke fem ting skal på bordet?', ja: ['tallerken', 'gaffel', 'ske', 'krus', 'glas', 'skaal', 'kniv'], nee: ['hammer', 'saks', 'skovl', 'kost', 'tandborste', 'lommelygte', 'lim', 'kam', 'tang'] })], praat: 'Hvad vil du gerne hjælpe med, når vi skal spise?' },
      { zo: 'Læs de to sætninger til rækken. Barnet sætter ring om den ting, der skal bruges. Prøv gerne tingene i virkeligheden bagefter.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 150, free: true, bank: BRUGER.map(([r, say, lead, x]) => ({ say, lead, r, x })) })], praat: 'Hvilken mad kan man spise med fingrene?' },
      { zo: 'Barnet tæller børnene ved bordet og finder det samme antal tallerkener. I den sidste række vælger barnet det rugbrød, det har lyst til. Der er noget for alle, og man må gerne vælge mere end ét.',
        b: [kies({ n: 3, h: 450, picMax: 124, leadW: 190, free: true, namen: false, bank: [3, 4, 5, 6].map((n) => ({ say: 'Hvor mange tallerkener skal der på bordet?', lead: `s:assis-${n}`, r: 'tallerkener' + n, x: [n - 1, n + 1, n - 2, n + 2].filter((q) => q >= 2 && q <= 7).map((q) => 'tallerkener' + q) })) }), eigen({ h: 226, k: 3, picMax: 150, leadW: 120, rijen: [{ lead: 'g:rugbrodet', say: 'Hvilket rugbrød vil du have?', o: Object.keys(PAALAEG) }] })], key: 'I rækken med rugbrød er alle svar rigtige.', praat: 'Der kommer ét barn mere til bordet. Hvor mange tallerkener skal vi så bruge?' },
    ],
  });

/* ---------------------------------------------------------------- K-802 */
add({ nodder: ['nødder', 'su/notter'], peanut: ['peanutbutter', 'At the Supermarket/peanut_butter'], omelet: ['en omelet', 'o:omelette'], roraeg: ['røræg', 'm:eggerore'], ffrikA: ['fiskefrikadeller', 'm:fiskekaker~1'], fsuppeA: ['fiskesuppe', 'x:fiskesuppe~1'], spaghetti: ['spaghetti', 'su/spaghetti'], hvedebolle: ['en bolle', 'bakery/bun~1'] });
p('K-802', 'allergi', 'Allergi: Vi passer på hinanden',
  ['Hvad er der mælk i? Sæt ring om tre ting.', 'Lyt. Hvad må barnet ikke spise? Sæt ring om det.', 'Lyt. Passer børnene på hinanden? Sæt ring om tommel op eller tommel ned.'],
  'Barnet forstår, at helt almindelig mad kan gøre en ven syg, at man aldrig prøver sig frem, og at man henter en voksen med det samme.', 'Jeg passer på en ven med allergi og henter en voksen.',
  {
    letop: 'Tal om allergi uden at udpege et barn i klassen; spørg barnet og forældrene først. Følg barnets egen handleplan. Får et barn svært ved at trække vejret, eller hæver tungen eller halsen op, så brug barnets medicin, og ring 1-1-2.',
    weten: 'Hos små børn er mælk den mest almindelige fødevareallergi, og derefter kommer æg. Også jordnødder, nødder, fisk, skaldyr og hvede kan give allergi.',
    lv: [
      { zo: 'Fortæl: Nogle børn bliver syge af mælk. Så skal vi vide, hvad der er mælk i. Sæt navn på billederne, og lad barnet pege først. Barnet sætter ring om de tre ting med mælk i.',
        b: [alle({ need: 3, n: 6, cols: 2, h: 690, picMax: 200, say: 'Hvilke tre ting er der mælk i?', ja: ['maelk', 'ost', 'yoghurt', 'smor', 'is'], nee: ['aeble', 'gulerod', 'banan', 'kartoffel', 'jordbaer', 'blomme', 'agurk', 'appelsin', 'paere'] })], praat: 'Hvad kan vi servere til en fødselsdag, så alle kan være med?' },
      { zo: 'Læs, hvad barnet bliver syg af. Tre slags mad står i rækken. Én af dem må barnet ikke få, og den sætter barnet ring om. Sig bagefter, hvad vennen godt kan spise.',
        b: [kies({ n: 4, h: 664, picMax: 132, leadW: 130, bank: [
          { say: 'Oscar bliver syg af mælk. Hvad må han ikke spise?', lead: 'x:barn#0', r: 'ost', x: ['aeble', 'blomme', 'gulerod'] }, { say: 'Oscar bliver syg af mælk. Hvad må han ikke spise?', lead: 'x:barn#0', r: 'yoghurt', x: ['banan', 'kartoffel', 'appelsin'] },
          { say: 'Zara bliver syg af æg. Hvad må hun ikke spise?', lead: 'x:barn#3', r: 'omelet', x: ['agurk', 'paere', 'kartoffel'] }, { say: 'Zara bliver syg af æg. Hvad må hun ikke spise?', lead: 'x:barn#3', r: 'roraeg', x: ['druer', 'broccoli', 'banan'] },
          { say: 'Freja bliver syg af fisk. Hvad må hun ikke spise?', lead: 'x:barn#4', r: 'ffrikA', x: ['gulerod', 'aert', 'blomme'] }, { say: 'Freja bliver syg af fisk. Hvad må hun ikke spise?', lead: 'x:barn#4', r: 'fsuppeA', x: ['aeble', 'kartoffel', 'tomat'] },
          { say: 'Yusuf bliver syg af nødder og jordnødder. Hvad må han ikke spise?', lead: 'x:barn#5', r: 'nodder', x: ['jordbaer', 'appelsin', 'tomat'] }, { say: 'Yusuf bliver syg af nødder og jordnødder. Hvad må han ikke spise?', lead: 'x:barn#5', r: 'peanut', x: ['agurk', 'druer', 'tomat'] },
          { say: 'Noah bliver syg af hvede. Hvad må han ikke spise?', lead: 'x:barn#7', r: 'hvedebolle', x: ['banan', 'paere', 'gulerod'] }, { say: 'Noah bliver syg af hvede. Hvad må han ikke spise?', lead: 'x:barn#7', r: 'spaghetti', x: ['kartoffel', 'aeble', 'aert'] },
        ] })], praat: 'Hvordan kan man sige, at der er noget, man ikke tåler?' },
      { zo: 'Læs, hvad børnene gør. Tommel op, når de passer på hinanden, og tommel ned, når det er farligt eller får en ven til at føle sig udenfor. Lad barnet sige, hvad man gør i stedet.',
        b: [klopt({ n: 5, h: 690, bank: [
          { t: 'Zara tåler ikke æg. Der er en kage uden æg, som alle kan få.', ok: true }, { t: 'Vi vasker hænder, når vi har spist.', ok: true }, { t: 'Oscar tåler ikke mælk. Han siger det til den voksne, før vi laver mad.', ok: true }, { t: 'Det kløer i munden på en ven. Vi henter en voksen med det samme.', ok: true }, { t: 'Vi spørger en voksen, hvad der er i bollerne, før vi deler ud.', ok: true }, { t: 'Alma siger: »Vi bytter ikke mad.«', ok: true },
          { t: 'Malthe bytter mad med Yusuf, som ikke tåler nødder.', ok: false, key: 'vi bytter ikke mad' }, { t: 'Der er kun en lille smule nød i kagen. Den lille smule må Yusuf godt få.', ok: false, key: 'selv lidt kan gøre ham syg' }, { t: 'Vi bruger den samme ske til peanutbutter og til marmelade.', ok: false, key: 'så kommer der jordnød i marmeladen' }, { t: 'Freja siger, at hun ikke tåler fisk. Storm giver hende fisk for at se, om det passer.', ok: false, key: 'vi tror på det, og vi prøver ikke' }, { t: 'Sofie får ondt i maven efter maden, men hun siger det ikke til nogen.', ok: false, key: 'sig det til en voksen med det samme' }, { t: 'Børnene griner ad Noah, fordi han har sit eget brød med.', ok: false, key: 'alle må have deres egen mad' },
        ] })], praat: 'Hvad siger du til en ven, der ikke kan få det samme som de andre?' },
    ],
  });
module.exports = LIST;
