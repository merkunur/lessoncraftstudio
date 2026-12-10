/**
 * data/noso/noso-sv-1.js — the Swedish banks of Batch NOSO-1 (NO and SO, förskoleklass and åk 1, 2026-12-09).
 * Read only by a Swedish build of a NOSO-1 mode (types/_shared/noso-sv-1-modes.js). Every fact a page prints is in this
 * file, written as a Swedish lågstadielärare writes it; the gate (qa/verify-noso-sv-1.js) checks the facts against its
 * OWN table, never against this file.
 * A figure: { pic } a library picture, { art } a page drawing, { sym } drawn in code, { slot, sv } a drawing to make.
 */
'use strict';
const P = (pic) => ({ pic });
const A = (art) => ({ art: art });
const Y = (sym) => ({ sym });
const D = (slot, sv) => ({ slot, sv });

module.exports = {
  // K-745 Samlarblad: what we find on the autumn walk (kind 0 = ett löv, 1 = ett frö, en nöt eller en kotte; tree)
  FYND: [
    { id: 'lonnlov', text: 'lönnlöv', f: P('miscellaneous/leaf'), kind: 0, tree: 'lönn' },
    { id: 'eklov', text: 'eklöv', f: A('eichenblatt'), kind: 0, tree: 'ek' },
    { id: 'ekollon', text: 'ekollon', f: P('miscellaneous/acorn'), kind: 1, tree: 'ek' },
    // the library cone is short, wide and open: a tallkotte (a grankotte, long and slender, is on the draw list)
    { id: 'kotte', text: 'tallkotte', f: P('camping/pinecone'), kind: 1, tree: 'tall' },
    { id: 'kastanj', text: 'kastanj', f: A('kastanie'), kind: 1, tree: 'kastanjeträd' },
    { id: 'lonnfro', text: 'lönnfrö', f: A('ahornfrucht'), kind: 1, tree: 'lönn' },
  ],
  FYND_COLS: ['löv', 'frön och kottar'],
  // K-746 Allemansrätten (Naturvårdsverket): right = du får
  ALLEMAN: [
    { id: 'blabar', text: 'Du plockar blåbär i skogen.', f: P('fruits/blueberry'), ok: true },
    { id: 'skog', text: 'Du går på en stig i skogen.', f: A('wald'), ok: true },
    { id: 'talt', text: 'Du tältar en natt i skogen, långt från hus.', f: P('camping/tent'), ok: true },
    { id: 'eld', text: 'Du gör upp eld fast det är eldningsförbud.', f: P('camping/campfire'), ok: false },
    { id: 'bo', text: 'Du tar ägg ur ett fågelbo.', f: P('camping/nest'), ok: false },
    { id: 'skrap', text: 'Du lämnar skräp vid vattnet.', f: A('muell-am-bach'), ok: false },
    { id: 'tomt', text: 'Du går in i någons trädgård.', f: P('around the house/fence'), ok: false },
  ],
  // K-747 the snow investigation: the places (the child guesses where the snow melts first)
  PLATSER: [{ text: 'inne', f: Y('inne') }, { text: 'ute', f: Y('ute') }, { text: 'vid fönstret', f: Y('fonster') }],
  // K-748 things we use and what they do (the function is what the thing is made for)
  SAKER: [
    { id: 'sax', text: 'sax', f: P('classroom/scissors'), gor: 'klipper' },
    { id: 'paraply', text: 'paraply', f: P('accessories/umbrella'), gor: 'skyddar mot regn' },
    { id: 'ryggsack', text: 'ryggsäck', f: P('classroom/backpack'), gor: 'bär saker' },
    { id: 'kran', text: 'kran', f: P('around the house/faucet'), gor: 'ger vatten' },
    { id: 'lampa', text: 'lampa', f: P('around the house/lamp'), gor: 'lyser' },
    { id: 'spade', text: 'spade', f: P('toys/shovel'), gor: 'gräver' },
  ],
  // K-748 levels 2-3: which part moves? (pictures whose moving part shows clearly; the child rings it on the picture)
  ROR_SIG: [
    { text: 'leksaksbil', f: P('toys/car'), del: 'hjulen' },
    { text: 'kran', f: P('around the house/faucet'), del: 'vredet (handtaget)' },
    { text: 'klocka', f: P('around the house/clock'), del: 'visarna' },
  ],
  // K-750 Det här är jag
  HAR: ['ljust', 'brunt', 'svart', 'rött'],
  HAR_FARG: ['#E9CF8A', '#7A4E2D', '#2B2523', '#C2562B'],
  OGON: ['blå', 'bruna', 'gröna', 'grå'],
  OGON_FARG: ['#5B8FD6', '#6B4423', '#4E9A57', '#9AA3AA'],
  JAG_MENINGAR: ['En bra kompis är en som', 'Jag blir glad när', 'Jag blir ledsen när'],
  // K-751 Barnkonventionen: a right every child has (true) or a thing you would like to have (false). Both are written
  // «att + verb …» with the same verbs (få, ha), so the grammar never gives the answer away.
  RATT: [
    { text: 'att leka', f: A('recht-spiel'), r: true },
    { text: 'att gå i skolan', f: A('recht-bildung'), r: true },
    { text: 'att få mat', f: P('At the Supermarket/bread'), r: true },
    { text: 'att få vila', f: P('furniture/bed'), r: true },
    { text: 'att ha ett hem', f: P('miscellaneous/house'), r: true },
    { text: 'att bli lyssnad på', f: A('recht-mitbestimmung'), r: true },
    { text: 'att få vård', f: A('recht-gesundheit'), r: true },
    { text: 'att ha en surfplatta', f: P('classroom/tablet'), r: false },
    { text: 'att få godis', f: P('At the Supermarket/candy'), r: false },
    { text: 'att få en leksaksbil', f: P('toys/car'), r: false },
  ],
  RATT_COLS: ['en rättighet', 'något du vill ha'],
  // G1-770 the sense stations (the teacher fills the jars and the bag; the options are what the child may guess)
  STATIONER: [
    { sinne: 'lukta', f: Y('nasa'), gissa: [{ text: 'apelsin', f: P('fruits/orange') }, { text: 'banan', f: P('fruits/banana') }, { text: 'äpple', f: P('fruits/apple') }] },
    { sinne: 'smaka', f: Y('mun'), gissa: [{ text: 'äpple', f: P('fruits/apple') }, { text: 'bröd', f: P('At the Supermarket/bread') }, { text: 'banan', f: P('fruits/banana') }] },
    { sinne: 'känna', f: Y('hand'), gissa: [{ text: 'kotte', f: P('camping/pinecone') }, { text: 'gem', f: A('bueroklammer') }, { text: 'suddgummi', f: A('radiergummi') }] },
    // the listening jars: a die and paper clips rattle, water sloshes (the water is a bottle of water: a glass reads «glas»)
    { sinne: 'lyssna', f: Y('ora'), gissa: [{ text: 'tärning', f: P('toys/dice') }, { text: 'gem', f: A('bueroklammer') }, { text: 'vatten', f: P('At the Supermarket/water') }] },
  ],
  // G1-771 level 2: a drink with the lunch (free choice)
  DRYCK: [{ text: 'vatten', f: P('At the Supermarket/water') }, { text: 'mjölk', f: P('At the Supermarket/milk') }],
  // G1-771 the plate model (Livsmedelsverket): 0 = grönsaker, 1 = potatis, pasta, ris eller bröd, 2 = fisk, kött, ägg eller bönor
  MAT: [
    { text: 'morot', f: P('vegetables/carrot'), del: 0 }, { text: 'broccoli', f: P('vegetables/broccoli'), del: 0 },
    { text: 'tomat', f: P('vegetables/tomato'), del: 0 }, { text: 'gurka', f: P('vegetables/cucumber'), del: 0 },
    { text: 'potatis', f: P('vegetables/potato'), del: 1 }, { text: 'pasta', f: P('At the Supermarket/pasta'), del: 1 },
    { text: 'bröd', f: P('At the Supermarket/bread'), del: 1 },
    { text: 'fisk', f: P('At the Supermarket/fish'), del: 2 }, { text: 'ägg', f: P('At the Supermarket/egg'), del: 2 },
    // no korv (it reads as a chili at print size) and no ris (the rice picture reads as a milk carton)
  ],
  TALLRIK_DELAR: ['grönsaker', 'potatis, pasta, ris eller bröd', 'fisk, kött, ägg eller bönor'],
  // G1-773 the class council
  KLASSRAD_PUNKTER: ['Vad har hänt sedan sist?', 'Förslag att rösta om', 'Övrigt'],
  // G1-774 the interview (odd copies: a festival; even copies: when you were little)
  INTERVJU: {
    hogtid: { rubrik: 'En högtid vi firar', fragor: ['Vilken högtid firar vi?', 'Vad gör vi då?', 'Vad äter vi då?'] },
    forr: { rubrik: 'När du var liten', fragor: ['Var gick du i skolan?', 'Vad lekte du med?', 'Vad åt ni?', 'Hade ni mobiltelefon eller dator?', 'Vad var annorlunda då?'] },
  },
  // G1-777 the map of my way to school
  KARTA_TECKEN: [{ text: 'skolan', f: Y('skola') }, { text: 'mitt hem', f: Y('hem') }, { text: 'övergångsställe', f: Y('overgang') }, { text: 'en farlig plats', f: Y('prick-rod') }, { text: 'en trygg plats', f: Y('prick-gron') }],
  // G1-778 the walk round the neighbourhood
  NAROMRADE: [
    // the hållplats is drawn in code: a Swedish bus stop sign on a pole and a shelter (the library one is a German street)
    { text: 'kyrka', f: A('kirche') }, { text: 'hållplats', f: Y('hallplats') }, { text: 'lekplats', f: P('activities/playground') },
    { text: 'skog', f: A('wald') }, { text: 'åker', f: A('getreide-waechst') }, { text: 'bro', f: P('miscellaneous/bridge') },
    { text: 'bibliotek', f: A('buecherei') }, { text: 'hus', f: P('miscellaneous/house') }, { text: 'gunga', f: P('toys/swing') },
  ],
  // G1-769 the mushroom (svamp = 0, växt = 1); the drawings are to be made. No fungus whose name ends in «-svamp»: the
  // word would give the answer away.
  SVAMP_DELAR: ['hatt', 'skivor', 'fot'],
  SVAMP_SORT: [
    { text: 'kantarell', f: A('kantarell'), k: 0 }, { text: 'karljohan', f: A('karljohan'), k: 0 },
    { text: 'fjällskivling', f: A('fjallskivling'), k: 0 },
    { text: 'blåbärsris', f: A('blabarsris'), k: 1 }, { text: 'mossa', f: A('mossa'), k: 1 },
  ],
  // G1-772 the tracks in the snow
  SPAR: [
    { djur: 'räv', f: P('forest creatures/fox'), spar: Y('spar-rav') },
    { djur: 'hare', f: A('hare'), spar: Y('spar-hare') },
    { djur: 'rådjur', f: P('forest creatures/deer'), spar: Y('spar-radjur') },
    // the library squirrels (orange, bushy tail, no ear tufts) read as a fox: the ekorre is a drawing to make
    { djur: 'ekorre', f: A('ekorre'), spar: Y('spar-ekorre') },
    { djur: 'kråka', f: P('birds 2/crow'), spar: Y('spar-kraka') },
    { djur: 'hund', f: P('pets/dog'), spar: Y('spar-hund') },
  ],
  // G1-775 advent, lucia, jul (0 advent, 1 lucia, 2 jul)
  ADVENT: [
    { text: 'adventsljusstake', f: Y('adventsljusstake'), h: 0 }, { text: 'julkalender (adventskalender)', f: Y('adventskalender'), h: 0 },
    { text: 'luciakrona', f: A('luciakrona'), h: 1 }, { text: 'lussekatt', f: A('lussekatt'), h: 1 },
    { text: 'stjärngosse', f: A('stjarngosse'), h: 1 },
    { text: 'julgran', f: P('tree/fir'), h: 2 }, { text: 'julklappar', f: P('christmas/present'), h: 2 }, { text: 'tomte', f: P('christmas/santa'), h: 2 },
  ],
  HOGTIDER: ['advent', 'lucia', 'jul'],
  // G1-776 the Christmas story (Luke 1-2, Matthew 2), in order
  JUL: [
    { text: 'Ängeln säger till Maria att hon ska få ett barn.', f: A('jul-angel') },
    { text: 'Maria och Josef går till Betlehem.', f: A('jul-resan') },
    { text: 'Det finns ingen plats. De får sova i ett stall.', f: A('jul-stall') },
    { text: 'Jesus föds och läggs i en krubba.', f: P('christmas/nativity') },
    { text: 'En ängel berättar för herdarna.', f: A('jul-herdar') },
    { text: 'De vise männen följer stjärnan.', f: A('jul-visemannen') },
  ],
  // ---------------- the made-Swedish German types (M), by id
  // G1-753 how animals get through the winter (0 flyttar söderut, 1 sover det mesta av vintern, 2 vaken hela vintern)
  VINTER: [
    { text: 'ladusvala', f: P('birds 2/swallow'), k: 0 }, { text: 'gås', f: P('birds 2/goose'), k: 0 },
    { text: 'igelkott', f: P('forest creatures/hedgehog'), k: 1 }, { text: 'björn', f: P('camping/bear'), k: 1 },
    { text: 'grävling', f: P('forest creatures/badger'), k: 1 }, { text: 'fladdermus', f: P('forest creatures/bat'), k: 1 },
    // (no ekorre: the library squirrel reads as a fox, and the fox is on this page)
    { text: 'älg', f: P('zoo animals/moose'), k: 2 },
    { text: 'räv', f: P('forest creatures/fox'), k: 2 }, { text: 'blåmes', f: A('meise'), k: 2 }, { text: 'skata', f: P('birds 2/magpie'), k: 2 },
  ],
  VINTER_COLS: ['flyttar söderut', 'sover det mesta av vintern', 'vaken hela vintern'],
  // G1-754 the tree and its parts; trees: 0 lövträd, 1 barrträd
  TRAD_DELAR: ['krona', 'gren', 'stam', 'rot', 'blad'],
  TRAD: [
    // the library birch shows no white bark with black marks at print size: a drawing to make
    { text: 'björk', f: A('bjork'), k: 0 }, { text: 'ek', f: A('ek'), k: 0 },
    { text: 'lönn', f: A('lonn'), k: 0 }, { text: 'rönn', f: A('ronn'), k: 0 },
    { text: 'gran', f: P('tree/spruce'), k: 1 }, { text: 'tall', f: A('tall'), k: 1 },
  ],
  // G1-764 which tree? leaf and fruit of five Swedish trees
  ARTER: [
    { trad: 'björk', blad: { text: 'björklöv', f: A('bjorklov') }, frukt: { text: 'björkhänge', f: A('bjorkhange') } },
    { trad: 'ek', blad: { text: 'eklöv', f: A('eichenblatt') }, frukt: { text: 'ekollon', f: P('miscellaneous/acorn') } },
    { trad: 'lönn', blad: { text: 'lönnlöv', f: P('miscellaneous/leaf') }, frukt: { text: 'lönnfrö', f: A('ahornfrucht') } },
    { trad: 'rönn', blad: { text: 'rönnlöv', f: A('ronnlov') }, frukt: { text: 'rönnbär', f: A('ronnbar') } },
    // the library cone is a tallkotte (short, wide, open scales), so the conifer is the tall
    { trad: 'tall', blad: { text: 'barr', f: A('tallkvist') }, frukt: { text: 'tallkotte', f: P('camping/pinecone') } },
  ],
  // G1-765 signs of spring (the protected flowers: blåsippa is protected in parts of Sweden; the page never says «plocka»)
  VAR: [
    { text: 'tussilago', f: A('tussilago') }, { text: 'blåsippa', f: A('blasippa') },
    { text: 'vitsippa', f: A('vitsippa') }, { text: 'videkissar', f: A('videkissar') },
    { text: 'krokus', f: A('krokus') }, { text: 'svalor som kommer tillbaka', f: P('birds 2/swallow') },
  ],
  // G3-719 water as ice, water and steam (0 fast, 1 flytande, 2 gas)
  FORMER: [
    { text: 'istapp', f: P('winter/icicle'), k: 0 }, { text: 'snögubbe', f: P('winter/snowman'), k: 0 },
    { text: 'vattenpöl', f: P('weather/puddle'), k: 1 }, { text: 'vatten ur kranen', f: P('around the house/faucet'), k: 1 },
    { text: 'regn', f: P('weather/raindrop'), k: 1 }, { text: 'ånga ur kastrullen', f: A('anga'), k: 2 },
  ],
  // level 3 only: two more, both ice
  FORMER_L3: [
    { text: 'isbit i handen', f: A('isbit-hand'), k: 0 },
    { text: 'frost på rutan', f: A('frost-ruta'), k: 0 },
  ],
  FORMER_COLS: ['is och snö (fast)', 'vatten (flytande)', 'ånga (gas)'],
  // G3-736 then and now: three rows, oldest first
  FORR_NU: [
    { rad: 'telefon', bilder: [{ text: 'väggtelefon med vev', f: A('telefon-vev') }, { text: 'telefon med nummerskiva', f: P('around the house/telephone') }, { text: 'mobiltelefon', f: Y('mobil') }] },
    { rad: 'lampa', bilder: [{ text: 'stearinljus', f: P('christmas/candle') }, { text: 'fotogenlykta', f: P('camping/lantern') }, { text: 'elektrisk lampa', f: P('around the house/lamp') }] },
    { rad: 'cykel', bilder: [{ text: 'höghjuling', f: A('hochrad') }, { text: 'cykel', f: P('vehicles/bicycle') }, { text: 'elcykel', f: A('e-bike') }] },
  ],
  // G3-728 my body is mine: okej (true) or inte okej (false)
  KROPP: [
    { text: 'Mormor kramar mig, och jag vill ha kramen.', f: A('situation-oma-umarmung'), ok: true },
    { text: 'Någon kittlar mig fast jag säger sluta.', f: A('situation-kitzeln'), ok: false },
    // a touch the adult wants kept secret (a surprise is a good secret: «hemlighet» alone has two answers)
    { text: 'En vuxen rör mig och säger: ”Det här är vår hemlighet. Berätta inte!”', f: A('situation-geheimnis'), ok: false },
    { text: 'En främling vill att jag ska följa med i bilen.', f: A('situation-fremder-auto'), ok: false },
    // the library doctor picture has no adult in it: a drawing to make
    { text: 'Läkaren undersöker mig, och en vuxen jag känner är med.', f: A('lakare-vuxen'), ok: true },
    { text: 'Vi leker tillsammans, och vi vill båda.', f: A('situation-freunde-spielen'), ok: true },
  ],
  // G1-758 the reflex: four children on a dark road (the driver sees the reflex vest first, dark clothes last)
  MORKER: [
    { text: 'reflexväst', f: A('barn-vast'), ord: 1 },
    { text: 'reflex', f: A('barn-reflex'), ord: 2 },
    { text: 'ljusa kläder', f: A('barn-ljust'), ord: 3 },
    { text: 'mörka kläder', f: A('barn-morkt'), ord: 4 },
  ],
  // G2-687 jobs: the job, its tool or place
  YRKEN: [
    { text: 'lärare', f: P('occupations/teacher'), med: 'skolan' }, { text: 'bonde', f: P('occupations/farmer'), med: 'åkern och djuren' },
    // no word root shared by a job and its answer (polis/polisbilen, sjuksköterska/sjukhuset would give it away)
    { text: 'frisör', f: P('occupations/barber'), med: 'sax och kam' }, { text: 'sjuksköterska', f: P('occupations/nurse'), med: 'vårdcentralen' },
    { text: 'polis', f: P('occupations/police_officer'), med: 'blåljus och radio' }, { text: 'kock', f: P('occupations/chef'), med: 'köket' },
    { text: 'snickare', f: P('occupations/carpenter'), med: 'hammare och såg' }, { text: 'brandman', f: P('occupations/firefighter'), med: 'slangen och stegen' },
  ],
  // G2-695 litter picked on the school yard
  SKRAP: ['plast', 'papper', 'burkar', 'fimpar', 'glas', 'annat'],
  // G2-700 the tower: what to try
  TORN_MATERIAL: ['papper', 'tejp', 'pappersrullar'],
  // G1-756 my timeline
  TIDSLINJE: ['Jag föddes.', 'Jag lärde mig gå.', 'Jag började på förskolan.', 'Jag började i förskoleklass.', 'Jag började i ettan.'],
  // G3-710 jul, id and chanukka (0 jul, 1 id, 2 chanukka, 3 finns i alla tre)
  FEST: [
    { text: 'julkrubba', f: P('christmas/nativity'), k: 0 }, { text: 'julgran', f: P('tree/fir'), k: 0 }, { text: 'adventsstjärna', f: A('adventsstjarna'), k: 0 },
    { text: 'moské', f: A('moske'), k: 1 }, { text: 'kortet ”Eid mubarak”', f: A('eidkort'), k: 1 }, { text: 'månskära', f: Y('manskara'), k: 1 },
    { text: 'chanukkaljusstake', f: A('chanukkia'), k: 2 }, { text: 'dreidel (en snurra)', f: A('dreidel'), k: 2 },
    // the library donut is an American frosted ring: the jam doughnut of chanukka is a drawing to make
    { text: 'munkar med sylt (sufganiot)', f: A('sufganiot'), k: 2 },
    { text: 'presenter', f: P('christmas/present'), k: 3 }, { text: 'en familj som äter tillsammans', f: A('familj'), k: 3 },
  ],
  FEST_COLS: ['jul', 'id', 'chanukka', 'i alla tre'],
};
