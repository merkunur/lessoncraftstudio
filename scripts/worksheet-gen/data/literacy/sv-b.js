/**
 * sv-b.js — the bank of Batch SV-B (Daily Teaching System Stage F-3, 2026-11-29): the Swedish talk, listening, book,
 * story, writing and fact-text pages of förskoleklass and årskurs 1 (types K-735 … K-744, G1-731 … G1-749).
 *
 * GIT-IGNORED (data/): commit with `git add -f`.
 *
 * Every text here was written in Swedish for these pages (nothing is translated). A text the CHILD reads or copies is
 * written within the reading scope (scripts/readers/scope.sv.js) of the stage its lesson reaches (STAGE below): long
 * vowels before one consonant (each one confirmed long, LONG_CONFIRMED), two different consonants side by side from
 * stage 3, no doubled consonant, ng, sj, tj or j-ljud spelled g/gj/hj/dj/lj, and no short vowel before one consonant —
 * so no "en", "ett", "kan", "om" or "hej" before stage 10. Texts the TEACHER reads aloud (stories, sentences,
 * situations, instructions) are free Swedish and print on the teacher's part.
 *
 * PICS: the Swedish word a six-year-old says for each library colour picture (theme/noun); every one was opened on the
 * builder's contact sheets at print size. Left out: butter (both library butters are yellow blocks with holes: "ost"),
 * swimming (a woman in a pool: "simma", not "bada"), the foal ("häst"), pets/rabbit and forest creatures/rabbit for
 * "kanin" (the wild brown one reads "hare": it is used for HAREN only), the reindeer (a spotted fawn), and every
 * picture Batch SV-A refused (data/literacy/sv-a.js: ris, tå, docka, näsa, potatis, vas, domino, slang …).
 */
'use strict';

/** the reading stage each lesson has reached (the year design design.sv.literacy.json, lesson order) */
const STAGE = {
  'K-735': 0, 'K-736': 0, 'K-737': 0, 'K-738': 0, 'K-739': 0, 'K-740': 0, 'K-741': 0, 'K-742': 0, 'K-743': 0, 'K-744': 0,
  'G1-731': 2, 'G1-732': 4, 'G1-733': 4, 'G1-734': 4, 'G1-735': 4, 'G1-736': 4, 'G1-737': 4, 'G1-738': 4,
  'G1-739': 6, 'G1-740': 9, 'G1-741': 9, 'G1-750': 9, 'G1-742': 9, 'G1-743': 9, 'G1-744': 9, 'G1-745': 9, 'G1-746': 9, 'G1-747': 9, 'G1-748': 9, 'G1-749': 9,
};

/** words of the pages' reading texts read with a LONG stressed vowel before at most one consonant (the builder's list) */
const LONG_CONFIRMED = ('al ali apa bar ben bil bo bok bra bär båt dag dal du då fin fina fot får glas gris grå gul har heter hur hus huset här hö i ' +
  'kaka kakor ko kon lisa liten lo lås lök mia mira mor mos mus musen ola rosa ros rosen rosor rosorna räv rävar räven sa sal se ser sol solen stol ' +
  'stolen sten stenen stor står tar tre ut ute var vi vid vilar äter åker ån öga öra lusen lus nosen nos mot hos slutade sedan såg låg åt lejon lejonet ' +
  'zoo kaninen kanin vit dagen skog skogen klor bröd mina kvar säker rusar råmar kliar ler rider havet badade vilade läste kramar hela ' +
  'ner måla läsa rita baka bada vet så nu tur ena renen te hare haren harar bananer från ida bus öron år stora gräs fyra bor naturen hugo ' +
  'bakade stan skrev för ritade blåbär saga jagar när hör blå hönan badar går granar ta ha spola lyser stenarna måsar grisen hästen kon fyren ' +
  'segelbåtar läser grisar grisarna fåret lite granarna säger bä').split(/\s+/);

