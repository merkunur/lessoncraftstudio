'use strict';
/**
 * The Swedish word list of the readers, småböckerna (Daily Teaching System, Part 8.4): the words a ljudenlig småbok may
 * use. Each word is parsed BY RULE from the scope (gate.sv.js) and recorded with its stage in lexicon.sv.json; a reviewer
 * reads that file once. Every form a book prints is listed as it stands (sol, solen, solar): Swedish inflects, and the
 * definite form is its own word here (räv, räven), so no ending is added by the gate.
 *
 * Åk 1 words only. Left out on purpose: the short-vowel words before one consonant (en, han, den, men, kan, min, vem,
 * in, vän) and the words with o read as å (rosa, sova) until stage 10, where the scope teaches them; the words that
 * break the soft-k rule (kex, kemi); the g that is silent or says j inside a word (säger, roligt, morgon); ch, -tion
 * and the doubled vowel (choklad, station, zoo). The words are grouped by the stage at which they become readable
 * (scope.sv.js); a group may hold earlier words a book needs.
 *
 * PARSES: the words whose spelling does not show how they are read (a short stressed vowel before one consonant, an o
 * read as å). Their parse puts them at stage 10, where the scope teaches them; they are the heart words of the early
 * stages that become readable later (som, kom, hon, hade).
 * STRESS: the words not stressed on the first syllable (ka-NIN, ci-TRON); the number is the stressed vowel.
 * NAMES are the children and animals of the series (one character each across the books). RARE / CARE: words a book
 * prints only when it allows them.
 */
const WORDS = [
  // stage 1-2: s o l a · r i m
  'sol', 'sola', 'solar', 'sal', 'sa', 'is', 'ris', 'mor', 'mormor', 'lila', 'lim', 'rosor', 'i', 'mil', 'rimar', 'mos',
  // stage 3: n e t (blends)
  'solen', 'sten', 'stenar', 'stenen', 'tre', 'ost', 'osten', 'mat', 'maten', 'samlar', 'matar', 'ritar', 'rita', 'ser', 'ler',
  'tar', 'ren', 'renar', 'liten', 'renen', 'lite', 'inte', 'ner', 'rosen', 'rosorna', 'isen', 'stor', 'stora', 'stort', 'resten', 'stol',
  'stolen', 'nos', 'nosen', 'letar', 'leta', 'mer', 'mot', 'mera', 'salt', 'smal', 'snart', 'tomat', 'tomater', 'tant',
  'sitter', 'moroten', 'lat', 'ritat', 'tomten', 'tent', 'stam', 'nio', 'trast', 'stolt', 'nöjd', 'sist',
  // stage 4: u f å
  'mus', 'musen', 'ful', 'fin', 'fina', 'fint', 'månen', 'tårta', 'farfar', 'fot', 'foten', 'far', 'farmor', 'morfar', 'slut', 'tår', 'mums', 'ut', 'ute', 'nu', 'så',
  'år', 'åt', 'sur', 'fil', 'smulor', 'små', 'får', 'fåret', 'mår', 'står', 'tur', 'sår', 'sura', 'når', 'fru', 'frun', 'fast', 'fler', 'flera', 'mu', 'runt', 'måne', 'fat', 'sås',
  'nosa', 'fem', 'fula', 'tuta', 'ruta', 'rutor', 'flöt', 'måla', 'målar', 'mule', 'stå', 'rå', 'åra',
  // stage 5: k ä v
  'kaka', 'kakor', 'kakorna', 'ko', 'kor', 'kon', 'kul', 'kalv', 'kalven', 'fikar', 'fika', 'kanin', 'kaninen', 'kaniner', 'säl',
  'sälen', 'räv', 'räven', 'val', 'valen', 'väska', 'väskan', 'vintern', 'två', 'vi', 'var', 'vit', 'vita', 'äta', 'äter', 'åker',
  'läsa', 'läser', 'leker', 'av', 'våt', 'leka', 'vilar', 'kastar', 'kvist', 'kvistar', 'mask', 'maskar', 'smakar', 'tak', 'sakta', 'väntar', 'vas',
  'vasen', 'kvast', 'kalas', 'ska', 'skola', 'skolan', 'kort', 'korv', 'fiskar', 'kakan', 'kvar', 'varm', 'varma', 'när', 'är', 'kär',
  'vår', 'våren', 'vatten', 'vinter', 'snäll', 'äventyr', 'mäter', 'kör', 'skata', 'rakt', 'åka', 'vakar',
  // stage 6: h j d
  'hus', 'huset', 'hund', 'hunden', 'har', 'ha', 'ja', 'du', 'då', 'hit', 'dit', 'hos', 'hand', 'handen', 'jul',
  'julen', 'jo', 'dra', 'drar', 'där', 'här', 'hare', 'haren', 'rida', 'rider', 'huvud', 'hår', 'hav', 'havet',
  'jord', 'jamar', 'sedan', 'hela', 'hälsar', 'dansar', 'hon', 'hade', 'ljus', 'djur',
  // stage 7: g y p
  'går', 'gå', 'gata', 'gatan', 'glad', 'glada', 'gris', 'grisen', 'gul', 'fågelmat', 'fåglarna', 'grisar', 'gula', 'grå', 'gräs', 'gräset', 'sanden', 'gräver',
  'gräva', 'by', 'byn', 'ny', 'nya', 'påse', 'tåget', 'sniglarna', 'stigen', 'påsen', 'park', 'parken', 'paket', 'gråter', 'ropar', 'pratar', 'apa',
  'pulka', 'skogen', 'gren', 'apor', 'spade', 'spaden', 'syr', 'flyga', 'flyger', 'fågel', 'fåglar', 'fågeln', 'dyka', 'degen', 'dyker', 'kryper', 'gav', 'dag', 'dagen',
  'tyg', 'pirat', 'god', 'sparkar', 'iväg', 'post', 'prata', 'gurka', 'sopar', 'stig', 'tåg', 'fyra', 'på', 'ger', 'gömmer', 'sniglar', 'kom',
  // stage 8: b ö
  'bil', 'bilen', 'bok', 'boken', 'bo', 'bor', 'bär', 'björn', 'bröd', 'röd', 'röda', 'snö', 'snön', 'snöar', 'öga',
  'öra', 'bord', 'barn', 'båt', 'båten', 'bad', 'blå', 'bra', 'blöt', 'blöta', 'lök', 'löv', 'bita', 'bära', 'hör',
  'höra', 'över', 'söt', 'söta', 'gröt', 'grön', 'gröna', 'byta', 'tröja', 'börjar', 'akrobater', 'frön',
  // stage 9: c x z w q
  'taxi', 'cirkus', 'citron', 'cyklar', 'sax', 'cykeln', 'lax', 'sex', 'växer', 'cykel', 'axel', 'växa', 'zebra', 'citroner', 'saxen', 'laxen', 'lina',
  // stage 10 and 11: short vowels and doubled consonants (in the list for the heart words that become readable)
  'som', 'till',
  // the 60 (2026-12-09): the words of the new books, by stage. New words of the pilot books' stages (3, 4, 5, 7, 9)
  // stand inside the groups above at the places that keep the warm-up words of the five published books as they are.
  // stage 3
  'tio', 'leran', 'solrosor', 'emot',
  // stage 5
  'klar', 'varmt', 'smälter', 'ät',
  // stage 6
  'vid', 'händer', 'huvudet', 'vidare', 'ändå', 'ide', 'jorden', 'delar', 'handlar', 'heter', 'hårt', 'himlen', 'vädret', 'stranden', 'sidan',
  // stage 7
  'krypa', 'spelar',
  // stage 8
  'barnen', 'björnen', 'blåbär', 'höst', 'löven', 'blåser', 'fröna', 'blad', 'ibland', 'bästa', 'mörkt', 'bakar', 'rör', 'högre', 'bä',
  // stage 10
  'min', 'vän', 'han', 'men', 'sova', 'en', 'den', 'om', 'sover', 'vem', 'kan', 'fram',
  // stage 11
  'vill', 'katt', 'pappa', 'glass', 'alla', 'glassen', 'snabbt', 'upp', 'bollen', 'grannen', 'tillbaka', 'tack', 'simmar', 'simma', 'vattnet', 'kallt', 'hoppar', 'tittar', 'puttar',
  // stage 12
  'gunga', 'gungan', 'säng', 'ring', 'kung', 'lång', 'sång', 'tunga',
];
const NAMES = ['Leo', 'Lisa', 'Nils', 'Mira', 'Sara', 'Elin', 'Tina', 'Selma', 'Fia', 'Tuva', 'Vera', 'Pia', 'Pias', 'Sota',
  'Max', 'Wilma', 'Ture', 'Greta', 'Felix', 'Lucia', 'Klara', 'Edvin', 'Ylva', 'Omar', 'Anton', 'Mia', 'Ida',
  // the 60: Mimi is mormor's cat (Lite ost), Misse the family cat of Misse vill ha mat
  'Mimi', 'Misse'];
