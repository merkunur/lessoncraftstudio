/**
 * sv-2b.js — the bank of Batch SV-2b (Daily Teaching System Stage F-3, 2026-12-09): the Swedish årskurs-2 pages
 * G2-725 … G2-741 (end marks and capitals in names, talking and listening, the parts of a story, describing a person,
 * planning and writing a story, response to a friend's text, fact books, fact texts in paragraphs, reading and writing
 * an instruction). The stories, the fact book and the instructions are in sv-2b-texts.js.
 *
 * GIT-IGNORED (data/): commit with `git add -f`.
 *
 * Every word a CHILD reads is within the reading scope (scripts/readers/scope.sv.js) of the stage its lesson reaches
 * (STAGE): the two autumn pages (G2-725 end marks, G2-726 capitals in names, the unit «Läsa, förstå och skriva texter»)
 * read up to stage 11 — no ng, sj, tj or j-ljud; the spring units (Samtal, Berättande text, Faktatexter) read up to
 * stage 15. Words a rule-reader would say wrongly stay out of the child's text even when the scope letters pass them
 * (gick, kille, kex, keps: a hard g / k before a soft vowel; igen, sig, något, några, säga, tidigt: a silent or soft
 * g; -tion; loanwords). Texts the TEACHER reads (headings, the teacher's notes, the answers) print as labels or on the
 * teacher's page.
 *
 * PICS: the Swedish word an eight-year-old says for each library COLOUR picture (theme/noun). All but two are pictures
 * Batch SV-2a opened at print size and kept (its contact sheets); the two new ones were opened at print size by this
 * batch (lcs-stage-d/stage-f/batch-sv-2b/pics/check1.png): camping/squirrel reads «ekorre» (forest creatures/squirrel
 * has a fox's face, refused), animals/moose reads «älg» (forest creatures/moose has a deer's branching antlers, refused).
 */
'use strict';

/** the reading stage each lesson has reached (the year design design.sv.literacy.json, åk 2: sv-2-344 and 345 in the
 * autumn unit «Läsa, förstå och skriva texter», lessons 7-8, after dubbelteckning; the rest after the ng/sj/tj/j unit) */
const STAGE = {
  'G2-725': 11, 'G2-726': 11,
  'G2-727': 15, 'G2-728': 15, 'G2-729': 15, 'G2-730': 15, 'G2-731': 15, 'G2-732': 15,
  'G2-733': 15, 'G2-734': 15, 'G2-735': 15, 'G2-736': 15, 'G2-737': 15,
  'G2-738': 15, 'G2-739': 15, 'G2-740': 15, 'G2-741': 15,
};

/** word → library colour picture (theme/noun) */
const PICS = {
  sol: 'weather/sun', bil: 'vehicles/car', kaka: 'bakery/cookie', mus: 'forest creatures/mouse', båt: 'vehicles/boat', hatt: 'accessories/hat',
  tåg: 'vehicles/train', lampa: 'around the house/lamp', penna: 'classroom/pencil', äpple: 'fruits/apple', sko: 'clothing/shoe', tupp: 'farm animals/rooster',
  klocka: 'classroom/clock', fisk: 'pets/fish', uggla: 'forest creatures/owl', hus: 'miscellaneous/house',
  vante: 'clothing/mitten', mössa: 'accessories/beanie', glass: 'desserts and sweets/ice_cream', katt: 'farm animals/cat', apa: 'zoo animals/monkey', räv: 'animals/fox',
  tomat: 'vegetables/tomato', buss: 'vehicles/bus', nalle: 'toys/teddy_bear', bok: 'classroom/book', lök: 'At the Supermarket/onion', gris: 'farm animals/pig',
  häst: 'farm animals/horse', kopp: 'kitchen tools/cup', säl: 'ocean life/seal', snögubbe: 'winter/snowman',
  pumpa: 'vegetables/pumpkin', tumme: 'body parts/thumb', stekpanna: 'kitchen tools/pan', igelkott: 'forest creatures/hedgehog', raket: 'vehicles/rocket',
  trumma: 'music/drum', kniv: 'kitchen tools/knife', kran: 'around the house/faucet', jordgubbe: 'fruits/strawberry', tand: 'body parts/tooth', krona: 'accessories/crown',
  lejon: 'zoo animals/lion',
  // stories, fact book, ideas
  kälke: 'winter/sled', mjölk: 'At the Supermarket/milk', kök: 'around the house/kitchen', tält: 'camping/tent', paket: 'christmas/present',
  ekorre: 'camping/squirrel', älg: 'zoo animals/moose', myra: 'forest creatures/ant', panda: 'zoo animals/panda', tiger: 'zoo animals/tiger',
  sköldpadda: 'animals/turtle', groda: 'forest creatures/frog', svan: 'animals/swan', känguru: 'zoo animals/kangaroo',
  gunga: 'toys/swing', gran: 'tree/spruce', ost: 'At the Supermarket/cheese', bröd: 'At the Supermarket/bread', smör: 'breakfast/butter',
  papper: 'classroom/paper', sax: 'classroom/scissors', fiskespö: 'activities/fishing', fisk2: 'camping/fish',
  stjärna: 'shapes/star', hjärta: 'shapes/heart',
};