/* ================================================================ pictures (colour library: theme/noun) */
const PICS = {
  // bodies, feelings, signs
  'öra': 'body parts/ear', 'öga': 'body parts/eye', hand: 'body parts/hand', tand: 'body parts/tooth',
  hjärta: 'shapes/heart', stjärna: 'shapes/star', måne: 'shapes/moon', sol: 'weather/sun', hus: 'miscellaneous/house',
  // message and screen things
  lapp: 'classroom/paper', brev: 'post office/letter', kuvert: 'post office/envelope', frimärke: 'post office/stamp', telefon: 'around the house/telephone',
  surfplatta: 'classroom/tablet', dator: 'classroom/computer', bok: 'classroom/book', kamera: 'activities/photography',
  // activities (G1-740)
  cykla: 'activities/biking', 'läsa': 'activities/reading', 'måla': 'activities/painting', dansa: 'activities/dancing', baka: 'activities/baking',
  // animals
  hare: 'forest creatures/rabbit', kanin: 'farm animals/rabbit', ekorre: 'forest creatures/squirrel', 'räv': 'animals/fox', uggla: 'forest creatures/owl',
  mus: 'forest creatures/mouse', igelkott: 'forest creatures/hedgehog', 'björn': 'forest creatures/bear', 'brunbjörn': 'camping/bear', get: 'farm animals/goat', gris: 'farm animals/pig',
  ko: 'farm animals/cow', 'häst': 'farm animals/horse', 'höna': 'farm animals/hen', 'får': 'farm animals/sheep', katt: 'pets/cat', hund: 'pets/dog',
  fisk: 'pets/fish', groda: 'forest creatures/frog', 'fågel': 'spring/bird', 'mås': 'beach/seagull', myra: 'forest creatures/ant', 'älg': 'zoo animals/moose',
  // places and nature
  skog: 'camping/forest', gran: 'camping/pine_tree', 'träd': 'tree/elm', 'sjö': 'camping/lake', 'å': 'camping/river', strand: 'summer/beach',
  hav: 'beach/wave', 'löv': 'miscellaneous/leaf', berg: 'camping/mountain', sten: 'camping/rock', 'tält': 'camping/tent', 'gräs': 'spring/grass', 'snöflinga': 'winter/snowflake',
  // things
  'mössa': 'accessories/beanie', krona: 'accessories/crown', ficklampa: 'camping/flashlight', ballong: 'toys/balloon', glass: 'desserts and sweets/ice_cream',
  morot: 'vegetables/carrot', cykel: 'toys/bicycle', bil: 'vehicles/car', 'båt': 'vehicles/boat', 'segelbåt': 'vehicles/sailboat', fyr: 'beach/lighthouse',
  drake: 'toys/kite', buss: 'vehicles/bus', 'snögubbe': 'winter/snowman', 'äpple': 'fruits/apple', banan: 'fruits/banana', kaka: 'bakery/cookie',
  'tårta': 'At the Supermarket/cake', tekanna: 'kitchen tools/teapot', gitarr: 'music/guitar', 'partyhatt': 'accessories/party_hat',
  'skål': 'kitchen tools/bowl', svamp: 'At the Supermarket/mushroom', stol: 'classroom/chair', 'säng': 'furniture/bed', ros: 'flowers/rose', paraply: 'weather/umbrella',
  // food (G1-741)
  'mjölk': 'At the Supermarket/milk', 'bröd': 'At the Supermarket/bread', ost: 'At the Supermarket/cheese', tomat: 'vegetables/tomato',
  gurka: 'vegetables/cucumber', 'päron': 'fruits/pear', 'lök': 'At the Supermarket/onion',
  // the tooth-brushing instruction (G1-749)
  tandborste: 'around the house/toothbrush', 'tandkräm': 'around the house/toothpaste', kran: 'around the house/faucet',
  // work (K-739)
  byggarbetare: 'occupations/construction_worker',
};
/** pictures a child may name otherwise, and where they may stand (the gate keeps its own copy) */
const RESTRICT = { 'brunbjörn': 'the fact book\'s bear (a standing bear in the forest, not the teddy of the story book)', hare: 'for haren only (a wild brown rabbit: the child may say kanin, never in a naming task)', 'björn': 'a cartoon bear in a saga or on a book cover only (a child may say nalle)' };

/* ================================================================ K-735 Våra samtalsregler */
/** the four class rules (F): what the teacher reads, the icon card, the drawn action scene */
const RULES_F = [
  { id: 'lyssna', text: 'Vi lyssnar.', icon: 'öra', scene: 'listen' },
  { id: 'handen', text: 'Vi räcker upp handen.', icon: 'hand', scene: 'hand' },
  { id: 'tur', text: 'Vi väntar på vår tur.', icon: 'timglas', scene: 'wait' },
  { id: 'titta', text: 'Vi tittar på den som pratar.', icon: 'öga', scene: 'look' },
];

/* ================================================================ K-736 Mitt namn */
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzåäö'.split('');

/* ================================================================ K-737 Berättarhanden */
const HAND = [
  { id: 'vem', q: 'Vem var med?', sym: 'person' },
  { id: 'var', q: 'Var var du?', sym: 'hus' },
  { id: 'nar', q: 'När hände det?', sym: 'solmane' },
  { id: 'vad', q: 'Vad hände?', sym: 'stjärna' },
  { id: 'kande', q: 'Hur kändes det?', sym: 'hjärta' },
];

/* ================================================================ K-738 Ord i meningen (the teacher reads; the child never reads) */
/** sentences the teacher reads, each with the picture it goes with; n = the words (the gate counts them itself) */
const WORD_SENTENCES = [
  { s: 'Fisken simmar.', pic: 'fisk' }, { s: 'Solen skiner.', pic: 'sol' }, { s: 'Ugglan tittar.', pic: 'uggla' }, { s: 'Grodan hoppar.', pic: 'groda' },
  { s: 'Hunden skäller.', pic: 'hund' }, { s: 'Draken flyger.', pic: 'drake' }, { s: 'Fågeln sjunger.', pic: 'fågel' },
  { s: 'Katten är glad.', pic: 'katt' }, { s: 'Bilen är grön.', pic: 'bil' }, { s: 'Äpplet är rött.', pic: 'äpple' }, { s: 'Kon säger mu.', pic: 'ko' },
  { s: 'Snögubben är vit.', pic: 'snögubbe' }, { s: 'Glassen är god.', pic: 'glass' },
  { s: 'Fisken simmar i vattnet.', pic: 'fisk' }, { s: 'Grodan hoppar i dammen.', pic: 'groda' }, { s: 'Ugglan sitter i trädet.', pic: 'uggla' },
  { s: 'Ekorren bor i skogen.', pic: 'ekorre' }, { s: 'Bilen kör på vägen.', pic: 'bil' }, { s: 'Draken flyger i luften.', pic: 'drake' },
  { s: 'Snögubben står på gården.', pic: 'snögubbe' }, { s: 'Pojken äter en glass.', pic: 'glass' },
  { s: 'Katten sitter på mattan.', pic: 'katt' }, { s: 'Hunden sitter på gräset.', pic: 'hund' }, { s: 'Fågeln sitter på en gren.', pic: 'fågel' },
  { s: 'Kon äter gräs på ängen.', pic: 'ko' }, { s: 'Mormor bakar en god kaka.', pic: 'kaka' }, { s: 'Flickan har en varm mössa.', pic: 'mössa' },
  { s: 'Äpplet ligger i en skål.', pic: 'äpple' },
];

