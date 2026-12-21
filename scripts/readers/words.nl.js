'use strict';
/**
 * The Dutch word list of the readers, leesboekjes (Daily Teaching System, Part 8.4): the words a leesboekje may use. Each is
 * parsed BY RULE from the scope (gate.nl.js) and recorded with its stage in lexicon.nl.json, which a reviewer reads once.
 * Every form a book prints is listed as it stands (loop, loopt). The words are grouped by the stage at which they become
 * readable; the gate computes that stage, the grouping only helps the writer.
 *
 * Words of groep 3 and 4 only. The WARM-UP words of every book are taken from the lists of THIS file: a word added here changes
 * the printed warm-up of books already published. So later batches add their words in scripts/readers/parts/words.nl.<batch>.js.
 *
 * JOIN: where a compound is joined, when the rule would read it wrongly without the seam (zakdoek: zak|doek).
 * STRESS: the words not stressed on the first lettergreep (be-GIN, ko-NIJN): the number of the stressed lettergreep.
 * PARSES: the words no rule reads. NAMES: the children, adults and animals of the series, one character each.
 * RARE / CARE: words a book prints only when it allows them.
 */
const WORDS = [
  // stap 1: i k m aa
  'ik', 'maak', 'kaak', 'mik',
  // stap 2: s v e r
  'is', 'vis', 'mis', 'mes', 'kaas', 'vaas', 'raam', 'rek', 'er', 'ver', 'maar', 'raak', 'vaak',
  // stap 3: oo n p t
  'in', 'en', 'ook', 'kook', 'rook', 'aap', 'raap', 'maan', 'naam', 'naar', 'aan', 'noot', 'poot', 'pen', 'pet', 'pit', 'net', 'nep', 'kip', 'kin', 'tip',
  'tik', 'ren', 'rit', 'met', 'sip',
  // stap 4: ee b oe a
  'poes', 'koe', 'boek', 'boer', 'boot', 'boom', 'boos', 'been', 'teen', 'nee', 'eet', 'beet', 'mee', 'moe', 'moet', 'toe', 'soep', 'roep', 'voet', 'boem', 'tas', 'kat', 'tak', 'man', 'pan', 'pas', 'pak', 'bek', 'koek',
  'kam', 'bak', 'kar', 'nat', 'ras', 'mat', 'sap', 'pap', 'mam', 'van', 'kan', 'at', 'ben', 'bes', 'toen', 'neem',
  // stap 5: d z ie h
  'doos', 'zee', 'zoen', 'zak', 'zoek', 'zoem', 'ziek', 'zie', 'hier', 'dier', 'tien', 'niet', 'die', 'dat', 'dit', 'dik', 'daar', 'dan', 'dak', 'doe', 'doet', 'doen', 'haas', 'haar', 'hem', 'hoe', 'hoek',
  'hap', 'heen', 'hek', 'heet', 'hik', 'zeep', 'zoet', 'riet', 'diep', 'zin', 'zes', 'doek', 'zaak',
  // stap 6: o l w ij
  'op', 'om', 'zon', 'bos', 'vos', 'sok', 'rok', 'hok', 'kom', 'kop', 'pop', 'mol', 'hol', 'bol', 'los', 'tok', 'bok', 'was', 'wat', 'wil', 'wel', 'wie', 'waar', 'wit', 'wol', 'wip', 'woon', 'wiel', 'wij', 'hij', 'zij', 'bij',
  'mij', 'mijn', 'zijn', 'ijs', 'kijk', 'dijk', 'pijn', 'rij', 'rijp', 'lijm', 'lijn', 'laat', 'loop', 'lip', 'lat', 'bal', 'val', 'al', 'heel', 'veel', 'doel', 'voel', 'koel', 'paal', 'haal',
  // stap 7: u j g ui
  'bus', 'mus', 'mug', 'rug', 'kus', 'hut', 'hup', 'jas', 'jaar', 'jij', 'jam', 'geel', 'gat', 'gaat', 'gaan', 'mag', 'dag', 'weg', 'hoog', 'laag', 'leeg', 'oog', 'nog', 'geen', 'zeg', 'dun', 'gil',
  'huis', 'muis', 'buik', 'duim', 'tuin', 'ruik', 'ruit', 'uil', 'uit', 'bui', 'kuil', 'lui', 'vuil', 'luis',
  // stap 8: uu f ou
  'vuur', 'muur', 'uur', 'duur', 'zuur', 'buur', 'juf', 'fout', 'hout', 'zout', 'jou', 'kou', 'hou', 'fee', 'fijn', 'fel', 'vijf', 'lief', 'geef', 'boef', 'duif', 'raaf', 'dief', 'hoef', 'of', 'af', 'puur',
  // stap 9: eu ei au
  'neus', 'reus', 'jeuk', 'leuk', 'deuk', 'keus', 'heus', 'ei', 'kei', 'geit', 'reis', 'wei', 'mei', 'zei', 'hei', 'sein', 'au', 'saus', 'paus',
  // stap 10: twee medeklinkers naast elkaar
  'stop', 'stopt', 'step', 'stap', 'stoel', 'stoep', 'steen', 'ster', 'stil', 'stuk', 'staat', 'fiets', 'muts', 'plas', 'plek', 'plant', 'plons', 'klas', 'klok', 'klap', 'klein', 'klim', 'klimt', 'klik', 'kast',
  'kist', 'mist', 'nest', 'feest', 'lamp', 'melk', 'kalf', 'half', 'helm', 'arm', 'warm', 'worm', 'berg', 'park', 'werk', 'vork', 'kaars', 'trein', 'trui', 'trap', 'trek', 'trekt', 'groen', 'groot', 'grijs', 'gras', 'glas', 'blij',
  'bloem', 'bril', 'knie', 'wolk', 'brief', 'bruin', 'broek', 'broer', 'draak', 'drie', 'droom', 'drup', 'zwaan', 'zwem', 'spin', 'spel', 'speelt', 'spons', 'snoep', 'snel', 'slak', 'slaap', 'slaapt', 'slee', 'sloot', 'smal', 'slim',
  'loopt', 'maakt', 'kijkt', 'draagt', 'komt', 'koopt', 'pakt', 'bakt', 'rent', 'bent', 'krijg', 'juist', 'valt', 'ligt', 'roept', 'geeft', 'vliegt', 'kruipt', 'zoekt', 'voelt', 'kost', 'vast', 'fruit', 'friet', 'twee', 'want', 'kant', 'tent', 'stof', 'spook', 'eens', 'zwart',
  // stap 11: sch ng nk
  'schip', 'schaap', 'school', 'schoen', 'schoon', 'schat', 'schep', 'schil', 'schuim', 'schuur', 'schrik', 'schrift', 'schrijft', 'ring', 'ding', 'lang', 'bang', 'jong', 'tong', 'zing', 'zingt', 'slang', 'gang', 'wang',
  'hangt', 'vang', 'spring', 'springt', 'brengt', 'bank', 'dank', 'denk', 'denkt', 'drink', 'drinkt', 'plank', 'pink', 'straat', 'straks', 'strik', 'stroop', 'herfst', 'helpt', 'markt', 'worst', 'korst', 'links', 'danst',
  // stap 12: ch -d -b
  'hond', 'kind', 'hand', 'tand', 'mond', 'rond', 'wind', 'zand', 'strand', 'vriend', 'goed', 'hoed', 'rood', 'brood', 'bad', 'bed', 'blad', 'tijd', 'bord', 'paard', 'koud', 'oud', 'goud', 'draad', 'hard', 'had', 'heb', 'web', 'rib', 'krab',
  'wordt', 'word', 'licht', 'lach', 'lacht', 'nacht', 'zacht', 'acht', 'wacht', 'lucht', 'dicht', 'echt', 'toch', 'pech', 'raad',
  // stap 13: aai ooi oei eer oor eur
  'haai', 'kraai', 'draai', 'draait', 'waait', 'aai', 'aait', 'mooi', 'kooi', 'hooi', 'gooi', 'gooit', 'nooit', 'groei', 'groeit', 'bloeit', 'roeit', 'loeit', 'foei', 'oei', 'beer', 'peer', 'neer', 'keer', 'veer', 'leert', 'eerst',
  'oor', 'hoor', 'hoort', 'spoor', 'woord', 'soort', 'deur', 'kleur', 'geur', 'zeur', 'scheur',
  // stap 14: eeuw ieuw uw auw ouw
  'leeuw', 'meeuw', 'sneeuw', 'sneeuwt', 'geeuw', 'geeuwt', 'schreeuw', 'nieuw', 'nieuws', 'uw', 'duw', 'duwt', 'ruw', 'sluw', 'schuw', 'blauw', 'gauw', 'pauw', 'klauw', 'kauwt', 'lauw', 'flauw', 'vrouw', 'mouw', 'touw', 'bouw', 'bouwt', 'jouw',
  // stap 15: twee lettergrepen (dicht) en de doffe e
  'bakker', 'emmer', 'appel', 'appels', 'kikker', 'ridder', 'kussen', 'knuffel', 'winkel', 'winter', 'moeder', 'dokter', 'meester', 'jongen', 'kinderen', 'honden', 'katten', 'vissen', 'boeken', 'bloemen', 'dieren', 'kijken', 'zoeken',
  'zitten', 'springen', 'zingen', 'drinken', 'lachen', 'buiten', 'kleine', 'lieve', 'oude', 'warme', 'onze', 'vandaag', 'morgen', 'hebben', 'pannenkoek', 'pannenkoeken', 'zakdoek', 'appelboom', 'voetbal', 'klimrek', 'druppel', 'trommel', 'ladder',
  // stap 16: open lettergreep
  'water', 'regen', 'vogel', 'tafel', 'lepel', 'bomen', 'boten', 'noten', 'manen', 'lopen', 'slapen', 'spelen', 'eten', 'geven', 'maken', 'zomer', 'kamer', 'koning', 'konijn', 'banaan', 'tomaat', 'vader', 'grote', 'rode', 'gele', 'muren', 'samen', 'open',
  // stap 17: be- ge- ver- -je -ig -lijk
  'begin', 'bezoek', 'gezien', 'geluk', 'geluid', 'gezicht', 'verhaal', 'verkeer', 'huisje', 'boompje', 'hondje', 'meisje', 'beetje', 'mannetje', 'jarig', 'aardig', 'grappig', 'zonnig', 'vrolijk', 'eerlijk', 'heerlijk',
  // stap 18: c x y q th en leenwoorden
  'taxi', 'circus', 'citroen', 'computer', 'pony', 'hobby', 'thee', 'thuis', 'kilo', 'liter', 'chips', 'politie', 'vakantie', 'boxen',
];
// words of the later stages that no warm-up of the first 60 books may take
const MORE = ['quiz'];
const NAMES = ['Sem', 'Saar', 'Tim', 'Rik', 'Bas', 'Roos', 'Mees', 'Daan', 'Lot', 'Tom', 'Gijs', 'Fien', 'Fem', 'Luuk', 'Paul', 'Teun', 'Hassan',
  'Ming', 'Noor', 'Hamza', 'Amal', 'Zara'];   // stap 11, 13, 16, 16, 16
