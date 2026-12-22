/**
 * sv-world-k.js: the word and text bank of the Swedish förskoleklass pages in NO, teknik, SO and idrott (batch sv-world-k,
 * Daily Teaching System, 2026-12-21). Written in Swedish for Swedish six-year-olds; every fact has its address in
 * stage-p/sv/world-k/SOURCES.md. Another language makes the same pages with a bank of its own (same keys, own words).
 */
'use strict';
const x = (w, pic, more = {}) => ({ w, pic, ...more });

const B = {};

/* ---------------------------------------------------------------- the words of the pages */
B.UI = {
  so: 'Så gör ni', las: 'Läs högt', facit: 'Facit', tank: 'Tänk på', prata: 'Prata om', inget: 'Inget facit',
  dag: 'Datum', idag: 'Vårt träd i dag', nasta: 'Vårt träd nästa gång', rita: 'Rita', ritaSist: ['Till sist ritar barnen i rutan', 'Till sist ritar barnen i rutorna'], och: 'och',
};

/* ---------------------------------------------------------------- naturen */
B.SEASON = {
  host: { w: 'HÖST', pic: 'su/kantarell', say: 'Hösten: svampen växer i skogen. Hur ser trädet ut då?' },
  vinter: { w: 'VINTER', pic: 'winter/snowman', say: 'Vintern: vi bygger en snögubbe. Hur ser trädet ut då?' },
  var: { w: 'VÅR', pic: 'su/blasippa', say: 'Våren: blåsippan blommar. Hur ser trädet ut då?' },
  sommar: { w: 'SOMMAR', pic: 'fruits/strawberry', say: 'Sommaren: jordgubben är mogen. Hur ser trädet ut då?' },
};
B.TREES = {
  bjork: { w: 'Björken', host: 'gula löv som faller', vinter: 'inga löv, snö på grenarna', var: 'små ljusa löv och hängen', sommar: 'många gröna löv' },
  ronn: { w: 'Rönnen', host: 'röda bär och röda löv', vinter: 'inga löv, snö på grenarna', var: 'små ljusa löv', sommar: 'gröna löv och små gröna bär' },
};
B.FOOD = {
  tallkvist: x('tallkvist', 'su/tallkvist'), bjorklov: x('björklöv', 'su/bjorklov'), blabarsris: x('blåbärsris', 'su/blabarsris'), kotte: x('grankotte', 'su/grankotte'), svamp: x('svamp', 'su/karljohan'),
  mus: x('mus', 'forest creatures/mouse'), gras: x('gräs', 'spring/grass'), blabar: x('blåbär', 'fruits/blueberry'), myra: x('myra', 'forest creatures/ant'), mask: x('daggmask', 'forest creatures/earthworm'),
  snigel: x('snigel', 'su/snigel'), mygga: x('mygga', 'insects and bugs/mosquito'), larv: x('larv', 'spring/caterpillar'), fro: x('solrosfrön', 'su/sonnenblumenkerne'), fisk: x('fisk', 'su/abborre'),
};
/** eats: true food in Sweden; not: food the animal does not eat (a doubtful one stands in neither list) */
B.EATERS = [
  x('Älgen', 'animals/moose', { eats: ['tallkvist', 'bjorklov', 'blabarsris'], not: ['fisk', 'mus', 'mask', 'mygga'], say: 'Älgen äter kvistar, löv och blåbärsris.' }),
  x('Ekorren', 'su/ekorre', { eats: ['kotte', 'svamp', 'fro'], not: ['fisk', 'gras', 'mask', 'mygga'], say: 'Ekorren äter frön ur kottar, nötter och svamp.' }),
  x('Räven', 'animals/fox', { eats: ['mus', 'mask'], not: ['gras', 'kotte', 'tallkvist', 'bjorklov'], say: 'Räven äter möss, sorkar och daggmaskar.' }),
  x('Björnen', 'zoo animals/bear', { eats: ['blabar', 'myra'], not: ['tallkvist', 'kotte', 'mygga'], say: 'Björnen äter mycket bär och också myror och kött.' }),
  x('Igelkotten', 'forest creatures/hedgehog', { eats: ['mask', 'snigel', 'larv'], not: ['tallkvist', 'gras', 'kotte', 'bjorklov'], say: 'Igelkotten äter maskar, sniglar, larver och andra småkryp.' }),
  x('Kon', 'farm animals/cow', { eats: ['gras'], not: ['mus', 'fisk', 'mask', 'kotte'], say: 'Kon äter gräs och hö.' }),
  x('Haren', 'su/hare', { eats: ['gras', 'bjorklov'], not: ['fisk', 'mus', 'mask', 'mygga'], say: 'Haren äter gräs, löv och på vintern kvistar.' }),
  x('Ugglan', 'birds 2/owl', { eats: ['mus'], not: ['gras', 'kotte', 'tallkvist', 'bjorklov', 'blabar'], say: 'Ugglan äter möss och sorkar.' }),
  x('Grodan', 'forest creatures/frog', { eats: ['mygga', 'larv'], not: ['gras', 'kotte', 'tallkvist', 'blabar'], say: 'Grodan äter myggor och andra småkryp.' }),
  x('Blåmesen', 'su/meise', { eats: ['larv', 'fro'], not: ['fisk', 'mus', 'tallkvist', 'gras'], say: 'Blåmesen äter larver på sommaren och frön på vintern.' }),
];
B.WINTER = {
  cols: [['sover', 'SOVER'], ['flyger', 'FLYGER BORT'], ['ute', 'ÄR UTE']],
  list: [
    x('igelkotten', 'forest creatures/hedgehog', { c: 0, say: 'Igelkotten ligger i en lövhög och sover hela vintern.' }), x('björnen', 'zoo animals/bear', { c: 0, say: 'Björnen ligger i ide.' }),
    x('grodan', 'forest creatures/frog', { c: 0, say: 'Grodan ligger i dvala där det inte fryser.' }), x('fladdermusen', 'animals/bat', { c: 0, say: 'Fladdermusen sover i en grotta eller ett gammalt hus.' }),
    x('svalan', 'birds 2/swallow', { c: 1, say: 'Svalan flyger ända till Afrika.' }), x('tranan', 'su/kranich', { c: 1, say: 'Tranan flyger till Spanien.' }), x('göken', 'su/kuckuck', { c: 1, say: 'Göken flyger till Afrika.' }),
    x('räven', 'animals/fox', { c: 2, say: 'Räven letar efter möss under snön.' }), x('haren', 'su/hare', { c: 2, say: 'Haren äter kvistar i snön.' }), x('älgen', 'animals/moose', { c: 2, say: 'Älgen äter kvistar av tall.' }),
    x('ekorren', 'su/ekorre', { c: 2, say: 'Ekorren hämtar mat som den har gömt.' }), x('blåmesen', 'su/meise', { c: 2, say: 'Blåmesen äter frön vid fågelbordet.' }),
  ],
};
B.HARVEST = {
  cols: [['jord', 'NERE I JORDEN', 'obj:jord'], ['trad', 'PÅ TRÄD', 'obj:fruktrad'], ['falt', 'SÄD PÅ ÅKERN', 'su/weizen'], ['skog', 'I SKOGEN', 'obj:skogen']],
  list: [
    x('moroten', 'At the Supermarket/carrot', { c: 0 }), x('potatisen', 'At the Supermarket/potato', { c: 0 }), x('rödbetan', 'vegetables/beetroot', { c: 0 }), x('palsternackan', 'vegetables/parsnip', { c: 0 }),
    x('äpplet', 'fruits/apple', { c: 1 }), x('päronet', 'fruits/pear', { c: 1 }), x('plommonet', 'fruits/plum', { c: 1 }), x('körsbären', 'fruits/cherry', { c: 1 }),
    x('brödet', 'bakery/bread', { c: 2, gj: 'gjort', note: 'Mjölet kommer från sädeskornen på åkern.' }), x('gröten', 'obj:grot', { c: 2, gj: 'gjord', note: 'Havregrynen kommer från havren på åkern.' }), x('bullen', 'bakery/cinnamon_roll', { c: 2, gj: 'gjord', note: 'Mjölet kommer från sädeskornen på åkern.' }),
    x('kantarellen', 'su/kantarell', { c: 3 }), x('karljohanssvampen', 'su/karljohan', { c: 3 }), x('blåbären', 'su/blabarsris', { c: 3 }),
  ],
};
/* småkryp: legs that can be counted in the picture */
B.LEGS = {
  cols: [['0', '0 ben'], ['6', '6 ben'], ['8', '8 ben'], ['fler', 'fler']],
  list: [
    x('daggmasken', 'forest creatures/earthworm', { c: 0 }), x('snigeln', 'su/snigel', { c: 0 }), x('snigeln med hus', 'forest creatures/snail', { c: 0 }),
    x('myran', 'su/myra-ovan', { c: 1 }), x('nyckelpigan', 'su/nyckelpiga-ovan', { c: 1 }), x('humlan', 'su/humla-ovan', { c: 1 }), x('fjärilen', 'su/fjaril-ovan', { c: 1 }),
    x('spindeln', 'su/spindel-ovan', { c: 2 }), x('gråsuggan', 'obj:gradsugga', { c: 3 }), x('enkelfotingen', 'insects and bugs/centipede', { c: 3 }),
  ],
};