/* ================================================================ G2-725 end marks (stage 11) */
/** [sentence without its mark, the mark, picture word, 1 when the sentence stands at level 1 only: a statement a reader
 * could also call out with '!' (a complaint, a surprise, a judgement); at level 2-3, where '!' is a choice, only flat
 * statements]; one mark is right: a statement tells, a question asks (a question
 * word or the verb first), an exclamation calls out (Oj, Aj, Akta, Hurra first). Each picture once in the whole bank. */
const MARKS = [
  ['Solen lyser på himlen', '.', 'sol'], ['Pappa tvättar bilen', '.', 'bil'], ['Mormor bakar kakor', '.', 'kaka'], ['Musen äter en bit ost', '.', 'mus'],
  ['Båten flyter på vattnet', '.', 'båt'], ['Olle har en svart hatt', '.', 'hatt'], ['Tåget är fullt av folk', '.', 'tåg', 1], ['Lampan står på bordet', '.', 'lampa'],
  ['Pennan ligger i lådan', '.', 'penna'], ['Äpplet är rött och gott', '.', 'äpple', 1], ['Skon är för liten', '.', 'sko', 1], ['Tuppen vaknar först av alla', '.', 'tupp', 1],
  ['Klockan är två', '.', 'klocka'], ['Fisken simmar runt i skålen', '.', 'fisk'], ['Ugglan sover på dagen', '.', 'uggla'], ['Vi bor i ett rött hus', '.', 'hus'],
  ['Var är min vante', '?', 'vante'], ['Har du sett min mössa', '?', 'mössa'], ['Vill du ha en glass', '?', 'glass'], ['Vad heter din katt', '?', 'katt'],
  ['Kan apan klättra i träd', '?', 'apa'], ['Vad äter räven', '?', 'räv'], ['Är tomaten mogen', '?', 'tomat'], ['När kommer bussen', '?', 'buss'],
  ['Vem har tagit min nalle', '?', 'nalle'], ['Vill du läsa boken med mig', '?', 'bok'], ['Varför gråter du när du skalar lök', '?', 'lök'], ['Var bor grisen', '?', 'gris'],
  ['Får jag rida på hästen', '?', 'häst'], ['Vem har druckit ur min kopp', '?', 'kopp'], ['Kan sälen simma fort', '?', 'säl'], ['Vem har byggt snögubben', '?', 'snögubbe'],
  ['Oj, vilken stor pumpa', '!', 'pumpa'], ['Aj, min tumme', '!', 'tumme'], ['Akta, pannan är het', '!', 'stekpanna'], ['Aj, igelkotten sticker', '!', 'igelkott'],
  ['Hurra, raketen flyger', '!', 'raket'], ['Oj, vad trumman låter högt', '!', 'trumma'], ['Akta, kniven är vass', '!', 'kniv'], ['Oj, kranen läcker', '!', 'kran'],
  ['Mums, vilka söta jordgubbar', '!', 'jordgubbe'], ['Aj, min tand värker', '!', 'tand'], ['Oj, vilken fin krona', '!', 'krona'], ['Akta, lejonet är ute', '!', 'lejon'],
];
/** level 3: the picture to write three own sentences about (a statement, a question, an exclamation) */
const MARK_OWN = ['katt', 'snögubbe', 'raket', 'glass', 'häst', 'pumpa'];