/* ================================================================ K-739 Hur skickar vi ett meddelande? */
const SITUATIONS = [
  { id: 'mormor', text: 'Mormor bor långt bort.', scene: 'faraway' },
  { id: 'kompis', text: 'Kompisen sitter bredvid dig.', scene: 'beside' },
  { id: 'pappa', text: 'Pappa är på jobbet.', scene: 'work' },
];
/** the ways to send a message (pictures and drawn scenes); `l1`: the three ways of level 1 */
const MEANS = [
  { id: 'lapp', name: 'en lapp', kind: 'pic', pic: 'lapp', l1: true },
  { id: 'brev', name: 'ett brev med frimärke', kind: 'letter' },
  // 2026-11-30 (native review): the library telefon is a red rotary desk phone a child today does not know — a drawn
  // mobile phone (sv-b-art.js phone) on every level; the way is still called «en telefon»
  { id: 'telefon', name: 'en mobiltelefon', kind: 'mobile', l1: true },   // BRIEF-4 item 13: the drawing is a smartphone
  { id: 'bild', name: 'en surfplatta med en bild', kind: 'tabletpic' },
  { id: 'video', name: 'ett videosamtal på datorn', kind: 'videocall' },
  { id: 'prata', name: 'två barn som pratar', kind: 'talk', l1: true },
];

/* ================================================================ K-740 Vad får man dela? */
/** situations with screens: ok (green) or stop and ask first (red); each drawn as a scene */
const SHARE = [
  { id: 'visa-mormor', ok: true, text: 'Du visar din teckning för mormor i ett videosamtal.', scene: 'show-grandma' },
  { id: 'bild-teckning', ok: true, text: 'Du tar en bild på din egen teckning.', scene: 'photo-drawing' },
  { id: 'film-pappa', ok: true, text: 'Du och pappa tittar på en film som ni har valt tillsammans.', scene: 'film-dad' },
  { id: 'ringa-mormor', ok: true, text: 'Du ringer till mormor och berättar om din dag.', scene: 'call-grandma' },
  { id: 'saga-platta', ok: true, text: 'Du lyssnar på en saga på surfplattan.', scene: 'listen-story' },
  { id: 'teckning-farmor', ok: true, text: 'Du och en vuxen skickar en bild på din teckning till farmor.', scene: 'send-with-adult' },
  { id: 'bild-kompis', ok: false, text: 'Du tar en bild på en kompis utan att fråga först.', scene: 'photo-friend' },
  { id: 'okand-adress', ok: false, text: 'Någon du inte känner frågar var du bor.', scene: 'stranger-asks' },
  { id: 'laskigt', ok: false, text: 'Du ser något läskigt på skärmen.', scene: 'scary' },
  { id: 'ladda-spel', ok: false, text: 'Du vill ladda ner ett nytt spel.', scene: 'download' },
  { id: 'bild-pa-dig', ok: false, text: 'Någon du inte känner vill ha en bild på dig.', scene: 'stranger-photo' },
  { id: 'spel-namn', ok: false, text: 'Ett spel vill att du skriver ditt namn och din adress.', scene: 'game-form' },
];

/* ================================================================ K-741 Bokens framsida */
/** invented picture books: title, author, illustrator, cover picture */
const BOOKS = [
  { title: 'Ekorren som ville flyga', author: 'Anna Lindqvist', illustrator: 'Omar Haddad', pic: 'ekorre' },
  { title: 'Grisen på cykel', author: 'Karin Åberg', illustrator: 'Nils Ek', pic: 'gris' },
  { title: 'Ugglan som inte kunde sova', author: 'Lena Söder', illustrator: 'Maja Holm', pic: 'uggla' },
  { title: 'Musen och månen', author: 'Ida Strand', illustrator: 'Ali Nur', pic: 'mus' },
  { title: 'Kon som ville bada', author: 'Eva Lund', illustrator: 'Sara Vik', pic: 'ko' },
  { title: 'Grodan hittar hem', author: 'Petra Sjöberg', illustrator: 'Elin Dahl', pic: 'groda' },
];