/* ---------------------------------------------------------------- mat, hälsa */
B.TRAY = [['t1', 'Ta en bricka.'], ['t2', 'Ta tallrik, glas, kniv och gaffel.'], ['t3', 'Ta lagom med mat. Du får ta mer sedan.'], ['t4', 'Skrapa av tallriken och lämna disken.']];
B.SAFEFOOD = [x('äpplet', 'fruits/apple'), x('bananen', 'fruits/banana'), x('moroten', 'vegetables/carrot'), x('gurkan', 'vegetables/cucumber'), x('potatisen', 'At the Supermarket/potato'), x('majsen', 'vegetables/corn'), x('päronet', 'fruits/pear'), x('tomaten', 'vegetables/tomato')];
B.ALLERGYSAY = [
  { t: 'Jag frågar en vuxen innan jag delar min mat med en kompis.', ok: true }, { t: 'Ät lite bara, det gör inget.', ok: false }, { t: 'Jag tvättar händerna när jag har ätit jordnötssmör.', ok: true },
  { t: 'Vi hittar något som alla kan äta på kalaset.', ok: true }, { t: 'Någon retar kompisen för maten som hen inte tål.', ok: false }, { t: 'Min kompis mår konstigt efter maten. Jag hämtar en vuxen direkt.', ok: true }, { t: 'Barnet lägger sin smörgås på kompisens tallrik i smyg.', ok: false },
];
B.GERMS = [
  { sc: 'nysarm', ok: true, w: 'nysa i armvecket', say: 'Barnet nyser i armvecket.' }, { sc: 'nysduk', ok: true, w: 'nysa i pappersnäsduk', say: 'Barnet snyter sig i en pappersnäsduk och slänger den.' },
  { sc: 'tvatta', ok: true, w: 'tvätta händerna', say: 'Barnet tvättar händerna med tvål och vatten.' }, { sc: 'hemmasjuk', ok: true, w: 'stanna hemma med feber', say: 'Barnet har feber och stannar hemma.' },
  { sc: 'nysut', ok: false, w: 'nysa rakt ut', say: 'Barnet nyser rakt ut mot en kompis.' }, { sc: 'delaglas', ok: false, w: 'dricka ur samma glas', say: 'Två barn dricker ur samma glas. Det ena är förkylt.' },
];
/** ways to act: the question is always "Är det ett bra sätt?" */
B.VACCINE = [
  { t: 'Man tar vaccin för att skydda sig mot en sjukdom, till exempel mässling.', ok: true }, { t: 'Barnet säger till en vuxen att det är rädd för sprutan.', ok: true }, { t: 'Barnet slänger pappersnäsduken direkt.', ok: true }, { t: 'Barnet vilar och dricker vatten när det har feber.', ok: true },
  { t: 'Barnet slutar tvätta händerna, för det har fått vaccin.', ok: false }, { t: 'Barnet nyser i handen och tar sedan i dörrhandtaget.', ok: false }, { t: 'Barnet går till skolan fast det har feber.', ok: false }, { t: 'Barnet torkar näsan på kompisens tröja.', ok: false },
];
B.TEETH = [['smorjtandkram', 'Lite tandkräm på borsten'], ['borsta', 'Borsta alla tänder, i två minuter'], ['spotta', 'Spotta ut'], ['leende', 'Klart! Rena tänder']];
B.DRINKS = [x('vatten', 'obj:glasvatten'), x('läsk', 'At the Supermarket/soda'), x('saft', 'summer/lemonade')];
B.EVENING = [
  x('äter kvällsmat', 'su/suppe'), x('duschar eller badar', 'su/dusche'), x('tar på pyjamas', 'clothing/pajamas'), x('borstar tänderna', 'around the house/toothbrush'), x('lyssnar på en saga', 'sc:saga'), x('kramar mitt gosedjur', 'toys/teddy_bear'),
];
B.MOVES = [x('springa', 'activities/running'), x('hoppa', 'activities/jumping'), x('spela fotboll', 'activities/soccer'), x('simma', 'activities/swimming'), x('åka skridskor', 'activities/skating'), x('gymnastik', 'activities/gymnastics'), x('cykla', 'sc:cyklar'), x('dansa', 'activities/dancing')];
B.STILLS = [x('läsa', 'activities/reading'), x('spela schack', 'activities/chess'), x('lägga pussel', 'activities/puzzle'), x('spela tv-spel', 'toys/video_game'), x('titta på tv', 'su/platt-tv'), x('måla', 'activities/painting')];

/* ---------------------------------------------------------------- väder, kläder, rörelse */
/** the card says what is outside; a small sign stands before every word */
B.MOVEICON = { REGN: 'weather/rainy', BLÅST: 'obj:vind', SOL: 'obj:sol', SNÖ: 'weather/snowflake', LÖV: 'miscellaneous/leaf' };
B.MOVECARDS = [
  { sc: 'mPol', w: 'REGN', t: 'Hoppa över en pöl.' }, { sc: 'mDansregn', w: 'REGN', t: 'Dansa i regnet under ett paraply.' }, { sc: 'mVind', w: 'BLÅST', t: 'Spring med vinden i ryggen.' }, { sc: 'mMotvind', w: 'BLÅST', t: 'Gå mot vinden.' },
  { sc: 'mStock', w: 'SOL', t: 'Balansera på en stock.' }, { sc: 'mRep', w: 'SOL', t: 'Hoppa hopprep.' }, { sc: 'mSnoboll', w: 'SNÖ', t: 'Rulla en stor snöboll.' }, { sc: 'mAngel', w: 'SNÖ', t: 'Gör en snöängel.' }, { sc: 'mLov', w: 'LÖV', t: 'Hoppa i lövhögen.' }, { sc: 'mTunna', w: 'SOL', t: 'Kasta en boll till en kompis.' },
];