/* ================================================================ G2-726 capitals in names (stage 11) */
const PERSONS = ['lisa', 'måns', 'olle', 'ella', 'sara', 'elsa', 'nils', 'vera', 'otto', 'ebba', 'tove', 'isak', 'adam', 'elin', 'linus', 'selma', 'malte', 'hugo', 'omar', 'ida', 'moa', 'ali'];
const PETS = ['missan', 'pricken', 'smulan', 'tussan', 'fia', 'sigge', 'molly', 'bamse', 'nisse', 'doris'];
// pet names that are also ordinary words (the dot, the crumb, the elf, the board game): fine inside a sentence, never alone in the grid
const PET_WORDLIKE = ['pricken', 'smulan', 'nisse', 'fia'];
const CITIES = ['malmö', 'umeå', 'kalmar', 'falun', 'visby', 'borås', 'luleå', 'ystad', 'piteå', 'motala'];
const COUNTRIES = ['danmark', 'finland', 'italien', 'spanien', 'kanada', 'estland'];
/** common nouns: never a name (no word that is also a Swedish first name: sol, ros, liv, saga) */
const COMMON = ['katt', 'hund', 'stad', 'land', 'häst', 'bok', 'bil', 'lampa', 'buss', 'kaka', 'ost', 'båt', 'mössa', 'fisk', 'säl', 'sko', 'tupp', 'hatt', 'penna', 'mus', 'tåg', 'apa',
  // long words too, so a long word in the grid is no sign of a name (Danmark, Kanada, Malmö)
  'fotboll', 'paraply', 'snögubbe', 'potatis', 'kompis', 'leksak', 'glasögon', 'skola', 'sallad', 'tröja', 'banan', 'tomat'];
/** sentences with one name ({p} a person, {a} a pet, {c} a city) — the name never first, so its capital is the name's own */
const NAME_SENT = {
  p: ['I dag leker jag med {p}.', 'Min bästa kompis heter {p}.', 'Vi var hemma hos {p} i går.', 'Pappa hämtar {p} på skolan.', 'På rasten spelar {p} boll.',
    'Vem har lånat boken av {p}?', 'Det var {p} som vann.', 'Mamma har bakat en kaka till {p}.'],
  a: ['Vår katt heter {a}.', 'Min hund heter {a}.', 'Vi har en kanin som heter {a}.', 'I stallet står en häst som heter {a}.'],
  c: ['Farmor bor i {c}.', 'Vi åkte tåg till {c}.', 'Min kusin bor i {c}.', 'På sommaren var vi i {c}.'],
};
/** level 3: two names in a sentence; the end mark is missing (the child writes it) */
const NAME_SENT2 = [
  ['Vi hälsade på {p} i {c}', '.'], ['Har {p} sett {a}', '?'], ['Min kusin {p} åkte till {c}', '.'], ['Var bor {p} och {a}', '?'],
  ['Hurra, {p} kommer hem från {x}', '!'], ['Vet du om {p} har varit i {x}', '?'], ['Min katt {a} kommer från {c}', '.'], ['Oj, {p} har åkt ända till {x}', '!'],
];

/* ================================================================ G2-727 group talk (stage 15) */
const TALK_Q = ['Vad är en bra kompis?', 'Hur kan vi hjälpa varandra i klassen?', 'Vad gör en rast rolig för alla?', 'Vad kan vi göra om någon är ensam?'];
/** the four talk phrases; [phrase the child reads, its key] — level 1 has the first two */
const TALK_PHRASES = [['Jag håller med, för att …', 'med'], ['Kan du berätta mer?', 'mer'], ['Jag tänker annorlunda, för att …', 'annorlunda'], ['Vad tycker du?', 'du']];