/* ================================================================ K-742 Vem, var och vad hände? (read aloud) */
const STORIES_F = [
  {
    id: 'kanin', title: 'Kaninen och mössan',
    text: 'Det var en kall höstdag. Lilla Kanin skuttade genom skogen med sin nya röda mössa på huvudet. Plötsligt kom en vindpust. ' +
      'Vinden tog mössan och blåste upp den i en hög gran. – Min mössa! ropade Kanin. Hon hoppade och hoppade, men hon nådde inte upp. ' +
      'Kanin satte sig under granen och blev ledsen. Då hörde hon något i grenarna. Det var Ekorre. – Varför är du ledsen? frågade Ekorre. ' +
      '– Min mössa sitter uppe i granen, sa Kanin. – Det fixar jag! sa Ekorre. Hon klättrade snabbt upp i granen, tog mössan och kom ner igen. ' +
      '– Varsågod, sa Ekorre. – Tack! sa Kanin och satte på sig mössan. Nu var hon varm och glad igen. Som tack gav Kanin en morot till Ekorre, ' +
      'och de åt tillsammans under granen.',
    who: { right: ['kanin', 'ekorre'], foils: ['räv', 'uggla', 'mus', 'igelkott'] },
    where: { right: ['skog', 'gran'], foils: ['hus', 'strand', 'sjö', 'berg'] },
    what: { right: ['mössa', 'morot'], event: 'mössa', foils: ['ballong', 'cykel', 'tårta', 'paraply'] },
  },
  {
    id: 'gris', title: 'Grisen och ballongen',
    text: 'Lilla Gris var på stranden med mormor. Hon hade en grön ballong i ett långt snöre. Solen sken och vågorna kluckade mot stenarna. ' +
      'Plötsligt kom en stark vindpust, och Gris tappade snöret. Ballongen flög ut över havet. – Min ballong! ropade Gris. ' +
      'En mås satt på en sten och såg alltihop. Måsen flaxade ut över vattnet, högt upp i luften. Med näbben tog den tag i snöret och flög tillbaka. ' +
      '– Här är din ballong, sa Måsen. – Tack, snälla Mås! sa Gris och höll hårt i snöret. Som tack köpte mormor en glass till Måsen, ' +
      'och Gris och mormor åt också var sin glass. Sedan satt de alla tre på stranden och tittade på havet.',
    who: { right: ['gris', 'mås'], foils: ['ko', 'katt', 'uggla', 'häst'] },
    where: { right: ['strand', 'hav'], foils: ['skog', 'hus', 'berg', 'gran'] },
    what: { right: ['ballong', 'glass'], event: 'ballong', foils: ['mössa', 'cykel', 'bok', 'paraply'] },
  },
];

/* ================================================================ K-743 Sagor med tre */
const GULDLOCK_ORDER = ['hus', 'skål', 'stol', 'säng'];

/* ================================================================ K-744 Faktabok eller sagobok? */
/** what the teacher says for each picture; book: fakta (real) or saga (make-believe) */
const BEAR = [
  { pic: 'fisk', s: 'Björnen fångar fisk i ån.', book: 'fakta' },
  { pic: 'myra', s: 'Björnen äter myror.', book: 'fakta' },
  { pic: 'snöflinga', s: 'Björnen sover hela vintern.', book: 'fakta' },
  { pic: 'träd', s: 'Björnen klättrar i träd.', book: 'fakta' },
  { pic: 'cykel', s: 'Björnen cyklar till affären.', book: 'saga' },
  { pic: 'tekanna', s: 'Björnen dricker te med sina vänner.', book: 'saga' },
  { pic: 'tårta', s: 'Björnen bakar en tårta.', book: 'saga' },
  { pic: 'gitarr', s: 'Björnen spelar gitarr.', book: 'saga' },
  { pic: 'bok', s: 'Björnen läser en bok i sängen.', book: 'saga' },
];
/** the sentences of level 3 (no picture: the teacher reads, the child rings a book) */
const BEAR_SENT = [
  { s: 'Björnen sover hela vintern.', book: 'fakta' }, { s: 'Björnen bakar en tårta.', book: 'saga' }, { s: 'Björnen har tjock päls.', book: 'fakta' },
  { s: 'Björnen åker skidor.', book: 'saga' }, { s: 'Björnen äter blåbär och lingon.', book: 'fakta' }, { s: 'Björnen går till skolan.', book: 'saga' },
  { s: 'Björnungarna föds på vintern.', book: 'fakta' }, { s: 'Björnen ringer till sin mormor.', book: 'saga' }, { s: 'Björnen kan klättra i träd.', book: 'fakta' },
  { s: 'Björnen tar på sig en mössa.', book: 'saga' },
];

/* ================================================================ G1-731 Handstil (stage 2) */
const FAMILIES = [
  { id: 'runda', name: 'Runda bokstäver', short: 'Runda', letters: ['o', 'a'], later: ['c', 'e'] },
  { id: 'raka', name: 'Raka bokstäver', short: 'Raka', letters: ['l', 'i'], later: ['t'] },
  { id: 'bage', name: 'Bokstäver med båge', short: 'Med båge', letters: ['r', 'm'], later: ['n'] },
];
const COPY_WORDS = ['sol', 'ris', 'mor', 'mos', 'ros', 'lim', 'sal', 'Ola', 'Mia'];
const COPY_PAIRS = ['sol och ris', 'mor och Ola', 'Mia och Lisa', 'ros och lim'];