/* ---------------------------------------------------------------- ljus, rymd, magneter */
B.SHINES = [x('ficklampan', 'obj:ficklampa'), x('stearinljuset', 'christmas/candle'), x('lampan', 'obj:lampa'), x('lägerelden', 'camping/campfire'), x('solen', 'obj:sol'), x('stjärnorna', 'obj:stjarnor'), x('lyktan', 'camping/lantern')];
B.NOTSHINE = [x('boken', 'classroom/book'), x('nallen', 'toys/teddy_bear'), x('stenen', 'obj:stenar'), x('mössan', 'accessories/beanie'), x('stolen', 'furniture/chair'), x('äpplet', 'fruits/apple')];
B.ONLYBACK = [x('reflexen', 'su/refleks'), x('månen', 'obj:manen')];
B.SHADOWS = [
  [x('katten', 'animals/cat'), x('hunden', 'animals/dog'), x('räven', 'animals/fox')], [x('cykeln', 'vehicles/bicycle'), x('bilen', 'vehicles/car'), x('bussen', 'vehicles/bus')],
  [x('ekorren', 'su/ekorre'), x('haren', 'su/hare'), x('musen', 'forest creatures/mouse')], [x('nyckeln', 'around the house/key'), x('saxen', 'classroom/scissors'), x('skeden', 'kitchen tools/spoon')],
  [x('nallen', 'toys/teddy_bear'), x('dockan', 'toys/doll'), x('roboten', 'toys/robot')], [x('älgen', 'animals/moose'), x('hästen', 'animals/horse'), x('kon', 'farm animals/cow')], [x('svanen', 'animals/swan'), x('ankungen', 'animals/duck'), x('kråkan', 'su/krake')],
];
B.SKY = [
  { id: 'sol', w: 'solen', say: 'Den här lyser på dagen och ger oss ljus och värme.' }, { id: 'jorden', w: 'jorden', say: 'Här bor vi. Den är rund och har både land och hav.' },
  { id: 'manen', w: 'månen', say: 'Den här går runt jorden. Den lyser inte själv, vi ser solens ljus på den.' }, { id: 'stjarnor', w: 'stjärnorna', say: 'De här är solar som är mycket, mycket långt borta.' },
];
B.SKYSAY = [
  { t: 'Solen är en stjärna.', ok: true }, { t: 'Vi bor på månen.', ok: false }, { t: 'Månen går runt jorden.', ok: true }, { t: 'Jorden är platt som en pannkaka.', ok: false }, { t: 'Månen lyser själv som en lampa.', ok: false }, { t: 'Stjärnorna finns kvar på dagen, men vi ser dem inte.', ok: true },
];
B.TOOLS = {
  cols: [['lupp', 'LUPP', 'obj:lupp'], ['vag', 'VÅG', 'kitchen tools/kitchen_scale'], ['linjal', 'LINJAL', 'classroom/ruler'], ['matt', 'MÅTT', 'kitchen tools/measuring_cup']],
  list: [
    x('myran', 'forest creatures/ant', { c: 0, say: 'Hur ser myrans ben ut?' }), x('blomman', 'su/vitsippa', { c: 0, say: 'Vad finns det inuti den lilla blomman?' }), x('lövet', 'su/bjorklov', { c: 0, say: 'Hur ser de små trådarna i lövet ut?' }),
    x('stenen', 'obj:stenar', { c: 1, say: 'Hur tung är stenen?' }), x('potatisen', 'At the Supermarket/potato', { c: 1, say: 'Hur mycket väger potatisen?' }), x('äpplet', 'fruits/apple', { c: 1, say: 'Hur mycket väger äpplet?' }),
    x('pinnen', 'obj:pinne', { c: 2, say: 'Hur lång är pinnen?' }), x('pennan', 'classroom/pencil', { c: 2, say: 'Hur lång är pennan?' }), x('kotten', 'camping/pinecone', { c: 2, say: 'Hur lång är kotten?' }),
    x('mjölken', 'At the Supermarket/milk', { c: 3, say: 'Hur mycket mjölk ska vi ha i smeten?' }), x('riset', 'At the Supermarket/rice', { c: 3, say: 'Hur många deciliter ris ska vi koka?' }), x('vattnet', 'At the Supermarket/water', { c: 3, say: 'Hur mycket vatten får plats i flaskan?' }),
  ],
};
B.PUSH = [['k_kart', 'Barnet kör en kundvagn framför sig.'], ['k_lada', 'Barnet flyttar en låda.'], ['k_gunga', 'Barnet ger fart åt gungan.'], ['k_snoboll', 'Barnet rullar en stor snöboll.'], ['k_barnvagn', 'En vuxen går med barnvagnen.'], ['k_skottkarra', 'Barnet kör en skottkärra med löv.']];
B.PULL = [['d_pulka', 'Barnet går först och pulkan kommer efter.'], ['d_vagn', 'Barnet går först och vagnen kommer efter.'], ['d_rep', 'Barnen har dragkamp.'], ['d_lada', 'Barnet öppnar en byrålåda.'], ['d_dorr', 'Barnet öppnar dörren mot sig.'], ['d_kedja', 'Barnet stänger jackan med dragkedjan.']];
B.MAGNET = {
  yes: [x('gemet', 'su/bueroklammer'), x('spiken', 'tools/nail'), x('skruven', 'su/bult')],
  no: [x('suddgummit', 'classroom/eraser'), x('plastlinjalen', 'su/plastiklineal'), x('garnet', 'su/wollfaden'), x('klossarna', 'toys/blocks'), x('pappret', 'classroom/paper'), x('stenen', 'obj:stenar')],
  trap: [x('folien', 'su/aluminiumrulle')],
};
B.BOATS = [x('barkbåten', 'obj:barkbat'), x('plastlådan', 'obj:bytta'), x('foliebåten', 'obj:foliebat')];
B.POWER = {
  cols: [['el', 'UR VÄGGEN', 'obj:uttag'], ['batteri', 'BATTERI', 'obj:batteri'], ['ingen', 'INGEN EL', 'obj:ingenel']],
  list: [
    x('tvättmaskinen', 'around the house/washing_machine', { c: 0 }), x('kylskåpet', 'around the house/fridge', { c: 0 }), x('brödrosten', 'around the house/toaster', { c: 0 }), x('strykjärnet', 'around the house/iron', { c: 0 }), x('dammsugaren', 'su/dammsugare', { c: 0 }),
    x('ficklampan', 'obj:ficklampa', { c: 1 }), x('fjärrkontrollen', 'around the house/remote_control', { c: 1 }), x('leksaksroboten', 'toys/robot', { c: 1 }),
    x('sopborsten', 'around the house/broom', { c: 2 }), x('saxen', 'classroom/scissors', { c: 2 }), x('gungan', 'toys/swing', { c: 2 }), x('boken', 'classroom/book', { c: 2 }), x('cykeln', 'vehicles/bicycle', { c: 2 }),
  ],
};
B.REPAIR = {
  fix: { nal: x('nål och tråd', 'obj:nal'), tejp: x('tejp', 'classroom/tape'), pump: x('pump', 'obj:pump'), batteri: x('batterier', 'obj:batteri'), mejsel: x('skruvmejsel', 'tools/screwdriver') },
  list: [
    x('strumpan har ett hål', 'obj:strumphal', { f: 'nal' }), x('byxorna har ett hål', 'obj:byxhal', { f: 'nal', lag: 'laga dem' }), x('nallen har gått sönder i sömmen', 'obj:nallehal', { f: 'nal' }), x('knappen har lossnat', 'obj:knapp', { f: 'nal' }),
    x('sidan i boken har gått sönder', 'obj:bok', { f: 'tejp' }), x('bollen är platt', 'obj:platt', { f: 'pump' }), x('ficklampan lyser inte', 'obj:lampdod', { f: 'batteri', lag: 'få den att lysa' }), x('benet på stolen har lossnat', 'obj:stolben', { f: 'mejsel', lag: 'laga stolen' }),
  ],
};
B.SOW = [['kartong1', 'Lägg jord i mjölkkartongen.'], ['kartong2', 'Stoppa ner fröna i jorden.'], ['kartong3', 'Vattna lite.'], ['kartong4', 'Vänta. Nu växer det!']];

/* ---------------------------------------------------------------- trygg ute */
B.PLACES = [
  { sc: 'hage', ok: true, w: 'skolgården', say: 'Barnen hoppar hage på skolgården. En vuxen är med.' }, { sc: 'gras', ok: true, w: 'gräsmattan', say: 'Barnen spelar boll på gräsmattan, långt från vägen.' }, { sc: 'backe', ok: true, w: 'pulkabacken', say: 'Barnet åker pulka i en backe utan bilar. En vuxen är med.' }, { sc: 'skogvuxen', ok: true, w: 'skogen med en vuxen', say: 'Barnen är i skogen tillsammans med en vuxen.' },
  { sc: 'isen', ok: false, w: 'isen', say: 'Barnet går ensamt ut på isen.' }, { sc: 'brygga', ok: false, w: 'bryggan', say: 'Barnet är ensamt på bryggan.' }, { sc: 'bygge', ok: false, w: 'bygget', say: 'Barnet vill klättra på en byggarbetsplats.' }, { sc: 'vag', ok: false, w: 'vägen', say: 'Barnet hämtar bollen på vägen där bilen kommer.' },
];
B.PLACESAY = [
  { t: 'Barnet säger till en vuxen innan det går iväg.', ok: true }, { t: 'Barnet går ut på isen själv, för den ser tjock ut.', ok: false }, { t: 'Bollen rullade ut på vägen. Barnet ber en vuxen om hjälp.', ok: true }, { t: 'Barnet gömmer sig så att ingen kan hitta det när rasten är slut.', ok: false }, { t: 'Barnet leker där en vuxen kan se det.', ok: true }, { t: 'Man får gå hur långt man vill om man springer fort.', ok: false },
];
B.ANIMALCARE = [
  { w: 'hund', pic: 'animals/dog', say: 'Du möter en hund som du inte känner.', right: 'Jag frågar ägaren om jag får klappa.', wrong: ['Jag springer fram och kramar den direkt.', 'Jag klappar den på huvudet på en gång.'] },
  { w: 'rådjur', pic: 'su/radjur', say: 'Du ser ett rådjur i skogen.', right: 'Jag står stilla och är tyst.', wrong: ['Jag springer efter det så fort jag kan.', 'Jag ropar högt på det.'] },
  { w: 'fågel', pic: 'birds 2/robin', say: 'Rödhaken har ett bo i busken.', right: 'Jag går en bit bort och låter den vara.', wrong: ['Jag tar med mig ett ägg hem och värmer det.', 'Jag lyfter ner boet.'] },
  { w: 'katt', pic: 'su/katze-faucht', say: 'Katten fräser och lägger öronen bakåt.', right: 'Jag låter katten vara i fred.', wrong: ['Jag lyfter upp den och kramar den.', 'Jag jagar bort den.'] },
  { w: 'igelkott', pic: 'forest creatures/hedgehog', say: 'En igelkott går över gräsmattan.', right: 'Jag står stilla och tittar.', wrong: ['Jag petar på den med en pinne.', 'Jag bär in den i värmen.'] },
  { w: 'nyckelpiga', pic: 'su/nyckelpiga-ovan', say: 'Du har en nyckelpiga på handen.', right: 'Jag tittar och låter den flyga.', wrong: ['Jag stänger in den i en burk med lock.', 'Jag klämmer på den.'] },
  { w: 'groda', pic: 'forest creatures/frog', say: 'Du hittar en groda vid dammen.', right: 'Jag tittar och låter den hoppa vidare.', wrong: ['Jag tar hem den i en hink och behåller den.', 'Jag kastar den i vattnet.'] },
  { w: 'kanin', pic: 'pets/rabbit', say: 'Kompisens kanin äter.', right: 'Jag väntar tills den har ätit klart.', wrong: ['Jag tar maten från den.', 'Jag lyfter upp den så att jag får klappa den.'] },
];
B.EARTH = [
  { sc: 'sorterar', ok: true, w: 'sortera skräpet', say: 'Barnen sorterar skräpet.' }, { p: 'su/pantautomat', ok: true, w: 'panta flaskor', say: 'Vi pantar flaskorna.' }, { sc: 'cyklar', ok: true, w: 'cykla', say: 'Barnet cyklar till träningen.' }, { p: 'su/wasserhahn-zudrehen', ok: true, w: 'stänga av kranen', say: 'Vi stänger av kranen när vi tvålar in händerna.' }, { p: 'obj:strumpa', ok: true, w: 'laga kläder', say: 'Vi lagar strumpan i stället för att slänga den.' },
  { p: 'su/muell-am-bach', ok: false, w: 'kasta skräp i vattnet', say: 'Någon kastar skräp i bäcken.' }, { sc: 'kranrinner', ok: false, w: 'låta vattnet rinna', say: 'Barnet går ut. Vattnet rinner fast ingen använder det.' }, { p: 'su/oel-in-den-abfluss', ok: false, w: 'hälla olja i vasken', say: 'Någon häller matolja i vasken.' }, { p: 'su/strasse-mit-abgasen', ok: false, w: 'köra bil när man kan gå', say: 'Alla kör bil fast det är nära.' },
];
B.STREET = [['st1', 'Stanna vid kanten.'], ['st2', 'Titta åt båda hållen.'], ['st3', 'Vänta. Lyssna. Bilen har stannat.'], ['st4', 'Gå rakt över.']];
B.CROSS = [
  { p: 'sc:overg', ok: true, w: 'övergångsstället', say: 'Barnet går över vid övergångsstället med en vuxen.' }, { p: 'sc:gront', ok: true, w: 'grön gubbe', say: 'Barnet går över när gubben är grön.' }, { p: 'sc:rott', ok: false, w: 'röd gubbe', say: 'Barnet går över när gubben är röd.' }, { p: 'su/zwischen-parkenden-autos', ok: false, w: 'mellan bilar', say: 'Barnet går ut mellan två parkerade bilar.' }, { p: 'su/kurve', ok: false, w: 'i kurvan', say: 'Barnet går över i en kurva där man inte ser bilarna.' },
];
B.GEAR = {
  things: { hjalm: x('hjälm', 'obj:hjalm'), kudde: x('bälteskudde och bälte', 'obj:kudde'), vast: x('flytväst', 'obj:flytvast'), reflex: x('reflexväst', 'obj:reflexvast') },
  not: [x('nallen', 'toys/teddy_bear'), x('solglasögon', 'accessories/sunglasses'), x('festhatt', 'accessories/party_hat'), x('tofflor', 'clothing/slippers')],
  list: [
    x('cykla', 'vehicles/bicycle', { g: 'hjalm', say: 'Vi ska cykla. Vad ska vi ha på huvudet?' }), x('åka bil', 'vehicles/car', { g: 'kudde', say: 'Vi ska åka bil. Vad behöver barnet sitta på och ha på sig?' }), x('åka båt', 'vehicles/sailboat', { g: 'vast', say: 'Vi ska åka båt. Vad har vi på oss på sjön?' }),
    x('gå i mörkret', 'obj:manen', { g: 'reflex', say: 'Vi ska gå hem när det är mörkt. Vad gör att bilarna ser oss?' }), x('åka pulka', 'winter/sled', { g: 'hjalm', say: 'Vi ska åka pulka i backen. Vad ska vi ha på huvudet?' }), x('åka skridskor', 'activities/skating', { g: 'hjalm', say: 'Vi ska åka skridskor. Vad ska vi ha på huvudet?' }),
  ],
};
B.URGENT = [
  { p: 'su/kerze-am-vorhang', ok: true, w: 'det brinner', say: 'Det brinner i gardinen.' }, { p: 'sc:medvetslos', ok: true, w: 'någon vaknar inte', say: 'En vuxen ligger på golvet och svarar inte.' }, { p: 'sc:isvak', ok: true, w: 'någon har gått genom isen', say: 'Någon har gått genom isen.' }, { p: 'sc:krock', ok: true, w: 'bilarna har krockat', say: 'Två bilar har krockat och någon är skadad.' },
  { p: 'su/kind-hingefallen', ok: false, w: 'ett skrapat knä', say: 'Kompisen har ramlat och har ett litet skrapsår.' }, { p: 'sc:tappat', ok: false, w: 'nallen ramlade', say: 'Nallen ramlade i gräset.' }, { p: 'su/los-tand', ok: false, w: 'en lös tand', say: 'Tanden är lös.' }, { p: 'sc:bruten', ok: false, w: 'kritan gick av', say: 'Kritan gick av.' },
];
B.CALL = [
  { q: 'Rösten frågar: ”SOS 112, vad har inträffat?”', right: 'Pappa ramlade och svarar inte.', wrong: ['Jag tycker om glass.', 'Hej då!'] },
  { q: 'Rösten frågar: ”Var är du?”', right: 'Hemma, Björkgatan 4.', wrong: ['Jag vet vad du heter.', 'Bra, tack.'] },
  { q: 'Rösten frågar: ”Vad heter du?”', right: 'Jag heter Alva.', wrong: ['Jag fyller år snart.', 'Han har en röd tröja.'] },
  { q: 'Rösten säger: ”Lägg inte på.”', right: 'Jag stannar i telefonen och svarar.', wrong: ['Jag lägger på och går ut.', 'Jag ringer min kompis.'] },
];