// the words whose spelling does not show how they are read: a short stressed vowel before one consonant, an o read as å
const PARSES = {
  som: 's:s o:å m:m',
  kom: 'k:k o:å m:m',
  hon: 'h:h o:o n:n',
  hade: 'h:h a:a d:d e:e',
  // the 60 (2026-12-09): the stage-10 words of the new books
  han: 'h:h a:a n:n',
  kan: 'k:k a:a n:n',
  min: 'm:m i:i n:n',
  men: 'm:m e:e n:n',
  en: 'e:e n:n',
  den: 'd:d e:e n:n',
  om: 'o:å m:m',
  sova: 's:s o:åå v:v a:a',
  sover: 's:s o:åå v:v e:e r:r',
  // (review 2026-12-09) o read as å before two consonants: these wait for stage 10 like som and kom
  tomten: 't:t o:å m:m t:t e:e n:n',
  stolt: 's:s t:t o:å l:l t:t',
  kort: 'k:k o:å r:r t:t',
  korv: 'k:k o:å r:r v:v',
  post: 'p:p o:å s:s t:t',
  // (review 2026-12-09) cykel has a short y before one k: stage 10
  // lim has a long i before its final m (the final-m rule would read it short)
  lim: 'l:l i:ii m:m',
  cykel: 'c:s y:y k:k e:e l:l',
  cykeln: 'c:s y:y k:k e:e l:l n:n',
};
// the words not stressed on the first syllable: the number of the stressed vowel
const STRESS = { kanin: 2, kaninen: 2, kaniner: 2, kalas: 2, tomat: 2, tomater: 2, paket: 2, pirat: 2, citron: 2, lucia: 2, akrobater: 3,
  emot: 2, iväg: 2, ibland: 2, tillbaka: 2, ändå: 2 };
const RARE = ['äventyr', 'mil', 'rimar', 'tent', 'stam', 'mule', 'rå', 'åra', 'vakar', 'trast', 'mos', 'sal'];
const CARE = ['pias'];
module.exports = require('./parts.js').withWords('sv', { WORDS, NAMES, PARSES, STRESS, RARE, CARE });   // + parts/words.sv.*.js