/* ================================================================ G2-728 telling about an event */
const TIME_WORDS = ['först', 'sedan', 'till sist'];
/** idea pictures (two a copy) */
const EVENT_IDEAS = [['tält', 'paket'], ['kälke', 'glass'], ['gunga', 'kaka'], ['båt', 'sol']];

/* ================================================================ G2-729 spoken and written (stage 15) */
/** [the spoken sentence, the written sentence]; one spoken form per sentence (level 1) or two (level 2). dom stands only
 * where ONE written form fits: the doer (de) or the one something is done to (dem). */
const SPOKEN1 = [
  ['Dom ska åka hem.', 'De ska åka hem.'], ['Ge mej boken.', 'Ge mig boken.'], ['Har nån sett min mössa?', 'Har någon sett min mössa?'],
  ['Sen åt vi glass.', 'Sedan åt vi glass.'], ['Jag ser dej.', 'Jag ser dig.'], ['Va heter du?', 'Vad heter du?'], ['Dom spelar fotboll.', 'De spelar fotboll.'],
  ['Kan du hjälpa mej?', 'Kan du hjälpa mig?'], ['Dom har en hund.', 'De har en hund.'], ['Dom sprang hem.', 'De sprang hem.'],
  ['Är det nån hemma?', 'Är det någon hemma?'], ['Sen badade vi.', 'Sedan badade vi.'], ['Va vill du ha?', 'Vad vill du ha?'], ['Vill du leka med mej?', 'Vill du leka med mig?'],
  ['Vi väntar på dej.', 'Vi väntar på dig.'], ['Dom bor i ett rött hus.', 'De bor i ett rött hus.'],
];
const SPOKEN2 = [
  ['Dom gav mej en bok.', 'De gav mig en bok.'], ['Sen såg vi dom i parken.', 'Sedan såg vi dem i parken.'], ['Va sa dom?', 'Vad sa de?'],
  ['Har nån sett dej?', 'Har någon sett dig?'], ['Kan nån hjälpa mej?', 'Kan någon hjälpa mig?'], ['Sen ringde dom hem.', 'Sedan ringde de hem.'],
  ['Dom bjöd dej på saft.', 'De bjöd dig på saft.'], ['Va vill dom ha?', 'Vad vill de ha?'], ['Jag mötte dom, sen sprang jag hem.', 'Jag mötte dem, sedan sprang jag hem.'],
  ['Va ska vi leka sen?', 'Vad ska vi leka sedan?'], ['Dom såg dej på bion.', 'De såg dig på bion.'],
];
/** the spoken forms and their written forms (the key the child reads at level 1: dom stands only for de there) */
const SPOKEN_KEY = [['dom', 'de'], ['mej', 'mig'], ['dej', 'dig'], ['nån', 'någon'], ['sen', 'sedan'], ['va', 'vad']];
/** level 3: a short text with spoken forms; each [text sentences, the spoken words in order] */
const SPOKEN_TEXT = [
  { title: 'Ett brev till mormor', text: ['Hej mormor!', 'I lördags var vi i skogen.', 'Dom andra barnen kom också.', 'Sen grillade vi korv.', 'Nån hade glömt saften, så vi drack vatten.', 'Pappa gav mej en stor bit kaka.', 'Va gör du i helgen?', 'Kram från Ella'],
    spoken: [['Dom', 'De'], ['Sen', 'Sedan'], ['Nån', 'Någon'], ['mej', 'mig'], ['Va', 'Vad']] },
  { title: 'Ett brev till Omar', text: ['Hej Omar!', 'Hur mår du?', 'I går var Moa och jag på badet.', 'Va kallt vattnet var!', 'Sen åt vi glass med dom.', 'Moa frågade om nån ville bada en gång till.', 'Ring mej när du är hemma.', 'Hej från Leo'],
    spoken: [['Va', 'Vad'], ['Sen', 'Sedan'], ['dom', 'dem'], ['nån', 'någon'], ['mej', 'mig']] },
];