/* ---------------------------------------------------------------- jag, du och vi */
B.FRIEND = [['ser', 'Noa ser att de andra leker med bollen.'], ['hej', 'Noa går fram och säger hej.'], ['fraga', 'Noa frågar: ”Får jag vara med?”'], ['leker', 'Nu leker alla tillsammans.']];
B.FRIENDSAY = [
  { q: 'Du vill vara med och leka. Vad säger du?', right: 'Får jag vara med?', wrong: ['Er lek är jättetråkig!', 'Ge mig bollen!'] }, { q: 'Det kommer en ny i klassen. Vad säger du?', right: 'Hej! Vad heter du?', wrong: ['Du får inte sitta här.', 'Vad gör du här?'] },
  { q: 'Någon står ensam på rasten. Vad säger du?', right: 'Vill du leka med oss?', wrong: ['Titta, hon har ingen att leka med!', 'Gå härifrån!'] }, { q: 'Kompisen säger: ”Nej, inte nu.” Vad säger du?', right: 'Okej. Vi kan leka en annan gång.', wrong: ['Då får du aldrig mer leka med mig!', 'Du måste!'] },
  { q: 'Ni vill leka olika lekar. Vad säger du?', right: 'Först din lek och sedan min.', wrong: ['Vi ska leka min lek hela tiden!', 'Då får du gå.'] },
];
B.CALM = [x('andas lugnt', 'sc:andas'), x('räkna till fem', 'sc:rakna'), x('sitta i läshörnan', 'sc:lashorna'), x('få en kram', 'sc:kram'), x('dricka vatten', 'sc:vatten'), x('gå ut en stund', 'sc:gaut')];
B.FEEL = {
  faces: { arg: x('arg', 'emotions/angry'), ledsen: x('ledsen', 'emotions/sad'), radd: x('rädd', 'emotions/scared'), glad: x('glad', 'emotions/happy'), trott: x('trött', 'obj:trott') },
  list: [
    { f: 'arg', not: ['glad', 'trott'], say: 'Någon rev Sams koja med flit. Sam vill skrika. Hur känner sig Sam?' }, { f: 'ledsen', not: ['glad', 'trott'], say: 'Mirjams katt är borta. Mirjam gråter. Hur känner sig Mirjam?' }, { f: 'radd', not: ['glad', 'trott'], say: 'Det åskar högt och Elis gömmer sig. Hur känner sig Elis?' },
    { f: 'glad', not: ['ledsen', 'arg', 'radd'], say: 'Lina fick ett brev från mormor och skrattar. Hur känner sig Lina?' }, { f: 'trott', not: ['arg', 'radd', 'glad'], say: 'Ali vaknade mitt i natten och gäspar nu. Hur känner sig Ali?' },
  ],
};
B.CALMSAY = [
  { t: 'Barnet går undan och andas lugnt.', ok: true }, { t: 'Barnet säger: ’Kan du hjälpa mig?’', ok: true }, { t: 'Man gråter en stund när man är ledsen.', ok: true }, { t: 'Barnet räknar till fem när det är argt.', ok: true },
  { t: 'Barnet kastar saker när det är argt.', ok: false }, { t: 'Barnet slår den som tog bollen.', ok: false }, { t: 'Barnet river kompisens teckning när det är argt.', ok: false },
];
B.KIND = [
  { sc: 'hjalpupp', ok: true, w: 'hjälper upp', say: 'Kompisen har ramlat. Barnet räcker fram handen.' }, { sc: 'delar', ok: true, w: 'delar kritorna', say: 'Kritorna ligger i mitten så att båda når.' }, { sc: 'bygger', ok: true, w: 'bygger ihop', say: 'De bygger ett torn tillsammans.' }, { sc: 'trostar', ok: true, w: 'tröstar', say: 'Kompisen är ledsen. Barnet frågar: ”Hur är det?”' },
  { sc: 'knuffar', ok: false, w: 'knuffar', say: 'Barnet knuffar kompisen.' }, { sc: 'tarallt', ok: false, w: 'tar allt', say: 'Barnet tar alla kritorna själv.' }, { sc: 'river', ok: false, w: 'river tornet', say: 'Barnet river kompisens torn.' }, { sc: 'skrattar', ok: false, w: 'skrattar åt någon', say: 'Två barn skrattar åt den som är ledsen.' },
];
B.KINDSAY = [
  { q: 'Du råkade välta kompisens mjölk. Vad säger du?', right: 'Förlåt! Jag hjälper dig att torka.', wrong: ['Det var ditt fel.', 'Ha ha!'] }, { q: 'Kompisen sitter tyst och är ledsen. Vad säger du?', right: 'Hur är det?', wrong: ['Sluta gråta!', 'Du ser konstig ut.'] },
  { q: 'Kompisen får inte upp dragkedjan. Vad säger du?', right: 'Vill du ha hjälp?', wrong: ['Du kan ingenting.', 'Skynda dig!'] }, { q: 'Kompisen visar sin teckning. Vad säger du?', right: 'Berätta om din teckning!', wrong: ['Min är finare.', 'Vad är det för klotter?'] },
  { q: 'Någon har hjälpt dig. Vad säger du?', right: 'Tack för hjälpen!', wrong: ['Äntligen.', 'Det tog lång tid.'] },
];
B.SWING = [['b1', 'Båda vill ha gungan. De bråkar.'], ['b2', 'Stopp! De stannar och tar ett steg bakåt.'], ['b3', 'En berättar och den andra lyssnar. Sedan byter de.'], ['b4', 'De tänker ut flera idéer.'], ['b5', 'De väljer en idé som båda säger ja till.'], ['b6', 'De prövar: en gungar och en ger fart. Sedan byter de.']];
B.SWINGSAY = [
  { t: 'Vi räknar till tjugo och byter.', ok: true }, { t: 'Den som är starkast får gungan.', ok: false }, { t: 'Vi turas om. En ger fart och en gungar.', ok: true }, { t: 'Den som skriker högst får bestämma.', ok: false }, { t: 'Vi leker något annat tillsammans.', ok: true }, { t: 'Jag tar gungan när du tittar bort.', ok: false },
];
B.HELLO = [x('vinka', 'sc:vinkja'), x('high five', 'sc:high'), x('knytnäve mot knytnäve', 'sc:knyt'), x('en kram', 'sc:kramas'), x('handen på hjärtat', 'sc:buga')];
B.BODY = [
  { sc: 'villja', ok: true, w: 'vill kramas', say: 'Den ena frågar: ”Vill du ha en kram?” Den andra sträcker fram armarna.' }, { sc: 'vinkja', ok: true, w: 'vill vinka', say: 'Den ena vinkar. Den andra vinkar tillbaka.' }, { sc: 'high', ok: true, w: 'vill göra high five', say: 'Den ena sträcker upp handen. Den andra gör likadant och ler.' },
  { sc: 'villnej', ok: false, w: 'vill inte kramas', say: 'Den ena vill kramas. Den andra håller upp handen.' }, { sc: 'kittlanej', ok: false, w: 'vill inte bli kittlad', say: 'Den ena kittlas. Den andra drar sig undan.' }, { sc: 'brottas', ok: false, w: 'vill inte brottas', say: 'Den ena vill brottas. Den andra säger: ”Stopp!”' },
];
/** the question is "Är det rätt?" */
B.BODYSAY = [
  { t: 'Man får säga nej till en kram.', ok: true }, { t: 'När någon säger stopp slutar man direkt.', ok: true }, { t: 'Vuxna får krama ett barn som inte vill.', ok: false }, { t: 'Man får ändra sig fast man sa ja först.', ok: true }, { t: 'Man måste hålla det hemligt om någon rör en så att det känns fel.', ok: false }, { t: 'Man får berätta för en vuxen om något känns fel.', ok: true }, { t: 'Man får fortsätta kittlas fast kompisen säger sluta.', ok: false },
];
B.FAMILIES = [
  { id: 'tvamammor', name: 'Alva', say: 'Jag heter Alva. Jag har två mammor och en storasyster.' }, { id: 'tvapappor', name: 'Leo', say: 'Jag heter Leo. Jag är liten och har två pappor.' }, { id: 'pappa', name: 'Hugo', say: 'Jag heter Hugo. Jag bor med pappa och min syster.' }, { id: 'mamma', name: 'Zelda', say: 'Jag heter Zelda. Hemma hos oss är det mamma och jag.' },
  { id: 'mormor', name: 'Ines', say: 'Jag heter Ines. Jag bor med mamma, mormor och lillebror.' }, { id: 'tvahem', name: 'Maja', say: 'Jag heter Maja. Jag har två hem, ett hos mamma och ett hos pappa.' }, { id: 'syskon', name: 'Samuel', say: 'Jag heter Samuel. Vi är mamma, morfar och fyra barn.' }, { id: 'mammapappa', name: 'Yasmin', say: 'Jag heter Yasmin. Jag bor med mamma, pappa och lillebror.' },
  { id: 'familjehem', name: 'Nils', say: 'Jag heter Nils. Vi är tre barn och två vuxna. Jag bor i ett familjehem, för mina föräldrar behöver hjälp.' },
];
B.TRADITIONS = [
  { w: 'FREDAG', p: 'At the Supermarket/popcorn', say: 'På fredagar har vi fredagsmys. Vi äter popcorn.' }, { w: 'TORSDAG', p: 'obj:artsoppa', say: 'På torsdagar äter vi ärtsoppa och sedan pannkakor.' }, { w: 'SÖNDAG', p: 'su/wald', say: 'På söndagar går vi i skogen, vilket väder det än är.' }, { w: 'LÖRDAG', p: 'obj:godis', say: 'På lördagar får jag lördagsgodis.' },
  { w: 'FÖDELSEDAG', p: 'su/geburtstagstorte', say: 'När någon fyller år sjunger vi och kommer med tårta på sängen.' }, { w: 'VARJE VECKA', p: 'sc:fjarr', say: 'Varje vecka ringer vi videosamtal till farmor i ett annat land.' }, { w: 'KVÄLL', p: 'sc:saga', say: 'Varje kväll sitter vi i soffan och läser en saga.' },
];