/* ================================================================ G1-732 Lyssna, vänta och bygga vidare (stage 4) */
const TALK_CARD = [
  { id: 'lyssna', text: 'Jag lyssnar.', scene: 'listen' },
  { id: 'vanta', text: 'Jag väntar på min tur.', scene: 'wait' },
  { id: 'fraga', text: 'Jag frågar: Hur menar du?', scene: 'ask' },
  { id: 'lagga', text: 'Jag lägger till: Jag tycker också …', scene: 'add' },
];

/* ================================================================ G1-734 Personerna i berättelsen (read aloud) */
const SAM = {
  title: 'Sam och ficklampan',
  text: 'Sam var rädd för mörkret. På kvällen ville han alltid ha lampan tänd. En kväll kom inte katten Misse hem. Sam tittade ut genom fönstret, men det var mörkt i trädgården. ' +
    'Sam blev ledsen. Han saknade Misse så mycket. – Tänk om Misse fryser, sa han tyst. Då tog Sam ficklampan. Hans ben darrade lite, men han gick ändå ut i mörkret. ' +
    '– Misse! ropade han och lyste under buskarna. Då hörde han ett litet mjau. Under den stora busken satt Misse och tittade på honom. ' +
    'Sam bar in henne i värmen och gav henne mat. – Du var modig i kväll, sa pappa. Sam log. Han var glad och stolt. Nu kändes mörkret inte lika farligt längre.',
  /** the three moments and the feeling the story names in each (one each) */
  moments: [{ id: 'borjan', name: 'Början', face: 'rädd' }, { id: 'mitten', name: 'Mitten', face: 'ledsen' }, { id: 'slut', name: 'Slutet', face: 'glad' }],
  /** the word bank: words that describe Sam (right) and words the story never shows (wrong) */
  bank: { right: ['rädd', 'modig', 'snäll', 'glad'], wrong: ['arg', 'elak', 'lat', 'tråkig'] },
};

/* ================================================================ G1-735 Lyssna och återberätta (read aloud) */
const SAGAS = [
  {
    id: 'grodan', title: 'Grodan som ville se havet',
    text: 'I en liten sjö bodde Groda. Hon hade alltid bott där, men hon drömde om att få se havet. En morgon bestämde hon sig. ' +
      'Groda hoppade upp ur sjön och följde ån. Hon hoppade förbi stenar och genom högt gräs, och ån blev bredare och bredare. ' +
      'Till sist kom hon till stranden. Där låg havet, stort och blått, och vågorna slog mot sanden. Groda satte sig på en sten och tittade länge. ' +
      '– Havet är stort och vackert, sa hon. Nu vet jag hur det ser ut!',
    seq: ['sjö', 'å', 'strand'], foil: 'bil',
    // the cards as they are drawn (BRIEF-4 item 10): no card shows the frog; the lake (still water and a shore between
    // mountains) and the river (a winding stream with stones) are two different drawings
    drawn: { 'sjö': 'en sjö mellan bergen', 'å': 'en å som slingrar sig mellan bergen', strand: 'havet och en strand med parasoll', bil: 'en bil' },
    partText: { 'sjö': 'Groda bor i sjön.', 'å': 'Groda hoppar längs ån.', strand: 'Groda kommer till havet.' },
  },
  {
    id: 'draken', title: 'Draken som flög iväg',
    text: 'Ali och morfar gick upp på kullen med Alis nya drake. Det blåste bra. Draken steg högt upp mot de vita molnen. ' +
      'Plötsligt kom en stark vindpust, och snöret gled ur Alis hand. Draken flög iväg och fastnade högt uppe i ett träd. ' +
      'Ali blev ledsen. Men morfar hämtade en lång stege, klättrade försiktigt upp och lossade draken. ' +
      'Ali kramade morfar. Sedan flög draken igen, ända tills det blev kväll och månen kom fram.',
    seq: ['drake', 'träd', 'måne'], foil: 'båt',
    drawn: { drake: 'en drake', 'träd': 'ett träd', 'måne': 'månen', 'båt': 'en båt' },
    partText: { drake: 'Ali och morfar flyger drake.', 'träd': 'Draken fastnar i trädet.', 'måne': 'Draken flyger tills månen kommer fram.' },
  },
];

/* ================================================================ G1-736 Sånger, ramsor och dikter (stage 4: the child reads) */
/** four-line rhyming ramsor written within stage 4; rhymes: the line ends that rhyme (pairs); syll: the syllables of line 1 */
const POEMS = [
  // rhymes (BRIEF-4 item 9): every word of the ramsa that rhymes, for the teacher's page (ror rhymes with stor and mor too)
  { id: 'solen', lines: ['Ute i solen,', 'Lisa står på stolen.', 'Ola är så stor,', 'nu ror Ola och mor.'], pairs: [['solen', 'stolen'], ['stor', 'mor']], rhymes: [['solen', 'stolen'], ['stor', 'ror', 'mor']],
    syll: [['U', 'te'], ['i'], ['so', 'len']], pics: ['sol', 'stol'] },
  { id: 'musen', lines: ['Musen ser på lusen,', 'lusen ser på musen.', 'Musen tar rosen', 'och står på nosen.'], pairs: [['lusen', 'musen'], ['rosen', 'nosen']], rhymes: [['musen', 'lusen'], ['rosen', 'nosen']],
    syll: [['Mu', 'sen'], ['ser'], ['på'], ['lu', 'sen']], pics: ['mus', 'ros'] },
  { id: 'tur', lines: ['Ute på tur,', 'Nils är inte sur.', 'Mia står på stenen,', 'Ola ser på renen.'], pairs: [['tur', 'sur'], ['stenen', 'renen']], rhymes: [['tur', 'sur'], ['stenen', 'renen']],
    syll: [['U', 'te'], ['på'], ['tur']], pics: ['sten'] },
];