/* ================================================================ G2-730 presentation card */
const PRES_IDEAS = [['räv', 'säl', 'häst', 'uggla'], ['igelkott', 'panda', 'katt', 'groda'], ['tiger', 'svan', 'sköldpadda', 'känguru'], ['apa', 'myra', 'lejon', 'ekorre']];
/** the level-1 word bank: [heading key, words] */
const PRES_BANK = {
  bor: ['i skogen', 'i havet', 'i en sjö', 'på en gård', 'hemma', 'i djungeln'],
  ater: ['gräs', 'kött', 'fisk', 'frön', 'bär', 'blad', 'insekter'],
  ser: ['päls', 'fjädrar', 'taggar', 'skal', 'lång svans', 'vingar', 'fyra ben', 'stora öron'],
};

/* ================================================================ G2-731 listening and commenting */
const LISTEN_STARTERS = [{ star: 'Jag tyckte om', ask: 'Varför' }, { star: 'Det bästa var', ask: 'Hur' }, { star: 'Bra att du', ask: 'Vad' }];

/* ================================================================ G2-732 the barrier game: shape pictures */
/** each shape: kind (cirkel, kvadrat, rektangel, triangel), x, y, w, h in a 100 x 100 box, colour (level 3), rot for a
 * triangle pointing down. Every picture is a thing a child names, built of 3 (level 1), 4 (level 2) or 5 (level 3) shapes. */
const SHAPE_PICS = {
  1: [
    { name: 'en båt', shapes: [['rektangel', 20, 66, 60, 16], ['triangel', 34, 26, 30, 40], ['cirkel', 76, 8, 16, 16]] },
    { name: 'ett hus', shapes: [['kvadrat', 26, 46, 48, 48], ['triangel', 20, 12, 60, 34], ['rektangel', 42, 66, 16, 28]] },
    { name: 'en glass', shapes: [['triangel', 34, 48, 32, 46, 'ner'], ['cirkel', 33, 18, 34, 34], ['cirkel', 44, 4, 12, 12]] },
    { name: 'en gubbe', shapes: [['cirkel', 37, 6, 26, 26], ['rektangel', 32, 34, 36, 36], ['kvadrat', 38, 72, 24, 24]] },
  ],
  2: [
    { name: 'en båt', shapes: [['rektangel', 16, 66, 68, 16], ['triangel', 28, 26, 32, 40], ['cirkel', 80, 6, 16, 16], ['rektangel', 62, 16, 4, 50]] },
    { name: 'ett hus', shapes: [['kvadrat', 26, 46, 48, 48], ['triangel', 20, 12, 60, 34], ['rektangel', 42, 66, 16, 28], ['kvadrat', 30, 52, 10, 10]] },
    { name: 'en bil', shapes: [['rektangel', 10, 46, 80, 26], ['rektangel', 26, 28, 44, 20], ['cirkel', 16, 66, 20, 20], ['cirkel', 64, 66, 20, 20]] },
    { name: 'en raket', shapes: [['rektangel', 38, 28, 24, 52], ['triangel', 38, 6, 24, 22], ['cirkel', 43, 40, 14, 14], ['triangel', 36, 80, 28, 16, 'ner']] },
  ],
  3: [
    { name: 'en båt', shapes: [['rektangel', 16, 66, 68, 16, 'brun'], ['triangel', 28, 26, 32, 40, 'röd'], ['cirkel', 80, 6, 16, 16, 'gul'], ['rektangel', 62, 16, 4, 50, 'brun'], ['rektangel', 4, 84, 92, 10, 'blå']] },
    { name: 'ett hus', shapes: [['kvadrat', 26, 46, 48, 48, 'gul'], ['triangel', 20, 12, 60, 34, 'röd'], ['rektangel', 42, 66, 16, 28, 'brun'], ['kvadrat', 30, 52, 10, 10, 'blå'], ['cirkel', 78, 4, 16, 16, 'gul']] },
    { name: 'en bil', shapes: [['rektangel', 10, 46, 80, 26, 'röd'], ['rektangel', 26, 28, 44, 20, 'blå'], ['cirkel', 16, 66, 20, 20, 'svart'], ['cirkel', 64, 66, 20, 20, 'svart'], ['cirkel', 82, 6, 14, 14, 'gul']] },
    { name: 'ett träd', shapes: [['rektangel', 44, 56, 12, 40, 'brun'], ['cirkel', 26, 14, 48, 48, 'grön'], ['cirkel', 34, 28, 8, 8, 'röd'], ['cirkel', 56, 36, 8, 8, 'röd'], ['cirkel', 80, 4, 14, 14, 'gul']] },
  ],
};
const PLACE_WORDS = ['ovanför', 'ovanpå', 'under', 'bredvid', 'inuti', 'till vänster om', 'till höger om', 'i mitten', 'stor', 'liten', 'först', 'sedan'];
const SHAPE_WORDS = ['cirkel', 'kvadrat', 'rektangel', 'triangel'];
const COLOUR_WORDS = ['röd', 'blå', 'gul', 'grön', 'brun', 'svart'];