/* ---------------------------------------------------------------- hemorten */
B.BAKERY = [x('bullen', 'bakery/cinnamon_roll', { kr: [3, 4] }), x('kringlan', 'bakery/pretzel', { kr: [2, 3] }), x('limpan', 'bakery/bread', { kr: [6, 8] }), x('kakan', 'bakery/cookie', { kr: [1, 2] }), x('muffinen', 'bakery/muffin', { kr: [4, 5] }), x('giffeln', 'bakery/croissant', { kr: [5, 6] }), x('pajen', 'bakery/pie', { kr: [7, 9] })];
B.TOWN = {
  cols: [['stad', 'STAD', 'obj:stadhuvud'], ['land', 'LANDSBYGD', 'obj:landhuvud']],
  list: [
    x('spårvagnen', 'su/strassenbahn', { c: 0 }), x('höghuset', 'su/hochhaus', { c: 0 }), x('tunnelbanan', 'obj:tunnelbana', { c: 0 }), x('torget', 'obj:torget', { c: 0 }),
    x('traktorn på åkern', 'vehicles/tractor', { c: 1 }), x('skördetröskan', 'su/maehdrescher', { c: 1 }), x('kon i hagen', 'farm animals/cow', { c: 1 }), x('sädesfältet', 'obj:falt', { c: 1 }), x('fåren i hagen', 'farm animals/sheep', { c: 1 }),
  ],
};
B.ROOMS = [
  { id: 'matsal', w: 'MATSAL', def: 'matsalen', p: 'obj:gaffel', say: 'Här äter vi lunch.' }, { id: 'gympa', w: 'GYMNASTIKSAL', def: 'gymnastiksalen', p: 'activities/gymnastics', say: 'Här springer och hoppar vi.' }, { id: 'bibliotek', w: 'BIBLIOTEK', def: 'biblioteket', p: 'classroom/book', say: 'Här lånar vi böcker.' }, { id: 'klassrum', w: 'KLASSRUM', def: 'klassrummet', p: 'classroom/pencil', say: 'Här sitter vi i ring och arbetar.' },
  { id: 'kapprum', w: 'KAPPRUM', def: 'kapprummet', p: 'clothing/jacket', say: 'Här hänger vi våra jackor.' }, { id: 'fritids', w: 'FRITIDS', def: 'fritids', p: 'toys/blocks', say: 'Hit går många när skoldagen är slut.' },
];
B.QUARTER = [
  { id: 'skola', w: 'SKOLA', def: 'skolan', p: 'classroom/backpack', say: 'Hit går vi på morgonen för att lära oss.' }, { id: 'affar', w: 'AFFÄR', def: 'affären', p: 'obj:affar', say: 'Här köper vi mat.' }, { id: 'lekplats', w: 'LEKPLATS', def: 'lekplatsen', p: 'activities/playground', say: 'Här gungar vi och åker rutschkana.' }, { id: 'buss', w: 'BUSSHÅLLPLATS', def: 'busshållplatsen', p: 'sign:buss', say: 'Här väntar vi på bussen.' }, { id: 'park', w: 'PARK', def: 'parken', p: 'obj:fruktrad2', say: 'Här finns träd, gräs och en bänk.' }, { id: 'bibliotek', w: 'BIBLIOTEK', def: 'biblioteket', p: 'classroom/book', say: 'Här lånar vi böcker.' },
];
B.SCHOOLWAY = null;