/* ================================================================ G1-737 Visa och berätta */
const SHOW_Q = [
  { id: 'vad', q: 'Vad är det?', sym: 'fraga' },
  { id: 'var', q: 'Var kommer den ifrån?', sym: 'hus' },
  { id: 'varfor', q: 'Varför tycker jag om den?', sym: 'hjärta' },
];

/* ================================================================ G1-738 Gör som jag säger (the teacher reads) */
const INSTR = {
  1: ['Rita en sol över huset.', 'Rita ett moln på himlen.', 'Rita en blomma bredvid trädet.', 'Rita en fågel i trädet.', 'Rita ett äpple i trädet.',
    'Rita en bil på vägen.', 'Rita gräs vid vägen.', 'Rita en katt under trädet.', 'Rita en blomma vid dörren.', 'Rita en sten på vägen.'],
  2: ['Rita en katt under trädet och färglägg den svart.', 'Rita en boll på vägen och färglägg den röd.', 'Rita en sol över huset och ett moln bredvid solen.',
    'Rita två fåglar i trädet och en mask på vägen.', 'Rita en blomma vid huset och färglägg den gul.', 'Rita ett äpple i trädet och ett äpple på marken.',
    'Rita en bil på vägen och färglägg den blå.', 'Rita en hund vid vägen och ge den en röd boll.'],
  3: ['Rita en hund bredvid huset, en blomma mellan huset och trädet och en sol över trädet.', 'Rita en boll bakom trädet, en katt på vägen och ett moln över huset.',
    'Rita en cykel bredvid trädet, en fågel på huset och en sten mellan huset och vägen.', 'Rita en snögubbe bredvid vägen, en sol bakom huset och en fågel i trädet.',
    'Rita en kanin bakom huset, en blomma bredvid vägen och två äpplen i trädet.', 'Rita en bil på vägen, en hund mellan bilen och trädet och ett moln över allt.'],
};

/* ================================================================ G1-739 Läsa en kort berättelse (stage 6: the child reads) */
/** l1: the six sentences of level 1 (indexes); q: the four questions with their three pictures, the right one first */
const STORIES6 = [
  {
    id: 'hilda', title: 'Haren Hilda',
    lines: ['Haren Hilda är ute.', 'Hon står vid ån.', 'Solen är varm.', 'Vid ån står räven.', 'Räven är sur.', 'Hilda rusar till huset.',
      'Räven står kvar vid ån.', 'I huset står Hildas mor.', 'Där är Hilda säker.', 'De har te och kakor.'],
    l1: [0, 1, 3, 5, 7, 9],
    q: [
      { kind: 'vem', q: 'Vad är Hilda?', pics: ['hare', 'häst', 'katt'], line: 0, ans: 'en hare' },
      { kind: 'var', q: 'Var står räven?', pics: ['å', 'tält', 'berg'], line: 3, ans: 'vid ån' },
      { kind: 'vad', q: 'Vart rusar Hilda?', pics: ['hus', 'bil', 'båt'], line: 5, ans: 'till huset' },
      { kind: 'slut', q: 'Vad har de till sist?', pics: ['kaka', 'glass', 'banan'], line: 9, ans: 'te och kakor' },
    ],
  },
  {
    id: 'mira', title: 'Kon Mira',
    lines: ['Ali är hos mormor.', 'Ali har rosor till mormor.', 'Vid ån står kon Mira.', 'Mira är stor.', 'Ali står vid Mira.', 'Mira äter rosorna!',
      'Ali är sur.', 'Mormor ler och kramar Ali.', 'Sedan rider Ali på mormors häst.', 'Ali ler.'],
    l1: [0, 1, 2, 5, 8, 9],
    q: [
      { kind: 'vem', q: 'Vad är Mira?', pics: ['ko', 'gris', 'get'], line: 2, ans: 'en ko' },
      { kind: 'var', q: 'Var står Mira?', pics: ['å', 'hus', 'tält'], line: 2, ans: 'vid ån' },
      { kind: 'vad', q: 'Vad äter Mira?', pics: ['ros', 'kaka', 'banan'], line: 5, ans: 'rosorna' },
      { kind: 'slut', q: 'Vad rider Ali på?', pics: ['häst', 'cykel', 'bil'], line: 8, ans: 'på mormors häst' },
    ],
  },
];