/* ================================================================ G2-734 describing a person */
/** the drawn person (K.person options), the text (what the person DOES: shows the traits), the words */
const PERSONS_DESC = [
  { name: 'Selma', look: { skin: 's4', hair: 'curly', hairColor: 'black', top: 'yellow', bottom: 'pants', bottomColor: 'denim', glasses: true },
    text: ['Det här är Selma.', 'Hon klättrar högst upp i det stora trädet.', 'Hon delar sin matsäck med en kompis som har glömt sin.', 'Hon vill veta allt om myror och tittar länge på dem.'],
    looksTrue: ['lockigt hår', 'svart hår', 'glasögon', 'gul tröja', 'blå byxor'], looksFalse: ['flätor', 'röd tröja', 'kjol'],
    traitsTrue: ['modig', 'snäll', 'nyfiken'], traitsFalse: ['lat', 'arg'],
    show: { modig: 'klättrar högst upp', snäll: 'delar sin matsäck', nyfiken: 'vill veta allt om myror' } },
  { name: 'Isak', look: { skin: 's1', hair: 'short', hairColor: 'blond', top: 'red', bottom: 'shorts', bottomColor: 'khaki', glasses: false },
    text: ['Det här är Isak.', 'Han hittar på skämt så att alla skrattar.', 'Han hjälper sin lillasyster att knyta skorna.', 'Han väntar på sin tur utan att bråka.'],
    looksTrue: ['kort hår', 'ljust hår', 'röd tröja', 'korta byxor'], looksFalse: ['glasögon', 'lockigt hår', 'gul tröja', 'kjol'],
    traitsTrue: ['rolig', 'hjälpsam', 'lugn'], traitsFalse: ['elak', 'blyg'],
    show: { rolig: 'hittar på skämt', hjälpsam: 'hjälper sin lillasyster', lugn: 'väntar på sin tur utan att bråka' } },
  { name: 'Vera', look: { skin: 's2', hair: 'braids', hairColor: 'red', top: 'green', bottom: 'skirt', bottomColor: 'navy', glasses: false },
    text: ['Det här är Vera.', 'Hon simmar ut till den stora stenen fast vattnet är kallt.', 'Hon frågar alltid varför månen ändrar form.', 'Hon tröstar sin kompis som har ramlat.'],
    looksTrue: ['flätor', 'rött hår', 'grön tröja', 'kjol'], looksFalse: ['glasögon', 'kort hår', 'gul tröja', 'blå byxor'],
    traitsTrue: ['modig', 'nyfiken', 'snäll'], traitsFalse: ['lat', 'elak'],
    show: { modig: 'simmar ut till den stora stenen', nyfiken: 'frågar alltid varför', snäll: 'tröstar sin kompis' } },
];