/* ---------------------------------------------------------------- högtider, livsfrågor */
B.FEASTS = [
  { id: 'jul', w: 'jul', p: 'obj:jul', say: 'I december firar många jul. De klär en gran.' }, { id: 'id', w: 'id al-fitr', p: 'obj:idbord', say: 'När fastemånaden ramadan är slut firar många muslimer id al-fitr. De klär sig fint, äter gott och hälsar: Eid mubarak!' }, { id: 'chanukka', w: 'chanukka', p: 'su/chanukkia', say: 'Många judar firar chanukka i åtta dagar. De tänder ett ljus till varje kväll.' },
  { id: 'pask', w: 'påsk', p: 'obj:paskris', say: 'På våren firar många påsk. De pyntar ris med fjädrar och målar ägg.' }, { id: 'diwali', w: 'diwali', p: 'obj:diya', say: 'Många hinduer firar diwali på hösten. Då lyser många små lampor.' }, { id: 'nouruz', w: 'nouruz', p: 'obj:haftsin', say: 'Nouruz firas i många familjer från till exempel Iran, Afghanistan och Kurdistan. Det är nyår när våren börjar. På bordet står bland annat något grönt som växer och en guldfisk.' },
  { id: 'midsommar', w: 'midsommar', p: 'su/midsommarstang', say: 'I juni firar många midsommar. De dansar kring en stång med blommor och löv.' }, { id: 'lucia', w: 'lucia', p: 'su/luciakrona', say: 'Den 13 december sjunger barn i luciatåg. En har en krona med ljus.' }, { id: 'fodelsedag', w: 'födelsedag', p: 'su/geburtstagstorte', say: 'Många firar när någon fyller år. Då får man tårta med ljus.' },
];
B.QUESTIONS = [
  { p: 'su/skog-genom', q: 'Vad är vackrast i hela världen?' }, { p: 'obj:stjarnor', q: 'Vad finns det längst bort i rymden?' }, { p: 'sc:trostar', q: 'Hur vet man att någon är en riktig vän?' }, { p: 'toys/teddy_bear', q: 'Kan en sak vara viktig fast den inte kostar något?' }, { p: 'emotions/happy', q: 'Vad gör att man blir glad på riktigt?' },
  { p: 'sc:b5', q: 'Är det alltid rättvist att alla får lika mycket?' }, { p: 'su/ekorre', q: 'Vad tänker djuren på?' }, { p: 'obj:vagga', q: 'Hur var det innan jag fanns?' }, { p: 'emotions/scared', q: 'Kan man vara modig och rädd på samma gång?' },
];
B.ANSWERS = [
  { name: 'Maja', v: 4, bel: 'kristen', say: 'Maja säger: ”Vi är kristna. I Bibeln står det att Gud skapade världen, och att den blev bra.”', cue: 'Vem berättade om Bibeln?' },
  { name: 'Yusuf', v: 5, bel: 'muslim', say: 'Yusuf säger: ”Vi är muslimer. I Koranen står det att Gud, Allah, skapade himlen och jorden.”', cue: 'Vem berättade om Koranen?' },
  { name: 'Asha', v: 2, bel: 'hindu', skin: 's4', hair: 'braids', say: 'Asha säger: ”Vi är hinduer. Vi har en berättelse om Brahma. Världen blir till om och om igen.”', cue: 'Vem berättade om Brahma?' },
  { name: 'Elis', v: 0, bel: 'inte religiös', say: 'Elis säger: ”Vi tror inte på någon gud. Forskare säger att allt började för mycket, mycket länge sedan med en stor smäll.”', cue: 'Vem berättade om forskarna?' },
];
B.NEEDS = [
  { sc: 'fryser', w: 'fryser', say: 'Barnet fryser. Vad kan vi ge?', right: x('en varm tröja', 'obj:troja'), not: ['glass', 'boll', 'plaster'] }, { sc: 'hungrig', w: 'är hungrig', say: 'Barnet är hungrigt. Vad kan vi ge?', right: x('soppa', 'su/suppe'), not: ['solglas', 'boll', 'plaster'] }, { sc: 'torstig', w: 'är törstig', say: 'Barnet är varmt och törstigt. Vad kan vi ge?', right: x('vatten', 'obj:glasvatten'), not: ['boll', 'plaster', 'bok'] },
  { sc: 'blot', w: 'blir blöt', say: 'Barnet blir blött i regnet. Vad kan vi ge?', right: x('ett paraply', 'accessories/umbrella'), not: ['glass', 'boll', 'solglas'] }, { p: 'su/kind-hingefallen', w: 'har skrapat sig', say: 'Barnet har skrapat knät. Vad kan vi ge?', right: x('ett plåster', 'su/pflaster'), not: ['boll', 'solglas', 'bok'] }, { sc: 'ensam', w: 'är ensam', say: 'Barnet står ensamt. Vad kan vi göra?', right: x('fråga: Vill du vara med?', 'sc:leker'), not: ['plaster', 'solglas', 'nyckel'] },
  { sc: 'tung', w: 'bär tungt', say: 'Farmor bär tunga kassar. Vad kan vi göra?', right: x('hjälpa till att bära', 'sc:bara'), not: ['plaster', 'glass', 'boll'] }, { sc: 'inlast', w: 'kommer inte in', say: 'Dörren är låst och barnet kommer inte in. Vad behövs?', right: x('nyckeln', 'around the house/key'), not: ['glass', 'boll', 'bok'] },
];
B.NEEDNOT = { glass: x('en glass', 'beach/ice_cream'), boll: x('en boll', 'toys/ball'), plaster: x('ett plåster', 'su/pflaster'), solglas: x('solglasögon', 'accessories/sunglasses'), bok: x('en bok', 'classroom/book'), nyckel: x('en nyckel', 'around the house/key') };
B.FORALL = [
  { sc: 'dansar', ok: true, t: 'Alla som vill får dansa.' }, { sc: 'rosa', ok: false, t: 'Rosa är bara för flickor.' }, { sc: 'grater', ok: true, t: 'Alla får gråta när de är ledsna.' }, { sc: 'gravmaskin', ok: true, t: 'Grävmaskinen är till för alla som vill leka med den.' }, { sc: 'fotboll', ok: false, t: 'Bara pojkar kan spela fotboll.' }, { sc: 'docka', ok: false, t: 'Pojkar får inte leka med dockor.' }, { sc: 'langthar', ok: true, t: 'Man får ha långt hår eller kort hår, precis som man vill.' }, { sc: 'bygga', ok: false, t: 'Flickor kan inte bygga höga torn.' },
];

/* ---------------------------------------------------------------- trygg med vuxna */
/** the question is "Är det rätt?" */
B.TRUSTSAY = [
  { t: 'Man får prata med en annan vuxen om den första inte lyssnar.', ok: true }, { t: 'Man får bara berätta en gång.', ok: false }, { t: 'En vuxen i skolan ska hjälpa ett barn som är ledset.', ok: true }, { t: 'Man måste klara allt själv.', ok: false }, { t: 'Det är aldrig barnets fel om en vuxen gör fel.', ok: true }, { t: 'Om en vuxen inte lyssnar får man aldrig berätta igen.', ok: false },
];
B.BULLY = [
  { sc: 'sagerstopp', ok: true, w: 'säger stopp', say: 'Barnet säger: ”Stopp! Sluta!”' }, { sc: 'berattar', ok: true, w: 'berättar för en vuxen', say: 'Barnet berättar för en vuxen.' }, { sc: 'star', ok: true, w: 'står bredvid kompisen', say: 'Barnet ställer sig bredvid den som är ledsen.' }, { sc: 'bjuder', ok: true, w: 'bjuder in', say: 'Barnet vinkar: ”Kom och var med!”' },
  { sc: 'skrattar', ok: false, w: 'skrattar med', say: 'Någon blir retad och är ledsen. Barnet skrattar med.' }, { sc: 'tarmossan', ok: false, w: 'tar mössan', say: 'Barnet tar mössan från en kompis.' }, { sc: 'stangerute', ok: false, w: 'stänger ute', say: 'Barnen vänder ryggen till. Den fjärde får inte vara med.' },
];
/** ways to act: the question is "Är det ett bra sätt?" */
B.BULLYSAY = [
  { t: 'Barnet säger: ’Stopp, så gör vi inte här.’', ok: true }, { t: 'Barnet berättar för en vuxen till när den första inte hör.', ok: true }, { t: 'Barnet hämtar en vuxen när någon blir retad.', ok: true },
  { t: 'Barnet säger: ’Det var bara på skoj.’', ok: false }, { t: 'Barnet säger till den som blir retad: ’Skyll dig själv!’', ok: false }, { t: 'Barnet håller det hemligt när någon blir retad.', ok: false },
];
B.SCREEN = [['sk1', 'Det dyker upp något otäckt på skärmen.'], ['sk2', 'Lägg ner surfplattan med skärmen neråt.'], ['sk3', 'Gå till en vuxen.'], ['sk4', 'Visa och prata om det tillsammans.']];
B.SCREENSAY = [
  { t: 'Barnet berättar för en vuxen fast det klickade själv.', ok: true }, { t: 'Barnet visar bilden för en vuxen som det litar på.', ok: true }, { t: 'Barnet frågar en vuxen innan det klickar på något nytt.', ok: true },
  { t: 'Barnet tittar klart fast det är otäckt.', ok: false }, { t: 'Barnet visar det för en mindre kompis.', ok: false }, { t: 'Barnet berättar för en okänd på nätet var det bor.', ok: false },
];
B.ADDRESSSAY = [
  { t: 'Polisen hjälper dig att hitta hem.', ok: true }, { t: 'Någon du inte känner frågar i ett spel på nätet.', ok: false }, { t: 'Rösten på 112 frågar var du är.', ok: true }, { t: 'Din lärare frågar var du bor.', ok: true }, { t: 'En okänd person i en bil frågar var du bor.', ok: false },
];