/* ================================================================ G1-740 Skriva om mig själv (stage 9) */
const ME_STARTERS = ['Jag heter', 'Jag är bra på att', 'Det bästa jag vet är'];
/** what each starter takes (a name, a verb, a noun in the plural) and the words the teacher reads for the child */
const ME_TAKES = { 'Jag heter': 'namn', 'Jag är bra på att': 'verb', 'Det bästa jag vet är': 'noun' };
const ME_TEACHER_READS = { 'Jag är bra på att': ['att'] };
const ME_BANK = [{ w: 'cykla', pic: 'cykla', pos: 'verb' }, { w: 'läsa', pic: 'läsa', pos: 'verb' }, { w: 'måla', pic: 'måla', pos: 'verb' }, { w: 'dansa', pic: 'dansa', pos: 'verb' }, { w: 'baka', pic: 'baka', pos: 'verb' },
  { w: 'kakor', pic: 'kaka', pos: 'noun' }, { w: 'bananer', pic: 'banan', pos: 'noun' }, { w: 'päron', pic: 'päron', pos: 'noun' }];

/* ================================================================ G1-741 Skriva en lista och en lapp (stage 9) */
/** the shop bank: one word for each first letter (the first-letter rows of level 1 cannot fit two words) */
const SHOP = ['mjölk', 'bröd', 'ost', 'tomat', 'gurka', 'päron', 'lök', 'kakor'];
const SHOP_PIC = { kakor: 'kaka' };

/* ================================================================ G1-750 Min berättelse i tre bilder (stage 9) */
const THREE_PARTS = [{ id: 'borjan', name: 'Början', starter: 'Först' }, { id: 'mitten', name: 'Mitten', starter: 'Sedan' }, { id: 'slutet', name: 'Slutet', starter: 'Sist' }];
const THREE_MODEL = { 'Början': 'Mira och hunden Bus går till parken.', 'Mitten': 'Bus springer efter en ekorre och försvinner. Mira letar och ropar.', 'Slutet': 'Bus kommer tillbaka med en pinne, och Mira och Bus går glada hem.' };

/* ================================================================ G1-742 Läsa upp och lägga till (stage 9) */
/** pupil texts: sentences; the full stop of one sentence (never the last) is left out on the page; `add`: the sentence and
 *  the word before which the insertion arrow stands (a describing word fits there), and the describing word level 1
 *  prints there (level 1 has no arrow, so its sentence reads whole: Bus har stora öron.) */
const PUPIL_TEXTS = [
  { id: 'gard', s: ['Mor och jag var på gården.', 'Vi såg grisar.', 'Grisarna låg i solen.', 'Sedan åt vi kakor.'], add: [1, 'grisar', 'stora'] },
  { id: 'havet', s: ['Ida och jag var vid havet.', 'Vi låg i solen.', 'Vi såg fiskar.', 'Sedan vilade vi.'], add: [2, 'fiskar', 'fina'] },
  { id: 'bus', s: ['Vi har kaninen Bus.', 'Bus är vit.', 'Bus har öron.', 'Bus äter hö.', 'På dagen är Bus ute.'], add: [2, 'öron', 'stora'] },
];
const CHECKLIST = [
  { id: 'stor', name: 'Stor bokstav', icon: 'stor' },
  { id: 'punkt', name: 'Punkt', icon: 'punkt' },
  { id: 'mellanrum', name: 'Mellanrum', icon: 'mellanrum' },
  { id: 'upplast', name: 'Läst upp för en kompis', icon: 'kompis' },
];

/* ================================================================ G1-743 Skriva på tangentbord (stage 9) */
// (2026-11-30, BRIEF-4 item 6: «Jag är sex år.» is false for åk 1, and «sju» holds sj, read only from stage 13 — the page is
// stage 9 and the drawn keyboard has no digits: a sentence true for every åk 1 child, readable at stage 9)
const KEY_SENTENCES = ['Vi har rast.', 'Solen är varm.', 'Jag är stor.', 'Mor läser.', 'Vi åker bil.', 'Mira ritar.'];

/* ================================================================ G1-744 Berättelse eller faktatext? (stage 9) */
const HARE_SAGA = [
  { s: 'Hugo bakade kakor.', pic: 'kaka', g: 'kakor' }, { s: 'Hugo åkte bil till stan.', pic: 'bil', g: 'bil' }, { s: 'Hugo skrev till mormor.', pic: 'brev', g: 'brev' },
  { s: 'Hugo var på fest.', pic: 'partyhatt', g: 'fest' }, { s: 'Hugo läste för Lisa.', pic: 'bok', g: 'las' }, { s: 'Hugo ritade solen.', pic: 'sol', g: 'sol' },
  { s: 'Hugo och Lisa dansade.', pic: null, g: 'fest' }, { s: 'Hugo åt blåbär vid ån.', pic: null, g: 'blabar' },
  { s: 'På dagen åkte Hugo bil till stan.', pic: 'bil', g: 'bil' }, { s: 'Lisa och Hugo dansade på festen.', pic: null, g: 'fest' }, { s: 'Mormor och Hugo åt blåbär.', pic: null, g: 'blabar' },
  { s: 'Sedan ritade Hugo solen.', pic: 'sol', g: 'sol' },
];
/** g: what a sentence says (a page never carries two sentences of one group) */
const HARE_FACT = [
  { s: 'Harar har stora öron.', pic: 'harar', g: 'oron' }, { s: 'Harar äter gräs.', pic: 'gräs', g: 'gras' }, { s: 'Harar har päls.', pic: null, g: 'pals' },
  { s: 'Harar har fyra ben.', pic: null, g: 'ben' }, { s: 'Harar äter bark på vintern.', pic: 'träd', g: 'bark' }, { s: 'Harar bor i skogen och på fälten.', pic: 'skog', g: 'bor' },
  { s: 'På vintern äter harar bark.', pic: 'träd', g: 'bark' }, { s: 'I skogen bor harar.', pic: 'skog', g: 'bor' },
  { s: 'Harar hör bra.', pic: null, g: 'hor' }, { s: 'Harar har kort svans.', pic: null, g: 'svans' },
];