/* ================================================================ G2-735 story map */
const MAP_FIELDS = [['vem', 'Vem?'], ['var', 'Var?'], ['problem', 'Vad är problemet?'], ['losning', 'Hur löses det?'], ['slut', 'Hur slutar det?']];
const MAP_IDEAS = [['räv', 'gran'], ['katt', 'båt'], ['nalle', 'tält'], ['igelkott', 'äpple']];

/* ================================================================ G2-736 writing a story */
const STORY_STARTERS = [
  { in: 'Det var en gång', ha: 'En dag', av: 'Till slut' },
  { in: 'En morgon vaknade', ha: 'Plötsligt', av: 'När kvällen kom' },
  { in: 'Långt inne i skogen', ha: 'Men en dag', av: 'Sedan dess' },
];
const LINK_WORDS = ['en dag', 'plötsligt', 'sedan', 'efter det', 'till slut'];

/* ================================================================ G2-737 response to a friend's text */
const CHECK_QS = [['in', 'Har texten en inledning?'], ['ha', 'Har texten en händelse?'], ['slut', 'Har texten en avslutning?']];
/** the fourth question, one a copy */
const CHECK_Q4 = [['punkt', 'Stor bokstav och punkt?'], ['vem', 'Står det vem den handlar om?']];
const RESPONSE_STARTERS = [{ star: 'Jag gillar', wish: 'Jag önskar att' }, { star: 'Det var bra att', wish: 'Nästa gång kan du' }, { star: 'Jag tyckte om', wish: 'Du kan också' }];

/* ================================================================ G2-739 fact text in paragraphs */
/** [animal picture word, the animal name the child reads (definite), the three level-1 starters] */
const FACT_ANIMALS = [
  ['räv', 'Räven', ['Räven har', 'Räven äter', 'Räven bor']], ['igelkott', 'Igelkotten', ['Igelkotten har', 'Igelkotten äter', 'Igelkotten bor']],
  ['uggla', 'Ugglan', ['Ugglan har', 'Ugglan äter', 'Ugglan bor']], ['säl', 'Sälen', ['Sälen har', 'Sälen äter', 'Sälen bor']],
  ['ekorre', 'Ekorren', ['Ekorren har', 'Ekorren äter', 'Ekorren bor']], ['groda', 'Grodan', ['Grodan har', 'Grodan äter', 'Grodan bor']],
];
const FACT_HEADS = ['Utseende', 'Mat', 'Var den lever'];
const FACT_REMEMBER = [['rubrik', 'rubrik'], ['stor', 'stor bokstav'], ['punkt', 'punkt'], ['fakta', 'faktaord']];

/* ================================================================ G2-741 writing an instruction */
const VERBS = ['ta', 'lägg', 'vik', 'häll', 'rör', 'klipp'];
const HOWTO_IDEAS = [['bröd', 'smör', 'ost'], ['äpple', 'ost', 'kopp'], ['papper', 'sax', 'penna']];

module.exports = {
  STAGE, PICS, MARKS, MARK_OWN, PERSONS, PETS, PET_WORDLIKE, CITIES, COUNTRIES, COMMON, NAME_SENT, NAME_SENT2, TALK_Q, TALK_PHRASES, TIME_WORDS, EVENT_IDEAS,
  SPOKEN1, SPOKEN2, SPOKEN_KEY, SPOKEN_TEXT, PRES_IDEAS, PRES_BANK, LISTEN_STARTERS, SHAPE_PICS, PLACE_WORDS, SHAPE_WORDS, COLOUR_WORDS, PERSONS_DESC,
  MAP_FIELDS, MAP_IDEAS, STORY_STARTERS, LINK_WORDS, CHECK_QS, RESPONSE_STARTERS, FACT_ANIMALS, FACT_HEADS, FACT_REMEMBER, CHECK_Q4, VERBS, HOWTO_IDEAS,
  ...require('./sv-2b-texts.js'),
};