/* ---------------------------------------------------------------- världen */
B.LANDSEA = {
  cols: [['land', 'LAND'], ['hav', 'HAV']],
  list: [
    x('valen', 'animals/whale', { c: 1 }), x('torsken', 'obj:torsk', { c: 1 }), x('bläckfisken', 'ocean life/octopus', { c: 1 }), x('segelbåten', 'vehicles/sailboat', { c: 1 }), x('maneten', 'ocean life/jellyfish', { c: 1 }),
    x('huset', 'miscellaneous/house', { c: 0 }), x('granen', 'su/tanne', { c: 0 }), x('bilen', 'vehicles/car', { c: 0 }), x('hästen', 'animals/horse', { c: 0 }), x('cykeln', 'vehicles/bicycle', { c: 0 }),
  ],
};
B.CLIMATE = [
  { w: 'Kiruna i januari', c: 1, say: 'Elsa bor i Kiruna i norra Sverige. Det är januari och hon skottar snö.' }, { w: 'Nuuk i januari', c: 1, say: 'Malik bor i Nuuk på Grönland. Det är januari och det ligger is på marken.' }, { w: 'Ulan Bator i januari', c: 1, say: 'Bat bor i Ulan Bator i Mongoliet. Det är januari och han har päls och tjocka stövlar.' }, { w: 'Yellowknife i januari', c: 1, say: 'Emma bor i Yellowknife i Kanada. Det är januari och hon åker skridskor på sjön.' },
  { w: 'Kairo i juli', c: 0, say: 'Karim bor i Kairo i Egypten. Det är juli och han letar efter skugga.' }, { w: 'Bangkok i januari', c: 0, say: 'Mali bor i Bangkok i Thailand. Det är januari och fläkten snurrar hela dagen.' }, { w: 'Kingston i augusti', c: 0, say: 'Joy bor i Kingston på Jamaica. Det är augusti och hon badar i havet efter skolan.' }, { w: 'Havanna i januari', c: 0, say: 'Luis bor i Havanna på Kuba. Det är januari och han spelar boll i shorts.' },
];
B.EATWITH = {
  cols: [['sked', 'SKED', 'obj:sked'], ['pinnar', 'PINNAR', 'obj:pinnar'], ['fingrar', 'FINGRAR', 'obj:fingrar'], ['gaffel', 'GAFFEL', 'obj:gaffel']],
};

/* ---------------------------------------------------------------- the nine new pages */
B.SURFACES = [
  { id: 'bricka', w: 'BRICKA', say: 'en blank bricka', c: '#C6D6E0' }, { id: 'bord', w: 'BORD', say: 'bordet', c: '#D9A867' }, { id: 'filt', w: 'FILT', say: 'en filt', c: '#8E6CC5' }, { id: 'sand', w: 'SANDPAPPER', say: 'sandpapper', c: '#B98C54' },
];
B.GAME = {
  plats: [x('skolgården', 'sc:hage'), x('skogen', 'sc:skogvuxen'), x('sandlådan', 'sc:sandlada'), x('gräsmattan', 'sc:gras')],
  sak: [x('en boll', 'beach/beach_ball'), x('ett hopprep', 'obj:rep'), x('en pinne', 'obj:pinne'), x('kottar', 'camping/pinecone'), x('hinkar', 'toys/bucket')],
  satt: [x('springa', 'activities/running'), x('hoppa', 'activities/jumping'), x('smyga som en räv', 'animals/fox'), x('vagga som en anka', 'farm animals/duck'), x('gå långsamt som en snigel', 'forest creatures/snail')],
};
B.LOST = [['n1', 'Noor märker att hon har tappat bort gruppen. Hon stannar vid ett träd och håller om det.'], ['n2', 'Hon sätter på sig mössan så att hon inte fryser.'], ['n3', 'Hon stannar kvar och blåser i visselpipan.'], ['n4', 'En vuxen hör visselpipan och hittar henne. Bra gjort, Noor!']];
B.PACK = { yes: [x('matlådan', 'classroom/lunchbox'), x('mössan', 'accessories/beanie'), x('visselpipan', 'obj:visselpipa'), x('reflexvästen', 'obj:reflexvast'), x('den varma tröjan', 'obj:troja'), x('vattenflaskan', 'su/trinkflasche')], no: [x('klossarna', 'toys/blocks'), x('festhatten', 'accessories/party_hat'), x('tofflorna', 'clothing/slippers'), x('tv-spelet', 'toys/video_game'), x('väckarklockan', 'around the house/alarm_clock'), x('spegeln', 'around the house/mirror')] };
/** SENSITIVE: only what samer.se says, and the greetings of Sameskolstyrelsen (SOURCES.md has the sentences) */
B.SAMI = {
  facts: [
    { id: 'dag', p: 'obj:kalender', w: '6 februari', say: 'Den 6 februari är samernas nationaldag.' }, { id: 'sol', p: 'obj:sol', w: 'solen', say: 'Den röda delen av ringen är solen.' }, { id: 'mane', p: 'obj:manen', w: 'månen', say: 'Den blå delen av ringen är månen.' },
  ],
  hello: [['BURES', 'nordsamiska'], ['BUORIS', 'lulesamiska'], ['BUAREGH', 'sydsamiska']],
  say: [
    { t: 'Samernas nationaldag är den 6 februari.', ok: true }, { t: 'Den röda delen av ringen är solen.', ok: true }, { t: 'Ringen i flaggan är solen och månen.', ok: true }, { t: 'Alla samer har samma flagga.', ok: true },
    { t: 'Flaggan har bara två färger.', ok: false }, { t: 'Samernas nationaldag är den 6 juni.', ok: false }, { t: 'Samer bor bara i Sverige.', ok: false },
  ],
};

