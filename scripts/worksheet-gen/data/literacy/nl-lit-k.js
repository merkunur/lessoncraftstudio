/**
 * nl-lit-k.js: words, sentences and rhymes of the Dutch groep 2 pages (batch nl-lit-k, Daily Teaching System, 2026-12-22).
 * Pictures and sounds come from the reviewed bank of groep 3 (nl-lit-1-prent.js; x: a child may say another word, so such a
 * word never stands in a task that asks for listening). Texts and stories: nl-lit-k-teksten.js.
 * A picture word is "woord", "woord=map/bestand", "wat je ziet=s:scene" or "wat je ziet=d:soort-naam".
 */
'use strict';
const I = require('./nl-lit-1-prent.js');
const MORE = {
  olifant: 'animals/elephant', giraf: 'animals/giraffe', leeuw: 'zoo animals/lion', schildpad: 'animals/turtle', pinguïn: 'winter/penguin', walvis: 'beach/whale', krokodil: 'reptiles and Amphibians/alligator', kameel: 'zoo animals/camel', tijger: 'animals/tiger',
  lieveheersbeestje: 'Things That Fly/ladybug', helikopter: 'vehicles/helicopter', vliegtuig: 'toys/airplane', auto: 'toys/car', vrachtwagen: 'toys/truck', tractor: 'vehicles/tractor', brandweerauto: 'vehicles/fire_truck', ziekenauto: 'sachunterricht/ziekenauto-nl',
  ananas: 'fruits/pineapple', regenboog: 'weather/rainbow', regen: 'weather/rainy', sneeuw: 'weather/snowflake', computer: 'classroom/computer', televisie: 'sachunterricht/platt-tv', tablet: 'classroom/tablet', telefoon: 'around the house/telephone', dinosaurus: 'dinosaurs/tyrannosaurus_rex',
  thermometer: 'hospital/thermometer', stofzuiger: 'sachunterricht/dammsugare', tandenborstel: 'around the house/toothbrush', tandpasta: 'around the house/toothpaste', wekker: 'around the house/alarm_clock', zonnebril: 'accessories/sunglasses', luchtballon: 'Things That Fly/hot_air_balloon', sinaasappel: 'At the Supermarket/orange',
  theepot: 'kitchen tools/teapot', handschoen: 'accessories/glove', want: 'accessories/mitten', handtas: 'accessories/handbag', regenworm: 'forest creatures/earthworm', zandkasteel: 'summer/sandcastle', kasteel: 'sachunterricht/burg', tuinslang: 'around the house/hose', appeltaart: 'desserts and sweets/apple_pie',
  ijsbeer: 'zoo animals/polar_bear', vuurtoren: 'beach/lighthouse', toren: 'd:stap-tour3', zeester: 'beach/starfish', zeepaard: 'ocean life/sea_horse', zee: 'beach/wave', ijs: 'summer/ice_cream', voetbal: 'd:ding-voetbal', knuffel: 'toys/teddy_bear', beertje: 'toys/teddy_bear', blokken: 'toys/blocks', puzzel: 'activities/puzzle',
  gieter: 'around the house/watering_can', zandbak: 'toys/sandbox', glijbaan: 'toys/slide', bril: 'accessories/sunglasses', pleister: 'sachunterricht/pflaster', baby: 'toys/baby', fototoestel: 'activities/photography', eikel: 'miscellaneous/acorn', kastanje: 'sachunterricht/kastanie', pompoen: 'vegetables/pumpkin', dennenappel: 'camping/pinecone',
  prullenbak: 'around the house/trash_can', koelkast: 'around the house/fridge', toilet: 'around the house/toilet', bad: 'around the house/bathtub', kwast: 'tools/paint_brush', lijmpot: 'classroom/glue', papier: 'classroom/paper', schoolbord: 'classroom/whiteboard', stift: 'classroom/marker', kaarten: 'toys/cards', dobbelsteen: 'toys/dice',
  kaartje: 'post office/letter', cadeau: 'christmas/present', slinger: 'christmas/garland', speelgoedtrein: 'toys/train', brandweerman: 'occupations/firefighter', postbode: 'post office/postman', kapper: 'occupations/barber', tandarts: 'occupations/doctor_2', conciërge: 'sachunterricht/vaktmastare', buschauffeur: 'occupations/bus_driver_2', politieagent: 'occupations/police_officer', dierenarts: 'occupations/veterinarian', clown: 'christmas/elf',
  blij: 'emotions/happy', verdrietig: 'emotions/sad', boos: 'emotions/angry', bang: 'emotions/scared', verrast: 'emotions/surprised', moe: 'emotions/tired',
  pindakaas: 'At the Supermarket/peanut_butter', boterham: 'd:stap-macka1', kaasboterham: 'd:stap-macka3', soeppan: 'around the house/pot', wasmachine: 'around the house/washing_machine', laptop: 'around the house/computer', plant: 'sachunterricht/pflanze-margerite', bibliotheek: 'sachunterricht/buecherei', hooiberg: 'thanksgivinng/haystack',
  sneeuwklokje: 'flowers/snowdrop', kuiken: 'farm animals/chick', lammetje: 'spring/lamb', badpak: 'beach/swimsuit', zwembroek: 'summer/shorts', emmertje: 'beach/bucket', schepje: 'beach/spade', slaapzak: 'camping/sleeping_bag', slaapmuts: 'accessories/beanie', slippers: 'beach/flip-flops', sandalen: 'summer/sandals', schaatsen: 'winter/skating',
  mug: 'd:ding-mug', merel: 'sachunterricht/amsel', feesthoed: 'accessories/party_hat', ui: 'vegetables/onion', bloemkool: 'vegetables/cauliflower', hooi: 'thanksgivinng/haystack', kar: 'd:ding-kar', kraaien: 'd:ding-kraaien', proeven: 'd:ding-proeven', pollepel: 'kitchen tools/ladle', koorts: 'd:ding-koorts', recept: 'd:ding-recept',
  kom: 'around the house/bowl', watten: 'd:ding-watten', zaadjes: 'sachunterricht/sonnenblumenkerne', pad: 'forest creatures/toad', das: 'clothing/tie', helm: 'sachunterricht/casque-velo', lichtknop: 'around the house/light_switch', wastafel: 'around the house/sink', tuin: 'spring/garden', meer: 'camping/lake', bergen: 'camping/mountain',
};
const P = (w) => { if (MORE[w]) return MORE[w]; const e = I[w]; if (!e) throw new Error('nl-lit-k bank: no picture for ' + w); return e.p.replace(/^art:/, 'sachunterricht/'); };
const wp = (s0) => { const s = s0.trim(), i = s.indexOf('='); return i < 0 ? [s, P(s)] : [s.slice(0, i), /^[sd]:|\//.test(s.slice(i + 1)) ? s.slice(i + 1) : P(s.slice(i + 1))]; };
const wps = (s) => (s ? s.split(',').map(wp) : []);
/** the letters and sounds of a word: [[letters, sound]] */
const klank = (w) => I[w].g.split(' ').map((x) => x.split(':'));
/** one item: what is said, the right picture, the wrong ones */
const it = (say, r, x, o = {}) => ({ say, r: wp(r), x: wps(x), ...o });

/* ================================================================ names: the three of a set begin with one letter AND one sound (Emma and Esra, not Elif; Julia and Joris, not Jayden) */
const NAMEN = [['Sem', 'Sam', 'Suze'], ['Bo', 'Bas', 'Bram'], ['Noor', 'Noah', 'Nina'], ['Lotte', 'Lars', 'Liam'], ['Mila', 'Milan', 'Mees'], ['Yara', 'Yasmina', 'Youssef'], ['Daan', 'Dina', 'David'], ['Tess', 'Tim', 'Tygo'], ['Emma', 'Esra', 'Ella'], ['Julia', 'Joris', 'Jip'], ['Fatima', 'Finn', 'Femke'], ['Omar', 'Olivia', 'Otis']];
/** the sound a name begins with: Yara and Julia begin alike, so they never stand in one row as different names */
const BEGINKLANK = (w) => { const c = w[0].toLowerCase(); return c === 'y' ? 'j' : c === 'c' ? 'k' : c === 'f' ? 'v' : c === 'z' ? 's' : c; };
const HUSSEL = ['Noah', 'Mila', 'Lars', 'Bram', 'Elif', 'Omar', 'Milan', 'Julia', 'Karim', 'Jonas', 'Tygo', 'David', 'Femi', 'Sofie'];

/* ================================================================ greeting and asking */
const GROET = [
  it('Een kind komt ’s morgens de klas in. Het zegt: ‘Goedemorgen, juf!’', 'in de klas komen=s:bonjour', '', {}), it('De school is uit. Het kind zegt: ‘Dag, tot morgen!’', 'naar huis gaan=s:aurevoir', ''), it('Een kind krijgt een cadeau. Het zegt: ‘Dank je wel!’', 'een cadeau krijgen=s:merci', ''),
  it('De toren van een ander kind valt om. Het kind zegt: ‘Sorry, dat was per ongeluk.’', 'de omgevallen toren=s:pardon', ''), it('Het is bedtijd. Papa zegt: ‘Welterusten!’', 'naar bed gaan=s:bonnenuit', ''), it('Iedereen zit aan tafel. Een kind zegt: ‘Eet smakelijk!’', 'gaan eten=s:bonappetit', ''),
  it('Er is iemand jarig. Alle kinderen roepen: ‘Gefeliciteerd!’', 'een verjaardag=s:anniversaire', ''), it('Een kind heeft lijm nodig. Het vraagt: ‘Mag ik de lijm, alsjeblieft?’', 'iets vragen=s:svp', ''), it('‘Hatsjie!’ doet een kind. De ander zegt: ‘Gezondheid!’', 'niezen=s:atchoum', ''), it('Twee kinderen kennen elkaar nog niet. Het ene kind zegt: ‘Hallo, ik heet Elif.’', 'elkaar leren kennen=s:jemappelle', ''),
];
{ const all = GROET.map((g) => g.r); GROET.forEach((g) => { g.x = all.filter((r) => r !== g.r); }); }
const ZEG = [
  ['Je ziet je juf ’s morgens bij de deur. Wat zeg je?', 'Goedemorgen, juf!', 'Welterusten, juf!', 'Eet smakelijk, juf!'], ['Er is een nieuw kind in de klas. Je wilt weten wie het is. Wat vraag je?', 'Hoe heet jij?', 'Hoe laat is het?', 'Waar is mijn jas?'], ['Twee kinderen spelen tikkertje. Jij wilt ook. Wat vraag je?', 'Mag ik meedoen?', 'Mag ik naar huis?', 'Wil je een appel?'],
  ['Op het plein staat een kind alleen. Je wilt samen spelen. Wat zeg je?', 'Doe je mee met mij?', 'Ga je al slapen?', 'Is dat jouw tas?'], ['Je stoot per ongeluk de toren van een ander kind om. Wat zeg je?', 'Sorry, ik help je met bouwen.', 'Dank je wel.', 'Gefeliciteerd!'], ['Opa geeft je een cadeautje. Wat zeg je?', 'Dank je wel, opa!', 'Sorry, opa!', 'Beterschap, opa!'],
  ['Papa haalt je op bij je vriendje. Je gaat weg. Wat zeg je?', 'Dag, tot de volgende keer!', 'Hallo, hoe heet jij?', 'Goedemorgen!'], ['Een kind in de klas is vandaag jarig. Wat zeg je?', 'Gefeliciteerd!', 'Beterschap!', 'Welterusten!'], ['Oma is ziek. Je belt haar op. Wat zeg je?', 'Beterschap, oma!', 'Gefeliciteerd, oma!', 'Eet smakelijk, oma!'],
  ['Je krijgt je drinkfles niet open. Wat vraag je?', 'Wil je mij even helpen?', 'Doe je mee met mij?', 'Hoe heet jij?'], ['Je komt terug op het plein en ziet je vriendin. Wat zeg je?', 'Hoi, daar ben ik weer!', 'Welterusten!', 'Eet smakelijk!'], ['Je wilt de rode stift. Een ander kind heeft hem. Wat vraag je?', 'Mag ik hem als jij klaar bent?', 'Hoe oud ben jij?', 'Mag ik naar buiten?'],
].map(([say, right, ...wrong]) => ({ say, right, wrong }));
const ANTWOORD = [
  ['Hoe heet jij?', 'Ik heet Noor.', 'Ik ben vijf jaar.', 'Ik woon in een flat.'], ['Hoe oud ben jij?', 'Ik ben vijf jaar.', 'Ik heet Sem.', 'Ik heb twee broers.'], ['Waar woon je?', 'In de straat bij de molen.', 'Met mijn broertje.', 'Morgen.'], ['Met wie speel je graag?', 'Met Elif.', 'In de zandbak.', 'Na het eten.'], ['Wie haalt jou vandaag op?', 'Mijn oma.', 'Om drie uur.', 'Op de fiets.'],
  ['Hoe kom je naar school?', 'Lopend, met mama.', 'Om half negen.', 'In groep 2.'], ['Wat eet je graag?', 'Pannenkoeken.', 'Aan tafel.', 'Met een vork.'], ['Wanneer ben je jarig?', 'In de zomer.', 'Met taart.', 'Bij ons thuis.'], ['Waarmee bouw je een toren?', 'Met blokken.', 'Heel hoog.', 'Met Bram.'], ['Waar is je jas?', 'Aan de kapstok.', 'Hij is blauw.', 'Omdat het koud is.'], ['Welke kleur vind je mooi?', 'Groen.', 'Een stift.', 'Op papier.'],
].map(([q, right, ...wrong]) => ({ say: `‘${q}’`, right, wrong }));
/* ================================================================ the rules of the circle */
const REGEL = { doigt: ['vinger opsteken', 'Ik steek mijn vinger op als ik iets wil zeggen.'], ecoute: ['luisteren', 'Ik luister naar wie er vertelt.'], attend: ['op je beurt wachten', 'Ik wacht op mijn beurt.'], regarde: ['kijken naar wie praat', 'Ik kijk naar wie er praat.'] };
const MIS = { coupe: 'door elkaar praten', crie: 'schreeuwen', dos: 'met je rug naar iemand toe staan', jouet: 'spelen terwijl een ander vertelt' };
const sc = (id) => [(REGEL[id] || [MIS[id]])[0], 's:' + id];
const INPLAATS = [['coupe', 'Twee kinderen praten door elkaar heen. Wat kan het ene kind beter doen?', 'attend', 'crie,dos'], ['dos', 'Het ene kind vertelt. Het andere kind staat met zijn rug naar haar toe. Wat kan hij beter doen?', 'regarde', 'crie,jouet'], ['jouet', 'Het ene kind vertelt. Het andere kind rijdt met zijn auto. Wat kan hij beter doen?', 'ecoute', 'coupe,dos'], ['crie', 'Een kind schreeuwt, want het wil iets zeggen. Wat kan het beter doen?', 'doigt', 'jouet,coupe']].map(([lead, say, r, x]) => ({ lead: 's:' + lead, say, r: sc(r), x: x.split(',').map(sc) }));
/* listening with the whole body */
const LIJF = [it('Waarmee hoor je de juf of de meester?', 'het oor=oor', 'de voet=voet,de knie=knie,de duim=duim'), it('Waarmee kijk je naar het kind dat vertelt?', 'het oog=oog', 'de hand=hand,de knie=knie,de teen=body parts/toe'), it('Wat houd je dicht als een ander praat?', 'de mond=mond', 'de hand=hand,het oor=oor,het oog=oog'), it('Wat steek je op als je iets wilt vragen?', 'de vinger=vinger', 'de voet=voet,de neus=neus,het oor=oor'), it('Waarmee klap je als het verhaal mooi was?', 'de hand=hand', 'de knie=knie,de neus=neus,het oog=oog'), it('Waarmee denk je na over het verhaal?', 'het hoofd=body parts/head', 'de voet=voet,de duim=duim,de arm=arm')];
const HELPT = ['Ik kijk naar de juf die voorleest.', 'Ik leg mijn auto even in de kast.', 'Ik zoek een plek waar ik de meester goed kan zien.', 'Ik ben stil als een ander kind vertelt.', 'Ik denk na over wat ik hoor.', 'Ik vraag het als ik iets niet heb verstaan.', 'Ik doe de deur dicht, want op de gang is het druk.', 'Ik houd een zacht balletje vast en let goed op.'];
const HELPTNIET = ['Ik klets met mijn buurman.', 'De radio staat hard aan.', 'Ik houd mijn handen op mijn oren.', 'Ik denk aan mijn feestje van morgen.', 'Ik kijk uit het raam naar de vuilniswagen.', 'Ik tik met mijn potlood op de tafel.', 'Ik roep het antwoord terwijl de juf nog praat.', 'Ik rijd met mijn auto terwijl opa vertelt.'];
const DOE = [['hand', 'Zwaai met je hand'], ['neus', 'Raak je neus aan'], ['knie', 'Buig je knie'], ['voet', 'Stamp met je voet'], ['oor', 'Wijs naar je oor'], ['oog', 'Doe één oog dicht'], ['mond', 'Doe je mond wijd open'], ['duim', 'Steek je duim op'], ['tong', 'Steek je tong uit'], ['vinger', 'Tik met je vinger op de tafel']].map(([w, d]) => ({ w, pic: P(w), d }));

/* ================================================================ languages at home */
const THUIS = 'zon,boek,huis,appel,vis,boom,kat,bal,melk,brood,maan,hond,bloem,water=d:ding-glas,schoen,vogel,ei,auto,stoel,hand'.split(',').map(wp);
const TALEN = ['Nederlands', 'Fries', 'Turks', 'Arabisch', 'Pools', 'Engels', 'Oekraïens', 'Papiaments'];

/* ================================================================ noises: what the adult plays or says; g = noises that sound alike */
const G = (w, say, kind, g) => { const [n, pic] = wp(w); return { w: n, pic, say, kind, g: g || n }; };
const GELUID = [
  G('koe', 'Boe! Boe!', 'dier'), G('kat', 'Miauw, miauw.', 'dier'), G('hond', 'Woef! Woef!', 'dier'), G('schaap', 'Bèèè, bèèè.', 'dier'), G('haan', 'Kukeleku!', 'dier'), G('eend', 'Kwek, kwek, kwek.', 'dier'), G('varken', 'Knor, knor.', 'dier'), G('bij', 'Zoem, zoem, zoem.', 'dier', 'zoem'), G('uil', 'Oehoe, oehoe.', 'dier'), G('paard', 'Hihihihi! (hinniken)', 'dier'), G('muis', 'Piep, piep. (heel zacht)', 'dier', 'piep'), G('slang', 'Sssss.', 'dier'), G('leeuw', 'Grrraauw!', 'dier'),
  G('fiets', 'Tring, tring! (de fietsbel)', 'ding', 'bel'), G('trein', 'Kedeng, kedeng, kedeng.', 'ding'), G('klok', 'Tik, tak, tik, tak.', 'ding', 'druppel'), G('regen', 'Tik, tik, tik. (tegen het raam)', 'ding', 'druppel'), G('hamer', 'Bonk! Bonk! Bonk!', 'ding', 'bonk'), G('stofzuiger', 'Woeoeoeoe. (lang en hard)', 'ding', 'zoem'), G('brandweerauto', 'Tatuu, tatuu!', 'ding'), G('trommel', 'Rom-bom-bom.', 'ding', 'bonk'), G('ballon', 'Pang! (hij knapt)', 'ding'), G('kraan', 'Drup … drup … drup.', 'ding', 'druppel'), G('zaag', 'Rrrtsj, rrrtsj. (heen en weer)', 'ding'), G('wekker', 'Tuut-tuut-tuut! Wakker worden!', 'ding'), G('trompet', 'Tetteretet!', 'ding'), G('bel', 'Tingeling, tingeling.', 'ding', 'bel'),
];

/* the sound between quotes, a hint for the adult behind it */
const hoor = (g) => { const m = /^(.*?)\s*(\([^)]*\))$/.exec(g.say); return m ? `‘${m[1]}’ ${m[2]}` : `‘${g.say}’`; };

/* ================================================================ the same or not; words that sound nearly the same */
const ZELFDE = 'vis,kat,boom,peer,muis,koek,zon,raam,bed,fiets,schaap,neus'.split(',');
const VER = [['vis', 'boom'], ['kat', 'trein'], ['muis', 'taart'], ['zon', 'fiets'], ['koek', 'raam'], ['bed', 'schoen'], ['peer', 'huis'], ['bal', 'neus']];
const DICHT = [['beer', 'peer'], ['tak', 'dak'], ['boom', 'boot'], ['muis', 'huis'], ['pan', 'pen'], ['rok', 'sok'], ['maan', 'haan'], ['bus', 'bos'], ['kip', 'kop'], ['bal', 'bel'], ['roos', 'doos'], ['vuur', 'muur'], ['kam', 'kan'], ['tas', 'jas']];
const DRIE = [['beer', 'peer', 'veer'], ['boom', 'boot', 'boek'], ['maan', 'haan', 'kraan'], ['kaas', 'vaas', 'haas'], ['tas', 'jas', 'das'], ['hand', 'mand', 'tand'], ['rok', 'sok', 'slot'], ['kam', 'kat', 'kast'], ['bal', 'bel', 'bed'], ['huis', 'muis', 'duim'], ['vos', 'bos', 'bus'], ['doos', 'roos', 'boom'], ['pan', 'pen', 'pet']].map((s) => s.map(wp));

/* ================================================================ rhyme: word and rhyme, both with a picture */
const RIJM = 'maan-haan,kraan-zwaan,kaas-vaas,roos-doos,hond-mond,boek-koek,tas-jas,muis-huis,beer-peer,sok-rok,hoed-voet,taart-kaart,slang-tang,vos-bos,hand-mand,bed-pet,schaap-aap,mes-fles,net-pet,bij-prei,broek-doek=clothing/tie,kip-schip,geit-tijd=klok'.split(',').filter((x) => !/doek|tijd/.test(x)).map((x) => x.split('-'));
const eind = (w) => { const g = klank(w), k = g.map((x) => x[1]), V = /^(a|e|i|o|u|aa|ee|oo|uu|ie|oe|eu|ui|ei|ou|eer|oor|eur|aai|ooi|eeuw|q)$/; let i = k.length - 1; while (i > 0 && !V.test(k[i])) i--; return k.slice(i).join('.'); };
const rijmX = (w) => ['kaas', 'vis', 'boom', 'ster', 'fiets', 'kikker', 'lamp', 'stoel', 'trein', 'bloem', 'zon', 'neus', 'brug', 'raam', 'spin', 'jurk', 'tent', 'wolk', 'bus', 'oog', 'knie', 'bal', 'worm', 'spook', 'kerk'].filter((x) => eind(x) !== eind(w));
const VERSJES = [
  { t: 'Klap maar mee', r: ['Klap maar in je handen, klap,', 'zet maar eens een grote stap.', 'Draai een rondje, spring omhoog,', 'maak je armen als een boog.'], k: ['KLAP maar IN je HANden, KLAP,', 'ZET maar EENS een GROte STAP.', 'DRAAI een RONDje, SPRING omHOOG,', 'MAAK je ARmen ALS een BOOG.'] },
  { t: 'Regen op het dak', r: ['Regen, regen op het dak,', 'tikt de hele dag, tik tak.', 'Zeven kikkers blijven staan,', 'kijken naar de gele maan.'], k: ['REgen, REgen OP het DAK,', 'TIKT de HEle DAG, tik TAK.', 'ZEven KIKkers BLIJven STAAN,', 'KIJken NAAR de GEle MAAN.'] },
  { t: 'Appel, peer en pruim', r: ['Appel, peer en pruim en noot,', 'ieder kind wordt later groot.', 'Een, twee, drie, wie wordt de draak?', 'Ren maar weg, hij bijt zo vaak!'], k: ['APpel, PEER en PRUIM en NOOT,', 'IEder KIND wordt LAter GROOT.', 'EEN, twee, DRIE, wie WORDT de DRAAK?', 'REN maar WEG, hij BIJT zo VAAK!'] },
  { t: 'Kleine trein', r: ['Kleine trein, rijd jij maar door,', 'over brug en over spoor.', 'Tingeling, de trein komt aan,', 'iedereen blijft even staan.'], k: ['KLEIne TREIN, rijd JIJ maar DOOR,', 'Over BRUG en Over SPOOR.', 'TINGeLING, de TREIN komt AAN,', 'IEderEEN blijft Even STAAN.'] },
  { t: 'Kleine slak', r: ['Kleine slak, jij loopt niet snel,', 'maar je komt er heus nog wel.', 'Met je huisje op je rug', 'kruip je langzaam naar de brug.'], k: ['KLEIne SLAK, jij LOOPT niet SNEL,', 'MAAR je KOMT er HEUS nog WEL.', 'MET je HUISje OP je RUG', 'KRUIP je LANGzaam NAAR de BRUG.'] },
  { t: 'Kikker op de steen', r: ['Boven op een grote steen', 'zit een kikker heel alleen.', 'Kwaak, roept hij, wie komt erbij?', 'Spring maar op de steen met mij!'], k: ['BOven OP een GROte STEEN', 'ZIT een KIKker HEEL alLEEN.', 'KWAAK, roept HIJ, wie KOMT erBIJ?', 'SPRING maar OP de STEEN met MIJ!'] },
];

/* ================================================================ sentences, word by word, each with one picture */
const Z = (z, p) => ({ m: z.replace(/\.$/, '').split(' '), z, pic: wp(p)[1], w: wp(p)[0] });
const ZINNEN = [
  Z('De poes slaapt.', 'kat'), Z('De vis zwemt.', 'vis'), Z('Mila lacht.', 'Mila=d:kind-mila'), Z('De zon schijnt.', 'zon'), Z('De kikker springt.', 'kikker'), Z('Sem eet soep.', 'soep'), Z('De bij zoemt.', 'bij'),
  Z('Oma bakt een taart.', 'taart'), Z('Sem eet een peer.', 'peer'), Z('Noor leest een boek.', 'boek'), Z('De hond is moe.', 'hond'), Z('Papa zoekt zijn sleutel.', 'sleutel'), Z('De trein rijdt snel.', 'trein'), Z('Ik heb een konijn.', 'konijn'),
  Z('De slak kruipt heel langzaam.', 'slak'), Z('Bram schopt tegen de bal.', 'voetbal'), Z('De vogel zit op zijn nest.', 'nest'), Z('Het schaap staat in de wei.', 'schaap'), Z('De maan schijnt door het raam.', 'maan'), Z('Elif drinkt een beker melk.', 'melk'), Z('De boot vaart op zee.', 'boot'), Z('Opa zaagt een dikke plank.', 'zaag'), Z('Joy tekent een groot huis.', 'huis'), Z('Mijn jas hangt aan de haak.', 'jas'),
  Z('De eend zwemt met haar kuikens.', 'eend'), Z('Mama leest elke avond een boek.', 'boek'), Z('De muis woont onder de trap.', 'muis'), Z('Wij gaan met de bus naar oma.', 'bus'), Z('Omar plukt een rode appel.', 'appel'), Z('De uil slaapt overdag in een boom.', 'uil'), Z('Het paard rent door het gras.', 'paard'), Z('Ik zet de bloemen in een vaas.', 'vaas'), Z('De spin maakt een web in de hoek.', 'spin'),
];

/* ================================================================ long and short words: number of klankgroepen */
const KORT = 'trein,koe,boom,huis,beer,bus,brug,paard,boot,berg,kerk,zwaan'.split(',').map(wp).map(([w, pic]) => ({ w, pic, n: 1, d: w }));
const MIDDEL = 'ta-fel,sleu-tel,ko-nijn,ba-naan,to-maat,ro-bot,ha-mer,le-pel,var-ken,wor-tel,spie-gel,vo-gel,ra-ket,ze-bra,be-zem,vlin-der,pot-lood'.split(',').map((d) => { const w = d.replace(/-/g, ''); return { w, pic: P(w), n: 2, d }; });
const LANG = ['lie-ve-heers-beest-je', 'pad-den-stoel', 'o-li-fant', 'aard-ap-pel', 're-gen-boog', 'a-na-nas', 'kro-ko-dil', 'he-li-kop-ter', 'pa-ra-plu', 'ther-mo-me-ter', 'pan-nen-koek', 'stof-zui-ger', 'di-no-sau-rus', 'si-naas-ap-pel', 'tan-den-bor-stel'].map((d) => { const w = d.replace(/-/g, ''); return { w, pic: P(w), n: d.split('-').length, d }; });

/* ================================================================ two words, one new word */
const SAMEN = [['regen', 'jas'], ['regen', 'worm'], ['sneeuw', 'pop'], ['hand', 'schoen'], ['hand', 'tas'], ['zand', 'kasteel'], ['tuin', 'slang'], ['appel', 'taart'], ['ijs', 'beer'], ['vuur', 'toren'], ['zee', 'ster'], ['zee', 'paard'], ['zee', 'hond'], ['voet', 'bal']].map(([a, b]) => ({ a: wp(a), b: wp(b), s: wp(a + b) }));

/* ================================================================ klankgroepen: what is left */
const REST = [['aardappel', 'aard', 'voor', 'appel'], ['paddenstoel', 'padden', 'voor', 'stoel'], ['pannenkoek', 'pannen', 'voor', 'koek'], ['vleermuis', 'vleer', 'voor', 'muis'], ['theepot', 'thee', 'voor', 'pot'], ['luchtballon', 'lucht', 'voor', 'ballon'], ['sneeuwpop', 'sneeuw', 'voor', 'pop'], ['brandweerauto', 'brandweer', 'voor', 'auto'], ['ballon', 'lon', 'achter', 'bal'], ['regenboog', 'boog', 'achter', 'regen'], ['voetbal', 'bal', 'achter', 'voet'], ['zeester', 'zee', 'voor', 'ster'], ['zeehond', 'zee', 'voor', 'hond'], ['handtas', 'tas', 'achter', 'hand'], ['vuurtoren', 'toren', 'achter', 'vuur'], ['regenjas', 'regen', 'voor', 'jas']];
const RESTX = 'vis,boom,kaas,fiets,zon,trein,neus,vork,kikker,tent,boek,lamp,schoen,peer,klok,brug,wolk,trui,kerk,slak,draak,bus'.split(',').map(wp);

/* ================================================================ sounds: short words with a clear picture */
const MKM = 'vis,maan,zon,raam,roos,muis,mes,kip,kaas,vos,sok,rok,bos,bal,pet,kam,boot,boom,voet,boek,haan,hek,mier,jas,huis,bus,geit,neus,kat,soep,wiel,zaag,doos,vuur,noot,vaas,bel,riem,net,duim,juf,kok'.split(',');
const LANGK = { m: 'mmm', s: 'sss', v: 'vvv', z: 'zzz', l: 'lll', n: 'nnn', r: 'rrr', f: 'fff', j: 'jjj', w: 'www', h: 'h', g: 'ggg' };
const AAN = /^(m|s|v|z|l|n|r|f)$/;
/** how the adult says one sound: held when it can be held */
const zeg = (s, l) => LANGK[s] || (l || s);
const mkm = (w) => ({ w, pic: P(w), g: klank(w).map((x) => x[0]), k: klank(w).map((x) => x[1]) });

/* the page of a picture dictionary: words by their first sound */
const BEGIN = { m: 'maan,muis,mes,mier,mug,mond,muts,melk,mand', s: 'sok,soep,ster,slak,spin,stoel,sleutel,step', v: 'vis,voet,vos,vuur,vork,vlinder,vogel,varken', k: 'kat,koe,kip,kaas,kam,kroon,klok,kikker', b: 'boom,boek,bal,bus,bel,bed,boot,brood', r: 'raam,roos,rok,ring,riem,raket,robot', p: 'pen,pet,peer,pop,paard,pauw,potlood', t: 'taart,tent,trein,trap,tafel,tomaat,tang', z: 'zon,zaag,zebra,zwaan,zand,zeehond,zaklamp', h: 'huis,haan,hond,hek,hert,hoed,hamer', n: 'neus,net,nest,noot', l: 'lamp,leeuw,ladder,lepel,laarzen', d: 'doos,duim,draak,deur,das,dokter' };
/* level 1: words with one consonant in front; level 3: the words with two consonants in front come first */
const BEGIN1 = { m: 'maan,muis,mes,mier,mug,mond,muts,melk,mand', k: 'kat,koe,kip,kaas,kam,kikker,konijn', v: 'vis,voet,vos,vuur,vork,vogel,varken', t: 'taart,tent,tafel,tomaat,tang,tijger,tas,tand', b: 'boom,boek,bal,bus,bel,bed,boot', r: 'raam,roos,rok,ring,riem,raket,robot', p: 'pen,pet,peer,pop,paard,pauw,potlood', h: 'huis,haan,hond,hek,hert,hoed,hamer', z: 'zon,zaag,zebra,zand,zeehond,zaklamp' };
const BEGIN3 = { ...BEGIN, b: 'boom,brood,bloem,brug,broek,blad', d: 'doos,draak,duim,deur,dokter,dobbelsteen', t: 'taart,trein,trap,trommel,trui,tractor,trompet', k: 'kat,kroon,klok,kraan,krab,kwast', p: 'pen,pruim,plank,pinguïn,paard,potlood', s: 'sok,ster,slak,spin,stoel,sleutel,slang', v: 'vis,vlinder,vlieger,vliegtuig' };
const BLADEN = { 1: [['m', 'k'], ['v', 't'], ['r', 'b'], ['h', 'p'], ['z', 'k'], ['m', 'b']], 2: [['m', 's', 'k'], ['v', 'b', 'r'], ['h', 't', 's'], ['k', 'm', 'p'], ['r', 'v', 'h']], 3: [['b', 'p', 'd', 't'], ['m', 'b', 's', 't'], ['k', 't', 'p', 'v'], ['v', 'b', 'd', 'r'], ['s', 'k', 'v', 'b']] };
module.exports = { I, MORE, P, wp, wps, klank, it, NAMEN, HUSSEL, GROET, ZEG, ANTWOORD, REGEL, MIS, sc, INPLAATS, LIJF, HELPT, HELPTNIET, DOE, THUIS, TALEN, BEGINKLANK, GELUID, hoor, ZELFDE, VER, DICHT, DRIE, RIJM, eind, rijmX, VERSJES, ZINNEN, KORT, MIDDEL, LANG, SAMEN, REST, RESTX, MKM, LANGK, AAN, zeg, mkm, BEGIN, BEGIN1, BEGIN3, BLADEN };