const JOIN = { pannenkoek: 'pannen|koek', pannenkoeken: 'pannen|koeken', zakdoek: 'zak|doek', voetbal: 'voet|bal', klimrek: 'klim|rek', appelboom: 'appel|boom', vandaag: 'van|daag' };
const STRESS = { begin: 2, bezoek: 2, gezien: 2, geluk: 2, geluid: 2, gezicht: 2, verhaal: 2, verkeer: 2, konijn: 2, banaan: 2, tomaat: 2, citroen: 2, computer: 2 };
const PARSES = { quiz: 'qu:kw i:i z:s' };
const RARE = ['heus', 'sein', 'paus', 'mik', 'schuw', 'boxen', 'ras', 'puur', 'hei', 'lauw', 'ruw', 'riet', 'rijp', 'buur', 'uw', 'sip', 'manen', 'rib', 'luis', 'zaak', 'jong', 'spook', 'dief', 'schil', 'vuil'];
const CARE = [];
const FIRST = { WORDS: [...WORDS, ...MORE], NAMES, JOIN, STRESS, PARSES, RARE, CARE };
// + parts/words.nl.*.js; the warm-up words stay those of this file (WARM), and the first 60 books are read with the lists of this file
// alone (FIRST: gate.nl.js FIRST_LEX), so nothing a part adds changes a page that is live
module.exports = { ...require('./parts.js').withWords('nl', FIRST), WARM: WORDS, FIRST };