/* ---------------------------------------------------------------- the second half: enough for two copies of a level without a shared row */
B.WINTER.list.push(x('grävlingen', 'forest creatures/badger', { c: 0, say: 'Grävlingen sover i sitt gryt.' }), x('skatan', 'birds 2/magpie', { c: 2, say: 'Skatan är kvar hela vintern.' }));
B.WINTER.why = [
  { pic: 'birds 2/swallow', q: 'Varför flyger svalan bort på vintern?', right: 'Den äter flugor och myggor, och de är borta då.', wrong: ['Den tycker inte om att det är mörkt på morgnarna.', 'Den flyger bort för att hälsa på släkten.'] },
  { pic: 'su/ekorre', q: 'Hur får ekorren mat på vintern?', right: 'Den letar upp nötter och kottar.', wrong: ['Den flyger till ett varmt land.', 'Den sover hela vintern och äter ingenting.'] },
  { pic: 'forest creatures/hedgehog', q: 'Varför sover igelkotten hela vintern?', right: 'Den hittar inga maskar och sniglar i snön.', wrong: ['Den blev trött av att leka hela sommaren.', 'Den är rädd för mörkret.'] },
  { pic: 'animals/moose', q: 'Hur klarar älgen sig när gräset är under snön?', right: 'Den äter kvistar från träden.', wrong: ['Den går i ide och sover till våren.', 'Den äter snö och is.'] },
];
B.HARVEST.list.push(x('löken', 'At the Supermarket/onion', { c: 0 }), x('pastan', 'su/spaghetti', { c: 2, gj: 'gjord', note: 'Mjölet kommer från sädeskornen på åkern.' }));
B.LEGS.list.push(x('biet', 'su/honungsbi', { c: 1 }), x('gräshoppan', 'forest creatures/grasshopper', { c: 1 }), x('lockespindeln', 'obj:lockespindel', { c: 2 }), x('tusenfotingen', 'insects and bugs/millipede', { c: 3 }));
B.SAFEFOOD.push(x('vindruvorna', 'At the Supermarket/grapes'), x('melonen', 'At the Supermarket/melon'), x('broccolin', 'vegetables/broccoli'), x('kålen', 'vegetables/cabbage'));
B.ALLERGY = [
  { id: 'mjolk', name: 'Ella', tal: 'mjölk', pic: 'At the Supermarket/milk', easy: [x('osten', 'At the Supermarket/cheese'), x('yoghurten', 'breakfast/yoghurt')], hid: [x('glassen', 'beach/ice_cream'), x('smöret', 'At the Supermarket/butter'), x('yoghurten', 'breakfast/yoghurt'), x('osten', 'At the Supermarket/cheese')], why: 'Ost, smör, yoghurt och glass görs av mjölk.' },
  { id: 'agg', name: 'Omar', tal: 'ägg', pic: 'At the Supermarket/egg', easy: [x('det stekta ägget', 'breakfast/fried_egg'), x('det kokta ägget', 'breakfast/boiled_egg')], hid: [x('pannkakorna', 'obj:pannkakor'), x('muffinen', 'bakery/muffin'), x('det stekta ägget', 'breakfast/fried_egg'), x('det kokta ägget', 'breakfast/boiled_egg')], why: 'I pannkakor och muffins finns det ägg i smeten.' },
  { id: 'vete', name: 'Lova', tal: 'vete', pic: 'su/weizen', easy: [x('brödet', 'bakery/bread'), x('bullen', 'bakery/cinnamon_roll')], hid: [x('pastan', 'su/spaghetti'), x('kringlan', 'bakery/pretzel'), x('brödet', 'bakery/bread'), x('bullen', 'bakery/cinnamon_roll')], why: 'Bröd, bullar, kringlor och pasta görs av vetemjöl.' },
];
B.GERMS.push({ sc: 'hostut', ok: false, w: 'hosta rakt ut', say: 'Barnet hostar rakt ut över frukten.' }, { sc: 'delasked', ok: false, w: 'äta med samma sked', say: 'Två barn äter glass med samma sked. Det ena är förkylt.' });
B.STILLS.push(x('skriva', 'activities/writing'), x('sy', 'activities/sewing'));
B.WEATHER = [
  { id: 'regn', w: 'Det regnar', pic: 'weather/rainy', fit: [x('regnjackan', 'clothing/raincoat'), x('stövlarna', 'accessories/rain_boots'), x('paraplyet', 'accessories/umbrella'), x('regnbyxorna', 'obj:regnbyxor')], not: [x('solhatten', 'accessories/sun_hat'), x('sandalerna', 'beach/sandals'), x('solglasögonen', 'accessories/sunglasses')], say: 'Det regnar och marken är blöt.' },
  { id: 'sno', w: 'Det snöar', pic: 'weather/snowflake', fit: [x('overallen', 'clothing/snowsuit'), x('vantarna', 'weather/mittens'), x('mössan', 'accessories/beanie'), x('vinterkängorna', 'clothing/snow_boots'), x('halsduken', 'accessories/scarf')], not: [x('shortsen', 'clothing/shorts'), x('sandalerna', 'beach/sandals'), x('solhatten', 'accessories/sun_hat')], say: 'Det snöar och det är kallt.' },
  { id: 'sol', w: 'Solen skiner', pic: 'obj:sol', fit: [x('solhatten', 'accessories/sun_hat'), x('shortsen', 'clothing/shorts'), x('t-shirten', 'clothing/t-shirt'), x('sandalerna', 'beach/sandals')], not: [x('overallen', 'clothing/snowsuit'), x('vantarna', 'weather/mittens'), x('halsduken', 'accessories/scarf'), x('vinterkängorna', 'clothing/snow_boots')], say: 'Det är sommar och solen är het.' },
];
B.SHINES.push(x('blixten', 'weather/lightning'));
B.NOTSHINE.push(x('hinken', 'toys/bucket'), x('jackan', 'clothing/jacket'));
B.ONLYBACK.push(x('spegeln', 'around the house/mirror'), x('reflexvästen', 'obj:reflexvast'));
B.SHADOWS.push([x('gaffeln', 'kitchen tools/fork'), x('kniven', 'kitchen tools/knife'), x('visselpipan', 'obj:visselpipa')]);
B.MAGNET.yes.push(x('saxen', 'classroom/scissors'), x('hammaren', 'tools/hammer'));
B.MAGNET.trap.push(x('läskburken', 'obj:burk'));
B.ELSAY = [
  { t: 'Barnet drar i kontakten, inte i sladden.', ok: true }, { t: 'Barnet tar i sladden fast den är trasig.', ok: false }, { t: 'Barnet säger till en vuxen när en sladd är trasig.', ok: true }, { t: 'Lampan får lysa hela natten fast ingen är här.', ok: false },
];
B.REPAIR.list.push(x('cykelns däck är platt', 'obj:dack', { f: 'pump', lag: 'laga det' }), x('affischen har gått sönder', 'obj:affisch', { f: 'tejp' }));
B.EARTHSAY = [
  { t: 'Vi ritar på båda sidorna av pappret.', ok: true }, { t: 'Barnet tar mer mat än det orkar äta.', ok: false }, { t: 'Vi lånar böcker på biblioteket.', ok: true }, { t: 'Bananskalet och plastpåsen lämnar vi i skogen.', ok: false }, { t: 'Kläder som har blivit för små får någon annan.', ok: true }, { t: 'Det spelar ingen roll vad vi gör.', ok: false },
];
B.CROSS.push({ p: 'sc:handvuxen', ok: true, w: 'hand i hand', say: 'Barnet håller en vuxen i handen och stannar vid kanten.' }, { p: 'sc:st2', ok: true, w: 'tittar åt båda hållen', say: 'Barnet stannar och tittar åt båda hållen.' }, { p: 'sc:springer', ok: false, w: 'springer rakt ut', say: 'Barnet springer rakt ut på gatan.' });
B.GEAR.list.push(x('åka kanot', 'vehicles/canoe', { g: 'vast', say: 'Vi ska paddla kanot. Vad har vi på oss?' }), x('rida', 'farm animals/horse', { g: 'hjalm', say: 'Vi ska rida. Vad ska vi ha på huvudet?' }));
B.ADDRESSSAY.push({ t: 'Någon ringer och säger att du har vunnit ett pris.', ok: false });

/* SO: enough for two copies */
B.FRIENDSAY.push({ q: 'Leken är full just nu. Vad säger du?', right: 'Får jag vara med nästa gång?', wrong: ['Då ska jag förstöra leken för er!', 'Ni är dumma!'] });
B.FEEL.list.push({ f: 'glad', not: ['ledsen', 'arg', 'radd'], say: 'Musa får vara med i leken. Han hoppar och ler. Hur känner sig Musa?' });
B.KINDSAY.push({ q: 'Kompisen vill också rita, men du har alla kritor. Vad säger du?', right: 'Vilken färg vill du ha?', wrong: ['Ta egna!', 'Jag var först.'] });
B.BODY.push({ sc: 'knyt', ok: true, w: 'vill hälsa med näven', say: 'Den ena håller fram näven. Den andra gör likadant.' }, { sc: 'haret', ok: false, w: 'vill inte att någon rör håret', say: 'Den ena vill känna på håret. Den andra lutar sig bort.' });
B.TRADITIONS.push({ w: 'VINTER', p: 'sc:backe', say: 'När snön kommer åker hela familjen pulka i samma backe varje år.' });
B.BAKERY.push(x('tårtbiten', 'bakery/cake', { kr: [8, 10] }));
B.TOWN.cols.push(['bada', 'BÅDA', 'obj:bada']);
B.TOWN.list.push(x('lekplatsen', 'activities/playground', { c: 2 }), x('bussen', 'vehicles/bus', { c: 2 }), x('mataffären', 'obj:affar', { c: 2 }), x('barnet som cyklar', 'sc:cyklar', { c: 2 }));
B.BULLY.push({ sc: 'knuffar', ok: false, w: 'knuffar', say: 'Barnet knuffar en kompis.' });
B.LANDSEA.cols.push(['bada', 'BÅDE OCH']);
B.LANDSEA.list.push(x('sälen', 'ocean life/seal', { c: 2 }), x('måsen', 'birds 2/seagull', { c: 2 }), x('pingvinen', 'animals/penguin', { c: 2 }));
B.EATWITH.list = [
  x('soppa', 'su/suppe', { c: 0, say: 'Elsa äter soppa. Hon äter med sked.' }), x('gröt', 'obj:grot', { c: 0, say: 'Musa äter gröt på morgonen. Han äter med sked.' }), x('yoghurt', 'breakfast/yoghurt', { c: 0, say: 'Tove äter yoghurt. Hon äter med sked.' }), x('flingor', 'breakfast/cereal', { c: 0, say: 'Ali äter flingor med mjölk. Han äter med sked.' }),
  x('nudlar', 'obj:nudlar', { c: 1, say: 'Linh äter nudlar. I hennes familj äter de med pinnar.' }), x('ris med grönsaker', 'obj:risskal', { c: 1, say: 'Jun äter ris med grönsaker. I hans familj äter de med pinnar.' }),
  x('injera', 'obj:injera', { c: 2, say: 'Selam äter injera, ett mjukt och tunt bröd. Hon river en bit och äter med fingrarna.' }), x('tunnbrödsrulle', 'obj:tunnbrod', { c: 2, say: 'Nils äter en tunnbrödsrulle. Han äter med fingrarna.' }), x('majskolv', 'vegetables/corn', { c: 2, say: 'Lucas äter majskolv. Han äter med fingrarna.' }), x('pizza', 'At the Supermarket/pizza', { c: 2, say: 'Sofia äter pizza. I hennes familj äter de med fingrarna.' }),
  x('spagetti', 'su/spaghetti', { c: 3, say: 'Freja äter spagetti. Hon snurrar den på gaffeln.' }), x('pannkakor', 'obj:pannkakor', { c: 3, say: 'Omar äter pannkakor. Han äter med gaffel.' }), x('våffla', 'su/hjartvaffla', { c: 3, say: 'Vera äter våffla. Hon äter med gaffel.' }),
];
B.ANSWERS.forEach((a, i) => { a.cues = [['Vem berättade om Bibeln?', 'Vem sa att världen blev bra?'], ['Vem berättade om Koranen?', 'Vem berättade om Allah?'], ['Vem berättade om Brahma?', 'Vem sa att världen blir till om och om igen?'], ['Vem berättade om forskarna?', 'Vem sa att allt började med en stor smäll?']][i]; });
B.FORALLSAY = [
  { t: 'Bilar är till för alla som vill leka med bilar.', ok: true }, { t: 'Man får skratta åt någons kläder.', ok: false }, { t: 'Jag leker med det som jag tycker om.', ok: true }, { t: 'Leksaksköket är bara för flickor.', ok: false }, { t: 'Alla får ha nagellack om de vill.', ok: true }, { t: 'Den tröjan får du inte ha, för du är en pojke.', ok: false },
];
B.SKYSECOND = { sol: 'Den här lyser så starkt att vi inte ser stjärnorna på dagen. Man får aldrig titta rakt på den.', jorden: 'Den här snurrar runt en gång varje dygn. Vi står på den.', manen: 'Den här ser ibland ut som en banan och ibland som en boll.', stjarnor: 'De här ser vi som små prickar på natten. De är många fler än vi kan räkna.' };

module.exports = B;