/* ================================================================ G1-745 Läsa en faktatext om ett djur (stage 9) */
const FOX = {
  title: 'Räven',
  /** q: which question a sentence answers (bor / äter / ser), or null */
  facts: [
    { s: 'Räven bor ofta i skogen.', q: 'bor', ans: 'i skogen' },
    { s: 'Räven har rödbrun päls.', q: 'ser', ans: 'rödbrun päls' },
    { s: 'Räven äter sorkar och fåglar.', q: 'äter', ans: 'sorkar och fåglar' },
    { s: 'Räven jagar oftast när det är mörkt.', q: null },
    { s: 'Räven hör bra.', q: null },
    { s: 'Räven är släkt med hunden.', q: null },
  ],
  questions: [{ q: 'bor', text: 'Var bor räven?', sym: 'hus', color: 'blå' }, { q: 'äter', text: 'Vad äter räven?', sym: 'mat', color: 'röd' }, { q: 'ser', text: 'Hur ser räven ut?', sym: 'öga', color: 'grön' }],
};

/* ================================================================ G1-746 Rubrik, bild och bildtext (stage 9) */
const FARM = { heading: 'På gården', captions: [
  { pic: 'gris', s: 'Grisen har rosa nos.' }, { pic: 'ko', s: 'Kon äter gräs.' }, { pic: 'häst', s: 'Hästen äter hö.' },
  { pic: 'höna', s: 'Hönan har fjädrar.' }, { pic: 'får', s: 'Fåret säger bä.' },
], writeOk: ['höna', 'ko', 'gris', 'häst'] };

/* ================================================================ G1-747 Läsfixare (stage 9) */
/** texts with the harder words underlined: `hard` in text order with their picture (null: no picture, level 2 only) */
const FIX_TEXTS = [
  { id: 'havet', lines: ['Mira och Ali är vid havet.', 'Ute på havet ser de segelbåtar.', 'Vid stranden står fyren.', 'Fyren lyser när det är mörkt.', 'På stenarna står måsar.', 'Sedan badar Mira och Ali i havet.'],
    hard: [{ w: 'segelbåtar', pic: 'segelbåt' }, { w: 'stranden', pic: null }, { w: 'fyren', pic: 'fyr' }, { w: 'måsar', pic: 'mås' }] },
  { id: 'skogen', lines: ['Ola och mor vandrar i skogen.', 'Där står granar.', 'Under granarna står svampar.', 'Ola och mor äter blåbär.', 'Vid ån står tältet.', 'Där vilar Ola och mor.'],
    hard: [{ w: 'granar', pic: 'gran' }, { w: 'svampar', pic: 'svamp' }, { w: 'blåbär', pic: null }, { w: 'tältet', pic: 'tält' }] },
];

/* ================================================================ G1-748 Skriva fakta om ett djur (stage 9) */
const FACT_STARTERS = [{ sym: 'hus', s: 'De bor' }, { sym: 'mat', s: 'De äter' }, { sym: 'öga', s: 'De har' }];
const FACT_BANK = ['skog', 'päls', 'svans', 'gräs', 'bär', 'klor'];
const WONDER = 'Jag undrar';

/* ================================================================ G1-749 Läsa en bildinstruktion (stage 9) */
const BRUSH = { title: 'Så borstar du tänderna', steps: [
  { s: 'Ta tandborsten.', pic: 'tandborste' }, { s: 'Ta lite tandkräm på borsten.', pic: 'tandkräm' }, { s: 'Borsta tänderna.', pic: 'tand' }, { s: 'Spola av borsten.', pic: 'kran' },
] };

module.exports = { STAGE, LONG_CONFIRMED, PICS, RESTRICT, RULES_F, ALPHABET, HAND, WORD_SENTENCES, SITUATIONS, MEANS, SHARE, BOOKS, STORIES_F, GULDLOCK_ORDER, BEAR, BEAR_SENT,
  FAMILIES, COPY_WORDS, COPY_PAIRS, TALK_CARD, SAM, SAGAS, POEMS, SHOW_Q, INSTR, STORIES6, ME_STARTERS, ME_TAKES, ME_TEACHER_READS, ME_BANK, THREE_PARTS, THREE_MODEL, SHOP, SHOP_PIC, PUPIL_TEXTS, CHECKLIST,
  KEY_SENTENCES, HARE_SAGA, HARE_FACT, FOX, FARM, FIX_TEXTS, FACT_STARTERS, FACT_BANK, WONDER, BRUSH };
